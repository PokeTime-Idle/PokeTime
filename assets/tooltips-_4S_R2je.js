import{Ut as m,Vt as P,en as k,ki as C,wi as v}from"./i18n-es-Bg3GBOLq.js";import{qn as w}from"./modals-CPryduMY.js";function p(t){const e=Number(t);return Number.isFinite(e)?Math.floor(e):0}function T(t,e){return t&&typeof t.getPrestigeCost=="function"?t.getPrestigeCost(e):Math.max(1,(Number(e)||0)+1)}function _(t,e){return t&&typeof t.getPrestigeStoneCost=="function"?t.getPrestigeStoneCost(e):T(t,e)}function L(){const t=k.prestige_stone;return t?.img?t.img:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/comet-shard.png"}function N(t){return t==null?"":typeof t=="string"||typeof t=="number"||typeof t=="boolean"?String(t):""}function S(t){return N(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function g(t,e={}){const n=!!e.signed;return`
        <div class="team-tooltip-stat-grid">
            ${[{key:"maxHp",label:"HP",cls:"hp"},{key:"attack",label:"ATK",cls:"atk"},{key:"spattack",label:"ATK SP",cls:"spatk"},{key:"defense",label:"DEF",cls:"def"},{key:"spdefense",label:"DEF SP",cls:"spdef"},{key:"speed",label:"SPD",cls:"spd"}].map(o=>{const s=p(t[o.key]),a=n?s>=0?`+${s}`:`${s}`:`${s}`;return`
                    <div class="team-tooltip-stat-cell">
                        <span class="team-tooltip-stat-pill ${o.cls}">${o.label}</span>
                        <span class="team-tooltip-stat-value">${a}</span>
                    </div>
                `}).join("")}
        </div>
    `}function A(t,e){if(!t)return"Pokemon";const n=t.isShadow?"Shadow ":"",o=t.isShiny?"Shiny ":"",s=n||o,a=Number(t.prestige)||0;return`${s}${P(e,t.name)}${v(a)}`}function F(t,e,n={}){if(!t||!e)return"";Number(e.prestige);const o=Math.max(1,Number(e.expToNext)||1),s=Math.max(0,Number(e.exp)||0),a=Math.max(0,Math.min(100,s/o*100)),x=C(e.name,e.rarity),b=Number(t.shards[x])||0,r=w(t,e),c=r.shards,d=r.stones,f=t.items?.prestige_stone&&Number(t.items.prestige_stone)||0,i=Number(n.teamContributionRate)||0,l=Number(n.pensionContributionRate)||0,$=[`<span class="team-tooltip-meta-chip">${m("state.levelShort","Lvl")} ${p(e.level)}</span>`,`<span class="team-tooltip-meta-chip">EXP ${p(s)}/${p(o)} (${a.toFixed(1)}%)</span>`,`<span class="team-tooltip-meta-chip">Shards ${p(b)}/${p(c)}</span>`,`<span class="team-tooltip-meta-chip">${m("tooltip.prestigeStones","Prestige stones")} ${p(f)}/${p(d)}</span>`];n.locationLabel&&$.push(`<span class="team-tooltip-meta-chip">${S(n.locationLabel)}</span>`);const y=Array.isArray(n.extraLines)?n.extraLines.filter(u=>u!=null&&String(u).trim().length>0).map(u=>`<div class="team-tooltip-extra-line">${S(u)}</div>`).join(""):"";let h=`
        <div class="team-tooltip-body">
            <div class="team-tooltip-meta-row">${$.join("")}</div>
            ${y?`<div class="team-tooltip-extra">${y}</div>`:""}
            <div class="team-tooltip-section-label">${m("tooltip.teamStats","Stats")}</div>
            ${g(e)}
    `;return i>0&&(h+=`
            <div class="team-tooltip-section-label">${m("tooltip.teamContribution","Team contribution ({percent}%)",{percent:(i*100).toFixed(0)})}</div>
            ${g({maxHp:e.maxHp*i,attack:e.attack*i,spattack:e.spattack*i,defense:e.defense*i,spdefense:e.spdefense*i,speed:e.speed*i},{signed:!0})}
        `),l>0&&(h+=`
            <div class="team-tooltip-section-label">${m("tooltip.daycareContribution","Daycare contribution ({percent}%)",{percent:(l*100).toFixed(0)})}</div>
            ${g({maxHp:e.maxHp*l,attack:e.attack*l,spattack:e.spattack*l,defense:e.defense*l,spdefense:e.spdefense*l,speed:e.speed*l},{signed:!0})}
        `),h+="</div>",h}function R(t,e,n,o,s=8){if(!e||typeof window>"u")return;const a=e.getBoundingClientRect(),x=a.left+a.width/2,b=a.top+a.height/2;let r=x+n,c=window.innerHeight-b+o;t.style.transform="none",t.style.left=`${r}px`,t.style.bottom=`${c}px`;const d=t.offsetWidth,f=t.offsetHeight;if(d>0){const i=Math.max(s,window.innerWidth-d-s);r=Math.max(s,Math.min(r,i)),t.style.left=`${r}px`}if(f>0){const i=Math.max(s,window.innerHeight-f-s);c=Math.max(s,Math.min(c,i)),t.style.bottom=`${c}px`}}export{_ as a,R as c,T as i,A as l,S as n,L as o,p as r,F as s,g as t};
