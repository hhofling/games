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
  morfar:{halsa:['God dag {jag}! Vill du höra om när jag var liten?','Hej {jag}! Jag har lagat cykeln i dag.'],gillar:'Jag gillar att fiska. Det bästa är kakorna man har med sig.',rost:.6},
  yasmin:{halsa:['Hej {jag}! Jag har hittat på en ny lek.','Hej! Gissa vad jag har i väskan!'],gillar:'Jag gillar att måla. Blått och gult blir grönt, visste du det?',rost:1.3},
  alva:{halsa:['Hej {jag}! Kom så klättrar vi!','Hej! Jag kan stå på ett ben jättelänge.'],gillar:'Jag gillar att klättra. Ju högre, desto bättre utsikt!',rost:1.3},
  kenji:{halsa:['Hej {jag}! Jag har en hemlig klubb. Vill du vara med?','Hej! Kan du viska? Jag spelar ninja.'],gillar:'Jag gillar att smyga som en ninja. Hörde du mig komma? Inte?',rost:1.15},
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
  gris:{lat:'Nöff nöff!',halsa:['Nöff! Finns det lera här?','Nöff nöff! Min knorr är extra knorrig i dag.'],mat:['🍎 Ett äpple','🧦 En strumpa','🪨 En sten'],klapp:'Nöff! Klia på magen också!',fakta:'Visste du att grisar är väldigt smarta och kan lära sig sitt namn?',rost:.9},
  far:{lat:'Bää!',halsa:['Bää! Känn på min ull, den är mjuk.','Bää! Räknar du får? Jag är nummer ett.'],mat:['🥬 Hö','🍕 Pizza','🐟 Fisk'],klapp:'Bää! Din hand försvann i ullen!',fakta:'Visste du att får kan känna igen varandras ansikten?',rost:1.1},
  ko:{lat:'Mu!',halsa:['Muu! Gräset är gott i dag.','Muu! Har du sett min klocka?'],mat:['🥬 Hö','🍬 Godis','🦴 Ett ben'],klapp:'Muu! Så snäll du är.',fakta:'Visste du att en kos mage har fyra rum?',rost:.5},
  rav:{lat:'Yip yip!',halsa:['Yip! Jag smyger omkring här.','Yip! Gillar du min svans? Den är varm som en halsduk.'],mat:['🫐 Blåbär','🍬 Godis','🥬 Hö'],klapp:'Yip! Svansen är mjukast.',fakta:'Visste du att räven kan höra en mus under snön?',rost:1.4},
  skoldpadda:{lat:'Hmmm.',halsa:['Hej ... du ... jag ... skyndar ... mig.','Hej! Jag har alltid huset med mig.'],mat:['🥬 Sallad','🍕 Pizza','🦴 Ett ben'],klapp:'Mmm ... det kittlar ... på skalet.',fakta:'Visste du att skalet sitter ihop med sköldpaddans skelett?',rost:.55},
  papegoja:{lat:'Krax! Hallå hallå!',halsa:['Hallå hallå! Hallå hallå!','Vacker fågel! Vacker fågel!'],mat:['🌻 Frön','🦴 Ett ben','🧀 Ost'],klapp:'Krax! Akta frisyren!',fakta:'Visste du att papegojor kan härma ord som människor säger?',rost:1.9},
  enhorning:{lat:'Plingeling!',halsa:['Plingeling! Jag drömde om en regnbåge.','Hej! Mitt horn glittrar när jag är glad.'],mat:['🌈 En regnbågstårta','🪨 En sten','🧦 En strumpa'],klapp:'Plingeling! Nu glittrar jag!',fakta:'Visste du att enhörningen är Skottlands djur? Fast den finns bara i sagor.',rost:1.5},
  drake:{lat:'Raaawr! Pyttelitet.',halsa:['Raaawr! Blev du rädd? Förlåt.','Hej! Jag kan nysa eld. Atjo! Bara lite rök.'],mat:['🌶️ Stark chili','🥬 Hö','🧦 En strumpa'],klapp:'Raaawr! Det betyder tack.',fakta:'Visste du att drakar bara finns i sagor, men att det finns en stor ödla som heter komodovaran?',rost:.75},
  anka:{lat:'Kvack!',halsa:['Kvack! Finns det en damm här?','Kvack kvack! Jag har simmat före frukost.'],mat:['🌽 Majs','🦴 Ett ben','🍬 Godis'],klapp:'Kvack! Akta fjädrarna, de är nykammade.',fakta:'Visste du att ankans fjädrar är vattentäta?',rost:1.7},
  igelkott:{lat:'Snörvel!',halsa:['Snörvel! Jag är taggad i dag!','Snörvel! Jag letar efter en lövhög att sova i.'],mat:['🐛 En larv','🍬 Godis','🥬 Hö'],klapp:'Klappa försiktigt. Jag är lite stickig, men snäll!',fakta:'Visste du att igelkotten sover hela vintern?',rost:1.6}
},
/* Personligheter. fart: hur snabbt, rast: hur länge de står still, trick: det de hittar på */
PERS:{
  glad:{n:'Glad',i:'😄',fart:1,rast:1,trick:['hopp'],halsa:['Hej {jag}! Vilken härlig dag!','Hej hej! Jag blir så glad när du kommer!'],gillar:'Jag gillar nästan allt! Mest gillar jag att skratta.',visa:'Titta, ett glädjeskutt!'},
  busig:{n:'Busig',i:'🤪',fart:2,rast:.3,trick:['hopp','volt','hopp','snurr'],halsa:['Hihi! Var det du som gömde min strumpa, {jag}? Nej, det var jag!','Fånga mig om du kan!','Jag har hoppat på allt som går att hoppa på!'],gillar:'Bus! Jag hoppar, springer och slår kullerbyttor hela dagen.',visa:'Kolla här! Volt!'},
  blyg:{n:'Blyg',i:'🙈',fart:.8,rast:1.4,trick:['gom'],halsa:['Oj ... hej {jag}.','Hej ... jag är lite blyg, men jag gillar dig.'],gillar:'Jag gillar lugna lekar ... och dig.',visa:'Jag kan bara ... det här. Tittut!'},
  lugn:{n:'Lugn',i:'😌',fart:.6,rast:1.8,trick:['gung'],halsa:['Hej {jag}. Ska vi ta det lugnt en stund?','Hej. Lyssna, hör du vinden?'],gillar:'Jag gillar att sitta och titta på moln.',visa:'Andas in ... och ut. Skönt, va?'},
  modig:{n:'Modig',i:'🦸',fart:1.3,rast:.8,trick:['volt'],halsa:['Hej {jag}! Jag är inte rädd för någonting!','Hej! Behöver du hjälp? Jag ställer upp!'],gillar:'Äventyr! Jag vågar till och med gå ner i källaren.',visa:'Se upp! Supervolt!'},
  nyfiken:{n:'Nyfiken',i:'🔍',fart:1.2,rast:.6,foljer:1,trick:['hopp'],halsa:['Hej {jag}! Vad gör du? Varför då? Får jag se?','Hej! Vad är det där? Och det där?'],gillar:'Jag gillar att ställa frågor. Varför är himlen blå, tror du?',visa:'Undrar hur högt jag kan hoppa?'},
  kramig:{n:'Kramig',i:'🤗',fart:1,rast:1,foljer:1,hjartan:1,trick:['hjarta'],halsa:['Hej {jag}! Kram!','Där är du ju! Får jag en kram?'],gillar:'Kramar! Stora, små och jättelånga.',visa:'Här kommer en jättekram!'},
  trott:{n:'Sömnig',i:'😴',fart:.5,rast:2.2,trick:['sov','sov'],halsa:['Gäääsp ... hej {jag}.','Hej ... jag skulle bara blunda lite.'],gillar:'Jag gillar kuddar. Mjuka kuddar. Zzz ...',visa:'Mitt bästa trick är ... zzz ...'}
},
BREV:['Hej! Vill du komma på kalas? Det blir tårta! Kram från en kompis.','Hemligt meddelande: Skatten ligger under det gula huset. Hoppsan, det fanns inget gult hus!','Grattis! Du har vunnit en osynlig elefant. Den står bakom dig.','Hej från havet! Här badar jag varje dag. Hälsningar Krabban.','Tack för att du är en så bra kompis!'],
NAMN:{k:['Molly','Hugo','Signe','Elis','Maja','Noah','Iris','Vidar','Saga','Adam','Ebba','Malte'],d:['Snurre','Fluff','Kakan','Zorro','Pricken','Smulan','Bosse','Lakrits','Vanilj','Tass']},
BOK:['Det var en gång en drake som var rädd för mörkret. Då tände den en liten eld och såg att skuggan bara var en stol.','I boken står det att en blåval är längre än två bussar.','Boken handlar om en myra som bar hem ett helt äpple. Hon bad sina hundra syskon om hjälp.','Här står det att man kan höra havet i en snäcka. Men det är egentligen ljud runt omkring som studsar inuti.','Sagan slutar så här: Och sedan åt de pannkakor allihop.']
};
