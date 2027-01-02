/* NACHSPRECHEN + WENDUNGEN NEU AUFNEHMEN (Leo, 02.01.2027, 18:30: Stimmen gewählt — Spanisch M1, Englisch M1, Griechisch M5, ruhig).
   Schreibt die Auftragsliste für die GitHub-Werkstatt (scripts/tts-proben/supertonic-liste.mjs): jede Datei direkt im Zieltempo,
   r = ruhig (Supertonic-Tempo 0,8), l = langsam (0,62). NIE danach mit nachsprechen-tempo.js dehnen.
   node scripts/nach-auftrag.js → scripts/tts-proben/nach-auftrag.json */
const fs=require('fs'),vm=require('vm'),P=require('path').join(__dirname,'..');
const STIMME={es:'M1',en:'M1',el:'M5'},TEMPO={r:.8,l:.62},liste=[];
for(const[x,sp]of[['','es'],['-en','en'],['-el','el']]){const w={};w.window=w;vm.createContext(w);
 for(const f of[`lernpfad-daten${x}.js`,`kurs${x}-daten.js`,`kurs${x}-stunden.js`,'kurs-hilfe.js','kurs-zahlen.js','kurs-nachsprechen.js'])vm.runInContext(fs.readFileSync(P+'/'+f,'utf8'),w);
 const S=[...Object.values(w.KursNach.LISTE).flat()];for(let i=0,s;s=w.KursNach.wendung(i,'');i++)S.push(s);
 for(const s of S)[[s.z,k=>s.ganz(k)],...s.T.map((t,j)=>[t,k=>s.teil(j,k)])].forEach(([t,f])=>{for(const k of['r','l'])liste.push({f:f(k).replace(/^\//,''),t,sp,v:STIMME[sp],tempo:TEMPO[k]})})}
fs.writeFileSync(P+'/scripts/tts-proben/nach-auftrag.json',JSON.stringify(liste,null,0));
const z={};liste.forEach(j=>z[j.sp]=(z[j.sp]||0)+1);console.log(liste.length,'Dateien',JSON.stringify(z));
