/* Prüft „Frag mich“ für alle Kurse: Findet jedes deutsche Alltagswort (kurs-woerterbuch-woerter.txt) ein genaues Zielwort? Hat jedes Wort seine Aufnahme?
   node scripts/kurs-woerterbuch-pruefen.js            alles prüfen
   node scripts/kurs-woerterbuch-pruefen.js el Ärztin  Antwort ansehen
   node scripts/kurs-woerterbuch-pruefen.js --fehlt    fehlende Aufnahmen als JSON [[Datei, Sprache, Text], …] */
const fs=require('fs'),vm=require('vm'),p=require('path').join(__dirname,'..')+'/';global.window=global;
for(const f of ['sprechtext.js','kurs-woerterbuch-mehr.js','kurs-woerterbuch.js'])vm.runInThisContext(fs.readFileSync(p+f,'utf8'),f);
const K=KursWoerterbuch,A=process.argv.slice(2),W=fs.readFileSync(__dirname+'/kurs-woerterbuch-woerter.txt','utf8').trim().split(/\s+/);let fehler=0;const ohneTon=[];
for(const sp of ['el','es','en']){if(A[0]&&A[0].length===2&&A[0]!==sp)continue;
 const v={};v.window=v;vm.createContext(v);vm.runInContext(fs.readFileSync(p+`lexikon-${sp}.js`,'utf8'),v);const d=v.__spikiuLexikonWarte[0][1],B=K.bau(sp,d.L,d.F,KursWoerterbuchMehr[sp]);
 if(A[0]===sp){A.slice(1).forEach(q=>console.log('>',q,'\n ',K.finde(B,q).map(x=>K.zeig(B,x)).map(x=>`[${x.p}] ${x.a.replace(/<br>/g,' / ').replace(/<[^>]+>/g,'')}`).join('\n  ')||'kennt er nicht'));continue}
 const da=new Set();for(const e of B.E){const t=K.ton(sp,e);if(!da.has(t)&&!fs.existsSync(p+t.slice(1))){da.add(t);ohneTon.push([t,sp,e.sprich])}}
 if(A[0]==='--fehlt')continue;
 const leer=W.filter(x=>{const r=K.finde(B,x)[0];return!r||r.p<37});console.log(`${sp}: ${B.E.length} Einträge, ${W.length-leer.length} von ${W.length} Alltagswörtern genau gefunden${leer.length?' · fehlt: '+leer.join(' '):''} · ohne Aufnahme: ${da.size}`);fehler+=leer.length+da.size}
if(A[0]==='--fehlt')console.log(JSON.stringify(ohneTon));else if(!A[0])console.log(fehler?fehler+' offen':'alles da');process.exitCode=fehler?1:0;
