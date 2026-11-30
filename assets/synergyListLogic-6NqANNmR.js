import{h as I}from"./i18n-names-DfUAAm3O.js";import"./modals-DI-DHzYi.js";import{c as Q,r as Z,s as w}from"./teamSynergies-CpLK1koE.js";import{c as j,i as ee,l as te,o as C,r as B,t as se}from"./teamSynergyEvaluation-CA30-NYG.js";import{n as _}from"./tooltips-hZOydvMu.js";var F={fire:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/fire.png",water:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/water.png",grass:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/grass.png",electric:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/electric.png",normal:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/normal.png",flying:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/flying.png",bug:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/bug.png",poison:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/poison.png",ground:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/ground.png",rock:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/rock.png",fighting:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/fighting.png",psychic:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/psychic.png",ghost:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/ghost.png",ice:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/ice.png",dragon:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/dragon.png",steel:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/steel.png",dark:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/dark.png",fairy:"https://raw.githubusercontent.com/msikma/pokesprite/master/misc/types/gen8/fairy.png"},ne={kanto:{fr:"Kanto",en:"Kanto"},johto:{fr:"Johto",en:"Johto"},hoenn:{fr:"Hoenn",en:"Hoenn"},sinnoh:{fr:"Sinnoh",en:"Sinnoh"},unova:{fr:"Unova",en:"Unova"},kalos:{fr:"Kalos",en:"Kalos"},alola:{fr:"Alola",en:"Alola"},galar:{fr:"Galar",en:"Galar"},paldea:{fr:"Paldea",en:"Paldea"}};function O(e){const t=e&&typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e?.language,n=Z;return n?.[t??"en"]??n?.en??{}}function E(e,t,n){return n[e]?.name||t.name}function _e(e,t){const n=O(e),s=w[t];return s?E(t,s,n):n[t]?.name||t}function re(e,t,n){return n[e]?.message||t.message}function N(e){return e.filter(Boolean).map(t=>({name:t.name,type:t.type,secondaryType:t.secondaryType}))}function oe(e,t){const n=new Set(t);let s=0;for(let i=0;i<e.length;i++){const o=e[i];o?.name&&n.has(o.name)&&s++}return s}function G(e,t){const n=new Set(t),s=new Set;for(let i=0;i<e.length;i++){const o=e[i];o?.name&&n.has(o.name)&&s.add(o.name)}return[...s]}function M(e,t,n){const s=e.t(t);return s&&s!==t?s:n}function U(e,t){const n=Math.max(1,Math.floor(Number(e.minCount)||1)),s=e.species,i=typeof t.normalizeLanguage=="function"?t.normalizeLanguage(t.language):t.language,o=n>=s.length?"all":"any",a=M(t,"modal.synergyOr",i==="fr"?"OU":"OR"),p=M(t,"modal.synergyAnd",i==="fr"?"ET":"AND"),c=o==="all"?p:a;let l;o==="all"?l=M(t,"modal.synergyPickAll",i==="fr"?"Les {count} requis":"All {count} required").replace("{count}",String(n)):n===1?l=M(t,"modal.synergyPickOne",i==="fr"?"1 parmi":"Any 1 of"):l=M(t,"modal.synergyPickN",i==="fr"?"{count} parmi":"{count} of any").replace("{count}",String(n));const y=`${l} : ${s.join(` ${c} `)}`;return{pickMode:o,requirementLabel:l,separator:c,tooltipText:y}}function ie(e,t,n){const s=B(t,e),i=!!e.all_required,o=e.types??[],a=e.min_count??0,p=e.requiredSpecies;let c=null;if(p){const u=oe(t,p.species),r=Math.min(u,p.minCount),m=U(p,n);c={species:p.species,current:r,required:p.minCount,pickMode:m.pickMode,requirementLabel:m.requirementLabel,separator:m.separator,matchedSpecies:G(t,p.species)}}let l=null,y=null,k=0;if(o.length>0&&a>0)if(i){const u=o.length*a,r=o.reduce((m,h)=>m+Math.min(s[h]||0,a),0);k=u>0?r/u*100:0,l=o.map(m=>({type:m,current:Math.min(s[m]||0,a),required:a}))}else{let u=0;for(const m of o){const h=s[m]||0;h>u&&(u=h)}const r=Math.min(u,a);k=a>0?r/a*100:0,y={current:Math.min(r,a),required:a}}else c&&(k=c.required>0?Math.min(c.current,c.required)/c.required*100:0);const f=C(e,t,n);f&&(k=100);let P=99;if(f)P=0;else{let u=0;i&&l?u=l.reduce((m,h)=>m+Math.max(0,h.required-h.current),0):y&&(u=Math.max(0,y.required-y.current));let r=0;c&&(r=Math.max(0,c.required-c.current)),c&&(l||y)?P=Math.max(r,u):c?P=r:P=u}return{isActive:f,progressPercent:k,allRequired:i,progressParts:l,speciesProgress:c,simpleProgress:y,missingCount:P}}function H(e,t){const n=ne[t];return n?(e&&typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e?.language)==="fr"?n.fr:n.en:t}function ae(e){return e&&typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e?.language??"en"}function le(e,t){const n=H(e,t),s=ae(e),i="tooltip.synergyCardRegionLocked",o=e.t(i);return o&&o!==i?o.replace("{region}",n):s==="fr"?`Région verrouillée — rendez-vous en ${n} pour activer cette synergie`:`Region locked — travel to ${n} to activate this synergy`}function Le(e,t){const n=N(t),s=j(e),i=w;return Q.map(o=>{const a=Object.keys(i).filter(c=>i[c]?.regionId===o);let p=0;for(const c of a){const l=i[c];l&&C(l,n,e)&&p++}return{regionId:o,label:H(e,o),locked:!s.includes(o),activeCount:p,totalCount:a.length}})}function Te(e){const t=j(e),n=e&&typeof e.getCurrentRegionId=="function"?String(e.getCurrentRegionId()||"kanto"):e?.currentRegion||"kanto";return t.includes(n)?n:t[0]||"kanto"}var ce=["max_hp_mult","attack_mult","spattack_mult","defense_mult","spdefense_mult","speed_mult","heal_mult","exp_mult","pokedollars_mult"],x={max_hp_mult:"HP",attack_mult:"ATK",spattack_mult:"ATK SP",defense_mult:"DEF",spdefense_mult:"DEF SP",speed_mult:"SPD",heal_mult:"SOINS",exp_mult:"XP",pokedollars_mult:"$"},A={max_hp_mult:"hp",attack_mult:"atk",spattack_mult:"spatk",defense_mult:"def",spdefense_mult:"spdef",speed_mult:"spd",heal_mult:"heal",exp_mult:"exp",pokedollars_mult:"money"};function ue(e,t){if(e.isRegionLocked)return t==="fr"?"Région verrouillée":"Region locked";if(e.isActive)return t==="fr"?"Synergie active":"Active synergy";const n=t==="fr"?"Manque : ":"Missing: ",s=[];if(e.speciesProgress){const i=e.speciesProgress;if(i.pickMode==="any"){const o=Math.max(0,i.required-i.current);o>0&&s.push(`${o} ${t==="fr"?"parmi le groupe":"of group"}`)}else{const o=i.species.filter(a=>!i.matchedSpecies.includes(a));o.length>0&&s.push(o.map(a=>I(a,t)).join(", "))}}if(e.allRequired&&e.progressParts){const i=e.progressParts.filter(o=>o.required>o.current).map(o=>`${o.required-o.current} ${T(o.type,t)}`);i.length>0&&s.push(i.join(", "))}else if(!e.speciesProgress&&e.simpleProgress){const i=Math.max(0,e.simpleProgress.required-e.simpleProgress.current);if(i>0){const o=e.types?.[0],a=o?T(o,t):"Pokémon";s.push(`${i} ${a}`)}}return s.length>0?`${n}${s.join(", ")}`:t==="fr"?"Conditions non remplies":"Requirements not met"}function pe(e,t){const n=[];if(e.allRequired&&e.progressParts&&e.progressParts.length>0){for(const s of e.progressParts){const i=T(s.type,t),o=F[s.type]||"",a=s.current>=s.required,p=!a&&s.current>0,c=a?"met":p?"partial":"unmet",l=s.required===1?a?"✓":"✕":`${Math.min(s.current,s.required)}/${s.required}`;n.push({type:s.type,typeLabel:i,iconUrl:o,current:s.current,required:s.required,state:c,displayStatus:l})}return n}if(e.simpleProgress&&e.types&&e.types.length>0){const s=e.simpleProgress,i=e.types[0];if(i){const o=T(i,t),a=F[i]||"",p=s.current>=s.required,c=!p&&s.current>0,l=p?"met":c?"partial":"unmet",y=s.required===1?p?"✓":"✕":`${Math.min(s.current,s.required)}/${s.required}`;return n.push({type:i,typeLabel:o,iconUrl:a,current:s.current,required:s.required,state:l,displayStatus:y}),n}}return n}function Re(e,t,n={}){const s=N(t),i=O(e),o=w,a=n.regionId,p=typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e.language;return Object.entries(o).filter(([,c])=>!(!c||a&&c.regionId!==a)).sort(([,c],[,l])=>{const y=C(c,s,e)?1:0;return(C(l,s,e)?1:0)-y}).map(([c,l])=>{const y=E(c,l,i),k=re(c,l,i),f=l.types??[],P=l.min_count??0,u=!te(e,l.regionId),r=ie(l,s,e);let m=k.split("!")[1]||k;m=m.replace(/[()]/g,"").trim();const h=r.allRequired?` ${e.t("modal.synergyAnd")} `:` ${e.t("modal.synergyOr")} `,d=[];f.length&&P&&d.push(`${P}x (${f.map($=>$.toUpperCase()).join(h)})`),l.requiredSpecies&&d.push(U(l.requiredSpecies,e).tooltipText);const b=y,g=`${e.t("modal.effectLabel")} : ${m}`,v=u?`${le(e,l.regionId)}

${g}`:`${e.t("modal.requiredLabel")} : ${d.join(" + ")||"—"}

${g}`,q=[];for(const[$,S]of Object.entries(l.effect||{}))typeof S=="number"&&S>0&&q.push({key:$,cls:A[$]||"misc",tag:x[$]||D($,p),val:Math.round(S*100)});const z=u?!1:r.isActive,K=u?!1:!r.isActive&&r.missingCount===1;let R=0,L=0;if(r.speciesProgress&&(r.progressParts||r.simpleProgress)){const $=r.speciesProgress.required,S=r.allRequired&&r.progressParts?r.progressParts.reduce((J,W)=>J+W.required,0):r.simpleProgress?.required??0;L=Math.max($,S),R=Math.max(0,L-r.missingCount)}else r.speciesProgress?(R=Math.min(r.speciesProgress.current,r.speciesProgress.required),L=r.speciesProgress.required):r.allRequired&&r.progressParts?(R=r.progressParts.reduce(($,S)=>$+Math.min(S.current,S.required),0),L=r.progressParts.reduce(($,S)=>$+S.required,0)):r.simpleProgress&&(R=Math.min(r.simpleProgress.current,r.simpleProgress.required),L=r.simpleProgress.required);const V=ue({isActive:z,isRegionLocked:u,speciesProgress:r.speciesProgress,allRequired:r.allRequired,progressParts:r.progressParts,simpleProgress:r.simpleProgress,types:f},p),Y=q.reduce(($,S)=>$+S.val,0),X=pe({allRequired:r.allRequired,progressParts:r.progressParts,simpleProgress:r.simpleProgress,types:f},p);return{id:c,regionId:l.regionId,name:y,shortDesc:m,types:f,tooltipTitle:b,tooltipDesc:v,...r,bonuses:q,effect:l.effect||{},isActive:z,isAlmost:K,isRegionLocked:u,progCurrent:R,progRequired:L,reqTokens:X,missingPhrase:V,totalBonusVal:Y}})}var me={attack_mult:{fr:"Atq.",en:"ATK"},spattack_mult:{fr:"Atq. Spé.",en:"Sp. Atk"},defense_mult:{fr:"Déf.",en:"DEF"},spdefense_mult:{fr:"Déf. Spé.",en:"Sp. Def"},max_hp_mult:{fr:"PV",en:"HP"},speed_mult:{fr:"Vit.",en:"SPD"},exp_mult:{fr:"XP",en:"XP"},heal_mult:{fr:"soins",en:"healing"},pokedollars_mult:{fr:"Pokédollars",en:"Pokédollars"}};function D(e,t){const n=me[e];return n?t==="fr"?n.fr:n.en:e}var ge={normal:"Normal",fire:"Feu",water:"Eau",grass:"Plante",electric:"Électrik",ice:"Glace",fighting:"Combat",poison:"Poison",ground:"Sol",flying:"Vol",psychic:"Psy",bug:"Insecte",rock:"Roche",ghost:"Spectre",dragon:"Dragon",steel:"Acier",dark:"Ténèbres",fairy:"Fée"};function T(e,t){return t==="fr"&&ge[e.toLowerCase()]||e.charAt(0).toUpperCase()+e.slice(1).toLowerCase()}function fe(e,t,n=3){if(!e)return[];const s=typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e.language,i=O(e),o=w,a=j(e),p=[];for(const[c,l]of Object.entries(o)){if(!l||l.regionId&&!a.includes(l.regionId)||C(l,t,e))continue;const y=B(t,l),k=l.types??[],f=l.min_count??0,P=!!l.all_required,u=l.requiredSpecies;let r=0,m=0;const h=[];if(u){const d=u.minCount,b=G(t,u.species),g=Math.min(b.length,d);if(r+=d,m+=g,d-g>0){const v=u.species.filter(q=>!b.includes(q)).map(q=>I(q,s));d>=u.species.length?h.push(s==="fr"?`il manque ${v.join(", ")}`:`missing ${v.join(", ")}`):h.push(s==="fr"?`il manque 1 parmi ${v.join(", ")}`:`missing 1 of ${v.join(", ")}`)}}if(k.length>0&&f>0)if(P)for(const d of k){r+=f;const b=Math.min(y[d]||0,f);m+=b;const g=f-b;if(g>0){const v=T(d,s);h.push(s==="fr"?`il manque ${g>1?`${g} types`:"un type"} ${v}`:`missing ${g>1?`${g}x`:"a"} ${v} type`)}}else{r+=f;let d=0,b=k[0]||"";for(const v of k){const q=y[v]||0;q>d&&(d=q,b=v)}m+=Math.min(d,f);const g=f-d;if(g>0){const v=T(b,s);h.push(s==="fr"?`il manque ${g>1?`${g} types`:"un type"} ${v}`:`missing ${g>1?`${g}x`:"a"} ${v} type`)}}if(r-m===1){const d=[];for(const[b,g]of Object.entries(l.effect||{}))typeof g=="number"&&g>0&&d.push({key:b,cls:A[b]||"misc",tag:x[b]||D(b,s),val:Math.round(g*100)});p.push({id:c,name:E(c,l,i),regionId:l.regionId||"kanto",current:m,required:r,missingDesc:h[0]||(s==="fr"?"il manque 1 Pokémon":"missing 1 Pokémon"),targetBonuses:d})}}return p.slice(0,n)}function ye(e,t){const n=e[t];return typeof n!="number"||n<=0?null:Math.round(n*100)}function de(e,t){const n=t==="heal_mult"||t==="pokedollars_mult"?0:1;if(!(t in e))return null;const s=e[t]-n;return s<=0?null:Math.round(s*100)}function he(e){return e>=7}function be(e){return{synergyCol:e==="fr"?"Synergie":"Synergy",bonusCol:"Bonus",totalLabel:"TOTAL"}}function ke(e,t,n,s=""){const{totalLabel:i}=be(n),o=[];for(const a of ce){const p=de(t,a)??0;p>0&&o.push({key:a,tag:x[a]||D(a,n),cls:A[a]||"misc",totalVal:p})}if(!o.length)for(const a of["attack_mult","spattack_mult","defense_mult","speed_mult"])o.push({key:a,tag:x[a]||"STAT",cls:A[a]||"misc",totalVal:0});return`
    <div class="synergy-matrix-wrapper">
      <table class="synergy-matrix-table synergy-tooltip-table">
        ${`
    <thead>
      <tr class="synergy-matrix-head-row">
        <th class="synergy-matrix-th-name">${n==="fr"?"Synergie":"Synergy"}</th>
        ${o.map(a=>`
          <th class="synergy-matrix-th-stat st--${a.cls}" data-stat-col="${a.key}">
            <span class="st-tag">${a.tag}</span>
          </th>`).join("")}
      </tr>
    </thead>`}
        <tbody>
          ${`
    <tr class="synergy-matrix-row synergy-matrix-row--total synergy-tooltip-table-row--total">
      <td class="synergy-matrix-td-name synergy-tooltip-col-name"><strong>${_(i)}</strong></td>
      ${o.map(a=>`
        <td class="synergy-matrix-td-val synergy-matrix-td-val--total synergy-tooltip-col-bonus st--${a.cls}" data-stat-col="${a.key}">
          +${a.totalVal} %
        </td>`).join("")}
    </tr>`}
          ${e.map(a=>`
      <tr class="synergy-matrix-row synergy-tooltip-table-row">
        <td class="synergy-matrix-td-name synergy-tooltip-col-name"><span>${_(a.name)}</span></td>
        ${o.map(p=>{const c=ye(a.effect,p.key),l=c!==null&&c>0;return`
            <td class="synergy-matrix-td-val${l?" has-val":" is-empty"}" data-stat-col="${p.key}">
              ${l?`+${c} %`:'<span class="synergy-matrix-dot">·</span>'}
            </td>`}).join("")}
      </tr>`).join("")}
        </tbody>
      </table>
    </div>
    ${s}`}function Me(e,t){if(!e)return{title:"Synergies",body:""};const n=typeof e.normalizeLanguage=="function"?e.normalizeLanguage(e.language):e.language,s=N(t),i=ee(s,e),o=O(e),a="tooltip.synergyBtnTitle",p=e.t(a),c=p!==a?p:"Synergies",l=fe(e,s,3),y=l.length?`
      <div class="synergy-almost-active-section">
        <div class="synergy-almost-active-title">
          <span class="synergy-almost-dot"></span>
          <span>${n==="fr"?"Presque actives":"Almost active"}</span>
        </div>
        <div class="synergy-almost-active-list">
          ${l.map(u=>`
            <div class="synergy-almost-item" data-action="openSynergyListModal" data-arg="${u.regionId||"kanto"}:${u.id}" role="button" tabindex="0">
              <div class="synergy-almost-item-left">
                <span class="synergy-almost-name">${_(u.name)}</span>
                <span class="synergy-almost-sep">·</span>
                <span class="synergy-almost-progress">${u.current}/${u.required}</span>
                <span class="synergy-almost-sep">·</span>
                <span class="synergy-almost-missing">${_(u.missingDesc)}</span>
              </div>
              <div class="synergy-almost-item-bonuses">
                ${(u.targetBonuses||[]).map(r=>`
                  <div class="st--inline st--${r.cls}">
                    <span class="st-tag">${r.tag}</span>
                    <span class="st-val">+${r.val} %</span>
                  </div>
                `).join("")}
              </div>
            </div>`).join("")}
        </div>
      </div>`:"";if(!i.length){const u="0 active",r=n==="fr"?"Composez votre équipe pour activer des bonus.":"Build your team to activate bonuses.";return{title:c,body:`
      <div class="team-tooltip-body synergy-tooltip-body synergy-tooltip-empty">
        <header class="modal-head synergy-popover-head">
          <div class="synergy-popover-head-left">
            <img src="img/synergy-off.png" class="synergy-popover-icon" alt="" />
            <span class="section-title">${_(c)}</span>
            <span class="sub synergy-popover-sub synergy-tooltip-summary">${_(u)}</span>
          </div>
          <div class="synergy-popover-head-actions">
            <button type="button" class="btn-2 synergy-popover-guide-btn" data-action="openSynergyListModal" aria-label="${n==="fr"?"Ouvrir le guide":"Open guide"}">Guide</button>
            <button type="button" class="btn-2 x synergy-popover-close" data-action="closeTooltip" aria-label="${n==="fr"?"Fermer":"Close"}">✕</button>
          </div>
        </header>
        <div class="synergy-tooltip-hint">${_(r)}</div>
        ${y}
      </div>`}}const k=n==="fr"?`${i.length} active${i.length>1?"s":""}`:`${i.length} active`,f=[];for(let u=0;u<i.length;u++){const r=i[u];if(!r)continue;const{id:m,def:h}=r,d=Object.values(h.effect||{}).reduce((b,g)=>b+(typeof g=="number"&&g>0?g:0),0);f.push({name:E(m,h,o),effect:h.effect,totalBonus:d})}f.sort((u,r)=>r.totalBonus-u.totalBonus||u.name.localeCompare(r.name));const P=ke(f,se(s,e),n,y);return{title:c,body:`
    <div class="team-tooltip-body synergy-tooltip-body${he(f.length)?" synergy-tooltip-body--wide":""}">
      <header class="modal-head synergy-popover-head">
        <div class="synergy-popover-head-left">
          <img src="img/synergy-on.png" class="synergy-popover-icon" alt="" />
          <span class="section-title">${_(c)}</span>
          <span class="sub synergy-popover-sub synergy-tooltip-summary">${_(k)}</span>
        </div>
        <div class="synergy-popover-head-actions">
          <button type="button" class="btn-2 synergy-popover-guide-btn" data-action="openSynergyListModal" aria-label="${n==="fr"?"Ouvrir le guide":"Open guide"}">Guide</button>
          <button type="button" class="btn-2 x synergy-popover-close" data-action="closeTooltip" aria-label="${n==="fr"?"Fermer":"Close"}">✕</button>
        </div>
      </header>
      ${P}
    </div>`}}export{H as a,Te as i,Re as n,_e as o,Le as r,Me as t};
