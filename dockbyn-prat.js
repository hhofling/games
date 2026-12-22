/* Dockbyn: allt som sägs. Lägg till skämt, gåtor och frågor genom att kopiera en rad. */
window.DB_PRAT={
/* Varje docka: hälsningar, och svar på "Vad gillar du?" */
DOCKOR:{
  nova:{halsa:['Hej {jag}! Jag har räknat stjärnor hela natten.','Hej! Visste du att solen också är en stjärna?'],gillar:'Jag älskar rymden! En dag ska jag åka till månen och hoppa jättehögt.',rost:1.25},
  ella:{halsa:['Hej {jag}! Vill du leka?','Åh, vad fin du är i dag!'],gillar:'Jag gillar att baka. Mina bullar blir lite sneda, men de smakar jättegott.',rost:1.35},
  sam:{halsa:['Tjena {jag}! Har du sett min boll?','Tjena! I dag har jag sprungit superfort.'],gillar:'Fotboll! Jag tränar på att skjuta med båda fötterna.',rost:1.1},
  amir:{halsa:['Hej {jag}! Jag har precis läst en spännande bok.','Hej! Jag bygger en robot av kartonger.'],gillar:'Jag gillar att bygga saker. Först ritar jag, sedan bygger jag, och sedan rasar det. Då börjar jag om!',rost:1.05},
  lova:{halsa:['Hej hej {jag}! Jag övar på en ny dans.','Hej! Titta, jag kan snurra tre varv!'],gillar:'Jag gillar att dansa och sjunga. Helst samtidigt!',rost:1.4},
  tuva:{halsa:['Hej {jag}! Jag letar efter snigelspår.','Hej! Var tyst, jag tittar på en fågel.'],gillar:'Djur! Jag vill bli veterinär och hjälpa djur som är sjuka.',rost:1.2},
  leo:{halsa:['Hej {jag}! Vill du höra något roligt?','Hej! Jag skrattade så mycket att jag fick hicka.'],gillar:'Jag gillar skämt och bus. Men bara snälla bus!',rost:1.15},
  farmor:{halsa:['Hej lilla {jag}! Så roligt att du kom.','Hej! Har du ätit något i dag?'],gillar:'Jag tycker om att sticka halsdukar. Den längsta räckte runt hela huset!',rost:.85}
},
FRAGOR:[
  {f:'Vad är det roligaste man kan göra på en lekplats?',s:[['Gunga högt','Ja! Det kittlar i magen när man gungar högt.'],['Åka rutschkana','Åh ja! Och så springer man upp och åker igen.'],['Gräva i sanden','Mm! Jag gräver alltid efter skatter.']]},
  {f:'Vilket väder tycker du bäst om?',s:[['Sol','Då kan man äta glass i skuggan!'],['Regn','Då kan man hoppa i vattenpölar. Plask!'],['Snö','Då bygger vi en snögubbe med morotsnäsa.']]},
  {f:'Vad gör du om en kompis är ledsen?',s:[['Ger en kram','Så snällt. En kram kan göra mycket.'],['Frågar vad som hänt','Bra! Det är skönt när någon lyssnar.'],['Frågar om vi ska leka','Fint! Det är roligare när man är två.']]},
  {f:'Om du fick en superkraft, vilken skulle du välja?',s:[['Flyga','Då kan vi titta på molnen från ovansidan!'],['Bli osynlig','Då vinner du alltid i kurragömma!'],['Prata med djur','Undrar vad snigeln skulle säga. Något långsamt!']]},
  {f:'Vad vill du helst äta till mellanmål?',s:[['En smörgås','Gott! Jag vill ha gurka på min.'],['Frukt','Bra val! Jag gillar när äpplen knastrar.'],['Pannkakor','Mmm! Kan jag få komma hem till dig?']]},
  {f:'Vad är du bäst på?',s:[['Att rita','Vill du rita mig någon gång?'],['Att springa','Då vågar jag inte springa ikapp med dig!'],['Att hitta på saker','Det är den bästa sortens bäst!']]},
  {f:'Var skulle du vilja resa?',s:[['Till havet','Då samlar vi snäckor och badar.'],['Till fjällen','Där kan man se hur långt som helst.'],['Till månen','Ta med en tjock tröja, det kan bli kallt!']]},
  {f:'Hur mår du i dag?',s:[['Jättebra!','Härligt! Då blir jag också glad.'],['Lite trött','Då kan du vila en stund. Det finns kanske en säng här?'],['Lite ledsen','Vad tråkigt. Prata gärna med någon du tycker om. Här får du en låtsaskram.']]}
],
SKAMT:[
  ['Vad sa nollan till åttan?','Snyggt skärp!'],
  ['Vad heter världens fattigaste kung?','Kung Kurs!'],
  ['Vad kallas en snögubbe på sommaren?','En vattenpöl!'],
  ['Vad sa den ena väggen till den andra?','Vi ses i hörnet!'],
  ['Varför fryser aldrig böcker?','De har ju omslag!'],
  ['Hur många kramar kan en bläckfisk ge?','Åtta på en gång!'],
  ['Varför har giraffen så lång hals?','Huvudet sitter ju så långt upp!'],
  ['Vad sa det ena ögat till det andra?','Det är något mellan oss som luktar!']
],
/* Gåta, rätt svar, två fel */
GATOR:[
  ['Vad går hela dagen men står ändå på samma ställe?','En klocka','En hund','En sko'],
  ['Vad har tänder men kan inte bita?','En kam','En katt','En krokodil'],
  ['Vad blir blötare ju mer det torkar?','En handduk','En sten','En lampa'],
  ['Vad har fyra ben men kan inte gå?','Ett bord','En ponny','En groda'],
  ['Vilket djur bär sitt hus på ryggen?','Snigeln','Fisken','Ankan'],
  ['Vad kan man fånga men inte kasta?','En förkylning','En boll','En pinne'],
  ['Vad har hatt men inget huvud?','En svamp','En kung','En fågel'],
  ['Vad går upp men aldrig ner?','Din ålder','En hiss','En ballong']
],
DJUR:{
  hund:{lat:'Voff voff!',halsa:['Voff! Du luktar gott. Har du en pinne?','Voff! Jag vaktar här. Allt är lugnt!'],mat:['🦴 Ett ben','🥬 Hö','🌻 Fågelfrön'],klapp:'Voff! Kli bakom örat, tack. Precis där!',fakta:'Visste du att hundar luktar mycket bättre än människor?',rost:.8},
  katt:{lat:'Mjau!',halsa:['Mjau. Jag har sovit i sexton timmar. Jag är lite trött.','Mjau! Du får prata med mig om du vill.'],mat:['🐟 Fisk','🥕 En morot','🌰 En kotte'],klapp:'Prrrrr. Prrrrr.',fakta:'Visste du att en katt sover ungefär halva dagen eller mer?',rost:1.5},
  kanin:{lat:'Sniff sniff!',halsa:['Sniff! Jag hoppar högst i hela byn.','Sniff sniff! Har du sett mitt andra öra? Jaha, där var det.'],mat:['🥬 Hö','🐟 Fisk','🦴 Ett ben'],klapp:'Åh, vad mjuk hand du har!',fakta:'Visste du att kaninens tänder växer hela livet?',rost:1.8},
  ponny:{lat:'Gnägg!',halsa:['Gnägg! Ska vi trava en sväng?','Gnägg! Min man blåser så fint i dag.'],mat:['🥬 Hö','🦴 Ett ben','🍕 Pizza'],klapp:'Gnägg! Det var skönt på mulen.',fakta:'Visste du att hästar kan sova stående?',rost:.6},
  anka:{lat:'Kvack!',halsa:['Kvack! Finns det en damm här?','Kvack kvack! Jag har simmat före frukost.'],mat:['🌽 Majs','🦴 Ett ben','🍬 Godis'],klapp:'Kvack! Akta fjädrarna, de är nykammade.',fakta:'Visste du att ankans fjädrar är vattentäta?',rost:1.7},
  igelkott:{lat:'Snörvel!',halsa:['Snörvel! Jag är taggad i dag!','Snörvel! Jag letar efter en lövhög att sova i.'],mat:['🐛 En larv','🍬 Godis','🥬 Hö'],klapp:'Klappa försiktigt. Jag är lite stickig, men snäll!',fakta:'Visste du att igelkotten sover hela vintern?',rost:1.6}
},
BOK:['Det var en gång en drake som var rädd för mörkret. Då tände den en liten eld och såg att skuggan bara var en stol.','I boken står det att en blåval är längre än två bussar.','Boken handlar om en myra som bar hem ett helt äpple. Hon bad sina hundra syskon om hjälp.','Här står det att man kan höra havet i en snäcka. Men det är egentligen ljud runt omkring som studsar inuti.','Sagan slutar så här: Och sedan åt de pannkakor allihop.']
};
