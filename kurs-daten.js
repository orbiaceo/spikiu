/* SPIKIU · KURS · DATEN (25.12.2026)
   Was gelernt wird, steht in lernpfad-daten.js (eine Wahrheit, hier wird nur gelesen).
   Hier steht nur, WIE eine Stunde daraus gebaut ist: Reihenfolge der Seiten, Zeichnungen, Stimmen, Grammatik-Reiter.
   Neue Stunde = neuer Eintrag unter SEITEN + Aufnahmen unter /audio/kurs/<thema>/. */
window.KursDaten={
 stufe:'a1',
 /* Reihenfolge der zehn Stunden · Zeichnung aus kurs-bilder.js */
 stunden:[['cafe','cafe'],['restaurant','pescado'],['einkaufen','korb'],['wegbeschreibung','weg'],['taxi','taxi'],['familie','familia'],['hotel','cama'],['bahnhof','tren'],['arzt','medico'],['wetter','sol']],
 /* Spikius Sätze: [Text auf dem Bildschirm]; Aufnahme /audio/kurs/spikiu/<id>.mp3. Keine spanischen Wörter hinein: Die spricht eine spanische Stimme. */
 spikiu:{
  'hallo':'Hallo, ich bin Spikiu. Ich bringe dir Spanisch bei.',
  'w1':'Tipp auf jedes Bild. Hör zu und sprich nach.',
  'w3':'Vier neue Wörter. Hör zu und sprich nach.',
  'w2':'Jetzt aus dem Kopf: Hör zu und tipp auf das richtige Bild.',
  'w5':'Diese Wörter brauchst du überall. Tipp darauf und sprich nach.',
  'w6':'Jetzt aus dem Kopf: Hör zu und tipp auf die richtige Bedeutung.',
  'h1':'Eine Frau ist im Café. Hör gut zu. Was bekommt sie?',
  'heft':'Hol dir ein Heft und einen Stift. Das ist ab jetzt dein Spanischheft.',
  's1':'Schreib diesen Satz in dein Heft und sprich ihn laut mit.',
  's2':'Jetzt du: Bestell einen Tee mit Zucker und bitte um die Rechnung.',
  's3':'Vergleich mit deinem Heft. Stimmt alles?',
  'g1':'Drei kleine Helfer aus dem Café. Blättere mit den Reitern.',
  'g2':'Welches Wort passt zur Tasse?',
  'g3':'Du möchtest den Tee ohne Zucker. Welches Wort passt?',
  'l1':'Hör zu und lies mit. Tipp auf einen Satz, wenn du ihn nicht verstehst.',
  'l2':'Wie viel Geld bekommt sie zurück?',
  'p1':'Jetzt bist du der Gast. Bestell einen Kaffee.',
  'p2':'Er fragt: mit Milch oder schwarz? Du magst Milch.',
  'p3':'Er fragt, ob du noch etwas möchtest. Du willst bezahlen.',
  'p4':'Geschafft! Das war ein ganzes Gespräch auf Spanisch.',
  'ende':'Die Stunde ist fertig. Bis zum nächsten Mal!',
  'u1':'Tipp auf Weiter. Oder such dir selbst etwas aus.',
  'toc':'Das sind deine zehn Stunden.',
  'kenn':'Das kennst du schon. Wir gehen gleich weiter.'
 },
 /* Seite = [Bereich, Art, Angaben] */
 seiten:{
  cafe:[
   ['w','karten',{sagt:'w1',woerter:['el café','el té','la leche','el agua']}],
   ['w','kopf',{sagt:'w2',woerter:['el café','el té','la leche','el agua'],fragt:['el té','el agua','el café','la leche']}],
   ['w','karten',{sagt:'w3',woerter:['un vaso','la taza','el azúcar','la cuenta']}],
   ['w','kopf',{sagt:'w2',woerter:['un vaso','la taza','el azúcar','la cuenta'],fragt:['la cuenta','un vaso','el azúcar','la taza']}],
   ['w','karten',{sagt:'w5',woerter:['por favor','gracias','quiero','¿cuánto es?']}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:['por favor','gracias','quiero','¿cuánto es?'],fragt:['gracias','¿cuánto es?','por favor','quiero']}],
   ['h','dialog',{sagt:'h1',ort:'cafe',er:'kellner',gast:'passantin',ton:['k1','g1','k2','g2','k3','g3'],bilder:[['cafe',0,'Kaffee schwarz'],['milchkaffee',1,'Kaffee mit Milch'],['te',0,'Tee']]}],
   ['s','heft',{sagt:'heft',tipps:['Ein Heft nur für Spanisch.','Oben auf die Seite: Datum und „Im Café“.','Leg es immer an denselben Platz.']}],
   ['s','blatt',{sagt:'s1',zeilen:['Un café','con leche,','por favor.'],ton:'satz'}],
   ['s','selbst',{sagt:'s2',danach:'s3',ton:'muster'}],
   ['g','reiter',{sagt:'g1',reiter:[
     ['un<br>una','un café<br>una taza','Beides heißt „ein“. Lern es gleich mit dem Wort zusammen.','r1'],
     ['con<br>sin','un té con leche<br>un té sin azúcar','<b>con</b> heißt mit, <b>sin</b> heißt ohne.','r2'],
     ['quiero','quiero un café','So sagst du „ich möchte“. Dahinter kommt einfach, was du willst.','r3']]}],
   ['g','wahl',{sagt:'g2',oben:'<em>…</em> taza',opt:[['un',0],['una',1]],ton:'una'}],
   ['g','wahl',{sagt:'g3',oben:'un té <em>…</em> azúcar',opt:[['con',0],['sin',1]],ton:'sin'}],
   ['l','lesen',{sagt:'l1',ton:['t1','t2','t3','t4','t5']}],
   ['l','lesefrage',{sagt:'l2'}],
   ['p','gespraech',{ort:'cafe',er:'kellner',sagt:['p1','p2','p3','p4'],ton:['k1','du1','k2','du2','k3','du3','k4'],falsch:['La cuenta, por favor.','¡Buenos días!','Un café, por favor.'],tisch:[null,null,'milchkaffee','milchkaffee']}]
  ]},
 /* Wort → Zeichnung (fehlt sie, zeigt die Karte nur das Wort) und Aufnahme */
 wort:{
  cafe:{'el café':['cafe','cafe'],'el té':['te','te'],'la leche':['leche','leche'],'el agua':['agua','agua'],'un vaso':['vaso','vaso'],'la taza':['taza','taza'],'el azúcar':['azucar','azucar'],'la cuenta':['cuenta','cuenta'],'por favor':[null,'porfavor'],'gracias':[null,'gracias'],'quiero':[null,'quiero'],'¿cuánto es?':[null,'cuanto']}
 }
};
