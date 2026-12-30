/* SPIKIU · KURS GRIECHISCH · DIE WEITEREN LEKTIONEN (31.12.2026) — nach „Im Café“ (kurs-el-daten.js). Regeln: KURS-SPRACHEN.md, Stand: KURS-EL.md
   Anders als im Spanischen steht hier der ganze Inhalt der Lektion (Karten, Gespräch, Text, Schreibaufgabe), gestützt auf lernpfad-daten-el.js, aber so vereinfacht,
   dass Schreiben und Sprechen nur verlangen, was vorher auf einer Karte war (Regel 0). lernpfad-daten-el.js bleibt unberührt.
   Prüfen: node kurs-el-pruefen.js  und  node scripts/kurs-hilfe-pruefen.js --sprache=el */
(function(w){
'use strict';
/* Kleine Wörter für alle Lektionen. Steht ein Wort auch bei der Lektion, gilt die Antwort der Lektion. */
const IMMER={
 'ο':['der','*Ο* (o) heißt „der“. Merk es dir immer mit dem Wort zusammen.'],'η':['die','*Η* (i) heißt „die“. Merk es dir immer mit dem Wort zusammen.'],'το':['das','*Το* (to) heißt „das“. Merk es dir immer mit dem Wort zusammen.'],
 'οι':['die','*Οι* (i) heißt „die“, wenn es mehrere sind.'],'τα':['die','*Τα* (ta) heißt „die“, wenn es mehrere sind.'],'τον':['den','*Τον* (ton) heißt „den“ oder „ihn“.'],'την':['die','*Την* (tin) heißt „die“ oder „sie“, wenn du etwas mit ihr machst.'],'τη':['die','*Τη* (ti) ist dasselbe wie *την*.'],'τις':['die','*Τις* (tis) heißt „die“, wenn es mehrere sind.'],'του':['von dem, sein','*Του* (tu) heißt „von dem“ oder „sein“.'],'της':['von der, ihr','*Της* (tis) heißt „von der“ oder „ihr“.'],
 'ένα':['ein','*Ένα* (éna) heißt „ein“ bei Wörtern mit *το*. Es heißt auch „eins“.'],'έναν':['einen','*Έναν* (énan) heißt „einen“ bei Wörtern mit *ο*.'],'ένας':['ein','*Ένας* (énas) heißt „ein“ bei Wörtern mit *ο*.'],'μια':['eine','*Μια* (mja) heißt „eine“ bei Wörtern mit *η*.'],
 'και':['und','*Και* (ke) heißt „und“ oder „auch“.'],'ή':['oder','*Ή* (i) heißt „oder“.'],'με':['mit','*Με* (me) heißt „mit“.'],'χωρίς':['ohne','*Χωρίς* (chorís) heißt „ohne“.'],'για':['für','*Για* (ja) heißt „für“.'],'σε':['in, zu','*Σε* (se) heißt „in“, „an“ oder „zu“.'],'στο':['im, zum','*Στο* (sto) ist *σε* und *το* zusammen: „im“ oder „zum“.'],'στη':['in der, zur','*Στη* (sti) ist *σε* und *τη* zusammen: „in der“ oder „zur“.'],'στην':['in der, zur','*Στην* (stin) ist *σε* und *την* zusammen: „in der“ oder „zur“.'],'στον':['im, zum','*Στον* (ston) ist *σε* und *τον* zusammen: „im“ oder „zum“.'],'από':['von, seit','*Από* (apó) heißt „von“, „aus“ oder „seit“.'],
 'ναι':['ja','*Ναι* (ne) heißt „ja“.'],'όχι':['nein','*Όχι* (óchi) heißt „nein“.'],'δεν':['nicht','*Δεν* (den) heißt „nicht“. Es steht vor dem Tunwort.'],'να':['zu','*Να* (na) verbindet zwei Tunwörter: *θέλω να πληρώσω*, ich möchte zahlen.'],'θα':['werden','*Θα* (tha) zeigt, dass etwas gleich oder später passiert.'],
 'είναι':['ist, sind','*Είναι* (íne) heißt „ist“ oder „sind“.'],'έχω':['ich habe','*Έχω* (écho) heißt „ich habe“.'],'έχει':['er hat, es gibt','*Έχει* (échi) heißt „er hat“, „sie hat“ oder „es gibt“.'],'έχετε':['Sie haben','*Έχετε* (échete) heißt „Sie haben“.'],
 'παρακαλώ':['bitte','*Παρακαλώ* (parakaló) heißt „bitte“.'],'ευχαριστώ':['danke','*Ευχαριστώ* (efcharistó) heißt „danke“.'],'καλημέρα':['guten Morgen','*Καλημέρα* (kaliméra) heißt „guten Morgen“ oder „guten Tag“.'],'καλησπέρα':['guten Abend','*Καλησπέρα* (kalispéra) heißt „guten Abend“. Man sagt es schon am Nachmittag.'],'ορίστε':['bitte schön','*Ορίστε* (oríste) sagst du, wenn du jemandem etwas gibst.'],
 'τι':['was','*Τι* (ti) heißt „was“.'],'πού':['wo, wohin','*Πού* (pu) heißt „wo“ oder „wohin“.'],'πόσο':['wie viel','*Πόσο* (pósso) heißt „wie viel“.'],'σας':['Ihr, Ihnen','*Σας* (sas) heißt „Ihr“ oder „Ihnen“.'],'σου':['dein, dir','*Σου* (su) heißt „dein“ oder „dir“.'],'μου':['mein, mir','*Μου* (mu) heißt „mein“ oder „mir“.'],'μας':['unser, uns','*Μας* (mas) heißt „unser“ oder „uns“.'],
 'ευρώ':['Euro','*Ευρώ* (ewró) heißt „Euro“. Es bleibt immer gleich.'],'πολύ':['sehr, viel','*Πολύ* (polí) heißt „sehr“ oder „viel“.'],'εδώ':['hier','*Εδώ* (edó) heißt „hier“.'],
 'δύο':['zwei','*Δύο* (dío) heißt „zwei“.'],'τρία':['drei','*Τρία* (tría) heißt „drei“.'],'πέντε':['fünf','*Πέντε* (pénde) heißt „fünf“.'],'εφτά':['sieben','*Εφτά* (eftá) heißt „sieben“.'],'δέκα':['zehn','*Δέκα* (déka) heißt „zehn“.']
};
const D=w.KursDaten,L=w.SpikiuLernpfadEL,vorher=L.station.bind(L),LEKTION={},NEU=z=>z+'\u200b',UMSCHRIFT=new Set(['restaurant','einkaufen']);
L.station=(stufe,t)=>LEKTION[t]||vorher(stufe,t);
const E_BILD=['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Bild leuchtet.'],E_WORT=['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und die richtige Antwort leuchtet.'],
 SCHNELL=['Das ging mir zu schnell','Tipp auf „Hilf mir“. Dann hörst du alles noch einmal und kannst mitlesen.'],GENAU=['Muss es genau so heißen?','Nein. Es gibt oft mehrere gute Sätze. Wichtig ist, dass man dich versteht.'],KLANG=['Was höre ich da?','Ein ganzes Wort, in dem der Klang vorkommt. Es steht unten auf der Karte.'];
const auf19=Z=>Z.map((z,i)=>i<Z.length-1?z+'\u200b'.repeat(Math.max(0,19-z.length)):z).join(' '); /* so bricht der Motor die Handschrift genau an diesen Stellen um */
const klein=t=>t.length>15?';font-size:15px':'',mitUmschrift=(tr,de)=>`<span style="color:#0f6079;font-weight:800${klein(tr)}">${tr}</span><br><span style="${klein(de).slice(1)}">${de}</span>`;
function stunde(t,o){
 const TR=o.trennen||{},T=k=>t+'-'+k,W=o.karten.map(k=>k.w),alle=W.flat(),mitU=UMSCHRIFT.has(t);
 Object.entries(o.sagt).forEach(([k,v])=>D.spikiu[T(k)]=v);
 const S={wortschatz:alle.map(([z,,,,de])=>({z,na:{de}})),dialog:{zeilen:o.dialog.slice(0,6).map(([z,de],i)=>({wer:i%2?'lerner':'spikiu',z,na:{de}}))},abrundung:{wer:'spikiu',z:o.dialog[6][0],na:{de:o.dialog[6][1]}},
  lesetext:{z:o.text.map(x=>x[0]).join(' '),na:{de:o.text.map(x=>x[1]).join(' ')},optionen:o.antworten.map(([de,r])=>({na:{de},richtig:!!r}))},schreibaufgabe:{muster:auf19(o.muster)}};
 const klang=(o.klang||[]).map(([z,,,de])=>({z,na:{de}})),nur=mitU?alle.map(([z,,,u,de])=>({z:NEU(z),na:{de:mitUmschrift(u,de)}})):[],zusatz=[...klang,...nur,...Object.entries(TR).map(([z,x])=>({z:x,na:S.wortschatz.filter(y=>y.z===z)[0].na}))];
 Object.defineProperty(S.wortschatz,'find',{value:f=>Array.prototype.find.call(S.wortschatz,f)||zusatz.find(f)});LEKTION[t]=S;
 D.wort[t]=Object.fromEntries([...alle.flatMap(([z,ton,b])=>[[z,[b,ton]],[NEU(z),[b,ton]],[TR[z]||z,[b,ton]]]),...(o.klang||[]).map(([z,ton])=>[z,['b_'+ton,ton]])]);
 (o.klang||[]).forEach(([z,ton])=>D.schrift.buchstaben[ton]=[z.toUpperCase().normalize('NFD').replace(/\u0301/g,'').normalize('NFC'),'neu',null]);
 D.stimmen[t]=o.stimmen;D.aufnahme[t]={satz:o.satz.join(' '),f1:o.wahl[0][2],f2:o.wahl[1][2]};
 const P=[],N=[],neu=(k,...s)=>{N.push(k);P.push(s)};
 if(klang.length)neu('klang','l','karten',{sagt:o.sagt.klang?T('klang'):'buchstaben-b6',woerter:klang.map(x=>x.z)});
 const MISCH=[[1,3,0,2],[3,0,2,1],[2,0,3,1]];
 o.karten.forEach((k,i)=>{const z=k.w.map(x=>x[0]);if(k.sagt)D.spikiu[T('k'+(i+1))]=k.sagt;
  neu('k'+(i+1),'w','karten',{sagt:k.sagt?T('k'+(i+1)):i?'w3':'w1',woerter:mitU?z.map(NEU):z.map(y=>TR[y]||y)});
  neu('a'+(i+1),'w','kopf',{sagt:k.kopf==='bedeutung'?'w6':'w2',...(k.kopf==='bedeutung'?{bedeutung:true}:{}),woerter:z,fragt:MISCH[(i+t.length)%3].map(j=>z[j])})});
 neu('h','h','dialog',{sagt:T('h1'),ort:o.ort,er:o.er,gast:o.gast,ton:['k1','g1','k2','g2','k3','g3','k4'],bilder:o.hoeren});
 neu('blatt','s','blatt',{sagt:'s1',zeilen:o.satz,ton:'satz'});neu('selbst','s','selbst',{sagt:T('s2'),danach:'s3',bild:o.bild,ton:'muster'});
 neu('reiter','g','reiter',{sagt:T('g1'),reiter:o.reiter.map((r,i)=>[...r,'r'+(i+1)])});
 o.wahl.forEach(([oben,opt],i)=>neu('wahl'+(i+1),'g','wahl',{sagt:T('g'+(i+2)),oben,opt,ton:'f'+(i+1)}));
 neu('lesen','l','lesen',{sagt:'l1',ton:o.text.map((_,i)=>'t'+(i+1))});neu('frage','l','lesefrage',{sagt:T('l2')});
 neu('sprechen','p','gespraech',{ort:o.ort,er:o.er,sagt:[T('p1'),T('p2'),T('p3'),o.sagt.p4?T('p4'):'cafe-p4'],ton:['k1','du1','k2','du2','k3','du3','k4'],falsch:o.falsch,tisch:o.tisch||[]});
 D.seiten[t]=P;
 D.fragen[t]=N.map((k,i)=>[...(o.fragen[k]||[]),...(k==='klang'?[KLANG]:k[0]==='a'?[P[i][2].bedeutung?E_WORT:E_BILD]:k==='h'?[SCHNELL]:k==='selbst'?[GENAU]:[])]);
 D.glossar[t]={...Object.fromEntries((o.klang||[]).map(([z,ton,,,a])=>[z,[z,a,ton]])),...Object.fromEntries(alle.map(([z,,,u,de,extra])=>[z,`*${z[0].toUpperCase()+z.slice(1)}* (${u}) heißt „${de}“.${extra?' '+extra:''}`])),...o.glossar};
 D.aufnahmeKlang=D.aufnahmeKlang||[];(o.klang||[]).forEach(([,ton,hoer])=>D.aufnahmeKlang.push([t+'-'+ton,'el','F2',hoer]))}
D.glossar.immer=IMMER;

/* ═══ 3 · IN DER TAVERNE ═══ */
stunde('restaurant',{ort:'rest',er:'kellnerin',gast:'lukas',stimmen:{er:'F1',gast:'M4',wort:'F2',lesen:'M3'},bild:'elmusakaswein',
 klang:[['οι','oi','φίλοι','i: φίλοι','*οι* klingt wie i. Du hörst *φίλοι*, das heißt „Freunde“.']],
 karten:[
  {kopf:'bild',w:[['ένα τραπέζι','trapesi','mesa','éna trapési','ein Tisch','„Der Tisch“ heißt *το τραπέζι* (to trapési).'],['ο κατάλογος','katalogos','carta','o katálogos','die Speisekarte'],['ορίστε','oriste','hinstellen','oríste','bitte schön','Du sagst es, wenn du jemandem etwas gibst.'],['η ταβέρνα','taverna','eltaverne','i tawérna','die Taverne','Ein einfaches griechisches Restaurant.']]},
  {kopf:'bild',w:[['ο μουσακάς','musakas','elmusakas','o mussakás','das Moussaka','Das ist ein Auflauf mit Auberginen, Hackfleisch und heller Soße. Auf Griechisch heißt es *ο*, also „der“.'],['η σαλάτα','salata','salat','i saláta','der Salat'],['το ψάρι','psari','pescado','to psári','der Fisch'],['το κρασί','krasi','elwein','to krassí','der Wein']]},
  {kopf:'bedeutung',sagt:'So kommst du in der Taverne an. Hör zu und sprich nach.',w:[['καλησπέρα','kalispera','elabend','kalispéra','guten Abend','Man sagt es schon am Nachmittag.'],['για δύο','jadio','fuerzwei','ja dío','für zwei','*Δύο* (dío) heißt „zwei“. *Ένα τραπέζι για δύο*: ein Tisch für zwei.'],['έχετε κρασί;','echetekrasi','elhabensie','échete krassí','Haben Sie Wein?','*Έχετε* (échete) heißt „Sie haben“ oder „haben Sie“.'],['ψωμί και κρασί','psomikrasi','elbrotwein','psomí ke krassí','Brot und Wein','*Και* (ke) heißt „und“.']]},
  {kopf:'bild',sagt:'So bestellst du, und so bittest du um die Rechnung.',w:[['έναν μουσακά','enanmusaka','elmusakas','énan mussaká','ein Moussaka','Beim Bestellen fällt das *ς* am Ende weg.'],['μία σαλάτα','miasalata','salat','mía saláta','einen Salat'],['ένα κρασί','enakrasi','elwein','éna krassí','einen Wein'],['τον λογαριασμό','tonlogarjasmo','cuenta','ton logarjasmó','die Rechnung','So sagst du es, wenn du sie haben möchtest: *Τον λογαριασμό, παρακαλώ.*']]} ],
 dialog:[['Καλησπέρα σας!','Guten Abend!'],
  ['Καλησπέρα! Ένα τραπέζι για δύο, παρακαλώ.','Guten Abend! Einen Tisch für zwei, bitte.'],
  ['Ελάτε! Ορίστε ο κατάλογος.','Kommen Sie! Hier ist die Speisekarte.'],
  ['Ευχαριστώ. Έχετε μουσακά;','Danke. Haben Sie Moussaka?'],
  ['Ναι, έχουμε μουσακά και ψάρι.','Ja, wir haben Moussaka und Fisch.'],
  ['Έναν μουσακά και ένα κρασί, παρακαλώ.','Ein Moussaka und einen Wein, bitte.'],
  ['Αμέσως! Ορίστε, ψωμί και νερό.','Kommt sofort! Bitte schön, Brot und Wasser.']],
 text:[['Δύο φίλοι πάνε σε μία ταβέρνα.','Zwei Freunde gehen in eine Taverne.'],['Θέλουν ένα τραπέζι για δύο.','Sie möchten einen Tisch für zwei.'],['Ο Νίκος παίρνει έναν μουσακά.','Nikos nimmt ein Moussaka.'],['Η Ελένη παίρνει ψάρι και μία σαλάτα.','Eleni nimmt Fisch und einen Salat.']],
 antworten:[['Nikos',0],['Eleni',1]],
 hoeren:[['elfischwein',0,'Fisch und Wein'],['elmusakassalat',0,'Moussaka und Salat'],['elmusakaswein',1,'Moussaka und Wein']],
 satz:['Ένα','τραπέζι','για δύο,','παρακαλώ.'],
 muster:['Έναν μουσακά','και ένα κρασί,','παρακαλώ.','Τον λογαριασμό,','παρακαλώ.'],
 reiter:[['ένα<br>μία','ένα κρασί<br>μία σαλάτα','<b>ένα</b> steht bei Wörtern mit <b>το</b>, <b>μία</b> bei Wörtern mit <b>η</b>. Beides heißt „ein“ oder „eine“.'],
  ['ο<br>τον','ο κατάλογος<br>τον κατάλογο','Wenn du etwas haben möchtest, wird <b>ο</b> zu <b>τον</b>: <b>τον κατάλογο</b>. Das <b>ς</b> am Ende fällt weg.'],
  ['έχετε','έχετε κρασί;<br>έχετε ψωμί;','<b>έχετε</b> heißt „Sie haben“. Mit <b>;</b> am Ende ist es eine Frage: Haben Sie …?']],
 wahl:[['Θέλω <em>…</em> σαλάτα.',[['ένα',0],['μία',1]],'Θέλω μία σαλάτα.'],['<em>…</em> λογαριασμό, παρακαλώ.',[['Τον',1],['Ο',0]],'Τον λογαριασμό, παρακαλώ.']],
 falsch:['Έναν μουσακά, παρακαλώ.','Τον λογαριασμό, παρακαλώ.','Ένα τραπέζι για δύο, παρακαλώ.'],
 tisch:[null,'carta','carta','pan'],
 sagt:{h1:'Ein Mann ist in der Taverne. Hör gut zu. Was bestellt er?',s2:'Bestell Moussaka und Wein. Bitte danach um die Rechnung.',g1:'Drei kleine Helfer aus der Taverne. Blättere mit den Reitern.',g2:'Du möchtest einen Salat. Welches Wort passt?',g3:'Du bittest um die Rechnung. Welches Wort passt?',l2:'Wer nimmt den Fisch?',p1:'Grüß zurück und bitte um einen Tisch für zwei.',p2:'Sie gibt dir die Karte. Bedank dich und frag nach Moussaka.',p3:'Es gibt Moussaka und Fisch. Bestell Moussaka und Wein.'},
 fragen:{
  klang:[['Noch ein i?','Ja. *ι*, *η*, *υ*, *ει* und *οι* klingen heute alle gleich. Beim Lesen sprichst du einfach i.','oi']],
  k1:[['Warum ένα τραπέζι?','*Ένα* heißt „ein“ bei Wörtern mit *το*. „Der Tisch“ heißt *το τραπέζι*.','trapesi'],['Was ist ein κατάλογος?','Du kennst das Wort aus „Katalog“. In der Taverne ist es die Speisekarte.','katalogos'],['Heißt ορίστε auch bitte?','Ja, aber nur beim Geben: „bitte schön“. Wenn du etwas möchtest, sagst du *παρακαλώ*.','oriste']],
  a1:[['Wie merke ich mir κατάλογος?','Denk an „Katalog“: *Ο κατάλογος* zeigt dir, was es gibt.','katalogos']],
  k2:[['Was ist in der Salata?','Oft Tomaten, Gurken, Zwiebeln, Oliven und Fetakäse. Das ist der griechische Bauernsalat.','salata'],['Wie spreche ich ψάρι?','Das *ψ* klingt wie ps: *ψάρι*.','psari']],
  k3:[['Muss ich das Brot bezahlen?','Oft kostet es einen kleinen Betrag. Er steht dann auf der Rechnung.','psomikrasi'],['Wann sage ich καλησπέρα?','Am Nachmittag und am Abend, wenn du ankommst.','kalispera'],['Was heißt δύο?','„Zwei“. *Για δύο* (ja dío) heißt „für zwei“.','jadio'],['Was ist das ; am Ende?','Das griechische Fragezeichen.','echetekrasi']],
  a4:[['Speisekarte oder Rechnung?','*Ο κατάλογος* ist die Karte am Anfang, *ο λογαριασμός* ist die Rechnung am Ende.','tonlogarjasmo']],
  k4:[['Warum έναν, μία, ένα?','*Έναν* steht bei Wörtern mit *ο*, *μία* bei Wörtern mit *η*, *ένα* bei Wörtern mit *το*.','miasalata'],['Warum μουσακά ohne ς?','Du bestellst „ein Moussaka“. Dann fällt das *ς* am Ende weg, wie bei *έναν καφέ*.','enanmusaka']],
  h:[['Was heißt έχουμε?','„Wir haben“. Die Kellnerin sagt, was es heute gibt.','k3']],
  blatt:[['Was heißt για δύο?','„Für zwei“. Du sagst damit, wie viele ihr seid.','jadio']],
  selbst:[['Welche Wörter brauche ich?','*Έναν μουσακά*, *και*, *ένα κρασί*, *παρακαλώ* und *τον λογαριασμό*.']],
  reiter:[['Und wann sage ich έναν?','Bei Wörtern mit *ο*, wenn du etwas bestellst: *έναν μουσακά*, *έναν καφέ*.','enanmusaka'],['Ist έχετε höflich?','Ja. So sprichst du mit Menschen, die du siezt.','r3']],
  wahl1:[['Warum nicht ένα?','Es heißt *η σαλάτα*. Bei Wörtern mit *η* sagst du *μία*.','f1']],
  wahl2:[['Warum nicht ο?','Du möchtest die Rechnung haben. Dann wird *ο* zu *τον*: *τον λογαριασμό*.','f2']],
  lesen:[['Was heißt παίρνει?','„Er nimmt“ oder „sie nimmt“. In der Taverne heißt es: Das bestellt er.','t3'],['Warum ο Νίκος, η Ελένη?','Wenn du über jemanden sprichst, steht vor dem Namen „der“ oder „die“.','t4']],
  frage:[['Wo steht die Antwort?','Such das Wort *ψάρι*. Davor steht der Name.','t4']],
  sprechen:[['Was heißt ελάτε?','„Kommen Sie!“ So bittet sie dich herein.','k2'],['Was heißt αμέσως?','„Sofort“. Das hörst du oft, wenn du bestellst.','k4'],['Kommt am Ende noch etwas?','In vielen Tavernen bekommst du einen kleinen Nachtisch geschenkt. Sag einfach *ευχαριστώ*.']]},
 glossar:{
  'τραπέζι':['Tisch','*Το τραπέζι* (to trapési) heißt „der Tisch“.','trapesi'],'κατάλογος':['Speisekarte','*Ο κατάλογος* (o katálogos) heißt „die Speisekarte“.','katalogos'],'ψωμί':['Brot','*Το ψωμί* (to psomí) heißt „das Brot“.','psomikrasi'],'λογαριασμός':['Rechnung','*Ο λογαριασμός* (o logarjasmós) heißt „die Rechnung“.','tonlogarjasmo'],'λογαριασμό':['Rechnung','*Τον λογαριασμό, παρακαλώ* (ton logarjasmó, parakaló) heißt „Die Rechnung, bitte“.','tonlogarjasmo'],
  'μουσακάς':['Moussaka','*Ο μουσακάς* (o mussakás) ist ein Auflauf mit Auberginen, Hackfleisch und heller Soße.','musakas'],'μουσακά':['Moussaka','*Έναν μουσακά* (énan mussaká) heißt „ein Moussaka“. Beim Bestellen fällt das *ς* weg.','enanmusaka'],'σαλάτα':['Salat','*Η σαλάτα* (i saláta) heißt „der Salat“.','salata'],'ψάρι':['Fisch','*Το ψάρι* (to psári) heißt „der Fisch“.','psari'],'κρασί':['Wein','*Το κρασί* (to krassí) heißt „der Wein“.','krasi'],
  'μία':['eine','*Μία* (mía) heißt „eine“ und steht bei Wörtern mit *η*: *μία σαλάτα*.','miasalata'],'δύο':['zwei','*Δύο* (dío) heißt „zwei“: *για δύο*, für zwei.','jadio'],'έχετε':['Sie haben','*Έχετε* (échete) heißt „Sie haben“. Als Frage: *Έχετε κρασί;*','echetekrasi'],'και':['und','*Και* (ke) heißt „und“: *ψωμί και κρασί*.','psomikrasi'],'καλησπέρα':'*Καλησπέρα* (kalispéra) heißt „guten Abend“. Man sagt es schon am Nachmittag.',
  'ελάτε':['kommen Sie','*Ελάτε!* (eláte) heißt „Kommen Sie!“.','k2'],'έχουμε':['wir haben','*Έχουμε* (échume) heißt „wir haben“.','k3'],'αμέσως':['sofort','*Αμέσως* (améssos) heißt „sofort“.','k4'],'νερό':['Wasser','*Το νερό* (to neró) heißt „das Wasser“.','k4'],
  'φίλοι':['Freunde','*Φίλοι* (fíli) heißt „Freunde“.','oi'],'πάνε':['sie gehen','*Πάνε* (páne) heißt „sie gehen“.','t1'],'ταβέρνα':['Taverne','*Η ταβέρνα* (i tawérna) ist ein einfaches griechisches Restaurant.','taverna'],'θέλουν':['sie möchten','*Θέλουν* (thélun) heißt „sie möchten“. „Ich möchte“ heißt *θέλω*.','t2'],'παίρνει':['er nimmt, sie nimmt','*Παίρνει* (pérni) heißt „er nimmt“ oder „sie nimmt“.','t3'],'Νίκος':['Nikos','*Νίκος* ist der Mann im Text.','t3'],'Ελένη':['Eleni','*Ελένη* (eléni) ist die Frau im Text.','t4'],
  'θέλω':['ich möchte','*Θέλω* (thélo) heißt „ich möchte“: *Θέλω μία σαλάτα.*','f1']}
});

/* ═══ 4 · EINKAUFEN ═══ */
stunde('einkaufen',{ort:'markt',er:'markt',gast:'maria',stimmen:{er:'F5',gast:'F3',wort:'F2',lesen:'F4'},bild:'elkilokartoffeln',
 klang:[['αϊ','aitrema','λαϊκή','a und i: λαϊκή','Zwei Punkte auf dem *ϊ* heißen: Sprich beide Buchstaben einzeln, a und dann i. Du hörst *λαϊκή*, das heißt „Wochenmarkt“.']],
 karten:[
  {kopf:'bild',w:[['η λαϊκή','laiki','mercado','i la-ikí','der Wochenmarkt'],['το μήλο','milo','manzana','to mílo','der Apfel'],['η ντομάτα','ntomata','tomate','i domáta','die Tomate'],['το τυρί','tiri','queso','to tirí','der Käse']]},
  {kopf:'bild',sagt:'So kaufst du ein. Hör zu und sprich nach.',w:[['ένα κιλό μήλα','kilomila','kilo','éna kiló míla','ein Kilo Äpfel','Ein Apfel ist *το μήλο*, mehrere sind *μήλα*.'],['ένα κιλό πατάτες','kilopatates','elkilokartoffeln','éna kiló patátes','1 Kilo Kartoffeln','Eine Kartoffel ist *η πατάτα*, mehrere sind *πατάτες*.'],['μισό κιλό ντομάτες','misontomates','elhalbtomaten','missó kiló domátes','½ Kilo Tomaten','*Μισό* (missó) heißt „halb“. Eine Tomate ist *η ντομάτα*, mehrere sind *ντομάτες*.'],['μισό κιλό τυρί','misotiri','elhalbkaese','missó kiló tirí','½ Kilo Käse','*Μισό* (missó) heißt „halb“.']]},
  {kopf:'bild',sagt:'Vier Zahlen für den Einkauf. Hör zu und sprich nach.',w:[['τρία','tria','eldrei','tría','drei'],['πέντε','pente','elfuenf','pénde','fünf'],['εφτά','efta','elsieben','eftá','sieben','Manche sagen auch *επτά* (eptá). Beides ist richtig.'],['δέκα','deka','elzehn','déka','zehn']]},
  {kopf:'bedeutung',sagt:'Das hörst du auf dem Markt. Hör zu und sprich nach.',w:[['τι θέλετε;','tithelete','elwasmoechten','ti thélete','Was möchten Sie?'],['τι άλλο;','tiallo','elwasnoch','ti álo','Was noch?'],['θέλετε σακούλα;','sakula','eltuete','thélete sakúla','Möchten Sie eine Tüte?','*Η σακούλα* (i sakúla) heißt „die Tüte“.'],['τα ρέστα','resta','cambio','ta résta','das Rückgeld']]} ],
 dialog:[['Καλημέρα! Τι θέλετε;','Guten Morgen! Was möchten Sie?'],
  ['Γεια σας! Ένα κιλό μήλα, παρακαλώ.','Guten Tag! Ein Kilo Äpfel, bitte.'],
  ['Ορίστε. Τι άλλο;','Bitte schön. Was noch?'],
  ['Μισό κιλό ντομάτες. Πόσο κάνει;','Ein halbes Kilo Tomaten. Was kostet das?'],
  ['Τρία ευρώ. Θέλετε σακούλα;','Drei Euro. Möchten Sie eine Tüte?'],
  ['Ναι, ευχαριστώ. Ορίστε, δέκα ευρώ.','Ja, danke. Bitte schön, zehn Euro.'],
  ['Και εφτά ευρώ ρέστα. Γεια σας!','Und sieben Euro zurück. Auf Wiedersehen!']],
 text:[['Η Άννα πάει στη λαϊκή.','Anna geht auf den Wochenmarkt.'],['Θέλει ένα κιλό μήλα και μισό κιλό ντομάτες.','Sie möchte ein Kilo Äpfel und ein halbes Kilo Tomaten.'],['Όλα μαζί κάνουν τρία ευρώ.','Alles zusammen kostet drei Euro.'],['Η Άννα δίνει δέκα ευρώ.','Anna gibt zehn Euro.'],['Παίρνει εφτά ευρώ ρέστα.','Sie bekommt sieben Euro zurück.']],
 antworten:[['Sieben Euro',1],['Zehn Euro',0]],
 hoeren:[['aepfelkaese',0,'Äpfel und Käse'],['sonstnichts',1,'Äpfel und Tomaten'],['tomatenkaese',0,'Tomaten und Käse']],
 satz:['Ένα κιλό','μήλα,','παρακαλώ.'],
 muster:['Ένα κιλό','πατάτες,','παρακαλώ.','Πόσο κάνει;'],
 reiter:[['-ο<br>-α','το μήλο<br>ένα κιλό μήλα','Ein Apfel, viele Äpfel: Aus <b>ο</b> am Ende wird <b>α</b>.'],
  ['-α<br>-ες','η ντομάτα<br>μισό κιλό ντομάτες','Eine Tomate, viele Tomaten: Aus <b>α</b> am Ende wird <b>ες</b>.'],
  ['κιλό','ένα κιλό πατάτες<br>μισό κιλό τυρί','<b>ένα κιλό</b> heißt „ein Kilo“, <b>μισό κιλό</b> „ein halbes Kilo“. Danach kommt gleich das, was du kaufst.']],
 wahl:[['Πέντε <em>…</em>, παρακαλώ.',[['μήλα',1],['μήλο',0]],'Πέντε μήλα, παρακαλώ.'],['Δέκα <em>…</em>, παρακαλώ.',[['ντομάτα',0],['ντομάτες',1]],'Δέκα ντομάτες, παρακαλώ.']],
 falsch:['Γεια σας! Έναν καφέ, παρακαλώ.','Όχι, έναν φραπέ με γάλα.','Όχι, χωρίς γάλα, ευχαριστώ.'],
 tisch:[null,'kilo','elhalbtomaten',null],
 sagt:{klang:'Zwei Punkte, zwei Klänge. Hör zu und sprich nach.',h1:'Eine Frau ist auf dem Markt. Hör gut zu. Was kauft sie?',s2:'Kauf bitte ein Kilo Kartoffeln und frag, was es kostet.',g1:'Drei kleine Helfer vom Markt. Blättere mit den Reitern.',g2:'Du möchtest fünf Äpfel. Welches Wort passt?',g3:'Du möchtest zehn Tomaten. Welches Wort passt?',l2:'Wie viel Geld bekommt Anna zurück?',p1:'Du stehst am Marktstand. Grüß und kauf ein Kilo Äpfel.',p2:'Nimm noch ein halbes Kilo Tomaten. Frag auch nach dem Preis.',p3:'Du möchtest eine Tüte. Bedank dich und gib ihr zehn Euro.'},
 fragen:{
  klang:[['Und ohne die Punkte?','Dann sind es zusammen ein Klang: *αι* klingt wie e. Mit den Punkten hörst du a und i.','aitrema']],
  k1:[['Was ist eine λαϊκή?','Ein Markt auf der Straße, meistens einmal in der Woche. Dort gibt es Obst, Gemüse und oft auch Fisch.','laiki'],['Wie spreche ich ντομάτα?','Mit d am Anfang: *ντ* klingt hier wie unser d.','ntomata']],
  k2:[['Fällt hier das ς nicht weg?','Nein. Das gilt nur für Wörter mit *ο*, wie *ο καφές*. Bei mehreren Dingen bleibt es: *πατάτες*.','kilopatates'],['Warum μήλα und nicht μήλο?','*Μήλο* ist ein Apfel. In einem Kilo sind mehrere, also *μήλα*.','kilomila'],['Was heißt μισό?','„Halb“. *Μισό κιλό* heißt „ein halbes Kilo“.','misotiri']],
  a2:[['Ein Kilo oder ein halbes?','*Ένα κιλό* ist ein ganzes Kilo, *μισό κιλό* ein halbes.']],
  k3:[['Und eins, zwei, vier?','Eins heißt *ένα*, zwei heißt *δύο*. Beide kennst du schon. Vier heißt *τέσσερα* (téssera), das brauchst du hier noch nicht.'],['Heißt es εφτά oder επτά?','Beides ist richtig. Im Alltag hörst du oft *εφτά*.','efta']],
  k4:[['Was heißt τι?','„Was“. *Τι θέλετε;* heißt „Was möchten Sie?“, *τι άλλο;* heißt „Was noch?“.','tithelete'],['Was sind ρέστα?','Das Geld, das du zurückbekommst.','resta']],
  a4:[['Was heißt θέλετε?','„Sie möchten“. Du kennst schon *θέλω*, ich möchte.','tithelete']],
  h:[['Wie viel kostet alles?','*Τρία ευρώ*, also drei Euro.','k3']],
  blatt:[['Wann schreibe ich ένα?','Bei Wörtern mit *το*. Es heißt *το κιλό*, also *ένα κιλό*.','kilomila']],
  selbst:[['Welche Wörter brauche ich?','*Ένα κιλό πατάτες*, *παρακαλώ* und *πόσο κάνει;*']],
  reiter:[['Und bei Kartoffeln?','Genau wie bei den Tomaten: *η πατάτα*, *πατάτες*.','kilopatates'],['Warum bleibt τυρί gleich?','Du kaufst Käse, nicht mehrere Käse. Das ist wie auf Deutsch.','misotiri']],
  wahl1:[['Warum nicht μήλο?','*Μήλο* ist nur ein Apfel. Du möchtest fünf, also *μήλα*.','f1']],
  wahl2:[['Warum mit ες am Ende?','Weil es mehrere sind: *η ντομάτα*, *δέκα ντομάτες*.','f2']],
  lesen:[['Was heißt όλα?','„Alles“. *Όλα μαζί κάνουν τρία ευρώ*: Alles zusammen kostet drei Euro.','t3'],['Was heißt στη λαϊκή?','„Auf den Wochenmarkt“ oder „auf dem Wochenmarkt“.','t1']],
  frage:[['Wo steht die Antwort?','Such das Wort *ρέστα*. Davor steht die Zahl.','t5']],
  sprechen:[['Warum sagt sie και?','*Και* heißt „und“. Sie gibt dir das Geld zurück: Und sieben Euro.','k4'],['Heißt γεια σας auch tschüss?','Ja. Du sagst es beim Kommen und beim Gehen.','k4']]},
 glossar:{
  'λαϊκή':['Wochenmarkt','*Η λαϊκή* (i la-ikí) heißt „der Wochenmarkt“.','laiki'],'μήλο':['Apfel','*Το μήλο* (to mílo) heißt „der Apfel“. Mehrere sind *μήλα*.','milo'],'μήλα':['Äpfel','*Μήλα* (míla) heißt „Äpfel“. Ein einzelner ist *το μήλο*.','kilomila'],'ντομάτα':['Tomate','*Η ντομάτα* (i domáta) heißt „die Tomate“. Mehrere sind *ντομάτες*.','ntomata'],'ντομάτες':['Tomaten','*Ντομάτες* (domátes) heißt „Tomaten“. Eine einzelne ist *η ντομάτα*.','misontomates'],'πατάτες':['Kartoffeln','*Πατάτες* (patátes) heißt „Kartoffeln“. Eine einzelne ist *η πατάτα*.','kilopatates'],'τυρί':['Käse','*Το τυρί* (to tirí) heißt „der Käse“.','tiri'],
  'κιλό':['Kilo','*Το κιλό* (to kiló) heißt „das Kilo“. *Ένα κιλό*: ein Kilo.','kilomila'],'μισό':['halb','*Μισό* (missó) heißt „halb“: *μισό κιλό*, ein halbes Kilo.','misotiri'],'άλλο':['noch, anderes','*Τι άλλο;* (ti álo) heißt „Was noch?“.','tiallo'],'θέλετε':['Sie möchten','*Θέλετε* (thélete) heißt „Sie möchten“. „Ich möchte“ heißt *θέλω*.','tithelete'],'σακούλα':['Tüte','*Η σακούλα* (i sakúla) heißt „die Tüte“.','sakula'],'ρέστα':['Rückgeld','*Τα ρέστα* (ta résta) ist das Geld, das du zurückbekommst.','resta'],
  'γεια':['hallo, tschüss','*Γεια σας* (ja sas) heißt „guten Tag“. Du sagst es auch beim Gehen.','k4'],'πόσο':['wie viel','*Πόσο κάνει;* (pósso káni) heißt „Was kostet das?“.','muster'],'κάνει':['es kostet','*Πόσο κάνει;* (pósso káni) heißt „Was kostet das?“.','muster'],
  'Άννα':['Anna','*Άννα* ist die Frau im Text.','t1'],'πάει':['sie geht','*Πάει* (pái) heißt „sie geht“ oder „er geht“.','t1'],'θέλει':['sie möchte','*Θέλει* (théli) heißt „sie möchte“ oder „er möchte“.','t2'],'όλα':['alles','*Όλα* (óla) heißt „alles“.','t3'],'μαζί':['zusammen','*Μαζί* (masí) heißt „zusammen“. *Όλα μαζί*: alles zusammen.','t3'],'κάνουν':['sie kosten','*Κάνουν* (kánun) heißt hier „sie kosten“. Bei einem einzelnen Ding sagst du *κάνει*.','t3'],'δίνει':['sie gibt','*Δίνει* (díni) heißt „sie gibt“ oder „er gibt“.','t4'],'παίρνει':['sie bekommt','*Παίρνει* (pérni) heißt „sie bekommt“ oder „sie nimmt“.','t5'],
  'καφέ':['Kaffee','*Έναν καφέ* (énan kafé) heißt „einen Kaffee“.'],'φραπέ':['Eiskaffee','*Έναν φραπέ* (énan frapé) heißt „einen Eiskaffee“.'],'γάλα':['Milch','*Χωρίς γάλα* (chorís gála) heißt „ohne Milch“.']}
});

/* ═══ 5 · NACH DEM WEG FRAGEN ═══ */
stunde('wegbeschreibung',{ort:'strasse',er:'passantin',gast:'lukas',stimmen:{er:'F1',gast:'M4',wort:'F2',lesen:'F4'},bild:'elapotheke',
 klang:[['γγ','gg','συγγνώμη','g: συγγνώμη','*γγ* klingt in *συγγνώμη* wie ein einziges, ganz weiches g. Das Wort heißt „Entschuldigung“.']],
 karten:[
  {kopf:'bild',w:[['η πλατεία','platia','plaza','i platía','der Platz'],['το φαρμακείο','farmakio','elapotheke','to farmakío','die Apotheke'],['η εκκλησία','eklisia','elkirche','i eklissía','die Kirche'],['το φανάρι','fanari','elampel','to fanári','die Ampel']]},
  {kopf:'bild',w:[['ευθεία','efthia','recto','efthía','geradeaus'],['δεξιά','dexia','derecha','dexjá','rechts','Es heißt auch „nach rechts“.'],['αριστερά','aristera','izquierda','aristerá','links','Es heißt auch „nach links“.'],['μακριά','makria','lejos','makriá','weit weg']]},
  {kopf:'bedeutung',sagt:'So fragst du nach dem Weg. Hör zu und sprich nach.',w:[['συγγνώμη','signomi','entschuldigung','signómi','Entschuldigung','Hier hörst du für *γγ* nur ein ganz weiches g.'],['πού είναι;','puine','wo','pu íne','Wo ist …?','Danach nennst du den Ort: *Πού είναι η πλατεία;*'],['είναι μακριά;','inemakria','elweitfrage','íne makriá','Ist es weit?'],['ευχαριστώ πολύ','efcharistopoli','eldankesehr','efcharistó polí','vielen Dank','*Πολύ* (polí) heißt „sehr“ oder „viel“.']]},
  {kopf:'bild',sagt:'Das hörst du als Antwort. Hör zu und sprich nach.',w:[['στο φανάρι','stofanari','elanampel','sto fanári','an der Ampel'],['στην πλατεία','stinplatia','elaufplatz','stin platía','auf dem Platz'],['πέντε λεπτά','pentelepta','elfuenfminuten','pénde leptá','fünf Minuten'],['με τα πόδια','metapodia','elzufuss','me ta pódja','zu Fuß','Wörtlich: mit den Füßen.']]} ],
 dialog:[['Γεια σας!','Guten Tag!'],
  ['Γεια σας! Συγγνώμη, πού είναι η πλατεία;','Guten Tag! Entschuldigung, wo ist der Platz?'],
  ['Ευθεία, και στο φανάρι δεξιά.','Geradeaus, und an der Ampel rechts.'],
  ['Είναι μακριά;','Ist es weit?'],
  ['Όχι, πέντε λεπτά με τα πόδια.','Nein, fünf Minuten zu Fuß.'],
  ['Ευχαριστώ πολύ!','Vielen Dank!'],
  ['Παρακαλώ! Καλή βόλτα!','Gern geschehen! Schönen Spaziergang!']],
 text:[['Ο Πέτρος είναι στην πλατεία.','Petros ist auf dem Platz.'],['Θέλει να πάει στο φαρμακείο.','Er möchte zur Apotheke gehen.'],['Πάει ευθεία και στο φανάρι αριστερά.','Er geht geradeaus und an der Ampel nach links.'],['Δεν είναι μακριά, πέντε λεπτά με τα πόδια.','Es ist nicht weit, fünf Minuten zu Fuß.']],
 antworten:[['Nach rechts',0],['Nach links',1]],
 hoeren:[['rechtsweg',1,'Geradeaus und dann rechts'],['linksweg',0,'Geradeaus und dann links'],['geradeweg',0,'Nur geradeaus']],
 satz:['Συγγνώμη,','πού είναι','η πλατεία;'],
 muster:['Συγγνώμη,','πού είναι','το φαρμακείο;','Είναι μακριά;'],
 reiter:[['πού είναι','πού είναι η πλατεία;<br>πού είναι η εκκλησία;','So fragst du nach jedem Ort: erst <b>πού είναι</b>, dann der Ort.'],
  ['στο<br>στην','στο φανάρι<br>στην πλατεία','<b>στο</b> steht bei Wörtern mit <b>το</b>, <b>στην</b> bei Wörtern mit <b>η</b>. Beides sagt dir, wo etwas ist oder wohin du gehst.'],
  [';','είναι μακριά;<br>είναι μακριά.','Ist es weit? Es ist weit. Die Wörter bleiben gleich. Bei der Frage steht <b>;</b> und die Stimme klingt anders.']],
 wahl:[['<em>…</em> είναι η πλατεία;',[['Χωρίς',0],['Πού',1]],'Πού είναι η πλατεία;'],['Δεξιά <em>…</em> φανάρι.',[['στο',1],['στην',0]],'Δεξιά στο φανάρι.']],
 falsch:['Γεια σας! Έναν καφέ, παρακαλώ.','Θέλω να πληρώσω.','Χωρίς γάλα, παρακαλώ.'],
 sagt:{h1:'Ein Mann sucht den Platz. Hör gut zu. Wie muss er gehen?',s2:'Entschuldigung, wo ist die Apotheke? Ist es weit? Frag das.',g1:'Drei kleine Helfer für unterwegs. Blättere mit den Reitern.',g2:'Du suchst den Platz. Welches Wort passt?',g3:'Du musst an der Ampel nach rechts. Welches Wort passt?',l2:'Wohin geht Petros an der Ampel?',p1:'Grüß die Frau und frag höflich, wo der Platz ist.',p2:'Sie erklärt dir den Weg. Frag, ob es weit ist.',p3:'Nur fünf Minuten zu Fuß. Sag vielen Dank.'},
 fragen:{
  klang:[['Klingt γγ immer so?','Nein. Oft klingt es wie ng in „Tango“, zum Beispiel in *Αγγλία*, England. In *συγγνώμη* hörst du kein n.','gg']],
  k1:[['Woran erkenne ich eine Apotheke?','In Griechenland hängt draußen ein grünes Kreuz.','farmakio'],['Wie spreche ich εκκλησία?','Zwei *κ* klingen wie eins. Laut ist das *ί*.','eklisia']],
  k2:[['Wie merke ich mir rechts und links?','Zeig beim Sprechen mit der Hand in die Richtung. *Δεξιά* ist rechts, *αριστερά* ist links.'],['Wie spreche ich ευθεία?','Das *ευ* klingt hier wie „ef“, das *ει* wie i.','efthia']],
  k3:[['Wann sage ich συγγνώμη?','Wenn du jemanden ansprichst, und auch wenn dir etwas leidtut.','signomi'],['Wie spreche ich συγγνώμη?','Mit einem ganz weichen g: „signómi“. In diesem Wort hörst du kein n.','signomi'],['Warum ein Strich auf πού?','Mit Strich heißt *πού* „wo“. Den Strich also immer mitschreiben.','puine']],
  k4:[['Ich höre „stimbladía“','Schnell gesprochen klingt π nach ν oft wie b. Beides ist richtig.','stinplatia'],['Was heißt στο?','Hier „an der“: *στο φανάρι*, an der Ampel. Es kann auch „im“ oder „zum“ heißen.','stofanari'],['Was heißt λεπτά?','„Minuten“. *Πέντε* kennst du schon vom Einkaufen.','pentelepta']],
  h:[['Rechts oder links?','Hör auf das Wort nach *φανάρι*. Die Frau sagt *δεξιά*, das ist rechts.','k2']],
  blatt:[['Muss ich das ; schreiben?','Ja. Es ist das griechische Fragezeichen.','satz']],
  selbst:[['Welche Wörter brauche ich?','*Συγγνώμη*, *πού είναι*, *το φαρμακείο* und *είναι μακριά;*']],
  reiter:[['Was heißt είναι?','„Ist“. Es heißt auch „er ist“, „sie ist“ und „es ist“.','r1'],['Gibt es auch στη?','Ja. Vor manchen Buchstaben fällt das *ν* weg: *στη λαϊκή*, auf dem Wochenmarkt.']],
  wahl1:[['Warum nicht χωρίς?','*Χωρίς* heißt „ohne“. Du fragst, wo etwas ist, also *πού*.','f1']],
  wahl2:[['Warum nicht στην?','Es heißt *το φανάρι*. Bei Wörtern mit *το* sagst du *στο*.','f2']],
  lesen:[['Was heißt να πάει?','*Θέλει να πάει* heißt „er möchte gehen“.','t2'],['Was heißt δεν?','„Nicht“. *Δεν είναι μακριά*: Es ist nicht weit.','t4']],
  frage:[['Wo steht die Antwort?','Such das Wort *φανάρι*, die Ampel. Dahinter steht die Richtung.','t3']],
  sprechen:[['Warum sagt sie παρακαλώ?','Hier heißt es „gern geschehen“. Das ist die Antwort auf *ευχαριστώ*.','k4'],['Was heißt καλή βόλτα?','„Schönen Spaziergang!“','k4']]},
 glossar:{
  'πλατεία':['Platz','*Η πλατεία* (i platía) heißt „der Platz“.','platia'],'φαρμακείο':['Apotheke','*Το φαρμακείο* (to farmakío) heißt „die Apotheke“.','farmakio'],'εκκλησία':['Kirche','*Η εκκλησία* (i eklissía) heißt „die Kirche“.','eklisia'],'φανάρι':['Ampel','*Το φανάρι* (to fanári) heißt „die Ampel“.','fanari'],
  'πού':['wo','*Πού* (pu) heißt „wo“. *Πού είναι η πλατεία;*: Wo ist der Platz?','puine'],'είναι':['ist','*Είναι* (íne) heißt „ist“, „er ist“, „sie ist“ oder „es ist“.','inemakria'],'πολύ':['sehr, viel','*Ευχαριστώ πολύ* (efcharistó polí) heißt „vielen Dank“.','efcharistopoli'],'στο':['an der, im, zum','*Στο φανάρι* (sto fanári) heißt „an der Ampel“. *Στο* steht bei Wörtern mit *το*.','stofanari'],'στην':['auf dem, in der, zur','*Στην πλατεία* (stin platía) heißt „auf dem Platz“. *Στην* steht bei Wörtern mit *η*.','stinplatia'],
  'πέντε':['fünf','*Πέντε* (pénde) heißt „fünf“.','pentelepta'],'λεπτά':['Minuten','*Πέντε λεπτά* (pénde leptá) heißt „fünf Minuten“.','pentelepta'],'πόδια':['Füße','*Με τα πόδια* (me ta pódja) heißt „zu Fuß“. Wörtlich: mit den Füßen.','metapodia'],'με':['mit','*Με* (me) heißt „mit“. *Με τα πόδια*: zu Fuß.','metapodia'],'τα':['die','*Τα* (ta) heißt „die“, wenn es mehrere sind: *τα πόδια*, die Füße.','metapodia'],
  'γεια':['hallo','*Γεια σας* (ja sas) heißt „guten Tag“.','k1'],'καλή':['gut, schön','*Καλή βόλτα!* (kalí wólta) heißt „Schönen Spaziergang!“.','k4'],'βόλτα':['Spaziergang','*Καλή βόλτα!* (kalí wólta) heißt „Schönen Spaziergang!“.','k4'],'παρακαλώ':['bitte','*Παρακαλώ* (parakaló) heißt „bitte“. Als Antwort auf *ευχαριστώ* heißt es „gern geschehen“.','k4'],
  'Πέτρος':['Petros','*Πέτρος* (pétros) ist der Mann im Text.','t1'],'θέλει':['er möchte','*Θέλει* (théli) heißt „er möchte“ oder „sie möchte“.','t2'],'να':['zu','*Να* verbindet zwei Tunwörter: *θέλει να πάει*, er möchte gehen.','t2'],'πάει':['er geht','*Πάει* (pái) heißt „er geht“ oder „sie geht“.','t3'],
  'καφέ':['Kaffee','*Έναν καφέ* (énan kafé) heißt „einen Kaffee“.'],'θέλω':['ich möchte','*Θέλω* (thélo) heißt „ich möchte“.'],'πληρώσω':['zahlen','*Θέλω να πληρώσω* (thélo na plirósso) heißt „Ich möchte zahlen“.'],'γάλα':['Milch','*Χωρίς γάλα* (chorís gála) heißt „ohne Milch“.']}
});

/* ═══ 6 · TAXI ═══ */
stunde('taxi',{ort:'taxi',er:'paco',gast:'maria',stimmen:{er:'M1',gast:'F3',wort:'F2',lesen:'M3'},bild:'taxi',
 klang:[['τσ','ts','μία βαλίτσα','z: βαλίτσα','*τσ* klingt wie das z in „Zoo“. Du hörst *μία βαλίτσα*, das heißt „ein Koffer“.']],
 karten:[
  {kopf:'bild',w:[['το αεροδρόμιο','aerodromio','avion','to aerodrómio','der Flughafen','Vorne steckt *αέρας* drin, die Luft.'],['το κέντρο','kentro','centro','to kéndro','das Zentrum','Gemeint ist die Innenstadt.'],['το λιμάνι','limani','elhafen','to limáni','der Hafen'],['η παραλία','paralia','elstrand','i paralía','der Strand']]},
  {kopf:'bild',sagt:'Wohin soll das Taxi fahren? Hör zu und sprich nach.',w:[['στο αεροδρόμιο','stoaerodromio','elzumflughafen','sto aerodrómio','zum Flughafen'],['στο κέντρο','stokentro','elzumzentrum','sto kéndro','ins Zentrum'],['στο λιμάνι','stolimani','elzumhafen','sto limáni','zum Hafen'],['στην παραλία','stinparalia','elzumstrand','stin paralía','zum Strand']]},
  {kopf:'bild',w:[['μία βαλίτσα','miavalitsa','maleta','mía walítsa','ein Koffer'],['δύο βαλίτσες','dyovalitses','zweikoffer','dío walítses','zwei Koffer'],['γρήγορα','grigora','rapido','grígora','schnell'],['πιο αργά','pioarga','despacio','pjo argá','langsamer','Du sagst es, wenn jemand zu schnell fährt oder zu schnell spricht.']]},
  {kopf:'bedeutung',sagt:'Das brauchst du im Taxi. Hör zu und sprich nach.',w:[['είναι ελεύθερο;','elefthero','frei','íne eléfthero','Ist es frei?','So fragst du beim Taxi und auch bei einem Tisch.'],['πού πάμε;','poupame','frageort','pu páme','Wohin fahren wir?','So fragt der Fahrer nach dem Ziel.'],['εντάξει','entaxi','elok','endáxi','in Ordnung'],['φτάσαμε','ftasame','gutso','ftássame','Wir sind da']]},
  {kopf:'bedeutung',sagt:'Und so endet die Fahrt. Hör zu und sprich nach.',w:[['τριάντα ευρώ','triantaevro','eldreissig','triánda ewró','dreißig Euro'],['κρατήστε τα ρέστα','kratiste','behalten','kratíste ta résta','Stimmt so','Wörtlich: Behalten Sie das Wechselgeld.'],['καλό ταξίδι','kalotaxidi','elgutereise','kaló taxídi','Gute Reise'],['είναι βράδυ','vrady','elabendhaus','íne wrádi','Es ist Abend']]}],
 dialog:[['Καλησπέρα σας!','Guten Abend!'],['Καλησπέρα! Είναι ελεύθερο;','Guten Abend! Ist es frei?'],['Ναι, ελάτε. Πού πάμε;','Ja, kommen Sie. Wohin fahren wir?'],['Στο αεροδρόμιο, παρακαλώ.','Zum Flughafen, bitte.'],['Εντάξει. Έχετε βαλίτσα;','In Ordnung. Haben Sie einen Koffer?'],['Ναι, μία βαλίτσα.','Ja, einen Koffer.'],['Φτάσαμε! Τριάντα ευρώ, παρακαλώ. Καλό ταξίδι!','Wir sind da! Dreißig Euro, bitte. Gute Reise!']],
 text:[['Είναι βράδυ.','Es ist Abend.'],['Η Άννα έχει δύο βαλίτσες.','Anna hat zwei Koffer.'],['Ένα ταξί είναι ελεύθερο.','Ein Taxi ist frei.'],['Η Άννα πάει στο λιμάνι.','Anna fährt zum Hafen.'],['Πληρώνει τριάντα ευρώ.','Sie bezahlt dreißig Euro.']],
 antworten:[['Zum Flughafen',0],['Zum Hafen',1]],
 hoeren:[['elhafen',0,'Zum Hafen'],['avion',1,'Zum Flughafen'],['centro',0,'Ins Zentrum']],
 satz:['Στο λιμάνι,','παρακαλώ.'],
 muster:['Είναι ελεύθερο;','Στο κέντρο,','παρακαλώ.'],
 reiter:[['στο','το κέντρο<br>στο κέντρο','Du kennst <b>στο φανάρι</b>, an der Ampel. <b>στο</b> heißt auch „zum“ oder „ins“.'],
  ['στην','η παραλία<br>στην παραλία','Bei Wörtern mit <b>η</b> sagst du <b>στην</b>. Das heißt auch „zum“ oder „zur“.'],
  ['είναι','είναι ελεύθερο<br>είναι βράδυ','<b>είναι</b> heißt „ist“. Das Wort „es“ brauchst du dabei nicht.']],
 wahl:[['<em>…</em> αεροδρόμιο, παρακαλώ.',[['Στο',1],['Στην',0]],'Στο αεροδρόμιο, παρακαλώ.'],['<em>…</em> παραλία, παρακαλώ.',[['Στο',0],['Στην',1]],'Στην παραλία, παρακαλώ.']],
 falsch:['Τριάντα ευρώ, παρακαλώ.','Κρατήστε τα ρέστα.','Πιο αργά, παρακαλώ.'],
 sagt:{h1:'Eine Frau nimmt ein Taxi. Hör gut zu. Wohin fährt sie?',s2:'Frag, ob das Taxi frei ist. Dann sag: Ins Zentrum, bitte.',g1:'Drei kleine Helfer aus dem Taxi. Blättere mit den Reitern.',g2:'Du willst zum Flughafen. Welches Wort passt?',g3:'Und jetzt zum Strand. Welches Wort passt?',l2:'Wohin fährt Anna?',p1:'Ein Taxi hält. Sag guten Abend und frag, ob es frei ist.',p2:'Der Fahrer fragt nach dem Ziel. Du willst zum Flughafen.',p3:'Er fragt nach deinem Gepäck. Du hast einen Koffer.'},
 fragen:{
  klang:[['Klingt τσ immer so?','Ja, immer wie unser z. Das einzelne *ζ* klingt dagegen wie das s in „Sonne“.','ts']],
  k1:[['Warum η παραλία?','Auf Griechisch steht hier *η*, also „die“. Auf Deutsch sagen wir trotzdem „der Strand“.','paralia'],['Wie spreche ich αεροδρόμιο?','In Stücken: a, e, ro, *dró*, mi, o. Das *δρό* ist laut.','aerodromio'],['Wie klingt ντ in κέντρο?','In der Mitte eines Wortes hörst du oft nd: *kéndro*.','kentro']],
  k2:[['Was heißt στο?','*Στο* heißt „zum“, „ins“ oder „im“. Danach kommt der Ort.','stokentro'],['Warum einmal στην?','Weil es *η παραλία* heißt. Das erkläre ich dir gleich bei der Grammatik.','stinparalia']],
  k3:[['Warum βαλίτσες?','Bei zwei Koffern ändert sich das Ende: *μία βαλίτσα*, *δύο βαλίτσες*.','dyovalitses'],['Wann sage ich πιο αργά?','Wenn der Fahrer langsamer fahren soll: *Πιο αργά, παρακαλώ.*','pioarga']],
  k4:[['Kann ich auch den Fahrer fragen?','Ja. Zu einem Mann sagst du *Είστε ελεύθερος;*, zu einer Frau *Είστε ελεύθερη;*. Mit *Είναι ελεύθερο;* fragst du nach dem Taxi, das passt immer.','elefthero'],['Was heißt πάμε allein?','„Wir gehen“, „wir fahren“ oder „los geht’s“.','poupame']],
  k5:[['Gibt man im Taxi Trinkgeld?','Du musst nicht. Viele runden auf und sagen: *Κρατήστε τα ρέστα.*','kratiste'],['Wann sage ich καλό ταξίδι?','Wenn jemand wegfährt.','kalotaxidi']],
  h:[['Was heißt έχετε βαλίτσα?','„Haben Sie einen Koffer?“ Das Wort „einen“ lässt man hier weg.','k3']],
  blatt:[['Was heißt der Satz?','„Zum Hafen, bitte.“ Mehr brauchst du im Taxi nicht zu sagen.','satz']],
  selbst:[['Welche Wörter brauche ich?','*Είναι ελεύθερο;*, *στο κέντρο* und *παρακαλώ*.'],['Wo ist das Fragezeichen?','Auf Griechisch sieht es aus wie unser Strichpunkt: *;*']],
  reiter:[['Woher kommt στο?','Das kleine Wort *σε* heißt „zu“ oder „in“. Mit *το* wird daraus *στο*, mit *την* wird daraus *στην*.','r1'],['Und bei Wörtern mit ο?','Dann heißt es *στον*. Das lernst du im Hotel.']],
  wahl1:[['Warum στο?','Weil es *το αεροδρόμιο* heißt. *Σε* und *το* werden zusammen *στο*.','f1']],
  wahl2:[['Warum στην?','Weil es *η παραλία* heißt. Bei Wörtern mit *η* sagst du *στην*.','f2']],
  lesen:[['Warum Η Άννα?','Vor Namen steht auf Griechisch „der“ oder „die“: *η Άννα*.','t2'],['Was heißt πάει?','„Sie fährt“ oder „sie geht“. Es kommt vom selben Wort wie *πάμε*.','t4']],
  frage:[['Wo steht die Antwort?','Such das Wort *στο*. Danach steht das Ziel.','t4']],
  sprechen:[['Was heißt Πού πάμε;','„Wohin fahren wir?“ Der Fahrer möchte das Ziel wissen.','k2'],['Was heißt ελάτε?','„Kommen Sie!“ Hier heißt es: Steigen Sie ein.','k2'],['Was kostet die Fahrt?','Dreißig Euro: *τριάντα ευρώ*.','k4']]},
 glossar:{
  'ελάτε':['kommen Sie','*Ελάτε!* (eláte) heißt „Kommen Sie!“.','k2'],
  'αεροδρόμιο':['Flughafen','*Αεροδρόμιο* (aerodrómio) heißt „Flughafen“.','aerodromio'],'κέντρο':['Zentrum','*Κέντρο* (kéndro) heißt „Zentrum“.','kentro'],'λιμάνι':['Hafen','*Λιμάνι* (limáni) heißt „Hafen“.','limani'],'παραλία':['Strand','*Παραλία* (paralía) heißt „Strand“.','paralia'],
  'στο':['zum, ins','*Στο* (sto) heißt „zum“, „ins“ oder „im“: *στο κέντρο*.','r1'],'στην':['zum, zur','*Στην* (stin) heißt „zur“ oder „in der“: *στην παραλία*.','r2'],'στη':['zur','*Στη* (sti) sagst du vor manchen Buchstaben statt *στην*: *στη λαϊκή*.'],
  'μία':['eine','*Μία* (mía) heißt „eine“: *μία βαλίτσα*.','miavalitsa'],'βαλίτσα':['Koffer','*Βαλίτσα* (walítsa) heißt „Koffer“.','miavalitsa'],'βαλίτσες':['Koffer','*Βαλίτσες* (walítses) heißt „Koffer“, wenn es mehrere sind.','dyovalitses'],
  'πιο':['mehr','*Πιο* (pjo) heißt „mehr“. *Πιο αργά* heißt „langsamer“.','pioarga'],'αργά':['langsam','*Αργά* (argá) heißt „langsam“. Es kann auch „spät“ heißen.','pioarga'],
  'ελεύθερο':['frei','*Ελεύθερο* (eléfthero) heißt „frei“: *Είναι ελεύθερο;*','elefthero'],'πάμε':['wir fahren','*Πάμε* (páme) heißt „wir fahren“ oder „wir gehen“.','poupame'],
  'τριάντα':['dreißig','*Τριάντα* (triánda) heißt „dreißig“.','triantaevro'],'κρατήστε':['behalten Sie','*Κρατήστε τα ρέστα* heißt „Behalten Sie das Wechselgeld“, also „Stimmt so“.','kratiste'],'ρέστα':['Wechselgeld','*Τα ρέστα* (ta résta) ist das Wechselgeld.','kratiste'],
  'καλό':['gut','*Καλό* (kaló) heißt „gut“. *Καλό ταξίδι!*: Gute Reise!','kalotaxidi'],'ταξίδι':['Reise','*Ταξίδι* (taxídi) heißt „Reise“.','kalotaxidi'],'βράδυ':['Abend','*Βράδυ* (wrádi) heißt „Abend“.','vrady'],
  'Άννα':['Anna','*Άννα* ist die Frau im Text.','t2'],'έχει':['sie hat','*Έχει* (échi) heißt „sie hat“ oder „er hat“.','t2'],'πάει':['sie fährt','*Πάει* (pái) heißt „sie fährt“ oder „sie geht“.','t4'],'πληρώνει':['sie bezahlt','*Πληρώνει* (pliróni) heißt „sie bezahlt“.','t5'],'ταξί':['Taxi','*Το ταξί* (taxí) heißt „das Taxi“.','t3']}});

/* ═══ 7 · DIE FAMILIE ═══ */
stunde('familie',{ort:'heim',er:'passantin',gast:'lukas',stimmen:{er:'F4',gast:'M4',wort:'F2',lesen:'F1'},bild:'bruder',
 karten:[
  {kopf:'bild',w:[['η μητέρα','mitera','madre','i mitéra','die Mutter'],['ο πατέρας','pateras','padre','o patéras','der Vater'],['ο γιος','gios','hijo','o jos','der Sohn'],['η κόρη','kori','hija','i kóri','die Tochter']]},
  {kopf:'bild',w:[['ο αδερφός','aderfos','hermano','o aderfós','der Bruder'],['η αδερφή','aderfi','hermana','i aderfí','die Schwester'],['ο παππούς','papous','abuelo','o papús','der Großvater','Es heißt auch „Opa“.'],['η γιαγιά','giagia','elgrossmutter','i jajá','die Großmutter','Es heißt auch „Oma“.']]},
  {kopf:'bedeutung',sagt:'So erzählst du von Geschwistern. Hör zu und sprich nach.',w:[['έχω','echo','ichhabe','écho','ich habe'],['έχω έναν αδερφό','echoadelfo','bruder','écho énan aderfó','Ich habe einen Bruder'],['έχω μία αδερφή','echoadelfi','schwester','écho mía aderfí','Ich habe eine Schwester'],['έχεις αδέρφια;','echisaderfia','elgeschwister','échis adérfja','Hast du Geschwister?']]},
  {kopf:'bedeutung',sagt:'So nennst du Namen. Hör zu und sprich nach.',w:[['με λένε','melene','elichheisse','me léne','ich heiße','Danach kommt dein Name.'],['τον λένε Φέλιξ','tonlene','elerfelix','ton léne félix','Er heißt Felix'],['τη λένε Κλάρα','tilene','elsieklara','ti léne klára','Sie heißt Klara'],['πώς τη λένε;','postilene','elwieheisst','pos ti léne','Wie heißt sie?']]},
  {kopf:'bedeutung',sagt:'So sprichst du über das Alter. Hör zu und sprich nach.',w:[['πόσων χρονών είναι;','posonchronon','elwiealt','pósson chronón íne','Wie alt ist sie?','Es heißt auch „Wie alt ist er?“.'],['είναι δέκα χρονών','dekachronon','elzehnjahre','íne déka chronón','Sie ist zehn','Es heißt auch „Er ist zehn“.'],['η οικογένεια','ikogenia','familia4','i ikojénia','die Familie'],['ωραία','orea','elschoen','oréa','schön']]}],
 dialog:[['Γεια σου! Έχεις αδέρφια;','Hallo! Hast du Geschwister?'],['Ναι, έχω μία αδερφή.','Ja, ich habe eine Schwester.'],['Ωραία! Πώς τη λένε;','Schön! Wie heißt sie?'],['Τη λένε Κλάρα.','Sie heißt Klara.'],['Α, Κλάρα! Πόσων χρονών είναι;','Ah, Klara! Wie alt ist sie?'],['Είναι δέκα χρονών.','Sie ist zehn.'],['Και η κόρη μου είναι δέκα χρονών!','Meine Tochter ist auch zehn!']],
 text:[['Με λένε Ελένη.','Ich heiße Eleni.'],['Έχω έναν αδερφό.','Ich habe einen Bruder.'],['Τον λένε Νίκο.','Er heißt Nikos.'],['Ο Νίκος είναι εφτά χρονών.','Nikos ist sieben.'],['Η οικογένειά μου είναι από την Αθήνα.','Meine Familie ist aus Athen.']],
 antworten:[['Zehn Jahre',0],['Sieben Jahre',1]],
 hoeren:[['bruder',0,'Ein Bruder'],['elgrossmutter',0,'Eine Großmutter'],['schwester',1,'Eine Schwester']],
 satz:['Με λένε','Φέλιξ.','Έχω','μία αδερφή.'],
 muster:['Έχω','έναν αδερφό.','Τον λένε Φέλιξ.'],
 reiter:[['έχω','έχω έναν αδερφό<br>έχω μία αδερφή','<b>έχω</b> heißt „ich habe“. Bei <b>ο αδερφός</b> fällt das <b>ς</b> weg, wie bei <b>έναν καφέ</b>.'],
  ['τον<br>τη','τον λένε Φέλιξ<br>τη λένε Κλάρα','Für ihn sagst du <b>τον</b>, für sie sagst du <b>τη</b>.'],
  ['με λένε','με λένε Κλάρα<br>με λένε Φέλιξ','<b>με λένε</b> heißt „ich heiße“. Danach kommt einfach dein Name.']],
 wahl:[['Έχω <em>…</em> αδερφή.',[['έναν',0],['μία',1]],'Έχω μία αδερφή.'],['<em>…</em> λένε Φέλιξ.',[['Τον',1],['Τη',0]],'Τον λένε Φέλιξ.']],
 falsch:['Με λένε Φέλιξ.','Έχω έναν αδερφό.','Με λένε Κλάρα.'],
 sagt:{h1:'Ein Mann erzählt von seiner Familie. Hör gut zu. Wen hat er?',s2:'Du hast einen Bruder. Er heißt Felix. Schreib beides auf.',g1:'Drei kleine Helfer für die Familie. Blättere mit den Reitern.',g2:'Du hast eine Schwester. Welches Wort passt?',g3:'Dein Bruder heißt Felix. Welches Wort passt?',l2:'Wie alt ist der Bruder?',p1:'Du spielst Lukas. Sag, du hast eine Schwester.',p2:'Wie heißt sie? Deine Schwester heißt Klara.',p3:'Sie fragt nach dem Alter. Deine Schwester ist zehn.'},
 fragen:{
  k1:[['Wie spreche ich γιος?','Kurz, in einem Stück: *jos*. Das *γι* klingt wie j.','gios'],['Gibt es auch Mama und Papa?','Ja: *η μαμά* (mamá) und *ο μπαμπάς* (babás).']],
  k2:[['Bruder oder Schwester?','*Ο αδερφός* ist der Bruder, *η αδερφή* ist die Schwester. Nur das Ende ist anders.','aderfi'],['Ich habe αδελφός gelesen','Das ist dasselbe Wort. Beide Formen sind richtig: *αδελφός* und *αδερφός*.','aderfos']],
  k3:[['Warum αδερφό ohne ς?','Du sagst „einen Bruder“. Dann fällt das *ς* weg, wie bei *έναν καφέ*.','echoadelfo'],['Und wenn ich keine habe?','Dann sagst du: *Όχι, δεν έχω.* Das heißt: Nein, habe ich nicht.']],
  k4:[['Was heißt λένε genau?','„Sie nennen“. *Με λένε* heißt wörtlich: Man nennt mich.','melene'],['Und wie heißt er?','Dann fragst du: *Πώς τον λένε;* Nur das kleine Wort in der Mitte ist anders.'],['Wie frage ich dich?','*Πώς σε λένε;* heißt „Wie heißt du?“.']],
  k5:[['Was heißt χρονών?','Es heißt „Jahre alt“. Davor steht die Zahl: *δέκα χρονών*.','dekachronon'],['Ich höre oft πόσο χρονών','Ja, viele sagen das im Alltag. *Πόσων χρονών* ist die sorgfältige Form.','posonchronon']],
  h:[['Was heißt γεια σου?','„Hallo“, wenn du jemanden duzt.','k1'],['Duzt sie ihn?','Ja. *Έχεις* heißt „du hast“. Höflich wäre es *έχετε*.','k1']],
  blatt:[['Was heißt das?','„Ich heiße Felix. Ich habe eine Schwester.“','satz'],['Darf ich meinen Namen nehmen?','Ja, schreib ihn statt *Φέλιξ*.']],
  selbst:[['Welche Wörter brauche ich?','*Έχω έναν αδερφό* und *τον λένε Φέλιξ*.']],
  reiter:[['Ich heiße Nikos. Und nun?','Männernamen verlieren dabei das *ς*: *Με λένε Νίκο.*'],['Wann με, wann τον, wann τη?','*Με* sagst du über dich, *τον* über ihn, *τη* über sie.','r2'],['Heißt με nicht „mit“?','Beides! *Με γάλα* heißt „mit Milch“. *Με λένε* heißt „ich heiße“.','r3']],
  wahl1:[['Warum nicht έναν?','*Έναν* steht bei Wörtern mit *ο*: *έναν αδερφό*. Es heißt aber *η αδερφή*, darum *μία*.','f1']],
  wahl2:[['Warum nicht τη?','*Τη* sagst du über eine Frau oder ein Mädchen. Felix ist ein Junge, darum *τον*.','f2']],
  lesen:[['Nikos oder Niko?','Er heißt *Νίκος*. Nach *τον λένε* fällt das *ς* weg: *Τον λένε Νίκο.*','t3'],['Was heißt οικογένειά μου?','„Meine Familie“. Das *μου* steht auf Griechisch dahinter.','t5']],
  frage:[['Wo steht die Antwort?','Such das Wort *χρονών*. Die Zahl steht direkt davor.','t4']],
  sprechen:[['Was heißt Πώς τη λένε;','„Wie heißt sie?“','k2'],['Was heißt die letzte Zeile?','„Meine Tochter ist auch zehn!“ Das *και* heißt hier „auch“.','k4']]},
 glossar:{
  'αδερφός':['Bruder','*Αδερφός* (aderfós) heißt „Bruder“.','aderfos'],'αδερφό':['Bruder','*Έναν αδερφό* heißt „einen Bruder“. Das *ς* fällt weg.','echoadelfo'],'αδερφή':['Schwester','*Αδερφή* (aderfí) heißt „Schwester“.','aderfi'],'αδέρφια':['Geschwister','*Αδέρφια* (adérfja) heißt „Geschwister“.','echisaderfia'],
  'έχεις':['du hast','*Έχεις* (échis) heißt „du hast“.','echisaderfia'],'έναν':['einen','*Έναν* (énan) heißt „einen“: *έναν αδερφό*.','echoadelfo'],'μία':['eine','*Μία* (mía) heißt „eine“: *μία αδερφή*.','echoadelfi'],
  'λένε':['man nennt','*Λένε* (léne) heißt „sie nennen“. *Με λένε* heißt „ich heiße“.','melene'],'με':['mich, mit','*Με λένε* heißt „ich heiße“. Vor Dingen heißt *με* „mit“.','melene'],'τον':['ihn','*Τον λένε* heißt „er heißt“.','tonlene'],'τη':['sie','*Τη λένε* heißt „sie heißt“.','tilene'],'πώς':['wie','*Πώς* (pos) heißt „wie“.','postilene'],
  'Φέλιξ':['Felix','*Φέλιξ* ist der Bruder im Beispiel.','tonlene'],'Κλάρα':['Klara','*Κλάρα* ist die Schwester im Gespräch.','tilene'],
  'πόσων':['wie vieler','*Πόσων χρονών είναι;* (pósson chronón íne) heißt „Wie alt ist sie?“ oder „Wie alt ist er?“.','posonchronon'],'χρονών':['Jahre alt','*Χρονών* (chronón) heißt „Jahre alt“.','dekachronon'],'δέκα':['zehn','*Δέκα* (déka) heißt „zehn“.','dekachronon'],
  'γεια':['hallo','*Γεια σου* (ja su) heißt „hallo“. So grüßt du jemanden, den du duzt.','k1'],'κόρη':['Tochter','*Η κόρη μου* heißt „meine Tochter“.','k4'],'μου':['mein, meine','*Μου* (mu) heißt „mein“ oder „meine“. Es steht hinter dem Wort: *η κόρη μου*.','k4'],
  'και':['und, auch','*Και* (ke) heißt „und“. Am Satzanfang heißt es oft „auch“.','k4'],
  'Ελένη':['Eleni','*Ελένη* ist die Frau im Text.','t1'],'Νίκος':['Nikos','*Νίκος* ist der Bruder im Text.','t4'],'Νίκο':['Nikos','Er heißt *Νίκος*. Nach *τον λένε* fällt das *ς* weg.','t3'],'οικογένειά':['Familie','*Η οικογένειά μου* heißt „meine Familie“. Der zweite Strich kommt durch das kurze *μου* dazu.','t5'],
  'από':['aus','*Από* (apó) heißt „aus“ oder „von“.','t5'],'Αθήνα':['Athen','*Αθήνα* (athína) ist die Hauptstadt von Griechenland.','t5']}});

/* ═══ 8 · IM HOTEL ═══ */
stunde('hotel',{ort:'hotel',er:'rezeption',gast:'lukas',stimmen:{er:'F1',gast:'M4',wort:'F2',lesen:'F4'},bild:'llave',
 karten:[
  {kopf:'bild',w:[['το δωμάτιο','domatio','habitacion','to domátio','das Zimmer'],['το κλειδί','klidi','llave','to klidí','der Schlüssel'],['το πρωινό','proino','desayuno','to proinó','das Frühstück'],['το ασανσέρ','asanser','ascensor','to assansér','der Aufzug']]},
  {kopf:'bild',w:[['το ξενοδοχείο','xenodochio','elhotel','to xenodochío','das Hotel','Darin steckt *ξένος*, der Fremde oder Gast.'],['μία νύχτα','mianychta','noche1','mía níchta','eine Nacht'],['δύο νύχτες','dyonychtes','noche2','dío níchtes','zwei Nächte'],['τρεις νύχτες','trisnychtes','noche3','tris níchtes','drei Nächte']]},
  {kopf:'bedeutung',sagt:'Das sagst du an der Rezeption. Hör zu und sprich nach.',w:[['έχω κράτηση','kratisi','reserva','écho krátissi','Ich habe reserviert'],['στο όνομα Βέμπερ','onoma','elaufnamen','sto ónoma wéber','auf den Namen Weber'],['για δύο νύχτες','giadyo','noche2','ja dío níchtes','für zwei Nächte'],['πού είναι το δωμάτιο;','poudomatio','elwozimmer','pu íne to domátio','Wo ist das Zimmer?']]},
  {kopf:'bild',w:[['με πρωινό','meproino','dabei','me proinó','mit Frühstück'],['χωρίς πρωινό','chorisproino','elohnefruehstueck','chorís proinó','ohne Frühstück'],['στον πρώτο όροφο','protos','elstockeins','ston próto órofo','im ersten Stock'],['στον δεύτερο όροφο','defteros','elstockzwei','ston déftero órofo','im zweiten Stock']]}],
 dialog:[['Καλησπέρα! Έχετε κράτηση;','Guten Abend! Haben Sie reserviert?'],['Ναι, στο όνομα Βέμπερ.','Ja, auf den Namen Weber.'],['Ωραία. Ένα δωμάτιο για δύο νύχτες;','Schön. Ein Zimmer für zwei Nächte?'],['Ναι. Με πρωινό, παρακαλώ.','Ja. Mit Frühstück, bitte.'],['Εντάξει. Ορίστε το κλειδί σας.','In Ordnung. Hier ist Ihr Schlüssel.'],['Ευχαριστώ. Πού είναι το δωμάτιο;','Danke. Wo ist das Zimmer?'],['Στον δεύτερο όροφο. Το ασανσέρ είναι εδώ. Καλή διαμονή!','Im zweiten Stock. Der Aufzug ist hier. Schönen Aufenthalt!']],
 text:[['Η Σοφία είναι στο ξενοδοχείο.','Sofia ist im Hotel.'],['Έχει κράτηση για τρεις νύχτες.','Sie hat für drei Nächte reserviert.'],['Το δωμάτιο είναι στον πρώτο όροφο.','Das Zimmer ist im ersten Stock.'],['Το πρωινό είναι στον δεύτερο όροφο.','Das Frühstück ist im zweiten Stock.']],
 antworten:[['Im ersten Stock',1],['Im zweiten Stock',0]],
 hoeren:[['noche1',0,'Eine Nacht'],['noche2',1,'Zwei Nächte'],['noche3',0,'Drei Nächte']],
 satz:['Έχω κράτηση','για δύο νύχτες.'],
 muster:['Έχω κράτηση','στο όνομα','Βέμπερ.','Πού είναι','το δωμάτιο;'],
 reiter:[['μία<br>δύο','μία νύχτα<br>δύο νύχτες','Bei mehreren Nächten ändert sich das Ende: Aus <b>α</b> wird <b>ες</b>.'],
  ['τρία<br>τρεις','τρία ευρώ<br>τρεις νύχτες','Drei hat zwei Formen. Bei <b>ευρώ</b> sagst du <b>τρία</b>, bei <b>νύχτες</b> sagst du <b>τρεις</b>.'],
  ['στο<br>στον','στο δωμάτιο<br>στον πρώτο όροφο','Beides heißt hier „im“. <b>στο</b> steht bei Wörtern mit <b>το</b>, <b>στον</b> bei Wörtern mit <b>ο</b>: <b>ο όροφος</b>, der Stock.']],
 wahl:[['Δύο <em>…</em>, παρακαλώ.',[['νύχτα',0],['νύχτες',1]],'Δύο νύχτες, παρακαλώ.'],['Για <em>…</em> νύχτες.',[['τρεις',1],['τρία',0]],'Για τρεις νύχτες.']],
 falsch:['Όχι, ευχαριστώ.','Στον πρώτο όροφο.','Στο αεροδρόμιο, παρακαλώ.'],tisch:[null,null,'llave',null],
 sagt:{h1:'Ein Mann kommt im Hotel an. Hör gut zu. Wie lange bleibt er?',s2:'Du hast reserviert, Name Weber. Und wo ist das Zimmer?',g1:'Drei kleine Helfer aus dem Hotel. Blättere mit den Reitern.',g2:'Du bleibst zwei Nächte. Welches Wort passt?',g3:'Du bleibst drei Nächte. Welches Wort passt?',l2:'Wo ist das Zimmer von Sofia?',p1:'Im Hotel: Du hast reserviert und heißt Weber.',p2:'Zwei Nächte, das stimmt. Du möchtest auch Frühstück.',p3:'Bedank dich für den Schlüssel. Wo ist das Zimmer?'},
 fragen:{
  k1:[['Wie spreche ich πρωινό?','In drei Stücken: *pro-i-nó*. Das Ende ist laut.','proino'],['Warum klingt ασανσέρ bekannt?','Es kommt aus dem Französischen: „ascenseur“.','asanser']],
  k2:[['Warum τρεις und nicht τρία?','*Τρία* sagst du bei Euro, *τρεις* bei Nächten. Mehr dazu kommt gleich bei der Grammatik.','trisnychtes'],['Wie spreche ich νύχτα?','Das *υ* klingt wie i: *níchta*. Das *χ* ist das ch aus „ach“.','mianychta']],
  k3:[['Wie sage ich meinen Namen?','Sag *στο όνομα* und danach deinen Familiennamen.','onoma'],['Warum Βέμπερ mit Β?','*Β* klingt wie w, und *μπ* klingt wie b. So wird aus Weber *Βέμπερ*.','onoma'],['Was heißt κράτηση?','„Reservierung“. *Έχω κράτηση* heißt „Ich habe reserviert“.','kratisi']],
  k4:[['Heißt με auch hier mit?','Ja, wie bei *με γάλα*. Und *χωρίς* heißt „ohne“.','meproino'],['Und im Erdgeschoss?','Das heißt *στο ισόγειο* (sto issójio).']],
  h:[['Was heißt Καλή διαμονή?','„Schönen Aufenthalt!“ Das wünscht man dir im Hotel.','k4']],
  blatt:[['Was heißt der Satz?','„Ich habe für zwei Nächte reserviert.“','satz']],
  selbst:[['Welche Wörter brauche ich?','*Έχω κράτηση*, *στο όνομα Βέμπερ* und *πού είναι το δωμάτιο;*'],['Darf ich meinen Namen nehmen?','Ja, gern. Schreib ihn statt *Βέμπερ*.']],
  reiter:[['Gilt das auch für Koffer?','Ja: *μία βαλίτσα*, *δύο βαλίτσες*. Das Ende ändert sich genauso.','r1'],['Warum πρώτο ohne ς?','„Der erste Stock“ heißt *ο πρώτος όροφος*. Nach *στον* fällt das *ς* weg, wie bei *έναν καφέ*.','r3']],
  wahl1:[['Warum νύχτες?','Es sind zwei Nächte. Aus *νύχτα* wird *νύχτες*.','f1']],
  wahl2:[['Warum nicht τρία?','*Τρία* passt zu Wörtern mit *το* und zu Euro. Es heißt *η νύχτα*, darum *τρεις*.','f2']],
  lesen:[['Was heißt έχει κράτηση?','„Sie hat reserviert“. *Έχω* heißt „ich habe“, *έχει* heißt „sie hat“.','t2'],['Warum Η Σοφία?','Vor Namen steht auf Griechisch „der“ oder „die“: *η Σοφία*.','t1']],
  frage:[['Wo steht die Antwort?','Such das Wort *δωμάτιο*. Danach steht der Stock.','t3']],
  sprechen:[['Was heißt Έχετε κράτηση;','„Haben Sie reserviert?“','k1'],['Was heißt κλειδί σας?','„Ihr Schlüssel“. Das *σας* steht auf Griechisch dahinter.','k3'],['Wo ist der Aufzug?','Gleich hier: *Το ασανσέρ είναι εδώ.*','k4']]},
 glossar:{
  'δωμάτιο':['Zimmer','*Δωμάτιο* (domátio) heißt „Zimmer“.','domatio'],'κλειδί':['Schlüssel','*Κλειδί* (klidí) heißt „Schlüssel“.','klidi'],'πρωινό':['Frühstück','*Πρωινό* (proinó) heißt „Frühstück“.','proino'],'ασανσέρ':['Aufzug','*Ασανσέρ* (assansér) heißt „Aufzug“.','asanser'],'ξενοδοχείο':['Hotel','*Ξενοδοχείο* (xenodochío) heißt „Hotel“.','xenodochio'],
  'μία':['eine','*Μία* (mía) heißt „eine“: *μία νύχτα*.','mianychta'],'νύχτα':['Nacht','*Νύχτα* (níchta) heißt „Nacht“.','mianychta'],'νύχτες':['Nächte','*Νύχτες* (níchtes) heißt „Nächte“.','dyonychtes'],'τρεις':['drei','*Τρεις* (tris) heißt „drei“: *τρεις νύχτες*.','trisnychtes'],'τρία':['drei','*Τρία* (tría) heißt „drei“: *τρία ευρώ*.','r2'],
  'κράτηση':['Reservierung','*Κράτηση* (krátissi) heißt „Reservierung“.','kratisi'],'όνομα':['Name','*Όνομα* (ónoma) heißt „Name“. *Στο όνομα*: auf den Namen.','onoma'],'Βέμπερ':['Weber','*Βέμπερ* ist der Name Weber mit griechischen Buchstaben. Du kannst deinen eigenen Namen sagen.','onoma'],
  'στον':['im','*Στον* (ston) heißt „im“ oder „zum“ bei Wörtern mit *ο*.','r3'],'πρώτο':['ersten','*Στον πρώτο όροφο* heißt „im ersten Stock“.','protos'],'δεύτερο':['zweiten','*Στον δεύτερο όροφο* heißt „im zweiten Stock“.','defteros'],'όροφο':['Stock','*Ο όροφος* (órofos) heißt „der Stock“. Nach *στον* fällt das *ς* weg.','protos'],
  'ωραία':['schön','*Ωραία* (oréa) heißt „schön“ oder „gut“.','k2'],'εντάξει':['in Ordnung','*Εντάξει* (endáxi) heißt „in Ordnung“.','k3'],'καλή':['gut, schön','*Καλή διαμονή!* heißt „Schönen Aufenthalt!“.','k4'],'διαμονή':['Aufenthalt','*Καλή διαμονή!* (kalí diamoní) heißt „Schönen Aufenthalt!“.','k4'],
  'Σοφία':['Sofia','*Σοφία* ist die Frau im Text.','t1'],'έχει':['sie hat','*Έχει* (échi) heißt „sie hat“ oder „er hat“.','t2'],'αεροδρόμιο':['Flughafen','*Στο αεροδρόμιο* heißt „zum Flughafen“. Das kennst du aus dem Taxi.']}});

/* ═══ 9 · AM BAHNHOF ═══ */
stunde('bahnhof',{ort:'bahnhof',er:'schalter',gast:'passantin',stimmen:{er:'M4',gast:'F1',wort:'F2',lesen:'F3'},bild:'elbillete',trennen:{'για Θεσσαλονίκη':'για Θεσσαλο\u00adνίκη'},
 karten:[
  {kopf:'bild',w:[['το τρένο','treno','tren','to tréno','der Zug'],['ο σταθμός','stathmos','estacion','o stathmós','der Bahnhof'],['το εισιτήριο','isitirio','elbillete','to issitírio','die Fahrkarte','Im Bus und im Theater heißt es genauso.'],['η αποβάθρα','apovathra','anden','i apowáthra','der Bahnsteig']]},
  {kopf:'bild',w:[['απλό','aplo','ida','apló','nur hin','Wörtlich heißt es „einfach“.'],['με επιστροφή','epistrofi','idavuelta','me epistrofí','hin und zurück','*Η επιστροφή* ist die Rückfahrt.'],['στις εφτά','stisefta','elsiebenuhr','stis eftá','um sieben'],['στις δέκα','stisdeka','elzehnuhr','stis déka','um zehn']]},
  {kopf:'bedeutung',sagt:'So kaufst du eine Fahrkarte. Hör zu und sprich nach.',w:[['ένα εισιτήριο','enaisitirio','elbillete','éna issitírio','eine Fahrkarte'],['για Θεσσαλονίκη','jathessaloniki','elthessaloniki','ja thessaloníki','nach Thessaloniki','Thessaloniki ist die zweitgrößte Stadt in Griechenland.'],['για Αθήνα','jaathina','elathen','ja athína','nach Athen'],['τι ώρα;','tiora','wannuhr','ti óra','um wie viel Uhr?','Zum Beispiel: *Τι ώρα φεύγει το τρένο;*, wann fährt der Zug?']]},
  {kopf:'bedeutung',sagt:'Abfahrt und Ankunft. Hör zu und sprich nach.',w:[['φεύγει','fevji','abfahrt','féwji','er fährt ab','Das *ευ* klingt hier wie „ew“.'],['φτάνει','ftani','ankunft','ftáni','er kommt an'],['από ποια αποβάθρα;','apopja','elwelchgleis','apó pja apowáthra','von welchem Bahnsteig?'],['από την αποβάθρα πέντε','apotin','elgleisfuenf','apó tin apowáthra pénde','von Bahnsteig fünf']]}],
 dialog:[['Γεια σας. Ορίστε;','Guten Tag. Bitte sehr?'],
  ['Ένα εισιτήριο για Θεσσαλονίκη, παρακαλώ.','Eine Fahrkarte nach Thessaloniki, bitte.'],
  ['Απλό ή με επιστροφή;','Nur hin oder hin und zurück?'],
  ['Με επιστροφή. Τι ώρα φεύγει το τρένο;','Hin und zurück. Wann fährt der Zug?'],
  ['Φεύγει στις δέκα.','Er fährt um zehn.'],
  ['Από ποια αποβάθρα;','Von welchem Bahnsteig?'],
  ['Από την αποβάθρα πέντε. Τριάντα ευρώ, παρακαλώ.','Von Bahnsteig fünf. Dreißig Euro, bitte.']],
 text:[['Η Σοφία είναι στον σταθμό.','Sofia ist am Bahnhof.'],['Έχει ένα εισιτήριο για Αθήνα.','Sie hat eine Fahrkarte nach Athen.'],['Το τρένο φεύγει στις εφτά.','Der Zug fährt um sieben ab.'],['Φτάνει στις δέκα.','Er kommt um zehn an.'],['Καλό ταξίδι, Σοφία!','Gute Reise, Sofia!']],
 antworten:[['Um sieben Uhr',0],['Um zehn Uhr',1]],
 hoeren:[['elsiebenuhr',0,'Um sieben'],['elzehnuhr',1,'Um zehn'],['zwoelf',0,'Um zwölf']],
 satz:['Με','επιστροφή,','παρακαλώ.'],
 muster:['Ένα εισιτήριο','για Αθήνα,','απλό.','Τι ώρα φεύγει','το τρένο;'],
 reiter:[['τι ώρα<br>στις','τι ώρα φεύγει;<br>στις δέκα','Mit <b>τι ώρα</b> fragst du nach der Uhrzeit. Die Antwort beginnt mit <b>στις</b>, das heißt „um“.'],
  ['φεύγει<br>φτάνει','φεύγει στις εφτά<br>φτάνει στις δέκα','<b>φεύγει</b> heißt „er fährt ab“, <b>φτάνει</b> heißt „er kommt an“. Das „er“ steckt schon im Wort.'],
  ['για<br>από','για Αθήνα<br>από ποια αποβάθρα;','<b>για</b> heißt hier „nach“: Da fährst du hin. <b>από</b> heißt „von“: Da fährst du los.']],
 wahl:[['Το τρένο <em>…</em> στις δέκα.',[['φτάνει',0],['φεύγει',1]],'Το τρένο φεύγει στις δέκα.'],['Ένα εισιτήριο <em>…</em> Αθήνα.',[['για',1],['από',0]],'Ένα εισιτήριο για Αθήνα.']],
 falsch:['Φεύγει στις εφτά.','Στις δέκα, παρακαλώ.','Απλό, παρακαλώ.'],
 tisch:[null,null,null,'elbillete'],
 sagt:{h1:'Eine Frau kauft eine Fahrkarte. Hör gut zu. Wann fährt der Zug?',s2:'Eine Fahrkarte nach Athen, nur hin. Wann fährt der Zug?',g1:'Drei kleine Helfer vom Bahnhof. Blättere mit den Reitern.',g2:'Der Zug fährt um zehn ab. Welches Wort passt?',g3:'Du möchtest nach Athen fahren. Welches Wort passt?',l2:'Wann kommt der Zug an?',
  p1:'Du bist am Schalter. Kauf eine Fahrkarte nach Thessaloniki.',p2:'Du willst auch wieder zurück. Frag, wann der Zug fährt.',p3:'Er fährt um zehn. Frag nach dem Bahnsteig.'},
 fragen:{
  k1:[['Zug oder Bahnhof?','*Το τρένο* ist der Zug, *ο σταθμός* ist der Bahnhof.'],['Wie spreche ich εισιτήριο?','Vier i und am Ende ein o: i, si, ti, ri, o. Laut ist das „ti“.','isitirio']],
  k2:[['Was heißt απλό?','„Einfach“. Am Bahnhof heißt das: Du fährst nur hin und nicht zurück.','aplo'],['Was heißt στις?','Bei der Uhrzeit heißt es „um“: *στις δέκα*, um zehn.','stisdeka']],
  k3:[['Heißt για nicht „für“?','Doch. Vor einem Ort, zu dem du fährst, heißt es aber „nach“: *για Αθήνα*.','jaathina'],['Wie frage ich nach dem Zug?','*Τι ώρα φεύγει το τρένο;* Das heißt: Wann fährt der Zug?','du2']],
  k4:[['Wie spreche ich φεύγει?','Das *ευ* klingt hier wie „ew“, das *γ* wie j: *φεύγει*.','fevji'],['Wie spreche ich ποια?','In einem Stück, wie „pja“.','apopja']],
  h:[['Was heißt πέντε?','„Fünf“. Das ist hier der Bahnsteig, nicht die Uhrzeit.','k4']],
  blatt:[['Was heißt das?','„Hin und zurück, bitte.“ So antwortest du am Schalter.','satz']],
  selbst:[['Welche Wörter brauche ich?','*Ένα εισιτήριο*, *για Αθήνα*, *απλό*, *τι ώρα*, *φεύγει* und *το τρένο*.'],['Wo steht απλό?','Du kannst es ans Ende setzen, wie hier. *Ένα απλό εισιτήριο* ist auch richtig.','muster']],
  reiter:[['Warum steht da kein „er“?','Das Ende sagt es schon: *φεύγει* heißt „er fährt ab“. Es kann auch „sie“ oder „es“ heißen.','r2'],['Sage ich bei jeder Uhrzeit στις?','Fast. Nur bei „um eins“ heißt es *στη μία*.','r1']],
  wahl1:[['Warum nicht φτάνει?','*Φτάνει* heißt „er kommt an“. Hier fährt der Zug aber ab.','f1']],
  wahl2:[['Warum nicht από?','*Από* heißt „von“. Du möchtest aber nach Athen fahren, also *για*.','f2']],
  lesen:[['Warum σταθμό ohne ς?','Nach *στον* fällt das *ς* weg: *ο σταθμός*, aber *στον σταθμό*.','t1'],['Was heißt έχει?','„Sie hat“. „Ich habe“ heißt *έχω*.','t2']],
  frage:[['Wo steht die Antwort?','Such nach *φτάνει*. Das heißt „er kommt an“. Dahinter steht die Uhrzeit.','t4']],
  sprechen:[['Was heißt Απλό ή με επιστροφή;','„Nur hin oder hin und zurück?“ Das fragt man dich am Schalter oft.','k2'],['Was heißt Ορίστε;','Mit Fragezeichen heißt es „Bitte sehr?“. Du kannst dann sagen, was du möchtest.','k1']]},
 glossar:{
  'για Θεσσαλο\u00adνίκη':['nach Thessaloniki','*Για Θεσσαλονίκη* (ja thessaloníki) heißt „nach Thessaloniki“.','jathessaloniki'],
  'εισιτήριο':['Fahrkarte','*Εισιτήριο* (issitírio) heißt „Fahrkarte“.','isitirio'],'επιστροφή':['Rückfahrt','*Με επιστροφή* (me epistrofí) heißt „hin und zurück“.','epistrofi'],'σταθμό':['Bahnhof','*Στον σταθμό* (ston stathmó) heißt „am Bahnhof“. Nach *στον* fällt das *ς* weg.','t1'],
  'στις':['um','*Στις* (stis) heißt bei der Uhrzeit „um“: *στις δέκα*, um zehn.','stisdeka'],'εφτά':['sieben','*Εφτά* (eftá) heißt „sieben“.','stisefta'],'δέκα':['zehn','*Δέκα* (déka) heißt „zehn“.','stisdeka'],'πέντε':['fünf','*Πέντε* (pénde) heißt „fünf“.','k4'],
  'για':['nach, für','*Για* (ja) heißt hier „nach“: *για Αθήνα*, nach Athen. Sonst heißt es oft „für“.','jaathina'],'Θεσσαλονίκη':['Thessaloniki','*Θεσσαλονίκη* (thessaloníki) ist eine große Stadt am Meer, im Norden von Griechenland.','jathessaloniki'],'Αθήνα':['Athen','*Αθήνα* (athína) ist die Hauptstadt von Griechenland.','jaathina'],
  'καλό':['gut','*Καλό* (kaló) heißt „gut“. *Καλό ταξίδι!*: Gute Reise!','t5'],'ταξίδι':['Reise','*Ταξίδι* (taxídi) heißt „Reise“.','t5'],
  'τι':['was','*Τι* (ti) heißt „was“. *Τι ώρα;* heißt „Um wie viel Uhr?“.','tiora'],'ώρα':['Uhr, Stunde','*Τι ώρα;* (ti óra) heißt „Um wie viel Uhr?“.','tiora'],
  'από':['von','*Από* (apó) heißt hier „von“: *από την αποβάθρα πέντε*, von Bahnsteig fünf.','k4'],'ποια':['welche, welcher','*Από ποια αποβάθρα;* (apó pja apowáthra) heißt „Von welchem Bahnsteig?“.','apopja'],'την':['der, dem','*Από την αποβάθρα* (apó tin apowáthra) heißt „vom Bahnsteig“.','apotin'],
  'ή':['oder','*Ή* (i) heißt „oder“.','k2'],'ορίστε':['bitte schön','*Ορίστε* (oríste) sagst du, wenn du etwas gibst. Als Frage heißt es „Bitte sehr?“.','k1'],'έχει':['sie hat','*Έχει* (échi) heißt „sie hat“ oder „er hat“.','t2'],'Σοφία':['Sofia','*Σοφία* ist die Frau im Text.','t1'],
  'κάνει':['es kostet','*Πόσο κάνει;* (pósso káni) heißt „Was kostet das?“.']}
});

/* ═══ 10 · BEIM ARZT ═══ */
stunde('arzt',{ort:'praxis',er:'aerztin',gast:'maria',stimmen:{er:'F5',gast:'F3',wort:'F2',lesen:'M1'},bild:'garganta',
 karten:[
  {kopf:'bild',w:[['το κεφάλι','kefali','cabeza','to kefáli','der Kopf'],['ο λαιμός','lemos','garganta','o lemós','der Hals'],['η κοιλιά','kilia','elbauch','i kiljá','der Bauch'],['η πλάτη','plati','espalda','i pláti','der Rücken']]},
  {kopf:'bild',w:[['ο γιατρός','jatros','arzt','o jatrós','der Arzt','Eine Ärztin ist *η γιατρός*.'],['ο πυρετός','piretos','fiebre','o piretós','das Fieber'],['το χάπι','chapi','pastilla','to chápi','die Tablette'],['η συνταγή','sintagi','elrezept','i sindají','das Rezept','Damit gehst du in die Apotheke.']]},
  {kopf:'bedeutung',sagt:'So sagst du, was dir fehlt. Hör zu und sprich nach.',w:[['με πονάει','meponai','tutweh','me ponái','mir tut … weh','Dahinter sagst du, was wehtut: *με πονάει το κεφάλι*.'],['έχω πυρετό','echopireto','krank','écho piretó','ich habe Fieber'],['από χθες','apochthes','seitgestern','apó chthés','seit gestern'],['περαστικά','perastika','besser','perastiká','gute Besserung']]},
  {kopf:'bedeutung',sagt:'Das hörst du in der Praxis. Hör zu und sprich nach.',w:[['τι έχετε;','tiechete','elwasfehlt','ti échete','Was fehlt Ihnen?','Wörtlich: Was haben Sie?'],['από πότε;','apopote','elseitwann','apó póte','Seit wann?'],['πάρτε ένα χάπι','partechapi','elnehmen','párte éna chápi','Nehmen Sie eine Tablette'],['μείνετε στο κρεβάτι','minete','descansar','mínete sto krewáti','Bleiben Sie im Bett']]}],
 dialog:[['Γεια σας. Τι έχετε;','Guten Tag. Was fehlt Ihnen?'],
  ['Με πονάει το κεφάλι.','Mir tut der Kopf weh.'],
  ['Από πότε;','Seit wann?'],
  ['Από χθες. Έχω πυρετό.','Seit gestern. Ich habe Fieber.'],
  ['Πάρτε ένα χάπι και μείνετε στο κρεβάτι.','Nehmen Sie eine Tablette und bleiben Sie im Bett.'],
  ['Εντάξει. Ευχαριστώ!','In Ordnung. Danke!'],
  ['Ορίστε, η συνταγή. Περαστικά!','Bitte schön, das Rezept. Gute Besserung!']],
 text:[['Ο Νίκος είναι στον γιατρό.','Nikos ist beim Arzt.'],['Τον πονάει η κοιλιά από χθες.','Ihm tut seit gestern der Bauch weh.'],['Ο γιατρός λέει: «Πάρτε ένα χάπι».','Der Arzt sagt: „Nehmen Sie eine Tablette“.'],['Ο Νίκος πάει στο φαρμακείο.','Nikos geht in die Apotheke.'],['Περαστικά, Νίκο!','Gute Besserung, Nikos!']],
 antworten:[['Der Bauch',1],['Der Hals',0]],
 hoeren:[['espalda',0,'Der Rücken'],['elbauch',0,'Der Bauch'],['cabeza',1,'Der Kopf']],
 satz:['Με πονάει','το κεφάλι','από χθες.'],
 muster:['Με πονάει','ο λαιμός','από χθες.','Έχω πυρετό.'],
 reiter:[['με<br>πονάει','με πονάει το κεφάλι<br>με πονάει η πλάτη','Das heißt: mir tut weh. Dahinter kommt der Körperteil, immer mit <b>ο</b>, <b>η</b> oder <b>το</b>.'],
  ['έχω','ο πυρετός<br>έχω πυρετό','<b>έχω</b> heißt „ich habe“. Bei Wörtern mit <b>ο</b> fällt dahinter das <b>ς</b> weg, wie bei <b>έναν καφέ</b>.'],
  ['από','από πότε;<br>από χθες','<b>από</b> heißt hier „seit“. Du hörst es in der Frage und in der Antwort.']],
 wahl:[['<em>…</em> πυρετό.',[['Με πονάει',0],['Έχω',1]],'Έχω πυρετό.'],['Με πονάει <em>…</em> κεφάλι.',[['το',1],['ο',0]],'Με πονάει το κεφάλι.']],
 falsch:['Περαστικά!','Ναι. Με πονάει ο λαιμός.','Από πότε;'],
 tisch:[null,null,'pastilla',null],
 sagt:{h1:'Eine Frau ist bei der Ärztin. Hör gut zu. Was tut ihr weh?',s2:'Seit gestern tut dir der Hals weh, und du hast Fieber.',g1:'Drei kleine Helfer für den Arzt. Blättere mit den Reitern.',g2:'Du hast Fieber. Was passt?',g3:'Dir tut der Kopf weh. Welches Wort passt?',l2:'Was tut Nikos weh?',
  p1:'Du bist bei der Ärztin. Sag ihr, dass dir der Kopf wehtut.',p2:'Sie fragt, seit wann. Seit gestern, und du hast Fieber.',p3:'Du sollst eine Tablette nehmen und ins Bett. Bedank dich.'},
 fragen:{
  k1:[['Hals oder Rücken?','*Ο λαιμός* ist der Hals, *η πλάτη* ist der Rücken.'],['Wie spreche ich κοιλιά?','Das *οι* klingt wie i. Am Ende sprichst du „lja“ in einem Stück.','kilia']],
  k2:[['Und eine Ärztin?','Sie heißt *η γιατρός*. Nur das kleine Wort davor ändert sich.','jatros'],['Woran erkenne ich eine Apotheke?','An einem grünen Kreuz. Auf dem Schild steht *ΦΑΡΜΑΚΕΙΟ*.','t4'],['Was mache ich im Notfall?','In Griechenland und in ganz Europa rufst du die 112 an.']],
  k3:[['Wie benutze ich με πονάει?','Sag dahinter den Körperteil: *με πονάει το κεφάλι*, mir tut der Kopf weh.','r1'],['Wie spreche ich χθες?','Erst ch wie in „ach“, dann das scharfe th. Viele sagen auch *χτες*, das ist leichter.','apochthes']],
  k4:[['Muss ich das selbst sagen?','Nein. Das sagt die Ärztin. Du sollst es nur verstehen.'],['Woran höre ich, dass sie mich siezt?','Am Ende: *έχετε*, *πάρτε* und *μείνετε* sagt man zu Leuten, die man siezt.','tiechete']],
  h:[['Was heißt Τι έχετε?','„Was fehlt Ihnen?“ So fragt die Ärztin am Anfang.','k1']],
  blatt:[['Was heißt με πονάει?','„Mir tut weh“. Danach kommt der Körperteil.','meponai']],
  selbst:[['Welche Wörter brauche ich?','*Με πονάει*, *ο λαιμός*, *από χθες* und *έχω πυρετό*.']],
  reiter:[['Warum nicht „mein Kopf“?','Auf Griechisch sagst du „der Kopf“. Dass es deiner ist, sagt schon das *με*.','r1'],['Hieß από nicht „von“?','Doch. Vor einer Zeit heißt es aber „seit“: *από χθες*, seit gestern.','r3']],
  wahl1:[['Warum nicht με πονάει?','Das sagst du nur mit einem Körperteil. Fieber hast du: *έχω πυρετό*.','f1']],
  wahl2:[['Warum το und nicht ο?','Auf Deutsch heißt es „der Kopf“, auf Griechisch aber *το κεφάλι*. Lern das kleine Wort immer gleich mit.','f2']],
  lesen:[['Was heißt τον πονάει?','„Ihm tut weh“. Bei dir selbst sagst du *με πονάει*.','t2'],['Warum heißt er einmal Νίκο?','Wenn du einen Mann ansprichst, fällt das *ς* am Ende oft weg: *Νίκο!*','t5']],
  frage:[['Wo steht die Antwort?','Such nach *πονάει*. Der Körperteil steht dahinter.','t2']],
  sprechen:[['Was heißt Από πότε?','„Seit wann?“ Antworte mit *από*, zum Beispiel *από χθες*.','k2'],['Wann sage ich περαστικά?','Wenn jemand krank ist. Es heißt „gute Besserung“. Der Kranke selbst sagt danach *ευχαριστώ*.','k4']]},
 glossar:{
  'εντάξει':['in Ordnung','*Εντάξει* (endáxi) heißt „in Ordnung“.','du3'],
  'με':['mir, mit','*Με πονάει* (me ponái) heißt „mir tut weh“. Sonst heißt *με* oft „mit“: *με γάλα*.','meponai'],'πονάει':['es tut weh','*Με πονάει* (me ponái) heißt „mir tut weh“.','meponai'],'τον':['ihm, ihn','*Τον πονάει* (ton ponái) heißt „ihm tut weh“.','t2'],
  'έχω':['ich habe','*Έχω πυρετό* (écho piretó) heißt „Ich habe Fieber“.','echopireto'],'πυρετό':['Fieber','*Έχω πυρετό* (écho piretó) heißt „Ich habe Fieber“. Bei Wörtern mit *ο* fällt nach *έχω* das *ς* weg.','echopireto'],
  'από':['seit','*Από* (apó) heißt hier „seit“: *από χθες*, seit gestern.','apochthes'],'χθες':['gestern','*Χθες* (chthes) heißt „gestern“.','apochthes'],'πότε':['wann','*Πότε* (póte) heißt „wann“. *Από πότε;*: Seit wann?','apopote'],
  'τι':['was','*Τι έχετε;* (ti échete) heißt „Was fehlt Ihnen?“.','tiechete'],'έχετε':['Sie haben','*Έχετε* (échete) heißt „Sie haben“. *Τι έχετε;*: Was fehlt Ihnen?','tiechete'],'πάρτε':['nehmen Sie','*Πάρτε* (párte) heißt „Nehmen Sie“.','partechapi'],'χάπι':['Tablette','*Χάπι* (chápi) heißt „Tablette“.','chapi'],
  'μείνετε':['bleiben Sie','*Μείνετε* (mínete) heißt „Bleiben Sie“.','minete'],'στο':['im, in die','*Στο* (sto) ist *σε* und *το* zusammen: *στο κρεβάτι*, im Bett.','minete'],'κρεβάτι':['Bett','*Κρεβάτι* (krewáti) heißt „Bett“.','minete'],
  'στον':['beim, zum','*Στον γιατρό* (ston jatró) heißt „beim Arzt“ oder „zum Arzt“.','t1'],'γιατρό':['Arzt','*Στον γιατρό* (ston jatró) heißt „beim Arzt“. Nach *στον* fällt das *ς* weg.','t1'],'λέει':['er sagt','*Λέει* (léi) heißt „er sagt“ oder „sie sagt“.','t3'],'φαρμακείο':['Apotheke','*Φαρμακείο* (farmakío) heißt „Apotheke“.','t4'],'πάει':['er geht','*Πάει* (pái) heißt „er geht“ oder „sie geht“.','t4'],
  'Νίκος':['Nikos','*Νίκος* ist der Mann im Text.','t1'],'Νίκο':['Nikos','*Νίκο!* sagst du, wenn du Nikos ansprichst. Dann fällt das *ς* weg.','t5'],'γεια σας':['guten Tag','*Γεια σας* (ja sas) sagst du beim Kommen und beim Gehen.','k1']}
});

/* ═══ 11 · ÜBER DAS WETTER ═══ */
stunde('wetter',{ort:'garten',er:'nachbar',gast:'maria',stimmen:{er:'M3',gast:'F3',wort:'F2',lesen:'F1'},bild:'paraguas',
 klang:[['αυ','au','αύριο','aw: αύριο','*αυ* klingt wie „aw“, vor manchen Buchstaben auch wie „af“. Du hörst *αύριο*, das heißt „morgen“.']],
 karten:[
  {kopf:'bild',w:[['ο ήλιος','ilios','hsol','o íljos','die Sonne'],['η βροχή','vrochi','regen','i wrochí','der Regen'],['ο αέρας','aeras','viento','o aéras','der Wind','Es heißt auch „die Luft“.'],['η ομπρέλα','ombrela','paraguas','i ombréla','der Schirm']]},
  {kopf:'bild',w:[['κάνει ζέστη','zesti','hcalor','káni sésti','es ist warm'],['κάνει κρύο','krio','hfrio','káni krío','es ist kalt'],['έχει ήλιο','echiilio','hsol','échi íljo','die Sonne scheint','Wörtlich: Es hat Sonne.'],['βρέχει','vrechi','llueve','wréchi','es regnet']]},
  {kopf:'bedeutung',sagt:'Heute und morgen. Hör zu und sprich nach.',w:[['σήμερα','simera','heute','símera','heute'],['αύριο','avrio','morgen','áwrio','morgen'],['θα βρέξει','thavrexi','elregenmorgen','tha wréxi','es wird regnen'],['τα λέμε αύριο','taleme','elbismorgen','ta léme áwrio','bis morgen','Wörtlich: Wir reden morgen.']]},
  {kopf:'bedeutung',sagt:'So redest du mit deinem Nachbarn. Hör zu und sprich nach.',w:[['τι ωραία μέρα!','oreamera','elschoenertag','ti oréa méra','Was für ein schöner Tag!'],['νομίζω','nomizo','elglaube','nomíso','ich glaube'],['θα πάρω ομπρέλα','thaparo','elschirmmit','tha páro ombréla','ich nehme einen Schirm'],['καλή ιδέα','kaliidea','elidee','kalí idéa','gute Idee']]}],
 dialog:[['Τι ωραία μέρα σήμερα!','Was für ein schöner Tag heute!'],
  ['Ναι! Έχει ήλιο και κάνει ζέστη.','Ja! Die Sonne scheint und es ist warm.'],
  ['Και αύριο;','Und morgen?'],
  ['Αύριο θα βρέξει, νομίζω.','Morgen wird es regnen, glaube ich.'],
  ['Θα βρέξει; Θα πάρω ομπρέλα!','Es wird regnen? Ich nehme einen Schirm mit!'],
  ['Καλή ιδέα. Τα λέμε αύριο!','Gute Idee. Bis morgen!'],
  ['Τα λέμε αύριο. Γεια!','Bis morgen. Tschüss!']],
 text:[['Σήμερα κάνει κρύο στην Αθήνα.','Heute ist es kalt in Athen.'],['Βρέχει και έχει αέρα.','Es regnet und ist windig.'],['Η Ελένη έχει ομπρέλα.','Eleni hat einen Schirm.'],['Αύριο θα έχει ήλιο.','Morgen wird die Sonne scheinen.'],['Τα λέμε αύριο, Ελένη!','Bis morgen, Eleni!']],
 antworten:[['Es regnet',0],['Die Sonne scheint',1]],
 hoeren:[['llueve',1,'Regen'],['hsol',0,'Sonne'],['hfrio',0,'Kälte']],
 satz:['Σήμερα','έχει ήλιο','και κάνει','ζέστη.'],
 muster:['Σήμερα','κάνει κρύο.','Αύριο','θα βρέξει.'],
 reiter:[['κάνει<br>έχει','κάνει ζέστη<br>έχει ήλιο','Bei warm und kalt sagst du <b>κάνει</b>, wörtlich „es macht“. Bei Sonne sagst du <b>έχει</b>, wörtlich „es hat“.'],
  ['θα','σήμερα βρέχει<br>αύριο θα βρέξει','<b>θα</b> zeigt: Das kommt erst noch. Das Wort dahinter ändert sich oft ein bisschen.'],
  ['ήλιος<br>ήλιο','ο ήλιος<br>έχει ήλιο','<b>ο ήλιος</b> ist ein Wort mit <b>ο</b>. Nach <b>έχει</b> fällt da das <b>ς</b> weg, wie bei <b>έναν καφέ</b>.']],
 wahl:[['Σήμερα έχει <em>…</em>.',[['ήλιος',0],['ήλιο',1]],'Σήμερα έχει ήλιο.'],['Αύριο <em>…</em> βρέξει.',[['θα',1],['κάνει',0]],'Αύριο θα βρέξει.']],
 falsch:['Καλή ιδέα! Θα πάρω ομπρέλα.','Σήμερα βρέχει, νομίζω.','Ευχαριστώ. Πόσο κάνει;'],
 tisch:[null,null,'paraguas',null],
 sagt:{h1:'Zwei Nachbarn reden. Hör gut zu. Wie wird das Wetter morgen?',s2:'Heute ist es kalt. Morgen regnet es. Schreib beides auf.',g1:'Drei kleine Helfer für das Wetter. Blättere mit den Reitern.',g2:'Heute scheint die Sonne. Welches Wort passt?',g3:'Es regnet erst morgen. Welches Wort passt?',l2:'Wie wird das Wetter in Athen morgen?',
  p1:'Dein Nachbar freut sich. Sag: Die Sonne scheint, und es ist warm.',p2:'Er fragt nach morgen. Du glaubst, dass es regnet.',p3:'Er nimmt einen Schirm mit. Gute Idee! Verabschiede dich.'},
 fragen:{
  klang:[['Klingt αυ nie wie au?','Fast nie. In *αύριο* hörst du „aw“, in anderen Wörtern „af“. Das kennst du schon von *ευ*.','avrio']],
  k1:[['Warum „der“ Sonne?','Auf Griechisch ist die Sonne männlich: *ο ήλιος*. Der Regen ist weiblich: *η βροχή*.','ilios'],['Wie spreche ich ομπρέλα?','In der Mitte klingt *μπ* wie „mb“ oder nur wie „b“. Beides ist richtig.','ombrela']],
  k2:[['Warum heißt es κάνει?','Das kennst du von *πόσο κάνει;*. Eigentlich heißt es „es macht“. Auf Griechisch macht es also warm oder kalt.','zesti'],['Regen oder regnet?','*Η βροχή* ist der Regen, *βρέχει* heißt „es regnet“.','vrechi']],
  k3:[['Βρέχει oder θα βρέξει?','*Βρέχει*: Es regnet jetzt. *Θα βρέξει*: Es wird später regnen.','thavrexi'],['Sage ich τα λέμε zu jedem?','Zu Nachbarn und Freunden ja. Im Amt oder beim Arzt sagst du besser *γεια σας*.','taleme']],
  k4:[['Wo steht νομίζω?','Du kannst es einfach ans Ende setzen: *Θα βρέξει, νομίζω.*','g2'],['Fehlt da nicht „einen“?','Nein. Auf Griechisch reicht *θα πάρω ομπρέλα*, wörtlich „ich werde Schirm nehmen“.','thaparo']],
  h:[['Woran höre ich, dass es morgen ist?','Am Wort *αύριο*. Das heißt „morgen“.','avrio']],
  blatt:[['Heißt και „und“?','Ja. *Και* heißt „und“. Es klingt wie „ke“.','satz']],
  selbst:[['Welche Wörter brauche ich?','*Σήμερα*, *κάνει κρύο*, *αύριο* und *θα βρέξει*.']],
  reiter:[['Und wenn es windig ist?','Dann sagst du auch *έχει*: *έχει αέρα*.','t2'],['Höre ich auch έχει ζέστη?','Ja, manche sagen es so. Mit *κάνει ζέστη* machst du alles richtig.','zesti']],
  wahl1:[['Warum nicht ήλιος?','*Ο ήλιος* heißt „die Sonne“. Nach *έχει* fällt bei Wörtern mit *ο* das *ς* weg: *έχει ήλιο*.','f1']],
  wahl2:[['Warum nicht κάνει?','*Κάνει* sagst du bei warm und kalt. Hier geht es um morgen, also brauchst du *θα*.','f2']],
  lesen:[['Was heißt θα έχει ήλιο?','„Die Sonne wird scheinen“. *Θα* zeigt: Das kommt erst noch.','t4'],['Was heißt έχει αέρα?','„Es ist windig“. Wörtlich: Es hat Wind.','t2']],
  frage:[['Wo steht die Antwort?','Such das Wort *αύριο*. Dahinter steht, was kommt.','t4']],
  sprechen:[['Was heißt Τα λέμε?','„Bis dann“. Mit *αύριο* heißt es „bis morgen“.','k4'],['Kann ich nur γεια sagen?','Ja, zu Freunden und Nachbarn. Es heißt „hallo“ und auch „tschüss“.','k4']]},
 glossar:{
  'κάνει':['es macht','*Κάνει* (káni) sagst du bei warm und kalt: *κάνει ζέστη*, *κάνει κρύο*. In *πόσο κάνει;* heißt es „es kostet“.','r1'],'ζέστη':['Wärme','*Κάνει ζέστη* (káni sésti) heißt „Es ist warm“.','zesti'],'κρύο':['Kälte','*Κάνει κρύο* (káni krío) heißt „Es ist kalt“.','krio'],
  'έχει':['es hat, sie hat','*Έχει ήλιο* (échi íljo) heißt „Die Sonne scheint“. *Η Ελένη έχει ομπρέλα*: Eleni hat einen Schirm.','echiilio'],'ήλιο':['Sonne','*Έχει ήλιο* (échi íljo) heißt „Die Sonne scheint“.','echiilio'],'αέρα':['Wind','*Έχει αέρα* (échi aéra) heißt „Es ist windig“.','t2'],
  'θα':['werden','*Θα* (tha) zeigt, dass etwas später passiert: *θα βρέξει*, es wird regnen.','thavrexi'],'βρέξει':['regnen','*Θα βρέξει* (tha wréxi) heißt „Es wird regnen“.','thavrexi'],'πάρω':['nehmen','*Θα πάρω ομπρέλα* (tha páro ombréla) heißt „Ich nehme einen Schirm mit“.','thaparo'],
  'τα':['die, es','*Τα λέμε αύριο* (ta léme áwrio) heißt „Bis morgen“. Merk es dir als ein Stück.','taleme'],'λέμε':['wir sagen','*Τα λέμε αύριο* (ta léme áwrio) heißt „Bis morgen“.','taleme'],
  'τι':['was, was für ein','*Τι ωραία μέρα!* (ti oréa méra) heißt „Was für ein schöner Tag!“.','oreamera'],'ωραία':['schön','*Ωραία* (oréa) heißt „schön“.','oreamera'],'μέρα':['Tag','*Μέρα* (méra) heißt „Tag“.','oreamera'],'καλή':['gut','*Καλή* (kalí) heißt „gut“. *Καλή ιδέα*: gute Idee.','kaliidea'],'ιδέα':['Idee','*Ιδέα* (idéa) heißt „Idee“.','kaliidea'],
  'γεια':['tschüss, hallo','*Γεια* (ja) sagst du zu Freunden und Nachbarn, beim Kommen und beim Gehen.','k4'],'στην':['in','*Στην Αθήνα* (stin athína) heißt „in Athen“.','t1'],'Αθήνα':['Athen','*Αθήνα* (athína) ist die Hauptstadt von Griechenland.','t1'],'Ελένη':['Eleni','*Ελένη* ist die Frau im Text.','t3']}
});
})(window);
