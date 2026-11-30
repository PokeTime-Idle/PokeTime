import{Wt as P,Yt as k}from"./index-BkXP43Oj.js";import{qn as C}from"./modals-DI-DHzYi.js";import{t as v}from"./shopAndAggregation-DcxDZT-n.js";import{S as m,b as w}from"./i18n-Dv0GGroZ.js";function l(t){const e=Number(t);return Number.isFinite(e)?Math.floor(e):0}function T(t,e){return t&&typeof t.getPrestigeCost=="function"?t.getPrestigeCost(e):Math.max(1,(Number(e)||0)+1)}function A(t,e){return t&&typeof t.getPrestigeStoneCost=="function"?t.getPrestigeStoneCost(e):T(t,e)}function F(){const t=v.prestige_stone;return t?.img?t.img:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/comet-shard.png"}function N(t){return t==null?"":typeof t=="string"||typeof t=="number"||typeof t=="boolean"?String(t):""}function S(t){return N(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function g(t,e={}){const n=!!e.signed;return`
        <div class="team-tooltip-stat-grid">
            ${[{key:"maxHp",label:"HP",cls:"hp"},{key:"attack",label:"ATK",cls:"atk"},{key:"spattack",label:"ATK SP",cls:"spatk"},{key:"defense",label:"DEF",cls:"def"},{key:"spdefense",label:"DEF SP",cls:"spdef"},{key:"speed",label:"SPD",cls:"spd"}].map(i=>{const s=l(t[i.key]),a=n?s>=0?`+${s}`:`${s}`:`${s}`;return`
                    <div class="team-tooltip-stat-cell">
                        <span class="team-tooltip-stat-pill ${i.cls}">${i.label}</span>
                        <span class="team-tooltip-stat-value">${a}</span>
                    </div>
                `}).join("")}
        </div>
    `}function R(t,e){if(!t)return"Pokemon";const n=t.isShadow?"Shadow ":"",i=t.isShiny?"Shiny ":"",s=n||i,a=Number(t.prestige)||0;return`${s}${w(e,t.name)}${P(a)}`}function D(t,e,n={}){if(!t||!e)return"";Number(e.prestige);const i=Math.max(1,Number(e.expToNext)||1),s=Math.max(0,Number(e.exp)||0),a=Math.max(0,Math.min(100,s/i*100)),b=k(e.name,e.rarity),x=Number(t.shards[b])||0,r=C(t,e),c=r.shards,d=r.stones,f=t.items?.prestige_stone&&Number(t.items.prestige_stone)||0,o=Number(n.teamContributionRate)||0,p=Number(n.pensionContributionRate)||0,$=[`<span class="team-tooltip-meta-chip">${m("state.levelShort","Lvl")} ${l(e.level)}</span>`,`<span class="team-tooltip-meta-chip">EXP ${l(s)}/${l(i)} (${a.toFixed(1)}%)</span>`,`<span class="team-tooltip-meta-chip">Shards ${l(x)}/${l(c)}</span>`,`<span class="team-tooltip-meta-chip">${m("tooltip.prestigeStones","Prestige stones")} ${l(f)}/${l(d)}</span>`];n.locationLabel&&$.push(`<span class="team-tooltip-meta-chip">${S(n.locationLabel)}</span>`);const y=Array.isArray(n.extraLines)?n.extraLines.filter(u=>u!=null&&String(u).trim().length>0).map(u=>`<div class="team-tooltip-extra-line">${S(u)}</div>`).join(""):"";let h=`
        <div class="team-tooltip-body">
            <div class="team-tooltip-meta-row">${$.join("")}</div>
            ${y?`<div class="team-tooltip-extra">${y}</div>`:""}
            <div class="team-tooltip-section-label">${m("tooltip.teamStats","Stats")}</div>
            ${g(e)}
    `;return o>0&&(h+=`
            <div class="team-tooltip-section-label">${m("tooltip.teamContribution","Team contribution ({percent}%)",{percent:(o*100).toFixed(0)})}</div>
            ${g({maxHp:e.maxHp*o,attack:e.attack*o,spattack:e.spattack*o,defense:e.defense*o,spdefense:e.spdefense*o,speed:e.speed*o},{signed:!0})}
        `),p>0&&(h+=`
            <div class="team-tooltip-section-label">${m("tooltip.daycareContribution","Daycare contribution ({percent}%)",{percent:(p*100).toFixed(0)})}</div>
            ${g({maxHp:e.maxHp*p,attack:e.attack*p,spattack:e.spattack*p,defense:e.defense*p,spdefense:e.spdefense*p,speed:e.speed*p},{signed:!0})}
        `),h+="</div>",h}function E(t,e,n,i,s=8){if(!e||typeof window>"u")return;const a=e.getBoundingClientRect(),b=a.left+a.width/2,x=a.top+a.height/2;let r=b+n,c=window.innerHeight-x+i;t.style.transform="none",t.style.left=`${r}px`,t.style.bottom=`${c}px`;const d=t.offsetWidth,f=t.offsetHeight;if(d>0){const o=Math.max(s,window.innerWidth-d-s);r=Math.max(s,Math.min(r,o)),t.style.left=`${r}px`}if(f>0){const o=Math.max(s,window.innerHeight-f-s);c=Math.max(s,Math.min(c,o)),t.style.bottom=`${c}px`}}export{A as a,E as c,T as i,R as l,S as n,F as o,l as r,D as s,g as t};
