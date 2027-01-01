/* Großes Grammatikbuch Griechisch/Englisch: grammatik/<sp>/kap-*.json → grammatikbuch-<sp>-daten.js. Texte nur dort ändern. Spanisch: grammatikbuch-bauen.js
   node scripts/grammatikbuch-bauen-sp.js el|en [--ton = Aufnahmeliste, nur was unter /audio/gram-<sp>/ fehlt]
   Cartoon erscheint, sobald bilder/gram-<sp>/NN-NN.webp da ist (scripts/gram-bilder-sp.py). */
const fs=require('fs'),P=require('path').join(__dirname,'..'),sp=process.argv[2],d=`${P}/grammatik/${sp}`,w={};
require('vm').runInNewContext(fs.readFileSync(P+'/grammatikbuch-ton.js','utf8'),{window:w});const T=w.GramTon,STIMME={m:'M3',n:'M4',w:'F2',v:'F3',o:'F1',k:'M1'},nr=id=>id.split('.').map(x=>x.padStart(2,'0')).join('-');
const roh=fs.readdirSync(d).filter(x=>/^kap-\d\d\.json$/.test(x)).sort().map(f=>JSON.parse(fs.readFileSync(d+'/'+f)));
const K=roh.map(j=>({n:j.chapter,es:j.kopf,t:j.title,s:j.sections.map(s=>{const c=s.cartoon&&(s.cartoon.bild||s.cartoon.neu),B=c&&(c.bubbles||c.blasen),da=B&&fs.existsSync(`${P}/bilder/gram-${sp}/${nr(s.id)}.webp`);return{id:s.id,k:s.kurz,t:s.topic,hes:s.headline_es,hde:s.headline_de,i:s.index.join(' '),b:s.gramatica.flat(),q:s.test.map(q=>[q.q,q.options,q.answer]),...(da?{c:[B.length,c.gloss||'']}:{})}})}));
if(process.argv.includes('--ton')){const V=['F2','F3','M3','F4','M4','F1'],A=new Map(),fehlt=f=>!fs.existsSync(`${P}/audio/gram-${sp}/${f}.mp3`);
 for(const k of K)for(const s of k.s)for(const t of T.alle(s)){const h=T.key(t);if(!A.has(h)&&fehlt(h))A.set(h,[`gram${sp}-${h}`,sp,V[parseInt(h.slice(-3),36)%V.length],T.sprich(t)])}
 for(const j of roh)for(const s of j.sections){const c=s.cartoon&&(s.cartoon.bild||s.cartoon.neu);if(c)(c.bubbles?c.bubbles.map(b=>b.text):c.blasen).forEach((t,i)=>{const f=`b-${nr(s.id)}-${i+1}`;if(fehlt(f))A.set(f,[`gram${sp}-${f}`,sp,STIMME[s.cartoon.wer[i]],T.nackt(t.replace(/<br>/g,' ')).replace(/…/g,'...')])})}
 console.log('['+[...A.values()].map(x=>JSON.stringify(x)).join(',\n')+']')}
else{fs.writeFileSync(`${P}/grammatikbuch-${sp}-daten.js`,`/* ERZEUGT von scripts/grammatikbuch-bauen-sp.js aus grammatik/${sp}. Nicht von Hand ändern. */\nwindow.GramBuch=${JSON.stringify(K)};\n`);const S=K.flatMap(k=>k.s);console.log(sp,K.length,'Kapitel',S.length,'Themen',S.filter(s=>s.c).length,'Cartoons fertig')}
