/* SPIKIU · KURS ENGLISCH · BILDER (30.12.2026) — nur Zeichnungen, die es in kurs-bilder.js und kurs-bilder-stunden.js nicht gibt. Gleicher Stil. */
(function(B1){
'use strict';
const Z=i=>`<svg viewBox="-70 -100 140 122" aria-hidden="true">${i}</svg>`;
/* Becher mit Deckel, Boden bei y=0, Höhe etwa 80 */
const becher=(x,y,s,f)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-27 -66h54l-8 74h-38z" fill="#fff" stroke="#cfd6e2" stroke-width="3" stroke-linejoin="round"/><path d="M-24.500 -44h49l-3.700 34h-41.600z" fill="${f}"/><path d="M-31 -72h62v10h-62z" fill="#5b3323"/><path d="M-25 -82h50l4 11h-58z" fill="#7a4a35"/></g>`;
Object.assign(B1,{
 togo:Z(becher(0,8,1.12,'#c98549')+'<path d="M-10 -22q0 -10 10 -10t10 10q0 9 -10 9t-10 -9z" fill="#5b3323"/><path d="M0 -31q-5 9 0 17" fill="none" stroke="#c98549" stroke-width="3"/>'),
 regular:Z(becher(-46,8,.54,'#cfd6e2')+'<rect x="-28" y="-76" width="50" height="92" rx="13" fill="#ffd24a"/>'+becher(-3,8,.74,'#d8402f')+becher(44,8,.88,'#cfd6e2')),
 check:Z('<path d="M-36 -94h72v98l-12 -9l-12 9l-12 -9l-12 9l-12 -9l-12 9z" fill="#fff" stroke="#cfd6e2" stroke-width="3"/><path d="M-24 -76h30M-24 -60h22M-24 -44h28" stroke="#9aa3b5" stroke-width="6"/><path d="M16 -76h8M16 -60h8M16 -44h8" stroke="#9aa3b5" stroke-width="6"/><path d="M-24 -28h48" stroke="#15163a" stroke-width="4"/><text x="25" y="-8" text-anchor="end" style="font:900 17px Nunito,sans-serif" fill="#15163a">$3.50</text>')
});
/* Lektion 1 neu (01.01.2027): eine Karte für jede Wendung aus dem Gespräch */
const innen=k=>B1[k].replace(/<svg[^>]*>|<\/svg>/g,''),teil=(k,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${innen(k)}</g>`,
 wer=(n,x,y,s)=>window.KursBilder.fig(n,x,y,s,'froh').replace(/ data-fig="[^"]*"/,''),
 schrift=(t,x,y,g,f='#15163a')=>`<text x="${x}" y="${y}" text-anchor="middle" style="font:900 ${g}px Nunito,sans-serif" fill="${f}">${t}</text>`,
 frage=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd24a"/>${schrift('?',x,y+r*.5,r*1.5)}`,
 nein=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d8402f" stroke="#fff" stroke-width="3"/><path d="M${x-r*.4} ${y-r*.4}l${r*.8} ${r*.8}M${x+r*.4} ${y-r*.4}l${-r*.8} ${r*.8}" stroke="#fff" stroke-width="${r*.28}" stroke-linecap="round"/>`,
 winken='<g fill="none" stroke="#8a8fa8" stroke-width="4" stroke-linecap="round"><path d="M31 -66q-7 7 -6 16M62 -70q7 7 6 16"/></g><path d="M37 -32v-26M43 -34v-32M49 -34v-32M55 -32v-27" stroke="#8a5a3c" stroke-width="6.500" stroke-linecap="round"/><path d="M34 -40h24v12q0 11 -12 11t-12 -11z" fill="#8a5a3c"/><path d="M36 -30l-7 -9" stroke="#8a5a3c" stroke-width="6.500" stroke-linecap="round"/>',
 schild=t=>`<path d="M-60 -42l24 -30h88a10 10 0 0 1 10 10v40a10 10 0 0 1 -10 10h-88z" fill="#fff" stroke="#cfd6e2" stroke-width="3.500" stroke-linejoin="round"/><circle cx="-38" cy="-42" r="6" fill="#d8402f"/>${t}`;
const mund=(x,y,t)=>`<path d="M${x-31} ${y-23}h62a9 9 0 0 1 9 9v28a9 9 0 0 1 -9 9h-44l-16 13l3 -13h-5a9 9 0 0 1 -9 -9v-28a9 9 0 0 1 9 -9z" fill="#fff" stroke="#cfd6e2" stroke-width="3"/>${t}`;
Object.assign(B1,{
 hi:Z(wer('passantin',-20,-36,.47)+winken),
 nothanks:Z(teil('cafe',0,2,.95)+nein(44,-74,21)),
 greatday:Z(teil('sol',26,-40,.56)+wer('kellner',-24,-36,.47)),
 forhere:Z(teil('cafe',0,-20,.72)+'<path d="M-62 -18h124v9h-124z" fill="#a8693a"/><path d="M-6 -9h12v27h-12z" fill="#8a5636"/><path d="M-26 16h52" stroke="#8a5636" stroke-width="7" stroke-linecap="round"/>'),
 heretogo:Z(teil('cafe',-36,6,.56)+teil('togo',42,6,.56)+frage(2,-74,19)),
 threefifty:Z(schild(schrift('$3.50',14,-32,31))),
 howmuch:Z(schild(schrift('$',-6,-28,40)+frage(32,-42,19))),
 getyou:Z(wer('kellner',-30,-30,.46)+mund(26,-70,teil('cafe',14,-58,.26)+schrift('?',42,-61,26))),
 else:Z(teil('cafe',-30,8,.62)+'<path d="M14 -28h24M26 -40v24" stroke="#5f9f4a" stroke-width="9" stroke-linecap="round"/>'+frage(50,-66,18)),
 applejuice:Z('<path d="M-46 -78h52l-7 92h-38z" fill="#fff" stroke="#bcd6e6" stroke-width="3.500" stroke-linejoin="round"/><path d="M-42.500 -58h45l-5.500 69h-34z" fill="#eeb63c"/><path d="M-10 -60l12 -36" stroke="#d8402f" stroke-width="6" stroke-linecap="round"/>'+teil('manzana',36,8,.52)),
 nosugar:Z(teil('azucar',0,2,.95)+nein(44,-74,21))
});
})(window.KursBilder.B1);
