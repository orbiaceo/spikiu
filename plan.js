/* ══════════════════════════════════════════════════════════════════
   SPIKIU · DEIN PLAN (plan.js) — Leo, 24.12.2026, 18:43: „Wunderbar gemacht, so setzen wir das um.“
   Vorlage: prototyp-plan-spikiu.html. Geladen von haus.html.
   Feste Regeln, KEINE KI, keine Tokens. Der Kurs bleibt derselbe; es ändern sich
   Reihenfolge der Lektionen, Schwerpunkt der Kapitel und Größe der Portion.
   PORTIONEN STATT WOCHENTAGE: Eine Portion wartet, bis sie gemacht ist. Nie Rückstand, nie Zähler.
   Liest:  spikiu_user.profile.plan {zeit:5|15|30, termin:'bald'|'monate'|'kein', neu, seit} + profile.motivation
           (gefragt in assessment.html), spikiu_kapitel (betretene Kapitel), SpikiuPfad (gesetzte Lektionen).
   Schreibt: spikiu_plan {sig, heute:{tag,x}, teile, zuletzt, wieder}.
   Kapitel-Nummern wie in haus.html: 0 Wörter 1 Hören 2 Geführt 3 Selbst 4 Aussprache 5 Grammatik 6 Lesen 7 Spiel.
   ══════════════════════════════════════════════════════════════════ */
(function(w){
'use strict';
var MIN=[5,4,10,10,4,6,12,4];                       // Richtwerte, wie tuerWege() in haus.html
/* Leo, 24.12.2026, 18:52: „weg mit dem Schloss“. Sobald Konten und Zahlung stehen: ohne Abo [3] (Selbst sprechen, mit KI). Der Plan lässt es weg, zeigt nie ein Schloss. */
var NICHT_IM_PLAN=[];
var ZWECK={                                          // Lektionen zuerst · Kapitel im Mittelpunkt
 travel:{em:'✈️',lek:['cafe','restaurant','taxi','hotel','bahnhof','wegbeschreibung','einkaufen','arzt','wetter','familie'],kap:[0,1,2,3]},
 work:{em:'💼',lek:['cafe','wetter','bahnhof','hotel','restaurant','taxi','wegbeschreibung','familie','einkaufen','arzt'],kap:[0,1,2,3,5]},
 exam:{em:'📝',lek:null,kap:[0,5,1,2,6,3,4]},
 family:{em:'👪',lek:['familie','cafe','restaurant','wetter','einkaufen','arzt','wegbeschreibung','taxi','bahnhof','hotel'],kap:[0,1,2,3,4]},
 study:{em:'🎓',lek:['cafe','wegbeschreibung','einkaufen','bahnhof','arzt','restaurant','wetter','familie','taxi','hotel'],kap:[0,5,1,2,6,3]},
 interest:{em:'✨',lek:null,kap:[0,1,6,2,7]},
 daily:{em:'☕',lek:['einkaufen','cafe','arzt','wegbeschreibung','restaurant','wetter','familie','taxi','bahnhof','hotel'],kap:[0,1,2,3,7]}};
var PORT={bald:20,monate:60,kein:0};                 // ungefähr fünf Portionen in der Woche

var T={
de:{plan:'Dein Plan',fertig:'Fertig. Das ist dein Plan.',erste:'Deine erste Portion',naechste:'Deine nächste Portion',heute:'Heute',los:'Damit anfangen',warum:'Warum so?',lekt:'Deine Lektionen',aendern:'Etwas ändern',ansehen:'Deinen Plan ansehen',
 genug:'Schön. Das war’s für heute.',noch:'Noch eine Portion',wieder:'Schön, dass du da bist. Hier geht’s weiter.',
 min:function(n){return n+' Min.'},zeit:function(n){return n+' Minuten'},teil:function(a,b){return 'Teil '+a+' von '+b},q:['„','“'],und:' und ',
 termin:{bald:'In ein paar Wochen',monate:'In ein paar Monaten',kein:'Kein Termin'},zweck:{travel:'Reisen',work:'Arbeit',exam:'Prüfung',family:'Familie',study:'Studium',interest:'Neugier',daily:'Alltag'},
 grund:{travel:'Für deine Reise kommen Café, Taxi und Hotel früh dran. Und viel Hören und Sprechen.',work:'Für die Arbeit kommen Smalltalk und Unterwegssein früh dran.',exam:'Für die Prüfung gehören Grammatik und Lesen in jede Lektion.',family:'Für die Familie kommen Gespräche über Menschen und Essen ganz früh.',study:'Fürs Studium kommt mehr Grammatik und Lesen dazu.',interest:'Aus Neugier: viel Geschichte, viel Spiel.',daily:'Für den Alltag kommen Einkaufen, Café und Arzt früh dran.'},
 mehrere:function(l){return 'Du hast mehrere Ziele. Was für alle wichtig ist, kommt zuerst: '+l+'.'},ohne:'Ohne festes Ziel gehst du Lektion für Lektion.',geschichte:function(s){return 'In der Stufe '+s+' erzählt dein Kurs eine Geschichte. Darum bleibt die Reihenfolge.'},
 mitte:function(a,b){return 'Im Mittelpunkt: '+a+'. Warten kann: '+b+'.'},rest:'Jede Lektion beginnt mit dem, was du brauchst. Danach kommt der Rest.',ganz:'Du machst jede Lektion ganz.',nie:'Du verpasst nichts. Machst du Pause, geht es bei der nächsten Portion weiter.',
 bis:'Bis hierhin kommst du ungefähr bis zu deinem Termin, wenn du fünfmal die Woche eine Portion machst. Der Rest läuft dir nicht weg.',alles:'Das schaffst du ungefähr bis zu deinem Termin, wenn du fünfmal die Woche eine Portion machst.',
 frage:'Soll ich dir einen Plan machen?',frageS:'Drei kurze Fragen, dann weißt du jeden Tag, was dran ist.',ja:'Ja, gern',durch:function(s){return 'Du hast alles aus der Stufe '+s+' gemacht. Wie schön.'},weiter:function(s){return 'Weiter mit '+s}},
es:{plan:'Tu plan',fertig:'Listo. Este es tu plan.',erste:'Tu primera porción',naechste:'Tu próxima porción',heute:'Hoy',los:'Empezar con esto',warum:'¿Por qué así?',lekt:'Tus lecciones',aendern:'Cambiar algo',ansehen:'Ver tu plan',
 genug:'Qué bien. Por hoy ya está.',noch:'Una porción más',wieder:'Qué bueno que estás aquí. Seguimos por aquí.',
 min:function(n){return n+' min'},zeit:function(n){return n+' minutos'},teil:function(a,b){return 'parte '+a+' de '+b},q:['«','»'],und:' y ',
 termin:{bald:'En unas semanas',monate:'En unos meses',kein:'Sin fecha'},zweck:{travel:'Viajes',work:'Trabajo',exam:'Examen',family:'Familia',study:'Estudios',interest:'Curiosidad',daily:'Día a día'},
 grund:{travel:'Para tu viaje, el café, el taxi y el hotel llegan pronto. Y mucho escuchar y hablar.',work:'Para el trabajo, la charla y los trayectos llegan pronto.',exam:'Para el examen, cada lección lleva gramática y lectura.',family:'Para la familia, muy pronto hablas de personas y de comida.',study:'Para tus estudios hay más gramática y lectura.',interest:'Por curiosidad: muchas historias y mucho juego.',daily:'Para el día a día, las compras, el café y el médico llegan pronto.'},
 mehrere:function(l){return 'Tienes varias metas. Lo que sirve para todas va primero: '+l+'.'},ohne:'Sin una meta fija, vas lección por lección.',geschichte:function(s){return 'En la etapa '+s+' tu curso cuenta una historia. Por eso el orden no cambia.'},
 mitte:function(a,b){return 'En el centro: '+a+'. Puede esperar: '+b+'.'},rest:'Cada lección empieza con lo que necesitas. Después viene el resto.',ganz:'Haces cada lección completa.',nie:'No te pierdes nada. Si haces una pausa, sigues con la próxima porción.',
 bis:'Hasta aquí llegas más o menos antes de tu fecha, con cinco porciones por semana. Lo demás te espera.',alles:'Esto lo logras más o menos antes de tu fecha, con cinco porciones por semana.',
 frage:'¿Te hago un plan?',frageS:'Tres preguntas cortas y cada día sabes qué toca.',ja:'Sí, claro',durch:function(s){return 'Ya hiciste todo lo de la etapa '+s+'. Qué bonito.'},weiter:function(s){return 'Seguir con '+s}},
en:{plan:'Your plan',fertig:'Done. This is your plan.',erste:'Your first portion',naechste:'Your next portion',heute:'Today',los:'Start with this',warum:'Why this way?',lekt:'Your lessons',aendern:'Change something',ansehen:'See your plan',
 genug:'Lovely. That’s it for today.',noch:'One more portion',wieder:'Good to see you. This is where we carry on.',
 min:function(n){return n+' min'},zeit:function(n){return n+' minutes'},teil:function(a,b){return 'part '+a+' of '+b},q:['“','”'],und:' and ',
 termin:{bald:'In a few weeks',monate:'In a few months',kein:'No date'},zweck:{travel:'Travel',work:'Work',exam:'Exam',family:'Family',study:'Studies',interest:'Curiosity',daily:'Everyday life'},
 grund:{travel:'For your trip, café, taxi and hotel come early. With plenty of listening and speaking.',work:'For work, small talk and getting around come early.',exam:'For your exam, every lesson includes grammar and reading.',family:'For family, you talk about people and food very early.',study:'For your studies there is more grammar and reading.',interest:'Out of curiosity: plenty of stories, plenty of play.',daily:'For everyday life, shopping, café and doctor come early.'},
 mehrere:function(l){return 'You have several goals. What matters for all of them comes first: '+l+'.'},ohne:'With no fixed goal, you go lesson by lesson.',geschichte:function(s){return 'At the '+s+' stage your course tells a story, so the order stays.'},
 mitte:function(a,b){return 'In focus: '+a+'. This can wait: '+b+'.'},rest:'Every lesson starts with what you need. The rest comes after.',ganz:'You do every lesson in full.',nie:'You never miss anything. After a break, you carry on with the next portion.',
 bis:'This is roughly how far you get by your date with five portions a week. The rest will wait for you.',alles:'You can roughly manage this by your date with five portions a week.',
 frage:'Shall I make you a plan?',frageS:'Three short questions, and you know what’s next each day.',ja:'Yes, please',durch:function(s){return 'You’ve done everything at the '+s+' stage. How lovely.'},weiter:function(s){return 'On to '+s}},
el:{plan:'Το πλάνο σου',fertig:'Έτοιμο. Αυτό είναι το πλάνο σου.',erste:'Η πρώτη σου μερίδα',naechste:'Η επόμενη μερίδα σου',heute:'Σήμερα',los:'Ξεκίνα με αυτό',warum:'Γιατί έτσι;',lekt:'Τα μαθήματά σου',aendern:'Άλλαξε κάτι',ansehen:'Δες το πλάνο σου',
 genug:'Ωραία. Αυτό ήταν για σήμερα.',noch:'Άλλη μία μερίδα',wieder:'Χαίρομαι που είσαι εδώ. Συνεχίζουμε από εδώ.',
 min:function(n){return n+' λεπ.'},zeit:function(n){return n+' λεπτά'},teil:function(a,b){return 'μέρος '+a+' από '+b},q:['«','»'],und:' και ',
 termin:{bald:'Σε λίγες εβδομάδες',monate:'Σε λίγους μήνες',kein:'Χωρίς ημερομηνία'},zweck:{travel:'Ταξίδια',work:'Δουλειά',exam:'Εξετάσεις',family:'Οικογένεια',study:'Σπουδές',interest:'Περιέργεια',daily:'Καθημερινότητα'},
 grund:{travel:'Για το ταξίδι σου, το καφέ, το ταξί και το ξενοδοχείο έρχονται νωρίς. Και πολλή ακρόαση και ομιλία.',work:'Για τη δουλειά, οι μικρές κουβέντες και οι μετακινήσεις έρχονται νωρίς.',exam:'Για τις εξετάσεις, κάθε μάθημα έχει γραμματική και ανάγνωση.',family:'Για την οικογένεια, μιλάς πολύ νωρίς για ανθρώπους και φαγητό.',study:'Για τις σπουδές σου έχει περισσότερη γραμματική και ανάγνωση.',interest:'Από περιέργεια: πολλές ιστορίες, πολύ παιχνίδι.',daily:'Για την καθημερινότητα, τα ψώνια, το καφέ και ο γιατρός έρχονται νωρίς.'},
 mehrere:function(l){return 'Έχεις πολλούς στόχους. Ό,τι χρειάζεται για όλους έρχεται πρώτο: '+l+'.'},ohne:'Χωρίς συγκεκριμένο στόχο, πηγαίνεις μάθημα μάθημα.',geschichte:function(s){return 'Στο στάδιο '+s+' το μάθημά σου λέει μια ιστορία. Γι’ αυτό η σειρά μένει ίδια.'},
 mitte:function(a,b){return 'Στο επίκεντρο: '+a+'. Μπορεί να περιμένει: '+b+'.'},rest:'Κάθε μάθημα αρχίζει με αυτό που χρειάζεσαι. Μετά έρχεται το υπόλοιπο.',ganz:'Κάνεις κάθε μάθημα ολόκληρο.',nie:'Δεν χάνεις τίποτα. Αν κάνεις παύση, συνεχίζεις με την επόμενη μερίδα.',
 bis:'Ως εδώ φτάνεις περίπου μέχρι την ημερομηνία σου, με πέντε μερίδες την εβδομάδα. Τα υπόλοιπα σε περιμένουν.',alles:'Αυτό το προλαβαίνεις περίπου μέχρι την ημερομηνία σου, με πέντε μερίδες την εβδομάδα.',
 frage:'Να σου φτιάξω ένα πλάνο;',frageS:'Τρεις σύντομες ερωτήσεις και ξέρεις κάθε μέρα τι ακολουθεί.',ja:'Ναι, ευχαρίστως',durch:function(s){return 'Έκανες τα πάντα από το στάδιο '+s+'. Τι ωραία.'},weiter:function(s){return 'Συνέχεια με '+s}}
};

/* ── Regeln (rein, ohne Seite; auch in Node prüfbar) ── */
function reihenfolge(a,ids){       // Krone und Blüte (b1, b2) erzählen eine fortlaufende Geschichte: Reihenfolge bleibt
 if(a.stufe==='b1'||a.stufe==='b2')return ids.slice();
 var L=(a.zweck||[]).filter(function(z){return ZWECK[z]}).map(function(z){return ZWECK[z].lek||ids});
 function r(t){return L.reduce(function(s,l){var i=l.indexOf(t);return s+(i<0?99:i)},0)}
 var o=ids.slice().sort(function(x,y){return r(x)-r(y)||ids.indexOf(x)-ids.indexOf(y)});
 if(a.neu&&o.indexOf('cafe')>0){o.splice(o.indexOf('cafe'),1);o.unshift('cafe')}   // wer bei null anfängt, begrüßt und bestellt zuerst
 return o}
function kapitel(a){
 var da=[0,1,2,3,4,5,6,7].filter(function(k){return NICHT_IM_PLAN.indexOf(k)<0&&(a.gram||k!==5)}),z=(a.zweck||[]).filter(function(x){return ZWECK[x]}),kern=[];
 if(!z.length)kern=da.slice();
 z.forEach(function(x){ZWECK[x].kap.forEach(function(k){if(da.indexOf(k)>-1&&kern.indexOf(k)<0)kern.push(k)})});
 var frueh=z.indexOf('exam')>-1||z.indexOf('study')>-1?[0,5,1,2,6,3,4,7]:[0,1,2,3,4,5,6,7];
 kern.sort(function(x,y){return frueh.indexOf(x)-frueh.indexOf(y)});
 var andere=da.filter(function(k){return kern.indexOf(k)<0}),bald=a.termin==='bald';
 return{kern:kern,rest:bald?[]:andere,weg:bald?andere:[]}}
/* Alle Schritte in Reihenfolge. Was länger dauert als die Portion, wird geteilt (die Räume merken sich die Stelle). „weg“ kommt ganz am Schluss. */
function schritte(a,ids){var K=kapitel(a),L=reihenfolge(a,ids),A=[];
 function dazu(t,k){var n=Math.max(1,Math.round(MIN[k]/a.zeit+.2)),je=Math.round(MIN[k]/n);for(var i=1;i<=n;i++)A.push({t:t,k:k,i:i,n:n,m:je})}
 L.forEach(function(t){K.kern.concat(K.rest).forEach(function(k){dazu(t,k)})});
 L.forEach(function(t){K.weg.forEach(function(k){dazu(t,k)})});return A}
function portionen(A,zeit){var P=[],p=null;A.forEach(function(x){if(!p||p.m+x.m>zeit*1.2){p={m:0,x:[]};P.push(p)}p.x.push(x);p.m+=x.m});return P}
/* Welche Lektionen sind bis zum Termin mit dem Schwerpunkt durch? */
function bisTermin(a,ids,offen,rest){var K=kapitel(a),eins=K.kern.concat(K.rest),A=offen.filter(function(x){return eins.indexOf(x.k)>-1}),drin=portionen(A,a.zeit).slice(rest).reduce(function(m,p){p.x.forEach(function(x){m[x.t]=1});return m},{});
 return reihenfolge(a,ids).filter(function(t){return !drin[t]}).length}

/* ── Speicher ── */
function tag(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function tageSeit(t){return t?Math.round((new Date(tag())-new Date(t))/864e5):0}
function lies(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return{}}}
function schreib(d){try{localStorage.setItem('spikiu_plan',JSON.stringify(d))}catch(e){}}
function profil(){return lies('spikiu_user').profile||{}}
function angaben(stufe){var p=profil(),q=p.plan;if(!q||!MIN||!(q.zeit>0))return null;
 return{zweck:p.motivation||[],zeit:q.zeit,termin:PORT[q.termin]!=null?q.termin:'kein',neu:!!q.neu,seit:q.seit,stufe:stufe,gram:(p.zielsprache||'es')==='es'&&(p.muttersprache||'de')==='de'}}
function ordne(p){var a=p&&p.length?angaben(p[0].stufe):null;if(!a)return p;       // Mein Kurs zeigt die Lektionen in der Reihenfolge des Plans
 var o=reihenfolge(a,p.map(function(x){return x.id}));return p.slice().sort(function(x,y){return o.indexOf(x.id)-o.indexOf(y.id)})}
/* Stand: was ist offen, was ist heute dran */
function stand(p,neuePortion){var a=angaben(p[0].stufe);if(!a)return null;
 var kap=lies('spikiu_kapitel'),d=lies('spikiu_plan'),sig=[a.stufe,a.zweck,a.zeit,a.termin,a.gram,profil().zielsprache].join('|');
 if(d.sig!==sig)d={sig:sig,teile:{}};
 var fest={};p.forEach(function(x){if(x.status==='gesetzt')fest[x.id]=1});
 function gemacht(x){var key=a.stufe+'.'+x.t;return !!(fest[x.t]||(kap[key]||{})[x.k]||(d.teile[key+':'+x.k]||0)>=x.i)}
 var ids=p.map(function(x){return x.id}).filter(function(t){return !fest[t]}),alle=schritte(a,ids),offen=alle.filter(function(x){return !gemacht(x)});
 var h=d.heute,zu=h&&h.x.every(gemacht);
 if(d.zuletzt&&tageSeit(d.zuletzt)>=3)d.wieder=tag();
 if(!h||(zu&&(neuePortion||h.tag!==tag()))){var P=portionen(offen,a.zeit)[0];h=d.heute=P?{tag:tag(),x:P.x}:null;zu=false}
 else if(!zu&&h.tag!==tag())h.tag=tag();
 d.zuletzt=tag();schreib(d);
 return{a:a,d:d,ids:ids,offen:offen,heute:h,zu:zu,gemacht:gemacht,frisch:offen.length===alle.length&&!Object.keys(fest).length,wieder:d.wieder===tag()}}
function merke(x,s){var d=s.d,key=s.a.stufe+'.'+x.t;if(x.i>=x.n)w.ihKapMerke(key,x.k);else{d.teile[key+':'+x.k]=Math.max(x.i,d.teile[key+':'+x.k]||0);schreib(d)}}

/* ── Anzeige (nutzt die Helfer von haus.html) ── */
function t(){return T[w.spikiuFuehrung.muttersprache()]||T.de}
function el(tg,c,txt){var e=document.createElement(tg);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
function kapName(k){return w.IT().kap[k][0]}
function lekName(p,id){for(var i=0;i<p.length;i++)if(p[i].id===id)return p[i].titel;return id}
function liste(l,u){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+u+l[l.length-1]}
function stufenName(s){return w.stufenName(s)}
function stufenWort(s){return stufenName(s).replace(/^[^\p{L}]+/u,'')}       // im Satz ohne Bildchen
function karte(p,s,titel,tipp){var b=el('div','pl-portion'),h=el('h2','',titel),m=0;s.heute.x.forEach(function(x){m+=x.m});h.appendChild(el('span','',t().min(m)));b.appendChild(h);
 s.heute.x.forEach(function(x){var da=s.gemacht(x),r=el(tipp?'button':'div','pl-schritt'+(tipp&&da?' da':''));
  if(tipp){var i=el('i','',da?'✓':'');i.setAttribute('aria-hidden','true');r.appendChild(i);r.type='button';
   r.onclick=function(){for(var j=0;j<p.length;j++)if(p[j].id===x.t){var z=w.ihKapZiel(p[j],x.k);if(!z)return;merke(x,s);location.href=z;return}}}
  var c=el('span','',kapName(x.k)+(x.n>1?', '+t().teil(x.i,x.n):''));c.appendChild(el('small','',lekName(p,x.t)));r.appendChild(c);r.appendChild(el('b','',t().min(x.m)));b.appendChild(r)});
 return b}
/* Oben in „Mein Kurs“. Gibt zurück: {satz, id} für Spikius Zeile und die markierte Lektion. */
function kursSatz(p){var s=stand(p);return s?(s.heute&&s.zu?t().genug:s.wieder&&s.heute?t().wieder:null):null}
function kursKarte(p,wohin){var s=stand(p),b;
 if(!s){b=el('div','pl-portion');b.appendChild(el('h2','',t().frage));b.appendChild(el('p','pl-p',t().frageS));var j=el('button','pl-haupt',t().ja);j.onclick=function(){location.href='assessment.html?plan=1'};b.appendChild(j);wohin.appendChild(b);return null}
 if(!s.heute){var D=w.SpikiuLernpfad,f=D&&D.stufen[D.stufen.indexOf(s.a.stufe)+1];b=el('div','pl-portion');b.appendChild(el('h2','',t().durch(stufenWort(s.a.stufe))));
  if(f&&D.themen.some(function(x){return D.gefuellt(f,x.id)})){var g=el('button','pl-haupt',t().weiter(stufenWort(f)));g.onclick=function(){w.SpikiuPfad.setzeStufe(f);w.loadRoom('start')};b.appendChild(g)}wohin.appendChild(b);return null}
 b=karte(p,s,t().heute,true);
 if(s.zu&&s.offen.length){var n=el('button','pl-haupt',t().noch);n.onclick=function(){stand(p,true);w.loadRoom('start')};b.appendChild(n)}
 var v=el('button','pl-still',t().ansehen+' ›');v.onclick=function(){w.loadRoom('plan')};b.appendChild(v);wohin.appendChild(b);
 var x=s.heute.x.filter(function(y){return !s.gemacht(y)})[0]||s.offen[0];return x?x.t:null}
/* Die Seite „Dein Plan“ */
function seite(p,wohin){var s=stand(p);if(!s||!s.heute)return false;var a=s.a,K=kapitel(a),q=t(),zw=a.zweck.filter(function(z){return ZWECK[z]}),L=reihenfolge(a,p.map(function(x){return x.id})),G=[],i;
 w.kopf('Spikiu',q.plan,function(){w.loadRoom('start')});w.stSagt(s.frisch?q.fertig:q.plan+'.',2);
 var f=el('div','pl-fuer');[stufenName(a.stufe)].concat(zw.map(function(z){return q.zweck[z]}),[q.zeit(a.zeit),q.termin[a.termin]]).forEach(function(x){f.appendChild(el('span','',x))});wohin.appendChild(f);
 wohin.appendChild(karte(p,s,s.frisch?q.erste:q.naechste,false));
 var los=el('button','pl-haupt',q.los);los.onclick=function(){w.loadRoom('start')};wohin.appendChild(los);
 if(a.stufe==='b1'||a.stufe==='b2')G.push(['📖',q.geschichte(stufenWort(a.stufe))]);
 else if(zw.length===1)G.push([ZWECK[zw[0]].em,q.grund[zw[0]]]);
 else if(zw.length)G.push([ZWECK[zw[0]].em,q.mehrere(liste(L.slice(0,3).map(function(x){return q.q[0]+lekName(p,x)+q.q[1]}),q.und))]);
 else G.push(['🧭',q.ohne]);
 G.push(['🎯',K.weg.length?q.mitte(liste(K.kern.map(kapName),q.und),liste(K.weg.map(kapName),q.und)):K.rest.length?q.rest:q.ganz]);G.push(['🌿',q.nie]);
 var b=el('div','kr-blatt pl-warum');b.appendChild(el('h2','',q.warum));G.forEach(function(g){var r=el('p','pl-p');r.appendChild(el('span','',g[0]));r.appendChild(el('span','',g[1]));b.appendChild(r)});wohin.appendChild(b);
 var c=el('div','kr-blatt');c.appendChild(el('h2','',q.lekt));
 var rest=PORT[a.termin]?PORT[a.termin]-Math.floor(tageSeit(a.seit)*5/7):0,drin=rest>0?bisTermin(a,p.map(function(x){return x.id}),s.offen,rest):0;
 L.forEach(function(id,n){if(rest>0&&n===drin)c.appendChild(el('div','kr-note pl-grenze',q.bis));
  var r=el('div','kr-ix'+(rest>0&&n>=drin?' zu':''));r.appendChild(el('span','nr',n+1));var x=el('span','tx');x.appendChild(el('span','tt',lekName(p,id)));if(w.bkZiel()==='es'&&w.IH_ES[id]){var e=el('span','es',w.IH_ES[id]);e.lang='es';x.appendChild(e)}r.appendChild(x);c.appendChild(r)});
 if(rest>0&&drin>=L.length)c.appendChild(el('div','kr-note pl-grenze',q.alles));
 wohin.appendChild(c);var an=el('button','pl-still',q.aendern);an.onclick=function(){location.href='assessment.html?plan=1'};wohin.appendChild(an);return true}

w.spikiuPlan={ordne:ordne,satz:kursSatz,karte:kursKarte,seite:seite,_regeln:{reihenfolge:reihenfolge,kapitel:kapitel,schritte:schritte,portionen:portionen,bisTermin:bisTermin,ZWECK:ZWECK,T:T}};
if(typeof document!=='undefined'){var st=document.createElement('style');st.textContent=
'.pl-portion{background:#c9ecd9;border-radius:24px;padding:1rem;display:grid;gap:.55rem;margin:0 0 1rem}.pl-portion h2{font:900 1.15rem/1.25 Nunito,sans-serif;margin:0;display:flex;justify-content:space-between;gap:.7rem}.pl-portion h2 span{color:#1f6b4b;white-space:nowrap}'
+'.pl-schritt{display:flex;align-items:center;gap:.75rem;width:100%;text-align:left;background:#fff;border:0;border-radius:16px;padding:.6rem .85rem;min-height:58px;font:800 1rem/1.25 Nunito,sans-serif;color:#15163a}button.pl-schritt{cursor:pointer}.pl-schritt>span{flex:1;min-width:0}.pl-schritt small{display:block;color:#56626b;font:700 .88rem/1.3 Nunito,sans-serif}.pl-schritt>b{color:#56626b;font-size:.9rem;white-space:nowrap}'
+'.pl-schritt i{flex:none;width:26px;height:26px;border-radius:50%;border:2.5px solid #cfe3d7;display:grid;place-items:center;font-style:normal;font-size:.85rem;color:#fff}.pl-schritt.da i{background:#1f6b4b;border-color:#1f6b4b}'
+'.pl-haupt{display:block;width:100%;min-height:54px;border:0;border-radius:18px;background:#ffd24a;color:#15163a;font:900 1.05rem Nunito,sans-serif;cursor:pointer;margin:0 0 1rem}.pl-portion .pl-haupt{margin:0}.pl-still{display:block;width:100%;min-height:44px;border:0;background:none;color:#3d5a4c;font:800 .95rem Nunito,sans-serif;cursor:pointer}'
+'.pl-p{margin:0;font:700 1rem/1.4 Nunito,sans-serif}.pl-warum .pl-p{display:grid;grid-template-columns:1.7rem 1fr;gap:.4rem;margin-top:.6rem}.kr-blatt.pl-warum{margin:0 0 1rem}.pl-fuer{display:flex;flex-wrap:wrap;gap:.4rem;justify-content:center;margin:0 0 1rem}.pl-fuer span{background:#fff;border:1.5px solid #cfe3d7;border-radius:999px;padding:.3rem .8rem;font:800 .9rem Nunito,sans-serif}.pl-grenze{border-top:1.5px dashed #cfe3d7;margin:.5rem 0;padding-top:.6rem;font-size:.88rem!important}';
document.head.appendChild(st)}
if(typeof module!=='undefined')module.exports=w.spikiuPlan;
})(typeof window!=='undefined'?window:globalThis);
