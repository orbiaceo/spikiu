/* SPIKIU · KURS · WÖRTERBUCH, ERGÄNZUNGEN (31.12.2026) — Alltagswörter, die in lexikon-<sp>.js fehlen oder dort irreführen.
   Von Hand gepflegt. Eine Zeile = Deutsch (mehrere mit /) | Zielwort | Beispiel | Beispiel deutsch | Hinweis (darf fehlen) | gesprochen (nur wenn anders als das Zielwort)
   Diese Einträge stehen VOR dem Lexikon; die TABELLE unten füllt nur Lücken. Ton: /audio/kurs-<sp>/woerterbuch/<Schlüssel>.mp3 oder die vorhandene Aufnahme des Lexikons.
   Prüfen: node scripts/kurs-woerterbuch-pruefen.js */
(function(w){
'use strict';
const M={};
M.el=`
Ärztin|η γιατρός|Η γιατρός είναι εδώ.|Die Ärztin ist hier.|Dasselbe Wort wie bei „Arzt“. Nur *ο* wird zu *η*.
Kellnerin|η σερβιτόρα|Η σερβιτόρα φέρνει τον καφέ.|Die Kellnerin bringt den Kaffee.
Schüler|ο μαθητής|Ο μαθητής διαβάζει.|Der Schüler liest.
Schülerin|η μαθήτρια|Η μαθήτρια διαβάζει.|Die Schülerin liest.
Student|ο φοιτητής|Είμαι φοιτητής.|Ich bin Student.
Studentin|η φοιτήτρια|Είμαι φοιτήτρια.|Ich bin Studentin.
Chef/Chefin|το αφεντικό|Το αφεντικό μου είναι καλό.|Mein Chef ist gut.|Gilt für Mann und Frau.
Kollegin|η συνάδελφος|Η Άννα είναι συνάδελφος.|Anna ist eine Kollegin.|Dasselbe Wort wie bei „Kollege“. Nur *ο* wird zu *η*.
Fahrerin|η οδηγός|Πού είναι η οδηγός;|Wo ist die Fahrerin?|Dasselbe Wort wie bei „Fahrer“. Nur *ο* wird zu *η*.
Polizist|ο αστυνομικός|Ο αστυνομικός βοηθάει.|Der Polizist hilft.
Polizistin|η αστυνομικός|Η αστυνομικός βοηθάει.|Die Polizistin hilft.|Dasselbe Wort wie bei „Polizist“. Nur *ο* wird zu *η*.
Köchin|η μαγείρισσα|Η μαγείρισσα είναι πολύ καλή.|Die Köchin ist sehr gut.
Zahnärztin|η οδοντίατρος|Η οδοντίατρος είναι εδώ.|Die Zahnärztin ist hier.|Dasselbe Wort wie bei „Zahnarzt“. Nur *ο* wird zu *η*.
Apothekerin|η φαρμακοποιός|Ρωτάω τη φαρμακοποιό.|Ich frage die Apothekerin.|Dasselbe Wort wie bei „Apotheker“. Nur *ο* wird zu *η*.
Sängerin|η τραγουδίστρια|Η τραγουδίστρια είναι από την Αθήνα.|Die Sängerin ist aus Athen.
Eltern|οι γονείς|Οι γονείς μου είναι εδώ.|Meine Eltern sind hier.
Ehemann|ο σύζυγος|Ο σύζυγός μου είναι γιατρός.|Mein Ehemann ist Arzt.|Im Alltag oft: *ο άντρας μου*.
Ehefrau|η σύζυγος|Η σύζυγός μου είναι γιατρός.|Meine Ehefrau ist Ärztin.|Im Alltag oft: *η γυναίκα μου*.
schwanger|έγκυος|Είμαι έγκυος.|Ich bin schwanger.
Kopfschmerzen/Kopfweh|ο πονοκέφαλος|Έχω πονοκέφαλο.|Ich habe Kopfschmerzen.
Bauchschmerzen/Bauchweh|ο πονόκοιλος|Με πονάει η κοιλιά.|Mir tut der Bauch weh.
Zahnschmerzen/Zahnweh|ο πονόδοντος|Έχω πονόδοντο.|Ich habe Zahnschmerzen.
Rückenschmerzen|ο πόνος στην πλάτη|Με πονάει η πλάτη.|Mir tut der Rücken weh.
Halsschmerzen/Halsweh|ο πονόλαιμος|Έχω πονόλαιμο.|Ich habe Halsschmerzen.
Schmerzen|οι πόνοι|Έχω πόνους.|Ich habe Schmerzen.
Schnupfen|το συνάχι|Έχω συνάχι.|Ich habe Schnupfen.
Durchfall|η διάρροια|Έχω διάρροια.|Ich habe Durchfall.
Übelkeit/übel/mir ist übel/mir ist schlecht|η ναυτία|Έχω ναυτία.|Mir ist übel.
Krankenversicherung|η ασφάλιση υγείας|Έχω ασφάλιση υγείας.|Ich habe eine Krankenversicherung.
möchten/möchte/ich möchte|θα ήθελα|Θα ήθελα έναν καφέ.|Ich möchte einen Kaffee.|So fragst du besonders höflich.
reservieren/Reservierung|η κράτηση|Θέλω να κάνω μια κράτηση.|Ich möchte reservieren.|Das Wort heißt „Reservierung“. *Κάνω κράτηση*: Ich reserviere.
hässlich|άσχημος|Το χρώμα είναι άσχημο.|Die Farbe ist hässlich.
günstig|φτηνός|Το ξενοδοχείο είναι φτηνό.|Das Hotel ist günstig.
besetzt|κατειλημμένος|Η τουαλέτα είναι κατειλημμένη.|Die Toilette ist besetzt.
nah/nahe/in der Nähe|κοντά|Είναι κοντά;|Ist es nah?
falsch|λάθος|Αυτό είναι λάθος.|Das ist falsch.
schmutzig|βρόμικος|Το ποτήρι είναι βρόμικο.|Das Glas ist schmutzig.
glücklich|ευτυχισμένος|Είμαι πολύ ευτυχισμένη.|Ich bin sehr glücklich.|So sagt es eine Frau. Ein Mann sagt *ευτυχισμένος*.
traurig|λυπημένος|Ο Νίκος είναι λυπημένος.|Nikos ist traurig.
wichtig|σημαντικός|Είναι σημαντικό.|Es ist wichtig.
möglich|δυνατόν|Είναι δυνατόν;|Ist das möglich?
spät|αργά|Είναι αργά.|Es ist spät.|*Αργά* heißt auch „langsam“.
manchmal|μερικές φορές|Μερικές φορές πίνω τσάι.|Manchmal trinke ich Tee.
Dienstag|η Τρίτη|Έρχομαι την Τρίτη.|Ich komme am Dienstag.
September|ο Σεπτέμβριος|Ο Σεπτέμβριος είναι ωραίος.|Der September ist schön.
Wochenende|το Σαββατοκύριακο|Καλό Σαββατοκύριακο!|Schönes Wochenende!
oder|ή|Καφέ ή τσάι;|Kaffee oder Tee?
sie|αυτή|Αυτή είναι από την Ελλάδα.|Sie ist aus Griechenland.|Für mehrere Leute: *αυτοί*. Meist lässt man das Wort weg.
Sie|εσείς|Εσείς τι θέλετε;|Was möchten Sie?|Meist lässt man das Wort weg.
wir|εμείς|Εμείς είμαστε από τη Γερμανία.|Wir sind aus Deutschland.|Meist lässt man das Wort weg.
alles|όλα|Όλα καλά;|Alles gut?
Eier|τα αυγά|Θέλω έξι αυγά.|Ich möchte sechs Eier.
Huhn/Hähnchen|το κοτόπουλο|Ένα κοτόπουλο με πατάτες.|Ein Hähnchen mit Kartoffeln.
Schwein/Schweinefleisch|το χοιρινό|Δεν τρώω χοιρινό.|Ich esse kein Schweinefleisch.|So heißt das Fleisch. Das Tier heißt *το γουρούνι*.
Rind/Rindfleisch|το μοσχάρι|Θέλω μοσχάρι με ρύζι.|Ich möchte Rindfleisch mit Reis.
Kuchen|το κέικ|Το κέικ είναι πολύ γλυκό.|Der Kuchen ist sehr süß.
Serviette|η χαρτοπετσέτα|Μια χαρτοπετσέτα, παρακαλώ.|Eine Serviette, bitte.
vegetarisch|χορτοφαγικός|Έχετε χορτοφαγικό φαγητό;|Haben Sie vegetarisches Essen?
vegan|βίγκαν|Είμαι βίγκαν.|Ich bin vegan.
Schrank/Kleiderschrank|η ντουλάπα|Η ντουλάπα είναι μεγάλη.|Der Schrank ist groß.
Internet|το ίντερνετ|Έχετε ίντερνετ;|Haben Sie Internet?
WLAN/WiFi|το Wi-Fi|Έχετε Wi-Fi;|Haben Sie WLAN?||το γουάι φάι
Bahn|το τρένο|Πάω με το τρένο.|Ich fahre mit der Bahn.
Fähre|το φέρι|Τι ώρα φεύγει το φέρι;|Wann fährt die Fähre ab?
See|η λίμνη|Η λίμνη είναι μεγάλη.|Der See ist groß.|Das Meer, also „die See“, heißt *η θάλασσα*.
Geldautomat/Bankomat|το ATM|Πού έχει ATM;|Wo gibt es einen Geldautomaten?||το έι τι εμ
Post/Postamt|το ταχυδρομείο|Πού είναι το ταχυδρομείο;|Wo ist die Post?
Polizei|η αστυνομία|Πού είναι η αστυνομία;|Wo ist die Polizei?|In ganz Europa hilft die Nummer 112.
Pass/Reisepass|το διαβατήριο|Το διαβατήριο, παρακαλώ.|Den Pass, bitte.
Ausweis/Personalausweis|η ταυτότητα|Έχετε ταυτότητα;|Haben Sie einen Ausweis?
Kreditkarte|η πιστωτική κάρτα|Πληρώνω με πιστωτική κάρτα.|Ich zahle mit Kreditkarte.|Oft reicht *με κάρτα*, „mit Karte“.
Kleidung/Kleider|τα ρούχα|Τα ρούχα είναι ακριβά.|Die Kleidung ist teuer.
Schuhe|τα παπούτσια|Τα παπούτσια είναι μικρά.|Die Schuhe sind klein.
Socken|οι κάλτσες|Πού είναι οι κάλτσες;|Wo sind die Socken?
Sonnenbrille|τα γυαλιά ηλίου|Θέλω γυαλιά ηλίου.|Ich möchte eine Sonnenbrille.
Sonnencreme/Sonnenmilch|το αντηλιακό|Έχετε αντηλιακό;|Haben Sie Sonnencreme?
Telefonnummer/Handynummer|ο αριθμός τηλεφώνου|Ποιος είναι ο αριθμός τηλεφώνου σας;|Wie ist Ihre Telefonnummer?
Beruf|το επάγγελμα|Τι επάγγελμα κάνετε;|Was machen Sie beruflich?
Stift/Kugelschreiber|το στυλό|Έχετε ένα στυλό;|Haben Sie einen Stift?
Computer|ο υπολογιστής|Ο υπολογιστής είναι καινούργιος.|Der Computer ist neu.
Film|η ταινία|Η ταινία είναι ωραία.|Der Film ist schön.
Spiel|το παιχνίδι|Το παιχνίδι είναι εύκολο.|Das Spiel ist leicht.
Ball|η μπάλα|Πού είναι η μπάλα;|Wo ist der Ball?
Pferd|το άλογο|Το άλογο είναι άσπρο.|Das Pferd ist weiß.
Deutschland|η Γερμανία|Είμαι από τη Γερμανία.|Ich bin aus Deutschland.
Griechenland|η Ελλάδα|Η Ελλάδα είναι ωραία.|Griechenland ist schön.
Spanien|η Ισπανία|Είμαι από την Ισπανία.|Ich bin aus Spanien.
England|η Αγγλία|Είμαι από την Αγγλία.|Ich bin aus England.
Österreich|η Αυστρία|Είμαι από την Αυστρία.|Ich bin aus Österreich.
Schweiz|η Ελβετία|Είμαι από την Ελβετία.|Ich bin aus der Schweiz.
Spanisch|τα ισπανικά|Μιλάω ισπανικά.|Ich spreche Spanisch.
Griechisch|τα ελληνικά|Μιλάω λίγα ελληνικά.|Ich spreche ein bisschen Griechisch.
Deutsch|τα γερμανικά|Μιλάτε γερμανικά;|Sprechen Sie Deutsch?
Englisch|τα αγγλικά|Μιλάτε αγγλικά;|Sprechen Sie Englisch?
Großmutter/Oma|η γιαγιά|Η γιαγιά μαγειρεύει.|Die Oma kocht.
zahlen/bezahlen|πληρώνω|Θέλω να πληρώσω.|Ich möchte zahlen.|Verben stehen auf Griechisch in der Ich-Form.
mögen/gefallen/ich mag|μου αρέσει|Μου αρέσει ο καφές.|Ich mag Kaffee.|Wörtlich: „mir gefällt“.
heißen/ich heiße|με λένε|Με λένε Άννα.|Ich heiße Anna.|Wörtlich: „mich nennen sie“.
leicht/einfach|εύκολος|Είναι εύκολο.|Es ist leicht.|So sagst du, dass etwas nicht schwierig ist.
schwer/schwierig|δύσκολος|Είναι δύσκολο;|Ist es schwer?|So sagst du, dass etwas nicht leicht ist.
braun|καφέ|Η τσάντα είναι καφέ.|Die Tasche ist braun.|Kommt von *ο καφές*, der Kaffee.
grau|γκρι|Ο ουρανός είναι γκρι.|Der Himmel ist grau.
bar/Bargeld|τα μετρητά|Πληρώνω με μετρητά.|Ich zahle bar.
Brille|τα γυαλιά|Πού είναι τα γυαλιά μου;|Wo ist meine Brille?
morgen|αύριο|Τα λέμε αύριο!|Bis morgen!
Morgen/der Morgen|το πρωί|Πίνω καφέ το πρωί.|Am Morgen trinke ich Kaffee.
Obst|τα φρούτα|Αγοράζω φρούτα.|Ich kaufe Obst.
Gemüse|τα λαχανικά|Τα λαχανικά είναι φρέσκα.|Das Gemüse ist frisch.
eins|ένα|Ένα, δύο, τρία.|Eins, zwei, drei.
drei|τρία|Τρία εισιτήρια, παρακαλώ.|Drei Fahrkarten, bitte.
vier|τέσσερα|Τέσσερα μήλα, παρακαλώ.|Vier Äpfel, bitte.
Glas|το ποτήρι|Ένα ποτήρι νερό, παρακαλώ.|Ein Glas Wasser, bitte.
Eis|το παγωτό|Θέλω ένα παγωτό.|Ich möchte ein Eis.|Eis im Glas heißt *ο πάγος*.
Bank|η τράπεζα|Πού είναι η τράπεζα;|Wo ist die Bank?|Die Bank im Park heißt *το παγκάκι*.
wie|πώς|Πώς είστε;|Wie geht es Ihnen?
Mittwoch|η Τετάρτη|Έρχομαι την Τετάρτη.|Ich komme am Mittwoch.
Februar|ο Φεβρουάριος|Ο Φεβρουάριος είναι κρύος.|Der Februar ist kalt.
April|ο Απρίλιος|Ο Απρίλιος είναι ωραίος.|Der April ist schön.
Juni|ο Ιούνιος|Ο Ιούνιος είναι ζεστός.|Der Juni ist warm.
August|ο Αύγουστος|Ο Αύγουστος είναι πολύ ζεστός.|Der August ist sehr heiß.
November|ο Νοέμβριος|Τον Νοέμβριο βρέχει.|Im November regnet es.
Dezember|ο Δεκέμβριος|Ο Δεκέμβριος είναι κρύος.|Der Dezember ist kalt.
schlecht|κακός|Ο καιρός είναι κακός.|Das Wetter ist schlecht.
gehen/ich gehe|πάω|Πάω σπίτι.|Ich gehe nach Hause.|Verben stehen auf Griechisch in der Ich-Form.`;
M.es=`
Ärztin|la médica|La médica está aquí.|Die Ärztin ist hier.|Man sagt auch *la doctora*.
Lehrerin|la profesora|La profesora es simpática.|Die Lehrerin ist nett.
Nachbarin|la vecina|Mi vecina se llama Ana.|Meine Nachbarin heißt Ana.
Schülerin|la alumna|La alumna lee.|Die Schülerin liest.
Studentin|la estudiante|Soy estudiante.|Ich bin Studentin.|Dasselbe Wort wie bei „Student“. Nur *el* wird zu *la*.
Chefin|la jefa|Mi jefa es de Madrid.|Meine Chefin ist aus Madrid.
Kollegin|la compañera|Ana es mi compañera.|Ana ist meine Kollegin.
Fahrerin|la conductora|La conductora es amable.|Die Fahrerin ist freundlich.
Polizist|el policía|El policía ayuda.|Der Polizist hilft.
Polizistin|la policía|La policía ayuda.|Die Polizistin hilft.|*La policía* heißt auch „die Polizei“.
Köchin|la cocinera|La cocinera es muy buena.|Die Köchin ist sehr gut.
Zahnärztin|la dentista|Voy a la dentista.|Ich gehe zur Zahnärztin.|Dasselbe Wort wie bei „Zahnarzt“. Nur *el* wird zu *la*.
Apothekerin|la farmacéutica|Pregunto a la farmacéutica.|Ich frage die Apothekerin.
Touristin|la turista|Soy turista.|Ich bin Touristin.|Dasselbe Wort wie bei „Tourist“. Nur *el* wird zu *la*.
Freundin|la amiga|Es mi amiga.|Das ist meine Freundin.|Seid ihr ein Paar, sagt man in Spanien *la novia*.
Freund|el amigo|Es mi amigo.|Das ist mein Freund.|Seid ihr ein Paar, sagt man in Spanien *el novio*.
Eltern|los padres|Mis padres viven aquí.|Meine Eltern wohnen hier.
Opa/Großvater|el abuelo|Mi abuelo se llama Luis.|Mein Opa heißt Luis.
Oma/Großmutter|la abuela|Mi abuela se llama Rosa.|Meine Oma heißt Rosa.
schwanger|embarazada|Estoy embarazada.|Ich bin schwanger.
satt|lleno|Estoy lleno, gracias.|Ich bin satt, danke.|Eine Frau sagt *llena*.
verletzt|herido|Está herido.|Er ist verletzt.|Bei einer Frau: *herida*.
Notfall|la emergencia|¡Es una emergencia!|Es ist ein Notfall!|In ganz Europa hilft die Nummer 112.
Kopfschmerzen/Kopfweh|el dolor de cabeza|Tengo dolor de cabeza.|Ich habe Kopfschmerzen.
Bauchschmerzen/Bauchweh|el dolor de barriga|Tengo dolor de barriga.|Ich habe Bauchschmerzen.
Zahnschmerzen/Zahnweh|el dolor de muelas|Tengo dolor de muelas.|Ich habe Zahnschmerzen.
Rückenschmerzen|el dolor de espalda|Tengo dolor de espalda.|Ich habe Rückenschmerzen.
Halsschmerzen/Halsweh|el dolor de garganta|Tengo dolor de garganta.|Ich habe Halsschmerzen.
Schmerzen/Schmerz|el dolor|Tengo mucho dolor.|Ich habe starke Schmerzen.
Schnupfen/Erkältung|el resfriado|Tengo un resfriado.|Ich habe Schnupfen.
Durchfall|la diarrea|Tengo diarrea.|Ich habe Durchfall.
Übelkeit/übel/mir ist übel/mir ist schlecht|las náuseas|Tengo náuseas.|Mir ist übel.
Versicherung|el seguro|Tengo un seguro.|Ich habe eine Versicherung.
Krankenversicherung|el seguro médico|Tengo seguro médico.|Ich habe eine Krankenversicherung.
möchten/möchte/ich möchte|quisiera|Quisiera un café.|Ich möchte einen Kaffee.|So fragst du besonders höflich. Im Alltag reicht *quiero*.
schwimmen|nadar|Me gusta nadar.|Ich schwimme gern.
hässlich|feo|El color es feo.|Die Farbe ist hässlich.
warm|caliente|El agua está caliente.|Das Wasser ist warm.|*Caliente* heißt auch „heiß“. Lauwarm: *templado*. Beim Wetter: *hace calor*.
günstig/billig|barato|El hotel es barato.|Das Hotel ist günstig.
besetzt|ocupado|El baño está ocupado.|Die Toilette ist besetzt.
links/nach links|a la izquierda|El baño está a la izquierda.|Die Toilette ist links.
rechts/nach rechts|a la derecha|El hotel está a la derecha.|Das Hotel ist rechts.
falsch|falso|Es falso.|Das ist falsch.|Bei einem Fehler sagt man *está mal*.
spät|tarde|Es tarde.|Es ist spät.
manchmal|a veces|A veces bebo té.|Manchmal trinke ich Tee.
Wochenende|el fin de semana|¡Buen fin de semana!|Schönes Wochenende!
eins|uno|Uno, dos, tres.|Eins, zwei, drei.
Entschuldigung/entschuldigen Sie|perdón|Perdón, ¿dónde está el baño?|Entschuldigung, wo ist die Toilette?
oder|o|¿Café o té?|Kaffee oder Tee?
warum|¿por qué?|¿Por qué no?|Warum nicht?|*Porque*, in einem Wort, heißt „weil“.
Salz|la sal|La sal, por favor.|Das Salz, bitte.
Eier|los huevos|Quiero seis huevos.|Ich möchte sechs Eier.
Rind/Rindfleisch|la ternera|Quiero ternera con patatas.|Ich möchte Rindfleisch mit Kartoffeln.
Schwein/Schweinefleisch|el cerdo|No como cerdo.|Ich esse kein Schweinefleisch.
Vegetarier/Vegetarierin/vegetarisch|vegetariano|¿Tienen comida vegetariana?|Haben Sie vegetarisches Essen?|Eine Frau sagt: *Soy vegetariana*.
vegan|vegano|¿Tienen algo vegano?|Haben Sie etwas Veganes?
Badezimmer|el cuarto de baño|El cuarto de baño es pequeño.|Das Badezimmer ist klein.
Klimaanlage|el aire acondicionado|¿Hay aire acondicionado?|Gibt es eine Klimaanlage?
Strom|la electricidad|No hay electricidad.|Es gibt keinen Strom.|Zu Hause sagt man oft *la luz*.
Bahn|el tren|Voy en tren.|Ich fahre mit der Bahn.
Fähre|el ferry|¿A qué hora sale el ferry?|Wann fährt die Fähre ab?
Hafen|el puerto|El puerto está cerca.|Der Hafen ist in der Nähe.
Geschäft/Laden|la tienda|La tienda está abierta.|Das Geschäft ist offen.
Geldautomat/Bankomat|el cajero|¿Dónde hay un cajero?|Wo gibt es einen Geldautomaten?
Polizei|la policía|¿Dónde está la policía?|Wo ist die Polizei?|In ganz Europa hilft die Nummer 112.
Pass/Reisepass|el pasaporte|Mi pasaporte, por favor.|Meinen Pass, bitte.
Ausweis/Personalausweis|el carné de identidad|¿Tiene su carné de identidad?|Haben Sie Ihren Ausweis?|In Spanien sagt man auch *el DNI*.
Kreditkarte|la tarjeta de crédito|Pago con tarjeta de crédito.|Ich zahle mit Kreditkarte.|Oft reicht *con tarjeta*, „mit Karte“.
Schuhe|los zapatos|Los zapatos son pequeños.|Die Schuhe sind klein.
Socken|los calcetines|¿Dónde están los calcetines?|Wo sind die Socken?
Sonnenbrille|las gafas de sol|Quiero unas gafas de sol.|Ich möchte eine Sonnenbrille.
Sonnencreme/Sonnenmilch|la crema solar|¿Tiene crema solar?|Haben Sie Sonnencreme?
Telefonnummer/Handynummer|el número de teléfono|¿Cuál es su número de teléfono?|Wie ist Ihre Telefonnummer?
Beruf|la profesión|¿Cuál es su profesión?|Was sind Sie von Beruf?
Stift/Kugelschreiber|el bolígrafo|¿Tiene un bolígrafo?|Haben Sie einen Stift?
Ball|la pelota|¿Dónde está la pelota?|Wo ist der Ball?
Pferd|el caballo|El caballo es blanco.|Das Pferd ist weiß.
Deutschland|Alemania|Soy de Alemania.|Ich bin aus Deutschland.
Griechenland|Grecia|Soy de Grecia.|Ich bin aus Griechenland.
Spanien|España|Vivo en España.|Ich wohne in Spanien.
England|Inglaterra|Soy de Inglaterra.|Ich bin aus England.
Österreich|Austria|Soy de Austria.|Ich bin aus Österreich.
Schweiz|Suiza|Soy de Suiza.|Ich bin aus der Schweiz.
Griechisch|el griego|Hablo griego.|Ich spreche Griechisch.
Spanisch|el español|Hablo un poco de español.|Ich spreche ein bisschen Spanisch.
Deutsch|el alemán|¿Habla alemán?|Sprechen Sie Deutsch?
Englisch|el inglés|¿Habla inglés?|Sprechen Sie Englisch?
Sängerin|la cantante|La cantante es de Cuba.|Die Sängerin ist aus Kuba.|Dasselbe Wort wie bei „Sänger“. Nur *el* wird zu *la*.
Kellner|el camarero|El camarero trae el café.|Der Kellner bringt den Kaffee.
Frau|la mujer|La mujer lee.|Die Frau liest.|Als Anrede: *señora*.
Tochter|la hija|Mi hija tiene diez años.|Meine Tochter ist zehn.
Etage/Stockwerk/Stock|la planta|Está en la segunda planta.|Es ist in der zweiten Etage.
geradeaus|todo recto|Siga todo recto.|Gehen Sie geradeaus.
bitte|por favor|Un café, por favor.|Einen Kaffee, bitte.|Wenn du etwas gibst, sagst du *aquí tiene*.
bitte schön/gern geschehen|de nada|¡Gracias! ¡De nada!|Danke! Gern geschehen!
danke|gracias|Muchas gracias.|Vielen Dank.
Urlaub/Ferien|las vacaciones|Estoy de vacaciones.|Ich bin im Urlaub.
rosa|rosa|La flor es rosa.|Die Blume ist rosa.
laut|alto|La música está muy alta.|Die Musik ist sehr laut.
Brille|las gafas|¿Dónde están mis gafas?|Wo ist meine Brille?
Spiel|el juego|El juego es fácil.|Das Spiel ist leicht.|Beim Fußball: *el partido*.
bar/Bargeld|el efectivo|Pago en efectivo.|Ich zahle bar.
Glas|el vaso|Un vaso de agua, por favor.|Ein Glas Wasser, bitte.|Für Wein: *la copa*.
Eis|el helado|Quiero un helado.|Ich möchte ein Eis.|Eis im Glas heißt *el hielo*.
Auto|el coche|El coche es rojo.|Das Auto ist rot.
Bus|el autobús|El autobús llega a las ocho.|Der Bus kommt um acht.
Handy|el móvil|¿Dónde está mi móvil?|Wo ist mein Handy?
Computer|el ordenador|El ordenador es nuevo.|Der Computer ist neu.
Saft|el zumo|Un zumo de naranja, por favor.|Einen Orangensaft, bitte.
Wohnung|el piso|El piso es grande.|Die Wohnung ist groß.
zahlen/bezahlen|pagar|Quiero pagar.|Ich möchte zahlen.
heißen/ich heiße|me llamo|Me llamo Ana.|Ich heiße Ana.
mögen/ich mag|me gusta|Me gusta el café.|Ich mag Kaffee.|Wörtlich: „mir gefällt“.
morgen|mañana|¡Hasta mañana!|Bis morgen!|*La mañana* heißt „der Morgen“.
Januar|enero|En enero hace frío.|Im Januar ist es kalt.
Februar|febrero|En febrero hace frío.|Im Februar ist es kalt.
März|marzo|En marzo llueve.|Im März regnet es.
April|abril|En abril llueve.|Im April regnet es.
Mai|mayo|En mayo hace sol.|Im Mai scheint die Sonne.
Juni|junio|En junio hace calor.|Im Juni ist es warm.
Juli|julio|En julio hace calor.|Im Juli ist es warm.
August|agosto|En agosto hace mucho calor.|Im August ist es sehr heiß.
September|septiembre|En septiembre hace sol.|Im September scheint die Sonne.
Oktober|octubre|En octubre llueve.|Im Oktober regnet es.
November|noviembre|En noviembre llueve.|Im November regnet es.
Dezember|diciembre|En diciembre hace frío.|Im Dezember ist es kalt.`;
M.en=`
Ärztin/Arzt|doctor|She is a doctor.|Sie ist Ärztin.|Gilt für Mann und Frau.
Lehrerin/Lehrer|teacher|She is a teacher.|Sie ist Lehrerin.|Gilt für Mann und Frau.
Verkäuferin/Verkäufer|shop assistant|The shop assistant is friendly.|Die Verkäuferin ist nett.|Gilt für Mann und Frau.
Schülerin/Schüler|pupil|The pupils are reading.|Die Schüler lesen.|Gilt für Jungen und Mädchen.
Studentin/Student|student|I am a student.|Ich bin Studentin.|Gilt für Mann und Frau.
Chefin/Chef|boss|My boss is nice.|Meine Chefin ist nett.|Gilt für Mann und Frau.
Kollegin/Kollege|colleague|Anna is a colleague.|Anna ist eine Kollegin.|Gilt für Mann und Frau.
Fahrerin/Fahrer|driver|The driver is friendly.|Die Fahrerin ist freundlich.|Gilt für Mann und Frau.
Polizistin/Polizist|police officer|Ask a police officer.|Frag eine Polizistin.|Gilt für Mann und Frau.
Köchin/Koch|cook|She is a good cook.|Sie ist eine gute Köchin.|Gilt für Mann und Frau.
Zahnärztin/Zahnarzt|dentist|I need a dentist.|Ich brauche einen Zahnarzt.|Gilt für Mann und Frau.
Apothekerin/Apotheker|pharmacist|Ask the pharmacist.|Frag die Apothekerin.|Gilt für Mann und Frau.
Touristin/Tourist|tourist|I am a tourist.|Ich bin Touristin.|Gilt für Mann und Frau.
Sängerin/Sänger|singer|The singer is great.|Die Sängerin ist toll.|Gilt für Mann und Frau.
Freundin/Freund|friend|She is my friend.|Sie ist meine Freundin.|Seid ihr ein Paar: *girlfriend* für sie, *boyfriend* für ihn.
Nachbarin/Nachbar|neighbour|My neighbour is nice.|Meine Nachbarin ist nett.|Gilt für Mann und Frau.
Cousine/Cousin|cousin|She is my cousin.|Sie ist meine Cousine.|Gilt für Mann und Frau.
schwanger|pregnant|I am pregnant.|Ich bin schwanger.
satt|full|I'm full, thank you.|Ich bin satt, danke.
verletzt|injured|He is injured.|Er ist verletzt.
Kopf|head|My head hurts.|Mir tut der Kopf weh.
Bauch|stomach|My stomach hurts.|Mir tut der Bauch weh.
Rücken|back|My back hurts.|Mir tut der Rücken weh.
Kopfschmerzen/Kopfweh|a headache|I have a headache.|Ich habe Kopfschmerzen.
Bauchschmerzen/Bauchweh|a stomach ache|I have a stomach ache.|Ich habe Bauchschmerzen.
Zahnschmerzen/Zahnweh|a toothache|I have a toothache.|Ich habe Zahnschmerzen.
Rückenschmerzen|a backache|I have a backache.|Ich habe Rückenschmerzen.
Halsschmerzen/Halsweh|a sore throat|I have a sore throat.|Ich habe Halsschmerzen.
Schmerzen/Schmerz|pain|I have a pain here.|Hier habe ich Schmerzen.
Schnupfen/Erkältung|a cold|I have a cold.|Ich habe Schnupfen.
Durchfall|diarrhoea|I have diarrhoea.|Ich habe Durchfall.
Übelkeit/übel/mir ist übel/mir ist schlecht|nausea|I feel sick.|Mir ist übel.|Im Alltag sagt man *I feel sick*.
Salbe|ointment|Use this ointment.|Nehmen Sie diese Salbe.
Krankenversicherung|health insurance|I have health insurance.|Ich habe eine Krankenversicherung.
Hilfe|help|I need help.|Ich brauche Hilfe.
tanzen|dance|I like to dance.|Ich tanze gern.
reisen|travel|I like to travel.|Ich reise gern.
heißen/ich heiße|my name is|My name is Anna.|Ich heiße Anna.
möchten/möchte/ich möchte|I would like|I would like a coffee.|Ich möchte einen Kaffee.|Kurz: *I'd like*.
heiß|hot|The tea is hot.|Der Tee ist heiß.
hässlich|ugly|The colour is ugly.|Die Farbe ist hässlich.
günstig/billig|cheap|The hotel is cheap.|Das Hotel ist günstig.
schwierig|difficult|Is it difficult?|Ist es schwierig?
geschlossen/zu|closed|The shop is closed.|Das Geschäft ist geschlossen.
besetzt|occupied|The toilet is occupied.|Die Toilette ist besetzt.|Bei einem Platz: *This seat is taken*.
nah/nahe/in der Nähe|near|Is it near here?|Ist es hier in der Nähe?
schmutzig|dirty|The glass is dirty.|Das Glas ist schmutzig.
Januar|January|My birthday is in January.|Mein Geburtstag ist im Januar.
oder|or|Coffee or tea?|Kaffee oder Tee?
Eier|eggs|I'd like six eggs.|Ich möchte sechs Eier.
Schwein/Schweinefleisch|pork|I don't eat pork.|Ich esse kein Schweinefleisch.|So heißt das Fleisch. Das Tier heißt *pig*.
Rind/Rindfleisch|beef|I'd like the beef.|Ich möchte das Rindfleisch.|So heißt das Fleisch. Das Tier heißt *cow*.
Vegetarier/Vegetarierin/vegetarisch|vegetarian|I am vegetarian.|Ich bin Vegetarierin.
vegan|vegan|Is this vegan?|Ist das vegan?
Schrank/Kleiderschrank|wardrobe|The wardrobe is big.|Der Schrank ist groß.
Etage/Stockwerk/Stock|floor|My room is on the second floor.|Mein Zimmer ist im zweiten Stock.
Internet|the internet|Is there internet?|Gibt es Internet?
WLAN/WiFi|Wi-Fi|Do you have Wi-Fi?|Haben Sie WLAN?
Bahn/Zug|train|I go by train.|Ich fahre mit der Bahn.
Fahrrad/Rad|bike|My bike is new.|Mein Fahrrad ist neu.|Das lange Wort ist *bicycle*.
Fähre|ferry|When does the ferry leave?|Wann fährt die Fähre ab?
Haltestelle/Bushaltestelle|bus stop|Where is the bus stop?|Wo ist die Haltestelle?
Dorf|village|The village is small.|Das Dorf ist klein.
Land|country|Greece is a beautiful country.|Griechenland ist ein schönes Land.
Geschäft/Laden|shop|The shop is open.|Das Geschäft ist offen.
Geldautomat/Bankomat|cash machine|Is there a cash machine near here?|Gibt es hier einen Geldautomaten?
Polizei|the police|Please call the police.|Bitte rufen Sie die Polizei.|In Großbritannien hilft die Nummer 999, die 112 geht auch.
Eingang|entrance|Where is the entrance?|Wo ist der Eingang?
Ausgang|exit|Where is the exit?|Wo ist der Ausgang?
Tankstelle|petrol station|Is there a petrol station?|Gibt es eine Tankstelle?
Kreditkarte|credit card|Can I pay by credit card?|Kann ich mit Kreditkarte zahlen?|Oft reicht *by card*, „mit Karte“.
Schuhe|shoes|The shoes are small.|Die Schuhe sind klein.
Socken|socks|Where are the socks?|Wo sind die Socken?
Sonnencreme/Sonnenmilch|sun cream|Do you have sun cream?|Haben Sie Sonnencreme?
Telefonnummer/Handynummer|phone number|What's your phone number?|Wie ist Ihre Telefonnummer?
Beruf|job|What's your job?|Was sind Sie von Beruf?
Arbeit|work|I go to work.|Ich gehe zur Arbeit.
Heft|notebook|My notebook is blue.|Mein Heft ist blau.
Spiel|game|The game is easy.|Das Spiel ist leicht.
Pferd|horse|The horse is white.|Das Pferd ist weiß.
Deutschland|Germany|I am from Germany.|Ich bin aus Deutschland.
Griechenland|Greece|I am from Greece.|Ich bin aus Griechenland.
Spanien|Spain|I am from Spain.|Ich bin aus Spanien.
England|England|I live in England.|Ich wohne in England.
Österreich|Austria|I am from Austria.|Ich bin aus Österreich.
Schweiz|Switzerland|I am from Switzerland.|Ich bin aus der Schweiz.
Deutsch|German|Do you speak German?|Sprechen Sie Deutsch?
Englisch|English|I speak a little English.|Ich spreche ein bisschen Englisch.
Frau|woman|The woman is reading.|Die Frau liest.|Vor dem Namen: *Mrs* oder *Ms*.
Eltern|parents|My parents live here.|Meine Eltern wohnen hier.
links|left|Turn left.|Biegen Sie links ab.|Auf der linken Seite: *on the left*.
Ampel|traffic lights|Turn right at the traffic lights.|Biegen Sie an der Ampel rechts ab.
Regen|rain|I like the rain.|Ich mag den Regen.
Treppe|stairs|Take the stairs.|Nehmen Sie die Treppe.
Eis|ice cream|I'd like an ice cream.|Ich möchte ein Eis.|Eis im Glas heißt *ice*.
schwimmen|swim|I can swim.|Ich kann schwimmen.
zahlen/bezahlen|pay|Can I pay, please?|Kann ich bitte zahlen?
Toilette|toilet|Where is the toilet?|Wo ist die Toilette?
Pass/Reisepass|passport|Here is my passport.|Hier ist mein Pass.
morgen|tomorrow|See you tomorrow!|Bis morgen!|Der Morgen heißt *morning*.
bar/Bargeld|cash|Can I pay in cash?|Kann ich bar zahlen?
Kellner|waiter|The waiter is friendly.|Der Kellner ist freundlich.
Zug|train|The train is late.|Der Zug hat Verspätung.
Urlaub/Ferien|holiday|I am on holiday.|Ich bin im Urlaub.
Wohnung|flat|My flat is small.|Meine Wohnung ist klein.`;
/* Gemeinsame Tabelle ohne Beispiel: Deutsch | Griechisch | Spanisch | Englisch. Zählt nur, wo Lexikon und Liste oben das deutsche Wort nicht kennen. */
const TABELLE=`
Einkauf|τα ψώνια|la compra|shopping
einkaufen|ψωνίζω|hacer la compra|go shopping
aufstehen|σηκώνομαι|levantarse|get up
frühstücken|τρώω πρωινό|desayunar|have breakfast
duschen|κάνω ντους|ducharse|have a shower
waschen|πλένω|lavar|wash
putzen|καθαρίζω|limpiar|clean
aufräumen|τακτοποιώ|ordenar|tidy up
umsteigen|αλλάζω τρένο|hacer transbordo|change trains
aussteigen|κατεβαίνω|bajarse|get off
anziehen|φοράω|ponerse|put on
ausziehen|βγάζω|quitarse|take off
weinen|κλαίω|llorar|cry
vermieten|νοικιάζω|alquilar|rent out
telefonieren|μιλάω στο τηλέφωνο|hablar por teléfono|talk on the phone
aufhören|σταματάω|parar|stop
dauern|διαρκώ|durar|last
buchstabieren|συλλαβίζω|deletrear|spell
rauchen|καπνίζω|fumar|smoke
heiraten|παντρεύομαι|casarse|get married
sterben|πεθαίνω|morir|die
besuchen|επισκέπτομαι|visitar|visit
feiern|γιορτάζω|celebrar|celebrate
stehen|στέκομαι|estar de pie|stand
sitzen|κάθομαι|estar sentado|sit
liegen|είμαι ξαπλωμένος|estar tumbado|lie
ziehen|τραβάω|tirar|pull
träumen|ονειρεύομαι|soñar|dream
geboren|γεννημένος|nacido|born
Krankheit|η αρρώστια|la enfermedad|illness
Impfung|το εμβόλιο|la vacuna|vaccination
Gift|το δηλητήριο|el veneno|poison
Diabetes|ο διαβήτης|la diabetes|diabetes
Asthma|το άσθμα|el asma|asthma
Kinderarzt|ο παιδίατρος|el pediatra|paediatrician
Kinderärztin|η παιδίατρος|la pediatra|paediatrician
Frauenarzt|ο γυναικολόγος|el ginecólogo|gynaecologist
Frauenärztin|η γυναικολόγος|la ginecóloga|gynaecologist
Hausarzt|ο οικογενειακός γιατρός|el médico de cabecera|family doctor
Sprechstunde|οι ώρες ιατρείου|la consulta|surgery hours
Behandlung|η θεραπεία|el tratamiento|treatment
Haare|τα μαλλιά|el pelo|hair
Lippe/Lippen|το χείλος|el labio|lip
Brust|το στήθος|el pecho|chest
Zehe|το δάχτυλο του ποδιού|el dedo del pie|toe
Ellbogen|ο αγκώνας|el codo|elbow
T-Shirt|το μπλουζάκι|la camiseta|T-shirt
Bluse|η μπλούζα|la blusa|blouse
Unterwäsche|τα εσώρουχα|la ropa interior|underwear
Badeanzug|το μαγιό|el bañador|swimsuit
Badehose|το μαγιό|el bañador|swimming trunks
Sandalen|τα σανδάλια|las sandalias|sandals
Stiefel|οι μπότες|las botas|boots
Handschuhe|τα γάντια|los guantes|gloves
Ring|το δαχτυλίδι|el anillo|ring
Kette/Halskette|το κολιέ|el collar|necklace
Ohrring/Ohrringe|το σκουλαρίκι|el pendiente|earring
Parfüm|το άρωμα|el perfume|perfume
Zahnbürste|η οδοντόβουρτσα|el cepillo de dientes|toothbrush
Zahnpasta|η οδοντόκρεμα|la pasta de dientes|toothpaste
Toilettenpapier/Klopapier|το χαρτί υγείας|el papel higiénico|toilet paper
Taschentuch|το χαρτομάντιλο|el pañuelo|tissue
Windel/Windeln|η πάνα|el pañal|nappy
Batterie|η μπαταρία|la pila|battery
Ladegerät|ο φορτιστής|el cargador|charger
Feuerzeug|ο αναπτήρας|el mechero|lighter
Zigarette/Zigaretten|το τσιγάρο|el cigarrillo|cigarette
Streichholz/Streichhölzer|το σπίρτο|la cerilla|match
Kerze|το κερί|la vela|candle
Müll|τα σκουπίδια|la basura|rubbish
Eimer|ο κουβάς|el cubo|bucket
Besen|η σκούπα|la escoba|broom
Waschmaschine|το πλυντήριο|la lavadora|washing machine
Herd|η κουζίνα|la cocina|cooker
Backofen/Ofen|ο φούρνος|el horno|oven
Pfanne|το τηγάνι|la sartén|frying pan
Kissen|το μαξιλάρι|la almohada|pillow
Teppich|το χαλί|la alfombra|carpet
Sofa|ο καναπές|el sofá|sofa
Sessel|η πολυθρόνα|el sillón|armchair
Regal|το ράφι|la estantería|shelf
Boden/Fußboden|το πάτωμα|el suelo|floor
Keller|το υπόγειο|el sótano|basement
Wurst|το λουκάνικο|la salchicha|sausage
Speck|το μπέικον|el beicon|bacon
Tintenfisch|το καλαμάρι|el calamar|squid
Muschel/Muscheln|το μύδι|el mejillón|mussel
Olivenöl|το ελαιόλαδο|el aceite de oliva|olive oil
Nuss/Nüsse|ο ξηρός καρπός|el fruto seco|nut
Mandel/Mandeln|το αμύγδαλο|la almendra|almond
Traube/Trauben/Weintrauben|το σταφύλι|la uva|grape
Karotte|το καρότο|la zanahoria|carrot
Spinat|το σπανάκι|las espinacas|spinach
Erbse/Erbsen|ο αρακάς|el guisante|pea
Kohl|το λάχανο|la col|cabbage
Torte|η τούρτα|la tarta|cake
Sahne|η κρέμα γάλακτος|la nata|cream
Limonade|η λεμονάδα|la limonada|lemonade
Cola|η κόκα κόλα|la Coca-Cola|coke
Mineralwasser|το μεταλλικό νερό|el agua mineral|mineral water
Leitungswasser|το νερό της βρύσης|el agua del grifo|tap water
Rotwein|το κόκκινο κρασί|el vino tinto|red wine
Weißwein|το λευκό κρασί|el vino blanco|white wine
Orangensaft|ο χυμός πορτοκάλι|el zumo de naranja|orange juice
Schnaps|το τσίπουρο|el aguardiente|schnapps
Eiswürfel|το παγάκι|el cubito de hielo|ice cube
Hauptgericht|το κυρίως πιάτο|el plato principal|main course
sauer|ξινός|ácido|sour
gekocht|βραστός|cocido|boiled
Gepäck|οι αποσκευές|el equipaje|luggage
Doppelzimmer|το δίκλινο|la habitación doble|double room
Einzelzimmer|το μονόκλινο|la habitación individual|single room
Abreise|η αναχώρηση|la salida|departure
Abflug|η αναχώρηση|la salida|departure
Rückfahrkarte|το εισιτήριο με επιστροφή|el billete de ida y vuelta|return ticket
Zoll|το τελωνείο|la aduana|customs
Botschaft|η πρεσβεία|la embajada|embassy
Konsulat|το προξενείο|el consulado|consulate
Touristeninformation|οι τουριστικές πληροφορίες|la oficina de turismo|tourist information
Ausflug|η εκδρομή|la excursión|day trip
Führung|η ξενάγηση|la visita guiada|guided tour
Eintritt|η είσοδος|la entrada|admission
Eintrittskarte|το εισιτήριο|la entrada|ticket
Schwimmbad|το κολυμβητήριο|la piscina|swimming pool
Pool|η πισίνα|la piscina|pool
Sand|η άμμος|la arena|sand
Welle|το κύμα|la ola|wave
Zelt|η σκηνή|la tienda de campaña|tent
Campingplatz|το κάμπινγκ|el camping|campsite
Feld|το χωράφι|el campo|field
Tier/Tiere|το ζώο|el animal|animal
Kuh|η αγελάδα|la vaca|cow
Schaf|το πρόβατο|la oveja|sheep
Ziege|η κατσίκα|la cabra|goat
Maus|το ποντίκι|el ratón|mouse
Mücke/Mücken|το κουνούπι|el mosquito|mosquito
Biene|η μέλισσα|la abeja|bee
Spinne|η αράχνη|la araña|spider
Führerschein|το δίπλωμα οδήγησης|el carné de conducir|driving licence
Panne|η βλάβη|la avería|breakdown
Werkstatt|το συνεργείο|el taller|garage
Reifen|το λάστιχο|el neumático|tyre
Motorrad|η μοτοσικλέτα|la moto|motorbike
Helm|το κράνος|el casco|helmet
Kreuzung|η διασταύρωση|el cruce|crossroads
Bürgersteig|το πεζοδρόμιο|la acera|pavement
Übung|η άσκηση|el ejercicio|exercise
Hausaufgabe/Hausaufgaben|η εργασία για το σπίτι|los deberes|homework
Prüfung|η εξέταση|el examen|exam
Kurs|το μάθημα|el curso|course
Lehrbuch|το βιβλίο μαθήματος|el libro de texto|textbook
Wörterbuch|το λεξικό|el diccionario|dictionary
Tafel|ο πίνακας|la pizarra|board
Kindergarten|το νηπιαγωγείο|la guardería|nursery
Konzert|η συναυλία|el concierto|concert
Klavier|το πιάνο|el piano|piano
Geige|το βιολί|el violín|violin
Tanz|ο χορός|el baile|dance
Sport|ο αθλητισμός|el deporte|sport
Fußball|το ποδόσφαιρο|el fútbol|football
Tennis|το τένις|el tenis|tennis
Mannschaft|η ομάδα|el equipo|team
Hobby|το χόμπι|el pasatiempo|hobby
Freizeit|ο ελεύθερος χρόνος|el tiempo libre|free time
Spaziergang|η βόλτα|el paseo|walk
Party|το πάρτι|la fiesta|party
Weihnachten|τα Χριστούγεννα|la Navidad|Christmas
Ostern|το Πάσχα|la Semana Santa|Easter
Neujahr|η Πρωτοχρονιά|el Año Nuevo|New Year
Geschwister|τα αδέρφια|los hermanos|brothers and sisters
Schwiegermutter|η πεθερά|la suegra|mother-in-law
geschieden|χωρισμένος|divorciado|divorced
Firma|η εταιρεία|la empresa|company
Gehalt|ο μισθός|el sueldo|salary
Rente|η σύνταξη|la pensión|pension
Bauer|ο αγρότης|el agricultor|farmer
Anwalt|ο δικηγόρος|el abogado|lawyer
Anwältin|η δικηγόρος|la abogada|lawyer
Musiker|ο μουσικός|el músico|musician
Musikerin|η μουσικός|la música|musician
Musiklehrer|ο καθηγητής μουσικής|el profesor de música|music teacher
Musiklehrerin|η καθηγήτρια μουσικής|la profesora de música|music teacher
Norden|ο βορράς|el norte|north
Süden|ο νότος|el sur|south
Osten|η ανατολή|el este|east
vorne/vorn|μπροστά|delante|at the front
innen/drinnen|μέσα|dentro|inside
außen/draußen|έξω|fuera|outside
neben|δίπλα σε|al lado de|next to
unter|κάτω από|debajo de|under
über|πάνω από|encima de|above
seit|από|desde|since
während|κατά τη διάρκεια|durante|during
wegen|λόγω|por|because of
wieder|πάλι|otra vez|again
genug|αρκετά|bastante|enough
etwa|περίπου|más o menos|about
besonders|ιδιαίτερα|especialmente|especially
leider|δυστυχώς|por desgracia|unfortunately
natürlich|φυσικά|claro|of course
gern/gerne|ευχαρίστως|con gusto|with pleasure
lieber|καλύτερα|mejor|rather
halb|μισός|medio|half
Hälfte|το μισό|la mitad|half
überall|παντού|en todas partes|everywhere
nirgends/nirgendwo|πουθενά|en ninguna parte|nowhere
woher|από πού|de dónde|where from
wohin|πού|adónde|where to
welcher/welche/welches|ποιος|cuál|which
wieviel/wie viel|πόσο|cuánto|how much
wie viele|πόσα|cuántos|how many
dick|χοντρός|gordo|fat
kurz|κοντός|corto|short
rund|στρογγυλός|redondo|round
schwach|αδύναμος|débil|weak
reich|πλούσιος|rico|rich
arm|φτωχός|pobre|poor
faul|τεμπέλης|perezoso|lazy
fleißig|εργατικός|trabajador|hard-working
freundlich|φιλικός|amable|friendly
höflich|ευγενικός|educado|polite
lustig|αστείος|divertido|funny
langweilig|βαρετός|aburrido|boring
interessant|ενδιαφέρων|interesante|interesting
nervös|νευρικός|nervioso|nervous
böse|κακός|malo|bad
wütend|θυμωμένος|enfadado|angry
verliebt|ερωτευμένος|enamorado|in love
einsam|μόνος|solo|lonely
stolz|περήφανος|orgulloso|proud
neugierig|περίεργος|curioso|curious
klug|έξυπνος|inteligente|clever
dumm|χαζός|tonto|stupid
dunkel|σκοτεινός|oscuro|dark
hell|φωτεινός|claro|bright
gefährlich|επικίνδυνος|peligroso|dangerous
blond|ξανθός|rubio|blond
Freude|η χαρά|la alegría|joy
Traum|το όνειρο|el sueño|dream
Wahrheit|η αλήθεια|la verdad|truth
Tod|ο θάνατος|la muerte|death
Frieden|η ειρήνη|la paz|peace
Krieg|ο πόλεμος|la guerra|war
Freiheit|η ελευθερία|la libertad|freedom
Gott|ο θεός|Dios|God
Seele|η ψυχή|el alma|soul
Grund|ο λόγος|la razón|reason
zum Beispiel|για παράδειγμα|por ejemplo|for example
Beispiel|το παράδειγμα|el ejemplo|example
Stille/Ruhe|η ησυχία|el silencio|silence
Frankreich|η Γαλλία|Francia|France
Italien|η Ιταλία|Italia|Italy
Türkei|η Τουρκία|Turquía|Turkey
Russland|η Ρωσία|Rusia|Russia
Europa|η Ευρώπη|Europa|Europe
Amerika|η Αμερική|América|America
Zypern|η Κύπρος|Chipre|Cyprus
Athen|η Αθήνα|Atenas|Athens
Madrid|η Μαδρίτη|Madrid|Madrid
London|το Λονδίνο|Londres|London
München|το Μόναχο|Múnich|Munich
Berlin|το Βερολίνο|Berlín|Berlin
Wien|η Βιέννη|Viena|Vienna
Willkommen/herzlich willkommen|καλώς ήρθατε|bienvenidos|welcome
Prost|στην υγειά μας|salud|cheers
Glückwunsch/herzlichen Glückwunsch|συγχαρητήρια|enhorabuena|congratulations
alles Gute zum Geburtstag|χρόνια πολλά|feliz cumpleaños|happy birthday
Achtung/Vorsicht|προσοχή|cuidado|careful
Stopp|σταμάτα|para|stop
verboten|απαγορεύεται|prohibido|forbidden
lila|μωβ|morado|purple
türkis|τιρκουάζ|turquesa|turquoise
Cent|το λεπτό|el céntimo|cent
Prozent|τοις εκατό|por ciento|per cent
null|μηδέν|cero|zero
fünfzehn|δεκαπέντε|quince|fifteen
erste/erster/erstes|πρώτος|primero|first
zweite/zweiter/zweites|δεύτερος|segundo|second
dritte/dritter/drittes|τρίτος|tercero|third
letzte/letzter/letztes|τελευταίος|último|last
nächste/nächster/nächstes|επόμενος|próximo|next
einmal|μία φορά|una vez|once
zweimal|δύο φορές|dos veces|twice
guten Morgen|καλημέρα|buenos días|good morning
guten Tag|γεια σας|buenos días|hello
guten Abend|καλησπέρα|buenas tardes|good evening
gute Nacht|καληνύχτα|buenas noches|good night
auf Wiedersehen|αντίο|adiós|goodbye
bis später|τα λέμε|hasta luego|see you later
gute Besserung|περαστικά|que te mejores|get well soon
guten Appetit|καλή όρεξη|que aproveche|enjoy your meal
gute Reise|καλό ταξίδι|buen viaje|have a good trip
wie geht es dir/wie gehts|τι κάνεις|cómo estás|how are you`;
const lies=t=>t.trim().split('\n').map(z=>{const[de,z1,b,bt,hin,sprich]=z.split('|');return{de:de.split('/'),z:z1,b,bt,hin:hin||'',sprich:sprich||''}});
const tab=n=>TABELLE.trim().split('\n').map(z=>z.split('|')).map(z=>({de:z[0].split('/'),z:z[n],b:'',bt:'',hin:'',sprich:'',luecke:true}));
w.KursWoerterbuchMehr={el:[...lies(M.el),...tab(1)],es:[...lies(M.es),...tab(2)],en:[...lies(M.en),...tab(3)]};
})(typeof window==='undefined'?globalThis:window);
