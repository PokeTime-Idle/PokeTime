/**
 * Poketime Service Worker — Phase 1.4 (Vite build)
 *
 * Lit asset-manifest.json genere par scripts/generate-asset-manifest.js
 * pour connaitre la liste exacte des fichiers a precacher. Le hash du
 * manifest sert de nom de cache -> invalidation automatique a chaque build.
 *
 * Strategies de cache :
 *   - Precache (install) : tous les assets listes dans asset-manifest.json
 *   - Navigation (HTML)   : network-first avec fallback cache
 *   - Scripts/Styles/Worker: network-first (static precache fallback) — évite de servir
 *     d'anciens chunks Vite après un déploiement (404 ui-*.js / index-*.js)
 *   - Images/Fonts locales : cache-first (runtime)
 *   - CDN sprites          : cache-first (opaque responses acceptees)
 */

const MANIFEST_URL = './asset-manifest.json';
let CACHE_VERSION = 'c4caf112d77c'; // Sera remplace par la version du manifest
let STATIC_CACHE = 'poketime-static-c4caf112d77c';
const RUNTIME_CACHE_PREFIX = 'poketime-runtime';
const CDN_CACHE_NAME = 'poketime-cdn-v2';
const MAX_CDN_ENTRIES = 4000;
const CDN_TRIM_WRITE_INTERVAL = 25;
const CDN_TRIM_MIN_MS = 30000;
let cdnWritesSinceTrim = 0;
let cdnLastTrimAt = 0;
let cdnTrimInFlight = null;

function cacheNames() {
    return {
        static: STATIC_CACHE,
        runtime: `${RUNTIME_CACHE_PREFIX}-${CACHE_VERSION}`,
        cdn: CDN_CACHE_NAME,
    };
}

// Hosts CDN distants whitelistes :
// - raw.githubusercontent.com supporte CORS -> fetch CORS pour inspecter HTTP 200 vs 404/429/503 et ne jamais empoisonner le cache.
// - play.pokemonshowdown.com ne renvoie pas Access-Control-Allow-Origin -> no-cors uniquement.
const CORS_CDN_HOSTS = new Set(['raw.githubusercontent.com']);
const NO_CORS_CDN_HOSTS = new Set(['play.pokemonshowdown.com']);

function isSameOrigin(request) {
    const url = new URL(request.url);
    return url.origin === self.location.origin;
}

function getTrustedCdnKind(request) {
    try {
        const url = new URL(request.url);
        if (CORS_CDN_HOSTS.has(url.hostname)) return 'cors';
        if (NO_CORS_CDN_HOSTS.has(url.hostname)) return 'no-cors';
        return null;
    } catch (_) {
        return null;
    }
}

function isTrustedCdn(request) {
    return getTrustedCdnKind(request) !== null;
}

/** Requests that must not be written to Cache (Vite dev, extensions, etc.). */
function shouldSkipCacheWrite(request) {
    try {
        const url = new URL(request.url);
        if (url.protocol !== 'http:' && url.protocol !== 'https:') return true;
        // Vite dev server modules — often uncacheable or huge; put() throws NetworkError.
        if (url.pathname.includes('/@vite/') || url.pathname.includes('/@fs/')
            || url.pathname.includes('/@id/') || url.pathname.startsWith('/@')) {
            return true;
        }
        if (url.pathname.includes('/node_modules/.vite/')) return true;
        if (url.pathname.endsWith('/VERSION.json') && url.search.length > 0) return true;
    } catch (_) {
        return true;
    }
    return false;
}

/**
 * Whether a fetch response may be stored. Cache.put rejects opaque redirects,
 * partial (206) bodies, and some cross-origin responses (NetworkError).
 */
function isCacheableResponse(response, allowOpaque = false) {
    if (!response) return false;
    if (response.type === 'opaqueredirect' || response.type === 'error') return false;
    if (response.type === 'opaque') return allowOpaque === true;
    if (response.status === 206) return false;
    return response.ok;
}

/**
 * cache.put() wrapper — never throws; avoids Uncaught (in promise) NetworkError.
 */
async function safeCachePut(cache, request, response, allowOpaque = false) {
    if (shouldSkipCacheWrite(request) || !isCacheableResponse(response, allowOpaque)) return;
    try {
        await cache.put(request, response.clone());
    } catch (_) {
        // QuotaExceeded, opaque/CORS mismatch, disturbed body, itch iframe edge cases.
    }
}

async function trimCdnCache(cache) {
    cdnWritesSinceTrim += 1;
    const now = Date.now();
    if (cdnWritesSinceTrim < CDN_TRIM_WRITE_INTERVAL && (now - cdnLastTrimAt) < CDN_TRIM_MIN_MS) {
        return;
    }
    if (cdnTrimInFlight) return cdnTrimInFlight;
    cdnWritesSinceTrim = 0;
    cdnLastTrimAt = now;
    cdnTrimInFlight = (async () => {
        try {
            const keys = await cache.keys();
            if (keys.length <= MAX_CDN_ENTRIES) return;
            const overflow = keys.length - MAX_CDN_ENTRIES;
            for (let i = 0; i < overflow; i += 1) {
                await cache.delete(keys[i]);
            }
        } catch (_) {
            // Ignore cleanup failure
        } finally {
            cdnTrimInFlight = null;
        }
    })();
    return cdnTrimInFlight;
}

async function networkFirst(request, cacheName, options = {}) {
    const allowHtmlFallback = options.allowHtmlFallback !== false;
    const cache = await caches.open(cacheName);
    try {
        const response = await fetch(request);
        if (response) {
            await safeCachePut(cache, request, response);
            // Preserve explicit page redirects and 404s before trying the offline game shell.
            if (response.ok || response.type === 'opaqueredirect' || (allowHtmlFallback && response.status === 404)) {
                return response;
            }
        }
        const cached = (await cache.match(request)) || (await caches.match(request));
        if (cached) return cached;
        if (allowHtmlFallback) return caches.match('./index.html');
        return new Response('', { status: 404, statusText: 'Not Found' });
    } catch (_) {
        const cached = (await cache.match(request)) || (await caches.match(request));
        if (cached) return cached;
        if (allowHtmlFallback) return caches.match('./index.html');
        return new Response('', { status: 404, statusText: 'Not Found' });
    }
}

async function cacheFirst(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cached = (await caches.match(request)) || (await cache.match(request));
    if (cached) return cached;
    try {
        const response = await fetch(request);
        await safeCachePut(cache, request, response);
        if (response) return response;
        const fallback = (await cache.match(request)) || (await caches.match(request));
        if (fallback) return fallback;
        return new Response('', { status: 404, statusText: 'Not Found' });
    } catch (_) {
        const fallback = (await cache.match(request)) || (await caches.match(request));
        if (fallback) return fallback;
        return new Response('', {
            status: 404,
            statusText: 'Not Found',
        });
    }
}

async function cacheFirstCdn(request, cacheName) {
    const cache = await caches.open(cacheName);
    const cdnKind = getTrustedCdnKind(request);
    if (cdnKind === 'cors') {
        const cacheKey = new Request(request.url);
        const cached = await cache.match(cacheKey);
        if (cached && cached.type !== 'opaque' && cached.ok) return cached;
        try {
            const corsRequest = new Request(request.url, { mode: 'cors', credentials: 'omit' });
            const response = await fetch(corsRequest);
            if (response && response.ok && response.type !== 'opaque') {
                await safeCachePut(cache, cacheKey, response, false);
                void trimCdnCache(cache);
            }
            return response;
        } catch (_) {
            return new Response('Service Unavailable', { status: 503, statusText: 'Service Unavailable' });
        }
    }

    const cached = await cache.match(request);
    if (cached && (cached.type !== 'opaque' || request.mode === 'no-cors')) return cached;
    try {
        const response = await fetch(request);
        if (response && (response.ok || (response.type === 'opaque' && request.mode === 'no-cors'))) {
            await safeCachePut(cache, request, response, true);
            void trimCdnCache(cache);
        }
        return response;
    } catch (_) {
        return new Response('Service Unavailable', { status: 503, statusText: 'Service Unavailable' });
    }
}

/**
 * Recupere le manifest d'assets et initialise le cache statique.
 * Retourne la liste des URLs a precacher.
 */
async function fetchManifest() {
    try {
        const response = await fetch(MANIFEST_URL, { cache: 'no-store' });
        if (!response.ok) throw new Error(`Manifest fetch failed: ${response.status}`);
        const manifest = await response.json();
        CACHE_VERSION = manifest.version || 'v0';
        STATIC_CACHE = `poketime-static-${CACHE_VERSION}`;
        return manifest.files || [];
    } catch {
        // Precache failures are non-fatal; no console output in production.
        // Fallback : precacher au minimum index.html et le manifest
        CACHE_VERSION = 'fallback-' + Date.now();
        STATIC_CACHE = `poketime-static-${CACHE_VERSION}`;
        return ['./', './index.html', './asset-manifest.json'];
    }
}

const PRECACHE_CONCURRENCY = 8;

async function precacheWithConcurrency(cache, files) {
    let cursor = 0;
    let failed = 0;
    const workerCount = Math.min(PRECACHE_CONCURRENCY, Math.max(1, files.length));
    const workers = Array.from({ length: workerCount }, async () => {
        while (cursor < files.length) {
            const idx = cursor++;
            const url = files[idx];
            try {
                await cache.add(url);
            } catch (_) {
                failed += 1;
            }
        }
    });
    await Promise.all(workers);
    return failed;
}

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const files = await fetchManifest();
        const cache = await caches.open(STATIC_CACHE);
        // Pool a concurrences limitees pour eviter la congestion reseau au premier boot.
        const failed = await precacheWithConcurrency(cache, files);
        if (failed > 0) {
            // Some assets may be missing on disk; install still completes.
            void failed;
        }
    })());
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const { static: staticName, cdn: cdnName } = cacheNames();
        const runtimeName = `${RUNTIME_CACHE_PREFIX}-${CACHE_VERSION}`;
        const keep = new Set([staticName, runtimeName, cdnName]);

        const keys = await caches.keys();
        await Promise.all(
            keys
                .filter((name) => name.startsWith('poketime-') && !keep.has(name))
                .map((name) => caches.delete(name))
        );
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    // CDN distants whitelistes — cache-first (CORS sur GitHub, no-cors sur Showdown)
    if (!isSameOrigin(request) && isTrustedCdn(request)) {
        event.respondWith(cacheFirstCdn(request, cacheNames().cdn));
        return;
    }

    if (!isSameOrigin(request)) return;

    const url = new URL(request.url);
    const isHtmlNavigation = request.mode === 'navigate' || request.destination === 'document';
    if (isHtmlNavigation) {
        event.respondWith(networkFirst(request, cacheNames().static));
        return;
    }

    const destination = request.destination || '';
    if (url.pathname.includes('/assets/') && (destination === 'script' || destination === 'style' || destination === 'worker')) {
        event.respondWith(cacheFirst(request, cacheNames().static));
        return;
    }

    if (destination === 'script' || destination === 'style' || destination === 'worker') {
        event.respondWith(networkFirst(request, cacheNames().static, { allowHtmlFallback: false }));
        return;
    }

    if (destination === 'image' || destination === 'font' || destination === 'audio') {
        event.respondWith(cacheFirst(request, cacheNames().runtime));
        return;
    }

    event.respondWith(networkFirst(request, cacheNames().runtime, { allowHtmlFallback: false }));
});

self.addEventListener('message', (event) => {
    if (event && event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});
