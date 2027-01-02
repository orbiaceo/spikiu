/* Prüft: Hat jedes spanische Wort jeder Kursstunde eine einfache Antwort? Kennt Spikiu jede Karte?  node scripts/kurs-hilfe-pruefen.js */
const NEU=process.argv.find(a=>/^--sprache=(en|el)$/.test(a)),SP=NEU?NEU.slice(-2):'es',DATEIEN=SP==='es'?['lernpfad-daten.js','kurs-daten.js','kurs-stunden.js','kurs-hilfe.js','kurs-zahlen.js','kurs-nachsprechen.js']:[`lernpfad-daten-${SP}.js`,`kurs-${SP}-daten.js`,`kurs-${SP}-stunden.js`,'kurs-hilfe.js','kurs-zahlen.js','kurs-nachsprechen.js'];
const fs=require('fs'),vm=require('vm'),p=require('path').join(__dirname,'..');const w={};w.window=w;vm.createContext(w);
for(const f of DATEIEN)if(fs.existsSync(p+'/'+f))vm.runInContext(fs.readFileSync(p+'/'+f,'utf8'),w);
const D=w.KursDaten,L=SP==='es'?w.SpikiuLernpfad:w['SpikiuLernpfad'+SP.toUpperCase()],H=w.KursHilfe;let fehler=0;
for(const th of Object.keys(D.seiten)){const S=L.station(D.stufe,th),W=new Set();
 const texte=[...S.wortschatz.map(x=>x.z),...H.zeilen(S).map(z=>z.z),...D.seiten[th].flatMap(s=>s[2].falsch||[]),S.lesetext.z,S.schreibaufgabe.muster,...D.seiten[th].flatMap((s,i)=>H.karte(D,L,th,i))];
 texte.forEach(t=>(t.match(/[\p{L}]+/gu)||[]).forEach(x=>W.add(x.toLowerCase())));
 for(const x of W){const r=H.suche(D,L,th,-1,x)[0];if(!r){fehler++;console.log(th,'KEINE ANTWORT:',x)}}
 D.seiten[th].forEach((s,i)=>H.karte(D,L,th,i).forEach(z=>{const r=H.suche(D,L,th,i,z)[0];if(!r){fehler++;console.log(th,'Seite',i,'KEINE ANTWORT:',z)}}));
 console.log(th,W.size,'Wörter geprüft')}
console.log(fehler?fehler+' Lücken':'alles beantwortet');process.exitCode=fehler?1:0;
if(process.argv[2]&&!NEU)for(const q of process.argv.slice(3))console.log(q,'→',H.suche(D,L,'cafe',+process.argv[2],q).map(e=>`${e.titel} [${e.p}] ${e===undefined?'':e.a.replace(/<[^>]+>/g,'')}`));
