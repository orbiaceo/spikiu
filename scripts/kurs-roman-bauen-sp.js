#!/usr/bin/env node
/* Roman für die Kurse Griechisch („Emma“) und Englisch („Sofía“), Teil I. Dasselbe Ergebnis wie kurs-roman-bauen.js (Spanisch, bleibt für sich).
   node scripts/kurs-roman-bauen-sp.js el|en          → kurs-<sp>-roman.js, meldet Wörter ohne Bedeutung und Kapitel, in denen Sätze und Sprecher nicht zusammenpassen
   node scripts/kurs-roman-bauen-sp.js el|en --liste  → jedes Wort mit der Bedeutung, die der Leser sieht, zum Gegenlesen
   node scripts/kurs-roman-bauen-sp.js el|en --serie  → Aufnahmeliste · nv-ro<sp>-K-I.mp3 → /audio/kurs-<sp>/roman/K-I.mp3
   Text: learnroman-emma.js / learnroman-sofia.js. Bedeutungen, Wendungen, Besetzung: scripts/roman/<sp>.js */
const fs=require('fs'),vm=require('vm'),P=__dirname+'/..',sp=process.argv[2],C=require('./roman/'+sp+'.js'),w={};w.window=w;vm.createContext(w);
for(const f of [`learnroman-${C.datei}.js`,`lexikon-${sp}.js`])vm.runInContext(fs.readFileSync(P+'/'+f,'utf8'),w);
const K=w['SPIKIU_LR_'+C.datei.toUpperCase()].K.slice(0,10),X=w.__spikiuLexikonWarte[0][1],ARR=X.L;
const klein=s=>s.toLowerCase().normalize('NFC').replace(/’/g,"'"),teile=t=>t.normalize('NFC').replace(/’/g,"'").match(/\p{L}+(?:'\p{L}+)*'?/gu)||[];
const zeilen=s=>s.trim().split(/\s*\n\s*/).filter(Boolean).map(z=>z.split('|'));
const WORT=Object.fromEntries(zeilen(C.WORT).map(([f,b,d])=>[f,[b||f.replace(/^\d+:/,''),d]])),WENDUNG=zeilen(C.WENDUNG).sort((a,b)=>b[0].length-a[0].length),NAMEN=new Set(C.NAMEN.trim().split(/\s+/));
const aus={},fehlt=new Map(),wort=(f,k)=>{const e=WORT[k+':'+f]||WORT[f];if(e)return e;if(NAMEN.has(f))return 0;const x=ARR[X.F[f]];if(!x||!x.tr||!x.tr.de){fehlt.set(f,k);return 0}return[(x.g?x.g+' ':'')+x.l,x.tr.de.split(' · ').slice(0,2).join(', ')]};
const REDE=/^[—–«“"]/;let fehler=0;
const B=K.map((s,j)=>{const k=j+1;let n=0;const b=s.body.map(z=>{if(!z.z)return[z.na.de];teile(z.z).forEach(q=>{const f=klein(q),e=wort(f,k);if(WORT[k+':'+f])aus[k+':'+f]=e;else if(e)aus[f]=e});if(REDE.test(z.z))n++;return[z.z,z.tr?z.tr.de:'']});if(n!==C.WER[j].length){fehler++;console.error('Kapitel',k,':',n,'Sätze mit Redezeichen,',C.WER[j].length,'Sprecher in WER')}for(const x of C.WER[j])if(!C.STIMME[x])fehler++,console.error('Kapitel',k,'keine Stimme für',x);return{t:s.title,th:s.thema,w:s.teaser.de,b}});
for(const[p]of WENDUNG)if(!B.some(s=>s.b.some(z=>z.length>1&&(' '+teile(klein(z[0])).join(' ')+' ').includes(' '+p+' '))))console.error('Wendung unbenutzt',p);
if(fehlt.size){fehler++;console.error('ohne Bedeutung:',[...fehlt].map(([f,k])=>k+':'+f).join(' '))}
if(process.argv[3]==='--liste')for(const f in aus)console.log(f+' → '+aus[f].join(' = '));
else if(process.argv[3]==='--serie'){const rein=t=>((C.SAG||{})[t]||t).replace(/^[—–]\s*/,'').replace(/[»«„“”]/g,'').replace(/ [—–] /g,', ').replace(/ · /g,', ').replace(/\s+/g,' ').trim(),S=[];
 B.forEach((s,j)=>{let n=0;S.push([`ro${sp}-${j+1}-t`,sp,'F4',rein(s.t)],[`ro${sp}-${j+1}-w`,'de','F4',rein(s.w)]);s.b.forEach((z,i)=>S.push([`ro${sp}-${j+1}-${i}`,z.length>1?sp:'de',C.STIMME[z.length>1&&REDE.test(z[0])?C.WER[j][n++]:'e'],rein(z[0])]))});console.log(JSON.stringify(S))}
else{fs.writeFileSync(`${P}/kurs-${sp}-roman.js`,`/* Erzeugt von scripts/kurs-roman-bauen-sp.js aus learnroman-${C.datei}.js und scripts/roman/${sp}.js. Nicht von Hand ändern. */\nwindow.KursRoman={N:${JSON.stringify(C.titel)},K:`+JSON.stringify(B)+',\nW:'+JSON.stringify(aus)+',\nP:'+JSON.stringify(WENDUNG)+'};\n');console.log(sp,B.map(s=>s.b.length).join(' '),'Absätze ·',Object.keys(aus).length,'Wörter ·',fehler?fehler+' Fehler':'alles da')}
