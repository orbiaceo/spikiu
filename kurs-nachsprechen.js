/* SPIKIU · NACHSPRECHEN (Leo, 02.01.2027, 11:02: „Bauen wir das so ein, wie du in dem Prototyp gemacht hast.“) — eine Datei für alle Sprachen.
   Setzt in jede Lektion direkt vor das Gespräch am Ende eine Seite mit drei Sätzen: genau die, die man dort gleich selbst sagt.
   Satz antippen → er steht allein da. Zwei Schalter: Normal/Langsam · Ganzer Satz/In Stücken. „Nachsprechen“ = hören, dann „Jetzt du“. Die Art der Seite steht in kurs.js (ART.nachsprechen).
   | trennt die Stücke (Sinneinheiten, nie mitten in einer Wendung). Die Übersetzung kommt aus dem Gespräch; steht der Satz nicht dort, folgt sie hinter „=“.
   Ton: /audio/kurs[-sp]/nach/<Lektion>-<Satz>[-<Stück>]-<r|l>.mp3 · r = Normal (Tempo 0,85), l = Langsam (0,7). Stimme: Spanisch und Englisch F2, Griechisch M5.
   Laden nach kurs-zahlen.js, vor kurs.js. */
(function(){
'use strict';
const w=window,D=w.KursDaten,SP=D.sprache||'es',L=SP==='es'?w.SpikiuLernpfad:w['SpikiuLernpfad'+SP.toUpperCase()],H=w.KursHilfe;
const S={es:{
 cafe:['Un café,|por favor.','Con leche,|gracias.','No, gracias.|La cuenta,|por favor.'],
 restaurant:['Para dos,|por favor.','Gracias.|¿Qué recomienda?','Entonces|pescado|y una ensalada.'],
 einkaufen:['Un kilo|de manzanas,|por favor.','Medio kilo|de queso.|¿Cuánto vale?','Aquí tiene|diez.|Gracias.'],
 wegbeschreibung:['Perdone,|¿dónde está|la plaza?','¿Está|lejos?','Todo recto|y a la derecha.=Geradeaus und dann rechts.'],
 taxi:['¿Está|libre?','Al aeropuerto,|por favor.','Sí,|una maleta.'],
 familie:['Sí,|tengo|una hermana.','Se llama|Clara.','Tiene|doce años.'],
 hotel:['Sí,|a nombre|de Weber.','Sí.|¿El desayuno|está incluido?','Gracias.|¿Qué planta?'],
 bahnhof:['Un billete|para Madrid,|por favor.','Ida y vuelta.|¿A qué hora|sale?','El tren|sale|a las nueve.=Der Zug fährt um neun ab.'],
 arzt:['Me duele|la cabeza.','Desde ayer.|Y tengo|fiebre.','Gracias,|doctora.'],
 wetter:['Sí,|hace sol|y calor.','Mañana|llueve,|creo.','Buena idea.|Hasta mañana.']},
en:{
 cafe:['A coffee,|please.','For here,|please.','No, thanks.|How much|is it?']},
el:{
 cafe:['Έναν φραπέ,|παρακαλώ.','Μέτριο,|με γάλα.','Για εδώ.|Πόσο κάνει;'],
 restaurant:['Καλησπέρα!|Ένα τραπέζι|για δύο,|παρακαλώ.','Ευχαριστώ.|Έχετε|μουσακά;','Έναν μουσακά|και ένα κρασί,|παρακαλώ.'],
 einkaufen:['Γεια σας!|Ένα κιλό|μήλα,|παρακαλώ.','Μισό κιλό|ντομάτες.|Πόσο κάνει;','Ναι, ευχαριστώ.|Ορίστε,|δέκα ευρώ.'],
 wegbeschreibung:['Γεια σας!|Συγγνώμη,|πού είναι|η πλατεία;','Είναι|μακριά;','Ευθεία,|και στο φανάρι|δεξιά.=Geradeaus, und an der Ampel rechts.'],
 taxi:['Καλησπέρα!|Είναι|ελεύθερο;','Στο αεροδρόμιο,|παρακαλώ.','Ναι,|μία βαλίτσα.'],
 familie:['Ναι,|έχω|μία αδερφή.','Τη λένε|Κλάρα.','Είναι|δέκα χρονών.'],
 hotel:['Ναι,|στο όνομα|Βέμπερ.','Ναι.|Με πρωινό,|παρακαλώ.','Ευχαριστώ.|Πού είναι|το δωμάτιο;'],
 bahnhof:['Ένα εισιτήριο|για Θεσσαλονίκη,|παρακαλώ.','Με επιστροφή.|Τι ώρα|φεύγει|το τρένο;','Το τρένο|φεύγει|στις δέκα.=Der Zug fährt um zehn ab.'],
 arzt:['Με πονάει|το κεφάλι.','Από χθες.|Έχω|πυρετό.','Εντάξει.|Ευχαριστώ!'],
 wetter:['Ναι!|Έχει ήλιο|και κάνει ζέστη.','Αύριο|θα βρέξει,|νομίζω.','Καλή ιδέα.|Τα λέμε|αύριο!']}}[SP];
if(!S)return;
const ton=(t,n,p,x)=>`/audio/kurs${SP==='es'?'':'-'+SP}/nach/${t}-${n+1}${p==null?'':'-'+(p+1)}-${x}.mp3`;
Object.assign(D.spikiu,{nach1:'Tipp auf einen Satz. Dann kannst du ihn üben.',nach2:'Wähle, wie du üben möchtest. Dann sprich nach.',nach3:'Schön! Noch einmal, oder anders?'});
const FRAGEN=[['Muss mich jemand hören?','Nein. Hier hört niemand zu, auch ich nicht. Sprich laut, so oft du willst.'],['Was heißt „In Stücken“?','Du hörst ein kleines Stück, sprichst es nach, dann kommt das nächste. Am Ende kommt der ganze Satz.'],['Warum gerade diese Sätze?','Du brauchst sie gleich im Gespräch.']];
const LISTE={};
Object.entries(S).forEach(([t,Z])=>{const P=D.seiten[t];if(!P)return;const i=P.findIndex(p=>p[1]==='gespraech');if(i<0)return;const G=H.zeilen(L.station(D.stufe,t));
 const saetze=LISTE[t]=Z.map((x,n)=>{const[a,de]=x.split('='),T=a.split('|'),z=T.join(' '),g=G.find(y=>y.z===z);return{z,T,de:de||g&&g.na.de||'',ganz:k=>ton(t,n,null,k),teil:(p,k)=>ton(t,n,p,k)}});
 P.splice(i,0,['p','nachsprechen',{sagt:'nach1',saetze}]);if(D.fragen[t])D.fragen[t].splice(i,0,FRAGEN)});
w.KursNach={LISTE,ton};
})();
