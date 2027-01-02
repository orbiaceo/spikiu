/* Schreibt die Liste der Aufnahmen für den Kurs.   node scripts/kurs-aufnahmen.js [--sprache=en|el] [thema …] > scripts/tts-proben/serie.json
   Eintrag: [id, Sprache, Stimme, Text] · id „<thema>-<ton>“ → /audio/kurs/<thema>/<ton>.mp3 · „spikiu-<id>“ → /audio/kurs/spikiu/<id>.mp3
   Ablauf: Liste auf einen Branch tts/… pushen, die Aktion „TTS-Hörproben“ legt nv-<id>.mp3 ab. --fehlt = nur, was noch nicht da ist. */
const NEU=process.argv.find(a=>/^--sprache=(en|el)$/.test(a)),SP=NEU?NEU.slice(-2):'es',DATEIEN=SP==='es'?['lernpfad-daten.js','kurs-daten.js','kurs-stunden.js','kurs-hilfe.js']:[`lernpfad-daten-${SP}.js`,`kurs-${SP}-daten.js`,`kurs-${SP}-stunden.js`,'kurs-hilfe.js'];
const fs=require('fs'),vm=require('vm'),P=require('path').join(__dirname,'..');const w={};w.window=w;vm.createContext(w);
for(const f of DATEIEN)if(fs.existsSync(P+'/'+f))vm.runInContext(fs.readFileSync(P+'/'+f,'utf8'),w);
const D=w.KursDaten,L=SP==='es'?w.SpikiuLernpfad:w['SpikiuLernpfad'+SP.toUpperCase()],A=process.argv.slice(2),nurFehlt=A.includes('--fehlt'),T=A.filter(x=>x[0]!=='-'),aus=[];
const gross=s=>s.replace(/^([¿¡]*)(.)/,(_,a,b)=>a+b.toUpperCase()),punkt=s=>/[.!?;]$/.test(s)?s:s+'.';
for(const t of T.length?T:Object.keys(D.stimmen)){const S=L.station(D.stufe,t),V=D.stimmen[t],s=(k,v,x)=>aus.push([t+'-'+k,SP,v,x]);
 S.wortschatz.forEach(x=>s(D.wort[t][x.z][1],V.wort,x.z));
 w.KursHilfe.zeilen(S).forEach((z,i)=>{const n=(i>>1)+1;if(i%2){s('du'+n,'M5',z.z);s('g'+n,V.gast,z.z)}else s('k'+n,V.er,z.z)});
 w.KursHilfe.teile(S.lesetext.z).forEach((x,i)=>s('t'+(i+1),V.lesen,x));
 s('satz','M5',D.aufnahme[t].satz);s('muster','M5',S.schreibaufgabe.muster);['f1','f2'].forEach(k=>s(k,V.wort,D.aufnahme[t][k]));
 D.seiten[t].find(p=>p[1]==='reiter')[2].reiter.forEach(r=>s(r[3],V.wort,r[1].split('<br>').map(x=>punkt(gross(x))).join(' ')));
 Object.keys(D.spikiu).filter(k=>k.startsWith(t+'-')).forEach(k=>aus.push(['spikiu-'+k,'de','F5',D.spikiu[k]]))}
const datei=id=>`${P}/audio/kurs${SP==='es'?'':'-'+SP}/${id.replace('-','/')}.mp3`;
/* Nur für die Sprechstimme, nie auf dem Bildschirm: so geschrieben spricht F5 das Wort richtig (Leo, 01.01.2027: „Taverne“ klang wie „Táberne“) */
const SPRICH=[[/Taverne/g,'Tawérne'],[/Athen/g,'Atehn'],[/\bRoman\b/g,'Román']];for(const x of aus)if(x[1]==='de')for(const[a,b]of SPRICH)x[3]=x[3].replace(a,b);
console.log('['+aus.filter(x=>!nurFehlt||!fs.existsSync(datei(x[0]))).map(x=>JSON.stringify(x)).join(',\n')+']');
