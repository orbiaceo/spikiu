/* SPIKIU · KURS · WÖRTERBUCH (31.12.2026) — „Frag mich“ in beide Richtungen, für alle Kurse. Fester Abgleich, keine KI.
   Leo, 31.12.: Ein Anfänger tippt Deutsch („Ärztin“), nicht Griechisch. Reihenfolge: erst die Lektion (kurs-hilfe.js), dann dieses Wörterbuch.
   Quellen: kurs-woerterbuch-mehr.js (von Hand, hat Vorrang) und lexikon-<sp>.js (erst geladen, wenn jemand Spikiu antippt).
   Findet: Deutsch · das Zielwort und seine Formen · im Griechischen auch, wie man es hört („jatros“).
   Neue Sprache: lexikon-<sp>.js und ein Block in kurs-woerterbuch-mehr.js; bei fremder Schrift eine Umschrift in UMSCHRIFT.
   Prüfen: node scripts/kurs-woerterbuch-pruefen.js */
(function(w){
'use strict';
/* ── Vergleichen ── streng behält ä ö ü (schön ist nicht schon), locker nicht */
const streng=s=>String(s).toLowerCase().normalize('NFC').replace(/ß/g,'ss').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const locker=s=>streng(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ');
const lockerAE=s=>locker(streng(s).replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue'));
const ART=/^(der|die|das|den|dem|ein|eine|einen|sich|el|la|los|las|un|una|the|an?|to|ο|η|το|οι|τα|τον|την|τη|ένας|μια|μία|ένα|έναν) (?=.)/i,ohne=s=>s.replace(ART,'');
const FUELL=new Set('was wie wer wo wann warum heisst heissen bedeutet bedeuten sagt sagen sage sag man auf spanisch spanischen englisch englischen griechisch griechischen russisch deutsch und ist sind das der die den dem ein eine einen ich du mir mich bitte wort hier in im mit von zu für eigentlich genau denn noch mal kann kannst soll es brauche suche bin bist sind habe hat'.split(' '));
/* Endungen weg: Ärzte, kranke, gehe */
const stamm=x=>x.length>4?x.replace(/(ern|em|en|er|es|e|n|s|t|st)$/,''):x;
function abstand(a,b){if(Math.abs(a.length-b.length)>1)return 9;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]}

/* ── Umschrift Griechisch, wie Deutsche lesen (KURS-EL.md): γ vor e/i = j, ζ = s, σ zwischen Vokalen = ss, β = w, χ = ch ── */
function griechisch(text){
 const V='αεηιουωάέήίόύώϊϋΐΰ',HELL='εηιυέήίύϊϋ',AKZ={ά:'á',έ:'é',ή:'í',ί:'í',ύ:'í',ό:'ó',ώ:'ó',ΐ:'í',ΰ:'í'},GRUND={α:'a',ε:'e',η:'i',ι:'i',υ:'i',ο:'o',ω:'o',ϊ:'i',ϋ:'i',...AKZ};
 const K={β:'w',δ:'d',ζ:'s',θ:'th',κ:'k',λ:'l',μ:'m',ν:'n',ξ:'x',π:'p',ρ:'r',τ:'t',φ:'f',χ:'ch',ψ:'ps',ς:'s','ĵ':'j'};
 const wort=x=>{const s=x.toLowerCase().normalize('NFC').replace(/^(ήλιο|πόδια|αδέρφια|αδέλφια|μάτια|λογαριασμ|ποι(?=[οαε])|πιο$)/,m=>m.replace('οι','ι').replace('ι','ĵ'));let r='',i=0;const da=(...L)=>L.find(l=>s.startsWith(l,i)),vok=c=>!!c&&V.includes(c),gross=/^\p{Lu}/u.test(x);
  while(i<s.length){const c=s[i],n=s[i+1],v=s[i-1];let m;
   if(m=da('ου','ού')){r+=m==='ου'?'u':'ú';i+=2}
   else if(m=da('αι','αί')){r+=m==='αι'?'e':'é';i+=2}
   else if(m=da('ει','εί','οι','οί','υι','υί')){const nach=s[i+2];if(m[1]==='ι'&&i>0&&vok(nach)&&AKZ[nach]&&!vok(v)&&v!=='ρ')r+='j';else r+=m[1]==='ι'?'i':'í';i+=2}
   else if(m=da('αυ','αύ','ευ','εύ')){r+=(m[0]==='α'?(m[1]==='ύ'?'á':'a'):(m[1]==='ύ'?'é':'e'))+(!n||!s[i+2]||'θκξπστφχψς'.includes(s[i+2])?'f':'w');i+=2}
   else if(da('γγν')){r+='g';i+=2}
   else if(da('γγ')){r+='ng';i+=2}
   else if((m=da('γει','γοι'))&&vok(s[i+3])){r+='j';i+=3}
   else if(da('αϊ')){r+='a-i';i+=2}
   else if(da('γκ')){r+=i?'ng':'g';i+=2}
   else if(da('γχ')){r+='nch';i+=2}
   else if(da('μπ')){r+=i&&vok(v)?'mb':'b';i+=2}
   else if(da('ντ')){r+=i&&vok(v)?'nd':'d';i+=2}
   else if(da('τζ')){r+='ds';i+=2}
   else if(c==='γ'){const zwei=s.slice(i+1,i+3);if(n==='ι'&&vok(s[i+2])){r+='j';i+=2}else if(HELL.includes(n)||zwei==='αι'||zwei==='αί'||zwei==='οι'||zwei==='οί'){r+='j';i++}else{r+='g';i++}}
   else if(c==='σ'){if(n==='σ'){r+='ss';i+=2}else{r+=vok(v)&&vok(n)?'ss':/[βγδμρ]/.test(n||'')?'s':'s';i++}}
   else if(/[ιυ]/.test(c)&&i>0&&!vok(v)&&v!=='ρ'&&AKZ[n]){r+='j';i++}
   else if(GRUND[c]){r+=GRUND[c];i++}
   else if(K[c]){r+=K[c];i+=n===c?2:1}
   else{r+=x[i];i++}}
  /* Einsilber ohne Akzent; am Wortanfang groß wie im Griechischen */
  if(V.split('').some(v=>s.includes(v))&&s.replace(/ου|ού|αι|αί|ει|εί|οι|οί|υι|υί|αυ|αύ|ευ|εύ|γεια|για/g,'α').replace(/[^αεηιουωάέήίύόώϊϋΐΰ]/g,'').length===1)r=r.normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
  return gross?r[0].toUpperCase()+r.slice(1):r};
 return String(text).normalize('NFC').replace(/[\u0370-\u03ff\u1f00-\u1fff]+/g,wort).replace(/;/g,'?')}
const UMSCHRIFT={el:griechisch};
/* Wie man es hört: verschiedene Schreibweisen derselben Laute werden gleich (jatros, giatros, yatros) */
const klang=s=>locker(s).replace(/ph/g,'f').replace(/th/g,'8').replace(/[ck]h/g,'h').replace(/ch/g,'h').replace(/x/g,'ks').replace(/ou/g,'u').replace(/a[ei]/g,'e').replace(/[eo]i/g,'i').replace(/gi(?=[aeou])/g,'i').replace(/[jy]/g,'i').replace(/w/g,'v').replace(/z/g,'s').replace(/c|q/g,'k').replace(/mp|mb/g,'b').replace(/nd/g,'d').replace(/8/g,'t').replace(/(.)\1+/g,'$1');

/* Nur in einer Gegend oder veraltet: zu finden, aber nie vor dem üblichen Wort */
const SELTEN={el:'κοπέλι κοπελιά δαμαί ίντα εδά όι λαλώ θωρώ γείτσες ύδωρ οίνος άρτος ιχθύς οικία οίκος πους λίαν εσπέρα ιατρός αμαξοστοιχία μάνα καλώς',es:'pololo polola guagua chompa ponqué chamaco chaval crío chavo real subte mozo mesero guineo carro auto celular computadora computador patrón chao chau aló nomás jugo papa departamento boleto pasaje rosado abuelita según',en:'bairn wee braw ta huh washroom restroom cab wee cheerio hiya coworker neighbor gasoline gray'};
/* ── Bauen ── */
function bau(sp,L,F,mehr){
 const um=UMSCHRIFT[sp],E=[],selten=new Set((SELTEN[sp]||'').split(' ')),DE=new Map(),LO=new Map(),ZI=new Map(),KL=new Map(),da=new Set(),LX=new Set(L.map(e=>(e.g?e.g+' ':'')+e.l));
 const rein=(M,k,e,p)=>{if(!k)return;let l=M.get(k);l||M.set(k,l=[]);if(!l.some(x=>x[0]===e))l.push([e,p])};
 const deutsch=(e,t,p)=>{t=t.replace(/\(.*?\)/g,'').trim();const o=ohne(t);if(!o||/^-|…|[()]/.test(t))return;for(const x of new Set([o,t]))rein(DE,streng(x),e,p),rein(LO,locker(x),e,p),rein(LO,lockerAE(x),e,p)};
 const ziel=(e,t)=>{for(const x of new Set([t,ohne(t)])){rein(ZI,locker(x),e,0);if(um)rein(KL,klang(um(x)),e,0)}};
 const dazu=m=>{const e={titel:m.z,um:um?um(m.z):'',de:m.de,b:m.b,bt:m.bt,hin:m.hin,sprich:m.sprich||m.z,eigen:!LX.has(m.sprich||m.z),mehr:true};E.push(e);da.add(streng(m.z));m.de.forEach((t,i)=>deutsch(e,t,i*.1));ziel(e,m.z)};mehr.filter(m=>!m.luecke).forEach(dazu);
 const NR=L.map(f=>{if(!f.tr||!f.tr.de)return null;const titel=(f.g?f.g+' ':'')+f.l,alle=f.tr.de.split(/\s*·\s*/);
  const s=selten.has(f.l)?4:0,e={titel,um:um?um(titel):'',de:alle,b:f.b,bt:f.bt&&f.bt.de,hin:sp==='el'&&f.a==='tun'&&/(ω|ώ|μαι)$/.test(f.l)?'Verben stehen auf Griechisch in der Ich-Form.':'',sprich:titel,a:f.a,doppelt:da.has(streng(titel))};E.push(e);
  alle.forEach((t,i)=>{deutsch(e,t,1+i+s);t.split(/,|;|\/|\boder\b/).slice(0).forEach(x=>deutsch(e,x,1.5+i+s))});ziel(e,titel);(f.fo||'').split(/\s*·\s*/).forEach(x=>x&&ziel(e,x));return e});
 mehr.filter(m=>m.luecke).forEach(m=>{const de=m.de.filter(t=>!(DE.get(streng(t))||[]).some(([,x])=>x<4));if(de.length)dazu({...m,de})});
 for(const f in F||{}){const e=NR[F[f]];if(e)ziel(e,f)}
 return{sp,E,DE,LO,ZI,KL}}

/* ── Suchen ── p wie in kurs-hilfe.js: 40 = genau das. schwach = nur ein Wort aus einem ganzen Satz */
function finde(B,text){
 const alle=streng(text).split(' ').filter(Boolean);if(!alle.length)return[];let q=alle.filter(x=>!FUELL.has(locker(x)));if(!q.length)q=alle;
 const T=new Map(),wie=new Map(),gib=(l,p,art,wort)=>(l||[]).forEach(([e,m])=>{const x=p-m;if(!(T.get(e)>=x)){T.set(e,x);wie.set(e,[art,wort])}});
 const versuch=[...new Set([alle.join(' '),ohne(alle.join(' ')),q.join(' '),ohne(q.join(' '))])];
 for(const v of versuch){gib(B.DE.get(v),alle.length>1&&v===alle.join(' ')?43:40,'de',v);gib(B.ZI.get(locker(v)),39,'ziel',v)}
 if(!T.size)for(const v of versuch)gib(B.LO.get(locker(v)),38,'de',v);
 const v=ohne(q.join(' ')),lo=locker(v);
 if(!T.size&&B.KL.size&&v.length>1)gib(B.KL.get(klang(v)),36,'ziel',v);
 if(!T.size&&!v.includes(' ')&&v.length>3)for(const[k,l]of B.LO)if(!k.includes(' ')&&k.length>3&&stamm(k)===stamm(lo))gib(l,33,'de',v);
 if(v.length>2){const st=B.DE;for(const[k,l]of st)if(k.length>v.length&&k.startsWith(v))gib(l,24-Math.min(6,k.length-v.length)*.5,'de',v)}
 if(!T.size&&v.length>3&&B.KL.size){const kv=klang(v);if(kv.length>3)for(const[k,l]of B.KL)if(k.startsWith(kv))gib(l,20-Math.min(6,k.length-kv.length)*.5,'ziel',v)}
 if(!T.size&&v.length>3)for(const[k,l]of B.ZI)if(k.startsWith(lo))gib(l,18-Math.min(6,k.length-lo.length)*.5,'ziel',v);
 if(!T.size&&v.length>4&&!v.includes(' '))for(const[k,l]of B.LO)if(k[0]===lo[0]&&k.length>4&&abstand(k,lo)<2)gib(l,17,'de',v);
 let schwach=false;if(!T.size&&q.length>1&&alle.length<16){schwach=true;q.filter(x=>x.length>2).forEach((x,i)=>gib((B.DE.get(x)||[]).slice(0,1),16-i,'de',x))}
 const L=[...T].map(([e,p])=>({e,p,wie:wie.get(e)})),gesehen=new Set();L.sort((a,b)=>b.p-a.p);const top=L.length?L[0].p:0;
 return L.filter(({e,p})=>{const k=B.sp==='en'?streng(ohne(e.titel)):streng(e.titel);if(p<top-(top>=36?3:7)||gesehen.has(k))return false;gesehen.add(k);return true}).slice(0,schwach?3:5).map(x=>({...x,schwach,ahnlich:x.p<33.5}))}

/* ── Antworten ── */
const lese=t=>String(t||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const satz=(sp,b,bt)=>{const u=UMSCHRIFT[sp];return b&&bt?`<br><span lang="${sp}">${lese(b)}</span>${u?`<br>${lese(u(b))}`:''}<br>${lese(bt)}`:''};
/* Welches Deutsch gehört zur Frage? Das getippte, sonst die ersten beiden */
function deutschZu(e,wie){if(wie&&wie[0]==='de'){const k=locker(wie[1]),t=e.de.find(d=>locker(ohne(d))===k||locker(d)===k)||e.de.find(d=>d.split(/,|;|\/|\boder\b/).some(x=>locker(ohne(x.trim()))===k))||e.de.find(d=>locker(ohne(d)).startsWith(k));if(t)return t}return e.de.slice(0,2).join(', ')}
function zeig(B,{e,p,wie,schwach,ahnlich}){const de=deutschZu(e,wie),z=`<span lang="${B.sp}">${lese(e.titel)}</span>${e.um?` (${lese(e.um)})`:''}`;
 return{ahnlich,titel:e.titel,um:e.um,neben:(e.um?e.um+' · ':'')+de,p,art:'wort',schwach,a:`${z} heißt „${lese(de)}“.${e.hin?' '+lese(e.hin).replace(/\*([^*]+)\*/g,(_,x)=>`<span lang="${B.sp}">${x}</span>`):''}${satz(B.sp,e.b,e.bt)}`,ton:ton(B.sp,e)}}
function ton(sp,e){const S=w.SpikiuSprechText;if(!S)return null;const k=S.schluessel(S.sprechText(e.sprich));return e.eigen?`/audio/kurs-${sp}/woerterbuch/${k}.mp3`:`/audio/${sp}/F3/${k}.mp3`}

/* Lektion und Wörterbuch zusammen. Lektion zuerst; was dort nur ähnlich klingt („Bier“ → „hier“), weicht einem genauen Treffer hier. */
function zusammen(B,S,text){
 const W=finde(B,text),genau=W.length&&W[0].p>=33,alle=locker(text).split(' '),q=alle.filter(x=>!FUELL.has(x)),Q=q.length?q:alle;
 const echt=e=>e.art==='frage'||!e.A||Q.every(x=>e.A.some(a=>a.includes(x)||a.join(' ')===x||x.length>2&&a.some(y=>y.startsWith(x))));
 const vorn=(genau?S.filter(echt):S).map(e=>{if(e.art!=='wort'&&e.art!=='klein'||!e.neben)return e;const u=UMSCHRIFT[B.sp];if(u&&/[\u0370-\u03ff]/.test(e.titel)&&!e.neben.includes('<'))e={...e,neben:u(e.titel)+' · '+e.neben,a:e.a.replace(/^(<span lang="el">[^<]*<\/span>) heißt/,`$1 (${u(e.titel)}) heißt`)};const g=B.E.find(x=>streng(x.titel)===streng(e.titel)&&x.b);return g&&!/<br>/.test(e.a)?{...e,a:e.a+satz(B.sp,g.b,g.bt)}:e});
 const kenn=new Set(vorn.map(e=>streng(ohne(e.titel)))),hinten=W.filter(x=>!kenn.has(streng(ohne(x.e.titel)))||S.length&&/^(ο|η|το|el|la) /.test(x.e.titel)&&!vorn.some(v=>streng(v.titel)===streng(x.e.titel))&&vorn.some(v=>ART.test(v.titel))).map(x=>zeig(B,x));
 /* Eigene Ergänzung trifft genau das getippte Wort, die Lektion nur einen Teil davon: Ergänzung nach vorn */
 const L=[...vorn.slice(0,hinten.length?3:4),...hinten];return L.sort((a,b)=>b.p-a.p).slice(0,5)}

/* ── Laden, erst wenn gebraucht ── */
let B=null,LADEN=null;const sp=()=>(w.KursDaten||{}).sprache||'es';
const skript=u=>new Promise((ja,nein)=>{const s=document.createElement('script');s.src=u;s.onload=ja;s.onerror=()=>{s.remove();nein(new Error(u))};document.head.append(s)});
function laden(){if(B)return Promise.resolve(B);return LADEN=LADEN||Promise.all([skript(`/lexikon-${sp()}.js`),skript('/kurs-woerterbuch-mehr.js'),skript('/sprechtext.js')]).then(()=>{const l=sp(),d=((w.__spikiuLexikonWarte||[]).find(x=>x[0]===l)||[])[1]||{L:[],F:{}};return B=bau(l,d.L,d.F,(w.KursWoerterbuchMehr||{})[l]||[])}).catch(e=>{LADEN=null;throw e})}
w.KursWoerterbuch={laden,bereit:()=>!!B,suche:(S,t)=>B?zusammen(B,S,t):S,bau,finde,zusammen,zeig,ton,griechisch,klang,streng,locker};
})(typeof window==='undefined'?globalThis:window);
