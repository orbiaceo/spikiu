#!/usr/bin/env node
/* „El año de Lukas“, Teil I, für den Kurs. Liest learnroman-lukas.js (Text) und lexikon-es.js (Wörter), schreibt kurs-roman.js.
   node scripts/kurs-roman-bauen.js          → kurs-roman.js
   node scripts/kurs-roman-bauen.js --serie  → Aufnahmeliste [id, Sprache, Stimme, Text] · nv-ro-K-I.mp3 → /audio/kurs/roman/K-I.mp3
   Text ändern: nur in learnroman-lukas.js. Bedeutung ändern: unten in WORT (Form → [so steht es im Heft, Deutsch]; „7:form“ gilt nur in Kapitel 7). */
const fs=require('fs'),vm=require('vm'),P=__dirname+'/..',w={};w.window=w;vm.createContext(w);for(const f of ['learnroman-lukas.js','lexikon-es.js'])vm.runInContext(fs.readFileSync(P+'/'+f,'utf8'),w);
const K=w.SPIKIU_LR_LUKAS.K.slice(0,10),X=w.__spikiuLexikonWarte[0][1],ARR=X[Object.keys(X).find(k=>Array.isArray(X[k]))];
/* Wer spricht? Je Kapitel ein Buchstabe für jeden Satz mit Gedankenstrich */
const WER=['LPPLPPLPPLPLLPLLPPLLPLPM','MLMOLOLOMMMMLMLMMOLOLOLO','BLBRLRLRLRLRLRLRLRLRLRLRRLRLRLRMMLM','LWLWLWLVLVGLGLGLG','LTLTLTLTWLWLWALAALA','UAULUALULAALALALALLAAALAAA','LDLDLDDLDCLDL','MLMXLXLXLXLXLXLXLXXXL','BKAHLHLHLHHHLHHLHL','LLYYLYYYLYLYLYLYLYSLSLL'];
const STIMME={L:'M4',P:'M3',M:'F2',O:'F5',B:'M1',R:'F3',W:'F5',V:'M5',G:'M1',T:'F3',A:'M5',U:'F1',D:'F5',C:'F3',X:'F3',K:'M1',H:'M3',Y:'F2',S:'F1',e:'F4'};
const WORT=(s=>Object.fromEntries(s.trim().split(/\s*\n\s*/).map(z=>{const[f,b,d]=z.split('|');return[f,[b||f.replace(/^\d+:/,''),d]]})))(`
a||zu, nach
abra||öffnen Sie
al||zum, zur
alumna|la alumna|die Schülerin
alemania|Alemania|Deutschland
alemán|alemán|deutsch, Deutscher
anchas|ancho|breit
aparece||erscheint
arriba||oben
atención|la atención|die Betreuung
beba||trinken Sie
bien||gut
blanca|blanco|weiß
blancos|blanco|weiß
blanco||weiß
bonita|bonito|schön
buenos|buenos días|guten Morgen
bueno||gut
5:bueno||na ja
3:bueno||na ja
cada||jede, jeder
carta|la carta|die Speisekarte
casa|la casa|das Haus
cerca||in der Nähe
certificado|el certificado|die Bescheinigung
chica|la chica|das Mädchen
cierra||schließt
cita|la cita|der Termin
8:cita|la cita|der Termin, das Date
ciudadanía|la ciudadanía|die Bürger
cocino||ich koche
come|come usted|Sie essen
comemos||wir essen
como||wie
compañeros|el compañero de piso|der Mitbewohner
conocerte||dich kennenlernen
corrala|La Corrala|Name der Pension
corre||rennt
cuando||wenn
cuándo|¿desde cuándo?|seit wann?
cuenta|la cuenta|die Rechnung
cuidado||Vorsicht
cuide||passen Sie auf … auf
cuántos||wie viele
de||von, aus
4:de||von
del||vom, von der
delante|delante de|vor
dentro||drinnen
derecha|a la derecha|rechts
izquierda|a la izquierda|links
descanse||ruhen Sie sich aus
desde||seit
5:desde||ab, von
después||danach
dice||sagt
diga||sagen Sie
dígale||sagen Sie ihm
dígame||sagen Sie mir
dirección|la dirección|die Adresse
don|don Anselmo|Herr Anselmo
doña|doña Pilar|Frau Pilar
el||der, die, das
ella||sie
en||in, auf
entonces||dann
era||er war
es||ist
5:es|es|ist
eso||das
españa|España|Spanien
espere||warten Sie
esta||diese
este||dieser
esto||das hier
estamos||wir sind
estoy||ich bin
estudio||ich studiere
está||ist
están||sind
estás||du bist
estrechas|estrecho|schmal
favor|por favor|bitte
firma|la firma|die Unterschrift
firmada|firmado|unterschrieben
firme||unterschreiben Sie
firmo||ich unterschreibe
funciona||funktioniert
gracias||danke
guapo||hübsch
ha|ha pasado|ist passiert
habla||spricht
hablaba||sie hat geredet
hay||es gibt
hermana|la hermana|die Schwester
hija|la hija|die Tochter
hijo||mein Junge
hombre||Mensch!
historia|la historia|die Geschichte
hola||hallo
5:cada|cada hora|jede Stunde
hostal|el hostal|die Pension
hoy||heute
ida|ida y vuelta|hin und zurück
inglés|inglés|Engländer
ir|tengo que ir|ich muss gehen, fahren
joven||junger Mann
la||die, der, das
5:la||die, der, das
las||die
lado|al lado|nebenan
le||Ihnen, ihm, ihr
llama|se llama|sie heißt
9:llama||ruft an
llamo|me llamo|ich heiße
llega||kommt an
10:lleva||trägt
llovió||es hat geregnet
llueve||es regnet
lluvia|la lluvia|der Regen
lléveme||bringen Sie mich
los||die
6:mayor|el mayor|der Ältere
manda|la manda|er schickt sie
mañana||morgen
maletero|el maletero|der Kofferraum
me||mich, mir
medio|medio kilo|ein halbes Kilo
mejor||besser
mejores|mejor|besser
menos||weniger, vor
mete||lädt, steckt
mira||schaut
mire||schauen Sie
mis||meine
mí|para mí|für mich
mojado||nass
mucha|mucho|viel
muchas|muchas gracias|vielen Dank
muchos||viele
necesitas||du brauchst
necesito||ich brauche
no||nein, nicht
noches|la noche|die Nacht
nubes|la nube|die Wolke
olvides|no olvides|vergiss nicht
otra||noch eine
padres|los padres|die Eltern
papeles|el papel|das Papier
para||für
5:para||nach, für
pare||halten Sie
pasar||hineingehen
pequeña|pequeño|klein
perdone||entschuldigen Sie
pierde|no se pierde|geht nicht verloren
tercero|el tercero|der dritte Stock
poco|un poco|ein bisschen
por||für, wegen
7:por||durch
pregunta|la pregunta|die Frage
primer||erster
primero||zuerst
puede|no puede|Sie können nicht
puedo|no puedo|ich kann nicht
pues||tja, also
quién||wer
qué||was
6:quiere||Sie wollen
quiero||ich will, ich möchte
quillo||Kumpel (in Sevilla)
quédese||behalten Sie
cambio|el cambio|das Wechselgeld
rica|rico|lecker
roja|rojo|rot
rota|roto|kaputt
sale||fährt ab
san|San|Sankt
se||sich, man
secos|seco|trocken
señora|la señora|die Dame
ser||sein
si||wenn
sí||ja
simpática|simpático|nett
sin||ohne
siéntese||setzen Sie sich
solo||nur, allein
soy||ich bin
su||Ihr, sein
suba||steigen Sie ein
sube||steigt ein
7:sube||zieht hinauf
suerte|la suerte|das Glück
sábado|el sábado|der Samstag
tal|¿qué tal?|wie geht's?
tan||so
también||auch
6:tarde|la tarde|der Nachmittag
tardes|buenas tardes|guten Tag (ab Mittag)
tengo||ich habe
tiempo|el tiempo|das Wetter
10:tiempo|el tiempo|die Zeit
tiene||hat, haben Sie
aquí||hier
tienen|aquí tienen|bitte schön
tienes||du hast
tome||nehmen Sie
tostada|la tostada|der Toast
tubería|la tubería|das Rohr
tuberías|la tubería|das Rohr
una||eine
2:una||eine, eins
un||ein
uno||eins
usted||Sie
2:vale||okay
10:vale||okay
vamos||wir gehen, wir fahren
8:vamos||los, wir gehen
vas||du gehst
vaya||gehen Sie
ve|¿ve?|sehen Sie?
veces|a veces|manchmal
verdad|¿verdad?|nicht wahr?
vecina|la vecina|die Nachbarin
viejas|viejo|alt
viejo||alt
vive||wohnt, lebt
vivo||ich wohne, ich lebe
vuelva||kommen Sie zurück
vuelve||geht zurück
yo||ich
así||so
mi||mein, meine
mucho||viel, sehr
muy||sehr
pesado||schwer
clara|Clara|Name
ay||ach
crucigrama|el crucigrama|das Kreuzworträtsel
pasillo|el pasillo|der Flur
10:mesa|la mesa seis|Schalter sechs
bolsa|la bolsa|die Tüte
billete|el billete|die Fahrkarte
estofada|estofado|geschmort
señor|el señor|der Herr
profesor|el profesor|der Lehrer
regalo|el regalo|das Geschenk
dni|el DNI|der spanische Ausweis
autorización|la autorización|die Erlaubnis
inundación|la inundación|die Überschwemmung
doctora|la doctora|die Ärztin
serio||ernst
resfriado|el resfriado|die Erkältung
toledo|Toledo|Stadt bei Madrid
atocha|Atocha|Bahnhof in Madrid
lavapiés|Lavapiés|Viertel in Madrid
hamburgo|Hamburgo|Hamburg
hache||der Buchstabe H
efe||der Buchstabe F
eme||der Buchstabe M
ene||der Buchstabe N
o||oder
9:o||der Buchstabe O
9:a||zu, nach
min|minutos|Minuten
dcha|derecha|rechts
siempre||immer
nada||nichts
octubre||Oktober
gafas|las gafas|die Brille
rico||lecker
estación|la estación|der Bahnhof
9:llave|la llave|der Schlüssel, der Hahn
mán|alemán|Deutscher
sol|el sol|die Sonne
vecino|el vecino|der Nachbar
más||mehr
son||sind
2:solo||schwarz (ohne Milch)
vuelta|la vuelta|die Rückfahrt
5:tarde||spät
tarde|la tarde|der Nachmittag
hambre|el hambre|der Hunger
lo||es, ihn
hace||macht
calor|el calor|die Hitze
frío|el frío|die Kälte
viento|el viento|der Wind
dije||ich habe gesagt
da||gibt
duele||tut weh
ya||schon, ach ja
quiere||will, möchte
noche|la noche|die Nacht
hora|la hora|die Stunde
horas|la hora|die Stunde
entrada|la entrada|der Eingang
número|el número|die Nummer
padrón|el padrón|die Anmeldung
empadronamiento|el empadronamiento|die Anmeldung
manchego|el queso manchego|Käse aus La Mancha
doy||ich gebe
pongo||ich bringe, stelle hin
compras||du kaufst ein
retraso|el retraso|die Verspätung
5:lleva||hat dabei
lleva||hat dabei
razón|la razón|das Recht (recht haben)
ropa|la ropa|die Wäsche
piso|el piso|die Wohnung
1:piso|el piso|der Stock
metro|el metro|die U-Bahn
horario|el horario|der Fahrplan
pollo|el pollo|das Hähnchen
plato|el plato|das Gericht
pescado|el pescado|der Fisch
techo|el techo|die Zimmerdecke
receta|la receta|das Rezept
llave|la llave|der Schlüssel
mapa|el mapa|die Karte
individual||einzeln
mixta|mixto|gemischt
castellana|castellano|kastilisch
mesa|la mesa|der Tisch
correo|el correo|die Post
electrónico||elektronisch
parte|la parte|der Teil
pasa||passiert
pasado||passiert
carro|el carro|der Wagen
compra|la compra|der Einkauf
encanta||gefällt sehr
gustas||du gefällst
gusta||gefällt
gusto|el gusto|die Freude
media|medio|halb
cuarto||vierter
miedo|el miedo|die Angst
ver||sehen
va||geht, fährt
estar||sein
que||dass, als, der
buenas|bueno|gut
buen|bueno|gut
planta|la planta|das Stockwerk
mayor||älter, der Ältere
paga||zahlt
lee||liest
toma||trinkt, nimmt
escribe||schreibt
vale||kostet
cuesta||kostet
llevar||mitnehmen
beber||trinken
paso|el paso|der Schritt
broma|la broma|der Scherz
clase|la clase|der Unterricht
calma|la calma|die Ruhe
siguiente||nächster
pie|el pie|der Fuß
ni||nicht einmal
persona|la persona|die Person
nombre|el nombre|der Name
parada|la parada|die Haltestelle
barra|la barra|die Stange
recto||geradeaus
todo||alles
recomienda||empfiehlt
incluido||inbegriffen
grave||schlimm
gallega|gallego|aus Galicien
ayudo||ich helfe
enseño||ich zeige
guarde||stecken Sie weg
tenga||haben Sie
mínimo||Minimum
unos||ungefähr
efectivo|el efectivo|das Bargeld
efecto|el efecto|die Wirkung
total||insgesamt
`);
/* Wendungen: Tippt man auf ein Wort darin, kommt die ganze Wendung. Lange stehen vor kurzen. */
const WENDUNG=`
por favor|bitte
por qué|warum|¿por qué?
por la noche|am Abend
por lo menos|wenigstens
por nada|nur so
hace sol|die Sonne scheint
hace calor|es ist heiß
hace frío|es ist kalt
hace viento|es ist windig
hace muy buen tiempo|es ist sehr schönes Wetter
qué calor hace|wie heiß es ist!|¡qué calor hace!
hace efecto|wirkt
lo de siempre|wie immer
como siempre|wie immer
como mínimo|mindestens
se lo dije|ich habe es Ihnen gesagt
qué le dije|was habe ich Ihnen gesagt?|¿qué le dije?
no me da miedo|macht mir keine Angst
qué le pasa|was fehlt Ihnen?|¿qué le pasa?
qué le ha pasado|was ist passiert?|¿qué le ha pasado?
qué le pongo|was darf es sein?|¿qué le pongo?
qué le doy|was darf es sein?|¿qué le doy?
las nueve y media|halb zehn
las nueve y cuarto|Viertel nach neun
las nueve y veinte|zwanzig nach neun
las diez menos diez|zehn vor zehn
las diez menos cinco|fünf vor zehn
las dos de la tarde|zwei Uhr nachmittags
a qué hora|um wie viel Uhr?|¿a qué hora?
cada hora|jede Stunde
cada ocho horas|alle acht Stunden
de nada|gern geschehen
nada más|sonst nichts
nada grave|nichts Schlimmes
que tenga un buen día|einen schönen Tag noch!|¡que tenga un buen día!
tengo que ir|ich muss fahren
más viejas que yo|älter als ich
más o menos|mehr oder weniger
más despacio|langsamer
ya está|fertig
se lee|man kann es lesen
no se paga|bezahlt man nicht
se toma|trinkt man
no se pierde|geht nicht verloren
paga en efectivo|zahlen Sie bar?|¿paga en efectivo?
cuánto vale|wie viel kostet es?|¿cuánto vale?
cuánto cuesta|wie viel kostet es?|¿cuánto cuesta?
cuánto es|wie viel macht das?|¿cuánto es?
me duele|mir tut weh
le duele|Ihnen tut weh
ida y vuelta|hin und zurück
otra vez|wieder
llave de paso|der Haupthahn|la llave de paso
gafas de sol|die Sonnenbrille|las gafas de sol
parada de taxis|der Taxistand|la parada de taxis
carro de la compra|der Einkaufswagen|el carro de la compra
va a estar mejor|es wird besser
buenos días|guten Morgen, guten Tag
buenas tardes|guten Tag (ab Mittag)
buenas noches|guten Abend
muchas gracias|vielen Dank
mucho gusto|sehr erfreut
a la derecha|rechts
a la izquierda|links
todo recto|geradeaus
en persona|persönlich
en total|insgesamt
en clase|im Unterricht
de parte de|von (Grüße von)
si le gustas|wenn du ihm gefällst
le gusta|schmeckt es Ihnen?|¿le gusta?
le encanta|er liebt
al día siguiente|am nächsten Tag
aquí tiene|hier, bitte
aquí tienen|hier, bitte
compañeros de piso|die Mitbewohner|los compañeros de piso
para llevar|zum Mitnehmen
para beber|zu trinken
para mí|für mich
para ti|für dich
al lado|nebenan
medio kilo|ein halbes Kilo
un poco|ein bisschen
barra de pan|das Stangenbrot|la barra de pan
correo electrónico|die E-Mail|el correo electrónico
lleva maletas|haben Sie Koffer?|¿lleva maletas?
minutos de retraso|Minuten Verspätung
lleva retraso|hat Verspätung
llega tarde|Sie kommen zu spät
tiene hambre|haben Sie Hunger?|¿tiene hambre?
tiene razón|Sie haben recht
me llamo|ich heiße
se llama|sie heißt
cómo se escribe|wie schreibt man das?|¿cómo se escribe?
ni una nube|keine einzige Wolke
a pie|zu Fuß
a nombre de|auf den Namen
a veces|manchmal
es broma|das ist ein Scherz
con calma|in Ruhe
desde cuándo|seit wann?|¿desde cuándo?
desde hoy|ab heute
vecino de madrid|Einwohner von Madrid|vecino de Madrid
vamos a ver a lola|wir gehen zu Lola|vamos a ver a Lola
a ver|mal sehen
unos cuarenta años|etwa vierzig Jahre
yo la ayudo|ich helfe Ihnen
le enseño|ich zeige Ihnen
primera planta|der erste Stock|la primera planta
tercera planta|der dritte Stock|la tercera planta
plaza mayor|der große Platz in Madrid|la plaza Mayor
calle mayor|eine Straße in Madrid|la calle Mayor
qué recomienda|was empfehlen Sie?|¿qué recomienda?
estoy bien|mir geht es gut
estás bien|dir geht es gut
dónde vive|wo wohnen Sie?|¿dónde vive?
la manda|er schickt es
el mejor|der beste
don anselmo|Herr Anselmo|don Anselmo
doña pilar|Frau Pilar|doña Pilar
`.trim().split('\n').map(z=>z.split('|')).sort((a,b)=>b[0].length-a[0].length);
const NAMEN=new Set('anselmo carmen fernando hoff hoffmann lola lukas lucía madrid maría pablo paco pilar rosario rosarito ruiz tribulete aaa aaaaa'.split(' '));
const klein=s=>s.toLowerCase(),teile=t=>(t.match(/[\p{L}]+/gu)||[]).filter(x=>x!=='º');
const aus={},fehlt=new Set();
const wort=(f,k)=>{const e=WORT[k+':'+f]||WORT[f];if(e)return e;if(NAMEN.has(f))return 0;const x=ARR[X.F[f]];if(!x||!x.tr||!x.tr.de){fehlt.add(f);return 0}const de=x.tr.de.split(' · ').slice(0,2).join(', ');return[(x.g&&x.g.length<4?x.g+' ':'')+x.l,de]};
const B=K.map((s,j)=>{const k=j+1;let n=0;const b=s.body.map(z=>{if(z.na)return[z.na.de];teile(z.z).forEach(q=>{const f=klein(q),e=wort(f,k);if(WORT[k+':'+f])aus[k+':'+f]=e;else if(e)aus[f]=e});if(z.z.startsWith('—'))n++;return[z.z,z.tr?z.tr.de:'']});if(n!==WER[j].length)console.error('Kapitel',k,n,'Sätze,',WER[j].length,'Sprecher');return{t:s.title,th:s.thema,w:s.teaser.de,b}});
for(const[p]of WENDUNG)if(!B.some(s=>s.b.some(z=>z.length>1&&(' '+teile(klein(z[0])).join(' ')+' ').includes(' '+p+' '))))console.error('Wendung unbenutzt',p);
if(fehlt.size)console.error('ohne Bedeutung:',[...fehlt].join(' '));
for(const f of Object.keys(WORT)){const g=f.replace(/^\d+:/,''),k=+f.split(':')[0];if(!B.some((s,j)=>(!f.includes(':')||j+1===k)&&s.b.some(z=>z.length>1&&teile(z[0]).some(q=>klein(q)===g))))console.error('unbenutzt',f)}
if(process.argv[2]==='--serie'){
 const SAG={'BAR LOLA — DESDE 1972':'Bar Lola. Desde mil novecientos setenta y dos.','PARADA DE TAXIS':'Parada de taxis.','OFICINA DE ATENCIÓN A LA CIUDADANÍA':'Oficina de atención a la ciudadanía.','TAQUILLA':'Taquilla.','9:20 — TOLEDO — VÍA 4 — RETRASO 5 MIN.':'Nueve y veinte. Toledo. Vía cuatro. Retraso, cinco minutos.','HOSTAL LA CORRALA':'Hostal La Corrala.','CERTIFICADO DE EMPADRONAMIENTO · Lukas Hoffmann · Calle del Tribulete, 18, 4.º dcha. · Madrid':'Certificado de empadronamiento. Lukas Hoffmann. Calle del Tribulete, dieciocho, cuarto derecha. Madrid.'};
 const rein=t=>(SAG[t]||t).replace(/^—/,'').replace(/[»«]/g,'').replace('A-LE-MÁN','Alemán').replace('A-047','A, cero, cuarenta y siete').replace(/\bDNI\b/g,'de ene i').replace(' · ',', ').replace(/ · /g,', ').replace(/ [—–] /g,', ').replace('(span.: certificado de empadronamiento)','').replace(/\s+/g,' ').trim(),S=[];
 B.forEach((s,j)=>{let n=0;S.push([`ro-${j+1}-t`,'es','F4',rein(s.t)],[`ro-${j+1}-w`,'de','F4',rein(s.w)]);s.b.forEach((z,i)=>S.push([`ro-${j+1}-${i}`,z.length>1?'es':'de',STIMME[z.length>1&&z[0].startsWith('—')?WER[j][n++]:'e'],rein(z[0])]))});
 for(const[k,t]of [['romneu','Ein neues Kapitel. Tipp auf Lesen, dann geht es los.'],['romend','Das Kapitel ist zu Ende. Und so geht die Geschichte weiter.'],['romall','Geschafft! Du hast zehn Kapitel gelesen.'],['romtoc','Das ist dein Roman. Such dir ein Kapitel aus.'],['romspaet','Dieses Kapitel kommt später dran. Du darfst es trotzdem schon lesen.']])S.push(['fr-'+k,'de','F5',t]);
 console.log(JSON.stringify(S));
}else{fs.writeFileSync(P+'/kurs-roman.js','/* Erzeugt von scripts/kurs-roman-bauen.js aus learnroman-lukas.js. Nicht von Hand ändern. */\nwindow.KursRoman={K:'+JSON.stringify(B)+',\nW:'+JSON.stringify(aus)+',\nP:'+JSON.stringify(WENDUNG)+'};\n');console.error(B.map(s=>s.b.length).join(' '),Object.keys(aus).length,'Wörter',fs.statSync(P+'/kurs-roman.js').size)}
