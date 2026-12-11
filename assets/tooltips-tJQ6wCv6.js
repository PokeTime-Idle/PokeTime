import{Ht as P,Ri as C,Ui as k,Wt as f,tn as v}from"./i18n-es-CmwnxpMj.js";import{qn as w}from"./modals-v6Sw7Vqb.js";import{c as T}from"./scheduleTooltipHelpers-EbLYwmkc.js";function r(t){const e=Number(t);return Number.isFinite(e)?Math.floor(e):0}function N(t,e){return t&&typeof t.getPrestigeCost=="function"?t.getPrestigeCost(e):Math.max(1,(Number(e)||0)+1)}function A(t,e){return t&&typeof t.getPrestigeStoneCost=="function"?t.getPrestigeStoneCost(e):N(t,e)}function R(){const t=v.prestige_stone;return t?.img?t.img:"https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/comet-shard.png"}function M(t){return t==null?"":typeof t=="string"||typeof t=="number"||typeof t=="boolean"?String(t):""}function S(t){return M(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function $(t,e={}){const n=!!e.signed;return`
        <div class="team-tooltip-stat-grid">
            ${[{key:"maxHp",label:"HP",cls:"hp"},{key:"attack",label:"ATK",cls:"atk"},{key:"spattack",label:"ATK SP",cls:"spatk"},{key:"defense",label:"DEF",cls:"def"},{key:"spdefense",label:"DEF SP",cls:"spdef"},{key:"speed",label:"SPD",cls:"spd"}].map(a=>{const s=r(t[a.key]),l=n?s>=0?`+${s}`:`${s}`:`${s}`;return`
                    <div class="team-tooltip-stat-cell">
                        <span class="team-tooltip-stat-pill ${a.cls}">${a.label}</span>
                        <span class="team-tooltip-stat-value">${l}</span>
                    </div>
                `}).join("")}
        </div>
    `}function F(t,e){if(!t)return"Pokemon";const n=t.isShadow?"Shadow ":"",a=t.isShiny?"Shiny ":"",s=n||a,l=Number(t.prestige)||0;return`${s}${P(e,t.name)}${C(l)}`}function D(t,e,n={}){if(!t||!e)return"";Number(e.prestige);const a=Math.max(1,Number(e.expToNext)||1),s=Math.max(0,Number(e.exp)||0),l=Math.max(0,Math.min(100,s/a*100)),x=k(e.name,e.rarity),g=Number(t.shards[x])||0,p=w(t,e),c=p.shards,m=p.stones,h=t.items?.prestige_stone&&Number(t.items.prestige_stone)||0,o=Number(n.teamContributionRate)||0,i=Number(n.pensionContributionRate)||0,d=[`<span class="team-tooltip-meta-chip">${f("state.levelShort","Lvl")} ${r(e.level)}</span>`,`<span class="team-tooltip-meta-chip">EXP ${r(s)}/${r(a)} (${l.toFixed(1)}%)</span>`,`<span class="team-tooltip-meta-chip">Shards ${r(g)}/${r(c)}</span>`,`<span class="team-tooltip-meta-chip">${f("tooltip.prestigeStones","Prestige stones")} ${r(h)}/${r(m)}</span>`];n.locationLabel&&d.push(`<span class="team-tooltip-meta-chip">${S(n.locationLabel)}</span>`);const y=Array.isArray(n.extraLines)?n.extraLines.filter(b=>b!=null&&String(b).trim().length>0).map(b=>`<div class="team-tooltip-extra-line">${S(b)}</div>`).join(""):"";let u=`
        <div class="team-tooltip-body">
            <div class="team-tooltip-meta-row">${d.join("")}</div>
            ${y?`<div class="team-tooltip-extra">${y}</div>`:""}
            <div class="team-tooltip-section-label">${f("tooltip.teamStats","Stats")}</div>
            ${$(e)}
    `;return o>0&&(u+=`
            <div class="team-tooltip-section-label">${f("tooltip.teamContribution","Team contribution ({percent}%)",{percent:(o*100).toFixed(0)})}</div>
            ${$({maxHp:e.maxHp*o,attack:e.attack*o,spattack:e.spattack*o,defense:e.defense*o,spdefense:e.spdefense*o,speed:e.speed*o},{signed:!0})}
        `),i>0&&(u+=`
            <div class="team-tooltip-section-label">${f("tooltip.daycareContribution","Daycare contribution ({percent}%)",{percent:(i*100).toFixed(0)})}</div>
            ${$({maxHp:e.maxHp*i,attack:e.attack*i,spattack:e.spattack*i,defense:e.defense*i,spdefense:e.spdefense*i,speed:e.speed*i},{signed:!0})}
        `),u+="</div>",u}function E(t,e,n,a,s=8){if(!e||typeof window>"u")return;const l=e.getBoundingClientRect(),x=l.left+l.width/2,g=l.top+l.height/2,p=T(t);let c=x+n,m=window.innerHeight-g+a;t.style.transform="none",t.style.left=`${c/p}px`,t.style.bottom=`${m/p}px`;const h=t.getBoundingClientRect(),o=h.width||t.offsetWidth*p,i=h.height||t.offsetHeight*p;if(o>0){const d=Math.max(s,window.innerWidth-o-s);c=Math.max(s,Math.min(c,d)),t.style.left=`${c/p}px`}if(i>0){const d=Math.max(s,window.innerHeight-i-s);m=Math.max(s,Math.min(m,d)),t.style.bottom=`${m/p}px`}}export{A as a,E as c,N as i,F as l,S as n,R as o,r,D as s,$ as t};
