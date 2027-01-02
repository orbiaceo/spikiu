/* SPIKIU · NACHSPRECHEN (Leo, 02.01.2027, 11:02: „Bauen wir das so ein, wie du in dem Prototyp gemacht hast.“) — eine Datei für alle Sprachen.
   Setzt in jede Lektion direkt vor das Gespräch am Ende eine Seite mit drei Sätzen: genau die, die man dort gleich selbst sagt.
   Satz antippen → er steht allein da. Zwei Schalter: Normal/Langsam · Ganzer Satz/In Stücken. „Nachsprechen“ = hören, dann „Jetzt du“. Die Art der Seite steht in kurs.js (ART.nachsprechen).
   | trennt die Stücke (Sinneinheiten, nie mitten in einer Wendung). Die Übersetzung kommt aus dem Gespräch; steht der Satz nicht dort, folgt sie hinter „=“.
   Ton: /audio/kurs[-sp]/nach/<Lektion>-<Satz>[-<Stück>]-<r|l>.mp3 · r = Normal (Supertonic-Tempo 0,8), l = Langsam (0,62), beides direkt aufgenommen, nie gedehnt. Stimme (Leo, 02.01.2027, 18:30): Spanisch und Englisch M1, Griechisch M5. Neu aufnehmen: node scripts/nach-auftrag.js, dann Branch tts/nach-… pushen.
   Laden nach kurs-zahlen.js, vor kurs.js. */
(function(){
'use strict';
const w=window,D=w.KursDaten,SP=D.sprache||'es',L=SP==='es'?w.SpikiuLernpfad:w['SpikiuLernpfad'+SP.toUpperCase()],H=w.KursHilfe;
const S={es:{
 cafe:['Un café,|por favor.','Con leche,|gracias.','No, gracias.|La cuenta,|por favor.'],
 restaurant:['Para dos,|por favor.','Gracias.|¿Qué recomienda?','Entonces|pescado|y una ensalada.'],
 einkaufen:['Un kilo|de manzanas,|por favor.','Medio kilo|de queso.|¿Cuánto vale?','Aquí tiene|diez.|Gracias.'],
 wegbeschreibung:['Perdone,|¿dónde está|la plaza?','¿Está|lejos?','Todo recto|y a la derecha.=Geradeaus und dann rechts.'],
 taxi:['¿Está|libre?','Al aeropuerto,|por favor.','Sí,|una maleta.'],
 familie:['Sí,|tengo|una hermana.','Se llama|Clara.','Tiene|doce años.'],
 hotel:['Sí,|a nombre|de Weber.','Sí.|¿El desayuno|está incluido?','Gracias.|¿Qué planta?'],
 bahnhof:['Un billete|para Madrid,|por favor.','Ida y vuelta.|¿A qué hora|sale?','El tren|sale|a las nueve.=Der Zug fährt um neun ab.'],
 arzt:['Me duele|la cabeza.','Desde ayer.|Y tengo|fiebre.','Gracias,|doctora.'],
 wetter:['Sí,|hace sol|y calor.','Mañana|llueve,|creo.','Buena idea.|Hasta mañana.']},
en:{
 cafe:['A coffee,|please.','For here,|please.','No, thanks.|How much|is it?']},
el:{
 cafe:['Έναν φραπέ,|παρακαλώ.','Μέτριο,|με γάλα.','Για εδώ.|Πόσο κάνει;'],
 restaurant:['Καλησπέρα!|Ένα τραπέζι|για δύο,|παρακαλώ.','Ευχαριστώ.|Έχετε|μουσακά;','Έναν μουσακά|και ένα κρασί,|παρακαλώ.'],
 einkaufen:['Γεια σας!|Ένα κιλό|μήλα,|παρακαλώ.','Μισό κιλό|ντομάτες.|Πόσο κάνει;','Ναι, ευχαριστώ.|Ορίστε,|δέκα ευρώ.'],
 wegbeschreibung:['Γεια σας!|Συγγνώμη,|πού είναι|η πλατεία;','Είναι|μακριά;','Ευθεία,|και στο φανάρι|δεξιά.=Geradeaus, und an der Ampel rechts.'],
 taxi:['Καλησπέρα!|Είναι|ελεύθερο;','Στο αεροδρόμιο,|παρακαλώ.','Ναι,|μία βαλίτσα.'],
 familie:['Ναι,|έχω|μία αδερφή.','Τη λένε|Κλάρα.','Είναι|δέκα χρονών.'],
 hotel:['Ναι,|στο όνομα|Βέμπερ.','Ναι.|Με πρωινό,|παρακαλώ.','Ευχαριστώ.|Πού είναι|το δωμάτιο;'],
 bahnhof:['Ένα εισιτήριο|για Θεσσαλονίκη,|παρακαλώ.','Με επιστροφή.|Τι ώρα|φεύγει|το τρένο;','Το τρένο|φεύγει|στις δέκα.=Der Zug fährt um zehn ab.'],
 arzt:['Με πονάει|το κεφάλι.','Από χθες.|Έχω|πυρετό.','Εντάξει.|Ευχαριστώ!'],
 wetter:['Ναι!|Έχει ήλιο|και κάνει ζέστη.','Αύριο|θα βρέξει,|νομίζω.','Καλή ιδέα.|Τα λέμε|αύριο!']}}[SP];
const ton=(t,n,p,x)=>`/audio/kurs${SP==='es'?'':'-'+SP}/nach/${t}-${n+1}${p==null?'':'-'+(p+1)}-${x}.mp3`;
/* Wendungen aus „Frei üben“ (Leo, 02.01.2027, 11:46: zu schnell, dasselbe Werkzeug auch hier). Reihenfolge wie in kurs-frei.js / kurs-<sp>-frei.js */
const WEND={es:['Es|pan comido','Estoy|en las nubes','Lo consulto|con la almohada'],en:['It’s|a piece|of cake','I’m|all ears','It costs|an arm|and a leg'],el:['Πνίγομαι|σε μια κουταλιά|νερό','Έφαγα|τον κόσμο|να σε βρω','Τα έκανα|θάλασσα']}[SP]||[];
/* Das Werkzeug: ein Satz mit zwei Schaltern. Benutzt von kurs.js (ART.nachsprechen) und kurs-frei.js (Wendungen).
   c = {in: Kasten, s: Satz, oben: Bild darüber, eins, still, lauf, dauer, sagt(Schlüssel oder Text, hören), knopf(): der große Knopf} */
const SL='spikiu_kurs_nach',W={tempo:'r',art:'ganz'};try{const d=JSON.parse(localStorage.getItem(SL)||'{}');if(d.tempo==='l')W.tempo='l';if(d.art==='teile')W.art='teile'}catch(e){}
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(t==='button')e.type='button';return e},warte=ms=>new Promise(r=>setTimeout(r,ms));
const lin=d=>`<svg viewBox="0 0 30 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${d}"/></svg>`,SCHALTER=[['tempo',[['r','Normal'],['l','Langsam']]],['art',[['ganz',lin('M3 10h24')+'Ganzer Satz'],['teile',lin('M3 10h4M13 10h4M23 10h4')+'In Stücken']]]];
/* Zeichen fürs Nachsprechen, überall dasselbe: Kopfhörer mit Mikrofon (Leo, 02.01.2027, 12:29: „A!“) */
const LABOR='<svg class="labor" viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"><path d="M5.500 18v-3a10.500 10.500 0 0 1 21 0v3"/><rect x="3.500" y="16.500" width="6" height="9" rx="2.800" fill="currentColor"/><rect x="22.500" y="16.500" width="6" height="9" rx="2.800" fill="currentColor"/><path d="M25.500 25.500c0 2.800-2.500 3.700-6 3.700"/><circle cx="17" cy="29" r="1.600" fill="currentColor"/></svg>';
function ueben(c){const s=c.s,alle=s.T.map((_,i)=>i);let Q=[];
 const los=(t,k='')=>{const b=c.knopf();b.innerHTML=(t==='Nachsprechen'?LABOR:'')+t;b.className='gross '+k},marke=(I,k)=>Q.forEach((b,i)=>{b.classList.toggle('hier',k==='hier'&&I.includes(i));b.classList.toggle('du',k==='du'&&I.includes(i))}),ruhe=k=>{marke([]);los(k==='nach3'?'Noch einmal':'Nachsprechen');c.sagt(k||'nach2',hoer)};
 /* Nur anhören, so wie es gerade eingestellt ist */
 async function hoer(){c.still();const t=c.lauf();los('Nachsprechen');c.sagt('Hör zu.',hoer);if(W.art==='ganz'){marke(alle,'hier');await c.eins(s.ganz(W.tempo));if(t!==c.lauf())return}else for(const i of alle){marke([i],'hier');await c.eins(s.teil(i,W.tempo));if(t!==c.lauf())return;await warte(450);if(t!==c.lauf())return}ruhe()}
 /* Hören, dann Zeit zum Sprechen. In Stücken kommt am Ende der ganze Satz. */
 async function nach(){c.still();const t=c.lauf(),dran=async(I,k)=>{los('Hör zu');c.sagt('Hör zu.',hoer);marke(I,'hier');await c.eins(k);if(t!==c.lauf())return false;marke(I,'du');los('Jetzt du','du');c.sagt('Jetzt du! Sprich nach.',hoer);const d=c.dauer();await warte(1000+1400*(d>0&&d<15?d:1.5));return t===c.lauf()};if(W.art==='teile')for(const i of alle)if(!await dran([i],s.teil(i,W.tempo)))return;if(await dran(alle,s.ganz(W.tempo)))ruhe('nach3')}
 const zeichne=()=>{const d=el('div','satz auf'+(W.art==='teile'?' inst':'')),b=el('button','',s.T.map(x=>`<span class="st" lang="${SP}">${x}</span>`).join('')),w=el('div','wahl2');b.setAttribute('aria-label',s.z);b.lang=SP;b.onclick=hoer;Q=[...b.children];if(c.oben)d.append(el('div','nbild',c.oben));d.append(b,el('small','',s.de));
  SCHALTER.forEach(([k,O])=>{const r=el('div','sch');O.forEach(([v,n])=>{const q=el('button',W[k]===v?'an':'',n);q.setAttribute('aria-pressed',W[k]===v);q.onclick=()=>{W[k]=v;try{localStorage.setItem(SL,JSON.stringify(W))}catch(e){}zeichne();hoer()};r.append(q)});w.append(r)});d.append(w);c.in.replaceChildren(d)};
 zeichne();return{hoer,nach,ruhe}}
const satz=(t,n,x,de)=>{const T=x.split('|');return{z:T.join(' '),T,de,ganz:k=>ton(t,n,null,k),teil:(p,k)=>ton(t,n,p,k)}};
w.KursNach={ueben,LABOR,LISTE:{},wahl:W,wendung:(n,de)=>WEND[n]&&satz('wend',n,WEND[n],de)};
if(!S)return;
Object.assign(D.spikiu,{nach1:'Tipp auf einen Satz. Dann kannst du ihn üben.',nach2:'Wähle, wie du üben möchtest. Dann sprich nach.',nach3:'Schön! Noch einmal, oder anders?'});
const FRAGEN=[['Muss mich jemand hören?','Nein. Hier hört niemand zu, auch ich nicht. Sprich laut, so oft du willst.'],['Was heißt „In Stücken“?','Du hörst ein kleines Stück, sprichst es nach, dann kommt das nächste. Am Ende kommt der ganze Satz.'],['Warum gerade diese Sätze?','Du brauchst sie gleich im Gespräch.']];
const LISTE=w.KursNach.LISTE;
Object.entries(S).forEach(([t,Z])=>{const P=D.seiten[t];if(!P)return;const i=P.findIndex(p=>p[1]==='gespraech');if(i<0)return;const G=H.zeilen(L.station(D.stufe,t));
 const saetze=LISTE[t]=Z.map((x,n)=>{const[a,de]=x.split('='),o=satz(t,n,a),g=G.find(y=>y.z===o.z);o.de=de||g&&g.na.de||'';return o});
 P.splice(i,0,['p','nachsprechen',{sagt:'nach1',saetze}]);if(D.fragen[t])D.fragen[t].splice(i,0,FRAGEN)});
})();
