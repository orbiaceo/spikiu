/* ══════════════════════════════════════════════════════════════════
   SPIKIU · CAPY-WEGWEISER  (Leo, 24.12.2026 · Vorlage: prototyp-capy-wegweiser.html)
   Spikiu antippen: Tipp nach Zeit und Lust, Suche, Hilfe bei Übungen. Fester Ablauf, keine KI, keine Tokens.

   Einbau auf einer Seite:
     <script src="/capy-wegweiser.js" data-ort="haus" defer></script>
   data-ort: haus | gramatica | kurs. Neue Räume: unten in ANDOCKEN ergänzen.
   Im Kurs (kurs.html) ruft die Seite selbst: window.spikiuCapy.oeffne(). Kein schwebender Spikiu, keine Wege aus dem Kurs hinaus;
   window.spikiuCapyKurs = () => ({sagt, fragen:[{t,a,ton}]}) sagt, was man auf dieser Seite fragen kann. Alles dazu hängt an KURS.
   Eine Seite kann sagen, worum es gerade geht:  window.spikiuCapyHier = () => ({id:'9.1', ueben:true})
   Er erscheint nur für Deutsch → Spanisch (nur dafür gibt es Gramática und seine Texte).
   Lädt das Register (capy-register.js) erst bei Leerlauf oder beim ersten Antippen. Eigener Schatten-Baum:
   Der Stil der Seite und sein Stil berühren sich nicht.
   ══════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
if(window.spikiuCapy)return;
const ORT=(document.currentScript&&document.currentScript.dataset.ort)||'haus',KURS=ORT==='kurs';
const nutzer=()=>{try{return JSON.parse(localStorage.getItem('spikiu_user')||'{}')||{}}catch(e){return{}}};
{const p=nutzer().profile||{};if(!KURS&&((p.muttersprache||'de')!=='de'||(p.zielsprache||'es')!=='es'))return}
const NAME=((String(nutzer().name||'').trim().split(/\s+/)[0]||'').match(/^[\p{L}'’-]{1,20}/u)||[''])[0];
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ── Bühne im Schatten-Baum ── */
const host=document.createElement('div');host.id='spk-capy-wegweiser';const W=host.attachShadow({mode:'open'});
const $=i=>W.getElementById(i),es=t=>`<span lang="es">${t}</span>`;
const STIL=`
:host{all:initial;--minz:#eef7f1;--ink:#15163a;--mut:#56626b;--line:#cfe3d7;--btn:#c9ecd9;--sun:#ffd24a;color:var(--ink);font:600 17px/1.45 Nunito,'DM Sans',system-ui,sans-serif}
*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}p{margin:0}a{color:inherit}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:3px solid #1f93b0;outline-offset:2px}
[lang=es]{font-family:Lora,Literata,Georgia,serif}
#rufer{position:fixed;z-index:55;padding:0;border:0;background:none;width:76px;height:76px;right:max(12px,calc(50vw - 330px));bottom:calc(76px + env(safe-area-inset-bottom,0px));filter:drop-shadow(0 6px 10px rgba(21,22,58,.18))}
#rufer svg{width:100%;height:100%;display:block;overflow:visible}
#rufer.gramatica{z-index:16;width:46px;height:46px;right:max(30px,calc(50vw - 256px));bottom:auto;top:calc(env(safe-area-inset-top,0px) + 68px);filter:none}
#huelle{z-index:200!important}
.karte{background:#fff;border-radius:20px;padding:16px 18px;display:grid;gap:10px;text-align:left}.karte .gr{font-size:26px;line-height:1.15}.karte .de{color:var(--mut);font-size:15px}
.bsp{display:grid;gap:10px}.bsp b{display:block;font-size:19px}
#opt a{display:flex;align-items:center;min-height:54px;padding:8px 16px;border-radius:16px;border:1.5px solid var(--line);background:#fff;font-weight:700;text-decoration:none}#opt a.hier{background:var(--sun);border-color:var(--sun)}
#gross svg{width:100%;height:100%;display:block;overflow:visible}
.schwebt{animation:float 4s ease-in-out infinite}@keyframes float{50%{transform:translateY(-8px)}}
#rufer.winkt .capy{animation:winkt .5s ease-in-out 3}@keyframes winkt{25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}
.capy *{transform-box:view-box}
.kopf{transform-origin:40px 42px}.pfote{transform-origin:58px 66px;transition:transform .3s}
.arm,.arm2,.gaehn,.lider,.zz{opacity:0;transition:opacity .2s}
.nickt .kopf{animation:nick .38s ease-in-out 2}@keyframes nick{50%{transform:translateY(4px)}}
.schuettelt .kopf{animation:schuett .3s ease-in-out 2}@keyframes schuett{25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
.gruebelt .kopf{transform:rotate(-7deg)}.kopf{transition:transform .35s}
.gruebelt .arm{opacity:1}.gruebelt .pfote{animation:kratz .26s linear 5 forwards}
@keyframes kratz{0%,100%{transform:translate(-1px,-46px)}50%{transform:translate(2px,-41px)}}
.gruesst .arm2{opacity:1}.gruesst .pfote{animation:gruesst .5s ease-in-out 4 forwards}.gruesst .kopf{transform:rotate(-5deg)}
@keyframes gruesst{0%,100%{transform:translate(12px,-36px)}50%{transform:translate(18px,-33px)}}
.gaehnt .gaehn{opacity:1}.gaehnt .spk-capy-mouth{opacity:0}.gaehnt .kopf{transform:translateY(-3px) rotate(4deg)}
.gaehnt .spk-capy-eyes,.schlaeft .spk-capy-eyes{opacity:0}.gaehnt .lider,.schlaeft .lider{opacity:1}
.schlaeft .kopf{transform:translateY(6px) rotate(6deg)}.schlaeft .zz{animation:zz 2.6s ease-out infinite}
@keyframes zz{0%{opacity:0;transform:translate(0,6px)}40%{opacity:1}100%{opacity:0;transform:translate(8px,-10px)}}
#huelle{position:fixed;inset:0;background:rgba(21,22,58,.34);z-index:10;display:flex;align-items:flex-end;justify-content:center;animation:auf .2s}
@keyframes auf{from{opacity:0}}
#blatt{width:100%;max-width:520px;max-height:calc(100% - 84px);background:var(--minz);border-radius:28px 28px 0 0;padding:0 18px calc(18px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;animation:hoch .34s cubic-bezier(.2,1.1,.4,1)}
@keyframes hoch{from{transform:translateY(60%)}}
.oben{display:flex;align-items:flex-end;justify-content:space-between;margin-top:-62px;flex:none}
#gross{width:128px;height:128px;margin-inline:auto;border:0;background:none;padding:0}
.oben .r{width:48px;height:48px;border-radius:50%;border:0;background:none;font-size:24px;margin-bottom:14px}
.rolle{grid-auto-rows:max-content;overflow-y:auto;padding:4px 2px 2px;display:grid;gap:12px}
#blase{background:#fff;border-radius:20px;padding:14px 18px;font-size:19px;line-height:1.38;font-weight:700;text-align:center;min-height:56px;text-wrap:balance}
#blase [lang=es]{font-size:1.04em}
#neben{text-align:center;color:var(--mut);font-size:15px;min-height:1.4em}
#opt{display:grid;gap:8px}
#opt button{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;min-height:54px;padding:8px 16px;border-radius:16px;border:1.5px solid var(--line);background:#fff;font-weight:700;animation:rein .28s both}
@keyframes rein{from{opacity:0;transform:translateY(8px)}}
#opt button.hier{background:var(--sun);border-color:var(--sun)}#opt button.leise{background:none;border-color:transparent;justify-content:center;min-height:46px}
#opt small{font-size:14.5px;text-align:right}
#opt span[lang=es]{font-size:16px;font-weight:500;text-align:right}
#frag{display:flex;background:#fff;border:2px solid var(--ink);border-radius:18px;overflow:hidden}#frag:focus-within{border-color:#1f93b0}
#q{flex:1;border:0;background:none;font:700 17px Nunito,'DM Sans',sans-serif;color:var(--ink);padding:0 4px 0 16px;min-height:52px;outline:0;appearance:none}#q::placeholder{color:var(--mut);font-weight:600}#frag button{border:0;background:none;width:54px;display:grid;place-items:center}
#treffer{display:grid;gap:8px}#treffer:empty{display:none}#treffer p{color:var(--mut);font-size:15px}
#treffer>button{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left;min-height:52px;padding:7px 16px;border-radius:16px;border:1.5px solid var(--line);background:#fff;font-weight:700}#treffer small{font-size:14px;color:var(--mut);font-weight:600;text-align:right}
#treffer .tb{flex:none;width:44px;height:44px;margin:0 -2px 0 -6px;display:grid;place-items:center}#treffer .tb svg{width:100%;height:100%;display:block}#treffer .tb+span{margin-right:auto}#treffer>.hier{background:var(--sun);border-color:var(--sun)}#treffer>.leise{background:none;border-color:transparent;justify-content:center}
.bei{display:flex;flex-wrap:wrap;gap:8px}.bei button{border:0;background:var(--btn);border-radius:14px;min-height:44px;padding:6px 14px;font-weight:700}
#blatt.sucht{align-self:flex-start;height:100%;max-height:none;border-radius:0}.sucht .oben{margin-top:8px}.sucht #gross{width:84px;height:84px}.sucht #blase,.sucht #neben,.sucht #opt{display:none}.sucht .rolle{align-content:start;padding-top:12px}
#blatt:not(.fragt):not(.sucht) #frag{display:none}
.zf{border-top:1.5px solid var(--line);padding-top:12px}.zf div{display:grid;grid-template-columns:1fr 1fr;gap:2px 12px;font-size:18px;font-weight:600}.zf .da{background:var(--sun);border-radius:6px;padding-inline:6px;margin-inline:-6px;justify-self:start}
@media(max-height:660px){#opt button{min-height:46px;padding-block:5px}#blase{font-size:17px;padding-block:10px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}`+(KURS?`
:host{--minz:#fffaf0;--mut:#5c5a66;--line:#e6dcc6;--btn:#ffe9a6}[lang=es]{font-family:inherit;font-weight:900}#rufer{display:none}
#opt span[lang=es]{font-weight:900}#blase{border:3px solid var(--line);text-align:left;font-weight:700}#opt button{border-width:3px;font-weight:800;min-height:56px}#opt button.leise{border-color:transparent;color:#0f6079}#frag{border-width:3px;border-color:var(--line);border-radius:18px}#frag:focus-within{border-color:#1f7fa0}`:'');
/* Kanonisches Spikiu-SVG, 1:1; nur in Gruppen gefasst (Kopf, Augen, Pfote) + Gähnmund, Lider, Arm */
const CAPY=`<svg class="capy" viewBox="0 0 80 80" fill="none" aria-hidden="true"><ellipse cx="40" cy="50" rx="28" ry="20" fill="#c9956a"/><g class="kopf"><ellipse cx="40" cy="28" rx="18" ry="15" fill="#c9956a"/><ellipse cx="40" cy="36" rx="10" ry="7" fill="#b8845a"/><ellipse cx="40" cy="33" rx="4" ry="2.5" fill="#8b5e3c"/><circle cx="38" cy="33" r="1" fill="#6b4226"/><circle cx="42" cy="33" r="1" fill="#6b4226"/><g class="spk-capy-eyes"><circle cx="33" cy="24" r="3.5" fill="#3d2b1f"/><circle cx="47" cy="24" r="3.5" fill="#3d2b1f"/><circle cx="34" cy="23" r="1.2" fill="#fff"/><circle cx="48" cy="23" r="1.2" fill="#fff"/></g><path class="lider" d="M29.5 24 Q33 27 36.5 24 M43.5 24 Q47 27 50.5 24" stroke="#3d2b1f" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="26" cy="17" rx="6" ry="5" fill="#b8845a"/><ellipse cx="54" cy="17" rx="6" ry="5" fill="#b8845a"/><path class="spk-capy-mouth" d="M36 38 Q40 41 44 38" stroke="#8b5e3c" stroke-width="1.5" stroke-linecap="round" fill="none"/><ellipse class="gaehn" cx="40" cy="39.5" rx="4" ry="4.6" fill="#6b4226"/></g><path class="arm2" d="M60 54 Q74 50 73 34" stroke="#c9956a" stroke-width="8" stroke-linecap="round"/><path class="arm" d="M61 52 Q70 38 60 22" stroke="#c9956a" stroke-width="8" stroke-linecap="round"/><ellipse cx="22" cy="66" rx="7" ry="5" fill="#b8845a"/><ellipse cx="34" cy="68" rx="7" ry="5" fill="#b8845a"/><ellipse cx="46" cy="68" rx="7" ry="5" fill="#b8845a"/><ellipse class="pfote" cx="58" cy="66" rx="7" ry="5" fill="#b8845a"/><text class="zz" x="62" y="14" font-size="11" font-weight="800" fill="#56626b">z</text></svg>`;
W.innerHTML=`<style>${STIL}</style><button id="rufer" class="${ORT} schwebt" aria-label="Spikiu fragen">${CAPY}</button>
<div id="huelle" hidden><section id="blatt" role="dialog" aria-modal="true" aria-label="Spikiu hilft">
 <div class="oben"><button class="r" id="zurueck" aria-label="Eine Frage zurück">‹</button><button id="gross" aria-label="Spikiu kraulen">${CAPY}</button><button class="r" id="zu" aria-label="Schließen">×</button></div>
 <div class="rolle"><p id="blase" aria-live="polite"></p><p id="neben"></p><div id="opt"></div>
 <form id="frag" role="search"><input id="q" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ein Wort oder ein Thema" aria-label="Frag Spikiu"><button aria-label="Suchen"><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button></form><div id="treffer" aria-live="polite"></div></div>
</section></div>`;
const klein=$('rufer').firstChild,gross=$('gross').firstChild;

/* ── Laden: Helfer und Register nur einmal, Register so spät wie möglich ── */
const hol=src=>new Promise((ok,nein)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();nein()};document.head.append(s)});
const belebe=()=>{spkCapyAlive(klein,{tapTarget:$('rufer')});spkCapyAlive(gross,{tapTarget:$('gross')});const v=document.getElementById('spk-capy-vivo-style');if(v)W.append(v.cloneNode(true))};
let G=null,laeuft=null;
const laden=()=>laeuft=laeuft||(window.SPK_CAPY_REGISTER?Promise.resolve():hol('/capy-register.js')).then(()=>{G=motor(window.SPK_CAPY_REGISTER)}).catch(e=>{laeuft=null;throw e});
let offen=false,satzDa=false;
const KENNT='spk_capy_kennt',kennt=()=>{try{return !!localStorage.getItem(KENNT)}catch(e){return true}};
function oeffne(){if(offen)return;offen=true;satzDa=false;try{localStorage.setItem(KENNT,'1')}catch(e){}const t=document.querySelector('.spk-cw-tipp');if(t)t.remove();laden().then(()=>{document.documentElement.classList.add('spk-cw-offen');$('huelle').hidden=false;$('rufer').style.visibility='hidden';G.los();$('zu').focus({preventScroll:true})}).catch(()=>{offen=false;if(!KURS)location.href='/faq.html'})}
function winke(){const r=$('rufer');r.classList.remove('winkt');void r.offsetWidth;r.classList.add('winkt')}

/* ══ DER MOTOR ══ */
function motor(REGISTER){
const GRAM=REGISTER.g,VERB=REGISTER.v,WORT=REGISTER.w,REGIO=REGISTER.r,T={};GRAM.forEach(g=>T[g.id]=g);
const hier=()=>{let h=null;try{h=window.spikiuCapyHier&&window.spikiuCapyHier()}catch(e){}return h&&T[h.id]?h:null};

/* ── Räume: Name, Zeile, Farbe, Minuten (wie haus.html tuerWege()), Premium, Adresse ── */
const SP='&von=wortschatz&zurueck=haus';
const Z={roman:['Lernroman','Eine Geschichte, die mit dir mitwächst.','',12,0,'learnroman.html'],oido:['Feines Ohr','Hör ein Wort, tipp das Bild.','',4,0,'spiele.html?spiel=oido'+SP],korb:['Der Korb','Hör ein Wort, leg es in den richtigen Korb.','',4,0,'spiele.html?spiel=mercado'+SP],
 regio:['Regionalismen','Wie man es in verschiedenen Gegenden sagt.','',5,0,'regional.html'],gef:['Geführtes Gespräch','Ich gebe dir Sätze zur Auswahl.','',10,0,'gefuehrt.html'],frei:['Freies Gespräch','Du sagst, was du willst. Ich antworte.','',10,1,'szene.html'],
 schreib:['Schreibwerkstatt','Eine kurze Nachricht, ich schau drauf.','',8,1,'schreibwerkstatt.html'],karten:['Karten','Deine Wörter wiedersehen, Karte für Karte.','',5,0,'gym.html?zurueck=haus'],gram:['Gramática','Grammatik ohne Schnickschnack, Karte für Karte.','',6,0,'buch/Gramatica-Karten.html'],
 lese:['Leseverstehen','Ein kurzer Text aus dem Alltag, drei Fragen.','',6,1,'taller.html'],golpe:['Der Schlag','Wo liegt der Schlag? Tipp die starke Silbe.','',4,0,'spiele.html?spiel=golpe'+SP],pinata:['Piñata','Schlag zu und fang den Eindringling.','',0,0,'spiele.html?spiel=pinata&zurueck=haus'],globos:['Luftballons','Lass die Wörter in der richtigen Reihenfolge platzen.','',0,0,'spiele.html?spiel=globos&zurueck=haus']};
const gehZu=url=>{schliess();location.href='/'+url};
/* Mehrere Räume = kleiner Ablauf: der Rest wartet, bis man ihn wieder antippt (3 Stunden) */
const PLAN='spk_capy_plan';
function raum(rr,lage){const [k,...rest]=rr;try{rest.length?sessionStorage.setItem(PLAN,JSON.stringify({r:rest,ts:Date.now()})):sessionStorage.removeItem(PLAN)}catch(e){}gehZu(Z[k][5]+(lage?'?thema='+encodeURIComponent(lage):''))}
function plan(){try{const p=JSON.parse(sessionStorage.getItem(PLAN)||'null');return p&&Date.now()-p.ts<108e5&&p.r.every(k=>Z[k])?p.r:null}catch(e){return null}}
function gram(id,ueb){if(window.spikiuGramGeh){schliess();window.spikiuGramGeh(id,!!ueb)}else if(KURS)gehZu('grammatikbuch.html#'+id.replace('.','-')+(ueb?'-u':''));else gehZu('buch/Gramatica-Karten.html#s-'+id.replace('.','-')+(ueb?'-u':''))}
/* Zuletzt gewesen: liest nur, was die Räume selbst merken (sitzung.js) */
function zuletzt(){const M={learnroman:'roman',regional:'regio',gefuehrt:'gef',gym:'karten','gramatica-karten':'gram',taller:'lese',schreibwerkstatt:'schreib'};let b=null;
 for(const r in M)try{const z=JSON.parse(localStorage.getItem('spikiu_sitzung:'+r)||'null');if(z&&z.ts>Date.now()-12096e5&&(!b||z.ts>b.ts))b={k:M[r],ts:z.ts}}catch(e){}return b&&b.k}

/* ── Beratung: Zeit × Lust → Tipps [Satz, Räume …]. Erster Tipp immer ohne Premium ── */
const LUST={reden:'Reden',lesen:'Lesen',spielen:'Spielen',still:'Still üben'},ZEIT={5:'5 Minuten',15:'Eine Viertelstunde',30:'Eine halbe Stunde'};
const TIPP={
 reden:{5:[['Für ein ganzes Gespräch ist das knapp. Nimm die Karten und sprich jedes Wort laut nach.','karten'],['Dann erst mal hören. Feines Ohr, und alles nachsprechen.','oido']],
  15:[['Mach ein Geführtes Gespräch. Ich gebe dir die Sätze.','gef'],['Trau dich ins Freie Gespräch. Du redest, ich antworte.','frei']],
  30:[['Erst ein Geführtes Gespräch, dann die Karten dazu.','gef','karten'],['Zum Warmwerden das Geführte Gespräch, danach das Freie.','gef','frei']]},
 lesen:{5:[['Schau bei den Regionalismen rein. Kurz, und du hast was zu erzählen.','regio'],['Ein Abschnitt Gramática. Eine Minute länger, dafür mit Comic.','gram']],
  15:[['Der Lernroman. Ein Stück weiter in der Geschichte.','roman'],['Ein kurzer Alltagstext, danach die Regionalismen.','lese','regio']],
  30:[['Lies im Lernroman weiter. Danach ein Abschnitt Gramática.','roman','gram'],['Erst der Lernroman, dann ein kurzer Alltagstext.','roman','lese']]},
 spielen:{5:[['Feines Ohr. Du hörst ein Wort und tippst das Bild.','oido'],['Der Korb. Hören, einsortieren, fertig.','korb'],['Der Schlag. Da klopfst du auf Silben.','golpe']],
  15:[['Erst die Piñata, dann der Korb. Bei der Piñata bitte nicht mich treffen.','pinata','korb'],['Luftballons, und danach Feines Ohr.','globos','oido']],
  30:[['Drei Spiele: Feines Ohr, der Korb und zum Schluss die Piñata.','oido','korb','pinata'],['Der Schlag, dann Luftballons, dann Feines Ohr.','golpe','globos','oido']]},
 still:{5:[['Die Karten. Deine Wörter wiedersehen, ganz in Ruhe.','karten'],['Ein Abschnitt Gramática. Eine Minute länger, aber nur einer.','gram']],
  15:[['Ein Abschnitt Gramática, dann die Karten.','gram','karten'],['Schreib was Kleines in der Schreibwerkstatt. Ich schau drauf.','schreib']],
  30:[['Gramática, dann die Karten, und zur Belohnung der Lernroman.','gram','karten','roman'],['Erst die Schreibwerkstatt, dann ein Abschnitt Gramática.','schreib','gram']]}
};

/* ── Spikius Stimme: fester Vorrat, gemischt ohne Wiederholung ── */
const S={
 auf:['Na, wo klemmt’s?','Da bin ich. Was ist los?',NAME?`${NAME}! Zeig mal.`:'Zeig mal.','Hm. Lass mich mal schauen.','Pronomen. Die kleinen Biester.','Gut, dass du fragst.'],
 frueh:['Schon wach? Ich fast auch.'],spaet:['So spät noch? Dann machen wir es kurz.'],
 wahl:['Ah, die.','Gute Wahl.','Kenn ich. Die mag keiner sofort.','Mhm. Kriegen wir hin.','Die sind harmloser, als sie aussehen.'],
 wieder:['Wir kennen die schon, oder?','Nochmal die? Gut so. Beim zweiten Mal sitzt es.'],
 witz:['Ich bin ein Wasserschwein. Ich habe Zeit.','Ich wollte mal Lehrer werden. Dann kam die Badewanne.','Mein Tipp gegen Stress: im Wasser sitzen und gucken.'],
 haus:['Womit kann ich dir helfen?','Brauchst du einen Tipp?','Da bin ich. Was ist los?',`Hola${NAME?', '+NAME:''}. Was machen wir?`,'Wenn du Hilfe brauchst, bin ich da.','Setz dich. Was brauchst du?','Na, wohin heute?'],
 zeit:['Wie viel Zeit hast du?','Wie lange hast du?','Kurz oder in Ruhe?'],
 lust:['Und worauf hast du Lust?','Gut. Wonach ist dir?','Reicht völlig. Was darf’s sein?'],
 anders:['Dann vielleicht das.','Auch gut. Wie wär’s hiermit?','Ich hab noch was.'],
 egal:['Dann entscheide ich.','Gern. Ich such was aus.','Überlass das mir.'],
 wach:['Lass dir Zeit.','Ich warte. Kann ich gut.','Kein Stress.'],
 kraul:['Mmh. Weiter links.','Hihi.','Das tut gut.','Du sollst lernen, nicht kraulen.'],
};
const topf={},sag=k=>{let t=topf[k];if(!t||!t.length){const l=t&&t.l;t=topf[k]=S[k].slice().sort(()=>Math.random()-.5);if(t.length>1&&t[t.length-1]===l)t.reverse()}const x=t.pop();t.l=x;return x};

/* ── Bühne: Mimik, Tippen, Leerlauf ── */
let mT;function mimik(m,ms=1500){gross.classList.remove('nickt','gruebelt','gaehnt','schlaeft','schuettelt');clearTimeout(mT);if(!m)return;void gross.getBoundingClientRect();gross.classList.add(m);if(ms)mT=setTimeout(()=>gross.classList.remove(m),ms)}
let tT,i1,i2;
function leer(){clearTimeout(i1);clearTimeout(i2);$('neben').textContent='';
 i1=setTimeout(()=>{mimik('gaehnt',1900);$('neben').textContent=sag('wach')},12000);i2=setTimeout(()=>mimik('schlaeft',0),32000)}
function sprich(html,m){clearInterval(tT);mimik(m);const b=$('blase');b.innerHTML=html;if(ruhig||html.includes('data-sofort'))return;
 const w=[];(function f(n){[...n.childNodes].forEach(c=>{if(c.nodeType===3){const p=document.createDocumentFragment();c.data.split(/(\s+)/).forEach(s=>{if(s.trim()){const e=document.createElement('span');e.textContent=s;e.style.opacity=0;w.push(e);p.append(e)}else p.append(s)});c.replaceWith(p)}else f(c)})})(b);
 let i=0;spkCapySpeak(gross,true);tT=setInterval(()=>{if(i<w.length)w[i++].style.opacity=1;else{clearInterval(tT);spkCapySpeak(gross,false)}},75)}
function frage(html,opts,m){$('blatt').classList.remove('sucht','fragt');$('q').placeholder='Ein Wort oder ein Thema';$('treffer').innerHTML='';const alt=$('karte');if(alt)alt.remove();sprich(html,m);leer();$('opt').innerHTML=opts.map((o,i)=>`<button class="${o.c||''}" style="animation-delay:${i*45}ms"><span>${o.t}</span>${o.k?`<small>${o.k}</small>`:o.e?es(o.e):''}</button>`).join('');
 [...$('opt').children].forEach((b,i)=>b.onclick=opts[i].f);W.querySelector('.rolle').scrollTop=0}

/* ── Der Anfang: im Haus Beratung, im Grammatikbuch das Thema, das gerade offen ist ── */
let weg=[],wahlNr={},egalNr=Math.floor(Math.random()*4),gewesen={};
const geh=f=>{weg.push(f);f()};
const zahl=()=>{let n=1;try{n=(+localStorage.getItem('spk_capy_n')||0)+1;localStorage.setItem('spk_capy_n',n)}catch(e){}return n};
function gruss(k,n){const h=new Date().getHours();return n%4===0?sag('witz'):h<6?sag('spaet'):h<7?sag('frueh'):h>=23?sag('spaet'):sag(k)}
let nr=0;
const zurueck={t:'Zurück zur Aufgabe',c:'hier',f:()=>schliess()};
/* KURS (Leo, 25.12., 21:59): erst diese Karte, dann diese Stunde, dann das Wörterbuch. Das Grammatikbuch nie von selbst. Regeln: kurs-hilfe.js */
const kurs=()=>{try{return KURS&&window.spikiuCapyKurs&&window.spikiuCapyKurs()||null}catch(e){return null}};
const antwort=x=>frage(x.a,[zurueck,...(x.ton?[{t:'Anhören',f:x.ton}]:[]),...(x.insHeft?[{t:x.imHeft?'Steht schon im Heft':'Ins Heft',f:()=>{x.insHeft();x.imHeft=true;geh(()=>antwort(x))}}]:[]),{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt');
const ausStunde=t=>{const k=t&&kurs();return k?k.suche(t).map(e=>({typ:'kurs',titel:e.titel,neben:e.neben,p:e.p,art:e.art,bild:e.bild,insHeft:e.insHeft,imHeft:e.imHeft,ahnlich:e.ahnlich,schwach:e.schwach,auf:()=>antwort(e)})):[]};
/* Themen aus dem Grammatikbuch werden zu EINER Zeile „kommt später“; die Durchsicht eines eigenen Satzes („Soy en Madrid“) bleibt */
const nochNicht=(t,L)=>{const k=kurs();frage(`Das brauchst du in „${k?k.name:'dieser Lektion'}“ noch nicht. Es kommt später.`,[zurueck,{t:'Trotzdem zeigen',f:()=>geh(()=>L.length===1?frage(T[L[0]].kurz,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt'):frage('Was davon?',L.map(id=>({t:T[id].n,f:()=>geh(()=>frage(T[id].kurz,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt'))})),'nickt'))},{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt')};
const einfach=(t,L)=>{const g=L.filter(e=>e.typ==='gram'),satz=g.filter(e=>e.p>=32).map(e=>({...e,typ:'satz',titel:esc(t),neben:'dein Satz'}));if(satz.length)return satz.slice(0,1);
 const rest=L.filter(e=>e.typ!=='gram'&&e.typ!=='lage'),ids=[...new Set(g.map(e=>e.id||e.neben.replace('Gramática ','')).filter(id=>T[id]))];return ids.length&&!rest.some(e=>e.p>=16)?[{typ:'spaeter',titel:esc(t),neben:'kommt später',p:30,auf:()=>nochNicht(t,ids)}]:rest};
const spaeter=id=>{const k=kurs();frage(`„${T[id].n}“ brauchst du in „${k?k.name:'dieser Lektion'}“ noch nicht.`,[zurueck,{t:'Trotzdem kurz erklären',f:()=>geh(()=>frage(T[id].kurz,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt'))},{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt')};
/* Kurs, Hören: Ist die Aufgabe gelöst, erklärt Spikiu zuerst den Satz, der gerade dran ist, Wort für Wort (Leo, 01.01.2027) */
function kursSatz(){const k=kurs(),s=k&&k.satz;if(!s)return kursStart();
 frage(`<b style="font-weight:900">${s.z}</b><br><span style="color:var(--mut)">${s.de}</span><span data-sofort style="display:grid;grid-template-columns:auto 1fr;gap:5px 16px;margin-top:10px;padding-top:10px;border-top:3px solid var(--line)">${s.stuecke.map(([z,d])=>`<span style="font-weight:900">${z}</span><span>${d}</span>`).join('')}</span>`,
  [...(s.naechster?[{t:'Nächster Satz',c:'hier',f:()=>{s.naechster();geh(kursSatz)}}]:[]),{t:'Anhören',f:s.ton},{t:k.zurueck,f:()=>schliess()},{t:'Etwas anderes fragen',c:'leise',f:()=>geh(kursStart)}],'nickt')}
/* Kurs: erst zwei, drei Fragen zu genau dieser Seite, dann das Suchfeld */
function kursStart(){let k=null;try{k=window.spikiuCapyKurs&&window.spikiuCapyKurs()}catch(e){}k=k||{fragen:[]};$('q').value='';if(k.satz&&!satzDa){satzDa=true;return kursSatz()}
 frage(k.sagt||'Da bin ich. Was möchtest du wissen?',[...k.fragen.map(x=>({t:x.t,f:()=>geh(()=>frage(x.a,[{...zurueck,t:k.zurueck||zurueck.t},...(x.ton?[{t:'Anhören',f:x.ton}]:[]),{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt'))})),{t:k.zurueck||zurueck.t,c:'leise',f:()=>schliess()}],'nickt');
 $('blatt').classList.add('fragt');$('q').placeholder='Tipp ein Wort auf Deutsch';
 /* Wörterbuch erst jetzt laden; wer schon tippt, bekommt seine Treffer nachgereicht */
 ladeWB()}
let wbFehlt=false;const ladeWB=()=>{const k=kurs();if(!k||!k.laden||k.bereit())return;const neu=()=>{if($('blatt').classList.contains('sucht')&&$('q').value.trim())zeige()};wbFehlt=false;k.laden().then(neu,()=>{wbFehlt=true;neu()})};
function start(){if(KURS)return kursStart();const h=hier();$('q').value='';
 if(h)frage(`${gruss('auf',nr)} Hier geht es um „${T[h.id].n}“.`,[{t:'Erklär’s mir kurz',c:'hier',f:()=>geh(()=>thema(h.id))},h.ueben?{t:'Nochmal lesen',f:()=>gram(h.id,0)}:T[h.id].u?{t:'Üben',f:()=>gram(h.id,1)}:null,{t:'Ich verstehe etwas nicht',f:()=>geh(()=>baum())},{t:'Lieber was anderes machen',c:'leise',f:()=>geh(zeit)}].filter(Boolean),'gruebelt');
 else{const p=plan(),z=zuletzt();frage(gruss('haus',nr),[p?{t:'Weiter im Plan',c:'hier',k:Z[p[0]][0],f:()=>raum(p)}:null,{t:'Gib mir einen Tipp',c:p?'':'hier',f:()=>geh(zeit)},z&&!p?{t:'Da weitermachen',k:Z[z][0],f:()=>raum([z])}:null,{t:'Ich verstehe etwas nicht',f:()=>geh(()=>baum())}].filter(Boolean),'gruebelt')}
 $('blatt').classList.add('fragt')}
function thema(k,vor){if(KURS)return spaeter(k);const h=hier(),da=h&&h.id===k;frage(`${vor||(gewesen[k]?sag('wieder'):sag('wahl'))} ${T[k].kurz}`,[...(T[k].u?[{t:'Üben',k:T[k].u===1?'1 Übung':T[k].u+' Übungen',c:'hier',f:()=>gram(k,1)}]:[]),...(da&&!h.ueben?[]:[{t:'Lesen',c:T[k].u?'':'hier',f:()=>gram(k,0)}]),{t:'Reicht mir schon',c:'leise',f:schliess}],'nickt');gewesen[k]=1}
function zeigKarte(html){frage('Bitte sehr.',[{t:'Etwas anderes fragen',f:nochmal}],'nickt');$('neben').insertAdjacentHTML('afterend',`<div class="karte" id="karte">${html}</div>`)}
function zeit(){frage(sag('zeit'),Object.keys(ZEIT).map(z=>({t:ZEIT[z],f:()=>geh(()=>lust(z))})),'nickt')}
function lust(z){frage(sag('lust'),[...Object.keys(LUST).map(l=>({t:LUST[l],f:()=>geh(()=>tipp(z,l))})),
  {t:'Egal, sag du',c:'leise',f:()=>{const l=Object.keys(LUST)[[3,1,2,0][egalNr++%4]];geh(()=>tipp(z,l,sag('egal')))}}],'nickt')}
/* Reihum statt Zufall: jeder Besuch bekommt den nächsten Tipp der Zelle */
function tipp(z,l,vor){const k=l+z,L=TIPP[l][z],n=wahlNr[k]=wahlNr[k]||0,[satz,...rr]=L[n%L.length];wahlNr[k]++;
 const min=rr.reduce((a,x)=>a+Z[x][3],0),pr=rr.some(x=>Z[x][4]);
 frage(`${vor||(n?sag('anders'):`${ZEIT[z]} und ${LUST[l].toLowerCase()}?`)} ${satz}`,[
  {t:'Los!',c:'hier',f:()=>{schliess();raum(rr)}},{t:'Lieber was anderes',f:()=>tipp(z,l)},{t:'Nochmal von vorn',c:'leise',f:()=>{weg=[];geh(start)}}],'nickt');
 $('opt').firstChild.insertAdjacentHTML('beforeend',`<small>${Z[rr[0]][0]}${rr.length>1?` + ${rr.length-1}`:''}${rr.every(x=>Z[x][3])?` · ${min} Min.`:''}${pr?' · Premium':''}</small>`)}

/* ── ERNST: Wer schreibt, dass er nicht mehr leben will, bekommt keine Grammatik ──
   Feste Antwort, kein Scherz, kein Gähnen. Nichts davon wird gespeichert oder gesendet. Nummern geprüft am 24.12.2026. */
const KRISE=/(umbringen|umzubringen|selbstm[oö]rd|suizid|suicid)|nicht mehr (leben|weiterleben|da ?sein|aufwachen)|(will|möchte|würde|könnte|wünschte)[^.?!]{0,30}(sterben|tot (sein|wäre))|(ich )?wäre (lieber |am liebsten )?tot|sterben (will|möchte)|leben (nehmen|beenden)|(mein )?leben[^.?!]{0,20}keinen sinn|keinen sinn[^.?!]{0,20}(zu )?leben|(mir|mich)( selbst)? (et)?was an(zu)?tun|(mich|mir)( selbst)? (verletzen|weh ?tun|ritzen)|verletze mich selbst|quiero (morir(?!me? de)|matarme)|no quiero vivir|kill myself|want to die/i;
function ernst(){clearInterval(tT);spkCapySpeak(gross,false);
 frage('Das klingt, als ginge es dir gerade sehr schlecht. Es tut mir leid, dass es so schwer ist.',[],'');clearInterval(tT);clearTimeout(i1);clearTimeout(i2);mimik('');spkCapySpeak(gross,false);
 $('blase').textContent='Das klingt, als ginge es dir gerade sehr schlecht. Es tut mir leid, dass es so schwer ist.';
 $('neben').textContent='Ich bin nur eine Lern-App. Aber es gibt Menschen, die dir jetzt zuhören, Tag und Nacht. Du musst nichts vorbereiten.';
 $('opt').innerHTML='<a class="hier" href="tel:116123">Deutschland: 116 123</a><a href="tel:142">Österreich: 142</a><a href="tel:143">Schweiz: 143</a><a href="tel:112">Du bist in Gefahr? 112</a><button class="leise"><span>Zurück zu Spikiu</span></button>';
 $('opt').lastChild.onclick=()=>{$('q').value='';weg=[];geh(start)}}

/* ── DIE SUCHE: Register über das ganze Haus. Fester Abgleich, keine KI ── */
const norm=s=>s.toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const ARTIKEL=new Set('el la los las un una der die das den dem ein eine einen'.split(' '));
const STOPP=new Set(norm('wie was wann warum wieso wo man sagt sagen sage sag heißt heißen bedeutet auf spanisch spanischen deutsch und oder ist sind es ich mir mich du dich kann kannst soll will möchte mit von zu zum zur im in am an bitte gibt nochmal erklär erkläre erklären mal unterschied zwischen benutze benutzt benutzen verwende brauche übung üben lerne lernen nicht verstehe versteh geht eigentlich denn da auch noch etwas mein meine wort').split(' '));
/* So fragen Lernende, auch ohne Fachwort */
const AUCH={'1.1':'abc buchstaben','1.3':'lispeln th','1.5':'rollen zunge','1.8':'betonen strich akzente','2.1':'geschlecht genus','3.1':'adjektive eigenschaftswort','3.3':'besser als größer steigern','3.5':'sehr viel gut','4.1':'pronomen ich du sie ihr siezen duzen','4.2':'pronomen possessivpronomen mein dein sein unser euer','4.3':'pronomen dieser diese dieses jener','5.1':'verb verben gegenwart konjugieren konjugation','5.2':'verb verben gegenwart unregelmäßig','5.3':'verb verben gegenwart unregelmäßig','5.4':'verb verben sich reflexiv','5.5':'gefallen mögen','6.1':'sein bin ist','6.2':'es gibt','6.3':'gerade verlaufsform gerundium','7.1':'fragen wer was wo wann warum wie','7.2':'nicht nein kein nichts niemand nie','7.3':'uhr zeit monat tag','8.1':'nach aus mit in','8.2':'für wegen por para','8.3':'personal','9.1':'pronomen akkusativ dativ ihn ihm ihr ihnen wen wem','9.2':'pronomen','9.3':'pronomen position','10.1':'werden vorhaben morgen','10.2':'werden zukunft','11.1':'vergangenheit perfecto haben','11.2':'vergangenheit präteritum gestern','11.3':'vergangenheit präteritum','11.4':'vergangenheit früher war','11.5':'vergangenheit unterschied','11.6':'vergangenheit unterschied','12.1':'befehl befehlsform','12.2':'subjunktiv konjunktiv verbot','13.1':'weil aber wenn als konjunktion','13.2':'der die das welcher','13.3':'auch nicht'};
const LAGE={cafe:'Im Café',restaurant:'Im Restaurant',einkaufen:'Einkaufen',wegbeschreibung:'Nach dem Weg fragen',taxi:'Im Taxi',familie:'Über die Familie',hotel:'Im Hotel',bahnhof:'Am Bahnhof',arzt:'Beim Arzt',wetter:'Über das Wetter'};
const LAUCH={cafe:'kaffee bestellen frühstück',restaurant:'essen bestellen reservieren',einkaufen:'supermarkt markt geschäft laden kleidung',wegbeschreibung:'weg richtung karte links rechts',taxi:'fahren flughafen',familie:'eltern kinder geschwister',hotel:'zimmer reservieren urlaub',bahnhof:'zug fahrkarte ticket reise',arzt:'krank schmerzen gesundheit',wetter:'regen sonne'};
const ZAUCH={roman:'roman geschichte buch lesen',oido:'hören hörverstehen ohr',korb:'hören korb',regio:'dialekt regionen lateinamerika mexiko argentinien',gef:'gespräch sprechen reden dialog',frei:'gespräch sprechen reden frei',schreib:'schreiben text korrigieren brief',karten:'vokabeln vokabel wortschatz wörter karteikarten',gram:'grammatik regeln',lese:'text lesen',golpe:'betonung silbe aussprache',pinata:'spiel spiele spielen',globos:'spiel spiele spielen satzbau'};
const HILFE=KURS?[['Kein Ton','ton hören höre lautsprecher stumm leise audio nichts','Schau, ob dein Handy stumm ist. Dann tipp oben auf meinen Satz, und ich sage ihn noch einmal.'],
 ['Wie geht es weiter?','weiter nächste lesezeichen fortsetzen stunde lektion aufhören pause','Du kannst jederzeit aufhören. Das rote Lesezeichen merkt sich, wo du warst. „Weiter“ bringt dich genau dorthin.'],
 ['Kann ich etwas überspringen?','überspringen vorblättern zurückblättern auswählen springen pfeil wischen kenne ich schon zurück','Ja. Tipp unten auf den Pfeil nach rechts, oder wisch mit dem Finger nach links. Mit dem Pfeil nach links gehst du zurück.'],
 ['Wozu brauche ich ein Heft?','heft papier stift schreiben tablet notizen','Zum Schreiben mit der Hand. Es gehört nur diesem Kurs, und oben steht immer der Name der Lektion.']]:[['Kein Ton','ton hören höre lautsprecher stumm leise audio nichts','Tipp einmal auf die Seite, dann auf den Lautsprecher. Und schau, ob dein Handy stumm ist.'],
 ['Was kostet Spikiu?','kosten kostet preis preise abo gratis frei premium bezahlen','Der ganze A1-Kurs ist frei, für immer. Und während der Beta ist alles frei.'],
 ['Andere Stimme','stimme männerstimme frauenstimme einstellung einstellungen','Unter „Mein“ stellst du ein, ob ich mit Frauen- oder Männerstimme spreche.'],
 ['Wo sind meine Wörter?','gesammelt sammeln gespeichert regal heft wörter','Im Regal. Da liegen dein Wortschatz und dein Heft. Nichts geht verloren.'],
 ['Wie ist Spikiu aufgebaut?','aufbau kapitel lektion lektionen kurs inhaltsverzeichnis anfangen','Unter „Mein Kurs“ liegen die Lektionen. Die gelbe ist die nächste.']];
const WER=['yo','tú','él, ella, usted','nosotros','vosotros','ellos, ustedes'],ZF={Presente:'Präsens',Perfecto:'Perfekt',Indefinido:'Indefinido',Imperfecto:'Imperfecto',Futuro:'Futur'};
const ohneArt=s=>s.replace(/^(el|la|los|las|un|una|der|die|das|ein|eine) /i,'');
const EINTRAEGE=[],neu=(typ,titel,neben,terme,auf,plus=0)=>EINTRAEGE.push({typ,titel,neben,plus,auf,terme:[...new Set(terme.map(norm).filter(Boolean))].map(t=>t.split(' '))});
VERB.forEach(v=>v.de=v.de.replace(/ \(.*?\)/g,''));
const teile=s=>[s,...s.split(/,|\/|–|→|\boder\b|[()]/)];
GRAM.forEach(g=>neu('gram',g.n,'Gramática '+g.id,[...teile(g.n),...g.x.flatMap(teile),...(AUCH[g.id]||'').split(' ')],()=>thema(g.id),1));
const FORMEN={},FORM=FORMEN;VERB.forEach(v=>{neu('verb',`${v.inf}, ${v.de}`,'Verb',[v.inf,...v.de.split(',')],()=>verb(v),.5);
 for(const z in v.f)v.f[z].forEach((f,i)=>{const k=norm(f);(FORM[k]=FORM[k]||{f,l:[]}).l.push([v,z,i])})});
const wg={};WORT.forEach(([s,d,t])=>{const k=s+'|'+d;if(wg[k])return;wg[k]=1;neu('wort',s,d,[ohneArt(s),...d.split(',').map(x=>ohneArt(x.trim()))],()=>wort(s,d,t))});
REGIO.forEach(r=>neu('regio',r.d,'je nach Land',[r.d,...r.v.flatMap(x=>[x[0],...x[1].split('/')])],()=>regio(r)));
Object.keys(LAGE).forEach(k=>neu('lage',LAGE[k],'Gespräch',[LAGE[k],...LAUCH[k].split(' ')],()=>lage(k),.5));
if(!KURS)Object.keys(Z).forEach(k=>neu('raum',Z[k][0],'Raum',[Z[k][0],...ZAUCH[k].split(' ')],()=>frage(Z[k][1],[{t:'Hingehen',e:'',c:'hier',f:()=>{schliess();raum([k])}},{t:'Etwas anderes fragen',f:nochmal}],'nickt'),.5));
function hilfeZu(h){if(KURS)return frage(h[2],[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt');frage(h[2],[{t:'Danke!',c:'hier',f:schliess},{t:'Alle Hilfe-Fragen',f:()=>gehZu('faq.html')},{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt')}
HILFE.forEach(h=>neu('hilfe',h[0],'Hilfe',[h[0],...h[1].split(' ')],()=>hilfeZu(h),.5));

const ZS=KURS&&(window.KursDaten||{}).sprache||'es',ANDERE=ZS!=='es',SPRACHE={es:'spanisch',en:'englisch',el:'griechisch',ru:'russisch'}[ZS]||'in der neuen Sprache';
function abstand(a,b){if(Math.abs(a.length-b.length)>1)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}
const nah=(q,t)=>q===t?10:q.length>2&&t.startsWith(q)?6:t.length>3&&q.startsWith(t)&&q.length-t.length<3?6:q.length>4&&t.length>4&&abstand(q,t)<2?4:0;
function suche(text){const roh=norm(text).split(' ').filter(Boolean);if(!roh.length)return[];
 /* Kurs für Englisch oder Griechisch: Verben, Wörter und Grammatik hier sind spanisch, darum nur die Hilfe-Fragen */
 const REG=ANDERE?EINTRAEGE.filter(e=>e.typ==='hilfe'):EINTRAEGE,FORM=ANDERE?{}:FORMEN;
 const ganz=roh.join(' ');let q=roh.filter(w=>!STOPP.has(w));if(!q.length)q=roh;const o=q.filter(w=>!ARTIKEL.has(w));if(o.length)q=o;
 const wortfrage=/heisst|sagt|bedeutet|spanisch/.test(ganz),regel=/unterschied|wann|regel|benutz|verwend/.test(ganz),aus=[];
 for(const k of [ganz,q.join(' ')])if(FORM[k]&&!aus.length)aus.push({typ:'form',titel:FORM[k].f,neben:'Verbform',p:26,auf:()=>form(k)});
 for(const e of REG){let sum=0,da=0;for(const w of q){let b=0;for(const t of e.terme)for(const x of t){const n=nah(w,x);if(n&&n+1/t.length>b)b=n+1/t.length}if(b){sum+=b;da++}}
  if(!da)continue;const teil=da/q.length;let p=sum/q.length*teil+e.plus;if(teil<=.5&&p<9){if(q.length>1&&/wort|lage/.test(e.typ)&&q.some(w=>w.length>3&&e.terme.some(t=>t.length===1&&t[0]===w)))aus.push({...e,p:8});continue}
  if(e.terme.some(t=>t.length===q.length&&q.every(w=>t.includes(w))))p+=6;
  if(norm(e.titel)===ganz)p+=6;
  if(e.typ==='regio'&&q.includes(norm(e.titel)))p+=3;
  if(wortfrage&&/wort|verb|regio/.test(e.typ)||regel&&e.typ==='gram')p+=4;
  if(p>=3.5)aus.push({...e,p})}
 /* Ganze Sätze: erst Muster und Signalwörter, dann der Rest */
 const S=satz(text),frei=aus.filter(e=>!S.some(x=>x.titel===e.titel&&x.p>=e.p)),alle=[...S.filter(x=>!frei.some(e=>e.titel===x.titel)),...frei];
 return alle.sort((a,b)=>b.p-a.p).slice(0,6)}

/* ── SÄTZE LESEN: Signalwörter und feste Muster → Thema. Er prüft Muster, nicht den ganzen Satz ── */
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SEIN={soy:'estoy',eres:'estás',somos:'estamos',sois:'estáis'},HER={estoy:'soy','estás':'eres',estas:'eres',estamos:'somos','estáis':'sois',estais:'sois'},HABEN={soy:'tengo',estoy:'tengo',eres:'tienes','estás':'tienes',estas:'tienes',somos:'tenemos',estamos:'tenemos'};
const gross1=(neu,alt)=>/^[A-ZÁÉÍÓÚ]/.test(alt)?neu[0].toUpperCase()+neu.slice(1):neu;
const tausch=(t,re,f)=>es(esc(t.replace(re,(...a)=>gross1(f(...a),a[0]))));
/* [Muster auf dem Originaltext, Abschnitt, Satz von Spikiu]. (?<!\p{L}) statt \b wegen der Akzente */
const L='(?<!\\p{L})',E_='(?!\\p{L})',rx=(s,f='iu')=>new RegExp(L+'(?:'+s+')'+E_,f);
const MUSTER=[
 [rx('(soy|eres|somos|sois) (?=en (?!total|realidad|serio|el fondo))(en)'),'6.1',t=>`Fast. Wo jemand ist, sagst du mit ${es('estar')}: ${tausch(t,rx('soy|eres|somos|sois'),m=>SEIN[m.toLowerCase()])}`],
 [rx('([Ee]stoy|[Ee]st[áa]s|[Ee]stamos|[Ee]st[áa]is) de \\p{Lu}\\p{L}+','u'),'6.1',t=>`Fast. Woher jemand kommt, sagst du mit ${es('ser')}: ${tausch(t,rx('estoy|est[áa]s|estamos|est[áa]is'),m=>HER[m.toLowerCase()])}`],
 [rx('(soy|estoy|eres|est[áa]s|somos|estamos) (\\d+|\\p{L}+( y \\p{L}+)?) años'),'5.3',t=>`Fast. Das Alter „hat“ man im Spanischen: ${tausch(t,rx('soy|estoy|eres|est[áa]s|somos|estamos'),m=>HABEN[m.toLowerCase()])}`],
 [rx('(soy|estoy|eres|est[áa]s|somos|estamos) (mucha |mucho )?(hambre|sed|sueño|miedo)'),'5.3',t=>`Fast. Hunger, Durst und Angst „hat“ man, mit ${es('tener')}: ${tausch(t,rx('soy|estoy|eres|est[áa]s|somos|estamos'),m=>HABEN[m.toLowerCase()])}`],
 [rx('gusta (los|las)'),'5.5',t=>`Fast. Mehrere Dinge gefallen, also ${es('gustan')}: ${tausch(t,rx('gusta'),()=>'gustan')}`],
 [rx('les? (lo|la|los|las)'),'9.2',t=>`Fast. Aus ${es('le lo')} wird ${es('se lo')}: ${tausch(t,rx('les?(?= (?:lo|la|los|las)(?!\\p{L}))'),()=>'se')}`],
 [/(?<!\p{L})([Aa]|[Dd]e) el(?!\p{L})/u,'2.4',t=>`Fast. ${es('a el')} wird ${es('al')}, ${es('de el')} wird ${es('del')}: ${tausch(t,/(?<!\p{L})([Aa]|[Dd]e) el(?!\p{L})/u,(m,a)=>a.toLowerCase()==='a'?'al':'del')}`],
 [rx('hay (el|la|los|las)'),'6.2',()=>`Nach ${es('hay')} steht kein ${es('el')} oder ${es('la')}. Für Bestimmtes nimmst du ${es('está')}.`],
 [rx('(estoy|est[áa]s?|estamos|est[áa]is|est[áa]n) (\\p{L}+ )?\\p{L}*(ando|iendo|yendo)'),'6.3',()=>`${es('estar')} und ${es('-ando/-iendo')}: Das passiert gerade jetzt.`],
 [rx('(estoy|est[áa]s?|estamos|est[áa]is|est[áa]n) en'),'6.1',()=>`Hier geht es um einen Ort. Dafür ist ${es('estar')} richtig.`],
 [rx('(soy|eres|es|somos|sois|son) de'),'6.1',()=>`Woher jemand kommt oder wem etwas gehört: Dafür ist ${es('ser')} richtig.`],
 [rx('(voy|vas|va|vamos|vais|van) a \\p{L}+(ar|er|ir|ír)(me|te|se|lo|la|nos|os)?'),'10.1',()=>`${es('ir a')} und ein Verb: Das hast du noch vor.`],
 [rx('(he|has|ha|hemos|habéis|habeis|han) (\\p{L}+[aií]do|hecho|dicho|visto|puesto|escrito|vuelto|abierto|roto)'),'11.1',()=>`${es('haber')} und ein Partizip: Das ist das Perfekt.`]
];
/* Signalwort → Abschnitt, wenn kein Muster greift */
const SIGNAL=[['me lo|te lo|se lo|nos lo|os lo|me la|te la|se la|nos la|me los|te los|se los|me las|te las|se las','9.2'],['gusta|gustan|encanta|encantan|duele|duelen|molesta|interesa','5.5'],['hay','6.2'],
 ['(?:me|te|se|nos|os) (?:levant|duch|acuest|acost|llam|despiert|despert|vist|sient)\\p{L}+','5.4'],['(?:más|mas|menos) .*que|tan .*como|mejor que|peor que','3.3'],['por|para','8.2'],['porque|cuando|pero','13.1'],['también|tambien|tampoco','13.3'],
 ['nada|nadie|nunca|ningún|ningun|ninguna','7.2'],['muy|mucho|mucha|muchos|muchas','3.5'],['este|esta|estos|estas|ese|esa|esos|esas|aquel|aquella|esto|eso','4.3'],['quién|quien|qué|cuál|cual|dónde|cuándo|cómo|cuánto|cuanto|cuánta|cuántos','7.1'],
 ['conmigo|contigo','8.1'],['mi|mis|tu|tus|su|sus|nuestro|nuestra|vuestro|vuestra','4.2'],['yo|tú|usted|ustedes|vosotros|nosotros|ellos|ellas','4.1'],['en|de|con|a','8.1']].map(([s,id])=>[rx(s),id]);
const DEUTSCH=new Set(norm('ich du er sie wir ihr der die das den dem und oder ist wie was wann warum wo nicht kein ein eine gibt sagt sagen heißt man im auf für mit zum zur von mein').split(' ')),KURZ=new Set(['es','da','das','van','he','ha','has','han','come','sale','den','dan','era']);
function verbAbschnitt(v,z){return {Perfecto:'11.1',Indefinido:/^(hablar|comer|vivir|volver|conocer|salir|empezar|jugar|llegar|buscar|ver)$/.test(v.inf)?'11.2':'11.3',Imperfecto:'11.4',Futuro:'10.2'}[z]||(/^(ser|estar)$/.test(v.inf)?'6.1':/^(hablar|comer|vivir|buscar|llegar|leer)$/.test(v.inf)?'5.1':/^(querer|poder|pedir|jugar|dormir|volver|empezar)$/.test(v.inf)?'5.2':'5.3')}
function satz(text){if(ANDERE)return[];const t=text.trim().replace(/\s+/g,' '),w=norm(t).split(' ');if(w.length<2)return[];
 const aus=[],da={},de=w.some(x=>DEUTSCH.has(x))||/[äöüß]/i.test(t),dazu=(id,p,sagt,sig)=>{if(!da[id]){da[id]=1;aus.push({typ:'gram',id,titel:T[id].n,neben:'Gramática '+id,p,auf:sagt?()=>muster(id,sagt,aus):()=>thema(id,sig&&`Ich sehe „${es(esc(sig))}“.`)})}};
 if(!de)for(const [re,id,f] of MUSTER)if(re.test(t)){dazu(id,aus.length?22:32,aus.length?null:f(t),t.match(re)[0])}
 /* Namen mitten im Satz (Leo) und das fragende cómo sind keine Verbformen */
 const mitte=new Set((t.match(/(?<=\p{L},? )\p{Lu}\p{L}+/gu)||[]).map(norm)),formen=w.filter(x=>FORM[x]&&!(de&&KURZ.has(x))&&!mitte.has(x)&&!(x==='como'&&/c[óo]mo (est|se|te|va|son|es|yo|tú|un|una)/i.test(t)));let p=20;
 /* ser/estar zuerst, dann die übrigen Verbformen, dann Signalwörter */
 formen.sort((a,b)=>/^(ser|estar)$/.test(FORM[b].l[0][0].inf)-/^(ser|estar)$/.test(FORM[a].l[0][0].inf)).forEach(x=>{const [v,z]=FORM[x].l[0];dazu(verbAbschnitt(v,z),p--,null,FORM[x].f)});
 if(!de){if(aus.length)p=Math.min(p,17);for(const [re,id] of SIGNAL)if(re.test(t)&&!(id==='4.3'&&da['6.1'])){const m=t.match(re)[0];dazu(id,p--,null,m.length<22?m:'')}}
 return aus.slice(0,4)}
function muster(id,sagt,alle){if(KURS)return frage(sagt,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],/^Fast|^Nach/.test(sagt)?'gruebelt':'nickt');gewesen[id]=1;const n=alle.find(e=>e.id!==id&&e.p>=16);
 frage(sagt,[{t:'Warum?',e:'',c:'hier',f:()=>geh(()=>thema(id))},...(T[id].u&&!KURS?[{t:'Üben',f:()=>gram(id,1)}]:[]),...(n?[{t:n.titel,f:()=>geh(()=>thema(n.id))}]:[]),{t:'Etwas anderes fragen',c:'leise',f:nochmal}],/^Fast|^Nach/.test(sagt)?'gruebelt':'nickt');
 $('neben').textContent='Ich schaue nur auf diese Stelle, nicht auf den ganzen Satz.'}

/* ── Antworten ── */
function nochmal(){$('q').value='';zeige();$('q').focus()}
function form(k){const {f,l}=FORM[k],g={};if(KURS)return frage(`${es(f)} gehört zu ${es(l[0][0].inf)}. Das heißt „${l[0][0].de.split(',')[0].trim()}“.`,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt');l.forEach(([v,z,i])=>{const s=z+i;(g[s]=g[s]||{z,i,v:[]}).v.push(v)});
 const vs=[...new Set(l.map(x=>x[0]))],id=verbAbschnitt(vs[0],l[0][1]);
 frage(`${es(f)} ist ${Object.values(g).map(x=>`${es(WER[x.i])} im ${ZF[x.z]} von ${x.v.map(v=>`${es(v.inf)} (${v.de})`).join(' und ')}`).join(', oder ')}.${vs.length>1?' Ja, wirklich dasselbe Wort.':''}`,
 [...vs.slice(0,2).map((v,i)=>({t:'Alle Formen',e:v.inf,c:i?'':'hier',f:()=>geh(()=>formen(v,k))})),{t:'Erklärung',f:()=>geh(()=>thema(id))},{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'gruebelt')}
function verb(v){if(KURS)return frage(`${es(v.inf)} heißt „${v.de}“.`,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt');frage(`${es(v.inf)} heißt ${v.de}. ${es('yo '+v.f.Presente[0])}, ${es('tú '+v.f.Presente[1])} …`,[{t:'Alle Formen',e:v.inf,c:'hier',f:()=>geh(()=>formen(v))},{t:'Etwas anderes fragen',f:nochmal}],'nickt')}
function formen(v,k){zeigKarte(`<b class="gr" lang="es">${v.inf}</b><span class="de">${v.de}</span>${Object.keys(v.f).map(z=>`<div class="zf"><b>${ZF[z]}</b><div>${[0,3,1,4,2,5].map(i=>`<span lang="es"${norm(v.f[z][i])===k?' class="da"':''}>${v.f[z][i]}</span>`).join('')}</div></div>`).join('')}`)}
function wort(s,d,t){if(KURS)return frage(`${es(s)} heißt „${d}“.`,[zurueck,{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt');const mehr=WORT.filter(w=>w[2]===t&&w[0]!==s&&/^(el|la|los|las) /.test(w[0])),n=(WORT.findIndex(w=>w[0]===s)*7)%Math.max(1,mehr.length-3);
 frage(`${d}: ${es(s)}.`,[{t:'Noch drei dazu',c:'hier',f:()=>geh(()=>frage(mehr.slice(n,n+3).map(w=>`${es(w[0])}, ${w[1]}.`).join('<br>'),[KURS?zurueck:{t:'Wortkarten üben',c:'hier',f:()=>{schliess();raum(['karten'])}},{t:'Etwas anderes fragen',f:nochmal}],'nickt'))},
  ...(KURS?[{...zurueck,c:''}]:LAGE[t]?[{t:'Im Gespräch benutzen',f:()=>{schliess();raum(['gef'],LAGE[t]?t:'')}}]:[]),{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt')}
function regio(r){const q=norm($('q').value),o=r.v.find(x=>q.includes(norm(x[0]))),[a,b]=o&&o!==r.v[0]?[o,r.v[0]]:[r.v[0],r.v[1]],wo=x=>`${/Andes|Anden|Karibik/.test(x[0])?(x[0]==='Karibik'?'in der ':'in den '):x[0].startsWith('Río')?'am ':'in '}${x[0]} ${es(x[1])}`;
 frage(`${r.d}: ${a[1]===b[1]?wo(a)+', '+wo(b)+' auch':wo(a)+', '+wo(b)}. ${r.w}`,[{t:'Alle Länder',e:r.d,c:'hier',f:()=>geh(()=>zeigKarte(`<b class="gr">${r.d}</b><div class="bsp">${r.v.map(x=>`<div><span class="de">${x[0]}</span><b lang="es">${x[1]}</b></div>`).join('')}</div>`))},{t:'Etwas anderes fragen',f:nochmal}],'nickt');$('opt').querySelector('span[lang]').lang='de'}
function lage(k){const w=WORT.filter(x=>x[2]===k).slice(0,3).map(x=>es(x[0])).join(', ');frage(`${LAGE[k]}: Da brauchst du zum Beispiel ${w}.`,[...(KURS?[zurueck]:[{t:'Gespräch üben',c:'hier',f:()=>{schliess();raum(['gef'],k)}},{t:'Wörter dazu',f:()=>{schliess();raum(['karten'])}}]),{t:'Etwas anderes fragen',c:'leise',f:nochmal}],'nickt')}

/* ── LANGE FRAGEN (Leo, 24.12.: „komplexe Fragen … dann wird die Suchmaschine das Wort verstehen suchen. Das geht nicht.“) ──
   Lange deutsche Fragen beantwortet Spikiu NIE direkt: Er fischt Themenwörter heraus und fragt nach. Ohne Thema kommt der Baum. */
const EGAL=new Set(norm('verstehe verstehen verstanden versteht versteh kapiere kapier klar unklar hier dort einfach helfen hilf hilfe helft problem probleme schwierigkeiten kompliziert komplizierte schwer schwierig schlimm lehrer lehrerin wissen weiß weißt komme kommt kommen anders muss müssen musst will wollen wollte würde habe haben hat hatte hast machen mache macht gemacht beiden beide kleinen kleine kleiner großen dass so sehr immer wieder manchmal oft nie finde finden findet lernen lerne gelernt übung übungen aufgabe aufgaben satz sätze wort wörter wörtern sprechen spreche spricht sprachen spanische spanischer frage fragen antwort antworten werden wird aber wenn weil als dann doch schon nur noch mal ganz gar nehmen nehme nimmt nutzen verwenden verwendet setzen setze kommt steht stehen sagt gesagt sagen meint meinen gemeint falsch richtig fehler regel regeln thema themen sache sachen ding dinge etwas nichts alles viel viele mehr ohne über unter vor nach aus bei bis für wegen durch gegen seit dieser diese dieses diesen jener welche welcher welches welchen wer wen wem wessen ihr ihm ihn ihnen uns euch unser wir er sie man mir mich dir dich sich selbst kein keine keinen keinem nein ja hallo danke zeit gut besser genau eigentlich gerne gern brauche brauchen heute vergessen erkläre erklärst erklärt aufgeben tun tue tut gibt geben gehen geht würdest könntest könnte sollte darf dürfen denke denken glaube ob damit dabei davon dazu darum deshalb deswegen worum wofür wozu womit mein meine meinem meinen dein deine sein seine benutzen gebrauchen unterschiede form formen app sprache deutsche deutschen englisch').split(' '));
const deutsch=t=>/[äöüß]/i.test(t)||norm(t).split(' ').some(w=>DEUTSCH.has(w));
const UEBERSETZ=/^(was|wie) (heißt|heisst|bedeutet|sagt man|sage ich|sag ich)( (der|die|das|ein|eine|den|zu))?( [\p{L}-]+){1,2}( auf (spanisch|deutsch|griechisch|englisch|russisch))?\s*\??$/iu;
function istLang(t){const n=norm(t).split(' ').length;return deutsch(t)&&!UEBERSETZ.test(t.trim())&&(n>=5||n>=3&&/versteh|kapier|helf|hilf|problem|wei(ß|ss) nicht|klar|schwer/i.test(t))}
const inhalt=t=>[...new Set(norm(t).split(' ').filter(w=>w&&!/^\d+$/.test(w)&&!STOPP.has(w)&&!EGAL.has(w)&&!ARTIKEL.has(w)))];
/* Umschreibungen, die kein einzelnes Wort verrät */
const UMSCHREIBT=[[/klein\S* w[öo]rt\S*.*verb/i,['9.1','9.2','9.3']],[/(beiden|zwei|verschiedenen) vergangenheit/i,['11.5','11.6']],[/verb\S*.*(endung|form)|endung\S*.*verb/i,['5.1','5.2','5.3']],[/(mir|mich) (ist )?(kalt|warm|hei(ß|ss))|(kalt|warm|hei(ß|ss)) ist|hunger|durst|jahre alt|wie alt/i,['5.3']],[/w[öo]rter.*reihenfolge|reihenfolge.*w[öo]rter|satzbau|wortstellung/i,['9.3','3.2']]];
function themen(t){const REG=EINTRAEGE;if(ANDERE)return[];const P={},sig={},dazu=(e,p,w)=>{const k=e.typ+e.titel;(P[k]=P[k]||{e,p:0}).p+=p;sig[k]=sig[k]||w},W=inhalt(t),gr=id=>REG.find(e=>e.typ==='gram'&&e.neben==='Gramática '+id),roh=w=>(t.match(/[\p{L}]+/gu)||[]).find(x=>norm(x)===w)||w;
 for(const [re,ids] of UMSCHREIBT)if(re.test(t))ids.forEach(id=>gr(id)&&dazu(gr(id),22,''));
 const uebersetzen=/wie (sag|heiß|heiss|nenn)|wort für|übersetz/i.test(t);
 for(const w of W){const H=[];for(const e of REG){if(!/gram|lage|hilfe/.test(e.typ)&&!(uebersetzen&&e.typ==='wort'))continue;let b=0;
   for(const x of e.terme)for(const y of x){const n=w===y?10:w.length>3&&y.startsWith(w)||y.length>6&&w.startsWith(y)||y.length>3&&w.startsWith(y)&&w.length-y.length<3?7:w.length>6&&y.length>6&&abstand(w,y)<2?5:0;if(n&&!(e.typ==='wort'&&n<7))b=Math.max(b,n+(x.length===1?1:0))}
   if(b)H.push([e,b])}
  H.forEach(([e,b])=>dazu(e,b/Math.sqrt(Math.max(1,H.length/3)),roh(w)));
  if(FORM[w]&&!KURZ.has(w)&&w.length>2){const [v,z]=FORM[w].l[0],e=gr(verbAbschnitt(v,z));if(e)dazu(e,9,roh(w))}}
 const L=Object.values(P).sort((a,b)=>b.p-a.p);return L.filter(x=>x.p>=L[0].p*.6&&x.p>=4).slice(0,6).map(x=>({...x.e,sig:sig[x.e.typ+x.e.titel]}))}

function lange(t){const A=ausStunde(t),fest=A.filter(e=>!e.schwach),S0=KURS&&!fest.length?einfach(t,themen(t)).slice(0,1):fest,S=S0.length?S0:A;if(S.length){sucheZu();return !S[0].ahnlich&&(S.length===1||S[0].p-S[1].p>=2)?geh(S[0].auf):geh(()=>frage('Meinst du eins davon?',[...S.map(e=>({t:e.titel,f:()=>geh(e.auf)})),{t:'Nein, etwas anderes',c:'leise',f:()=>geh(()=>baum(t))}],'gruebelt'))}const L=themen(t),nein={t:'Nein, etwas anderes',c:'leise',f:()=>geh(()=>baum(t))};sucheZu();
 if(/(diese|die|der|dieser) (übung|uebung|aufgabe)|(übung|uebung|aufgabe) (hier|nicht)/i.test(t)&&!L.length)return geh(()=>dieUebung(t));
 if(!L.length){const mut=/aufgeben|schaff\S*.*nicht|zu schwer|verzweifel|so schwer|keine lust/i.test(t);return geh(()=>baum(t,mut?'Das kenn ich. Machen wir es klein.':'Das war mir zu lang.'))}
 const s=L[0].sig,gleich=s&&L.every(x=>x.sig===s);
 geh(()=>L.length===1?frage(`Geht es um „${L[0].titel}“?`,[{t:'Ja, genau',c:'hier',f:()=>geh(L[0].auf)},nein],'gruebelt')
  :frage(gleich?`Ich lese „${esc(s)}“. Was davon?`:'Geht es um eins davon?',[...L.map(x=>({t:x.titel,f:()=>geh(x.auf)})),nein],'gruebelt'))}
function dieUebung(t){const h=hier();h?frage(`Meinst du die Übung hier? Da geht es um „${T[h.id].n}“.`,[{t:'Ja, genau die',c:'hier',f:()=>geh(()=>thema(h.id))},{t:'Nein, etwas anderes',c:'leise',f:()=>geh(()=>baum(t))}],'gruebelt'):baum(t,'Welche Übung, das seh ich von hier nicht.')}

/* ── DER BAUM: funktioniert immer, auch gratis, ohne KI ── */
const kap=(...n)=>Object.keys(T).filter(id=>n.includes(id.split('.')[0])).sort((a,b)=>{const [c,d]=a.split('.'),[e,f]=b.split('.');return c-e||d-f});
const REGELN=[['Verben',[['Gegenwart',kap('5')],['ser, estar, hay',kap('6')],['Vergangenheit',kap('11')],['Zukunft und Befehle',kap('10','12')]]],
 ['Kleine Wörter',[['ich, mein, dieser',kap('4')],['ihn, sie, ihm',kap('9')],['in, nach, für',kap('8')],['weil, dass, auch',kap('13')]]],
 ['Nomen und Adjektive',[['el, la und Mehrzahl',kap('2')],['Adjektive',kap('3')]]],['Fragen, Nein, Zahlen',kap('7')],['Aussprache',kap('1')]];
const liste=(L,g)=>frage(g,L.map(id=>({t:GRAM.find(x=>x.id===id).n,f:()=>geh(()=>thema(id))})),'nickt');
const knoten=(K,g)=>frage(g,K.map(([n,x])=>({t:n,f:()=>geh(()=>typeof x[0]==='string'?liste(x,'Was davon?'):knoten(x,'Und genauer?'))})),'nickt');
function regel(){const k=kurs();if(k&&k.regeln.length)return frage(`Das sind die Helfer aus „${k.name}“. Welcher?`,k.regeln.map(x=>({t:es(x.t),f:()=>geh(()=>antwort(x))})),'nickt');knoten(REGELN,'Worum dreht es sich?')}
function eingabe(sagt,platz){$('q').value='';$('q').placeholder=platz;zeige();$('q').focus();$('treffer').innerHTML=`<p>${sagt}</p>`}
function baum(t,vor){frage(`${vor?vor+' ':''}Wobei hängst du?`,[{t:'Ein Wort',f:()=>eingabe(`Nur das eine Wort, deutsch oder ${SPRACHE}.`,'Ein Wort')},{t:'Eine Regel',f:()=>geh(regel)},
  ...(ANDERE?[]:[{t:'Ein Satz von mir',f:()=>eingabe('Schreib ihn auf Spanisch. Ich schau auf typische Stellen.','Dein Satz auf Spanisch')}]),...(hier()?[{t:'Die Übung hier',f:()=>geh(()=>thema(hier().id))}]:[]),
  {t:'Die App',f:()=>geh(()=>frage('Was klemmt?',HILFE.map(h=>({t:h[0],f:()=>geh(()=>hilfeZu(h))})),'nickt'))},
  ],'gruebelt')}

/* ── Suchfeld: beim Tippen rückt alles nach oben, damit die Tastatur nichts verdeckt ── */
const BEISPIEL=KURS?['Zucker','el oder la','quiero','Soy en Madrid','kein Ton']:['Vergangenheit','ser oder estar','Brille','fui','Bus in Mexiko','Soy en Madrid','kein Ton'];
let treffer=[];
const nebenbei=e=>KURS&&e.typ==='gram'?'Grammatik':e.neben;
function zeige(){const t=$('q').value.trim();$('blatt').classList.add('sucht');clearInterval(tT);clearTimeout(i1);clearTimeout(i2);spkCapySpeak(gross,false);mimik('');
 if(t&&KRISE.test(t)){treffer=[];$('treffer').innerHTML='<button type="button" data-ernst><span>Du bist nicht allein. Tipp hier.</span></button>';return}
 const A=ausStunde(t),S=A.filter(e=>!e.schwach);if(t&&!S.length&&istLang(t)){treffer=KURS?einfach(t,themen(t)):themen(t);if(!treffer.length)treffer=A;$('treffer').innerHTML='<p>Ein Wort oder ein Thema reicht mir.</p>'+treffer.map(zeileT).join('')+'<button type="button" class="leise" data-baum>Hilf mir suchen</button>';return}
 const alt=()=>KURS?einfach(t,suche(t)):suche(t);
 treffer=!t?[]:S.length&&!S.every(e=>e.ahnlich)?[...S,...(KURS?suche(t).filter(e=>e.typ==='hilfe'&&e.p>=10).slice(0,1):[])]:alt();if(!treffer.length)treffer=S.length?S:A;
 const k=KURS&&kurs(),kurz=(KURS?t:norm(t)).length<(KURS?2:3),laedt=k&&k.bereit&&!k.bereit()&&!wbFehlt;
 $('treffer').innerHTML=!t?`<p>Zum Beispiel</p><div class="bei">${(KURS&&kurs()?kurs().beispiele:BEISPIEL).map(b=>`<button type="button" data-b>${b}</button>`).join('')}</div>`
  :treffer.length?(treffer.every(e=>e.ahnlich)?'<p>Meinst du eins davon?</p>':'')+treffer.map(zeileT).join('')+(t.length>2?'<button type="button" class="leise" data-baum>Nichts davon passt</button>':'')
  :`<p>${kurz?'…':laedt?'Moment, ich schlage nach …':wbFehlt&&KURS?'Mein Wörterbuch ist gerade nicht da. Ich kenne nur die Wörter dieser Lektion.':KURS?'Dieses Wort kenne ich noch nicht. Probier ein ähnliches.':'Das kenn ich noch nicht.'}</p>${kurz||laedt?'':'<button type="button" class="hier" data-baum><span>Hilf mir suchen</span></button>'+(KURS?'':'<button type="button" data-tipp><span>Dann gib mir einen Tipp</span></button>')}`}
function zeileT(e,i){return`<button type="button" data-i="${i}">${e.bild?`<i class="tb">${e.bild}</i>`:''}<span${/wort|form/.test(e.typ)||e.typ==='kurs'&&e.art!=='frage'?` lang="${ZS}"`:''}>${e.titel}</span><small>${nebenbei(e)}</small></button>`}
function oeffneTreffer(e){sucheZu();geh(e.auf)}
function sucheZu(){$('blatt').classList.remove('sucht');$('treffer').innerHTML='';$('q').blur()}
$('q').onfocus=zeige;$('q').oninput=zeige;
$('frag').onsubmit=e=>{e.preventDefault();if(KRISE.test($('q').value)){sucheZu();return geh(ernst)}if(istLang($('q').value))return lange($('q').value.trim());zeige();const [a,b]=treffer;if(!a){const k=kurs();if(k&&k.bereit&&!k.bereit()&&!wbFehlt)return;if((KURS?$('q').value.trim():norm($('q').value)).length>2){sucheZu();geh(()=>baum('',KURS?'Dieses Wort kenne ich noch nicht.':'Das kenn ich noch nicht.'))}}else if(!a.ahnlich&&!a.schwach&&!b||!a.ahnlich&&!a.schwach&&a.p-b.p>=2&&(a.typ!=='wort'||!treffer.some(e=>e.typ==='lage'&&e.p>=10)))oeffneTreffer(a);else{$('q').blur();mimik('gruebelt')}};
$('treffer').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('ernst' in b.dataset){sucheZu();geh(ernst)}else if(b.dataset.i)oeffneTreffer(treffer[b.dataset.i]);else if('baum' in b.dataset){const t=$('q').value.trim();sucheZu();geh(()=>baum(t))}else if('b' in b.dataset){$('q').value=b.textContent;$('frag').requestSubmit()}else{sucheZu();geh(zeit)}};

/* ── Rahmen ── */
function schliess(){document.documentElement.classList.remove('spk-cw-offen');$('huelle').hidden=true;$('rufer').style.visibility='';offen=false;$('blatt').classList.remove('sucht');clearTimeout(i1);clearTimeout(i2);clearInterval(tT);spkCapySpeak(gross,false);docke()}
$('zu').onclick=schliess;
$('zurueck').onclick=()=>{if($('blatt').classList.contains('sucht')){sucheZu();$('blatt').classList.contains('fragt')||weg[weg.length-1]();return}if(weg.length<2)return schliess();weg.pop();weg[weg.length-1]()};
$('huelle').onclick=e=>{if(e.target===$('huelle'))schliess()};
$('gross').onclick=()=>{if($('opt').querySelector('a'))return;const s=gross.classList.contains('schlaeft');leer();mimik(s?'schuettelt':'nickt',900);$('neben').textContent=s?'Bin wach! Bin wach.':sag('kraul')};
W.addEventListener('keydown',e=>{e.stopPropagation();if($('huelle').hidden)return;if(e.key==='Escape')$('zurueck').click();
 if(e.key==='Tab'){const f=[...$('blatt').querySelectorAll('button,input,a')].filter(x=>x.offsetParent),a=W.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&a===f.at(-1)){e.preventDefault();f[0].focus()}}});
return{los(){nr=zahl();weg=[];geh(start)},schliess}}

/* ══ ANDOCKEN: Es gibt immer nur EINEN Spikiu auf dem Bildschirm ══ */
let docke=()=>{};
const ANDOCKEN={
/* Haus: Spikiu groß in der Mitte, OHNE Satz (Leo, 24.12., 16:05: „keinen Satz im Voraus, sondern erst, wenn er geklickt wird“).
    „Tipp mich an“ steht nur bis zum allerersten Antippen. Er lebt: blinzelt, schaut, ab und zu eine kleine Geste, dann Ruhe.
    Es ist immer derselbe Spikiu, er zieht bei jedem Seitenwechsel in die neue Zeile um. Zeilen ohne .st-mitte behalten ihre
    Sprechblase, .st-text behält ihren Satz. Der schwebende kommt nur, wenn dieser hier nicht zu sehen ist. */
 haus(){const buehne=document.getElementById('stage');if(!buehne)return;let zeile=null,sichtbar=false;
  const seher=new IntersectionObserver(x=>{sichtbar=x[x.length-1].isIntersecting;docke()},{threshold:.35});
  docke=()=>{$('rufer').hidden=!!(zeile&&zeile.isConnected&&sichtbar)};
  const s=document.createElement('style');s.textContent='.spk-cw-av{cursor:pointer;-webkit-tap-highlight-color:transparent}'
   +'.spk-cw-mitte{flex-direction:column;align-items:center;gap:.2rem;margin:0 0 .9rem;text-align:center}.spk-cw-mitte .av{flex:none!important;width:112px!important;height:112px!important;margin:0;border-radius:40px}.spk-cw-mitte .av>div{width:100%;height:100%}'
   +'.spk-cw-mitte .says{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;flex:none;max-width:21rem;font:800 1.1rem/1.3 Nunito,sans-serif;color:#15163a}.spk-cw-mitte .says::before,.spk-cw-mitte .says::after{display:none!important}.spk-cw-mitte .says:empty{display:none}'
   +'.spk-cw-av{transition:opacity .18s}.spk-cw-offen .spk-cw-av{opacity:0!important}.spk-cw-tipp{display:inline-block;background:#fff;border:1.5px solid #cfe3d7;border-radius:999px;padding:.3rem .95rem;font-size:.95rem}';document.head.append(s);
  /* der eine Spikiu */
  const leib=document.createElement('div'),L=leib.attachShadow({mode:'open'});L.innerHTML=`<style>${STIL}svg{width:100%;height:100%;display:block;overflow:visible}</style><div class="schwebt" style="height:100%">${CAPY}</div>`;
  const v=document.getElementById('spk-capy-vivo-style');if(v)L.append(v.cloneNode(true));
  const er=L.querySelector('svg');spkCapyAlive(er,{tapTarget:leib});
  const auf=()=>{ruhe();setTimeout(oeffne,ruhig?0:240)};
  leib.onclick=auf;
  /* Leben: eine kleine Geste, dann Pause. Winken nur, wenn jemand länger nichts tut. */
  const GESTEN=['nickt','gruebelt','gaehnt','gruesst'];let uhr=0,letzte=Date.now(),gewinkt=0,vorige='';
  function ruhe(){er.classList.remove(...GESTEN)}
  function geste(g,ms){ruhe();void er.getBoundingClientRect();er.classList.add(g);setTimeout(()=>er.classList.remove(g),ms)}
  const schaue=(x,y)=>document.dispatchEvent(new MouseEvent('mousemove',{clientX:x,clientY:y}));
  function blick(){const ziele=[...buehne.querySelectorAll('button')].map(b=>b.getBoundingClientRect()).filter(q=>q.top>0&&q.top<innerHeight-80),z=ziele[Math.floor(Math.random()*ziele.length)],m=er.getBoundingClientRect();
   if(z)schaue(z.left+z.width/2,z.top+z.height/2);setTimeout(()=>schaue(m.left+m.width/2,m.top+m.height/2.6),1500)}
  function lebe(){clearTimeout(uhr);uhr=setTimeout(()=>{lebe();if(offen||document.hidden||!sichtbar||!leib.isConnected)return;
    if(Date.now()-letzte>18000&&gewinkt<3){gewinkt++;letzte=Date.now();return geste('gruesst',2100)}
    const w=['blick','blick','nickt','gruebelt','gaehnt'].filter(x=>x==='blick'||x!==vorige),g=vorige=w[Math.floor(Math.random()*w.length)];g==='blick'?blick():geste(g,g==='gaehnt'?1700:1400)},5500+Math.random()*4500)}
  if(!ruhig){for(const t of['pointerdown','scroll','keydown'])addEventListener(t,()=>{letzte=Date.now()},{passive:true,capture:true});lebe()}
  const schau=()=>{const r=buehne.querySelector('.st-row');if(r===zeile)return;if(zeile)seher.unobserve(zeile);zeile=r;sichtbar=false;
   if(r){const av=r.querySelector('.av'),sa=r.querySelector('.says');if(av&&sa){av.classList.add('spk-cw-av');av.setAttribute('role','button');av.tabIndex=0;av.setAttribute('aria-label','Spikiu fragen');av.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();auf()}};
     if(r.classList.contains('st-mitte')){r.classList.add('spk-cw-mitte');av.replaceChildren(leib);ruhe();
      if(!r.classList.contains('st-text'))sa.textContent='';
      if(!kennt()){const t=document.createElement('span');t.className='spk-cw-tipp';t.textContent='Tipp mich an';t.style.cursor='pointer';t.onclick=auf;if(sa.textContent)sa.append(document.createElement('br'));sa.append(t)}}
     else av.onclick=oeffne}
    seher.observe(r);sichtbar=true}docke()};
  new MutationObserver(schau).observe(buehne,{childList:true});schau()},
 /* Grammatikbuch: klein oben rechts auf der Karte. Bei einer falschen Antwort winkt er. */
 gramatica(){const reel=document.getElementById('reel');if(!reel)return;new MutationObserver(l=>{if(l.some(m=>[...m.addedNodes].some(n=>n.classList&&n.classList.contains('no')&&n.classList.contains('fb'))))winke()}).observe(reel,{childList:true,subtree:true})}
};

(window.spkCapyAlive?Promise.resolve():hol('/capy-vivo.js')).then(()=>{document.body.append(host);belebe();$('rufer').onclick=oeffne;(ANDOCKEN[ORT]||(()=>{}))();
 (window.requestIdleCallback||(f=>setTimeout(f,1500)))(()=>laden().catch(()=>{}),{timeout:4000})}).catch(()=>{});
window.spikiuCapy={oeffne};
})();
