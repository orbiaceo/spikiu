/* SPIKIU · KURS · HILFE (25.12.2026) — wie Spikiu Fragen im Kurs beantwortet. Feste Regeln, keine KI.
   Leo, 25.12., 21:59: „so einfach wie möglich … so nah wie möglich an das, was gerade in der jeweiligen Karte oder Situation gelernt wird.“
   REIHENFOLGE:  1. diese Karte   2. diese Stunde   3. Wörterbuch   4. Grammatikbuch nie direkt, nur auf Nachfrage (capy-wegweiser.js).
   Quellen: Wörter, Dialog und Text der Stunde kommen aus lernpfad-daten.js; kleine Wörter und Fragen aus kurs-daten.js.
   Jedes spanische Wort einer Stunde muss hier eine Antwort haben:  node scripts/kurs-hilfe-pruefen.js */
(function(w){
'use strict';
const norm=s=>String(s).toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ').replace(/[^a-z0-9α-ω]+/g,' ').trim();
const T=s=>norm(s).split(' ').filter(Boolean);
const SP=(w.KursDaten||{}).sprache||'es',es=t=>`<span lang="${SP}">${t}</span>`,spanisch=t=>t.replace(/\*([^*]+)\*/g,(_,x)=>es(x));
const ARTIKEL={es:/^(el|la|los|las|un|una|der|die|das|ein|eine|einen) /i,en:/^(the|an?|der|die|das|ein|eine|einen) /i,el:/^(ο|η|το|οι|τα|τον|την|τη|τους|τις|ένας|μια|μία|ένα|έναν|der|die|das|ein|eine|einen) /i}[SP],ohne=s=>s.replace(ARTIKEL,'');
/* Wörter, die zur Frage gehören und nicht zum Gesuchten */
const FUELL=new Set(T('was wie wer wo wann warum wieso weshalb heißt heißen bedeutet bedeuten sagt sagen sage sag man auf spanisch englisch griechisch deutsch und oder ist sind das der die den dem ein eine einen ich du mir mich bitte nochmal erkläre erklär erklären wort wörter satz unterschied zwischen verstehe versteh nicht hier in im mit von zu für eigentlich genau denn noch mal kannst kann soll muss es'));
/* Tippfehler ja, andere Endung nein: tengo ist nicht tenga */
const fast=(a,b)=>{if(a===b)return true;if(a.slice(0,-1)===b.slice(0,-1))return false;if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]<2};
const folge=(lang,kurz)=>{for(let i=0;i+kurz.length<=lang.length;i++)if(kurz.every((x,j)=>x===lang[i+j]))return true;return false};

/* Das Gespräch als sieben Zeilen: Gegenüber, du, … Gegenüber. Beginnt im Lernpfad der Lerner, steht die Eröffnung davor. */
const zeilen=S=>S.dialog.zeilen[0].wer==='lerner'?[S.eroeffnung,...S.dialog.zeilen]:[...S.dialog.zeilen,S.abrundung];

/* Sätze trennen. Im Griechischen ist ; das Fragezeichen. */
const teile=t=>t.split(SP==='el'?/(?<=[.!?;;])\s+/:/(?<=[.!?])\s+/);

/* Alles, was in einer Stunde vorkommt, als Einträge {titel, de, a (Antwort), ton, ausdruck[], karte} */
function stunde(D,L,thema){
 const S=L.station(D.stufe,thema),E=[],seiten=D.seiten[thema]||[],W=D.wort[thema]||{},g=(D.glossar||{})[thema]||{},G={...g,...(D.glossar||{}).immer,...g};
 const neu=(z,de,a,ton,art)=>E.push({titel:z,de,a:a||(art==='satz'?`${es(z)}<br>${de}`:`${es(z)} heißt „${de}“.`),ton,art,A:[T(z),T(ohne(z)),...(art==='klein'&&S.wortschatz.some(x=>norm(x.na.de)===norm(de))?'':de).split(/,|\/|\boder\b/).flatMap(x=>[T(x),T(ohne(x.trim()))])].filter(x=>x.length)});
 S.wortschatz.forEach(x=>neu(x.z,x.na.de,typeof G[x.z]==='string'&&spanisch(G[x.z]),W[x.z]&&W[x.z][1],'wort'));
 Object.keys(G).filter(z=>!S.wortschatz.some(x=>x.z===z)).forEach(z=>{const[de,a,ton]=G[z];neu(z,de,a&&spanisch(a),ton,'klein')});
 const ds=(seiten.find(s=>s[1]==='gespraech')||[,,{ton:[]}])[2].ton,Z=zeilen(S);
 Z.forEach((z,i)=>neu(z.z,z.na.de,null,ds[i],'satz'));
 /* Wörter der früheren Stunden kennt er auch noch */
 const da=new Set(E.map(e=>norm(e.titel)));D.stunden.slice(0,Math.max(0,D.stunden.findIndex(x=>x[0]===thema))).forEach(([t])=>L.station(D.stufe,t).wortschatz.forEach(x=>{if(!da.has(norm(x.z))&&!da.has(norm(ohne(x.z)))){da.add(norm(x.z));neu(x.z,x.na.de,null,null,'klein')}}));
 const A=teile(S.lesetext.z),B=teile(S.lesetext.na.de),lt=(seiten.find(s=>s[1]==='lesen')||[,,{ton:[]}])[2].ton;
 A.forEach((z,i)=>neu(z,B[i]||'',null,lt[i],'satz'));
 return E}

/* Fragen, die auf den Seiten angeboten werden, sind auch über die Suche zu finden */
const fragen=(D,thema)=>{const da={};return(D.fragen[thema]||[]).flatMap((L,s)=>L.map(([t,a,ton])=>({t,a,ton,s}))).filter(x=>!/^(Ich erkenne|Muss ich alles)/.test(x.t)&&!da[x.t]&&(da[x.t]=1)).map(x=>({titel:x.t,a:spanisch(x.a),ton:x.ton,art:'frage',s:x.s,K:T(x.t).filter(k=>!FUELL.has(k)||/^(el|la|un|una|con|sin)$/.test(k))}))};

/* Text dieser Seite: Was hier vorkommt, hat Vorrang */
function karte(D,L,thema,s){const p=(D.seiten[thema]||[])[s];if(!p)return[];const S=L.station(D.stufe,thema),o=p[2];
 if(o.woerter)return o.woerter;if(p[1]==='lesen'||p[1]==='lesefrage')return S.lesetext.z.split(/(?<=[.!?])\s+/);if(p[1]==='gespraech'||p[1]==='dialog')return zeilen(S).map(z=>z.z);
 if(o.saetze)return o.saetze.map(x=>x.z);if(o.zeilen)return[o.zeilen.join(' ')];if(p[1]==='selbst')return[S.schreibaufgabe.muster];if(o.reiter)return o.reiter.map(r=>r[1].replace(/<br>/g,' '));if(o.oben)return[o.oben.replace(/<em>.*?<\/em>/,'')+' '+o.opt.map(x=>x[0]).join(' ')];return[]}

/* Die Suche: gibt höchstens vier Treffer, der beste zuerst; leer = gehört nicht zu dieser Stunde */
function suche(D,L,thema,s,text){
 const alle=T(text);if(!alle.length)return[];
 let q=alle.filter(x=>!FUELL.has(x));if(!q.length)q=alle;
 const E=stunde(D,L,thema),hier=karte(D,L,thema,s).map(T),aufKarte=e=>hier.some(h=>folge(h,T(e.titel))||h.join(' ')===norm(e.titel)),aus=[];
 for(const e of E){let p=0;const lang=T(e.titel).length;
  for(const a of e.A){
   if(a.length===alle.length&&a.every((x,i)=>x===alle[i]))p=Math.max(p,40);           /* genau das */
   else if(a.length===q.length&&a.every((x,i)=>fast(x,q[i])))p=Math.max(p,36);
   else if(a.length>1&&folge(alle,a))p=Math.max(p,34+a.length);                        /* steht als Ganzes in der Frage */
   else if(e.art!=='satz'&&a.length>1&&q.every(x=>a.includes(x)))p=Math.max(p,30);      /* ein Teil davon: „favor“, „por“ */
   else if(e.art==='satz'&&q.length>1&&q.every(x=>a.includes(x)))p=Math.max(p,22);
   else if(a.length===1&&a[0].length>2&&q.includes(a[0]))p=Math.max(p,q.length===1?36:20);
   else if(q.length===1&&q[0].length>1&&a[0].startsWith(q[0])&&e.art!=='satz')p=Math.max(p,18)}
  if(!p)continue;if(aufKarte(e))p+=8;if(e.art==='klein')p-=1;if(e.titel.toLowerCase()===text.trim().toLowerCase())p+=5;if(e.art==='satz'&&p<40)p-=6;aus.push({...e,p,neben:e.de})}
 for(const f of fragen(D,thema)){const k=f.K;if(!k.length)continue;const b=q.filter(x=>k.some(y=>fast(x,y)||x.length>4&&y.startsWith(x))).length,n=alle.filter(x=>k.includes(x)).length;
  if(q.length>1&&Math.max(b,n)>=2||/^(warum|wann|unterschied|muss|geht|wie sprich|wie sprech|aussprache)/.test(norm(text))&&Math.max(b,n)>=1&&Math.max(b,n)/k.length>=.5)aus.push({...f,p:28+Math.max(b,n)*4+(f.s===s?4:0)+(/^(warum|wann|unterschied|wie spr)/.test(norm(text))?6:0),neben:'Frage'})}
 aus.sort((a,b)=>b.p-a.p);
 /* Mehrere Wörter: Reicht kein Eintrag über das meiste, zählt es nicht (z. B. „Soy en Madrid“). Kennt die Stunde alle Wörter, dann Wort für Wort. */
 const deckt=e=>e.art==='frage'||q.filter(x=>(e.A||[]).some(a=>a.some(y=>fast(x,y)))).length/q.length>=.6;
 if(q.length>1&&!aus.some(e=>e.art!=='frage'&&e.p>=34&&deckt(e))){const J=alle.map(x=>E.find(e=>e.art!=='satz'&&(T(e.titel).join(' ')===x||T(ohne(e.titel)).join(' ')===x)));
  if(alle.length>1&&J.every(Boolean)&&!alle.every(x=>FUELL.has(x)))return[{titel:text.trim().replace(/[<>&"]/g,''),neben:'Wort für Wort',p:40,a:J.map((e,i)=>`${es(alle[i]===norm(ohne(e.titel))?ohne(e.titel):e.titel)}: ${ohne(e.de).replace(ARTIKEL,'')}`).join('<br>')}];
  return aus.filter(deckt).slice(0,4)}
 const top=aus.length?aus[0].p:0,da={};return aus.filter(e=>e.p>=top-14&&!da[e.titel]&&(da[e.titel]=1)).slice(0,4)}

/* Ein Satz, Wort für Wort: immer das längste Stück zuerst, das diese Lektion erklärt („Hören“, Leo, 01.01.2027) */
function stuecke(D,L,thema,satz){
 const R=x=>x.toLowerCase().normalize('NFC').split(/[^\p{L}\d]+/u).filter(Boolean),W=T(satz),roh=R(satz),P=[];
 /* auch ohne Begleiter: „el café“ erklärt „un café“ */
 const E=stunde(D,L,thema).filter(e=>e.art!=='satz').flatMap(e=>{const o=ohne(e.titel),a={z:e.titel,de:e.de,t:T(e.titel),r:R(e.titel)};return o!==e.titel?[a,{z:o,de:ohne(e.de),t:T(o),r:R(o)}]:[a]}).filter(e=>e.t.length);
 for(let j=0;j<W.length;){let b=null,g=0;for(const e of E)if(e.t.every((x,q)=>x===W[j+q])){const p=e.t.length*2+(e.r.every((x,q)=>x===roh[j+q])?1:0);if(p>g){b=e;g=p}} /* gleich lang: der richtige Akzent gewinnt, qué ist nicht que */
  if(b){if(!P.some(x=>x.z===b.z))P.push(b);j+=b.t.length}else j++}
 return P}

w.KursHilfe={stuecke,suche,zeilen,teile,stunde,karte,spanisch,norm,T};
})(typeof window==='undefined'?globalThis:window);
