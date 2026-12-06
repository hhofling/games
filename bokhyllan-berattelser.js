/* Bokhyllan: berättelser, kapitel, sidor och frågor. Alla berättelser är egna.
   Bok: { id, niva ('latt'|'svar'), titel, ikon, farg, kort, kapitel }
   Kapitel: { namn, sidor, fragor }
   Sida: [bakgrund, saker, text]. Bakgrund kan ha variant: 'rum:natt'.
     Sak: [namn, x, y, storlek, spegla, variant]; bilden är 400 x 240 och
     x,y är mitten av sakens nederkant. Figurer: ['fig', x, y, s, spegla, 'signe'].
     Text: varje rad blir ett stycke. Rader som börjar med "– " är repliker.
   Fråga: [typ, fråga, rätt svar, fel svar, fel svar]
     typ 'h' = handling (vad hände), 'o' = ord eller begrepp ur texten.
   Lätt: kort text per sida, visas med STORA BOKSTÄVER. Svår: längre text. */
window.BOCKER = [
/* =============================== LÄTT =============================== */
{
  id: 'ruffa', niva: 'latt', titel: 'Räven Ruffa och snön', ikon: '🦊', farg: '#ff9a4d',
  kort: 'En räv hjälper sina vänner i den första vinterstormen.',
  kapitel: [
  { namn: 'Den första snön', sidor: [
    ['vinter', [['lya',150,205,1.2],['rav',230,208,1.1],['snofall']], `Räven Ruffa bor i skogen.
En morgon tittar hon ut ur sin håla. Allt är vitt! Det har snöat.`],
    ['vinter', [['rav',110,208,1],['ekorre',240,204,1,1],['notter',280,207,0.8],['snofall']], `Ekorren Pippi springer förbi med en nöt.
– Vart ska du? frågar Ruffa.
– Jag gömmer nötter. Då har jag mat när det är kallt.`],
    ['vinter', [['rav',100,208,0.9],['lovhog',250,212,1.4],['igelkott',255,200,1.1],['snofall']], `Under en hög med löv sitter igelkotten Tagg. Han gäspar.
– Jag är så trött. Nu ska jag sova hela vintern.`]
  ], fragor: [
    ['h','Vad hade hänt när Ruffa tittade ut?','Det hade snöat','Det regnade','Det var sommar'],
    ['h','Varför gömmer Pippi nötter?','För att ha mat när det är kallt','För att leka med dem','För att ge dem till Ruffa'],
    ['o','Ruffa tittar ut ur sin håla. Vad är en håla?','Ett hål där ett djur bor','En sorts mat','En stor sten']
  ]},
  { namn: 'Pippis nötter', sidor: [
    ['vinter', [['ekorre',300,150,0.9,1],['snofall']], `Det snöar hela natten. På morgonen är Pippi ledsen.
– Jag hittar inte mina nötter! Snön har täckt allt.`],
    ['vinter', [['rav',190,210,1.1],['ekorre',300,205,0.8,1],['snofall']], `– Jag kan hjälpa dig, säger Ruffa. Min nos är bra på att lukta.
Ruffa nosar och nosar i snön.`],
    ['vinter', [['stubbe',240,210,1.2],['notter',240,216,1],['rav',160,212,1],['ekorre',320,208,0.8,1]], `Vid en gammal stubbe gräver hon. Där är nötterna!
– Tack, Ruffa! säger Pippi. Du är bäst.`]
  ], fragor: [
    ['h','Varför är Pippi ledsen?','Hon hittar inte sina nötter','Hon har ont i tassen','Hon fryser om svansen'],
    ['h','Hur hittar Ruffa nötterna?','Hon luktar med nosen','Hon lyser med en lampa','Hon frågar en fågel'],
    ['o','Nötterna ligger vid en stubbe. Vad är en stubbe?','Det som är kvar när ett träd har sågats ner','En sorts fågel','En liten sjö']
  ]},
  { namn: 'Spåren i snön', sidor: [
    ['vinter', [['spar',220,224,1],['rav',70,208,0.9],['ekorre',115,206,0.6]], `Ruffa och Pippi ser spår i snön.
– Vem har gått här? undrar Pippi.`],
    ['vinter', [['buske',260,208,1.4],['hare',250,206,0.8,1],['rav',110,210,0.9]], `De följer spåren till en buske. Där sitter en liten hare. Den är vit som snön.`],
    ['vinter', [['hare',260,210,1,1],['rav',140,210,1],['ekorre',190,206,0.6]], `– Jag heter Hopp. Jag har gått vilse. Jag vill hem till min mamma.
– Vi hjälper dig, säger Ruffa.`]
  ], fragor: [
    ['h','Vem hittar de vid busken?','En liten hare','En stor björn','En katt'],
    ['h','Vad vill Hopp?','Komma hem till sin mamma','Äta nötter','Bygga en snögubbe'],
    ['o','Hopp har gått vilse. Vad betyder det?','Hopp hittar inte hem','Hopp har gått väldigt fort','Hopp har somnat']
  ]},
  { namn: 'Hem till mamma', sidor: [
    ['vinterkulle', [['rav',120,200,1],['hare',180,200,0.6,1],['snofall']], `Ruffa nosar igen.
– Jag känner lukten av en hare. Den kommer från kullen!`],
    ['vinterkulle', [['hare',300,126,1.1,1],['rav',150,200,0.9],['hare',200,198,0.6]], `På kullen står en stor hare. Det är mamma! Men mamma hare blir rädd för Ruffa.`],
    ['vinterkulle', [['hare',290,128,1.05,1],['hare',255,132,0.65],['rav',150,200,0.9],['ekorre',105,196,0.6]], `– Var inte rädd, säger Hopp. Ruffa är snäll. Hon har hjälpt mig.
Mamma hare kramar Hopp.`],
    ['vinter', [['notter',200,214,1.4],['rav',120,212,1],['ekorre',260,208,0.8,1],['hare',320,210,0.7,1],['igelkott',60,205,0.6]], `På kvällen äter alla nötter tillsammans. Och Tagg? Han sover fortfarande.`]
  ], fragor: [
    ['h','Var står Hopps mamma?','Uppe på kullen','Nere vid sjön','Inne i Ruffas håla'],
    ['h','Varför blir mamma hare rädd?','Hon ser en räv','Det åskar','Hon hör en bil'],
    ['o','De går upp på en kulle. Vad är en kulle?','En liten backe','En stor sjö','En sorts nöt']
  ]},
  { namn: 'Tagg vaknar', sidor: [
    ['varskog', [['sol',330,45,1],['blomma',120,205,1],['blomma',150,210,0.8],['lovhog',250,212,1.3],['igelkott',255,200,1]], `Nu är det vår. Solen är varm, och snön smälter.
Under lövhögen vaknar Tagg.`],
    ['varskog', [['igelkott',260,210,1.1,1],['rav',120,210,1],['ekorre',180,206,0.7]], `– Jag är så hungrig, säger Tagg. Har det hänt något i vinter?
– Ja! säger Pippi. Vi hittade en hare som hade gått vilse.`],
    ['varskog', [['hare',300,210,0.9,1,'brun'],['igelkott',200,210,0.8],['rav',100,210,0.9],['blomma',360,212,0.8]], `Då skuttar Hopp fram. Han är brun nu!
– Nästa vinter vill jag vara vaken, säger Tagg.`]
  ], fragor: [
    ['h','Vilken årstid är det nu?','Vår','Vinter','Höst'],
    ['h','Vilken färg har Hopp nu?','Brun','Vit','Röd'],
    ['o','Snön smälter. Vad händer då?','Snön blir till vatten','Snön blir hårdare','Det snöar mer']
  ]}
  ]
},
{
  id: 'bult', niva: 'latt', titel: 'Molly och robothunden Bult', ikon: '🤖', farg: '#5aa9e6',
  kort: 'Molly och morfar bygger en robothund. Sen springer den bort!',
  kapitel: [
  { namn: 'Bult vaknar', sidor: [
    ['verkstad', [['morfar',110,215,1],['flicka',280,215,1,1]], `Molly är hos morfar. Morfar har en verkstad full av skruvar och sladdar.
– Ska vi bygga något? frågar morfar.`],
    ['verkstad', [['robothund',200,196,1,0,'av'],['morfar',80,215,0.9],['flicka',320,215,0.9,1]], `De bygger en hund av gamla saker. Kroppen är en burk. Benen är rör.`],
    ['verkstad', [['morfar',95,215,1],['flicka',300,215,0.95,1],['robothund',200,196,1],['batteri',235,140,0.8]], `Molly sätter i ett batteri. Klick! Hunden blinkar.
– Vov!
– Du ska heta Bult, säger Molly.`]
  ], fragor: [
    ['h','Vem bygger Molly hunden med?','Morfar','Mamma','En kompis'],
    ['h','Vad sätter Molly i hunden?','Ett batteri','En nöt','En sko'],
    ['o','Morfar har en verkstad. Vad är en verkstad?','Ett rum där man bygger och lagar saker','En affär med godis','Ett sorts tåg']
  ]},
  { namn: 'Bult springer bort', sidor: [
    ['stad', [['duva',260,214,1],['robothund',150,214,0.8]], `Nästa dag är dörren öppen. En duva landar på trappan.
– Vov! säger Bult och springer efter duvan.`],
    ['stad', [['duva',300,120,1],['robothund',230,214,0.75,1],['buss',80,214,0.9],['flicka',360,216,0.6,1]], `– Stanna, Bult! ropar Molly.
Men Bult springer förbi bilar och bussar. Snart är han borta.`],
    ['stad', [['morfar',160,216,1],['flicka',240,216,1,1]], `Molly och morfar tar på sig jackorna.
– Vi måste hitta honom!`]
  ], fragor: [
    ['h','Varför springer Bult ut?','Han jagar en duva','Han vill köpa glass','Han är rädd för morfar'],
    ['h','Vad gör Molly och morfar sen?','De går ut och letar','De går och lägger sig','De bygger en ny hund'],
    ['o','Bult jagar en duva. Vad är en duva?','En fågel','En fisk','En bil']
  ]},
  { namn: 'Ledtrådar', sidor: [
    ['stad', [['flicka',130,216,1],['morfar',70,216,0.95],['karta',240,170,1.6]], `Molly tar fram en karta.
– Vi letar här, säger hon och pekar.`],
    ['stad', [['flicka',130,216,1],['bagare',270,216,1,1]], `De frågar en bagare.
– Ja, en hund av metall sprang förbi. Den sprang mot parken!`],
    ['stad', [['flicka',110,216,1],['cykel',290,214,1],['fig',230,216,1,1,'noor']], `En flicka med en cykel säger:
– Jag såg den vid dammen!
Nu vet Molly var Bult är.`]
  ], fragor: [
    ['h','Vad tar Molly fram?','En karta','En korv','En boll'],
    ['h','Åt vilket håll sprang Bult?','Mot parken','Mot havet','Hem till morfar'],
    ['o','De frågar en bagare. Vad gör en bagare?','Bakar bröd','Kör buss','Lagar tänder']
  ]},
  { namn: 'Kraft från solen', sidor: [
    ['park', [['robothund',150,186,0.9,0,'trott'],['flicka',260,214,0.95,1],['morfar',330,214,0.95,1]], `I parken ligger Bult. Hans ögon lyser svagt.
– Batteriet är nästan slut, säger morfar.`],
    ['verkstad', [['robothund',200,196,1,0,'solcell'],['morfar',95,215,1],['flicka',310,215,0.95,1]], `Hemma sätter morfar en solpanel på Bult.
– Nu får han kraft från solen.`],
    ['park', [['sol',340,45,1],['robothund',200,190,0.9,0,'solcell'],['flicka',120,214,0.95],['hjarta',160,90,0.8]], `Bult blinkar.
– Vov!
Molly kramar honom.
– Spring inte bort igen!`]
  ], fragor: [
    ['h','Var hittar de Bult?','I parken','Uppe på ett tak','Inne i en buss'],
    ['h','Vad sätter morfar på Bult?','En solpanel','En hatt','En väska'],
    ['o','Var får Bult kraft ifrån nu?','Från solen','Från regnet','Från snön']
  ]},
  { namn: 'Morfars nyckel', sidor: [
    ['verkstad', [['morfar',200,215,1.05]], `Morfar är orolig.
– Jag har tappat nyckeln till verkstaden. Den kan vara var som helst!`],
    ['verkstad', [['flicka',110,215,1],['magnet',190,150,1.2],['robothund',290,196,0.9,1]], `Molly sätter en magnet på Bults nos.
– En magnet drar till sig saker av järn, säger hon.`],
    ['verkstad', [['robothund',200,196,1],['nyckel',150,128,1.1],['morfar',320,215,1,1],['flicka',80,215,0.9]], `Bult nosar under bänken. Pling! Där är nyckeln!
– Bult är en hjälte! säger morfar.`]
  ], fragor: [
    ['h','Vad har morfar tappat?','En nyckel','Sina glasögon','En sko'],
    ['h','Vem hittar nyckeln?','Bult','Morfar','En duva'],
    ['o','Vad gör en magnet?','Drar till sig saker av järn','Lyser i mörkret','Gör saker varma']
  ]}
  ]
},
{
  id: 'alice', niva: 'latt', titel: 'Prinsessan Alice på berget', ikon: '👑', farg: '#ff6b8b',
  kort: 'Alice bor i ett slott högt uppe på ett berg och längtar ner till byn.',
  kapitel: [
  { namn: 'Slottet på berget', sidor: [
    ['slott', [['fig',260,215,0.9,1,'alice']], `Alice är en prinsessa. Hon bor i ett slott högt uppe på ett berg.`],
    ['slottsrum', [['fig',200,215,1,1,'alice']], `Från fönstret ser hon en liten by långt där nere.
– Vad gör alla där nere? undrar Alice.`],
    ['slottsrum', [['fig',110,215,1,0,'kung'],['fig',170,215,0.95,0,'drottning'],['fig',280,215,1,1,'alice'],['get',340,214,0.7,1]], `– Får jag gå till byn? frågar Alice.
– Ja, säger kungen. Men ta med geten Bruno.`]
  ], fragor: [
    ['h','Var bor Alice?','I ett slott på ett berg','I en båt','I en stor stad'],
    ['h','Vad ser Alice från fönstret?','En liten by','Havet','En drake'],
    ['o','Vad är ett slott?','Ett stort hus där kungar och prinsessor bor','En liten stuga','En sorts båt']
  ]},
  { namn: 'Vägen ner', sidor: [
    ['slott', [['fig',180,190,0.7,0,'alice'],['get',230,188,0.6,1]], `Alice och Bruno går ut. Vägen ner är smal. Det är en stig.`],
    ['slott', [['get',250,160,0.8,1],['fig',170,215,0.8,0,'alice']], `Bruno hoppar på stenarna. Han är inte rädd.
– Vänta på mig! ropar Alice.`],
    ['by', [['fig',150,220,0.9,0,'alice'],['get',210,220,0.7,1]], `Till slut är de nere. Alice är trött men glad. Nu är de i byn!`]
  ], fragor: [
    ['h','Vem följer med Alice?','Geten Bruno','En hund','Kungen'],
    ['h','Vad gör Bruno på vägen?','Hoppar på stenarna','Sover','Äter glass'],
    ['o','Vägen är en stig. Vad är en stig?','En smal väg att gå på','En stor motorväg','En trappa i ett hus']
  ]},
  { namn: 'I byn', sidor: [
    ['by', [['fig',150,224,0.9,0,'alice'],['get',90,224,0.6]], `I byn är det marknad. Där säljer man äpplen, bröd och blommor.`],
    ['by', [['fig',150,224,0.95,0,'alice'],['fig',240,224,0.95,1,'elin']], `En flicka kommer fram.
– Hej, jag heter Elin. Vill du leka?
– Ja! säger Alice.`],
    ['ang', [['fig',130,220,0.95,0,'alice'],['fig',270,220,0.95,1,'elin'],['get',200,214,0.7]], `De leker kull med Bruno. Alice skrattar. Hon har fått en ny vän.`]
  ], fragor: [
    ['h','Vad finns på marknaden?','Äpplen, bröd och blommor','Bilar och båtar','Bara godis'],
    ['h','Vad heter flickan?','Elin','Märta','Signe'],
    ['o','Vad är en marknad?','En plats där man köper och säljer saker ute','En skola','En lekplats i skogen']
  ]},
  { namn: 'Stormen', sidor: [
    ['by', [['moln',120,50,1,0,'gra'],['moln',290,45,1.1,0,'gra'],['regn',200,80,1.4],['fig',160,224,0.9,0,'alice'],['fig',240,224,0.9,1,'elin']], `Plötsligt blir himlen mörk. Det blåser och regnar. Det är storm!`],
    ['ravin:trasig', [['fig',90,122,0.8,0,'alice'],['get',130,120,0.55,1],['regn',200,40,1.2]], `Alice och Bruno springer mot berget. Men bron är trasig! De kan inte gå hem.`],
    ['kok', [['fig',120,215,0.95,0,'alice'],['fig',180,215,0.95,0,'elin'],['fig',300,215,1,1,'mamma']], `Elin tar med Alice hem.
– Du kan sova här i natt, säger Elins mamma.`]
  ], fragor: [
    ['h','Vad händer med vädret?','Det blir storm','Det börjar snöa','Solen skiner'],
    ['h','Varför kan Alice inte gå hem?','Bron är trasig','Hon har tappat nyckeln','Bruno har sprungit bort'],
    ['o','Vad är en bro?','Något man går på över vatten eller ett stup','Ett tak på ett hus','En sorts sko']
  ]},
  { namn: 'Den nya bron', sidor: [
    ['ravin:trasig', [['fig',60,122,0.8,0,'bonde'],['fig',110,122,0.8,0,'pappa'],['fig',320,122,0.8,1,'mamma']], `Nästa dag kommer alla i byn. De har med sig plankor och rep.`],
    ['ravin:ny', [['fig',90,122,0.8,0,'alice'],['fig',300,122,0.8,1,'elin'],['get',340,120,0.55,1]], `De bygger en ny bro tillsammans. Nu kan Alice gå hem!`],
    ['slottsrum', [['fig',80,215,0.95,0,'kung'],['fig',140,215,0.9,0,'drottning'],['fig',230,215,0.9,1,'alice'],['fig',290,215,0.9,1,'elin'],['get',350,214,0.6,1]], `Alice bjuder hela byn på fest.
– Tack för hjälpen! säger kungen.`]
  ], fragor: [
    ['h','Vad bygger alla tillsammans?','En ny bro','Ett nytt slott','En båt'],
    ['h','Vem bjuder Alice på fest?','Hela byn','Bara Bruno','Ingen'],
    ['o','De bygger tillsammans. Vad betyder tillsammans?','Att man gör något ihop','Att man gör något ensam','Att man gör något snabbt']
  ]}
  ]
},

{
  id: 'signe', niva: 'latt', titel: 'Busiga Signe', ikon: '😜', farg: '#b28dff',
  kort: 'Signe och kompisarna Ebbe och Noor hittar på massor av bus.',
  kapitel: [
  { namn: 'Spöket i hallen', sidor: [
    ['vardagsrum', [['fig',120,215,1,0,'signe'],['fig',200,215,1,0,'ebbe'],['fig',280,215,1,1,'noor']], `Signe tycker om att busa. Hennes kompisar Ebbe och Noor är också busiga.`],
    ['vardagsrum', [['spoke',200,215,1.6]], `De tar ett vitt lakan och kryper in under det.
– Uuuh! Nu är vi ett spöke!`],
    ['vardagsrum', [['spoke',160,215,1.5],['fig',300,215,1.05,1,'pappa']], `Pappa kommer hem.
– Uuuh! säger spöket. Pappa hoppar till. Sedan skrattar han.`]
  ], fragor: [
    ['h','Vad gör barnen av lakanet?','Ett spöke','En båt','En säng'],
    ['h','Vad gör pappa till sist?','Skrattar','Gråter','Somnar'],
    ['o','Vad är ett lakan?','Ett stort tyg som man har i sängen','En sorts kaka','En stor sten']
  ]},
  { namn: 'Den rosa snögubben', sidor: [
    ['vinter', [['snogubbe',200,212,1],['fig',110,215,0.95,0,'signe'],['fig',290,215,0.95,1,'ebbe']], `Det har snöat. Signe, Ebbe och Noor bygger en snögubbe.`],
    ['vinter', [['snogubbe',200,212,1,0,'rosa'],['fig',110,215,0.95,0,'signe'],['fig',290,215,0.95,1,'noor']], `– Han ser frusen ut, säger Signe. De häller saft på honom. Nu är han rosa!`],
    ['vinter', [['snogubbe',150,212,1,0,'rosa'],['fig',300,215,1,1,'mamma'],['fig',230,215,0.9,1,'signe']], `Mamma tittar ut.
– En rosa snögubbe! Den är fin. Men nu är saften slut.`]
  ], fragor: [
    ['h','Vad bygger barnen?','En snögubbe','En koja','En raket'],
    ['h','Hur blir snögubben rosa?','De häller saft på honom','De målar med färg','Solen lyser på honom'],
    ['o','Han ser frusen ut. Vad betyder frusen?','Väldigt kall','Väldigt glad','Väldigt stor']
  ]},
  { namn: 'Bubbelbadet', sidor: [
    ['badrum', [['fig',200,215,1,0,'signe']], `Signe ska bada. Hon häller i bubbelbad. Lite till. Och lite till!`],
    ['badrum', [['bubbla',200,150,1.3],['bubbla',200,110,1]], `Bubblorna växer och växer. Snart är hela badrummet fullt av skum!`],
    ['badrum', [['bubbla',170,160,1.3],['fig',330,215,1,1,'mamma']], `Mamma öppnar dörren. Hon ser bara skum.
– Signe, var är du?
– Här! skrattar Signe.`]
  ], fragor: [
    ['h','Vad häller Signe i badet?','Bubbelbad','Mjölk','Saft'],
    ['h','Vad ser mamma när hon öppnar dörren?','Bara skum','En fisk','Ebbe'],
    ['o','Vad är skum?','Massor av små bubblor','En sorts sko','En sorts frukt']
  ]},
  { namn: 'Kuddkojan', sidor: [
    ['vardagsrum', [['regn',85,30,0.4],['fig',150,215,1,0,'noor'],['fig',230,215,1,1,'signe']], `Det regnar ute.
– Vi bygger en koja! säger Noor.`],
    ['vardagsrum', [['kuddar',200,215,1.3]], `De tar alla kuddar och filtar i hela huset. Kojan blir jättestor.`],
    ['vardagsrum', [['kuddar',150,215,1.1],['fig',320,215,1.05,1,'pappa']], `Pappa letar efter sin kudde.
– Vem har tagit alla kuddar? Då hör han fniss från kojan.`]
  ], fragor: [
    ['h','Varför leker de inne?','Det regnar ute','De är sjuka','Det är natt'],
    ['h','Vad bygger de kojan av?','Kuddar och filtar','Snö','Stenar'],
    ['o','Vad är en koja?','Ett litet hus som man bygger själv och leker i','En stor båt','En säng på ett sjukhus']
  ]},
  { namn: 'Det snälla buset', sidor: [
    ['kok', [['fig',120,215,0.95,0,'signe'],['fig',200,215,0.95,0,'ebbe'],['fig',280,215,0.95,1,'noor']], `I dag fyller mamma år. Barnen vill göra en överraskning.`],
    ['kok', [['frukost',285,160,1.2],['fig',120,215,0.95,0,'signe'],['fig',190,215,0.9,1,'noor']], `De gör frukost och städar hela köket. Tyst, tyst!`],
    ['kok', [['frukost',285,160,1.2],['fig',100,215,1,0,'mamma'],['fig',160,215,0.9,1,'signe'],['hjarta',100,90,0.7]], `– Grattis, mamma! ropar barnen.
– Det här var det bästa buset av alla! säger mamma.`]
  ], fragor: [
    ['h','Vad gör barnen på morgonen?','Gör frukost och städar','Bygger en koja','Badar'],
    ['h','Hur blir mamma?','Glad','Arg','Ledsen'],
    ['o','Vad är en överraskning?','Något man inte vet om förrän det händer','Något som är tråkigt','En sorts frukost']
  ]}
  ]
},
{
  id: 'melvin', niva: 'latt', titel: 'Fotbollsspelaren Melvin', ikon: '⚽', farg: '#2f6fd6',
  kort: 'Melvin älskar fotboll, sina kompisar och att alla ska ha det bra.',
  kapitel: [
  { namn: 'Flickan vid staketet', sidor: [
    ['fotboll', [['fig',150,222,1.05,0,'melvinboll'],['fig',260,222,1,1,'lagkompis']], `Melvin är tio år. Han spelar fotboll med sina kompisar. Han vill att alla ska ha det bra.`],
    ['fotboll', [['fig',60,170,0.8,0,'yasmin'],['fig',230,222,1,1,'melvin'],['fig',290,222,1,1,'lagkompis']], `Vid staketet står en flicka. Hon står där varje dag. Hon känner ingen.`],
    ['fotboll', [['fig',140,222,1.05,0,'melvinboll'],['fig',240,222,1.05,1,'yasmin']], `– Vill du vara med? frågar Melvin.
– Ja! säger flickan. Jag heter Yasmin. Jag kan stå i mål.`]
  ], fragor: [
    ['h', 'Vad spelar Melvin?', 'Fotboll', 'Tennis', 'Piano'],
    ['h', 'Var står flickan?', 'Vid staketet', 'I målet', 'På taket'],
    ['o', 'Yasmin känner ingen. Vad betyder det?', 'Hon har inga kompisar där än', 'Hon vet allt', 'Hon är trött']
  ]},
  { namn: 'Den nya målvakten', sidor: [
    ['fotboll', [['fig',362,172,0.9,1,'yasmin'],['fotboll',340,168,1],['fig',220,222,1,0,'motstandare']], `Det är match. Yasmin står i mål. Hon är nervös. Bollen går in tre gånger.`],
    ['fotboll', [['fig',130,222,1.05,0,'melvin'],['fig',200,222,1,1,'lagkompis'],['fig',270,222,1,1,'yasmin']], `– Hon är dålig! säger Viktor.
– Nej, säger Melvin. Alla släpper in mål ibland. Vi ska heja på varandra.`],
    ['fotboll', [['fig',362,172,0.9,1,'yasmin'],['fotboll',350,110,1.1],['fig',150,222,0.95,0,'melvin'],['stjarna',300,70,0.6]], `Nu ropar alla: Heja Yasmin! Då tar hon bollen. Alla blir glada.`]
  ], fragor: [
    ['h', 'Hur många gånger går bollen in?', 'Tre', 'En', 'Tio'],
    ['h', 'Vad ropar alla till sist?', 'Heja Yasmin', 'Gå hem', 'Snabbare'],
    ['o', 'Yasmin är nervös. Vad betyder nervös?', 'Lite rädd och orolig', 'Jätteglad', 'Jättetrött']
  ]},
  { namn: 'Passningen', sidor: [
    ['fotboll', [['fig',150,222,1.05,0,'melvinboll'],['fig',230,222,1,1,'motstandare'],['fig',290,222,0.95,1,'motstandare']], `Det är final. Melvin har bollen. Han springer mot målet.`],
    ['fotboll', [['fig',120,222,1,0,'melvinboll'],['fig',220,222,1,1,'motstandare'],['fig',270,222,1,1,'motstandare'],['fig',330,190,0.8,1,'elin']], `Alla ropar: Skjut! Men Melvin ser Nora. Hon står helt fri.`],
    ['fotboll', [['pokal',200,150,1.4],['fig',130,222,1,0,'melvin'],['fig',270,222,1,1,'elin'],['fig',330,222,0.95,1,'yasmin']], `Melvin passar till Nora. Nora skjuter. Mål!
– Vi vann tillsammans, säger Melvin.`]
  ], fragor: [
    ['h', 'Vem står helt fri?', 'Nora', 'Viktor', 'Domaren'],
    ['h', 'Vem gör mål?', 'Nora', 'Melvin', 'Yasmin'],
    ['o', 'Melvin passar bollen. Vad betyder passa?', 'Sparka bollen till en kompis', 'Hålla bollen själv', 'Kasta bollen i sjön']
  ]},
  { namn: 'Fair play', sidor: [
    ['fotboll', [['fig',180,222,1,0,'motstandare'],['fotboll',260,214,1],['fig',120,200,0.9,0,'melvin']], `Melvin ramlar. Han har ont i foten. Det gör jätteont.`],
    ['fotboll', [['fig',150,222,1,0,'melvin'],['fig',220,222,1,1,'motstandare'],['fotboll',390,120,0.8]], `Hugo i det andra laget sparkar ut bollen. Han hjälper Melvin upp.
– Matchen kan vänta, säger Hugo.`],
    ['fotboll', [['bank',160,222,1.4],['fig',130,212,0.95,0,'melvin'],['fig',260,222,1.05,1,'tranare']], `Melvin sitter på bänken.
– Hugo var schysst, säger tränaren. Det kallas fair play.`]
  ], fragor: [
    ['h', 'Var har Melvin ont?', 'I foten', 'I magen', 'I örat'],
    ['h', 'Vem hjälper Melvin upp?', 'Hugo', 'Yasmin', 'En hund'],
    ['o', 'Hugo var schysst. Vad betyder schysst?', 'Snäll och rättvis', 'Snabb', 'Sur']
  ]},
  { namn: 'Allas fotbollsdag', sidor: [
    ['fotboll', [['fig',130,222,1.05,0,'melvin'],['fig',200,222,1,1,'yasmin'],['fig',270,222,1,1,'lagkompis']], `Melvin har en idé.
– Vi gör en fotbollsdag för alla barn!`],
    ['fotboll', [['fig',60,222,0.9,0,'signe'],['fig',110,222,0.9,0,'ebbe'],['fig',160,222,0.9,0,'melvinboll'],['fig',210,222,0.9,1,'noor'],['fig',260,222,0.9,1,'motstandare'],['fig',310,222,0.9,1,'marta']], `Många barn kommer. Stora och små. Alla får vara med.`],
    ['fotboll', [['pokal',200,140,1.3],['fig',120,222,1,0,'melvin'],['fig',280,222,1,1,'motstandare'],['hjarta',200,70,0.6]], `Ingen räknar mål. Hugo får en pokal för att han är snällast.
– Alla ska ha det bra, säger Melvin.`]
  ], fragor: [
    ['h', 'Vilka får vara med på fotbollsdagen?', 'Alla barn', 'Bara de bästa', 'Bara vuxna'],
    ['h', 'Vem får pokalen?', 'Hugo', 'Melvin', 'Nora'],
    ['o', 'Melvin har en idé. Vad är en idé?', 'Något man kommer på', 'En sorts boll', 'En lek i vatten']
  ]}
  ]
},/* =============================== SVÅR =============================== */
{
  id: 'astrid', niva: 'svar', titel: 'Superhjälten Astrid', ikon: '🦸', farg: '#e74c3c',
  kort: 'Vanlig tioåring på vardagarna. Superhjälte på helgerna.',
  kapitel: [
  { namn: 'Huset på Vallmovägen', sidor: [
    ['villa', [['fig',250,222,0.95,0,'teo'],['fig',300,222,1,0,'astrid'],['fig',345,222,1,1,'lo']], `I ett gult hus på Vallmovägen bor Astrid tillsammans med sin storebror Teo och sin lillasyster Lo. Teo är tretton år och tycker att han vet allt om allt. Lo är fem och följer efter Astrid vart hon än går, som en liten skugga.
Från måndag till fredag är Astrid en helt vanlig tioåring. Hon går till skolan, glömmer gympapåsen och bråkar med Teo om vem som ska diska.`],
    ['rum', [['fig',220,215,1.1,1,'hjalte']], `Men på lördagsmorgnarna händer något märkligt. När Astrid knyter på sig den gula kappan som hon hittade på vinden hos farmor, pirrar det i hela kroppen. Plötsligt orkar hon lyfta en bil, och när hon springer går det snabbare än vinden.
Ingen vet om det. Det är hennes hemliga identitet.`],
    ['rum', [['fig',300,215,1.1,1,'hjalte'],['stjarna',180,90,0.8]], `Astrid har bestämt tre regler för sig själv. Kraften får bara användas för att hjälpa andra. Hon måste vara hemma till middagen. Och ingen, absolut ingen, får veta vem som döljer sig bakom masken.
– Superhjälten Solstrålen, viskade hon till spegeln och kände sig både fånig och stolt på samma gång.`]
  ], fragor: [
    ['h','Hur gammal är Teo?','Tretton år','Fem år','Tio år'],
    ['h','När får Astrid sina superkrafter?','När hon tar på sig kappan på lördagarna','Varje kväll när hon somnar','När det regnar'],
    ['o','Vad är en hemlig identitet?','Att man döljer vem man egentligen är','Ett pass man visar på flygplatsen','Ett hemligt rum i ett hus']
  ]},
  { namn: 'Kattungen i eken', sidor: [
    ['villa', [['ek',300,200,1],['katt',318,72,0.5],['fig',220,222,1,0,'mormor']], `Den första lördagen i maj hördes ett ynkligt jamande över hela kvarteret. Grannens kattunge Pärla hade klättrat upp i den gamla eken och vågade inte ta sig ner. Fru Lind stod under trädet och vred sina händer.
– Hon har suttit där sedan i går kväll, sa hon. Brandkåren kan inte komma förrän i eftermiddag.`],
    ['villa', [['ek',300,200,1],['katt',318,72,0.5],['fig',282,108,0.6,0,'hjalte']], `Astrid smög bakom garaget, knöt på sig kappan och drog ner masken. Med ett enda språng tog hon sig upp till den första grenen. Sedan klättrade hon vidare, gren för gren, tills hon nådde den darrande kattungen.
– Lugn, lilla vän, viskade hon. Jag har dig.`],
    ['villa', [['fig',230,222,1,0,'hjalte'],['katt',240,170,0.45],['fig',320,222,1,1,'mormor']], `Fru Lind tittade häpet när en flicka i gul kappa landade mjukt på gräsmattan med Pärla i famnen.
– Vem är du? frågade hon.
– En vän, svarade Astrid och var försvunnen innan grannen hann blinka.`]
  ], fragor: [
    ['h','Varför kom inte brandkåren direkt?','De kunde inte komma förrän på eftermiddagen','De hittade inte huset','De var rädda för katter'],
    ['h','Var bytte Astrid om?','Bakom garaget','I badrummet','Uppe i trädet'],
    ['o','Fru Lind tittade häpet. Vad betyder häpet?','Väldigt förvånat','Väldigt argt','Väldigt trött']
  ]},
  { namn: 'Översvämningen', sidor: [
    ['ovader', [], `I juni regnade det i tre dygn utan uppehåll. Bäcken som rinner genom stan svällde till en brun, forsande flod, och på lördagsmorgonen började vattnet stiga upp över gatorna. Värst utsatt var det lilla biblioteket nere vid bron. Där fanns tusentals böcker som skulle förstöras om vattnet kom in.`],
    ['ovader', [['sandsack',205,182,1.2],['fig',290,190,0.9,1,'hjalte']], `Astrid susade fram genom regnet. Vid brandstationen låg hundratals sandsäckar som ingen hunnit flytta. En sandsäck väger nästan lika mycket som ett barn, men Astrid bar tio i taget. Hon byggde en lång mur framför bibliotekets dörr, säck för säck, medan vattnet steg.`],
    ['ovader', [['sandsack',205,182,1.2],['fig',120,190,0.9,0,'bibliotekarie']], `När vattnet till slut nådde muren stannade det. Innanför var golvet torrt och alla böckerna räddade.
– Sandsäckarna fungerar som en vall, förklarade bibliotekarien för en reporter. Sanden suger upp vatten och sluter tätt. Men vem som byggde muren så snabbt, det har vi ingen aning om.`]
  ], fragor: [
    ['h','Hur länge regnade det?','I tre dygn','En timme','Hela vintern'],
    ['h','Vilket hus räddade Astrid?','Biblioteket','Skolan','Brandstationen'],
    ['o','Vad är en översvämning?','När vatten stiger och täcker mark som brukar vara torr','När det blåser väldigt hårt','När snö smälter på taket']
  ]},
  { namn: 'Lo ser allt', sidor: [
    ['rum:natt', [['fig',280,215,1.1,1,'hjalte'],['fig',190,215,1.1,0,'lo']], `En lördag kom Astrid hem lite för sent. Hon smög in genom källardörren och skulle precis ta av sig kappan när hon hörde en liten röst bakom sig.
– Astrid? Varför har du en mask?
Det var Lo, i pyjamas, med nallen under armen och ögonen stora som tefat.`],
    ['rum:natt', [['fig',240,215,1.05,1,'astrid'],['fig',170,215,1.1,0,'lo']], `Astrid kände hur det hettade i kinderna. Hon kunde ljuga och säga att det var en maskeraddräkt. Men Lo tittade på henne med så mycket förtroende att hon inte stod ut.
– Kan du hålla en hemlighet? viskade hon. En riktigt stor?
Lo nickade så hårt att lockarna studsade.`],
    ['rum:natt', [['fig',200,215,1.05,1,'astrid'],['fig',140,215,1.1,0,'lo'],['fig',330,215,1,1,'teo']], `– Det är jag som är Solstrålen, sa Astrid tyst.
– Det visste jag väl, sa en röst från dörröppningen. Teo stod där med armarna i kors. Vem annars kommer hem med lera upp till knäna varje lördag?
Astrid stönade. Så mycket för den hemliga identiteten.`]
  ], fragor: [
    ['h','Vad hade Lo under armen?','En nalle','En katt','En bok'],
    ['h','Hur hade Teo listat ut hemligheten?','Astrid kom hem med lera upp till knäna varje lördag','Han hade läst hennes dagbok','Lo hade berättat det'],
    ['o','Lo tittade på Astrid med förtroende. Vad betyder förtroende?','Att man litar på någon','Att man är rädd för någon','Att man är arg på någon']
  ]},
  { namn: 'Hjältar hjälps åt', sidor: [
    ['tivoli', [['fig',80,222,0.9,0,'astrid'],['fig',130,222,0.9,0,'teo'],['fig',170,222,0.9,1,'lo']], `På midsommarafton var hela stan på tivoli i parken. Mitt i kvällen blev det plötsligt kolsvart. Strömmen hade gått, och pariserhjulet stannade med tolv vagnar fulla av människor högt uppe i luften.`],
    ['tivoli', [['fig',90,222,1,0,'hjalte'],['fig',150,222,0.95,1,'teo'],['fig',190,222,1,1,'lo']], `Astrid drog på sig masken bakom karusellen, men hon förstod genast att hon inte kunde klara allt ensam.
– Teo, du hittar elcentralen och visar vakterna var den är, sa hon. Lo, du tröstar de små barnen som gråter här nere. Jag tar hand om vagnarna.`],
    ['tivoli', [['fig',250,90,0.6,0,'hjalte'],['fig',80,222,0.95,0,'teo'],['fig',130,222,1,0,'lo'],['hjarta',130,120,0.6]], `Medan Astrid lyfte ner människor ur vagnarna, en efter en, fick Teo och elektrikern igång strömmen. Lo satt med tre gråtande småbarn och sjöng för dem.
– Det kallas samarbete, sa Teo när de cyklade hem genom den ljusa sommarnatten.
– Det kallas att vara syskon, sa Lo. Astrid höll med dem båda.`]
  ], fragor: [
    ['h','Varför stannade pariserhjulet?','Strömmen gick','Det började regna','En vagn gick sönder'],
    ['h','Vad gjorde Lo?','Tröstade de små barnen','Lyfte ner människor','Letade efter elcentralen'],
    ['o','Vad betyder samarbete?','Att man hjälps åt för att klara något','Att man tävlar mot varandra','Att man arbetar helt ensam']
  ]}
  ]
},
{
  id: 'matilda', niva: 'svar', titel: 'Matilda och djurens språk', ikon: '🦉', farg: '#8e5bb5',
  kort: 'Matilda kan förvandla sig till djur och prata med dem.',
  kapitel: [
  { namn: 'Den första förvandlingen', sidor: [
    ['tradgard', [['fig',200,215,1.1,0,'matilda'],['fagel',290,140,1.1,1,'bla'],['fagel',340,150,1,1]], `Matilda hade alltid tyckt att djur var lättare att förstå än människor. Hon kunde sitta i timmar i trädgården och titta på talgoxarna vid fågelbordet. En dag i april, när hon blundade och önskade att hon kunde flyga med dem, kände hon hur det kittlade i armarna.`],
    ['tradgard', [['ek',150,180,0.7],['fagel',120,95,1.6],['fagel',190,98,1.4,1,'bla']], `När hon öppnade ögonen var armarna borta. I stället hade hon vingar, täckta av mjuka, bruna fjädrar. Hon hade förvandlats till en sparv!
– Välkommen, sa en talgoxe på grenen bredvid. Du är den första människan som pratar fågelspråk.`],
    ['tradgard', [['fig',200,215,1.15,0,'matilda'],['stjarna',260,90,0.7]], `Det tog en vecka innan Matilda lärde sig att styra kraften. Hon behövde tänka tydligt på ett djur, blunda och räkna till tre. När hon ville bli människa igen räckte det att tänka på sitt eget namn.
Hon sydde en lila kappa och bestämde sig: förmågan skulle användas till att hjälpa djuren.`]
  ], fragor: [
    ['h','Vilket djur blev Matilda första gången?','En sparv','En katt','En fisk'],
    ['h','Hur blev hon människa igen?','Hon tänkte på sitt eget namn','Hon drack ett glas vatten','Hon sov en hel natt'],
    ['o','Vad är en förvandling?','När något ändrar form och blir något annat','När man flyttar till ett nytt hus','När man målar om ett rum']
  ]},
  { namn: 'Bina som inte hittade hem', sidor: [
    ['ang', [['bikupa',250,215,1.2],['fig',150,222,1,0,'biodlare'],['bi',300,130,0.9]], `Biodlaren Gunnar hade ett problem. Hans bin flög ut varje morgon men kom hem med nästan ingen nektar.
– Utan bin blir det inga äpplen och inga jordgubbar, suckade han. Bina pollinerar blommorna. De för pollen från blomma till blomma, så att det kan bli frukt och frö.`],
    ['ang', [['bi',150,120,2],['bi',260,150,1.5,1],['bi',320,90,1.1]], `Matilda förvandlade sig till ett bi och flög med svärmen. Inne i kupan såg hon hur ett bi dansade i en åtta och vickade på bakkroppen.
– Så berättar vi var blommorna finns, förklarade ett annat bi. Riktningen på dansen visar vägen, och hur länge vi vickar visar hur långt det är.`],
    ['ang', [['fig',130,222,1,0,'matilda'],['fig',230,222,1,1,'biodlare'],['bikupa',320,215,1],['bi',200,110,0.8]], `Problemet var att ängen närmast kupan hade klippts ner till en gräsmatta. Bina fick flyga flera kilometer för att hitta blommor.
Matilda berättade det för Gunnar, som bjöd in hela byn. Tillsammans sådde de en blomsteräng bakom kupan. När sommaren kom surrade det överallt.`]
  ], fragor: [
    ['h','Varför kom bina hem med så lite nektar?','Ängen hade klippts ner till en gräsmatta','Det var för kallt','Någon hade flyttat kupan'],
    ['h','Hur berättar bina var blommorna finns?','De dansar','De sjunger','De ritar kartor'],
    ['o','Vad betyder det att pollinera?','Att föra pollen mellan blommor så att det blir frukt och frö','Att vattna blommor','Att plocka blommor']
  ]},
  { namn: 'Räven vid hönshuset', sidor: [
    ['gard', [['fig',140,222,1,0,'bonde'],['hona',210,212,0.9],['hona',60,210,0.8,1]], `På gården vid skogsbrynet var bonden Olle orolig. Varje natt försökte någon ta sig in i hönshuset, och hönsen var så rädda att de hade slutat värpa.
– Det är räven, sa Olle. Jag måste nog jaga bort den för gott.`],
    ['nattskog', [['rav',230,212,1],['rav',290,212,0.9,1],['rav',330,214,0.45,1],['rav',360,214,0.45,1]], `Den kvällen förvandlade sig Matilda till en räv och smög in i skogen. Hon hittade en mager rävhona med ungar i en lya.
– Förr fanns det gott om sorkar och möss här, sa rävhonan trött. Men sedan de högg ner skogen på andra sidan ån har vi ingen mat. Vår livsmiljö är borta.`],
    ['gard', [['fig',120,222,1,0,'matilda'],['fig',180,222,1,1,'bonde'],['hona',220,212,0.8],['hona',90,212,0.7,1]], `Matilda berättade allt för Olle, utan att avslöja hur hon visste det. Olle byggde ett starkare staket med nät som gick ner i marken. Och han lät en gammal hage växa igen, så att sorkarna kom tillbaka.
Efter en månad värpte hönsen igen, och rävungarna var runda och nöjda.`]
  ], fragor: [
    ['h','Varför försökte räven ta sig in i hönshuset?','Hon och ungarna hade ingen mat','Hon tyckte om att skrämmas','Hon ville bo där'],
    ['h','Vad gjorde Olle till slut?','Byggde ett starkare staket och lät en hage växa igen','Jagade bort räven','Sålde alla höns'],
    ['o','Vad är en livsmiljö?','Platsen där ett djur bor och hittar mat','En sorts medicin','Ett zoo']
  ]},
  { namn: 'Sälungen i nätet', sidor: [
    ['strand', [['sal',230,200,1],['nat',225,200,0.6],['fig',120,222,1,0,'matilda']], `En morgon i augusti hörde Matilda ett gnyende nere vid klipporna. En liten sälunge låg och kämpade i vattenbrynet. Runt huvudet och framfenorna satt ett gammalt fisknät av plast hårt fasttrasslat.`],
    ['undervatten', [['sal',170,130,1.6],['fisk',300,90,0.9,1],['nat',320,215,1],['flaska',90,212,0.8]], `Matilda förvandlade sig till en säl och dök. Under ytan såg hon fler nät, plastpåsar och flaskor bland tången.
– Plast försvinner aldrig riktigt, sa en gammal säl. Den bryts bara ner till pyttesmå bitar, mikroplast, som fiskarna äter och som till slut hamnar i oss alla.`],
    ['strand', [['fig',90,222,1,0,'matilda'],['fig',160,222,0.95,0,'melvin'],['fig',220,222,0.95,1,'yasmin'],['sal',320,170,0.8,1]], `Med vassa sältänder gnagde Matilda sönder nätet, maska för maska, tills ungen kunde simma fritt. Sedan blev hon människa igen och samlade ihop allt skräp hon kunde bära.
Nästa helg ordnade hon en strandstädning med hela klassen. De fyllde fyrtio säckar.`]
  ], fragor: [
    ['h','Vad satt fast runt sälungen?','Ett gammalt fisknät av plast','Ett rep från en båt','Tång'],
    ['h','Hur många säckar fyllde klassen?','Fyrtio','Fyra','Fyrahundra'],
    ['o','Vad är mikroplast?','Pyttesmå bitar av plast','En liten leksak','En sorts fisk']
  ]},
  { namn: 'Ugglans stora möte', sidor: [
    ['nattskog', [['uggla',200,122,1.3]], `En kväll i september landade en berguv på Matildas fönsterbräda.
– Djuren i skogen vill träffa dig, hoade den. Kom till den stora granen när månen står högt.
Matilda förvandlade sig till en uggla. Med ögon som kunde se i nästan totalt mörker flög hon genom skogen.`],
    ['nattskog', [['uggla',180,122,1.1],['uggla',225,118,0.9,1],['rav',90,212,0.8],['igelkott',250,210,0.8],['hare',320,212,0.7,1,'brun']], `Under granen satt rävar, grävlingar, fladdermöss och igelkottar. Många av dem var nattaktiva, alltså vakna på natten och sovande på dagen.
– Du har hjälpt bina, räven och sälen, sa uven. Nu ber vi om en sak till. Berätta för människorna att vi behöver plats att leva på.`],
    ['ang', [['fig',200,222,1.1,0,'matilda'],['fagelholk',90,215,0.8],['bi',300,120,0.8],['uggla',330,190,0.6,1]], `Matilda höll ett tal i skolans aula. Hon berättade att alla arter behövs. När det finns många olika sorters djur och växter kallas det biologisk mångfald, sa hon.
Den hösten planterade skolan buskar och byggde holkar och insektshotell. Och ibland sitter det en uggla med lila fjädrar i skolgårdens ek.`]
  ], fragor: [
    ['h','Var skulle djuren träffas?','Vid den stora granen','Vid sjön','I skolan'],
    ['h','Vad bad djuren Matilda om?','Att berätta för människorna att djuren behöver plats','Att ge dem mat','Att bygga ett hus åt dem'],
    ['o','Vad betyder nattaktiv?','Vaken på natten och sover på dagen','Väldigt snabb','Rädd för mörkret']
  ]}
  ]
},

{
  id: 'marta', niva: 'svar', titel: 'Pysslaren Märta', ikon: '✂️', farg: '#ffc21a',
  kort: 'Märta klipper, limmar och lagar. Hon kan göra något fint av nästan vad som helst.',
  kapitel: [
  { namn: 'En holk till fåglarna', sidor: [
    ['pyssel', [['fig',200,215,1,0,'marta'],['sax',260,163,1],['tejp',130,163,0.8]], `Märta var en riktig pysslare. På hennes skrivbord fanns alltid saxar, limstift, tygbitar och tomma toarullar som väntade på att bli något nytt. Mamma brukade skämta om att Märta kunde förvandla soppåsen till en skattkista.
– Det kallas återbruk, svarade Märta allvarligt. Man tar tillvara på saker i stället för att slänga dem.`],
    ['pyssel', [['fig',130,215,1,0,'marta'],['fagelholk',250,163,0.9]], `En vårdag bestämde hon sig för att bygga en fågelholk av ett tomt mjölkpaket. Hon sköljde ur paketet noga, klippte ut ett runt ingångshål och stack in en pinne under hålet. Sedan målade hon holken röd och blå med vattenfast färg, så att den skulle tåla regn.`],
    ['tradgard', [['ek',150,180,0.7],['fagelholk',150,110,0.7],['fagel',178,58,0.8,1,'bla'],['fig',240,215,1,1,'marta']], `Hon satte upp holken i den gamla eken, högt nog för att katterna inte skulle nå den. I flera dagar hände ingenting. Men en morgon satt en blåmes på taket och spanade nyfiket in genom hålet. Märta höll andan.
– Välkommen hem, viskade hon.`]
  ], fragor: [
    ['h', 'Vad gjorde Märta holken av?', 'Ett tomt mjölkpaket', 'En gammal stövel', 'En glasburk'],
    ['h', 'Varför satte hon holken högt upp?', 'Så att katterna inte skulle nå den', 'Så att den syntes från gatan', 'För att det var varmare där'],
    ['o', 'Vad är återbruk?', 'Att ta tillvara på saker i stället för att slänga dem', 'Att köpa nya saker', 'Att bygga med lera']
  ]},
  { namn: 'Lillebrors bil', sidor: [
    ['vardagsrum', [['fig',140,215,0.85,0,'ebbe'],['leksaksbil',220,215,1.2,0,'trasig']], `Märtas lillebror Ville satt på golvet och snyftade. Hans favoritbil, den gröna med blinkande lampor, hade tappat ett hjul när han körde den nerför trappan.
– Den är förstörd, grät han. Den går aldrig att laga.`],
    ['pyssel', [['fig',120,215,1,0,'marta'],['leksaksbil',220,163,1.2,0,'trasig'],['tejp',290,163,0.8]], `Märta undersökte bilen noggrant. Hjulaxeln, den lilla metallpinnen som hjulen sitter på, hade lossnat ur sitt fäste. Hon förstärkte fästet med en droppe snabblim, lät det torka i tio minuter och tryckte sedan försiktigt tillbaka axeln.`],
    ['vardagsrum', [['fig',120,215,1,0,'marta'],['fig',200,215,0.85,1,'ebbe'],['leksaksbil',290,215,1.2],['hjarta',160,80,0.7]], `– Varsågod, sa hon och ställde bilen på golvet. Ville gav den en knuff, och den rullade tvärs över hela mattan.
– Du är en uppfinnare! jublade han.
– Inte riktigt, log Märta. Jag är en reparatör. Men det är nästan lika roligt.`]
  ], fragor: [
    ['h', 'Hur gick bilen sönder?', 'Ville körde den nerför trappan', 'Hunden tuggade på den', 'Den blev blöt i regnet'],
    ['h', 'Hur länge fick limmet torka?', 'Tio minuter', 'En vecka', 'En sekund'],
    ['o', 'Vad gör en reparatör?', 'Lagar saker som har gått sönder', 'Säljer bilar', 'Skriver böcker']
  ]},
  { namn: 'Ett kort till mormor', sidor: [
    ['pyssel', [['fig',130,215,1,0,'marta'],['kort',250,163,1.2]], `Mormor skulle fylla sjuttio, och Märta ville ge henne något som inte gick att köpa i en affär. Hon valde ett tjockt, gräddvitt papper och började skissa med blyerts. En skiss är en snabb och enkel teckning som man gör innan man bestämmer hur det färdiga ska se ut.`],
    ['kok', [['fig',150,215,1,0,'marta'],['fig',280,215,1,1,'mormor'],['kort',215,130,0.9]], `Efter fem skisser bestämde hon sig. Mitt på kortet klistrade hon ett hjärta av rött sammetspapper, och runt det ritade hon små bilder från sommarstugan: mormors röda båt, äppelträdet och katten Sigge. Inuti skrev hon med sin allra finaste handstil.`],
    ['kok', [['fig',150,215,1,0,'marta'],['fig',260,215,1,1,'mormor'],['hjarta',205,90,1]], `När mormor öppnade kortet blev hon tyst en lång stund. Sedan torkade hon en tår ur ögonvrån.
– Det här är den finaste present jag har fått, sa hon. Du har lagt ner både tid och tanke på den.
Kortet fick en hedersplats på kylskåpet.`]
  ], fragor: [
    ['h', 'Hur gammal fyllde mormor?', 'Sjuttio år', 'Femtio år', 'Hundra år'],
    ['h', 'Vad var hjärtat på kortet gjort av?', 'Rött sammetspapper', 'Tyg', 'Plast'],
    ['o', 'Vad är en skiss?', 'En snabb och enkel teckning man gör först', 'En sorts färg', 'Ett färdigt konstverk']
  ]},
  { namn: 'Draken som flyger', sidor: [
    ['pyssel', [['fig',130,215,1,0,'marta'],['pappersdrake',250,140,1]], `En blåsig septemberdag bestämde sig Märta för att bygga en drake. Hon gjorde ett kryss av två tunna bambupinnar, spände ett snöre runt kanterna och klädde stommen med silkespapper. Längst ner fäste hon en lång svans av knutna tygremsor.`],
    ['ang', [['pappersdrake',300,90,1],['snore',300,90,1,1],['fig',140,215,1,0,'marta'],['moln',100,50,0.8]], `Ute på ängen sprang hon mot vinden och släppte taget. Draken steg rakt upp, högre och högre, tills den bara var en liten rosa prick mot himlen.
– Vinden trycker underifrån och lyfter draken, förklarade hon för Ville. Svansen gör att den håller sig stadig och inte snurrar runt.`],
    ['ang', [['pappersdrake',290,80,0.9],['fig',150,215,1,0,'marta'],['fig',210,215,0.85,0,'ebbe']], `– Får jag hålla i snöret? bad Ville.
De turades om hela eftermiddagen. När vinden mojnade framåt kvällen singlade draken långsamt ner i gräset.
– I morgon bygger vi en till, sa Ville. En alldeles egen till mig.`]
  ], fragor: [
    ['h', 'Varför hade draken en lång svans?', 'Så att den höll sig stadig och inte snurrade', 'För att den skulle se ut som ett djur', 'För att den skulle bli tyngre'],
    ['h', 'Vad hände när vinden mojnade?', 'Draken singlade ner i gräset', 'Draken flög bort', 'Draken gick sönder'],
    ['o', 'Vinden mojnade. Vad betyder det?', 'Vinden blev svagare', 'Vinden blev starkare', 'Det började regna']
  ]},
  { namn: 'Pysselfesten', sidor: [
    ['pyssel', [['fig',90,215,0.95,0,'marta'],['fig',170,215,0.9,0,'signe'],['fig',250,215,0.9,1,'noor'],['fig',330,215,0.9,1,'elin']], `Till sin födelsedag bjöd Märta in tre kompisar på pysselkalas. Hon hade dukat bordet med kartong, guldpapper, pärlor och lim. Hon hade till och med skrivit en instruktion på en stor affisch, steg för steg.`],
    ['pyssel', [['fig',110,215,0.95,0,'marta'],['krona',200,163,1.2],['sax',260,163,1],['fig',320,215,0.9,1,'signe']], `– Först mäter ni runt huvudet med ett snöre, läste hon högt. Sedan klipper ni en kartongremsa som är lika lång och klipper uddar längs ena kanten. Till sist limmar ni ihop ändarna och dekorerar kronan.
Det blev genast full aktivitet runt bordet.`],
    ['vardagsrum', [['fig',90,215,0.95,0,'marta'],['krona',90,128,0.6],['fig',170,215,0.9,0,'signe'],['krona',170,135,0.55],['fig',250,215,0.9,1,'noor'],['krona',250,135,0.55]], `En timme senare hade alla en egen krona, och ingen var den andra lik.
– Det roligaste med att pyssla är inte att bli klar, sa Märta. Det är att göra det tillsammans och se vad alla hittar på.`]
  ], fragor: [
    ['h', 'Hur många kompisar bjöd Märta in?', 'Tre', 'En', 'Tjugo'],
    ['h', 'Vad skulle man göra först?', 'Mäta runt huvudet med ett snöre', 'Limma ihop ändarna', 'Måla kartongen'],
    ['o', 'Vad är en instruktion?', 'En beskrivning av hur man gör något, steg för steg', 'En sorts lim', 'En inbjudan till kalas']
  ]}
  ]
},{
  id: 'flaskposten', niva: 'svar', titel: 'Flaskposten', ikon: '🗺️', farg: '#3fb39a',
  kort: 'Siri och Ali hittar en skattkarta i en flaska på stranden.',
  kapitel: [
  { namn: 'Flaskan på stranden', sidor: [
    ['strand', [['barn',130,222,1,0,'siri'],['barn',200,222,0.9,1,'ali'],['snacka',330,222,0.8]], `Sommarlovet hos farmor brukade vara lugnt. Siri och Ali badade, fiskade krabbor och läste serietidningar i hängmattan. Men den här morgonen hittade Ali något ovanligt i strandkanten.`],
    ['strand', [['flaska',200,214,2],['barn',100,222,0.9,0,'siri'],['barn',310,222,0.85,1,'ali']], `Det var en grönaktig glasflaska med kork, halvt nedgrävd i sanden. Inuti låg ett hoprullat, gulnat papper. Siri pillade försiktigt ut det. Det var en handritad karta över en ö formad som en halvmåne, med ett kryss vid en ensam tall.`],
    ['strand', [['karta',200,200,2.2]], `Under kartan stod det med snirklig handstil:
”Till den som hittar detta: min skatt ligger gömd på Måsön. Hälsningar, Greta, 11 år.”
– Flaskpost! utbrast Siri. Någon har skickat ett meddelande med havet som brevbärare.`]
  ], fragor: [
    ['h','Vem hade skrivit meddelandet?','Greta, 11 år','Farmor','En sjörövare'],
    ['h','Vad var utmärkt med ett kryss på kartan?','En ensam tall','En fyr','En grotta'],
    ['o','Vad är flaskpost?','Ett meddelande i en flaska som havet för iväg','Brev som kommer med brevbäraren','En flaska med saft']
  ]},
  { namn: 'Farmors kompass', sidor: [
    ['stuga', [['farmor',300,216,1,1],['barn',110,216,0.85,0,'siri'],['barn',170,216,0.8,0,'ali'],['karta',240,175,0.8]], `Farmor studerade kartan länge genom sina läsglasögon.
– Måsön känner jag till. Den ligger öster om vår udde, sa hon. Men ute på fjärden är det lätt att tappa riktningen.`],
    ['stuga', [['kompass',240,140,1.5],['farmor',330,216,1,1],['barn',110,216,0.85,0,'siri']], `Hon tog fram en gammal kompass av mässing.
– Den röda nålen pekar alltid mot norr, eftersom den dras mot jordens magnetiska nordpol. Om norr är rakt fram har ni öster till höger.`],
    ['hav', [['bat',200,182,1.1,0,'tre'],['kompass',335,70,1]], `Barnen spände fast sina flytvästar, och farmor satte sig vid årorna. Siri höll kompassen och ropade ut riktningar, medan Ali spanade efter ön.`]
  ], fragor: [
    ['h','Åt vilket väderstreck från udden ligger Måsön?','Öster','Väster','Söder'],
    ['h','Vad gjorde Siri under båtturen?','Höll kompassen och ropade riktningar','Rodde båten','Fiskade'],
    ['o','Om norr är rakt fram, var är då öster?','Till höger','Till vänster','Bakom en']
  ]},
  { namn: 'På Måsön', sidor: [
    ['on', [['mas',90,60,0.9],['mas',140,40,0.7,1],['mas',320,55,0.8],['mas',250,80,0.6,1],['bat',330,180,0.5]], `När båten skrapade mot klipporna lyfte ett moln av skränande måsar. Ön var kal och karg, med låga enbuskar och grå lavar på stenarna.`],
    ['on', [['tall',215,108,1],['barn',170,114,0.5,0,'siri'],['barn',265,112,0.5,1,'ali'],['mas',320,55,0.8]], `Bara uppe på krönet stod en vindpinad tall, krokig efter många års hårda västanvindar.
– Kartan stämmer, sa Siri och jämförde formen på ön med teckningen.`],
    ['on', [['tall',215,108,1],['mas',90,60,0.9],['barn',265,112,0.55,1,'ali'],['plat',235,112,0.6]], `Ali grävde bland rötterna med en liten spade. Efter en stund slog spaden mot något hårt. Det var en rostig plåtask, inlindad i en bit vaxduk för att hålla vattnet borta.`]
  ], fragor: [
    ['h','Varför var tallen krokig?','Vinden hade blåst på den i många år','Någon hade böjt den med ett rep','Den var gjord av plast'],
    ['h','Vad hittade Ali bland rötterna?','En rostig plåtask','En kista full av guld','En till flaska'],
    ['o','Ön var karg. Vad betyder karg?','Mager, med lite växter','Full av blommor och frukt','Varm och fuktig']
  ]},
  { namn: 'Gretas skatt', sidor: [
    ['stuga', [['plat',200,200,2,0,'oppen']], `I asken låg tre glaskulor, ett vackert snäckskal, ett blekt fotografi av en flicka med flätor och ett brev: ”Den som hittar detta får gärna behålla skatten, men lova att lägga tillbaka något eget. Då är vi vänner, fast vi aldrig har träffats.”`],
    ['stuga', [['farmor',300,216,1,1],['barn',110,216,0.85,0,'siri'],['barn',170,216,0.8,0,'ali'],['plat',235,175,0.9,0,'oppen']], `Hemma i stugan räckte barnen fotot till farmor. Hon satte sig tungt på kökssoffan och var tyst en lång stund.
– Greta är mitt förnamn, sa hon till slut med darr på rösten. Jag kastade flaskan i havet för sextio år sedan. Jag trodde aldrig att någon skulle hitta den.`],
    ['on', [['tall',215,108,1],['plat',235,112,0.6,0,'oppen'],['barn',180,114,0.5,0,'siri'],['barn',270,112,0.5,1,'ali']], `Nästa dag rodde de tillbaka till Måsön och lade ner en teckning och ett brev från dem själva i asken.
– En skatt behöver inte vara gjord av guld, sa farmor. Den kan vara värdefull för att den bär på minnen.`]
  ], fragor: [
    ['h','Hur länge sedan var det farmor kastade flaskan?','Sextio år sedan','Förra sommaren','Tio år sedan'],
    ['h','Vad lade barnen ner i asken?','En teckning och ett brev','Farmors kompass','Pengar'],
    ['o','Varför var skatten värdefull fast den inte var av guld?','Den bar på minnen','Den gick att sälja dyrt','Den var magisk']
  ]},
  { namn: 'Ett svar från havet', sidor: [
    ['strand', [['barn',130,222,1,0,'siri'],['barn',200,222,0.9,1,'ali'],['flaska',290,110,0.8]], `Sommaren efter bestämde sig Siri och Ali för att skicka en egen flaskpost. De skrev ett brev om sig själva, ritade en karta över udden och skrev farmors adress längst ner. Sedan förseglade de flaskan med kork och vax och kastade den så långt ut de kunde.`],
    ['hav', [['flaska',200,150,1.4]], `– Vart tar den vägen nu? undrade Ali.
– Det bestämmer vinden och havsströmmarna, svarade farmor. En havsström är som en flod mitt i havet, där vattnet hela tiden rör sig åt samma håll. Den kan föra en flaska hundratals kilometer.
Veckor blev till månader, och barnen glömde nästan bort flaskan.`],
    ['stuga', [['brev',235,175,1.2],['farmor',320,216,1,1],['barn',110,216,0.85,0,'siri'],['barn',170,216,0.8,0,'ali']], `Men en dag i oktober låg ett kuvert med utländskt frimärke i farmors brevlåda. Det var från Elias, som bodde på en ö i Finland. ”Jag hittade er flaska när jag plockade bär vid stranden”, skrev han. ”Kan vi bli brevvänner?”
– Havet skiljer länder åt, sa farmor och log. Men det kan också föra människor samman.`]
  ], fragor: [
    ['h','Hur förseglade barnen flaskan?','Med kork och vax','Med tejp','Med en skruvkork'],
    ['h','Vad ville Elias?','Bli brevvänner','Få tillbaka skatten','Köpa farmors båt'],
    ['o','Vad är en havsström?','Vatten i havet som hela tiden rör sig åt samma håll','En stor våg vid stranden','En båt som går i tidtabell']
  ]}
  ]
},
{
  id: 'plupp', niva: 'svar', titel: 'Droppen Plupp reser runt', ikon: '💧', farg: '#4f8cff',
  kort: 'Följ med en vattendroppe från sjön, upp i molnen och ut i havet.',
  kapitel: [
  { namn: 'Upp ur sjön', sidor: [
    ['sjo', [['droppe',200,215,1,0,'glad']], `Plupp var en helt vanlig vattendroppe som bodde i en glittrande skogssjö, tillsammans med miljarder andra droppar. Om dagarna guppade Plupp i vågorna, och om nätterna låg sjön blank som en spegel.`],
    ['sjo', [['sol',330,48,1.2],['droppe',200,200,1,0,'glad']], `En het sommardag sken solen ovanligt starkt. Plupp kände hur värmen spred sig, och plötsligt började hela droppen skaka av energi. Till slut lossnade Plupp från vattenytan och steg rakt upp i luften.`],
    ['sjo', [['sol',330,48,1.1],['droppe',200,120,1.1,0,'anga'],['anga',150,150,1],['anga',250,160,1]], `Men nu syntes Plupp inte längre. Droppen hade förvandlats till osynlig vattenånga.
– Det här kallas avdunstning, ropade en annan droppe som också var på väg uppåt. När solen värmer vatten blir en del av det till ånga, som stiger mot himlen.`]
  ], fragor: [
    ['h','Hur såg Plupp ut som vattenånga?','Plupp var osynlig','Blå och glittrande','Vit som snö'],
    ['h','Vilken årstid var det när Plupp steg upp?','Sommar','Vinter','Höst'],
    ['o','Vad är avdunstning?','När vatten blir till ånga och stiger upp','När vatten blir till is','När det regnar']
  ]},
  { namn: 'Ett moln blir till', sidor: [
    ['himmel', [['droppe',200,150,1,0,'anga']], `Ju högre Plupp steg, desto kallare blev luften. Den osynliga ångan kyldes av, och Plupp blev en pytteliten vattendroppe igen.
– Det heter kondensation, förklarade en äldre droppe. När ånga blir kall förvandlas den tillbaka till vatten.`],
    ['himmel', [['droppe',120,140,0.7],['droppe',200,120,0.6,1],['droppe',270,150,0.65],['droppe',170,190,0.5,1],['droppe',240,200,0.55]], `Plupp klamrade sig fast vid ett dammkorn som svävade förbi. Runt omkring gjorde tusentals andra droppar likadant. Tillsammans bildade de ett fluffigt, vitt moln som långsamt drev österut med vinden.`],
    ['himmel', [['moln',200,140,1.6,0,'ansikte'],['droppe',80,200,0.5],['droppe',330,205,0.5,1]], `Fler och fler droppar anslöt sig. Molnet växte och blev allt mörkare och tyngre. Plupp kände sig trängd.
– Snart är vi för många, mumlade molnet. Då kan jag inte bära er längre.`]
  ], fragor: [
    ['h','Vad höll Plupp fast sig vid?','Ett dammkorn','En fågel','Ett flygplan'],
    ['h','Vad hände med molnet när fler droppar kom?','Det blev mörkare och tyngre','Det försvann','Det blev rosa'],
    ['o','Vad är kondensation?','När ånga blir kall och förvandlas till vatten igen','När vatten kokar','När snö smälter']
  ]},
  { namn: 'Regnet', sidor: [
    ['himmel', [['moln',200,140,1.6,0,'gra'],['regn',200,150,1]], `Till slut blev molnet så tungt att dropparna inte längre kunde sväva. Plupp slogs ihop med flera andra droppar och blev en stor, rund regndroppe.
– Nu faller vi! hojtade Plupp, och så störtade de mot marken.`],
    ['falt', [['moln',200,60,1.4,0,'gra'],['regn',200,95,1],['droppe',230,175,0.5,0,'glad']], `Regnet smattrade över en torr åker där bonden länge hade väntat på nederbörd. Plupp landade mjukt och sipprade ner genom den mörka jorden.`],
    ['falt', [['planta',150,215,1.4],['planta',260,215,1.1],['droppe',150,232,0.3,0,'glad']], `Där nere väntade fina, trådtunna rötter. En liten havreplanta sög upp Plupp och förde vattnet hela vägen upp till bladen.
– Tack, viskade plantan. Utan vatten kan jag inte växa.`]
  ], fragor: [
    ['h','Varför var bonden glad för regnet?','Åkern var torr','Bonden ville bada','Det var varmt ute'],
    ['h','Vilken sorts planta sög upp Plupp?','En havreplanta','En ros','En tall'],
    ['o','Vad betyder nederbörd?','Regn eller snö som faller från himlen','Ett hål i marken','Vind som blåser hårt']
  ]},
  { namn: 'Ut i havet', sidor: [
    ['kust', [['droppe',90,190,0.6,0,'glad']], `Plantan behöll inte allt vatten. En del av Plupps vänner fortsatte djupare ner och blev grundvatten, och några sipprade ut i en porlande bäck. Plupp följde med. Bäcken mynnade i en slingrande å, och ån rann i sin tur ut i havet.`],
    ['undervatten', [['droppe',200,140,1,0,'glad'],['fisk',110,100,0.9],['fisk',300,180,0.8,1],['fisk',320,90,0.7,1]], `Vattnet där smakade salt, och stim av silverglänsande fiskar svepte förbi. Plupp guppade länge omkring bland tång och snäckor.`],
    ['kust', [['sol',60,45,1],['droppe',300,165,0.9,0,'anga'],['anga',260,170,0.8]], `Till slut tittade Plupp upp mot himlen. Solen värmde igen.
– Det här är vattnets kretslopp, tänkte Plupp. Vattnet avdunstar, bildar moln, faller som regn och rinner tillbaka till havet. Resan tar aldrig slut.`]
  ], fragor: [
    ['h','Hur smakade vattnet i havet?','Salt','Sött','Som jordgubbar'],
    ['h','Vad blev en del av Plupps vänner nere i jorden?','Grundvatten','Is','Sand'],
    ['o','Bäcken mynnade i en å. Vad betyder mynnade?','Rann ut i','Tog slut i öknen','Frös till is']
  ]},
  { namn: 'Plupp fryser till is', sidor: [
    ['himmel', [['moln',200,100,1.4,0,'ansikte'],['snoflinga',200,210,1.4]], `Många resor senare befann sig Plupp i ett moln högt över ett snötäckt landskap. Luften var bitande kall. Plötsligt kände Plupp hur droppen stelnade och växte ut i sex spetsiga armar.
– Jag har blivit en snöflinga! När det är minusgrader fryser vattnet till is i stället för att bli regn.`],
    ['vintersjo', [['snoflinga',200,150,1.2],['barn',110,200,0.8,0,'siri'],['barn',300,205,0.8,1,'ali']], `Plupp singlade ner och landade på en frusen sjö där barn åkte skridskor.
– Vatten fryser vid noll grader, sa en gammal snöflinga bredvid. Det kallas fryspunkten. Under isen finns det fortfarande flytande vatten, där fiskarna simmar runt.`],
    ['sjo', [['sol',330,48,1.1],['droppe',200,215,1,0,'glad']], `När våren kom smälte isen, och Plupp blev en vanlig vattendroppe igen.
– Tänk att jag har varit fast is, flytande vatten och osynlig gas, sa Plupp förundrat. Det är samma vatten hela tiden, bara i olika former.
Och högt där uppe väntade redan nästa moln.`]
  ], fragor: [
    ['h','Hur många armar fick snöflingan?','Sex','Fyra','Åtta'],
    ['h','Var simmar fiskarna på vintern?','I det flytande vattnet under isen','Ovanpå isen','Uppe i molnen'],
    ['o','Vad är fryspunkten?','Temperaturen där vatten blir is, noll grader','Ett ställe där man köper glass','Den kallaste dagen på året']
  ]}
  ]
}
];
