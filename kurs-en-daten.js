/* SPIKIU · KURS ENGLISCH · DATEN (30.12.2026) — für Deutschsprachige, A1. Muster: kurs-daten.js, Regeln: KURS-SPRACHEN.md, Stand: KURS-EN.md
   Lektion 1 hat seit 01.01.2027 eigene Wörter, ein eigenes Gespräch und einen eigenen Text (unten, EIGEN): Regel 0, alles steht vorher auf einer Karte.
   lernpfad-daten-en.js und damit die alte App bleiben unverändert. Englisch ist amerikanisch. */
(function(w){
'use strict';
const L=w.SpikiuLernpfadEN,vorher=L.station.bind(L),zeile=(wer,z,de)=>({wer,z,na:{de}});
const EIGEN={cafe:{
 wortschatz:[['a coffee','ein Kaffee'],['a tea','ein Tee'],['milk','Milch'],['water','Wasser'],
  ['hi','hallo'],['please','bitte'],['thanks','danke'],['no, thanks','nein, danke'],
  ['for here','zum Hiertrinken'],['to go','zum Mitnehmen'],['three fifty','drei fünfzig'],['have a great day','schönen Tag noch'],
  ['what can I get you?','Was darf es sein?'],['for here or to go?','Hier trinken oder mitnehmen?'],['anything else?','Sonst noch etwas?'],['how much is it?','Was kostet das?'],
  ['with milk','mit Milch'],['sugar','Zucker'],['without sugar','ohne Zucker'],['an apple juice','ein Apfelsaft']].map(([z,de])=>({z,na:{de}})),
 dialog:{zeilen:[zeile('spikiu','Hi! What can I get you?','Hallo! Was darf es sein?'),zeile('lerner','A coffee, please.','Einen Kaffee, bitte.'),
  zeile('spikiu','For here or to go?','Hier trinken oder mitnehmen?'),zeile('lerner','For here, please.','Zum Hiertrinken, bitte.'),
  zeile('spikiu','Anything else?','Sonst noch etwas?'),zeile('lerner','No, thanks. How much is it?','Nein, danke. Was kostet das?')]},
 abrundung:zeile('spikiu','Three fifty, please. Thanks! Have a great day!','Drei fünfzig, bitte. Danke! Schönen Tag noch!'),
 lesetext:{z:'Marta is in a café. She orders a coffee with milk and an apple juice. The coffee is for here. The apple juice is to go.',
  na:{de:'Marta ist in einem Café. Sie bestellt einen Kaffee mit Milch und einen Apfelsaft. Den Kaffee trinkt sie dort. Den Apfelsaft nimmt sie mit.'},
  optionen:[{na:{de:'Den Kaffee'},richtig:false},{na:{de:'Den Apfelsaft'},richtig:true},{na:{de:'Beides'},richtig:false}]},
 schreibaufgabe:{muster:'A tea without sugar, please. How much is it?'}}};
L.station=(stufe,t)=>{const S=vorher(stufe,t);return EIGEN[t]?{...S,...EIGEN[t]}:S};
w.KursDaten={
 stufe:'a1',sprache:'en',gruss:'Ich bringe dir Englisch bei.',
 stunden:[['cafe','cafe'],['restaurant','pescado'],['einkaufen','korb'],['wegbeschreibung','weg'],['taxi','taxi'],['familie','familia'],['hotel','cama'],['bahnhof','tren'],['arzt','medico'],['wetter','sol']],
 /* Spikius Sätze. Ohne „cafe-“ davor: dieselbe Aufnahme wie im spanischen Kurs (kopiert). Keine englischen Wörter hinein. */
 spikiu:{
  'w1':'Tipp auf jedes Bild. Hör zu und sprich nach.',
  'w3':'Vier neue Wörter. Hör zu und sprich nach.',
  'w2':'Jetzt aus dem Kopf: Hör zu und tipp auf das richtige Bild.',
  'w5':'Diese Wörter brauchst du überall. Tipp darauf und sprich nach.',
  'w6':'Jetzt aus dem Kopf: Hör zu und tipp auf die richtige Bedeutung.',
  'h1':'Eine Frau ist im Café. Hör gut zu. Was bekommt sie?',
  'h2':'Auf diesen Satz kommt es an. Hör noch einmal hin.',
  'h3':'Auf diese zwei Sätze kommt es an. Hör noch einmal hin.',
  'h4':'Das ist die richtige Antwort. Tipp darauf.',
  'h5':'Richtig! Das haben die beiden gesagt. Tipp auf einen Satz.',
  'cafe-heft':'Hol dir ein Heft und einen Stift. Das ist ab jetzt dein Englischheft.',
  's1':'Schreib diesen Satz in dein Heft und sprich ihn laut mit.',
  'cafe-w7':'Diese vier Sätze brauchst du im Café. Hör zu und sprich nach.',
  'cafe-s2':'Jetzt du: Bestell einen Tee ohne Zucker und frag, was er kostet.',
  's3':'Vergleich mit deinem Heft. Stimmt alles?',
  'g1':'Drei kleine Helfer aus dem Café. Blättere mit den Reitern.',
  'cafe-g2':'Du möchtest einen Apfelsaft. Welches Wort passt?',
  'g3':'Du möchtest den Tee ohne Zucker. Welches Wort passt?',
  'l1':'Hör zu und lies mit. Tipp auf einen Satz, wenn du ihn nicht verstehst.',
  'cafe-l2':'Was nimmt Marta mit?',
  'p1':'Jetzt bist du der Gast. Bestell einen Kaffee.',
  'cafe-p2':'Er fragt: hier trinken oder mitnehmen? Du bleibst hier.',
  'p3':'Er fragt, ob du noch etwas möchtest. Du willst bezahlen.',
  'cafe-p4':'Geschafft! Das war ein ganzes Gespräch auf Englisch.',
  'ende':'Die Lektion ist fertig. Bis zum nächsten Mal!',
  'u1':'Tipp auf Weiter. Oder such dir selbst etwas aus.',
  'toc':'Das sind deine zehn Lektionen.',
  'kenn':'Das kennst du schon. Wir gehen gleich weiter.'
 },
 seiten:{
  cafe:[
   ['w','karten',{sagt:'w1',woerter:['a coffee','a tea','milk','water']}],
   ['w','kopf',{sagt:'w2',woerter:['a coffee','a tea','milk','water'],fragt:['a tea','water','a coffee','milk']}],
   ['w','karten',{sagt:'w5',woerter:['hi','please','thanks','no, thanks']}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:['hi','please','thanks','no, thanks'],fragt:['thanks','hi','no, thanks','please']}],
   ['w','karten',{sagt:'w3',woerter:['for here','to go','three fifty','have a great day']}],
   ['w','kopf',{sagt:'w2',woerter:['for here','to go','three fifty','have a great day'],fragt:['have a great day','to go','for here','three fifty']}],
   ['w','karten',{sagt:'cafe-w7',woerter:['what can I get you?','for here or to go?','anything else?','how much is it?']}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:['what can I get you?','for here or to go?','anything else?','how much is it?'],fragt:['how much is it?','what can I get you?','anything else?','for here or to go?']}],
   ['h','dialog',{sagt:'h1',ort:'cafe',er:'kellner',gast:'passantin',ton:['k1','g1','k2','g2','k3','g3','k4'],wichtig:[1,3],bilder:[['togo',0,'Kaffee im Becher zum Mitnehmen'],['te',0,'Tee'],['cafe',1,'Kaffee in der Tasse']]}],
   ['w','karten',{sagt:'w3',woerter:['with milk','sugar','without sugar','an apple juice']}],
   ['w','kopf',{sagt:'w2',woerter:['with milk','sugar','without sugar','an apple juice'],fragt:['an apple juice','sugar','with milk','without sugar']}],
   ['s','heft',{sagt:'cafe-heft',tipps:['Ein Heft nur für Englisch.','Oben auf die Seite: Datum und „Im Café“.','Leg es immer an denselben Platz.']}],
   ['s','blatt',{sagt:'s1',zeilen:['A coffee','with milk,','please.'],ton:'satz'}],
   ['s','selbst',{sagt:'cafe-s2',danach:'s3',ton:'muster'}],
   ['g','reiter',{sagt:'g1',reiter:[
     ['a<br>an','a coffee<br>an apple juice','Beides heißt „ein“ oder „eine“. Beginnt das nächste Wort mit a, e, i, o oder u, sagst du meistens <b>an</b>.','r1'],
     ['with<br>without','a tea with sugar<br>a tea without sugar','<b>with</b> heißt mit, <b>without</b> heißt ohne.','r2'],
     ['I’d like','I’d like a coffee, please','So sagst du höflich „ich möchte“. Dahinter kommt einfach, was du willst.','r3']]}],
   ['g','wahl',{sagt:'cafe-g2',oben:'<em>…</em> apple juice',opt:[['a',0],['an',1]],ton:'f1'}],
   ['g','wahl',{sagt:'g3',oben:'a tea <em>…</em> sugar',opt:[['without',1],['with',0]],ton:'f2'}],
   ['l','lesen',{sagt:'l1',ton:['t1','t2','t3','t4']}],
   ['l','lesefrage',{sagt:'cafe-l2'}],
   ['p','gespraech',{ort:'cafe',er:'kellner',sagt:['p1','cafe-p2','p3','cafe-p4'],ton:['k1','du1','k2','du2','k3','du3','k4'],falsch:['No, thanks.','To go, please.','A tea, please.'],tisch:[null,null,'cafe','cafe']}]
  ]},
 /* Für scripts/kurs-aufnahmen.js: wer welche Stimme hat, und Sätze, die nur hier stehen */
 stimmen:{cafe:{er:'M3',gast:'F1',wort:'F2',lesen:'F4'}},
 aufnahme:{cafe:{satz:'A coffee with milk, please.',f1:'An apple juice.',f2:'A tea without sugar.'}},
 /* „Frag mich“ je Seite: [Frage, Antwort, Aufnahme?] · *Wort* = Englisch */
 fragen:{
  cafe:[
   [['Wo ist der, die, das?','Das gibt es im Englischen nicht. *The* steht für alle drei: *the coffee*, *the milk*, *the water*.'],['Wie spreche ich das w?','Mach die Lippen rund wie bei einem u und gleite dann weiter: *water*. Nicht wie das deutsche w.','water'],['Warum steht bei milk kein a?','*A coffee* ist eine Tasse Kaffee, *a tea* eine Tasse Tee. *Milk* und *water* heißen einfach „Milch“ und „Wasser“.']],
   [['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Bild leuchtet.'],['Muss ich alles sofort können?','Nein. Die Wörter kommen in dieser Lektion immer wieder.']],
   [['Wie spreche ich das th?','Leg die Zungenspitze leicht zwischen die Zähne und puste: *thanks*. Es ist kein s.','thanks'],['Sage ich please auch nach thanks?','Nein. *Please* sagst du nur, wenn du um etwas bittest. Was du auf *thanks* antwortest, lernst du später.','please'],['Kann ich zu jedem hi sagen?','Ja, im Café, im Geschäft und unter Freunden.','hi']],
   [['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und die richtige Antwort leuchtet.']],
   [['Was heißt three fifty genau?','Drei Dollar und fünfzig Cent. Beim Preis lässt man die Wörter für Dollar und Cent oft weg.','threefifty'],['Wann sage ich have a great day?','Wenn du dich verabschiedest. Viele Verkäufer sagen es nach dem Bezahlen.','greatday'],['Was heißt to go genau?','Zum Mitnehmen. Du bekommst den Kaffee im Becher mit Deckel.','togo']],
   [['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Bild leuchtet.']],
   [['Wer sagt was?','*What can I get you?*, *For here or to go?* und *Anything else?* sagt der Mann an der Theke. *How much is it?* fragst du.'],['Muss ich jedes Wort kennen?','Nein. Merk dir jeden Satz als ein Stück.'],['Duzt er mich?','Das hört man nicht. *You* heißt „du“ und auch „Sie“.','getyou']],
   [['Ich erkenne den Satz nicht','Tipp auf „Hilf mir“. Dann hörst du ihn noch einmal, und die richtige Antwort leuchtet.']],
   [['Das ging mir zu schnell','Tipp auf den Kreis im Bild. Dann hörst du alles noch einmal. Nach der richtigen Antwort kannst du jeden Satz lesen.'],['Was heißt for here?','„Zum Hiertrinken“. Man bekommt den Kaffee dann in der Tasse.','forhere']],
   [['Was ist der Unterschied zwischen with und without?','*With* heißt „mit“, *without* heißt „ohne“.','r2'],['Wie spreche ich sugar?','Vorne wie ein deutsches sch: *sugar*.','sugar'],['Wie spreche ich juice?','Vorne wie dsch in „Dschungel“. Das i hörst du nicht: *juice*.','applejuice'],['Warum an apple juice?','Vor a, e, i, o und u wird aus *a* meistens *an*. Das spricht sich leichter.','applejuice']],
   [['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Bild leuchtet.']],
   [['Geht auch ein Tablet?','Ja, wenn du mit einem Stift darauf schreibst. Leg dir dort ein eigenes Heft für Englisch an.'],['Warum mit der Hand?','Weil du dabei auf jeden Buchstaben achtest. Vielen Menschen hilft das, sich Wörter zu merken.']],
   [['Schreibe ich coffee groß?','Nein. Im Englischen schreibst du Dinge klein: *a coffee*. Groß sind nur das erste Wort im Satz, Namen und *I*, „ich“.'],['Was heißt with milk?','„Mit Milch“. *With* heißt „mit“.','withmilk']],
   [['Welche Wörter brauche ich?','*A tea*, *without sugar*, *please* und *How much is it?*'],['Muss es genau so heißen?','Nein. Es gibt oft mehrere gute Sätze. Wichtig ist, dass man dich versteht.']],
   [['Warum nur meistens an?','Es zählt, was du hörst. Darum heißt es *an hour*, „eine Stunde“: Das h ist stumm.','r1'],['Warum nicht I want?','*I want* heißt „ich will“ und klingt fordernd. *I’d like* ist freundlicher.','r3'],['Was ist das ’d?','Eine kurze Form. *I’d like* steht für *I would like*, „ich hätte gern“.','r3']],
   [['Wann a, wann an?','*An* steht meistens vor a, e, i, o und u: *an apple juice*. Sonst sagst du *a*: *a coffee*.','r1'],['Was heißt apple juice?','„Apfelsaft“. *Apple* ist der Apfel, *juice* ist der Saft.','applejuice']],
   [['Was heißt without?','„Ohne“. Zum Beispiel: *without sugar*, ohne Zucker.','nosugar'],['Wann sage ich with?','Wenn etwas dazukommt. *With* heißt „mit“: *with milk*, mit Milch.','withmilk']],
   [['Was heißt orders?','„Sie bestellt“. Bei *she* bekommt das Tunwort am Ende ein s: *I order*, *she orders*.','t2'],['Was heißt she?','„Sie“. So sprichst du von einer Frau.','t2'],['Ich verstehe einen Satz nicht','Tipp auf den Satz. Dann steht darunter, was er auf Deutsch heißt.']],
   [['Wo steht die Antwort?','Im letzten Satz: *The apple juice is to go.*','t4'],['Was heißt is?','„Ist“. *The coffee is for here*: Der Kaffee ist zum Hiertrinken.','t3']],
   [['Was sagt er am Ende?','Zuerst den Preis, drei fünfzig. Du bezahlst, er bedankt sich und sagt „Schönen Tag noch!“.','k4'],['Darf ich auch I’d like sagen?','Ja. *I’d like a coffee, please* ist genauso gut wie *A coffee, please*.','r3'],['Was antworte ich am Ende?','*Thanks* reicht. Das ist freundlich und passt immer.','thanks']]
  ],
  uebersicht:[['Was soll ich jetzt machen?','Tipp einfach auf „Weiter“. Dann bist du genau dort, wo du aufgehört hast.'],['Wozu sind die sechs Bereiche?','Wenn du nur eine Sache üben willst, zum Beispiel Hören. Dein Lesezeichen bleibt dabei liegen.']]
 },
 /* Zu JEDEM Wort eine einfache Antwort: Wort: [Deutsch, Antwort?, Aufnahme?]; Wörter aus dem Wortschatz: nur die Antwort */
 glossar:{
  cafe:{
   'hi':'*Hi* heißt „hallo“. Du kannst es zu jedem sagen.',
   'please':'*Please* heißt „bitte“. Du sagst es, wenn du etwas möchtest: *A coffee, please.* Als Antwort auf *thanks* passt es nicht.',
   'thanks':'*Thanks* heißt „danke“.','no, thanks':'*No, thanks* heißt „nein, danke“.',
   'for here':'*For here* heißt „zum Hiertrinken“. Das Gegenteil ist *to go*.',
   'to go':'*To go* heißt „zum Mitnehmen“. Du bekommst den Kaffee im Becher.',
   'three fifty':'*Three fifty* heißt „drei fünfzig“: drei Dollar und fünfzig Cent.',
   'have a great day':'*Have a great day!* heißt „Schönen Tag noch!“.',
   'what can I get you?':'*What can I get you?* heißt „Was darf es sein?“. Wörtlich: Was kann ich dir bringen?',
   'for here or to go?':'*For here or to go?* heißt „Hier trinken oder mitnehmen?“.',
   'anything else?':'*Anything else?* heißt „Sonst noch etwas?“.',
   'how much is it?':'*How much is it?* heißt „Was kostet das?“. Wörtlich: Wie viel ist es?',
   'an apple juice':'*An apple juice* heißt „ein Apfelsaft“.',
   'a':['ein, eine','*A* heißt „ein“ oder „eine“: *a coffee*, *a tea*.','r1'],
   'an':['ein, eine','*An* heißt auch „ein“ oder „eine“. Es steht meistens vor a, e, i, o und u: *an apple juice*.','applejuice'],
   'the':['der, die, das','*The* heißt „der“, „die“ und „das“. Es ändert sich nie.','t3'],
   'coffee':['Kaffee',null,'acoffee'],'tea':['Tee',null,'atea'],
   'with':['mit','*With* heißt „mit“: *with milk*, mit Milch.','withmilk'],
   'without':['ohne','*Without* heißt „ohne“: *without sugar*, ohne Zucker.','nosugar'],
   'I’d like':['ich möchte','*I’d like* heißt „ich möchte“. So bestellst du höflich: *I’d like a coffee.*','r3'],
   'I would like':['ich hätte gern','*I would like* ist die lange Form von *I’d like*. Beides heißt „ich möchte“.','r3'],
   'like':['mögen','*Like* heißt „mögen“. Hier steht es in *I’d like*: ich möchte.','r3'],
   'become':['werden','*Become* heißt „werden“, nicht „bekommen“.'],
   'apple juice':['der Apfelsaft',null,'applejuice'],'apple':['der Apfel'],'juice':['der Saft'],
   'and':['und'],'or':['oder',null,'heretogo'],'no':['nein',null,'nothanks'],'yes':['ja'],
   'what':['was','*What* heißt „was“. *What can I get you?*: Was darf es sein?','getyou'],
   'can':['kann','*Can I* heißt „kann ich“. *What can I get you?*: Was darf es sein?','getyou'],
   'I':['ich','*I* heißt „ich“. Du schreibst es immer groß.','r3'],
   'get':['bringen','*What can I get you?* heißt: Was kann ich dir bringen? Also: Was darf es sein?','getyou'],
   'you':['dir, Ihnen','*You* heißt „du“ und „Sie“, „dir“ und „Ihnen“. Es gibt keinen Unterschied.','getyou'],
   'for':['für','*For* heißt „für“. *For here* ist ein festes Stück: zum Hiertrinken.','forhere'],
   'here':['hier','*Here* heißt „hier“. *For here*: zum Hiertrinken.','forhere'],
   'to':['zu, nach','*To* heißt „zu“ oder „nach“. *To go* ist ein festes Stück: zum Mitnehmen.','togo'],
   'go':['gehen','*Go* heißt „gehen“. *To go* heißt im Café: zum Mitnehmen.','togo'],
   'anything':['etwas','*Anything else?* heißt „Sonst noch etwas?“.','else'],
   'else':['sonst noch','*Anything else?* heißt „Sonst noch etwas?“.','else'],
   'how much':['wie viel','*How much* heißt „wie viel“. *How much is it?*: Was kostet das?','howmuch'],
   'how':['wie','*How* heißt „wie“. *How much* heißt „wie viel“.','howmuch'],
   'much':['viel','*Much* heißt „viel“. *How much* heißt „wie viel“.','howmuch'],
   'is':['ist','*Is* heißt „ist“. *How much is it?*: Was kostet das?','howmuch'],
   'it':['es','*It* heißt „es“. Du nimmst es für alle Dinge.','howmuch'],
   'three':['drei'],'fifty':['fünfzig'],
   'have':['haben','*Have* heißt „haben“. *Have a great day!*: Schönen Tag noch!','greatday'],
   'great':['toll','*Great* heißt „toll“. *Have a great day!*: Schönen Tag noch!','greatday'],
   'day':['der Tag','*Day* heißt „Tag“. *Have a great day!*: Schönen Tag noch!','greatday'],
   'Marta':['Marta','*Marta* ist die Frau im Text.','t1'],
   'in':['in'],'café':['das Café',null,'t1'],
   'she':['sie','*She* heißt „sie“, wenn du von einer Frau sprichst.','t2'],
   'orders':['sie bestellt','*Orders* heißt „sie bestellt“.','t2']
  }
 },
 /* Wort → Zeichnung und Aufnahme */
 wort:{
  cafe:{'a coffee':['cafe','acoffee'],'a tea':['te','atea'],'milk':['leche','milk'],'water':['agua','water'],'hi':['hi','hi'],'please':['bitte','please'],'thanks':['danke','thanks'],'no, thanks':['nothanks','nothanks'],
   'for here':['forhere','forhere'],'to go':['togo','togo'],'three fifty':['threefifty','threefifty'],'have a great day':['greatday','greatday'],'what can I get you?':['getyou','getyou'],'for here or to go?':['heretogo','heretogo'],'anything else?':['else','else'],'how much is it?':['howmuch','howmuch'],
   'with milk':['milchkaffee','withmilk'],'sugar':['azucar','sugar'],'without sugar':['nosugar','nosugar'],'an apple juice':['applejuice','applejuice']}
 }
};
})(typeof window==='undefined'?globalThis:window);
