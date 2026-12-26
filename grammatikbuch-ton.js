/* SPIKIU · GRAMMATIKBUCH · welche Zeile welchen Ton hat. Dieselbe Datei nutzen Seite und Aufnahmeskript.
   Datei = /audio/gram/<key>.mp3, key = Kurzwert des spanischen Textes. Ändert sich ein Text, fehlt nur dieser eine Ton. */
(function(w){'use strict';
const nackt=h=>h.replace(/<de>.*?<\/de>/g,' ').replace(/<br>/g,', ').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const es=h=>(h.match(/<es>.*?<\/es>/g)||[]).map(nackt).join(', ');
/* so wird es gesprochen */
const sprich=t=>t.replace(/\([^)]*\)/g,'').replace(/^[—–-]\s*/,'').replace(/\s*[→·\/]\s*/g,', ').replace(/ [–…] /g,', ').replace(/,\s*-\w+/g,'').replace(/([.!?…]),/g,'$1').replace(/(,\s*)+/g,', ').replace(/^,\s*|,\s*$/g,'').trim();
const key=t=>{const s=sprich(t);let a=5381,b=52711;for(const c of s){const n=c.codePointAt(0);a=(a*33^n)>>>0;b=(b*31^n)>>>0}return a.toString(36)+b.toString(36).padStart(7,'0')};
/* Lohnt sich ein Ton? Keine Endungen, Formeln oder einzelne Buchstaben */
const gut=t=>{const s=sprich(t);return s.length>1&&s.length<330&&!/(^|[\s,])[-+]\w?|\w-(,|$)|=|\b[a-zñ]+-[a-zñ]+/i.test(s)&&!/„/.test(s)};
const zeile=(b,r)=>r.map((c,i)=>(b.es_cols||[]).includes(i)?nackt(c):es(c)).filter(Boolean).join(', ');
const absatz=t=>t.split('<br>').map(nackt);
function alle(s){const A=[nackt(s.hes)];for(const b of s.b){if(b.type==='examples')b.items.forEach(x=>A.push(nackt(x[0])));if(b.type==='columns')b.cols.forEach(c=>c.uses.forEach(u=>A.push(es(u.x))));if(b.type==='story')absatz(b.es).forEach(t=>A.push(t));if(b.type==='novela')A.push(nackt(b.quote));if(b.type==='conj')b.verbs.forEach(v=>A.push(v.forms.map(nackt).join(', ')));if(b.type==='signal')b.rows.forEach(r=>A.push(nackt(r[1])));if(b.type==='table'){const z=(c,i)=>(b.es_cols||[]).includes(i)?nackt(c):es(c);/* gedrehte Tabellen: ganze Spalten · Paar-Tabellen: je zwei Spalten */b.rows[0].forEach((_,c)=>A.push(b.rows.map(r=>z(r[c],c)).filter(Boolean).join(', ')));if(b.rows[0].length===4)b.rows.forEach(r=>[0,2].forEach(a=>A.push([a,a+1].map(i=>z(r[i],i)).filter(Boolean).join(', '))))}if(b.type==='table')b.rows.forEach(r=>{A.push(zeile(b,r));r.forEach((c,i)=>A.push((b.es_cols||[]).includes(i)?nackt(c):es(c)))})}return[...new Set(A)].filter(t=>t&&gut(t))}
w.GramTon={nackt,es,sprich,key,gut,zeile,absatz,alle}})(window);
