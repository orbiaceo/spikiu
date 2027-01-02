/* SPIKIU · KURS (25.12.2026) — die neue Form neben der alten App.
   Rahmen: oben sagt Spikiu einen Satz, in der Mitte genau eine Sache, unten ein Knopf (offen: „Hilf mir“, gelöst: „Weiter“).
   Lesezeichen: liegt immer bei der ersten Seite, die noch fehlt. Ausflüge in die Kacheln verschieben es nicht.
   Speichert nur unter „spikiu_kurs“; alle anderen Schlüssel der App bleiben unberührt. */
(function(){
'use strict';
const D=window.KursDaten,SP=D.sprache||'es',L=SP==='es'?window.SpikiuLernpfad:window['SpikiuLernpfad'+SP.toUpperCase()],{FACH,FOLGE,SPIKIU,fig,B1,ORT,STIFT,LAUTG}=window.KursBilder;
const $=i=>document.getElementById(i),mitte=$('mitte'),foot=$('fuss'),satz=$('satz'),ruf=$('ruf'),wortfeld=$('wort'),kopf=$('kopf'),plan=$('plan');
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(t==='button')e.type='button';return e};
const es=t=>`<span lang="${SP}">${t}</span>`,ORDNER='/audio/kurs'+(SP==='es'?'':'-'+SP);
/* ── Stunden ── */
const STUNDEN=D.stunden.map(([id,b])=>({id,b,n:(L.themen.find(t=>t.id===id)||{na:{de:id}}).na.de,s:D.seiten[id]||[]}));
let thema='cafe';const station=()=>L.station(D.stufe,thema);
const lg=t=>/[^ ]{13}/.test(t)?' eng':'';
const wort=z=>{const w=station().wortschatz.find(x=>x.z===z),[b,t]=(D.wort[thema]||{})[z]||[null,null];return{z,de:w?w.na.de:'',bild:b&&B1[b],ton:t}};
/* ── Ton: ein Abspieler, Dateien unter /audio/kurs/ ── */
const audio=new Audio();let lauf=0;const pfad=(k,sp)=>k[0]==='/'?k:`${ORDNER}/${sp?'spikiu':thema}/${k}.mp3`,geladen=new Set();
const vorab=(...U)=>U.forEach(u=>{if(!geladen.has(u)){geladen.add(u);fetch(u).catch(()=>geladen.delete(u))}});
const still=()=>{lauf++;audio.pause();document.querySelectorAll('.redet').forEach(e=>e.classList.remove('redet'))};
const eins=(k,wer)=>new Promise(r=>{const sp=wer==='sp',f=sp?satz:wer?mitte.querySelector(`[data-fig="${wer}"]`):null;let um;const aus=()=>{clearTimeout(um);if(audio.onended===aus)audio.onended=audio.onerror=null;f&&f.classList.remove('redet');r()};f&&f.classList.add('redet');audio.onended=audio.onerror=aus;audio.src=pfad(k,sp);um=setTimeout(aus,20000);const p=audio.play();p&&p.catch(()=>{clearTimeout(um);um=setTimeout(aus,600)})});
const sag=async(...S)=>{still();const t=lauf;for(const[k,w]of S){if(t!==lauf)return false;await eins(k,w)}return t===lauf};
/* ── Rahmen ── */
let wieder=()=>{},hoeren=null;ruf.innerHTML=SPIKIU+'<b>Frag mich</b>';
const NOCHMAL='<svg viewBox="0 0 32 32" fill="none" stroke="#15163a" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M26.500 11A12 12 0 1 0 28 16"/><path d="M27.500 4.500V11H21"/><path d="M13 11.500v9l7.500-4.500z" fill="#15163a"/></svg>';
const spricht=k=>{wortfeld.innerHTML=`<span>${D.spikiu[k]||k}</span> ${LAUTG}`};
function seite(fach,k,...nach){FREI&&FREI.raus();wortfeld.onclick=()=>wieder();still();hoeren=null;seiteOffen=false;mitte.dataset.weg='';kopf.hidden=false;const f=fach?FACH[fach][1]:'#d9eef3';kopf.style.setProperty('--f',f);mitte.style.setProperty('--f',fach?f:'#ffd24a');plan.hidden=!fach;plan.innerHTML=FOLGE.map(x=>`<i class="${x===fach?'jetzt':''}">${FACH[x][2]}${x===fach?FACH[x][0]:''}</i>`).join('');spricht(k);if(D.spikiu[k])vorab(pfad(k,1));wieder=()=>sag([k,'sp'],...nach);mitte.replaceChildren();foot.replaceChildren()}
/* Satz antippen = noch einmal hören · Spikiu antippen = er kommt nach vorne (capy-wegweiser.js) und kennt die Seite */
wortfeld.onclick=()=>wieder();
ruf.onclick=()=>{if(seiteOffen&&hoeren&&hoeren.hilf&&hoeren.hilf())return;still();window.spikiuCapy?window.spikiuCapy.oeffne():wieder()};
const spanisch=window.KursHilfe.spanisch,H=window.KursHilfe;
const WB=window.KursWoerterbuch;
const bildZu=z=>{for(const t of [thema,...STUNDEN.map(x=>x.id)]){const w=(D.wort[t]||{})[z];if(w&&w[0]&&B1[w[0]])return B1[w[0]]}return''};
/* Zwei Wörter dieser Karte, auf Deutsch: So sieht man sofort, dass man Deutsch tippen darf (Leo, 31.12.) */
const deutscheBeispiele=K=>{const W=station().wortschatz,o=t=>t.replace(/^(der|die|das|ein|eine|einen) /,'').split(/,|\//)[0].trim(),n=s=>s.replace(/\u200b/g,'');return[...new Set([...K.map(z=>W.find(x=>n(x.z)===n(z))),...W].filter(x=>x&&x.na&&!/<|^wie /.test(x.na.de)).map(x=>o(x.na.de)).filter(t=>/^[A-ZÄÖÜ]\p{L}{2,12}$/u.test(t)))].slice(0,2)};
/* „Ins Heft“ unter einer Antwort, in Kursen ohne Roman (kurs-frei.js) */
const heft=e=>FREI&&FREI.insHeft&&e.art==='wort'&&!e.ahnlich&&e.neben?{imHeft:FREI.imHeft(e.titel),insHeft:()=>FREI.insHeft(e.titel,e.neben.replace(/<[^>]+>/g,'').split(' · ').pop(),e.ton?pfad(e.ton):'')}:{};
window.spikiuCapyKurs=()=>{const da=seiteOffen,s=da&&(D.fragen[thema]||[])[jetzt.s],F=s||FREI&&FREI.hilfe()||D.fragen.uebersicht,mach=({t,a,ton})=>({t,a,ton:ton&&(()=>sag([ton]))});
 const name=STUNDEN.find(x=>x.id===thema).n,R=(D.seiten[thema].find(p=>p[1]==='reiter')||[,,{reiter:[]}])[2].reiter;
 return{name,satz:da&&hoeren&&hoeren.satz?hoeren.satz():null,zurueck:s?'Zurück zur Aufgabe':'Zurück',fragen:F.map(([t,a,ton])=>mach({t,a:spanisch(a),ton})),
  regeln:R.map(([k,b,a,ton])=>mach({t:k.replace('<br>',' · '),a:`${es(b)}<br>${a}`,ton})),
  beispiele:[...deutscheBeispiele(H.karte(D,L,thema,da?jetzt.s:0)),'Ärztin','Hilfe','kein Ton'],
  /* Erst die Lektion, dann das Wörterbuch (kurs-woerterbuch.js). Wörter aus dem Kurs bringen ihr Bild mit. */
  laden:()=>WB?WB.laden():Promise.resolve(),bereit:()=>!WB||WB.bereit(),sprache:SP,
  suche:t=>{const S=H.suche(D,L,thema,da?jetzt.s:-1,t);return(WB?WB.suche(S,t):S).map(e=>({titel:e.titel,neben:e.neben,p:e.p,art:e.art,ahnlich:e.ahnlich,schwach:e.schwach,bild:e.art==='wort'||e.art==='klein'?bildZu(e.titel):'',...heft(e),...mach({a:e.a,ton:e.ton})}))}}};
const unten=(t,fn,k='Übersicht',kf=()=>uebersicht(),c='gross')=>{const b=el('button',c,t),u=el('button','klein',k);b.onclick=fn;u.onclick=kf;foot.replaceChildren(b,u)};
/* Ein Knopf, zwei Zustände. Gibt die Funktion zurück, die auf „gelöst“ schaltet. */
const knopf=(hilf,text='Weiter')=>{unten('Hilf mir',hilf,undefined,undefined,'gross hilfe');const b=foot.firstChild;return()=>{b.className='gross';b.textContent=text;b.onclick=weiter}};
const zeig=e=>{if(!e)return;e.classList.remove('licht');void e.offsetWidth;e.classList.add('licht')},falsch=b=>{b.classList.remove('nein');void b.offsetWidth;b.classList.add('nein')};
const warte=ms=>new Promise(r=>setTimeout(r,ms));
/* ── Die Arten von Seiten ── */
const ART={
 karten(f,o){seite(f,o.sagt);const W=o.woerter.map(wort),g=el('div','karten vier'),los=knopf(()=>zeig(g.querySelector('.karte:not(.da)')));vorab(...W.map(w=>pfad(w.ton)));W.forEach(w=>{const b=el('button','karte'+(w.bild?'':' wort'+lg(w.z)),`${w.bild||''}<b>${es(w.z)}</b><small>${w.de}</small>`);b.onclick=()=>{b.classList.remove('licht');b.classList.add('da');sag([w.ton]);if(g.querySelectorAll('.da').length===W.length)los()};g.append(b)});mitte.append(g);wieder()},
 /* Ton stellt die Frage, Farbe und Schrift geben die Antwort: nach dem richtigen Tippen still, das Wort erscheint */
 kopf(f,o){const R=o.fragt.map(wort);let n=0;seite(f,o.sagt);const g=el('div','karten vier'),B={},ruf=()=>sag([R[n].ton]);const los=knopf(()=>{zeig(B[R[n].z]);ruf()});wieder=()=>n<R.length?sag([o.sagt,'sp'],[R[n].ton]):sag([o.sagt,'sp']);o.woerter.map(wort).sort((a,b)=>a.de<b.de?-1:1).forEach(w=>{const b=B[w.z]=el('button','karte'+(o.bedeutung?' wort'+lg(w.de):''),o.bedeutung?`<b>${w.de}</b>`:w.bild);b.setAttribute('aria-label',o.bedeutung?w.de:'Bild');b.onclick=()=>{if(b.classList.contains('ja'))return sag([w.ton]);if(w.z!==R[n].z){falsch(b);return ruf()}b.classList.remove('licht');b.classList.add('ja');b.append(o.bedeutung?el('small','',es(w.z)):el('b','',es(w.z)));still();const m=++n;if(n===R.length)los();else setTimeout(()=>{if(b.isConnected&&n===m)ruf()},900)};g.append(b)});mitte.append(g);wieder()},
 /* Zuhören, Lösung A (Leo, 01.01.2027): erst die Aufgabe, dann jeden Satz verstehen.
    Offen: kein Text. „Hilf mir“ oder Spikiu spielt zuerst nur die Sätze, auf die es ankommt (o.wichtig), mit Text; beim zweiten Mal leuchtet die Lösung.
    Gelöst: das ganze Gespräch zum Antippen (hören + Deutsch). Spikiu erklärt den Satz Wort für Wort.
    Kreis-Zeichen oder Figuren = nur der Dialog, ohne Anweisung; der Lautsprecher oben = nur Spikius Satz (Leo, 30.12.). */
 dialog(f,o){const T=o.ton.map((k,i)=>[k,i%2?o.gast:o.er]),Z=H.zeilen(station()).slice(0,T.length);seite(f,o.sagt,...T);vorab(...o.ton.map(k=>pfad(k)),...['h2','h3','h4','h5'].map(k=>pfad(k,1)));
  const buehne=()=>{const w=el('div','buehne',`<svg class="s" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Zwei Menschen sprechen miteinander">${ORT[o.ort](fig(o.er,128,172,.78,'froh')+fig(o.gast,272,172,.78,'froh'))}</svg>`);mitte.replaceChildren(w);return w};
  const nochmal=(w,a,fn)=>{const b=el('button','nochmal',NOCHMAL);b.setAttribute('aria-label','Dialog noch einmal hören');b.onclick=fn;w.querySelector('.s').onclick=fn;a.append(b)};
  const sagt=k=>{spricht(k);wieder=()=>sag([k,'sp']);return wieder()};
  /* spielt Sätze der Reihe nach; je(i) kommt vor jedem Satz */
  const spiel=async(I,je)=>{still();const t=lauf;for(const i of I){if(t!==lauf)return;je(i);await eins(...T[i])}},alle=T.map((_,i)=>i);
  const w=buehne(),a=el('div','antw'),k=el('div','karten');k.style.cssText='grid-template-columns:repeat(3,1fr);height:112px';let r,stufe=0,offen=true;
  const blase=i=>{const b=w.querySelector('.blase');b&&b.remove();i!=null&&w.append(el('div','blase',es(Z[i].z)))};
  const hilf=async()=>{if(!offen)return;if(stufe++){sagt('h4');return zeig(r)}foot.querySelector('.gross').textContent='Zeig mir die Lösung';if(await sagt(o.wichtig.length>1?'h3':'h2'))spiel(o.wichtig,blase)};
  const los=knopf(hilf);nochmal(w,a,()=>{blase();sag(...T)});
  o.bilder.forEach(([b,ok,name])=>{const x=el('button','karte bild',B1[b]);x.setAttribute('aria-label',name);if(ok)r=x;x.onclick=()=>{if(!offen)return;if(!ok)return falsch(x);offen=false;still();x.classList.remove('licht');x.classList.add('ja');los();setTimeout(()=>{if(w.isConnected)text()},800)};k.append(x)});
  a.append(k);w.append(a);wieder();wieder=()=>sag([o.sagt,'sp']);hoeren={hilf:()=>offen&&!stufe&&(hilf(),true)};
  function text(){let da=0;const w=buehne(),s=el('div','saetze'),B=Z.map((z,i)=>{const b=el('button',i%2?'du':'',es(z.z));b.onclick=()=>{zeige(i);sag(T[i])};s.append(b);return b});
   const marke=i=>B.forEach((b,j)=>{b.classList.toggle('jetzt',i===j);const d=b.querySelector('small');d&&d.remove()}),zeige=i=>{da=i;marke(i);B[i].append(el('small','',Z[i].na.de))};
   nochmal(w,s,()=>spiel(alle,i=>{da=i;marke(i)}));w.append(s);
   /* Ausschnitt: unten bündig, aber nie Köpfe abschneiden; wird es enger, fällt unten etwas weg */
   const v=w.querySelector('.s'),m=v.getScreenCTM(),q=v.getBoundingClientRect(),kopf=Math.min(...[...v.querySelectorAll('[data-fig]')].map(e=>(e.getBoundingClientRect().top-m.f)/m.d))-6,y=Math.max(0,Math.min(300-400*(q.height+14)/q.width,kopf));if(q.height<q.width*.75){v.setAttribute('viewBox',`0 ${y} 400 ${300-y}`);v.setAttribute('preserveAspectRatio','xMidYMin slice')}
   sagt('h5');
   hoeren={satz:()=>({z:es(Z[da].z),de:Z[da].na.de,stuecke:H.stuecke(D,L,thema,Z[da].z).map(e=>[es(e.z),e.de]),ton:()=>sag(T[da]),naechster:da<Z.length-1?()=>zeige(da+1):null})}}},
 heft(f,o){seite(f,o.sagt);mitte.append(el('div','tipps',B1.heftbuch+o.tipps.map((t,i)=>`<div><i>${i+1}</i>${t}</div>`).join('')));knopf(()=>{},'Ich bin bereit')();wieder()},
 blatt(f,o){seite(f,o.sagt,[o.ton]);mitte.append(hoerbar(blattpapier(o.zeilen),o.ton));knopf(()=>{},'Ich habe es geschrieben')();wieder();wieder=()=>sag([o.sagt,'sp'])},
 selbst(f,o){seite(f,o.sagt);const g=el('div','frage',`<div class="oben">${B1[o.bild||'te']}</div>`);mitte.append(g);unten('Zeig mir die Lösung',()=>{const S=station().schreibaufgabe.muster;mitte.replaceChildren(hoerbar(blattpapier(H.teile(S).flatMap(s=>s.split(/(?<=,)\s+/)).flatMap(umbruch)),o.ton));spricht(o.danach);wieder=()=>sag([o.danach,'sp'],[o.ton]);knopf(()=>{},'Weiter')();pfeile();wieder();wieder=()=>sag([o.danach,'sp'])});wieder()},
 reiter(f,o){seite(f,o.sagt);const P=o.reiter,g=el('div','buch'),s=el('div','seite'),r=el('div','reiter'),da=new Set();const los=knopf(()=>zeig([...r.children].find((_,i)=>!da.has(i))));vorab(...P.map(p=>pfad(p[3])));const auf=(i,ton)=>{da.add(i);s.innerHTML=`<b lang="${SP}">${P[i][1]}</b><div>${P[i][2]}</div>`;s.onclick=()=>sag([P[i][3]]);s.classList.remove('blatt2');void s.offsetWidth;s.classList.add('blatt2');[...r.children].forEach((b,j)=>{b.classList.toggle('jetzt',i===j);b.classList.remove('licht')});if(ton)sag([P[i][3]]);if(da.size===P.length)los()};P.forEach((p,i)=>{const b=el('button','',p[0]);b.lang=SP;b.onclick=()=>auf(i,1);r.append(b)});g.append(s,r);mitte.append(g);auf(0);wieder=()=>sag([o.sagt,'sp']);sag([o.sagt,'sp'],[P[0][3]])},
 wahl(f,o){seite(f,o.sagt);const g=el('div','frage'),q=el('button','oben',es(o.oben)),r=el('div','opt quer');let ri,ok1=false;const los=knopf(()=>zeig(ri));q.onclick=()=>ok1&&sag([o.ton]);o.opt.forEach(([t,ok])=>{const b=el('button','wahl',t);b.lang=SP;if(ok)ri=b;b.onclick=()=>{if(!ok)return falsch(b);ok1=true;b.classList.remove('licht');b.classList.add('ja');q.querySelector('em').textContent=t;sag([o.ton]);los()};r.append(b)});g.append(q,r);mitte.append(g);wieder()},
 /* Liest vor; Antippen zeigt nur die Übersetzung und stört nicht. Danach spricht der angetippte Satz noch einmal. */
 lesen(f,o){seite(f,o.sagt);const T=station().lesetext,Z=H.teile,A=Z(T.z),U=Z(T.na.de),g=el('div','roman lang'),B=[];let liest=false;vorab(...o.ton.map(k=>pfad(k)));const vor=async mit=>{still();const t=lauf;liest=true;if(mit)await eins(o.sagt,'sp');for(let i=0;i<B.length&&t===lauf;i++){B.forEach((b,j)=>b.classList.toggle('liest',i===j));await eins(o.ton[i]);if(t===lauf)await warte(350)}B.forEach(b=>b.classList.remove('liest'));if(t===lauf)liest=false};A.forEach((z,i)=>{const b=el('button','',`${es(z)}<small></small>`);b.firstChild.style.color='inherit';b.onclick=()=>{b.lastChild.textContent=U[i]||'';if(!liest)sag([o.ton[i]])};B.push(b);g.append(b)});mitte.append(g);knopf(()=>{})();wieder=()=>vor(false);vor(true)},
 lesefrage(f,o){seite(f,o.sagt);const T=station().lesetext,g=el('div','frage'),q=el('div','oben satzkarte',es(T.z)),r=el('div','opt');let ri;const los=knopf(()=>zeig(ri));T.optionen.forEach(x=>{const b=el('button','wahl',x.na.de||x.na);if(x.richtig)ri=b;b.onclick=()=>{if(!x.richtig)return falsch(b);b.classList.remove('licht');b.classList.add('ja');los()};r.append(b)});g.append(q,r);mitte.append(g);wieder()},
 /* Nachsprechen (Leo, 02.01.2027, nach prototyp-nachsprechen.html; Sätze in kurs-nachsprechen.js): Satz antippen, er steht allein da. Tempo und „ganz/in Stücken“ wählen, hören, „Jetzt du“. Die Wahl bleibt gemerkt, in allen Kursen. */
 nachsprechen(f,o){seite(f,o.sagt);const S=o.saetze,g=el('div','ns'),W={tempo:'r',art:'ganz'},SL='spikiu_kurs_nach';let offen=-1,Q=[];mitte.append(g);try{const d=JSON.parse(localStorage.getItem(SL)||'{}');if(d.tempo==='l')W.tempo='l';if(d.art==='teile')W.art='teile'}catch(e){}
  const lin=d=>`<svg viewBox="0 0 30 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${d}"/></svg>`,SCHALTER=[['tempo',[['r','Normal'],['l','Langsam']]],['art',[['ganz',lin('M3 10h24')+'Ganzer Satz'],['teile',lin('M3 10h4M13 10h4M23 10h4')+'In Stücken']]]];
  const los=(t,c='')=>{const b=foot.querySelector('.gross');b.textContent=t;b.className='gross '+c},marke=(I,c)=>Q.forEach((b,i)=>{b.classList.toggle('hier',c==='hier'&&I.includes(i));b.classList.toggle('du',c==='du'&&I.includes(i))});
  const sagt=k=>{spricht(k);wieder=D.spikiu[k]?()=>sag([k,'sp']):hoer},ruhe=k=>{marke([]);los(k==='nach3'?'Noch einmal':'Nachsprechen');sagt(k||'nach2')},alle=()=>S[offen].T.map((_,i)=>i);
  /* Nur anhören, so wie es gerade eingestellt ist */
  async function hoer(){still();const t=lauf,s=S[offen];los('Nachsprechen');sagt('Hör zu.');if(W.art==='ganz'){marke(alle(),'hier');await eins(s.ganz(W.tempo));if(t!==lauf)return}else for(const i of alle()){marke([i],'hier');await eins(s.teil(i,W.tempo));if(t!==lauf)return;await warte(450);if(t!==lauf)return}ruhe()}
  /* Hören, dann Zeit zum Sprechen. In Stücken kommt am Ende der ganze Satz. */
  async function nach(){still();const t=lauf,s=S[offen],dran=async(I,k)=>{los('Hör zu');sagt('Hör zu.');marke(I,'hier');await eins(k);if(t!==lauf)return false;marke(I,'du');los('Jetzt du','du');sagt('Jetzt du! Sprich nach.');const d=audio.duration;await warte(1000+1400*(d>0&&d<15?d:1.5));return t===lauf};if(W.art==='teile')for(const i of alle())if(!await dran([i],s.teil(i,W.tempo)))return;if(await dran(alle(),s.ganz(W.tempo)))ruhe('nach3')}
  const liste=()=>{still();offen=-1;zeichne();sagt('nach1')},auf=i=>{offen=i;zeichne();hoer()};
  function zeichne(){g.replaceChildren();S.forEach((s,i)=>{if(offen>=0&&i!==offen)return;const a=i===offen,d=el('div','satz'+(a?' auf'+(W.art==='teile'?' inst':''):'')),b=el('button','',s.T.map(x=>`<span class="st" lang="${SP}">${x}</span>`).join(a?'':' '));b.setAttribute('aria-label',s.z);b.lang=SP;b.onclick=()=>auf(i);d.append(b);
    if(a){d.append(el('small','',s.de));Q=[...b.children];vorab(...['r','l'].flatMap(k=>[s.ganz(k),...s.T.map((_,j)=>s.teil(j,k))]));const w=el('div','wahl2');SCHALTER.forEach(([k,O])=>{const r=el('div','sch');O.forEach(([v,n])=>{const q=el('button',W[k]===v?'an':'',n);q.setAttribute('aria-pressed',W[k]===v);q.onclick=()=>{W[k]=v;try{localStorage.setItem(SL,JSON.stringify(W))}catch(e){}auf(i)};r.append(q)});w.append(r)});d.append(w)}g.append(d)});
   if(offen<0){unten('Weiter',weiter);hoeren=null}else{unten('Nachsprechen',nach,'Alle Sätze',liste);hoeren={satz:()=>{ruhe();const s=S[offen];return{z:es(s.z),de:s.de,stuecke:H.stuecke(D,L,thema,s.z).map(e=>[es(e.z),e.de]),ton:()=>sag([s.ganz(W.tempo)]),naechster:offen<S.length-1?()=>{offen++;zeichne();ruhe()}:null}}}}
   if(seiteOffen)pfeile()}
  zeichne();wieder()},
 gespraech(f,o){const Z=H.zeilen(station()).map(z=>z.z);let i=0,ri;seite(f,o.sagt[0]);vorab(...o.ton.map(k=>pfad(k)),...o.sagt.map(k=>pfad(k,1)));const w=el('div','buehne');mitte.append(w);const los=knopf(()=>zeig(ri));const zug=()=>{const n=i/2,k=o.ton[i];spricht(o.sagt[n]);const T=o.tisch[n]&&`<g transform="translate(146 290) scale(.66)">${B1[o.tisch[n]].replace(/<svg[^>]*>|<\/svg>/g,'')}</g>`;w.innerHTML=`<svg class="s" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Dein Gegenüber">${ORT[o.ort](fig(o.er,200,152,.98,'froh'))}${T||''}</svg>`;const b=el('button','blase',Z[i]);b.lang=SP;b.onclick=()=>sag([k,o.er]);w.append(b);wieder=()=>sag([k,o.er],[o.sagt[n],'sp']);
   if(i<Z.length-1){const a=el('div','antw'),A=[[Z[i+1],1],[o.falsch[n],0]];if(n%2)A.reverse();A.forEach(([t,ok])=>{const x=el('button','wahl',t);x.lang=SP;if(ok)ri=x;x.onclick=()=>{if(!ok)return falsch(x);a.querySelectorAll('button').forEach(y=>y.disabled=true);x.classList.remove('licht');x.classList.add('ja');sag([o.ton[i+1]]).then(()=>setTimeout(()=>{if(x.isConnected){i+=2;zug()}},300))};a.append(x)});w.append(a)}else los();
   if(i)sag([k,o.er],[o.sagt[n],'sp']);else sag([o.sagt[0],'sp'],[k,o.er])};zug()}
};
/* Handschrift: nicht mehr als 19 Zeichen je Zeile */
const umbruch=t=>t.split(' ').reduce((Z,w)=>{const l=Z[Z.length-1];l!=null&&(l+' '+w).length<20?Z[Z.length-1]=l+' '+w:Z.push(w);return Z},[]);
/* Blatt oder Kreis-Zeichen antippen = nur der Satz, ohne Anweisung, beliebig oft (Leo, 01.01.2027) */
const hoerbar=(b,ton)=>{const k=el('button','nochmal',NOCHMAL);k.setAttribute('aria-label','Satz noch einmal hören');b.onclick=()=>sag([ton]);b.append(k);return b};
const blattpapier=Z=>el('div','blatt'+(Z.length>4?' voll':''),Z.map((t,i)=>`<p class="hand${Z.some(x=>x.length>13)?' lang':''}" lang="${SP}" style="animation-delay:${i*1.2}s;animation-duration:1.2s">${t}</p>`).join('')+STIFT);
/* ── Lesezeichen ── */
const SPEICHER='spikiu_kurs'+(SP==='es'?'':'_'+SP);let fertig=new Set(),vor=new Set();
try{const d=JSON.parse(localStorage.getItem(SPEICHER)||'{}');fertig=new Set(d.fertig||[]);vor=new Set(d.vor||[]);
 /* v2 (02.01.2027): vor das Gespräch kam „Nachsprechen“, tags zuvor die Zahlen. Wer eine Lektion schon fertig hatte, behält sie: lückenlos bis zu einer früheren Länge, und (außer bei nur einer fehlenden Seite) eine spätere Lektion ist schon begonnen. */
 if((d.v||1)<2)D.stunden.forEach(([t],l)=>{const S=D.seiten[t]||[],I=n=>`${D.stufe}.${t}.${n}`;if(!S.length)return;let n=0;while(fertig.has(I(n)))n++;const z=S.filter(p=>p[2].zahlen).length,z1=S.slice(0,S.findIndex(p=>p[1]==='reiter')).filter(p=>p[2].zahlen).length,spaeter=D.stunden.slice(l+1).some(([u])=>[...fertig].some(x=>x.startsWith(`${D.stufe}.${u}.`)));if(n===S.length-1&&S[n-1][1]==='nachsprechen'||spaeter&&[S.length-1-(z-z1),S.length-1-z].includes(n))S.forEach((_,i)=>fertig.add(I(i)))})}catch(e){}
const merke=()=>{try{localStorage.setItem(SPEICHER,JSON.stringify({v:2,fertig:[...fertig],vor:[...vor]}))}catch(e){}};
const id=(l,s)=>`${D.stufe}.${STUNDEN[l].id}.${s}`,hat=(l,s)=>fertig.has(id(l,s));
const ganz=l=>STUNDEN[l].s.length>0&&STUNDEN[l].s.every((_,i)=>hat(l,i));
const marke=()=>{for(let l=0;l<STUNDEN.length;l++){if(!STUNDEN[l].s.length)return{l,s:0};const s=STUNDEN[l].s.findIndex((_,i)=>!hat(l,i));if(s>=0)return{l,s}}return{l:STUNDEN.length-1,s:0}};
const letzte=()=>{let l=marke().l;while(l>0&&!STUNDEN[l].s.length)l--;return l};
let jetzt={},seiteOffen=false,richtung='';
const spiele=()=>{thema=STUNDEN[jetzt.l].id;const[f,a,o]=STUNDEN[jetzt.l].s[jetzt.s];ART[a](f,o);seiteOffen=true;pfeile()};
/* Blättern (Leo, 26.12.): Pfeile links und rechts, oder wischen. Vor = „Das kann ich schon“: Die Seite gilt als erledigt, damit das Lesezeichen mitgeht. Zurück ändert nichts. */
const PF=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const davor=()=>{const S=STUNDEN[jetzt.l].s;for(let i=jetzt.s-1;i>=0;i--)if(jetzt.art!=='bereich'||S[i][0]===jetzt.fach)return i;return -1};
const blaettern=d=>{if(!seiteOffen)return;if(d>0){richtung='v';weiter()}else{const i=davor();if(i<0)return;richtung='z';jetzt.s=i;spiele()}};
function pfeile(){const u=foot.querySelector('.klein');if(!u)return;const r=el('div','fussreihe'),z=el('button','pfeil',PF('M15 4.500L7.500 12l7.500 7.500')),v=el('button','pfeil',PF('M9 4.500l7.500 7.500L9 19.500'));z.setAttribute('aria-label','Zurückblättern');v.setAttribute('aria-label','Vorblättern');z.disabled=davor()<0;z.onclick=()=>blaettern(-1);v.onclick=()=>blaettern(1);u.replaceWith(r);r.append(z,u,v);if(richtung){mitte.dataset.weg=richtung;richtung=''}}
(()=>{let x=0,y=0,an=false;mitte.addEventListener('touchstart',e=>{const t=e.touches[0];an=e.touches.length===1&&t.clientX>24&&t.clientX<innerWidth-24;x=t.clientX;y=t.clientY},{passive:true});mitte.addEventListener('touchend',e=>{if(!an)return;an=false;const t=e.changedTouches[0],a=t.clientX-x,b=t.clientY-y;if(Math.abs(a)>70&&Math.abs(a)>2.2*Math.abs(b))blaettern(a<0?1:-1)},{passive:true})})();
const stunde=(l,s=0)=>{jetzt={art:'kurs',l,s};spiele()};
function weiter(){const j=jetzt;fertig.add(id(j.l,j.s));if(j.art==='bereich'){if(j.vorher)vor.add(id(j.l,j.s));merke();const n=STUNDEN[j.l].s.findIndex((x,i)=>i>j.s&&x[0]===j.fach);if(n>=0){j.s=n;return spiele()}return uebersicht()}vor.delete(id(j.l,j.s));merke();naechste(j.s+1)}
function naechste(s){const S=STUNDEN[jetzt.l].s;if(s>=S.length)return geschafft();if(!vor.has(id(jetzt.l,s))){jetzt.s=s;return spiele()}
 let e=s;while(e<S.length&&S[e][0]===S[s][0]&&vor.has(id(jetzt.l,e)))e++;const f=S[s][0];seite(f,'kenn');mitte.append(el('div','schon',`<div>${FACH[f][2]}<i>✓</i></div>${FACH[f][0]}`));for(let i=s;i<e;i++)vor.delete(id(jetzt.l,i));merke();unten('Weiter',()=>naechste(e),'Noch einmal üben',()=>{jetzt.s=s;spiele()});wieder()}
function geschafft(){seite(null,'ende');const l=jetzt.l,S=STUNDEN[l],g=el('div','fertigb');mitte.append(g);if(FREI&&ganz(l))g.append(FREI.tueren());g.prepend(el('div','schon',`<div style="background:#fff">${S.b&&B1[S.b]}<i>✓</i></div>${S.n}`));mitte.querySelector('.schon svg').style.cssText='width:120px;height:110px';unten('Weiter',()=>FREI&&ganz(l)&&FREI.neuImBuch(l)||uebersicht(),'Alle Lektionen',inhalt);wieder()}
/* ── Titel, Übersicht, Verzeichnis ── */
const BAND='<svg class="band" viewBox="0 0 26 74" aria-hidden="true"><path d="M1 0h24v72l-12 -13L1 72z" fill="#d8402f"/></svg>',HAKEN='<span class="haken" aria-label="fertig">✓</span>';
function titel(){FREI&&FREI.raus();still();kopf.hidden=true;mitte.replaceChildren(el('div','titel',`${SPIKIU.replace('<svg','<svg width="250" height="250"')}<h1>Hallo, ich bin Spikiu.</h1><p>${D.gruss||'Ich bringe dir Spanisch bei.'}</p>`));foot.replaceChildren();const b=el('button','gross','Anfangen');b.style.marginBottom='20px';b.onclick=()=>stunde(0);foot.append(b)}
const spaeter=()=>{still();spricht('Diese Lektion ist noch in Arbeit.');wieder=()=>{}};
function uebersicht(){seite(null,'u1');const m=marke(),S=STUNDEN[m.l],da=S.s.length>0,u=el('div','ueber'),w=el('button','weiter',`${B1[S.b]}<div><b>${S.n}</b><span>${da?`Lektion ${m.l+1} · ${FACH[S.s[m.s][0]][0]}`:`Lektion ${m.l+1} · in Arbeit`}</span></div>${BAND}`),geh=()=>da?stunde(m.l,m.s):spaeter();w.onclick=geh;u.append(w);
 const k=el('div','kacheln');FOLGE.forEach(x=>{const b=el('button','kachel',`${FACH[x][2]}<span>${FACH[x][0]}</span>`);b.style.setProperty('--f',FACH[x][1]);b.onclick=()=>bereich(x);k.append(b)});u.append(k);if(FREI)u.append(FREI.tueren());mitte.append(u);
 if(da)unten('Weiter',geh,'Alle Lektionen',inhalt);else unten(`${STUNDEN[letzte()].n} wiederholen`,()=>stunde(letzte()),'Alle Lektionen',inhalt);wieder()}
/* Kachel: die Seiten dieses Bereichs aus der aktuellen Stunde. Hier hängen später Karten, Roman, Spiele … */
function bereich(x){const l=letzte(),s=STUNDEN[l].s.findIndex(p=>p[0]===x);if(s<0)return;jetzt={art:'bereich',l,s,fach:x,vorher:!ganz(l)};spiele()}
function inhalt(){seite(null,'toc');const m=marke().l,g=el('div','inhalt'),t=el('div','monate'),z=el('div','zeilen');t.style.gridTemplateColumns='1fr 1fr';const auf=n=>{[...t.children].forEach((b,i)=>b.classList.toggle('jetzt',i===n));z.replaceChildren();STUNDEN.slice(n*5,n*5+5).forEach((S,i)=>{const l=n*5+i,b=el('button','zeile'+(l===m?' hier':'')+(S.s.length?'':' zu'),`${B1[S.b]}<div><b>${S.n}</b><small>Lektion ${l+1}${S.s.length?'':' · in Arbeit'}</small></div>${l===m?BAND:ganz(l)?HAKEN:''}`);b.onclick=()=>S.s.length?stunde(l,ganz(l)?0:Math.max(0,S.s.findIndex((_,k)=>!hat(l,k)))):spaeter();z.append(b)})};['Lektion 1–5','Lektion 6–10'].forEach((n,i)=>{const b=el('button','',n);b.onclick=()=>auf(i);t.append(b)});g.append(t,z);mitte.append(g);auf(Math.floor(m/5));unten('Zurück',uebersicht,'Alles von vorn',()=>{const k=foot.lastChild;if(!k.dataset.sicher){k.dataset.sicher=1;k.textContent='Wirklich? Dein Fortschritt wird gelöscht.';return}fertig.clear();vor.clear();merke();FREI&&FREI.vergiss();titel()});wieder()}
/* Frei üben und Mein Regal: kurs-frei.js. Nur, wenn die Seite es lädt (was die Sprache mitbringt: kurs-<sp>-frei.js). */
const FREI=window.KursFrei?window.KursFrei({fertig:()=>STUNDEN.map((_,l)=>l).filter(ganz),dran:()=>marke().l,zurueck:uebersicht,kommt(){still();seiteOffen=false;kopf.hidden=false;plan.hidden=true;mitte.dataset.weg=''}}):null;
const ziel=location.hash;if(ziel)history.replaceState(null,'',location.pathname);
FREI&&ziel==='#regal'?FREI.regal():FREI&&ziel==='#frei'?FREI.frei('s'):fertig.size?uebersicht():titel();
})();
