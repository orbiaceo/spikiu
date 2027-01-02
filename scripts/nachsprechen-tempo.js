/* VERALTET seit 02.01.2027 abends: Nachsprechen und Wendungen werden direkt im Zieltempo aufgenommen (scripts/nach-auftrag.js). Nicht mehr auf diese Dateien anwenden.
   NACHSPRECHEN: TEMPO ANGLEICHEN (02.01.2027). Die Stimme spricht kurze Sätze trotz gleicher Einstellung oft schneller.
   Regel: „Normal“ höchstens 5,3 Silben je Sekunde, „Langsam“ mindestens 1,3-mal so lang wie „Normal“. Dehnt nur, was die Regel verletzt, die Tonhöhe bleibt.
   node scripts/nachsprechen-tempo.js        → nur messen      … --tun → dehnen. Nach neuen Aufnahmen einmal laufen lassen. */
const fs=require('fs'),vm=require('vm'),cp=require('child_process'),P=require('path').join(__dirname,'..'),TUN=process.argv.includes('--tun'),MAX=5.3,MAL=1.3,GRENZE=.6;
const ohne='silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse';
const RUBBER=cp.execSync('ffmpeg -hide_banner -filters 2>/dev/null').toString().includes('rubberband');
const dauer=f=>{const r=cp.spawnSync('ffmpeg',['-hide_banner','-i',f,'-af',ohne,'-f','s16le','-ac','1','-ar','16000','-'],{maxBuffer:1e8});return r.stdout.length/32000};
const silben=(t,sp)=>{let s=t.toLowerCase().normalize('NFD');if(sp==='el')return(s.replace(/[\u0300-\u0307\u0309-\u036f]/g,'').replace(/ου|αι|ει|οι|υι|αυ|ευ/g,'α').replace(/ι(?=[αεοω])/g,'').match(/[αεηιουω]/g)||[1]).length;s=s.replace(/[\u0300-\u036f]/g,'');if(sp==='en')s=s.replace(/e\b(?<=[a-z]{3})/g,'').replace(/es\b/g,'s');else s=s.replace(/q(u)/g,'q').replace(/gu(?=[ei])/g,'g');return(s.match(/[aeiouy]+/g)||[1]).length};
/* 02.01.2027 abends (Leo: „klingt … mit Reverberations … robotisch“): rubberband (Phasen-Vocoder) verschmiert Sprache zu Hall. Jetzt atempo (Zeitbereich, kein Hall), einmal kodiert mit 64k/24 kHz. NUR auf frische, ungedehnte Aufnahmen anwenden — zweimal dehnen addiert die Fehler. */
const dehne=(f,k)=>{const t='/tmp/_nt.mp3';cp.execFileSync('ffmpeg',['-loglevel','error','-y','-i',f,'-af','atempo='+Math.max(.5,k).toFixed(4),'-ac','1','-ar','24000','-c:a','libmp3lame','-b:a','64k',t]);fs.copyFileSync(t,f)};
let n=0,g=0,kurz=0;for(const[x,sp]of[['','es'],['-en','en'],['-el','el']]){const w={};w.window=w;vm.createContext(w);for(const f of[`lernpfad-daten${x}.js`,`kurs${x}-daten.js`,`kurs${x}-stunden.js`,'kurs-hilfe.js','kurs-zahlen.js','kurs-nachsprechen.js'])vm.runInContext(fs.readFileSync(P+'/'+f,'utf8'),w);
 const S=[...Object.values(w.KursNach.LISTE).flat()];for(let i=0,s;s=w.KursNach.wendung(i,'');i++)S.push(s);
 for(const s of S)[[s.z,k=>s.ganz(k)],...s.T.map((t,j)=>[t,k=>s.teil(j,k)])].forEach(([t,f])=>{const R=P+f('r'),L=P+f('l'),a=dauer(R),b=dauer(L),si=silben(t,sp),pausen=(t.match(/[.!?;](?=\s)/g)||[]).length*.3;let na=si>=3?Math.max(a,si/MAX+pausen):a;na=Math.min(na,a/GRENZE);let nb=Math.min(Math.max(b,MAL*na),b/GRENZE);n++;
  if(na>a*1.03){g++;TUN?dehne(R,a/na):console.log(f('r'),t,si,'Silben',a.toFixed(2),'→',na.toFixed(2))}if(nb>b*1.03){g++;TUN?dehne(L,b/nb):console.log(f('l'),t,b.toFixed(2),'→',nb.toFixed(2))}if(nb<1.2*na){kurz++;console.log('bleibt zu schnell:',f('l'),t)}})}
console.log(n,'Paare,',g,TUN?'gedehnt':'zu schnell,',kurz,'nicht ganz erreichbar');
