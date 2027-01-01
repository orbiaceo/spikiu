/* Dokument für ChatGPT: alle Zeichnungen, die das Grammatikbuch noch braucht. node scripts/gram-bilddokument.js el|en <ziel.docx>   (braucht npm docx)
   Erledigte (grammatik/<sp>/bilder/NN-NN.png) fallen heraus. Die Sprechblasentexte stehen absichtlich nicht darin: sonst zeichnet ChatGPT sie mit. */
const fs=require('fs'),P=__dirname+'/..',[,,sp,ziel]=process.argv,{Document,Packer,Paragraph,TextRun,HeadingLevel,ImageRun,Table,TableRow,TableCell,WidthType,BorderStyle,LevelFormat,AlignmentType,Footer,PageNumber}=require('docx');
const N={el:'Griechisch',en:'Englisch'}[sp],nr=id=>id.split('.').map(x=>x.padStart(2,'0')).join('-'),A=[];
for(const f of fs.readdirSync(`${P}/grammatik/${sp}`).filter(x=>/^kap/.test(x)).sort())for(const s of JSON.parse(fs.readFileSync(`${P}/grammatik/${sp}/${f}`)).sections){const c=s.cartoon.neu;if(c&&!fs.existsSync(`${P}/grammatik/${sp}/bilder/${nr(s.id)}.png`))A.push({n:`${sp.toUpperCase()}-${nr(s.id)}`,...c})}
const F='Arial',t=(x,o={})=>new TextRun({text:x,font:F,size:23,...o}),p=(r,o={})=>new Paragraph({spacing:{after:110,line:290},children:Array.isArray(r)?r:[t(r)],...o}),feld=(k,v,o)=>p([t(k+': ',{bold:true}),t(v)],{keepLines:true,...o}),punkt=(k,v)=>p([t(k+' ',{bold:true}),t(v)],{numbering:{reference:'p',level:0}}),zahl=v=>p(v,{numbering:{reference:'z',level:0}});
const h=(x,l,o={})=>new Paragraph({heading:l,children:[new TextRun(x)],...o}),bild=f=>new ImageRun({type:'png',data:fs.readFileSync(`${P}/buch/bilder/${f}.png`),transformation:{width:200,height:300}}),kein={style:BorderStyle.NONE,size:0,color:'FFFFFF'},zelle=f=>new TableCell({width:{size:4535,type:WidthType.DXA},borders:{top:kein,bottom:kein,left:kein,right:kein},children:[new Paragraph({alignment:AlignmentType.CENTER,children:[bild(f)]})]});
const K=[h(`${N}: ${A.length} Zeichnungen für das Grammatikbuch`,HeadingLevel.TITLE),
 h('So gehst du vor',HeadingLevel.HEADING_1),
 zahl('Lade dieses Dokument in ChatGPT hoch.'),zahl(`Schreib: „Zeichne ${A[0].n} genau nach den Regeln in diesem Dokument.“ Immer nur ein Bild auf einmal.`),zahl('Speichere das Bild unter seiner Nummer und schick es Claude. Die Reihenfolge ist egal, auch wenige Bilder auf einmal sind gut.'),
 h('Regeln für jedes Bild',HeadingLevel.HEADING_1),
 punkt('Stil:','wie die beiden Beispiele unten. Humorvolle Tuschezeichnung, lockere, ausdrucksstarke Linie, feine Schraffuren, große Köpfe, runde Nasen, sehr lebendige Gesichter.'),
 punkt('Schwarz-Weiß:','nur schwarze Linien auf rein weißem Grund. Keine Farbe, keine grauen Flächen. Ausgemalt wird später.'),
 punkt('Kein Text:','keine Buchstaben, Zahlen, Schilder, Logos. Keine Sprechblasen, auch keine leeren. Bücher, Bildschirme und Zettel bleiben leer.'),
 punkt('Freier Platz:','Das obere Drittel bleibt über die ganze Breite völlig weiß. Dorthin kommen später die Sprechblasen.'),
 punkt('Wenig Umgebung:','eine Bodenlinie und nur die Gegenstände, die genannt sind.'),
 punkt('Figuren:','in jedem Bild andere. Keine bekannten Figuren, keine echten Personen.'),
 punkt('Links und rechts','genau wie beschrieben. Alle Figuren sind ganz oder bis zur Hüfte zu sehen, nichts Wichtiges ist abgeschnitten.'),
 punkt('Format:','hochkant 2:3, mindestens 1024 × 1536 Pixel.'),
 h('Zwei Beispiele für den Stil',HeadingLevel.HEADING_1),
 new Table({columnWidths:[4535,4535],width:{size:9070,type:WidthType.DXA},rows:[new TableRow({children:[zelle('02-03'),zelle('04-01')]})]}),
 h('Die Bilder',HeadingLevel.HEADING_1,{pageBreakBefore:true}),
 ...A.flatMap(c=>[h(`${c.n} · ${c.titel}`,HeadingLevel.HEADING_2),p(c.szene,{keepLines:true,keepNext:true}),...(c.anordnung?[feld('Anordnung',c.anordnung,{keepNext:true})]:[]),feld('Gegenstände',c.ort,{keepNext:true}),feld('Frei lassen',c.leer)])];
const st=(size,before,after)=>({run:{font:F,size,bold:true,color:'15163A'},paragraph:{spacing:{before,after},keepNext:true}});
Packer.toBuffer(new Document({title:`Zeichnungen Grammatikbuch ${N}`,creator:'Spikiu',styles:{default:{document:{run:{font:F,size:23}},title:st(40,0,200),heading1:st(30,320,140),heading2:st(25,320,90)}},
 numbering:{config:[{reference:'p',levels:[{level:0,format:LevelFormat.BULLET,text:'•',style:{paragraph:{indent:{left:420,hanging:280}}}}]},{reference:'z',levels:[{level:0,format:LevelFormat.DECIMAL,text:'%1.',style:{paragraph:{indent:{left:420,hanging:420}}}}]}]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1300,bottom:1300,left:1418,right:1418}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font:F,size:18})]})]})},children:K}]})).then(b=>{fs.writeFileSync(ziel,b);console.log(ziel,A.length,'Bilder')});
