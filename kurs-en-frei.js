/* SPIKIU · ENGLISCHKURS · FREI ÜBEN (01.01.2027): Inhalt für kurs-frei.js. Nur Wörter, die im Kurs auf einer Karte stehen (Regel 0).
   korb = [Lektion, Wort] · schlag = [Lektion, Wort, Silben, lauteste], fehlt noch: In Lektion 1 ist immer die erste Silbe laut. Ab etwa fünf längeren Wörtern (tomato, hotel …) hier eintragen, dann erscheint das Spiel von selbst.
   wendungen = [Bild, Satz, wörtlich, [[Antwort, richtig]], Ton in /audio/kurs-en/frei/] · regional = [Bild, Deutsch, {Land:Wort}, Satz] */
window.KursFreiInhalt=({B1})=>({
held:'maria',gram:{bild:'/bilder/gram-en/03-02.webp',seite:'/grammatikbuch.html?sp=en'},
korb:[['cafe','a coffee'],['cafe','a tea'],['cafe','milk'],['cafe','water'],['cafe','sugar'],['cafe','an apple juice']],
wendungen:N=>[
 ['<svg viewBox="-70 -100 140 122" aria-hidden="true"><ellipse cy="4" rx="62" ry="12" fill="#e7ecf4"/><path d="M-44 -48L44 -62V-6L-44 2z" fill="#f3c98b"/><path d="M-44 -28L44 -40v10L-44 -18z" fill="#d8402f"/><path d="M-44 -48L10 -84L44 -62z" fill="#fff" stroke="#e6dcc6" stroke-width="3" stroke-linejoin="round"/><circle cx="8" cy="-80" r="10" fill="#d8402f"/></svg>','It’s a piece of cake','Wörtlich: Das ist ein Stück Kuchen.',[['Das ist kinderleicht.',1],['Ich habe Hunger.',0]],'w1'],
 [N.ohr,'I’m all ears','Wörtlich: Ich bin ganz Ohren.',[['Ich habe Ohrenschmerzen.',0],['Ich höre dir genau zu.',1]],'w2'],
 [B1.howmuch||B1.kostet,'It costs an arm and a leg','Wörtlich: Es kostet einen Arm und ein Bein.',[['Das ist sehr teuer.',1],['Ich muss zum Arzt.',0]],'w3']],
regional:()=>[
 [B1.ascensor,'Aufzug',{England:'lift',USA:'elevator'},'In den USA ist ein „lift“ oft eine Mitfahrt im Auto.'],
 ['<svg viewBox="-70 -100 140 122" aria-hidden="true"><path d="M-32 -50v-34h10v34M-16 -50v-46h10v46M0 -50v-38h10v38M16 -50v-44h10v44" fill="#ffd24a" stroke="#dba91c" stroke-width="3"/><path d="M-44 -56q44 22 88 0l-12 70h-64z" fill="#d8402f"/><path d="M-18 -46l4 60M18 -46l-4 60" stroke="#fff" stroke-width="7"/></svg>','Pommes',{England:'chips',USA:'fries'},'Wer in den USA „chips“ bestellt, bekommt Kartoffelchips.'],
 [B1.handy,'Handy',{England:'mobile',USA:'cell phone'},'„Handy“ klingt englisch, heißt dort aber nur „praktisch“.']]
});
