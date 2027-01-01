/* SPIKIU · KURS GRIECHISCH · DATEN (30.12.2026) — für Deutschsprachige, A1. Muster: kurs-daten.js, Regeln: KURS-SPRACHEN.md, Stand: KURS-EL.md
   Wörter, Gespräch, Text und Schreibaufgabe von „Im Café“ kommen aus lernpfad-daten-el.js (eine Wahrheit, hier wird nur gelesen).
   „Die Buchstaben“ gibt es nur im Kurs; ihr Inhalt steht unten unter SCHRIFT.
   Umschrift: so geschrieben, wie Deutsche lesen (Leo, 30.12.). Sie steht nur auf den Karten mit neuen Wörtern in „Im Café“ und den zwei Lektionen danach, nie bei „aus dem Kopf“. */
(function(w){
'use strict';
const HILF=['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Schild leuchtet.'],HILFB=['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und das richtige Bild leuchtet.'],HILFW=['Ich erkenne das Wort nicht','Tipp auf „Hilf mir“. Dann hörst du es noch einmal, und die richtige Antwort leuchtet.'],SOFORT=['Muss ich alles sofort können?','Nein. Die Buchstaben kommen in jeder Lektion wieder.'];
const NAME=['Was höre ich da?','Den griechischen Namen des Buchstabens. Fast jeder Name beginnt mit dem Klang, den du brauchst.'];

/* ═══ SCHRIFT · Buchstabe klein: [Ton, groß, Art, unser Buchstabe, Klang auf der Karte, Antwort von Spikiu] ═══ */
const ABC={
 'α':['alfa','Α','gleich','A','wie a','*α* klingt wie a. Unser A kommt von diesem Buchstaben.'],
 'ε':['epsilon','Ε','gleich','E','wie e in Bett','*ε* klingt wie das e in „Bett“.'],
 'ο':['omikron','Ο','gleich','O','wie o in Gott','*ο* klingt wie das o in „Gott“.'],
 'ι':['jota','Ι','gleich','I','wie i','*ι* klingt wie i. Es hat keinen Punkt.'],
 'κ':['kapa','Κ','gleich','K','wie k','*κ* klingt wie k.'],
 'μ':['mi','Μ','gleich','M','wie m','*μ* klingt wie m. Klein hat es vorne einen langen Strich nach unten.'],
 'ν':['ni','Ν','gleich','N','wie n','*ν* klingt wie n. Achtung: Klein sieht es aus wie ein v.'],
 'τ':['taf','Τ','gleich','T','wie t','*τ* klingt wie t.'],
 'γ':['gama','Γ','alt','G','weiches g','*γ* ist ein ganz weiches g. Vor e und i klingt es wie j.'],
 'δ':['delta','Δ','alt','D','weiches th','*δ* ist ein weiches d. Leg dabei die Zungenspitze leicht zwischen die Zähne.'],
 'λ':['lamda','Λ','alt','L','wie l','*λ* klingt wie l.'],
 'π':['pi','Π','alt','P','wie p','*π* klingt wie p. Du kennst es vielleicht aus Mathe.'],
 'σ':['sigma','Σ','alt','S','wie ss','*σ* klingt wie das ss in „Kuss“. Am Ende eines Wortes schreibst du *ς*.'],
 'ς':['sigmaende','ς','alt','S','nur am Ende','*ς* ist dasselbe s wie *σ*. Diese Form steht nur am Ende eines Wortes.'],
 'β':['vita','Β','falsch',null,'wie w','*β* klingt wie w, nicht wie b.'],
 'ζ':['zita','Ζ','falsch',null,'s wie in Sonne','*ζ* klingt wie das s in „Sonne“, nicht wie unser z.'],
 'η':['ita','Η','falsch',null,'wie i','*η* klingt wie i. Groß sieht es aus wie unser H, klein wie ein n.'],
 'ρ':['ro','Ρ','falsch',null,'gerolltes r','*ρ* ist ein r, mit der Zungenspitze gerollt. Es ist kein p.'],
 'υ':['ypsilon','Υ','falsch',null,'wie i','*υ* klingt wie i. Klein sieht es aus wie ein u.'],
 'χ':['chi','Χ','falsch',null,'wie ch','*χ* klingt wie ch in „ach“. Vor e und i klingt es wie ch in „ich“.'],
 'θ':['thita','Θ','neu',null,'scharfes th','*θ* ist ein scharfes th. Leg die Zungenspitze zwischen die Zähne und puste.'],
 'φ':['fi','Φ','neu',null,'wie f','*φ* klingt wie f. Wir schreiben dafür manchmal ph, zum Beispiel in „Philosophie“.'],
 'ξ':['xi','Ξ','neu',null,'wie x','*ξ* klingt wie x in „Taxi“.'],
 'ψ':['psi','Ψ','neu',null,'wie ps','*ψ* klingt wie ps in „Psychologie“.'],
 'ω':['omega','Ω','neu',null,'wie o','*ω* klingt genau wie *ο*. Es ist ein zweites o. Klein sieht es aus wie ein w.'],
 'ά':['akzent','ά','neu',null,'hier laut','Der kleine Strich zeigt dir, welcher Teil des Wortes laut ist: *καφές*.']
};
/* Zwei Buchstaben, ein Klang: [Ton, groß, Beispielwort (das hört man), Karte, Antwort] */
const PAARE={
 'ου':['ou','ΟΥ','ούζο','u: ούζο','*ου* klingt wie u. Du hörst *ούζο*, das ist ein griechischer Schnaps.'],
 'αι':['ai','ΑΙ','ναι','e: ναι','*αι* klingt wie ein kurzes e. Du hörst *ναι*, das heißt „ja“.'],
 'ει':['ei','ΕΙ','είναι','i: είναι','*ει* klingt wie i. Du hörst *είναι*, das heißt „ist“.'],
 'μπ':['mp','ΜΠ','μπάλα','b: μπάλα','*μπ* klingt am Anfang wie b. Du hörst *μπάλα*, das heißt „Ball“.'],
 'ντ':['nt','ΝΤ','ντομάτα','d: ντομάτα','*ντ* klingt am Anfang wie d. Du hörst *ντομάτα*, das heißt „Tomate“.'],
 'γκ':['gk','ΓΚ','γκολ','g: γκολ','*γκ* klingt am Anfang wie ein normales g. Du hörst *γκολ*, das heißt „Tor“ beim Fußball.']
};
/* Sechs Wörter für jeden Tag: [Ton, Umschrift, Deutsch, Zeichnung, gesprochen, Antwort] */
const ALLTAG={
 'γεια σας':['jasas','ja sas','guten Tag','gruss','Γεια σας!','*Γεια σας* (ja sas) heißt „guten Tag“. Du sagst es auch beim Gehen.'],
 'γεια σου':['jasu','ja su','hallo','elwinken','Γεια σου!','*Γεια σου* (ja su) heißt „hallo“. Du sagst es zu Leuten, die du duzt.'],
 'ναι':['ne','ne','ja','ja','Ναι!','*Ναι* (ne) heißt „ja“, auch wenn es fast wie „nein“ klingt.'],
 'ορίστε':['oriste','oríste','bitte schön','hinstellen','Ορίστε.','*Ορίστε* (oríste) sagst du, wenn du jemandem etwas gibst: „bitte schön“.'],
 'όχι':['ochi','óchi','nein','nein','Όχι.','*Όχι* (óchi) heißt „nein“.'],
 'καλημέρα':['kalimera','kaliméra','guten Morgen','elmorgen','Καλημέρα!','*Καλημέρα* (kaliméra) heißt „guten Morgen“. Du sagst es bis zum Mittag.']
};
/* Wort klein: [Ton, groß, Deutsch, Zeichnung, Antwort] */
const LESEN={
 'κακάο':['kakao','ΚΑΚΑΟ','Kakao','kakao'],'νότα':['nota','ΝΟΤΑ','Note','nota'],'μάτι':['mati','ΜΑΤΙ','Auge','auge'],'κανό':['kano','ΚΑΝΟ','Kanu','kanu'],
 'λεμόνι':['lemoni','ΛΕΜΟΝΙ','Zitrone','zitrone'],'γάλα':['gala','ΓΑΛΑ','Milch','leche'],'σανδάλι':['sandali','ΣΑΝΔΑΛΙ','Sandale','sandale'],'πιλότος':['pilotos','ΠΙΛΟΤΟΣ','Pilot','pilot'],
 'μετρό':['metro','ΜΕΤΡΟ','U-Bahn','elmetro'],'βάζο':['vazo','ΒΑΖΟ','Vase','vase'],'χάρτης':['chartis','ΧΑΡΤΗΣ','Landkarte','landkarte'],'πυραμίδα':['piramida','ΠΥΡΑΜΙΔΑ','Pyramide','pyramide'],
 'ταξί':['taxi','ΤΑΞΙ','Taxi','taxi'],'θέατρο':['theatro','ΘΕΑΤΡΟ','Theater','theater'],'ψωμί':['psomi','ΨΩΜΙ','Brot','pan'],'καφές':['kafes','ΚΑΦΕΣ','Kaffee','cafe']
};
const NAMEN={alfa:'άλφα',epsilon:'έψιλον',omikron:'όμικρον',jota:'γιώτα',kapa:'κάπα',mi:'μι',ni:'νι',taf:'ταυ',gama:'γάμα',delta:'δέλτα',lamda:'λάμδα',pi:'πι',sigma:'σίγμα',sigmaende:'τελικό σίγμα',vita:'βήτα',zita:'ζήτα',ita:'ήτα',ro:'ρο',ypsilon:'ύψιλον',chi:'χι',thita:'θήτα',fi:'φι',xi:'ξι',psi:'ψι',omega:'ωμέγα',akzent:'καφές'};
const zeile=(wer,z,de)=>({wer,z,na:{de}});
const BUCHSTABEN={
 wortschatz:[...Object.entries(ABC).map(([z,x])=>({z,na:{de:x[4]}})),...Object.entries(PAARE).map(([z,x])=>({z,na:{de:x[3]}})),...Object.entries(LESEN).map(([z,x])=>({z,na:{de:x[2]}})),...Object.entries(ALLTAG).map(([z,x])=>({z,na:{de:x[2]}}))],
 dialog:{zeilen:[zeile('spikiu','Γεια σας!','Guten Tag!'),zeile('lerner','Γεια σας!','Guten Tag!'),zeile('spikiu','Κακάο;','Kakao?'),zeile('lerner','Ναι!','Ja!')]},abrundung:zeile('spikiu','Ορίστε!','Bitte schön!'),
 lesetext:{z:'',na:{de:''},optionen:[]},schreibaufgabe:{muster:'Άννα, Μαρία, Πέτερ, Τόμας'}};

/* ═══ IM CAFÉ · Umschrift und kurzes Deutsch für die Karten mit neuen Wörtern ═══ */
const KARTE={'ο καφές':['o kafés','der Kaffee'],'ο φραπές':['o frapés','der Eiskaffee'],'το γάλα':['to gála','die Milch'],'το νερό':['to neró','das Wasser'],
 'σκέτο':['skéto','ohne Zucker'],'μέτριο':['métrio','mittelsüß'],'γλυκό':['glikó','süß'],'ο ελληνικός καφές':['o elinikós kafés','griech. Kaffee'],
 'παρακαλώ':['parakaló','bitte'],'ευχαριστώ':['efcharistó','danke'],'για εδώ':['ja edó','zum Hiertrinken'],'πακέτο':['pakéto','zum Mitnehmen'],
 'έναν καφέ':['énan kafé','einen Kaffee'],'έναν ελληνικό':['énan elinikó','einen griechischen'],'με γάλα':['me gála','mit Milch'],'χωρίς γάλα':['chorís gála','ohne Milch'],
 'θέλω έναν φραπέ':['thélo énan frapé','ich möchte Eiskaffee'],'θέλω να πληρώσω':['thélo na plirósso','ich möchte zahlen'],'πόσο κάνει;':['pósso káni','Was kostet das?'],'δυόμισι ευρώ':['djómissi ewró','zweieinhalb Euro']};
/* Stehen nicht unter den zwölf Wörtern im Lernpfad, werden aber beim Schreiben und Sprechen verlangt. Regel (Leo, 30.12., 22:08): Nichts verlangen, was nicht vorher auf einer Karte war. */
const DAZU={cafe:['έναν καφέ','έναν ελληνικό','με γάλα','χωρίς γάλα','θέλω έναν φραπέ','θέλω να πληρώσω','πόσο κάνει;','δυόμισι ευρώ'].map(z=>({z,na:{de:z==='έναν ελληνικό'?'einen griechischen Kaffee':KARTE[z][1]}}))};

/* Karten zeigen etwas anderes als die Übung danach (großes Wort statt Schild, Umschrift statt nur Deutsch), ohne dass „Frag mich“ etwas doppelt kennt:
   Ein Kartenname, der nicht zum Wortschatz gehört, wird nur beim Nachschlagen gefunden. NEU(z) = Wort mit unsichtbarem Zeichen am Ende. */
const NEU=z=>z+'\u200b',L=w.SpikiuLernpfadEL,vorher=L.station.bind(L);
const klein=t=>t.length>15?';font-size:15px':'',mitUmschrift=(tr,de)=>`<span style="color:#0f6079;font-weight:800${klein(tr)}">${tr}</span><br><span style="${klein(de).slice(1)}">${de}</span>`; /* lange Zeilen etwas kleiner, sonst bleibt auf 360×720 kein Platz für das Bild */
const NUR={buchstaben:Object.fromEntries(Object.values(LESEN).map(x=>[x[1],x[2]])),cafe:Object.fromEntries(Object.entries(KARTE).map(([z,[tr,de]])=>[NEU(z),mitUmschrift(tr,de)]))};
NUR.cafe['ευ']='ef: ευχαριστώ';NUR.cafe['γι']='j: για εδώ';
for(const[z,x]of Object.entries(ALLTAG))NUR.buchstaben[NEU(z)]=mitUmschrift(x[1],x[2]);
L.station=(stufe,thema)=>{const S=thema==='buchstaben'?BUCHSTABEN:vorher(stufe,thema),N=NUR[thema];if(!S||!N)return S;
 const W=[...S.wortschatz,...(DAZU[thema]||[])];Object.defineProperty(W,'find',{value:f=>Array.prototype.find.call(W,f)||Object.entries(N).map(([z,de])=>({z,na:{de}})).find(f)});
 /* Lesetext: leicht gekürzt, und zwei Antworten statt drei, sonst passt er auf 360×720 nicht auf die Seite mit der Frage */
 const kurz=(t,x,neu='')=>t.replace(x,neu),T=S.lesetext,lesetext=thema==='cafe'?{...T,z:kurz(kurz(T.z,', για εδώ'),/φέρνει .*? νερό\./,'φέρνει καφέ και νερό.'),na:{...T.na,de:kurz(kurz(T.na.de,', zum Hiertrinken'),/bringt .*? Wasser\./,'bringt Kaffee und Wasser.')},optionen:T.optionen.filter(o=>!JSON.stringify(o).includes('Nichts')).map(o=>({...o,richtig:JSON.stringify(o).includes('Zweieinhalb')}))}:T;
 /* Mustersatz: die unsichtbaren Zeichen brechen die Zeile auf dem Schreibblatt um, sonst läuft sie über den Rand */
 /* Gespräch: der Kellner sagt nur, was schon auf Karten war (Leo, 31.12., 00:58) */
 if(thema==='cafe'){const k=[['Καλημέρα! Ορίστε;','Guten Morgen! Bitte sehr?'],['Σκέτο; Μέτριο; Γλυκό;','Ohne Zucker? Mittelsüß? Süß?'],['Για εδώ; Πακέτο;','Zum Hiertrinken? Zum Mitnehmen?']];return{...S,wortschatz:W,lesetext,dialog:{...S.dialog,zeilen:S.dialog.zeilen.map((z,i)=>i%2?z:zeile('spikiu',...k[i/2]))},abrundung:zeile('spikiu','Δυόμισι ευρώ. Ορίστε, το νερό!','Zweieinhalb Euro. Bitte schön, das Wasser!'),schreibaufgabe:{...S.schreibaufgabe,muster:S.schreibaufgabe.muster.replace('Θέλω να ','Θέλω να\u200b\u200b\u200b\u200b ')}}}
 return{...S,wortschatz:W,lesetext,schreibaufgabe:{...S.schreibaufgabe,muster:S.schreibaufgabe.muster.replace('Θέλω να ','Θέλω να\u200b\u200b\u200b\u200b ')}}};
if(!L.themen.some(t=>t.id==='buchstaben'))L.themen.unshift({id:'buchstaben',na:{de:'Die Buchstaben'}});

const G4=(a,b,c,d)=>[a,b,c,d],gross=W=>W.map(z=>LESEN[z][1]);
const A1=G4('κακάο','νότα','μάτι','κανό'),A2=G4('λεμόνι','γάλα','σανδάλι','πιλότος'),A3=G4('μετρό','βάζο','χάρτης','πυραμίδα'),A4=G4('ταξί','θέατρο','ψωμί','καφές');
const C1=G4('ο καφές','ο φραπές','το γάλα','το νερό'),C2=G4('σκέτο','μέτριο','γλυκό','ο ελληνικός καφές'),C3=G4('παρακαλώ','ευχαριστώ','για εδώ','πακέτο'),C4=G4('έναν καφέ','έναν ελληνικό','με γάλα','χωρίς γάλα'),C5=G4('θέλω έναν φραπέ','θέλω να πληρώσω','πόσο κάνει;','δυόμισι ευρώ');

w.KursDaten={
 stufe:'a1',sprache:'el',gruss:'Ich bringe dir Griechisch bei.',
 schrift:{buchstaben:Object.fromEntries([...Object.values(ABC).map(x=>[x[0],[x[1],x[2],x[3]]]),...Object.values(PAARE).map(x=>[x[0],[x[1],'neu',null]]),['eu',['ΕΥ','neu',null]],['gi',['ΓΙ','neu',null]]]),schilder:Object.fromEntries(Object.values(LESEN).map(x=>[x[0],x[1]]))},
 stunden:[['buchstaben','abc'],['cafe','cafe'],['restaurant','pescado'],['einkaufen','korb'],['wegbeschreibung','weg'],['taxi','taxi'],['familie','familia'],['hotel','cama'],['bahnhof','tren'],['arzt','medico'],['wetter','sol']],
 /* Spikius Sätze. Ohne „buchstaben-“ oder „cafe-“ davor: dieselbe Aufnahme wie im spanischen Kurs (kopiert), außer „toc“ und „l1“. Keine griechischen Wörter hinein. */
 spikiu:{
  'buchstaben-b1':'Unser ABC kommt aus dem griechischen Alphabet.',
  'buchstaben-b2':'Auch diese vier sind gleich geblieben. Tipp darauf und hör zu.',
  'buchstaben-w1':'Damit liest du schon griechische Wörter. Hör zu und sprich nach.',
  'buchstaben-h1':'Hör zu und tipp auf das richtige Schild.',
  'buchstaben-b3':'Aus diesen Buchstaben sind unsere geworden. Siehst du es?',
  'buchstaben-w2':'Wieder vier Wörter. Hör zu und sprich nach.',
  'buchstaben-b4':'Vorsicht, diese täuschen dich. Sie klingen anders, als du denkst.',
  'buchstaben-b5':'Nur diese sind wirklich neu. Und der Strich sagt: Hier ist es laut.',
  'buchstaben-w3':'Jetzt kannst du alle Buchstaben. Lies zuerst selbst, dann hör zu.',
  'buchstaben-b6':'Zwei Buchstaben, ein Klang. Hör zu und sprich nach.',
  'buchstaben-w4':'Sechs Wörter für jeden Tag. Hör zu und sprich nach.',
  'buchstaben-tipp':'Nicht jeden Klang gibt es auf Griechisch. So hilfst du dir.',
  'cafe-w7':'So bestellst du. Hör zu und sprich nach.',
  'cafe-w8':'So bestellst und bezahlst du. Hör zu und sprich nach.',
  'buchstaben-g1':'Auch Griechisch hat der, die, das. Tipp auf die Reiter.',
  'buchstaben-heft':'Hol dir ein Heft und einen Stift. Das ist dein Griechischheft.',
  'buchstaben-s1':'Schreib deinen Namen mit griechischen Buchstaben.',
  'buchstaben-s2':'So schreiben sich Anna, Maria, Peter und Thomas.',
  'buchstaben-p1':'Du kommst in ein Café. Der Kellner grüßt. Grüß zurück.',
  'buchstaben-p2':'Er fragt, ob du einen Kakao möchtest. Sag ja.',
  'buchstaben-p3':'Geschafft! Du hast Griechisch gelesen und gesprochen.',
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
  's1':'Schreib diesen Satz in dein Heft und sprich ihn laut mit.',
  'cafe-s2':'Bestell griechischen Kaffee ohne Zucker. Dann bitte zahlen.',
  's3':'Vergleich mit deinem Heft. Stimmt alles?',
  'g1':'Drei kleine Helfer aus dem Café. Blättere mit den Reitern.',
  'cafe-g2':'Du bestellst einen Kaffee. Welches Wort passt?',
  'cafe-g3':'Du möchtest den Kaffee mit Milch. Welches Wort passt?',
  'l1':'Hör zu und lies mit. Tippen zeigt dir die Übersetzung.',
  'cafe-l2':'Was kostet der Eiskaffee?',
  'cafe-p1':'Jetzt bist du der Gast. Bestell einen Eiskaffee.',
  'cafe-p2':'Er fragt, wie süß. Du möchtest ihn mittelsüß, mit Milch.',
  'cafe-p3':'Du möchtest hier trinken. Frag auch nach dem Preis.',
  'cafe-p4':'Geschafft! Das war ein ganzes Gespräch auf Griechisch.',
  'ende':'Die Lektion ist fertig. Bis zum nächsten Mal!',
  'u1':'Tipp auf Weiter. Oder such dir selbst etwas aus.',
  'toc':'Das sind deine Lektionen.',
  'kenn':'Das kennst du schon. Wir gehen gleich weiter.'
 },
 seiten:{
  buchstaben:[
   ['l','karten',{sagt:'buchstaben-b1',woerter:['α','ε','ο','ι']}],
   ['l','karten',{sagt:'buchstaben-b2',woerter:['κ','μ','ν','τ']}],
   ['w','karten',{sagt:'buchstaben-w1',woerter:gross(A1)}],
   ['h','kopf',{sagt:'buchstaben-h1',woerter:A1,fragt:['μάτι','κακάο','κανό','νότα']}],
   ['l','karten',{sagt:'buchstaben-b3',woerter:['γ','δ','λ','π','σ','ς']}],
   ['w','karten',{sagt:'buchstaben-w2',woerter:gross(A2)}],
   ['h','kopf',{sagt:'buchstaben-h1',woerter:A2,fragt:['γάλα','πιλότος','λεμόνι','σανδάλι']}],
   ['l','karten',{sagt:'buchstaben-b4',woerter:['β','ζ','η','ρ','υ','χ']}],
   ['w','karten',{sagt:'buchstaben-w2',woerter:gross(A3)}],
   ['h','kopf',{sagt:'buchstaben-h1',woerter:A3,fragt:['βάζο','μετρό','πυραμίδα','χάρτης']}],
   ['l','karten',{sagt:'buchstaben-b5',woerter:['θ','φ','ξ','ψ','ω','ά']}],
   ['w','karten',{sagt:'buchstaben-w3',woerter:gross(A4)}],
   ['h','kopf',{sagt:'buchstaben-h1',woerter:A4,fragt:['θέατρο','καφές','ταξί','ψωμί']}],
   ['l','karten',{sagt:'buchstaben-b6',woerter:Object.keys(PAARE)}],
   ['w','karten',{sagt:'buchstaben-w4',woerter:Object.keys(ALLTAG).map(NEU)}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:Object.keys(ALLTAG),fragt:['ναι','ορίστε','γεια σου','όχι','καλημέρα','γεια σας']}],
   ['g','reiter',{sagt:'buchstaben-g1',reiter:[
     ['ο','ο καφές<br>ο πιλότος','<b>ο</b> heißt „der“. Diese Wörter enden oft auf <b>ς</b>.','r1'],
     ['η','η νότα<br>η πυραμίδα','<b>η</b> heißt „die“ und klingt wie i. Diese Wörter enden oft auf <b>α</b> oder <b>η</b>.','r2'],
     ['το','το ταξί<br>το θέατρο','<b>το</b> heißt „das“. Diese Wörter enden oft auf <b>ο</b> oder <b>ι</b>.','r3']]}],
   ['s','heft',{sagt:'buchstaben-heft',tipps:['Ein Heft nur für Griechisch.','Oben auf die Seite: Datum und „Die Buchstaben“.','Leg es immer an denselben Platz.']}],
   ['s','heft',{sagt:'buchstaben-tipp',tipps:['Kein h? Nimm χ: Aus Hanna wird Χάνα.','Kein sch? Nimm σ: Aus Sascha wird Σάσα.','Kein j? Nimm γι: Aus Jonas wird Γιόνας.','Kein ü und kein ö? Nimm ι und ε.']}],
   ['s','selbst',{nurBuchstaben:true,sagt:'buchstaben-s1',danach:'buchstaben-s2',bild:'heftbuch',ton:'muster'}],
   ['p','gespraech',{ort:'cafe',er:'kellner',sagt:['buchstaben-p1','buchstaben-p2','buchstaben-p3'],ton:['k1','du1','k2','du2','k3'],falsch:['Ναι!','Όχι!'],tisch:[null,null,'kakao']}]
  ],
  cafe:[
   ['w','karten',{sagt:'w1',woerter:C1.map(NEU)}],
   ['w','kopf',{sagt:'w2',woerter:C1,fragt:['ο φραπές','το νερό','ο καφές','το γάλα']}],
   ['w','karten',{sagt:'w3',woerter:C2.map(NEU)}],
   ['w','kopf',{sagt:'w2',woerter:C2,fragt:['γλυκό','ο ελληνικός καφές','σκέτο','μέτριο']}],
   ['l','karten',{sagt:'buchstaben-b6',woerter:['ευ','γι']}],
   ['w','karten',{sagt:'w5',woerter:C3.map(NEU)}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:C3,fragt:['ευχαριστώ','πακέτο','παρακαλώ','για εδώ']}],
   ['w','karten',{sagt:'cafe-w7',woerter:C4.map(NEU)}],
   ['w','kopf',{sagt:'w2',woerter:C4,fragt:['με γάλα','έναν ελληνικό','χωρίς γάλα','έναν καφέ']}],
   ['w','karten',{sagt:'cafe-w8',woerter:C5.map(NEU)}],
   ['w','kopf',{sagt:'w6',bedeutung:true,woerter:C5,fragt:['πόσο κάνει;','θέλω έναν φραπέ','δυόμισι ευρώ','θέλω να πληρώσω']}],
   ['h','dialog',{sagt:'h1',ort:'cafe',er:'kellner',gast:'passantin',ton:['k1','g1','k2','g2','k3','g3'],wichtig:[1,3],bilder:[['mokka',0,'Griechischer Kaffee'],['frappemilch',1,'Eiskaffee mit Milch'],['frappe',0,'Eiskaffee ohne Milch']]}],
   ['s','blatt',{sagt:'s1',zeilen:['Έναν καφέ','με γάλα,','παρακαλώ.'],ton:'satz'}],
   ['s','selbst',{sagt:'cafe-s2',danach:'s3',bild:'mokka',ton:'muster'}],
   ['g','reiter',{sagt:'g1',reiter:[
     ['ο<br>έναν','ο καφές<br>έναν καφέ','Der Kaffee, einen Kaffee. Wenn du bestellst, fällt das <b>ς</b> am Ende weg.','r1'],
     ['με<br>χωρίς','με γάλα<br>χωρίς γάλα','<b>με</b> heißt mit, <b>χωρίς</b> heißt ohne.','r2'],
     ['θέλω','θέλω έναν καφέ<br>θέλω να πληρώσω','<b>θέλω</b> heißt „ich möchte“. Der zweite Satz heißt: Ich möchte bezahlen.','r3']]}],
   ['g','wahl',{sagt:'cafe-g2',oben:'Έναν <em>…</em>, παρακαλώ.',opt:[['καφές',0],['καφέ',1]],ton:'f1'}],
   ['g','wahl',{sagt:'cafe-g3',oben:'Έναν καφέ <em>…</em> γάλα.',opt:[['με',1],['χωρίς',0]],ton:'f2'}],
   ['l','lesen',{sagt:'l1',ton:['t1','t2','t3','t4','t5']}],
   ['l','lesefrage',{sagt:'cafe-l2'}],
   ['p','gespraech',{ort:'cafe',er:'kellner',sagt:['cafe-p1','cafe-p2','cafe-p3','cafe-p4'],ton:['k1','du1','k2','du2','k3','du3','k4'],falsch:['Πόσο κάνει;','Πακέτο, παρακαλώ.','Σκέτο, ευχαριστώ.'],tisch:[null,null,null,'frappemilch']}]
  ]},
 /* Für scripts/kurs-aufnahmen.js. „buchstaben“ steht absichtlich nicht in stimmen (andere Form); seine Liste ist aufnahmeSchrift. */
 stimmen:{cafe:{er:'M3',gast:'F1',wort:'F2',lesen:'F4'}},
 aufnahme:{cafe:{satz:'Έναν καφέ με γάλα, παρακαλώ.',f1:'Έναν καφέ, παρακαλώ.',f2:'Έναν καφέ με γάλα.'}},
 aufnahmeSchrift:[...Object.entries(NAMEN).map(([k,t])=>[k,'F2',t]),...Object.entries(LESEN).map(([z,x])=>[x[0],'F2',z]),['k1','M3','Γεια σας!'],['du1','M5','Γεια σας!'],['k2','M3','Κακάο;'],['du2','M5','Ναι!'],['k3','M3','Ορίστε!'],['muster','F2','Άννα. Μαρία. Πέτερ. Τόμας.'],['r1','F2','Ο καφές. Ο πιλότος.'],['r2','F2','Η νότα. Η πυραμίδα.'],['r3','F2','Το ταξί. Το θέατρο.'],...Object.values(PAARE).map(x=>[x[0],'F2',x[2]]),...Object.values(ALLTAG).map(x=>[x[0],'F2',x[4]])],
 /* „Frag mich“ je Seite: [Frage, Antwort, Aufnahme?] · *Wort* = Griechisch */
 fragen:{
  buchstaben:[
   [NAME,['Warum sehen sie gleich aus?','Die Griechen haben diese Buchstaben zuerst benutzt. Die Römer haben sie weiterentwickelt, und von den Römern haben wir unsere.'],['Groß oder klein?','Im Bild steht der große Buchstabe, darunter der kleine.']],
   [['Warum sieht ν aus wie v?','Das täuscht. Es ist das kleine n: *Ν*, *ν*.','ni'],['Wie viele Buchstaben gibt es?','Vierundzwanzig. Acht davon kennst du nach dieser Seite schon.']],
   [['Warum nur große Buchstaben?','So siehst du sie auf Schildern. Die kleinen Buchstaben kommen gleich danach.'],['Was heißt ΜΑΤΙ?','„Auge“.','mati']],
   [['Was ist der kleine Strich?','Er zeigt dir, welcher Teil des Wortes laut ist: *μάτι*. Mehr dazu kommt gleich.','mati'],HILF,['Wo ist das Wort klein?','Tipp auf das richtige Schild. Dann erscheint es darunter in kleinen Buchstaben.']],
   [['Warum gibt es zwei s?','*σ* steht am Anfang und in der Mitte, *ς* nur am Ende eines Wortes: *πιλότος*.','pilotos'],['Wie spreche ich δ?','Wie ein weiches d, die Zungenspitze liegt leicht zwischen den Zähnen.','delta'],['Wie wird aus Λ ein L?','Der Winkel wurde mit der Zeit gedreht. Dann war es ein L.']],
   [['Was heißt ΓΑΛΑ?','„Milch“. Das Wort steckt auch in „Galaxie“, der Milchstraße.','gala'],['Wie spreche ich das Γ?','Ganz weich, hinten im Hals. Fast wie ein r, das man kaum hört.','gala']],
   [HILF,SOFORT],
   [['Warum täuschen sie mich?','Sie sehen aus wie unsere, haben aber einen anderen Klang. *Ρ* ist ein r, *Η* ist ein i.','ro'],['Warum gibt es mehrere i?','Früher klangen sie verschieden, heute gleich. *ι*, *η* und *υ* sprichst du alle wie i.','ita']],
   [['Wie lese ich ΜΕΤΡΟ?','Buchstabe für Buchstabe: m, e, t, r, o. Das *Ρ* ist ein r.','metro'],['Wie lese ich ΒΑΖΟ?','Mit w am Anfang und einem s wie in „Sonne“: *βάζο*.','vazo']],
   [HILF,['Warum steht auf Schildern kein Strich?','Wenn alles groß geschrieben ist, lässt man den Strich weg.']],
   [['Wofür ist der Strich?','Er zeigt dir, welcher Teil des Wortes laut ist. Du musst also nie raten: *καφές*.','akzent'],['Warum gibt es zwei o?','Früher klangen *ο* und *ω* verschieden, heute genau gleich.','omega'],['Wie spreche ich θ?','Zungenspitze zwischen die Zähne und pusten.','thita']],
   [['Was heißt ΨΩΜΙ?','„Brot“. Am Anfang hörst du ps.','psomi'],['Kann ich jetzt alles lesen?','Fast. Manche Buchstaben bilden zusammen einen neuen Klang. Die zeige ich dir, wenn du sie brauchst.']],
   [HILF,SOFORT],
   [['Was höre ich da?','Ein ganzes Wort, in dem der Klang vorkommt. Es steht unten auf der Karte.'],['Warum zwei Buchstaben für b?','*β* klingt heute wie w. Für unser b schreiben die Griechen darum *μπ*.','mp']],
   [['Heißt ναι wirklich ja?','Ja! Es klingt fast wie „nein“, heißt aber „ja“. „Nein“ heißt *όχι*.','ne'],['Wie spreche ich γεια?','Zusammen wie „ja“: *γεια σας*.','jasas'],['Warum hat ναι keinen Strich?','Kurze Wörter mit nur einem Teil brauchen meistens keinen.'],['Γεια σας oder γεια σου?','*Γεια σας* sagst du höflich oder zu mehreren, *γεια σου* zu einem Freund.','jasu']],
   [HILFW,SOFORT],
   [['Woran erkenne ich das?','Oft am Ende des Wortes. Lern das kleine Wort davor aber immer gleich mit.'],['Ist η immer „die“?','Mit *η* davor ist das Wort weiblich. Auf Deutsch kann es trotzdem „der“ oder „das“ heißen.','r2']],
   [['Geht auch ein Tablet?','Ja, wenn du mit einem Stift darauf schreibst. Leg dir dort ein eigenes Heft für Griechisch an.'],['Warum mit der Hand?','Weil du dabei auf jeden Buchstaben achtest. Vielen Menschen hilft das, sich Wörter zu merken.']],
   [['Klingt mein Name dann anders?','Ein bisschen. Griechen sprechen ihn so, wie es für sie am leichtesten ist.'],['Und b, d und u?','Die kennst du schon: *μπ* für b, *ντ* für d und *ου* für u.']],
   [['Mein Name hat ein ei oder au','Schreib beide Klänge einzeln, mit dem Strich auf dem a: Aus Heike wird *Χάικε*, aus Klaus wird *Κλάους*.'],['Mein Name hat ein H','Ein h gibt es nicht. Nimm *χ*: Aus Hanna wird *Χάνα*.'],['Mein Name hat ein B oder D','Für b schreibst du *μπ*, für d schreibst du *ντ*: Aus Ben wird *Μπεν*.'],['Mein Name hat ein U','Für u schreibst du *ου*: Aus Uli wird *Ούλι*.'],['Mein Name hat ein sch','Nimm *σ*. Ein sch gibt es im Griechischen nicht.']],
   [['Heißt ναι wirklich ja?','Ja! Es klingt fast wie „nein“, heißt aber „ja“. „Nein“ heißt *όχι*.','du2'],['Wie spreche ich αι?','Zusammen wie ein kurzes e: *ναι*.','du2'],['Was ist das ; am Ende?','Das griechische Fragezeichen. *Κακάο;* heißt „Kakao?“.','k2']]
  ],
  cafe:[
   [['Warum steht ο davor?','*ο* heißt „der“, *η* heißt „die“, *το* heißt „das“. Lern es gleich mit dem Wort zusammen.'],['Warum το γάλα?','*Γάλα* ist auf Griechisch sächlich, darum *το*. Auf Deutsch heißt es „die Milch“.','gala'],['Was ist ein φραπές?','Kalter, aufgeschäumter Kaffee mit Eis. In Griechenland trinkt man ihn vor allem im Sommer.','frapes']],
   [HILFB,['Muss ich alles sofort können?','Nein. Die Wörter kommen in dieser Lektion immer wieder.']],
   [['Warum wird nach Zucker gefragt?','Der Zucker kommt schon bei der Zubereitung dazu. Darum sagst du beim Bestellen gleich, wie süß du es magst.'],['Was ist ein ελληνικός?','Ein kleiner, starker Kaffee aus dem Kännchen. Unten bleibt der Kaffeesatz, den trinkst du nicht mit.','elinikos']],
   [HILFB,['Wie spreche ich γλυκό?','Das *υ* klingt wie i, und die letzte Silbe ist laut.','gliko']],
   [['Klingt ευ immer wie ef?','Nein. Vor manchen Buchstaben klingt es wie „ew“: *ευρώ*.','diomisi'],['Warum klingt γι wie j?','*γ* ist sehr weich. Vor i und e hört es sich fast an wie unser j.','jaedo']],
   [['Heißt παρακαλώ nur bitte?','Es heißt „bitte“ und auch „gern geschehen“, wenn sich jemand bedankt.','parakalo'],['Wie spreche ich ευ?','Hier wie „ef“: *ευχαριστώ*.','efcharisto']],
   [HILFW,['Wie spreche ich για?','Zusammen wie „ja“: *για εδώ*.','jaedo']],
   [['Warum ελληνικό ohne καφέ?','Im Café reicht *έναν ελληνικό*. Jeder weiß, dass du Kaffee meinst.','enanelliniko'],['Warum καφέ ohne ς?','Du bestellst „einen Kaffee“. Dann fällt bei Wörtern mit *ο* das *ς* am Ende weg.','enankafe'],['Ich höre „énangafé“','Schnell gesprochen klingt κ nach ν oft wie g. Beides ist richtig.','enankafe']],
   [HILFB,['Mit oder ohne?','*Με* heißt „mit“, *χωρίς* heißt „ohne“.','chorisgala']],
   [['Was heißt να?','*Να* verbindet zwei Tunwörter: *θέλω να πληρώσω*, ich möchte zahlen. Lern den Satz als ein Stück.','plirosso'],['Ist θέλω unhöflich?','Mit *παρακαλώ* ist es im Café in Ordnung.','thelofrape'],['Was ist das ; am Ende?','Das griechische Fragezeichen.','poso']],
   [HILFW,['Wie viel ist δυόμισι?','Zweieinhalb. *Δυόμισι ευρώ* sind zwei Euro fünfzig.','diomisi']],
   [['Das ging mir zu schnell','Tipp auf den Kreis im Bild. Dann hörst du alles noch einmal. Nach der richtigen Antwort kannst du jeden Satz lesen.'],['Was heißt Πόσο κάνει;','„Was kostet das?“','g3']],
   [['Muss ich den Strich schreiben?','Ja, am besten von Anfang an. Er zeigt dir, welche Silbe laut ist: *καφέ*.'],['Warum καφέ ohne ς?','Du bestellst „einen Kaffee“. Dann fällt das *ς* am Ende weg.','satz']],
   [['Welche Wörter brauche ich?','*Έναν ελληνικό*, *σκέτο*, *παρακαλώ* und *θέλω να πληρώσω*.'],['Muss es genau so heißen?','Nein. Wichtig ist, dass man dich versteht.'],['Was heißt zahlen?','*Πληρώνω* heißt „ich bezahle“. *Θέλω να πληρώσω* heißt „Ich möchte bezahlen“.','r3']],
   [['Warum fällt das ς weg?','Auf Deutsch wird beim Bestellen aus „ein Kaffee“ „einen Kaffee“. Auf Griechisch ändert sich auch das Ende: *ο καφές*, *έναν καφέ*.','r1'],['Ist θέλω unhöflich?','Mit *παρακαλώ* ist es im Café in Ordnung. Noch einfacher ist: *Έναν καφέ, παρακαλώ.*','r3']],
   [['Warum nicht καφές?','*Ο καφές* heißt „der Kaffee“. Beim Bestellen sagst du „einen Kaffee“: *έναν καφέ*.','f1'],['Was heißt έναν?','„Einen“. Zum Beispiel: *έναν καφέ*.','f1']],
   [['Was heißt χωρίς?','„Ohne“. Zum Beispiel: *χωρίς γάλα*, ohne Milch.','r2'],['Wann sage ich με?','Wenn etwas dazukommt. *Με* heißt „mit“: *με γάλα*, mit Milch.','r2']],
   [['Sitzt sie in einem Kaffee?','Nein. *Ένα καφέ* ist hier das Café, *έναν καφέ* ist der Kaffee zum Trinken.','t1'],['Warum η Μάρτα?','Wenn du über jemanden sprichst, steht vor dem Namen „der“ oder „die“: *η Μάρτα*.','t1'],['Was heißt φέρνει?','„Er bringt“.','t3']],
   [['Wo steht die Antwort?','Such *ο φραπές* am Anfang eines Satzes. Dahinter steht der Preis.','t5'],['Kostet Wasser nichts?','In griechischen Cafés bekommst du zum Kaffee meistens ein Glas Wasser umsonst.']],
   [['Was heißt Ορίστε;','Mit Fragezeichen heißt es „Bitte sehr?“. Der Kellner fragt, was du möchtest.','k1'],['Woran höre ich die Frage?','Die Stimme geht am Ende hoch: *Πακέτο;*','k3'],['Warum bringt er Wasser?','In Griechenland bekommst du zum Kaffee meistens ein Glas Wasser dazu.','k4']]
  ],
  uebersicht:[['Was soll ich jetzt machen?','Tipp einfach auf „Weiter“. Dann bist du genau dort, wo du aufgehört hast.'],['Wozu sind die sechs Bereiche?','Wenn du nur eine Sache üben willst, zum Beispiel Hören. Dein Lesezeichen bleibt dabei liegen.']]
 },
 glossar:{
  buchstaben:{
   ...Object.fromEntries(Object.entries(ABC).map(([z,x])=>[z,x[5]])),
   'γάλα':'*Γάλα* heißt „Milch“. Das Wort steckt auch in „Galaxie“.',
   'γεια':['hallo','*Γεια* (ja) ist ein Gruß. *Γεια σας* heißt „guten Tag“.','k1'],'σας':['Ihnen','*Γεια σας* heißt „guten Tag“. Merk es dir als ein Stück.','k1'],
   ...Object.fromEntries(Object.entries(PAARE).map(([z,x])=>[z,x[4]])),...Object.fromEntries(Object.entries(ALLTAG).map(([z,x])=>[z,x[5]])),
   'ούζο':['Ouzo','*Ούζο* (úso) ist ein griechischer Schnaps mit Anis.','ou'],'είναι':['ist','*Είναι* (íne) heißt „ist“.','ei'],'μπάλα':['Ball','*Μπάλα* (bála) heißt „Ball“.','mp'],'ντομάτα':['Tomate','*Ντομάτα* (domáta) heißt „Tomate“.','nt'],'γκολ':['Tor','*Γκολ* (gol) heißt „Tor“ beim Fußball.','gk'],
   'σου':['dir','*Γεια σου* heißt „hallo“. Merk es dir als ein Stück.','jasu'],'η':['die','*η* klingt wie i. Vor einem Wort heißt es „die“: *η νότα*.','r2'],'το':['das','*Το* heißt „das“: *το ταξί*.','r3'],
   'Άννα':['Anna',null],'Μαρία':['Maria',null],'Πέτερ':['Peter','So schreibt man Peter mit griechischen Buchstaben. Der griechische Peter heißt *Πέτρος*.'],'Τόμας':['Thomas','So schreibt man Thomas mit griechischen Buchstaben. Der griechische Thomas heißt *Θωμάς*.']
  },
  cafe:{
   'ευ':['ef oder ew','*ευ* klingt wie „ef“ in *ευχαριστώ* und wie „ew“ in *ευρώ*.','efcharisto'],'γι':['j','*γι* klingt vor einem anderen Selbstlaut wie j: *για*.','jaedo'],
   'ο φραπές':'*Ο φραπές* (frapés) ist ein kalter, aufgeschäumter Kaffee mit Eis.',
   'ο ελληνικός καφές':'*Ο ελληνικός καφές* (elinikós kafés) ist ein kleiner, starker Kaffee aus dem Kännchen.',
   'ο καφές':'*Ο καφές* (kafés) heißt „der Kaffee“.','το γάλα':'*Το γάλα* (gála) heißt „die Milch“.','το νερό':'*Το νερό* (neró) heißt „das Wasser“.',
   'σκέτο':'*Σκέτο* (skéto) heißt „ohne Zucker“.','μέτριο':'*Μέτριο* (métrio) heißt „mittelsüß“, mit wenig Zucker.','γλυκό':'*Γλυκό* (glikó) heißt „süß“, mit viel Zucker.',
   'για εδώ':'*Για εδώ* (ja edó) heißt „zum Hiertrinken“.','πακέτο':'*Πακέτο* (pakéto) heißt „zum Mitnehmen“.',
   'παρακαλώ':'*Παρακαλώ* (parakaló) heißt „bitte“. Du sagst es auch, wenn sich jemand bei dir bedankt.','ευχαριστώ':'*Ευχαριστώ* (efcharistó) heißt „danke“.',
   'ο':['der','*Ο* heißt „der“: *ο καφές*.','r1'],'η':['die','*Η* (i) heißt „die“. Es steht auch vor Namen: *η Μάρτα*.','t1'],'το':['das','*Το* heißt „das“: *το νερό*. Es kann auch „es“ heißen.','nero'],
   'ένα':['ein','*Ένα* (éna) heißt „ein“ bei Wörtern mit *το*: *ένα καφέ*, ein Café.','t1'],'έναν':['einen','*Έναν* (énan) heißt „einen“: *έναν καφέ*.','r1'],
   'καφέ':['Kaffee','*Έναν καφέ* heißt „einen Kaffee“. Beim Bestellen fällt das *ς* weg. *Ένα καφέ* kann auch „ein Café“ heißen.','r1'],'φραπέ':['Eiskaffee','*Έναν φραπέ* heißt „einen Eiskaffee“. Beim Bestellen fällt das *ς* weg.','du1'],
   'ελληνικός':['griechischer','*Ελληνικός* (elinikós) heißt „griechisch“.','elinikos'],'ελληνικό':['griechischen','*Έναν ελληνικό* ist kurz für „einen griechischen Kaffee“.','muster'],
   'με':['mit','*Με* (me) heißt „mit“: *με γάλα*, mit Milch.','r2'],'χωρίς':['ohne','*Χωρίς* (chorís) heißt „ohne“: *χωρίς γάλα*, ohne Milch.','r2'],
   'θέλω έναν φραπέ':'*Θέλω έναν φραπέ* (thélo énan frapé) heißt „Ich möchte einen Eiskaffee“.','θέλω':['ich möchte','*Θέλω* (thélo) heißt „ich möchte“.','r3'],'θέλω να πληρώσω':'*Θέλω να πληρώσω* (thélo na plirósso) heißt „Ich möchte zahlen“.','πόσο κάνει;':'*Πόσο κάνει;* (pósso káni) heißt „Was kostet das?“.','δυόμισι ευρώ':'*Δυόμισι ευρώ* (djómissi ewró) sind zweieinhalb Euro, also zwei Euro fünfzig.',
   'έναν καφέ':'*Έναν καφέ* (énan kafé) heißt „einen Kaffee“. Beim Bestellen fällt das *ς* weg.','έναν ελληνικό':'*Έναν ελληνικό* (énan elinikó) heißt „einen griechischen Kaffee“. Das Wort *καφέ* kannst du weglassen.','με γάλα':'*Με γάλα* (me gála) heißt „mit Milch“.','χωρίς γάλα':'*Χωρίς γάλα* (chorís gála) heißt „ohne Milch“.',
   'να':['zu','*Να* verbindet zwei Tunwörter: *θέλω να πληρώσω*, ich möchte bezahlen.','r3'],'πληρώσω':['bezahlen','*Θέλω να πληρώσω* (thélo na plirósso) heißt „Ich möchte bezahlen“.','r3'],'πληρώνω':['ich bezahle','*Πληρώνω* (pliróno) heißt „ich bezahle“.'],'πληρώνει':['sie bezahlt','*Πληρώνει* (pliróni) heißt „sie bezahlt“.','t4'],
   'καλημέρα':['guten Morgen','*Καλημέρα* (kaliméra) heißt „guten Morgen“ oder „guten Tag“.','k1'],
   'ορίστε':['bitte schön','*Ορίστε* (oríste) heißt „bitte schön“. Als Frage heißt es „Bitte sehr?“.','k1'],
   'για':['für','*Για* (ja) heißt „für“. *Για εδώ*: zum Hiertrinken.','jaedo'],'εδώ':['hier','*Εδώ* (edó) heißt „hier“. *Για εδώ*: zum Hiertrinken.','jaedo'],
   'πόσο':['wie viel','*Πόσο κάνει;* (pósso káni) heißt „Was kostet das?“.','du3'],'κάνει':['es kostet','*Κάνει* (káni) heißt hier „es kostet“. Sonst heißt es „er macht“ oder „sie macht“.','t5'],
   'δυόμισι':['zweieinhalb','*Δυόμισι* (djómissi) heißt „zweieinhalb“.','k4'],'ευρώ':['Euro','*Ευρώ* (ewró) heißt „Euro“. Es bleibt immer gleich.','k4'],
   'και':['und','*Και* (ke) heißt „und“.','t3'],
   'Μάρτα':['Marta','*Μάρτα* ist die Frau im Text.','t1'],'κάθεται':['sie sitzt','*Κάθεται* (káthete) heißt „sie sitzt“.','t1'],'σε':['in','*Σε* (se) heißt „in“.','t1'],'στην':['in der','*Στην* ist *σε* und *την* zusammen. *Στην Αθήνα* heißt „in Athen“.','t1'],'Αθήνα':['Athen','*Αθήνα* (athína) ist die Hauptstadt von Griechenland.','t1'],
   'παραγγέλνει':['sie bestellt','*Παραγγέλνει* (parangélni) heißt „sie bestellt“.','t2'],'σερβιτόρος':['der Kellner','*Ο σερβιτόρος* (serwitóros) heißt „der Kellner“.','t3'],'φέρνει':['er bringt','*Φέρνει* (férni) heißt „er bringt“.','t3'],'δεν':['nicht','*Δεν* (den) heißt „nicht“. Es steht vor dem Tunwort.','t4'],
   'ναι':['ja','*Ναι* (ne) heißt „ja“, auch wenn es fast wie „nein“ klingt.'],'όχι':['nein','*Όχι* (óchi) heißt „nein“.']
  }
 },
 wort:{
  buchstaben:{...Object.fromEntries(Object.entries(ABC).map(([z,x])=>[z,['b_'+x[0],x[0]]])),...Object.fromEntries(Object.entries(LESEN).flatMap(([z,x])=>[[z,['s_'+x[0],x[0]]],[x[1],[x[3],x[0]]]])),...Object.fromEntries(Object.entries(PAARE).map(([z,x])=>[z,['b_'+x[0],x[0]]])),...Object.fromEntries(Object.entries(ALLTAG).flatMap(([z,x])=>[[z,[x[3],x[0]]],[NEU(z),[x[3],x[0]]]]))},
  cafe:Object.fromEntries(Object.entries({'ο καφές':['cafe','kafes'],'ο φραπές':['frappe','frapes'],'το γάλα':['leche','gala'],'το νερό':['agua','nero'],'σκέτο':['sketo','sketo'],'μέτριο':['metrio','metrio'],'γλυκό':['gliko','gliko'],'ο ελληνικός καφές':['mokka','elinikos'],'παρακαλώ':['bitte','parakalo'],'ευχαριστώ':['danke','efcharisto'],'για εδώ':['hiertrinken','jaedo'],'πακέτο':['mitnehmen','paketo'],'έναν καφέ':['cafe','enankafe'],'έναν ελληνικό':['mokka','enanelliniko'],'με γάλα':['mitmilch','megala'],'χωρίς γάλα':['ohnemilch','chorisgala'],'θέλω έναν φραπέ':['elmoechtefrappe','thelofrape'],'θέλω να πληρώσω':['zahlen','plirosso'],'πόσο κάνει;':['kostet','poso'],'δυόμισι ευρώ':['zweieinhalb','diomisi'],'ευ':['b_eu','efcharisto'],'γι':['b_gi','jaedo']}).flatMap(([z,x])=>[[z,x],[NEU(z),x]]))
 }
};
})(window);
