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
})(window.KursBilder.B1);
