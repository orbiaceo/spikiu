/* SPIKIU · PRÜFER: NICHTS VERLANGEN, WAS NICHT VORHER AUF EINER KARTE WAR (Leo, 30.12.2026, 22:08)
   node kurs-el-pruefen.js            → Griechisch      node kurs-el-pruefen.js es|en → andere Sprachen, nur ansehen
   Schreiben, Sprechen, „aus dem Kopf“ und die Grammatik-Fragen dürfen nur Wörter verlangen, die auf einer früheren Karten-Seite standen (auch in früheren Lektionen).
   Seit 31.12. gilt das auch für alles, was im Gespräch gehört wird. Nur der Lesetext darf einzelne neue Wörter haben: Antippen zeigt dort die Übersetzung. Liest nur, ändert nichts.
   Für Griechisch zusätzlich (31.12.): Buchstabenpaare vor dem ersten Wort erklärt · Grammatik-Beispiele nur mit bekannten Wörtern · Längen für 360×720 · genau eine richtige Antwort · Bilder und Aufnahmen vorhanden.
   Was das Programm nicht kann (Logik, Eindeutigkeit, Natürlichkeit), prüft der kritische Lektor: Auftrag in KURS-LEKTOR.md. */
if(typeof require!=='undefined'&&typeof window==='undefined'){
const fs=require('fs'),vm=require('vm'),path=require('path'),sp=process.argv[2]||'el',x=sp==='es'?'':'-'+sp;
const w={};w.window=w;vm.createContext(w);for(const f of [`lernpfad-daten${x}.js`,`kurs${x}-daten.js`,`kurs${x}-stunden.js`,'kurs-hilfe.js','kurs-zahlen.js','kurs-nachsprechen.js'])if(fs.existsSync(path.join(__dirname,f)))vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),w);
const D=w.KursDaten,L=w['SpikiuLernpfad'+(x?sp.toUpperCase():'')],norm=t=>t.replace(/<[^>]*>/g,' ').toLowerCase().replace(/(^|\s)ή(?=\s|$)/g,'$1ηoder') /* ή „oder“ ist nicht η „die“ */.normalize('NFD').replace(/[\u0300-\u036f\u200b\u00ad]/g,'').replace(/[^\p{L}\d' ]+/gu,' ').trim(),T=t=>norm(t).split(/\s+/).filter(Boolean);
const regel={};const kennt=new Set(),stuecke=new Set(),klang=new Set();let n=0;const melde=x=>{n++;console.log(x)},hinweis=x=>{if(sp==='el')console.log('  (Hinweis) '+x)};
const bekannt=k=>/^\d+$/.test(k)||kennt.has(k); /* nur genau diese Form zählt: φραπέ ist nicht φραπές */
const PAAR=/ου|αι|ει|οι|υι|ευ|αυ|μπ|ντ|γκ|γγ|γχ|τσ|τζ/g,ohneTrema=z=>z.toLowerCase().normalize('NFC').replace(/[άέόύ](?=[ιυ])/g,' ').replace(/[ϊϋΐΰ]/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const paare=z=>[...new Set(ohneTrema(z).match(PAAR)||[])];
const B=(()=>{for(const f of ['kurs-bilder.js','kurs-bilder-stunden.js',`kurs${x}-bilder.js`])if(fs.existsSync(path.join(__dirname,f)))vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),w);const b=w.KursBilder.B1;if(w.KursZahlen)w.KursZahlen.ALLE.forEach(n=>{b['zahl_'+n]=b['zahl_'+n]||'<svg/>'});return b})();
for(const[t]of D.stunden){const P=D.seiten[t];if(!P)continue;const S=L.station(D.stufe,t),Z=w.KursHilfe.zeilen(S),W=D.wort[t]||{},sag=(i,x)=>melde(`${t} ${i} ${P[i]?P[i][1]:''}: ${x}`);
 P.forEach((p,i)=>{const o=p[2];let soll=[];
  if(sp==='el'){
   [].concat(o.sagt||[],o.danach||[]).forEach(k=>{const s=D.spikiu[k];if(!s)sag(i,`Satz „${k}“ fehlt`);else if(k.startsWith(t+'-')){if(s.length>67)sag(i,`Spikius Satz zu lang (${s.length}, höchstens 67): ${s}`);if(/[α-ωά-ώ]/i.test(s))sag(i,'Griechisch in Spikius Satz: '+s)}});
   if(!(D.fragen[t][i]||[]).length)sag(i,'keine Frage für „Frag mich“');
   if(p[1]==='kopf'&&!o.bedeutung&&new Set(o.woerter.map(z=>(W[z]||[])[0])).size<4)sag(i,'zwei gleiche Bilder');
   if(p[1]==='kopf'&&o.bedeutung&&new Set(o.woerter.map(z=>S.wortschatz.find(a=>a.z===z).na.de)).size<4)sag(i,'zwei gleiche Bedeutungen');
   if(p[1]==='karten')o.woerter.forEach(z=>{if(!B[(W[z]||[])[0]])sag(i,`Bild fehlt: ${(W[z]||[])[0]} (${z})`)});
   if(o.bilder){if(o.bilder.filter(b=>b[1]).length!==1)sag(i,'nicht genau eine richtige Antwort');o.bilder.forEach(b=>{if(!B[b[0]])sag(i,'Bild fehlt: '+b[0])})}
   if(o.bild&&!B[o.bild])sag(i,'Bild fehlt: '+o.bild);(o.tisch||[]).forEach(b=>{if(b&&!B[b])sag(i,'Bild fehlt: '+b)});
   if(p[1]==='wahl'&&(o.opt.filter(a=>a[1]).length!==1||o.opt.length!==2||!/<em>…<\/em>/.test(o.oben)))sag(i,'braucht genau zwei Antworten, eine richtig, und eine Lücke');
   if(p[1]==='wahl'&&norm(o.oben.replace(/<em>.*?<\/em>/,o.opt.find(a=>a[1])[0]))!==norm(D.aufnahme[t][o.ton]))sag(i,'Aufnahme passt nicht zum ausgefüllten Satz');
   if(p[1]==='blatt')o.zeilen.filter(z=>z.length>16).forEach(z=>sag(i,`Zeile zu lang (höchstens 16): ${z}`));
   if(p[1]==='selbst'&&!o.nurBuchstaben&&S.schreibaufgabe.muster.includes('\u200b')&&t!=='cafe')S.schreibaufgabe.muster.split(/\u200b+ /).filter(z=>z.length>16).forEach(z=>sag(i,`Musterzeile zu lang (höchstens 16): ${z}`));
   if(p[1]==='selbst'&&!o.nurBuchstaben&&t!=='cafe')S.schreibaufgabe.muster.split(/\u200b+ /).filter(z=>/,\s*\S/.test(z)).forEach(z=>sag(i,`Komma mitten in der Zeile, der Motor bricht dort um: ${z}`));
   if(p[1]==='lesefrage'){if(S.lesetext.z.length>168)sag(i,`Lesetext zu lang (${S.lesetext.z.length}, höchstens 168)`);if(S.lesetext.optionen.length!==2||S.lesetext.optionen.filter(a=>a.richtig).length!==1)sag(i,'braucht genau zwei Antworten, eine richtig')}
   if(p[1]==='lesen'&&(w.KursHilfe.teile(S.lesetext.z).length!==o.ton.length||w.KursHilfe.teile(S.lesetext.na.de).length!==o.ton.length))sag(i,'Sätze auf Griechisch, auf Deutsch und Aufnahmen sind nicht gleich viele');
   if(p[1]==='gespraech'){Z.forEach(z=>{if(z.z.length>62)sag(i,`Sprechblase zu lang (höchstens 62): ${z.z}`)});if(o.falsch.length!==(Z.length-1)/2)sag(i,'zu wenige falsche Antworten');o.falsch.forEach((f,k)=>{if(norm(f)===norm(Z[2*k+1].z))sag(i,'falsche Antwort ist gleich der richtigen')})}
   if(p[1]==='lesen'){const u=[...new Set(T(S.lesetext.z))].filter(k=>!bekannt(k));if(u.length)hinweis(`${t} ${i} lesen: nur zum Verstehen, noch auf keiner Karte: ${u.join(' · ')}`)}
   if(o.reiter){if(o.reiter.length!==3)sag(i,'braucht drei Reiter');o.reiter.forEach(r=>{const u=T(r[1]).filter(k=>!bekannt(k)&&!T(r[0]).includes(k)&&!T(r[2]).includes(k));if(u.length)sag(i,`Grammatik-Beispiel mit unbekanntem Wort: ${u.join(' · ')} („${r[1]}“)`)});o.reiter.forEach(r=>T(r[1]).forEach(k=>kennt.has(k)||(regel[k]=1)))}
  }
  if(p[1]==='karten'){const einzeln=o.woerter.filter(z=>/^[α-ω]{2}$/.test(norm(z))&&norm(z).match(PAAR)&&(W[z]||[''])[0].startsWith('b_'));einzeln.forEach(z=>klang.add(norm(z)));
   if(sp==='el'&&t!=='buchstaben')o.woerter.filter(z=>!einzeln.includes(z)).forEach(z=>paare(z).filter(q=>!klang.has(q)).forEach(q=>sag(i,`Klang „${q}“ in „${z}“ wurde noch nicht erklärt`)));
   if(sp==='el'&&t!=='buchstaben')o.woerter.filter(z=>stuecke.has(norm(z))).forEach(z=>hinweis(`${t} ${i}: „${z}“ war schon auf einer Karte`));
   o.woerter.forEach(z=>{stuecke.add(norm(z));T(z).forEach(k=>kennt.add(k))});return}
  if(p[1]==='kopf'){o.woerter.filter(z=>!stuecke.has(norm(z))&&!(o.zahlen&&T(z).every(bekannt))).forEach(z=>melde(`${t} ${i} aus dem Kopf: „${z}“ stand auf keiner Karte`));return}
  if(p[1]==='nachsprechen'){soll=o.saetze.map(s=>s.z);o.saetze.forEach(s=>{if(!s.de)melde(`${t} ${i} nachsprechen: keine Übersetzung, der Satz steht so nicht im Gespräch: ${s.z}`);['r','l'].forEach(k=>[s.ganz(k),...s.T.map((_,j)=>s.teil(j,k))].forEach(f=>{if(!fs.existsSync(path.join(__dirname,f)))melde('Nachsprech-Aufnahme fehlt: '+f)}))})}
  if(p[1]==='blatt')soll=[o.zeilen.join(' ')];
  if(p[1]==='selbst'&&!o.nurBuchstaben)soll=[S.schreibaufgabe.muster];
  /* Auch was die anderen sagen, muss vorher auf einer Karte gewesen sein (Leo, 31.12., 00:58, zu ορίστε) */
  if(p[1]==='dialog')soll=Z.map(z=>z.z);
  if(p[1]==='wahl')soll=[o.oben.replace(/<em>.*?<\/em>/,' '),...o.opt.map(a=>a[0])];
  if(p[1]==='gespraech')soll=[...Z.map(z=>z.z),...o.falsch.flat()];
  const neu=[...new Set(soll.flatMap(T))].filter(k=>!bekannt(k));
  if(neu.length)melde(`${t} ${i} ${p[1]}: ${neu.join(' · ')}`)});
 if(sp==='el'&&D.stimmen[t]){const da=new Set([...Object.values(W).map(a=>a[1]),...Z.flatMap((_,k)=>k%2?['du'+((k>>1)+1),'g'+((k>>1)+1)]:['k'+((k>>1)+1)]),...w.KursHilfe.teile(S.lesetext.z).map((_,k)=>'t'+(k+1)),'satz','muster','f1','f2','r1','r2','r3']);
  D.fragen[t].flat().forEach(f=>{if(f[2]&&f[2][0]!=='/'&&!da.has(f[2]))melde(`${t}: Aufnahme „${f[2]}“ gibt es nicht (Frage „${f[0]}“)`)});Object.entries(D.glossar[t]).forEach(([z,g])=>{if(Array.isArray(g)&&g[2]&&g[2][0]!=='/'&&!da.has(g[2]))melde(`${t}: Aufnahme „${g[2]}“ gibt es nicht (Wort „${z}“)`)});
  Object.values(W).forEach(a=>{if(a[1][0]!=='/'&&!/^[a-z]+$/.test(a[1]))melde(`${t}: Tonname „${a[1]}“ nur aus a–z`)});const tt=S.wortschatz.map(a=>W[a.z][1]);if(new Set(tt).size<tt.length)melde(`${t}: derselbe Tonname zweimal`)}}
if(w.KursZahlen)for(const k of new Set(w.KursZahlen.ALLE))if(!fs.existsSync(path.join(__dirname,w.KursZahlen.ton(k))))melde('Zahlen-Aufnahme fehlt: '+k);
console.log(n?`${n} Punkte offen (verlangt, bevor es auf einer Karte war, oder Fehler im Aufbau)`:'alles vorher auf Karten, Aufbau stimmt');
}
