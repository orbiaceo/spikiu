/* ══════════════════════════════════════════════════════════════════
   SPIKIU · EINSTUFUNG  (Leo, 24.12.2026 · Vorlage: prototyp-einstufung-spikiu.html)
   Vier bis sieben kurze Sätze statt Selbsteinschätzung. Fester Rechenweg, keine KI, keine Tokens.
   Eingebaut in assessment.html, Schritt „Wie viel kannst du schon?“.

     spikiuEinstufung.kann('de','es')                    gibt es Sätze für dieses Paar?
     var t = spikiuEinstufung.starte(element, fertig)    fertig(level): 'A0' | 'A1' | 'A2' | 'B1' | 'B2'
     t.zurueck()   → true, wenn der Schritt zurück hier drin erledigt wurde     t.ende()  → aufräumen

   Neues Sprachpaar: einen Block in PAARE ergänzen (Sätze + Texte). Der Rechenweg bleibt gleich.
   ══════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
/* ── KERN: Wo steht der Lernende? Fester Rechenweg, keine KI ──
   z = wie viele Stufen jemand schon sicher kann (0 = keine … 4 = alle vier). Nach jeder Antwort wird jede Möglichkeit
   neu gewichtet (Bayes). Der nächste Satz kommt immer von der Stufe, die gerade am meisten verrät. */
const STUFEN=['a1','a2','b1','b2'];
/* Wie wahrscheinlich ist „richtig“ / „weiß ich nicht“, wenn jemand z Stufen kann und der Satz von Stufe l (1–4) ist? */
const pRichtig=(z,l)=>z>=l?.92:z===l-1?.42:.2,pWeissNicht=(z,l)=>z>=l?.03:z===l-1?.25:.5;
const MIND=4,MAX=7,SICHER=.82;
const START={bisschen:[.38,.32,.18,.08,.04],gut:[.08,.2,.32,.24,.16]};
/* Der erste Satz soll gelingen: bewusst leichter als das, was am meisten verraten würde */
const ERSTER={bisschen:1,gut:2};
const summe=a=>a.reduce((x,y)=>x+y,0),norm1=a=>{const s=summe(a);return a.map(x=>x/s)};
const lernt=(p,l,wie)=>norm1(p.map((w,z)=>w*(wie==='ja'?pRichtig(z,l):wie==='weissnicht'?pWeissNicht(z,l):1-pRichtig(z,l)-pWeissNicht(z,l))));
const unruhe=p=>-summe(p.map(x=>x>0?x*Math.log2(x):0));
function naechsteStufe(p,frei){let best=0,b=-1;for(const l of[1,2,3,4]){if(!frei(l))continue;let e=0;for(const w of['ja','nein','weissnicht']){const g=summe(p.map((x,z)=>x*(w==='ja'?pRichtig(z,l):w==='weissnicht'?pWeissNicht(z,l):1-pRichtig(z,l)-pWeissNicht(z,l))));if(g>0)e+=g*unruhe(lernt(p,l,w))}const n=unruhe(p)-e;if(n>b){b=n;best=l}}return best}
/* 3 und 4 beginnen beide in der letzten Stufe: dort muss nichts mehr unterschieden werden */
const gruppen=p=>[p[0],p[1],p[2],p[3]+p[4]];
const fertig=(p,n)=>n>=MAX||n>=MIND&&Math.max(...gruppen(p))>=SICHER;
const ergebnis=p=>{const g=gruppen(p);return g.indexOf(Math.max(...g))};

/* ── DIE SÄTZE (de → es, Spanien). l = Stufe, art: V = verstehen, A = antworten, L = Lücke. Die erste Antwort ist die richtige. ── */
const BANK=[
[1,'A','Jemand fragt dich','¿Cómo te llamas?',['Me llamo Ana.','Tengo treinta años.','Soy de Berlín.']],
[1,'V','Im Café','¿Qué quieres tomar?',['Was möchtest du trinken?','Was hat das gekostet?','Wo möchtest du sitzen?']],
[1,'L','Du stellst dich vor','Yo _ de Alemania.',['soy','estoy','tengo']],
[1,'V','Im Laden','¿Cuánto cuesta?',['Was kostet das?','Wie spät ist es?','Gibt es das in Groß?']],
[1,'L','In der Stadt','En Madrid _ muchos bares.',['hay','está','son']],
[1,'A','Am Bahnhof','¿A qué hora sale el tren?',['A las ocho.','Dos billetes, por favor.','En la estación.']],
[1,'L','Über die Familie','Mi hermana _ dos hijos.',['tiene','tengo','es']],
[2,'L','Vom Wochenende','Ayer _ al cine con Marta.',['fui','voy','iré']],
[2,'V','Im Hotel','El ascensor no funciona, hay que subir a pie.',['Der Aufzug ist kaputt, man muss zu Fuß hoch.','Der Aufzug ist nur für Gäste mit Gepäck.','Der Aufzug fährt erst wieder ab acht.']],
[2,'A','Beim Arzt','¿Qué te pasa?',['Me duele la cabeza.','Soy médico.','Paso por tu casa.']],
[2,'L','Von früher','Cuando era pequeño, _ en un pueblo.',['vivía','vivo','viviré']],
[2,'L','Zu Hause','¿Las llaves? _ tengo yo.',['Las','Los','Les']],
[2,'A','Unterwegs','¿Has estado alguna vez en Sevilla?',['No, todavía no.','Sí, está lejos.','No, es Sevilla.']],
[2,'L','Über die Familie','A mis padres les _ los gatos.',['gustan','gusta','gustamos']],
[3,'L','Eine Einladung','Quiero que _ a mi fiesta.',['vengas','vienes','venir']],
[3,'V','Am Telefon','Me quedé sin batería justo cuando ibas a llamarme.',['Mein Akku war leer, gerade als du anrufen wolltest.','Ich habe meine Batterie bei dir liegen lassen.','Ich bin zu Hause geblieben, weil du anrufen wolltest.']],
[3,'A','Im Zug','¿Te importa si abro la ventana?',['No, para nada.','Sí, es importante.','La ventana es grande.']],
[3,'L','Ein Wunsch','Si tuviera tiempo, _ más.',['leería','leo','leeré']],
[3,'L','Im Gespräch','Llevo tres años _ español.',['estudiando','estudiar','estudiado']],
[3,'V','Vor der Tür','Se me ha olvidado el paraguas.',['Ich habe den Regenschirm vergessen.','Man hat mir den Regenschirm gestohlen.','Mein Regenschirm ist kaputtgegangen.']],
[3,'L','Unter Freunden','No creo que _ tarde.',['lleguen','llegan','llegar']],
[4,'A','Eine Freundin erzählt','Al final me dejaron plantada.',['¡Qué faena! ¿Y no te avisaron?','¡Qué bien, me encantan las plantas!','Enhorabuena, ¿qué has plantado?']],
[4,'L','Zu spät','Si me lo hubieras dicho, te _ ayudado.',['habría','había','he']],
[4,'V','Über den Chef','No me extraña que esté harto.',['Kein Wunder, dass er die Nase voll hat.','Komisch, dass er schon satt ist.','Er fehlt mir, seit er weg ist.']],
[4,'L','Unter Kollegen','Por mucho que _, no lo vas a convencer.',['insistas','insistes','insistir']],
[4,'V','Auf dem Heimweg','Apenas había salido de casa cuando empezó a llover.',['Kaum aus dem Haus, fing es an zu regnen.','Wegen des Regens blieb ich lieber zu Hause.','Der Regen hörte auf, als ich losging.']],
[4,'L','Im Büro','Me pidió que lo _ cuanto antes.',['hiciera','hacía','haré']],
[4,'L','Über den Nachbarn','Habla como si lo _ todo.',['supiera','sabe','sabría']]
].map(([l,art,wo,es,o],i)=>({i,l,art,wo,es,o}));
/* ── Was dich in jeder Stufe erwartet ── */
const ZIEL=[{e:'🌱',n:'Samen',t:'Bestellen, fragen, dich vorstellen.',lek:'Im Café'},{e:'🌿',n:'Stamm',t:'Erzählen, was war und was kommt.',lek:'Im Café'},{e:'🌳',n:'Krone',t:'Mit Lotte durch Lateinamerika.',lek:'Im Café'},{e:'🌸',n:'Blüte',t:'Zwischen den Zeilen lesen.',lek:'Im Café'}];
const JA=['Genau.','Sitzt.','Na bitte.','Sehr schön.','Ja!'],NEIN=['Kommt noch.','Macht nichts.','Das kriegen wir.','Merk ich mir.'],WN=['Ehrlich ist gut.','Kein Problem.','Dafür bin ich da.'];
const PAARE={'de-es':BANK};
/* Stufe → Feld „level“ des Eingangs (Vertrag unverändert): Samen A1, Stamm A2, Krone B1, Blüte B2; ganz neu = A0 */
const LEVEL=['A1','A2','B1','B2'];
const CAPY=`<svg class="ein-capy" viewBox="0 0 80 80" fill="none" aria-hidden="true"><ellipse cx="40" cy="50" rx="28" ry="20" fill="#c9956a"/><g class="kopf"><ellipse cx="40" cy="28" rx="18" ry="15" fill="#c9956a"/><ellipse cx="40" cy="36" rx="10" ry="7" fill="#b8845a"/><ellipse cx="40" cy="33" rx="4" ry="2.5" fill="#8b5e3c"/><circle cx="38" cy="33" r="1" fill="#6b4226"/><circle cx="42" cy="33" r="1" fill="#6b4226"/><g class="spk-capy-eyes"><circle cx="33" cy="24" r="3.5" fill="#3d2b1f"/><circle cx="47" cy="24" r="3.5" fill="#3d2b1f"/><circle cx="34" cy="23" r="1.2" fill="#fff"/><circle cx="48" cy="23" r="1.2" fill="#fff"/></g><path class="lider" d="M29.5 24 Q33 27 36.5 24 M43.5 24 Q47 27 50.5 24" stroke="#3d2b1f" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="26" cy="17" rx="6" ry="5" fill="#b8845a"/><ellipse cx="54" cy="17" rx="6" ry="5" fill="#b8845a"/><path class="spk-capy-mouth" d="M36 38 Q40 41 44 38" stroke="#8b5e3c" stroke-width="1.5" stroke-linecap="round" fill="none"/><ellipse class="gaehn" cx="40" cy="39.5" rx="4" ry="4.6" fill="#6b4226"/></g><path class="arm2" d="M60 54 Q74 50 73 34" stroke="#c9956a" stroke-width="8" stroke-linecap="round"/><path class="arm" d="M61 52 Q70 38 60 22" stroke="#c9956a" stroke-width="8" stroke-linecap="round"/><ellipse cx="22" cy="66" rx="7" ry="5" fill="#b8845a"/><ellipse cx="34" cy="68" rx="7" ry="5" fill="#b8845a"/><ellipse cx="46" cy="68" rx="7" ry="5" fill="#b8845a"/><ellipse class="pfote" cx="58" cy="66" rx="7" ry="5" fill="#b8845a"/><text class="zz" display="none" x="62" y="14" font-size="11" font-weight="800" fill="#56626b">z</text></svg>`;
const STIL=`.ein #wer{width:112px;height:112px;margin:0 auto;padding:0;border:0;background:none;flex:none}
.ein #wer.gross{width:168px;height:168px;margin-top:26px}
.ein #wer svg{width:100%;height:100%;display:block;overflow:visible}
.ein .sagt{text-align:center;font-size:1.22rem;font-weight:800;line-height:1.25;min-height:1.6em;text-wrap:balance}
.ein .klein{text-align:center;color:var(--mut);font-size:.98rem;font-weight:700;text-wrap:balance}
.ein .satz{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:14px 18px 16px;text-align:center;display:grid;gap:6px}
.ein .satz small{font-size:.9rem;color:var(--mut);font-weight:700}
.ein .satz p{font-size:1.45rem;line-height:1.28;font-weight:600;text-wrap:balance}
.ein .satz i{font-style:normal;display:inline-block;min-width:2.4em;border-bottom:3px solid var(--ink);line-height:1.1}
.ein .satz i.da{color:var(--ok);border-color:var(--ok)}
.ein .wahl{display:grid;gap:9px}
.ein .wahl button{min-height:54px;padding:9px 18px;border-radius:17px;border:1.5px solid var(--line);background:#fff;font-weight:800;line-height:1.25;transition:background .15s,border-color .15s;animation:rein .25s both}
.ein .wahl button[lang=es]{font-weight:600;font-size:1.12rem}
.ein .wahl .ja{background:var(--btn);border-color:var(--ok)}
.ein .wahl .nein{background:#f3efe9;color:var(--mut)}
.ein .wahl .leise{background:none;border-color:transparent;min-height:46px;color:var(--mut)}
.ein .wahl .haupt{background:var(--sun);border-color:var(--sun)}
@keyframes rein{from{opacity:0;transform:translateY(8px)}}
.ein .start{background:#fff;border:1.5px solid var(--line);border-radius:22px;padding:18px;display:grid;gap:4px;text-align:center}
.ein .start b{font-size:1.75rem;font-weight:900;line-height:1.15}
.ein .zwei{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.ein .schwebt{animation:float 4s ease-in-out infinite}@keyframes float{50%{transform:translateY(-6px)}}
.ein .ein-capy *{transform-box:view-box}
.ein .kopf{transform-origin:40px 42px;transition:transform .35s}
.ein .pfote{transform-origin:58px 66px;transition:transform .3s}
.ein .zz{display:none}
.ein .arm,.ein .arm2,.ein .gaehn,.ein .lider{opacity:0;transition:opacity .2s}
.ein .nickt .kopf{animation:nick .36s ease-in-out 2}@keyframes nick{50%{transform:translateY(4px)}}
.ein .gruebelt .kopf{transform:rotate(-7deg)}
.ein .gruebelt .arm{opacity:1}
.ein .gruebelt .pfote{animation:kratz .26s linear 5 forwards}@keyframes kratz{0%,100%{transform:translate(-1px,-46px)}50%{transform:translate(2px,-41px)}}
.ein .gruesst .arm2{opacity:1}
.ein .gruesst .kopf{transform:rotate(-5deg)}
.ein .gruesst .pfote{animation:gruesst .5s ease-in-out 4 forwards}@keyframes gruesst{0%,100%{transform:translate(12px,-36px)}50%{transform:translate(18px,-33px)}}
.ein .gaehnt .gaehn,.ein .gaehnt .lider{opacity:1}
.ein .gaehnt .spk-capy-mouth,.ein .gaehnt .spk-capy-eyes{opacity:0}
.ein .freut{animation:freut .5s cubic-bezier(.3,1.4,.5,1)}@keyframes freut{35%{transform:translateY(-14px)}}
.ein{--mut:#56626b;--line:#cfe3d7;--btn:#c9ecd9;--sun:#ffd24a;--cyan:#1f93b0;--ok:#1f6b4b;--ink:#15163a;display:flex;flex-direction:column;gap:11px;flex:1}.ein button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.ein p{margin:0}.ein [lang=es]{font-family:Lora,Georgia,serif}
@media(max-height:680px){.ein #wer{width:80px;height:80px}.ein #wer.gross{width:128px;height:128px;margin-top:6px}.ein{gap:8px}.ein .satz p{font-size:1.28rem}.ein .wahl button{min-height:49px}}
@media (prefers-reduced-motion:reduce){.ein *{animation:none!important;transition:none!important}}`;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,zieh=a=>a[Math.floor(Math.random()*a.length)],misch=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);

function starte(el,melde,schon){
if(!document.getElementById('ein-stil')){const s=document.createElement('style');s.id='ein-stil';s.textContent=STIL;document.head.append(s)}
el.innerHTML='<div class="ein"><button type="button" id="wer" class="gross" aria-label="Spikiu"><div class="schwebt" style="height:100%">'+CAPY+'</div></button><div id="ein-b" style="display:contents" aria-live="polite"></div></div>';
const W=el.firstChild,$=i=>W.querySelector('#'+i),B=$('ein-b'),er=$('wer').querySelector('svg');
if(window.spkCapyAlive)spkCapyAlive(er,{tapTarget:$('wer')});
let mT;function mimik(m,ms=1300){er.classList.remove('nickt','gruebelt','gruesst','gaehnt');$('wer').classList.remove('freut');clearTimeout(mT);void er.getBoundingClientRect();if(m==='freut')$('wer').classList.add('freut');else if(m)er.classList.add(m);mT=setTimeout(()=>er.classList.remove(m),ms)}
$('wer').onclick=()=>mimik(zieh(['nickt','gruesst','gruebelt']),1800);
let p,verlauf=[],benutzt=new Set(),start,letzteArt='',sperre=false,stelle=0,wo='anfang';
const zeige=(html,gross)=>{$('wer').className=gross?'gross':'';B.innerHTML=html;el.scrollTop=0},an=(sel,f)=>B.querySelectorAll(sel).forEach((b,i)=>b.onclick=()=>f(b,i));
/* 1 · Eine Frage zum Einstieg. Wer noch nie Spanisch gelernt hat, wird nicht geprüft. */
function anfang(){sperre=false;wo='anfang';verlauf=[];mimik('gruesst',2100);
 zeige(`<p class="sagt">¡Hola! Kannst du schon Spanisch?</p><div class="wahl"><button type="button">Noch gar nicht</button><button type="button">Ein bisschen</button><button type="button">Ja, schon ganz gut</button></div>`,1);
 an('.wahl button',(b,i)=>{if(i===0)return ende(0,'neu');start=i===1?'bisschen':'gut';p=START[start].slice();benutzt=new Set();letzteArt='';verlauf=[];naechster()})}

/* 2 · Vier bis sieben Sätze */
function naechster(){sperre=false;wo='satz';const l=verlauf.length?naechsteStufe(p,l=>BANK.some(s=>s.l===l&&!benutzt.has(s.i))):ERSTER[start],frei=BANK.filter(s=>s.l===l&&!benutzt.has(s.i)),anders=frei.filter(s=>s.art!==letzteArt),s=zieh(anders.length?anders:frei);benutzt.add(s.i);letzteArt=s.art;
 const n=verlauf.length,o=misch(s.o),es=s.art!=='V';
 zeige(`<p class="sagt">${n===0?'Ich zeig dir ein paar Sätze.':s.art==='V'?'Was heißt das?':s.art==='A'?'Was sagst du?':'Was passt hier?'}</p><div class="satz"><small>${s.wo}</small><p lang="es">${s.es.replace('_','<i>&nbsp;</i>')}</p></div><div class="wahl">${o.map((x,i)=>`<button type="button"${es?' lang="es"':''} style="animation-delay:${i*40}ms">${x}</button>`).join('')}<button type="button" class="leise">Weiß ich nicht</button></div>`);
 if(n===0)B.querySelector('.sagt').insertAdjacentHTML('beforeend',`<br><span class="klein">${s.art==='V'?'Was heißt das?':s.art==='A'?'Was sagst du?':'Was passt hier?'}</span>`);
 an('.wahl button',(b,i)=>{if(sperre)return;sperre=true;const wie=i===3?'weissnicht':o[i]===s.o[0]?'ja':'nein',vor=p;p=lernt(p,s.l,wie);verlauf.push({s,wie,vor,gab:o[i]||''});
  const alle=[...B.querySelectorAll('.wahl button')];if(wie==='nein')b.classList.add('nein');alle[o.indexOf(s.o[0])].classList.add('ja');
  const lu=B.querySelector('.satz i');if(lu){lu.textContent=s.o[0];lu.className='da'}
  B.querySelector('.sagt').textContent=zieh(wie==='ja'?JA:wie==='nein'?NEIN:WN);mimik(wie==='ja'?zieh(['nickt','freut']):wie==='nein'?'gruebelt':'nickt',900);
  const nr=++stelle;setTimeout(()=>{if(nr!==stelle)return;fertig(p,verlauf.length)?denkt():naechster()},wie==='ja'?850:1700)})}
function denkt(){const nr=++stelle;zeige('<p class="sagt">Moment …</p>',1);mimik('gruebelt',1500);setTimeout(()=>nr===stelle&&ende(ergebnis(p)),ruhig?300:1400)}

/* 3 · Vorschlag, nicht Urteil: eine Stufe leichter oder schwerer geht immer */
function ende(z,neu,selbst){++stelle;wo='ende';mimik('gruesst',2100);const r=ZIEL[z],ge=verlauf.filter(v=>v.wie==='ja').length;
 zeige(`<p class="sagt">${neu?'Schön. Dann fangen wir ganz vorne an.':selbst?'Gern. Dann starten wir hier.':ge===0?'Dann fangen wir in Ruhe an.':'Hier fühlst du dich wohl:'}</p><div class="start"><b>${r.e} ${r.n}</b><span>${r.t}</span></div>
 <div class="wahl"><button type="button" class="haupt" id="los">Passt, los geht’s</button></div>${neu?'':`<div class="wahl zwei"><button type="button" class="leise" id="leicht"${z===0?' disabled style="visibility:hidden"':''}>Lieber leichter</button><button type="button" class="leise" id="schwer"${z===3?' disabled style="visibility:hidden"':''}>Lieber schwerer</button></div>`}`,1);
 if($('leicht'))$('leicht').onclick=()=>ende(z-1,0,1);if($('schwer'))$('schwer').onclick=()=>ende(z+1,0,1);
 $('los').onclick=()=>melde(neu?'A0':LEVEL[z])}
/* Zurück: nimmt die letzte Antwort zurück; am Anfang übernimmt der Eingang */
function zurueck(){++stelle;if(wo==='anfang')return false;const v=verlauf.pop();if(!v){anfang();return true}p=v.vor;benutzt.delete(v.s.i);letzteArt='';naechster();return true}
/* Kleine Lebenszeichen, wenn jemand überlegt */
const puls=ruhig?0:setInterval(()=>{if(!W.isConnected)return clearInterval(puls);if(!document.hidden&&!sperre&&!er.classList.contains('gruebelt'))mimik(zieh(['nickt','gruebelt','gaehnt']),1500)},11000);
/* Wer aus „Wofür?“ zurückkommt, sieht seinen Vorschlag wieder */
if(schon)ende(Math.max(0,LEVEL.indexOf(schon)),schon==='A0'?'neu':'');else anfang();
return{zurueck,ende(){++stelle;clearInterval(puls)}}}
window.spikiuEinstufung={kann:(m,z)=>!!PAARE[m+'-'+z],starte};
})();
