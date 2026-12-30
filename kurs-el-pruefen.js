/* SPIKIU · PRÜFER: NICHTS VERLANGEN, WAS NICHT VORHER AUF EINER KARTE WAR (Leo, 30.12.2026, 22:08)
   node kurs-el-pruefen.js            → Griechisch      node kurs-el-pruefen.js es|en → andere Sprachen, nur ansehen
   Schreiben, Sprechen, „aus dem Kopf“ und die Grammatik-Fragen dürfen nur Wörter verlangen, die auf einer früheren Karten-Seite standen (auch in früheren Lektionen).
   Nur Verstehen (Hören, Lesen mit Übersetzung) darf Neues enthalten. Liest nur, ändert nichts. */
if(typeof require!=='undefined'&&typeof window==='undefined'){
const fs=require('fs'),vm=require('vm'),path=require('path'),sp=process.argv[2]||'el',x=sp==='es'?'':'-'+sp;
const w={};w.window=w;vm.createContext(w);for(const f of [`lernpfad-daten${x}.js`,`kurs${x}-daten.js`,`kurs${x}-stunden.js`,'kurs-hilfe.js'])if(fs.existsSync(path.join(__dirname,f)))vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),w);
const D=w.KursDaten,L=w['SpikiuLernpfad'+(x?sp.toUpperCase():'')],norm=t=>t.replace(/<[^>]*>/g,' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u200b]/g,'').replace(/[^\p{L}\d' ]+/gu,' ').trim(),T=t=>norm(t).split(/\s+/).filter(Boolean);
const kennt=new Set(),stuecke=new Set();let n=0;
for(const[t]of D.stunden){const P=D.seiten[t];if(!P)continue;const S=L.station(D.stufe,t),Z=w.KursHilfe.zeilen(S);
 P.forEach((p,i)=>{const o=p[2];let soll=[];
  if(p[1]==='karten'){o.woerter.forEach(z=>{stuecke.add(norm(z));T(z).forEach(k=>kennt.add(k))});return}
  if(p[1]==='kopf'){o.woerter.filter(z=>!stuecke.has(norm(z))).forEach(z=>{n++;console.log(`${t} ${i} aus dem Kopf: „${z}“ stand auf keiner Karte`)});return}
  if(p[1]==='blatt')soll=[o.zeilen.join(' ')];
  if(p[1]==='selbst'&&!o.nurBuchstaben)soll=[S.schreibaufgabe.muster];
  if(p[1]==='wahl')soll=[o.oben.replace(/<em>.*?<\/em>/,' '),...o.opt.map(a=>a[0])];
  if(p[1]==='gespraech')soll=[...Z.filter((_,k)=>k%2===1&&k<o.ton.length).map(z=>z.z),...o.falsch.flat()];
  /* Griechisch: φραπέ gilt als bekannt, wenn ο φραπές auf einer Karte war (das ς fällt beim Bestellen weg, Grammatik-Reiter 1) */
  const neu=[...new Set(soll.flatMap(T))].filter(k=>!kennt.has(k)&&!(sp==='el'&&kennt.has(k+'σ'))&&!(sp==='el'&&kennt.has(k+'ς')));
  if(neu.length){n++;console.log(`${t} ${i} ${p[1]}: ${neu.join(' · ')}`)}})}
console.log(n?`${n} Seiten verlangen etwas, das vorher auf keiner Karte war`:'alles vorher auf Karten');
}
