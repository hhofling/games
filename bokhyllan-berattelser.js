/* Bokhyllan: berättelser, kapitel och frågor.
   Alla berättelser är egna. Varje kapitel har en bild (bakgrund + saker)
   och två versioner: latt (enkla ord, visas med stora bokstäver) och svar.
   Fråga: [typ, fråga, rätt svar, fel svar, fel svar]
     typ 'h' = handling (vad hände), 'o' = ord eller begrepp ur texten.
   Text: varje rad blir ett stycke. Rader som börjar med "– " är repliker.
   Bildsaker: [namn, x, y, storlek, spegla] där x,y är mitten/nederkanten
   i en bild som är 400 x 240. */
window.BOCKER = [
{
  id: 'ruffa', titel: 'Räven Ruffa och snön', ikon: '🦊', farg: '#ff9a4d',
  kort: 'En räv hjälper sina vänner i den första vinterstormen.',
  kapitel: [
  {
    namn: 'Den första snön',
    bild: { bg: 'vinter', saker: [['lya',70,200,1],['rav',120,205,1],['ekorre',250,200,0.9,1],['notter',285,203,0.8],['lovhog',340,205,1],['igelkott',340,196,0.8],['snofall']] },
    latt: {
      text: `Räven Ruffa bor i skogen.
En morgon tittar hon ut ur sin håla. Allt är vitt! Det har snöat.
Ekorren Pippi springer förbi med en nöt i munnen.
– Vart ska du? frågar Ruffa.
– Jag gömmer nötter, säger Pippi. Då har jag mat när det är kallt.
Under en hög med löv sitter igelkotten Tagg. Han gäspar.
– Jag är så trött, säger Tagg. Nu ska jag sova hela vintern.`,
      fragor: [
        ['h','Vad hade hänt när Ruffa tittade ut?','Det hade snöat','Det regnade','Det var sommar'],
        ['h','Varför gömmer Pippi nötter?','För att ha mat när det är kallt','För att leka med dem','För att ge dem till Ruffa'],
        ['o','Ruffa tittar ut ur sin håla. Vad är en håla?','Ett hål där ett djur bor','En sorts mat','En stor sten']
      ]
    },
    svar: {
      text: `Räven Ruffa vaknade av att det var ovanligt tyst i skogen. När hon stack ut nosen ur lyan såg hon att marken hade blivit alldeles vit. Natten hade bjudit på årets första snö, och flingorna singlade fortfarande ner mellan granarna.
Ekorren Pippi kilade förbi med kinderna fulla av hasselnötter.
– Vad har du så bråttom för? undrade Ruffa.
– Jag fyller på mitt förråd, svarade Pippi andfått. Snart blir det svårt att hitta mat, och då vill jag ha nötter gömda i ihåliga träd och under stubbar.
Under en hög med torra löv låg igelkotten Tagg och gäspade stort.
– Jag ska gå i ide nu, mumlade han. Vi ses i vår, Ruffa. Väck mig inte!`,
      fragor: [
        ['h','Vad var det som väckte Ruffa?','Att det var ovanligt tyst i skogen','Att Pippi ropade på henne','Att det åskade'],
        ['h','Var gömmer Pippi sina nötter?','I ihåliga träd och under stubbar','Under isen på sjön','Inne i Ruffas lya'],
        ['o','Tagg ska gå i ide. Vad betyder det?','Att sova hela vintern','Att ta en lång promenad','Att flytta till ett varmare land']
      ]
    }
  },
  {
    namn: 'Pippis förråd',
    bild: { bg: 'vinter', saker: [['stubbe',250,208,1.1],['notter',250,214,0.9],['rav',190,210,1.1],['ekorre',320,150,0.8,1],['snofall']] },
    latt: {
      text: `Det snöar hela natten. På morgonen är Pippi ledsen.
– Jag hittar inte mina nötter! Snön har täckt allt.
– Jag kan hjälpa dig, säger Ruffa. Min nos är bra på att lukta.
Ruffa nosar i snön. Hon nosar och nosar.
Vid en gammal stubbe stannar hon. Hon gräver med tassarna. Där är nötterna!
– Tack, Ruffa! säger Pippi. Du är bäst.`,
      fragor: [
        ['h','Varför är Pippi ledsen?','Hon hittar inte sina nötter','Hon har ont i tassen','Hon fryser om svansen'],
        ['h','Hur hittar Ruffa nötterna?','Hon luktar med nosen','Hon lyser med en lampa','Hon frågar en fågel'],
        ['o','Nötterna ligger vid en stubbe. Vad är en stubbe?','Det som är kvar när ett träd har sågats ner','En sorts fågel','En liten sjö']
      ]
    },
    svar: {
      text: `Under natten blåste det upp till snöstorm. Vinden ven mellan stammarna, och yrsnön lade sig i höga drivor. När morgonen kom satt Pippi på en gren och såg alldeles förtvivlad ut.
– Jag hittar inte ett enda av mina gömställen, snyftade hon. Allt ser likadant ut under snön.
Ruffa tänkte efter. Rävar har ett väldigt gott luktsinne, och hon visste att hon kunde känna dofter som andra djur inte märkte.
– Låt mig försöka, sa hon och började nosa längs marken.
Hon gick i sicksack mellan träden tills hon plötsligt stannade vid en murken stubbe. Hon grävde ivrigt med framtassarna, och där, djupt under snön, låg en hel hög med hasselnötter.
– Du är ett geni! jublade Pippi.`,
      fragor: [
        ['h','Varför hittade Pippi inte sina gömställen?','Snön gjorde att allt såg likadant ut','Någon hade ätit upp nötterna','Hon hade glömt att gömma några'],
        ['h','Var låg nötterna?','Under snön vid en murken stubbe','I Ruffas lya','Högt upp i en gran'],
        ['o','Pippi såg förtvivlad ut. Vad betyder förtvivlad?','Väldigt ledsen och utan hopp','Väldigt glad och uppspelt','Väldigt hungrig']
      ]
    }
  },
  {
    namn: 'Spåren i snön',
    bild: { bg: 'vinter', saker: [['spar',150,222,1],['rav',80,208,0.9],['ekorre',125,206,0.6],['buske',300,206,1.2],['hare',290,206,0.75,1],['snofall']] },
    latt: {
      text: `Ruffa och Pippi ser spår i snön. Två små spår och två långa spår.
– Vem har gått här? undrar Pippi.
De följer spåren. Bakom en buske sitter en liten hare. Den är vit som snön.
– Jag heter Hopp, säger haren. Jag har gått vilse. Jag vill hem till min mamma.
– Vi hjälper dig, säger Ruffa.`,
      fragor: [
        ['h','Vem hittar de bakom busken?','En liten hare','En stor björn','En katt'],
        ['h','Vad vill Hopp?','Komma hem till sin mamma','Äta nötter','Bygga en snögubbe'],
        ['o','Hopp har gått vilse. Vad betyder det?','Hopp hittar inte hem','Hopp har gått väldigt fort','Hopp har somnat']
      ]
    },
    svar: {
      text: `Vid lunchtid fick Ruffa syn på ett märkligt mönster i snön: två små avtryck bredvid varandra och två långa avtryck framför dem. Mönstret upprepades gång på gång och försvann in bland träden.
– Det är harspår, förklarade Ruffa. Harar skuttar, så bakbenen landar framför frambenen.
Spåren ledde fram till en enbuske. Först såg de ingenting, men sedan rörde sig något. Det var en liten hare, så vit att den nästan försvann mot snön.
– Harar byter päls på hösten, viskade Ruffa till Pippi. Den vita vinterpälsen är ett kamouflage som gör dem svåra att upptäcka.
Haren darrade.
– Jag heter Hopp, pep den. Jag kom bort från min mamma i stormen i natt.`,
      fragor: [
        ['h','Varför var haren svår att se?','Den var lika vit som snön','Den gömde sig i ett hål','Det var mörkt ute'],
        ['h','När kom Hopp bort från sin mamma?','I stormen under natten','När den jagade en fjäril','Mitt i sommaren'],
        ['o','Vad är kamouflage?','Färg eller mönster som gör att man smälter in','En sorts varm vinterjacka','Ett sätt att springa fort']
      ]
    }
  },
  {
    namn: 'Hem till mamma',
    bild: { bg: 'vinterkulle', saker: [['hare',290,128,1.05,1],['hare',255,132,0.65],['rav',150,200,0.9],['ekorre',105,196,0.6],['notter',200,204,0.8],['snofall']] },
    latt: {
      text: `Ruffa nosar igen.
– Jag känner lukten av en hare. Den kommer från kullen!
De går upp på kullen. Där står en stor hare. Det är mamma!
Mamma hare blir rädd när hon ser Ruffa.
– Var inte rädd, säger Hopp. Ruffa är snäll. Hon har hjälpt mig.
Mamma hare kramar Hopp.
– Tack, Ruffa! säger hon.
På kvällen äter alla nötter tillsammans. Och Tagg? Han sover fortfarande.`,
      fragor: [
        ['h','Var står Hopps mamma?','Uppe på kullen','Nere vid sjön','Inne i Ruffas håla'],
        ['h','Varför blir mamma hare rädd?','Hon ser en räv','Det åskar','Hon hör en bil'],
        ['o','De går upp på en kulle. Vad är en kulle?','En liten backe','En stor sjö','En sorts nöt']
      ]
    },
    svar: {
      text: `Ruffa lyfte nosen mot vinden och vädrade.
– Där borta, sa hon. Jag känner doften av en vuxen hare uppe på kullen.
När hare-mamman fick syn på räven stelnade hon av skräck. Harar och rävar brukar ju inte vara vänner. Ruffa satte sig försiktigt ner i snön och höll sig alldeles stilla, för att visa att hon inte tänkte jaga.
– Mamma, Ruffa är min vän! ropade Hopp och skuttade fram. Hon och Pippi har letat efter dig hela dagen.
Hare-mamman andades ut och tryckte Hopp intill sig.
– Jag är så tacksam, sa hon tyst. Det var modigt av er.
Den kvällen delade Pippi generöst med sig av sitt förråd, och alla åt nötter under granarna. Och igelkotten Tagg? Han låg kvar i sitt ide och snarkade, helt ovetande om hela äventyret.`,
      fragor: [
        ['h','Vad gjorde Ruffa för att hare-mamman inte skulle vara rädd?','Hon satte sig alldeles stilla i snön','Hon sprang därifrån','Hon gömde sig bakom ett träd'],
        ['h','Vad gjorde Tagg i slutet av berättelsen?','Han sov kvar i sitt ide','Han åt nötter med de andra','Han letade efter Hopp'],
        ['o','Hare-mamman var tacksam. Vad betyder tacksam?','Glad över att någon har hjälpt en','Arg och sur','Trött och sömnig']
      ]
    }
  }
  ]
},
{
  id: 'bult', titel: 'Molly och robothunden Bult', ikon: '🤖', farg: '#5aa9e6',
  kort: 'Molly och morfar bygger en robothund. Sen springer den bort!',
  kapitel: [
  {
    namn: 'Bult vaknar',
    bild: { bg: 'verkstad', saker: [['morfar',95,215,1],['flicka',300,215,0.95,1],['robothund',200,196,1],['batteri',235,140,0.8]] },
    latt: {
      text: `Molly är hos morfar. Morfar har en verkstad full av skruvar och sladdar.
– Ska vi bygga något? frågar morfar.
De bygger en hund av gamla saker. Kroppen är en burk. Benen är rör.
Till sist sätter Molly i ett batteri. Klick!
Hunden blinkar med sina lampögon.
– Vov! säger den.
– Du ska heta Bult, säger Molly.`,
      fragor: [
        ['h','Vem bygger Molly hunden med?','Morfar','Mamma','En kompis'],
        ['h','Vad sätter Molly i hunden sist?','Ett batteri','En nöt','En sko'],
        ['o','Morfar har en verkstad. Vad är en verkstad?','Ett rum där man bygger och lagar saker','En affär med godis','Ett sorts tåg']
      ]
    },
    svar: {
      text: `Molly tillbringade höstlovet hos morfar, som hade en verkstad full av kugghjul, skruvar och trassliga sladdar.
– Ska vi konstruera något tillsammans? föreslog han.
Efter en hel dags skruvande stod där en hund byggd av återvunnet skrot. Kroppen var en gammal kakburk, benen var kopparrör och svansen var en böjd antenn.
– Den behöver energi också, sa morfar och räckte henne ett batteri.
Molly tryckte in det i luckan på hundens rygg. Det surrade till, och två runda lampögon tändes. Hunden viftade med antennsvansen och sa ett metalliskt ”vov”.
– Välkommen till världen, Bult, viskade Molly.`,
      fragor: [
        ['h','Vad var Bults kropp gjord av?','En gammal kakburk','En pappkartong','En hink'],
        ['h','Vad var Bults svans?','En böjd antenn','Ett rep','En sked'],
        ['o','Bult var byggd av återvunnet skrot. Vad betyder återvunnet?','Något gammalt som används igen','Något helt nytt från affären','Något som har gått sönder för alltid']
      ]
    }
  },
  {
    namn: 'Bult springer bort',
    bild: { bg: 'stad', saker: [['duva',300,120,1],['robothund',230,214,0.75,1],['buss',80,214,0.9],['flicka',360,216,0.6,1]] },
    latt: {
      text: `Nästa dag är dörren öppen. En duva landar på trappan.
– Vov! säger Bult och springer efter duvan.
– Stanna, Bult! ropar Molly.
Men Bult springer ut på gatan. Han springer förbi bilar och bussar. Snart är han borta.
Molly och morfar tar på sig jackorna.
– Vi måste hitta honom!`,
      fragor: [
        ['h','Varför springer Bult ut?','Han jagar en duva','Han vill köpa glass','Han är rädd för morfar'],
        ['h','Vad gör Molly och morfar sen?','De går ut och letar','De går och lägger sig','De bygger en ny hund'],
        ['o','Bult jagar en duva. Vad är en duva?','En fågel','En fisk','En bil']
      ]
    },
    svar: {
      text: `Nästa morgon hade Bult upptäckt en duva som trippade omkring på trappan utanför. Hans sensorer blinkade ivrigt, och innan någon hann reagera rusade han ut genom dörren, som någon hade glömt att stänga.
– Bult, kom tillbaka! skrek Molly.
Men den lilla robothunden var redan ute på trottoaren. Han slingrade sig mellan cyklar, barnvagnar och bussar och försvann runt hörnet i den myllrande staden.
– Hans batteri räcker bara några timmar, sa morfar oroligt. Sedan stannar han, och då kan vem som helst plocka upp honom.
De drog på sig jackorna och skyndade ut.`,
      fragor: [
        ['h','Varför var morfar orolig?','Batteriet räckte bara några timmar','Bult var rädd för bilar','Det började regna'],
        ['h','Hur kom Bult ut?','Genom en dörr som stod öppen','Genom ett fönster','Genom skorstenen'],
        ['o','Staden var myllrande. Vad betyder myllrande?','Full av rörelse och folk','Helt tom och tyst','Mörk och läskig']
      ]
    }
  },
  {
    namn: 'Ledtrådar på kartan',
    bild: { bg: 'stad', saker: [['flicka',150,216,1],['morfar',95,216,0.95],['karta',240,150,1.3],['bagare',340,216,0.9,1]] },
    latt: {
      text: `Molly tar fram en karta.
– Vi letar här, säger hon och pekar.
De frågar en bagare.
– Ja, en hund av metall sprang förbi. Den sprang mot parken!
De frågar en flicka med en cykel.
– Jag såg den vid dammen!
Nu vet Molly var Bult är.`,
      fragor: [
        ['h','Vad tar Molly fram?','En karta','En korv','En boll'],
        ['h','Åt vilket håll sprang Bult?','Mot parken','Mot havet','Hem till morfar'],
        ['o','De frågar en bagare. Vad gör en bagare?','Bakar bröd','Kör buss','Lagar tänder']
      ]
    },
    svar: {
      text: `Molly vecklade ut en karta över stadsdelen.
– Om vi frågar folk kan vi rita in var Bult har synts, föreslog hon.
Bagaren på hörnet hade sett något blänkande rusa förbi mot norr. En brevbärare hade hört ett konstigt ”vov” vid torget. En flicka med cykel hade sett en burk med ben vid parkens grind.
Molly ritade små kryss på kartan. När hon drog ett streck mellan kryssen pekade det rakt mot stadsparken.
– Det är som ett pussel, sa morfar imponerat. Du använder ledtrådar för att dra en slutsats.`,
      fragor: [
        ['h','Vad ritade Molly på kartan?','Kryss där Bult hade synts','En bild av Bult','Vägen hem till morfar'],
        ['h','Vem hade hört ett konstigt ”vov” vid torget?','En brevbärare','Bagaren','En polis'],
        ['o','Vad betyder det att dra en slutsats?','Att lista ut något med hjälp av ledtrådar','Att dra i ett rep','Att rita ett långt streck']
      ]
    }
  },
  {
    namn: 'Kraft från solen',
    bild: { bg: 'park', saker: [['sol',340,45,1],['robothund',200,190,0.9,0,'solcell'],['flicka',120,214,0.95],['morfar',290,214,0.95,1],['anka',80,170,0.7]] },
    latt: {
      text: `I parken, vid dammen, ligger Bult. Hans ögon lyser svagt.
– Batteriet är nästan slut, säger morfar.
Molly bär hem Bult. Morfar sätter en solpanel på hans rygg.
– Nu får han kraft från solen, säger morfar.
Bult blinkar.
– Vov!
Molly kramar honom.
– Spring inte bort igen!`,
      fragor: [
        ['h','Var hittar de Bult?','Vid dammen i parken','Uppe på ett tak','Inne i en buss'],
        ['h','Vad sätter morfar på Bults rygg?','En solpanel','En hatt','En väska'],
        ['o','Var får Bult kraft ifrån nu?','Från solen','Från regnet','Från snön']
      ]
    },
    svar: {
      text: `Vid dammen i parken låg Bult orörlig bland vassen. Hans lampögon lyste bara svagt, som två trötta ficklampor.
– Batteriet är nästan urladdat, konstaterade morfar.
Molly bar hem honom i famnen. I verkstaden monterade morfar en liten solcell på Bults rygg.
– En solcell gör om solljus till elektricitet, förklarade han. Så länge solen skiner kan Bult ladda sig själv.
Nästa morgon ställde sig Bult i fönstret och sträckte på sig i solskenet. Snart lyste ögonen klart igen.
– Lova att aldrig rymma igen, sa Molly.
Bult viftade med antennen. Det tolkade hon som ett ja.`,
      fragor: [
        ['h','Hur såg Bults ögon ut när de hittade honom?','De lyste bara svagt','De blinkade rött','De lyste starkare än någonsin'],
        ['h','Vad gjorde Bult nästa morgon?','Ställde sig i solen vid fönstret','Sprang till parken igen','Sov i sin korg'],
        ['o','Vad gör en solcell?','Gör om solljus till elektricitet','Gör vatten varmt','Får det att regna']
      ]
    }
  }
  ]
},
{
  id: 'flaskposten', titel: 'Flaskposten', ikon: '🗺️', farg: '#3fb39a',
  kort: 'Siri och Ali hittar en skattkarta i en flaska på stranden.',
  kapitel: [
  {
    namn: 'Flaskan på stranden',
    bild: { bg: 'strand', saker: [['barn',120,222,1,0,'siri'],['barn',200,222,0.9,1,'ali'],['flaska',275,214,1],['snacka',330,222,0.8]] },
    latt: {
      text: `Siri och Ali är vid havet. Vågorna rullar in.
– Titta! säger Ali. Något glittrar i sanden.
Det är en flaska. Inne i flaskan finns ett papper. Siri drar ut det.
Det är en karta! Där står det: MIN SKATT FINNS PÅ MÅSÖN.
– En skattkarta! ropar Ali.`,
      fragor: [
        ['h','Var hittar barnen flaskan?','I sanden vid havet','I skogen','Under sängen'],
        ['h','Vad finns i flaskan?','En karta','Saft','En fisk'],
        ['o','Vad är en skatt?','Något fint och värdefullt som någon har gömt','En sorts katt','En stor båt']
      ]
    },
    svar: {
      text: `Sommarlovet hos farmor brukade vara lugnt, men den här morgonen hittade Ali något ovanligt i strandkanten: en grönaktig glasflaska med kork, halvt nedgrävd i sanden.
Inuti låg ett hoprullat, gulnat papper. Siri pillade försiktigt ut det. Det var en handritad karta över en ö formad som en halvmåne, med ett kryss vid en ensam tall. Under stod det med snirklig handstil:
”Till den som hittar detta: min skatt ligger gömd på Måsön. Hälsningar, Greta, 11 år.”
– Flaskpost! utbrast Siri. Någon har skickat ett meddelande med havet som brevbärare.`,
      fragor: [
        ['h','Vem hade skrivit meddelandet?','Greta, 11 år','Farmor','En sjörövare'],
        ['h','Vad var utmärkt med ett kryss på kartan?','En ensam tall','En fyr','En grotta'],
        ['o','Vad är flaskpost?','Ett meddelande i en flaska som havet för iväg','Brev som kommer med brevbäraren','En flaska med saft']
      ]
    }
  },
  {
    namn: 'Farmors kompass',
    bild: { bg: 'hav', saker: [['bat',200,182,1.1,0,'tre'],['kompass',335,70,1]] },
    latt: {
      text: `Siri och Ali visar kartan för farmor.
– Måsön ligger där borta, säger farmor och pekar.
Hon ger dem en kompass.
– Nålen pekar alltid mot norr, säger hon. Måsön ligger mot öster.
Alla tar på sig flytvästar. Sedan ror de ut med farmors båt. Plask, plask, säger årorna.`,
      fragor: [
        ['h','Vem ger barnen en kompass?','Farmor','En fiskare','Greta'],
        ['h','Hur tar de sig till Måsön?','De ror en båt','De simmar','De flyger'],
        ['o','Varför har man flytväst i en båt?','Så att man flyter om man ramlar i vattnet','Så att man håller sig torr','För att den är fin']
      ]
    },
    svar: {
      text: `Farmor studerade kartan länge genom sina läsglasögon.
– Måsön känner jag till. Den ligger öster om vår udde, sa hon. Men ute på fjärden är det lätt att tappa riktningen.
Hon tog fram en gammal kompass av mässing.
– Den röda nålen pekar alltid mot norr, eftersom den dras mot jordens magnetiska nordpol. Om norr är rakt fram har ni öster till höger.
Barnen spände fast sina flytvästar, och farmor satte sig vid årorna. Siri höll kompassen och ropade ut riktningar, medan Ali spanade efter ön.`,
      fragor: [
        ['h','Åt vilket väderstreck från udden ligger Måsön?','Öster','Väster','Söder'],
        ['h','Vad gjorde Siri under båtturen?','Höll kompassen och ropade riktningar','Rodde båten','Fiskade'],
        ['o','Om norr är rakt fram, var är då öster?','Till höger','Till vänster','Bakom en']
      ]
    }
  },
  {
    namn: 'På Måsön',
    bild: { bg: 'on', saker: [['tall',215,108,1],['mas',90,60,0.9],['mas',140,40,0.7,1],['mas',320,55,0.8],['barn',265,112,0.55,1,'ali'],['plat',235,112,0.6]] },
    latt: {
      text: `Båten kommer fram till Måsön. Det är fullt av måsar.
– Kri, kri! skriker måsarna.
Siri tittar på kartan.
– Vi letar efter en tall som står ensam.
Där! Högst upp på ön står en tall.
Ali gräver vid trädet. Han hittar en burk av plåt. Den är rostig och gammal.`,
      fragor: [
        ['h','Vilka fåglar finns på ön?','Måsar','Ugglor','Pingviner'],
        ['h','Var gräver Ali?','Vid tallen','I sanden vid båten','Under en sten i vattnet'],
        ['o','Burken är rostig. Vad är rost?','Något brunt som kommer på järn när det blir blött','En sorts blomma','Ett slags bröd']
      ]
    },
    svar: {
      text: `När båten skrapade mot klipporna lyfte ett moln av skränande måsar. Ön var kal och karg, med låga enbuskar och grå lavar på stenarna. Bara uppe på krönet stod en vindpinad tall, krokig efter många års hårda västanvindar.
– Kartan stämmer, sa Siri och jämförde formen på ön med teckningen.
Ali grävde bland rötterna med en liten spade. Efter en stund slog spaden mot något hårt. Det var en rostig plåtask, inlindad i en bit vaxduk för att hålla vattnet borta.`,
      fragor: [
        ['h','Varför var tallen krokig?','Vinden hade blåst på den i många år','Någon hade böjt den med ett rep','Den var gjord av plast'],
        ['h','Vad hittade Ali bland rötterna?','En rostig plåtask','En kista full av guld','En till flaska'],
        ['o','Ön var karg. Vad betyder karg?','Mager, med lite växter','Full av blommor och frukt','Varm och fuktig']
      ]
    }
  },
  {
    namn: 'Gretas skatt',
    bild: { bg: 'stuga', saker: [['farmor',300,216,1,1],['barn',110,216,0.85,0,'siri'],['barn',170,216,0.8,0,'ali'],['plat',235,175,0.9,0,'oppen']] },
    latt: {
      text: `Ali öppnar burken. Där finns kulor, ett snäckskal och ett foto av en flicka.
Det finns ett brev också. Där står det: NU ÄR VI VÄNNER.
Barnen ror hem och visar farmor. Farmor tittar på fotot. Hon börjar skratta.
– Det är ju jag! Jag heter Greta. Jag gömde skatten när jag var liten.
– Farmor! Du är Greta! ropar Siri.`,
      fragor: [
        ['h','Vem är Greta?','Farmor','Siris kompis','En mås'],
        ['h','Vad finns i burken?','Kulor, ett snäckskal och ett foto','Guld och pengar','Godis'],
        ['o','Vad är ett snäckskal?','Skalet som en snäcka bor i','En sorts sko','En kaka']
      ]
    },
    svar: {
      text: `I asken låg tre glaskulor, ett vackert snäckskal, ett blekt fotografi av en flicka med flätor och ett brev: ”Den som hittar detta får gärna behålla skatten, men lova att lägga tillbaka något eget. Då är vi vänner, fast vi aldrig har träffats.”
Hemma i stugan räckte barnen fotot till farmor. Hon satte sig tungt på kökssoffan och var tyst en lång stund.
– Greta är mitt förnamn, sa hon till slut med darr på rösten. Jag kastade flaskan i havet för sextio år sedan. Jag trodde aldrig att någon skulle hitta den.
Nästa dag rodde de tillbaka till Måsön och lade ner en teckning och ett brev från dem själva i asken.
– En skatt behöver inte vara gjord av guld, sa farmor. Den kan vara värdefull för att den bär på minnen.`,
      fragor: [
        ['h','Hur länge sedan var det farmor kastade flaskan i havet?','Sextio år sedan','Förra sommaren','Tio år sedan'],
        ['h','Vad lade barnen ner i asken?','En teckning och ett brev','Farmors kompass','Pengar'],
        ['o','Varför var skatten värdefull fast den inte var av guld?','Den bar på minnen','Den gick att sälja dyrt','Den var magisk']
      ]
    }
  }
  ]
},
{
  id: 'plupp', titel: 'Droppen Plupp reser runt', ikon: '💧', farg: '#4f8cff',
  kort: 'Följ med en vattendroppe från sjön, upp i molnen och ut i havet.',
  kapitel: [
  {
    namn: 'Upp ur sjön',
    bild: { bg: 'sjo', saker: [['sol',330,48,1.1],['droppe',200,120,1.1,0,'anga'],['anga',150,150,1],['anga',250,160,1]] },
    latt: {
      text: `Plupp är en liten vattendroppe. Plupp bor i en sjö.
En dag skiner solen varmt. Plupp blir varmare och varmare.
Plötsligt blir Plupp lätt som en fjäder. Plupp svävar upp i luften!
– Jag flyger! ropar Plupp.
När vatten blir varmt och flyger upp i luften heter det att vattnet avdunstar.`,
      fragor: [
        ['h','Var bor Plupp först?','I en sjö','I ett glas','I ett moln'],
        ['h','Vad gör att Plupp svävar upp?','Solen värmer','Vinden blåser','En fågel bär Plupp'],
        ['o','Vad heter det när vatten blir varmt och flyger upp i luften?','Det avdunstar','Det fryser','Det smälter']
      ]
    },
    svar: {
      text: `Plupp var en helt vanlig vattendroppe som bodde i en glittrande skogssjö, tillsammans med miljarder andra droppar.
En het sommardag sken solen ovanligt starkt. Plupp kände hur värmen spred sig, och plötsligt började hela droppen skaka av energi. Till slut lossnade Plupp från vattenytan och steg rakt upp i luften.
Men nu syntes Plupp inte längre. Droppen hade förvandlats till osynlig vattenånga.
– Det här kallas avdunstning, ropade en annan droppe som också var på väg uppåt. När solen värmer vatten blir en del av det till ånga, som stiger mot himlen.`,
      fragor: [
        ['h','Hur såg Plupp ut som vattenånga?','Plupp var osynlig','Blå och glittrande','Vit som snö'],
        ['h','Vilken årstid var det när Plupp steg upp?','Sommar','Vinter','Höst'],
        ['o','Vad är avdunstning?','När vatten blir till ånga och stiger upp','När vatten blir till is','När det regnar']
      ]
    }
  },
  {
    namn: 'Ett moln blir till',
    bild: { bg: 'himmel', saker: [['moln',200,110,1.5,0,'ansikte'],['droppe',90,170,0.6],['droppe',320,175,0.55,1],['droppe',260,190,0.5]] },
    latt: {
      text: `Plupp åker högre och högre. Här uppe är det kallt.
Plupp möter många andra droppar.
– Kom, vi håller ihop! säger de.
Alla dropparna kramar varandra. Nu blir de ett moln!
Molnet är vitt och mjukt. Det seglar över himlen.`,
      fragor: [
        ['h','Hur är det högt uppe i luften?','Kallt','Varmt','Blött och lerigt'],
        ['h','Vad blir alla dropparna när de håller ihop?','Ett moln','En sjö','En snögubbe'],
        ['o','Molnet seglar över himlen. Vad betyder seglar här?','Åker sakta fram','Står helt stilla','Ramlar ner']
      ]
    },
    svar: {
      text: `Ju högre Plupp steg, desto kallare blev luften. Den osynliga ångan kyldes av, och Plupp blev en pytteliten vattendroppe igen.
– Det heter kondensation, förklarade en äldre droppe. När ånga blir kall förvandlas den tillbaka till vatten.
Plupp klamrade sig fast vid ett dammkorn som svävade förbi. Runt omkring gjorde tusentals andra droppar likadant. Tillsammans bildade de ett fluffigt, vitt moln som långsamt drev österut med vinden.
Fler och fler droppar anslöt sig. Molnet växte och blev allt mörkare och tyngre.`,
      fragor: [
        ['h','Vad höll Plupp fast sig vid?','Ett dammkorn','En fågel','Ett flygplan'],
        ['h','Vad hände med molnet när fler droppar kom?','Det blev mörkare och tyngre','Det försvann','Det blev rosa'],
        ['o','Vad är kondensation?','När ånga blir kall och förvandlas till vatten igen','När vatten kokar','När snö smälter']
      ]
    }
  },
  {
    namn: 'Regnet',
    bild: { bg: 'falt', saker: [['moln',200,60,1.4,0,'gra'],['regn',200,95,1],['droppe',230,175,0.5,0,'glad'],['planta',150,215,1.1],['planta',280,215,0.9]] },
    latt: {
      text: `Molnet blir grått och tungt. Dropparna är för många.
– Nu ramlar vi! skriker Plupp.
Det regnar! Plupp faller ner på en åker.
Plupp sjunker ner i jorden. Där finns rötter.
En liten planta dricker Plupp. Nu kan plantan växa!`,
      fragor: [
        ['h','Var landar Plupp?','På en åker','På ett tak','I ett badkar'],
        ['h','Vem dricker Plupp?','En liten planta','En katt','En flicka'],
        ['o','Plantan har rötter. Vad är rötter?','Delen av växten som suger upp vatten ur jorden','Växtens blommor','Små stenar i jorden']
      ]
    },
    svar: {
      text: `Till slut blev molnet så tungt att dropparna inte längre kunde sväva. Plupp slogs ihop med flera andra droppar och blev en stor, rund regndroppe.
– Nu faller vi! hojtade Plupp, och så störtade de mot marken.
Regnet smattrade över en torr åker där bonden länge hade väntat på nederbörd. Plupp landade mjukt och sipprade ner genom den mörka jorden.
Där nere väntade fina, trådtunna rötter. En liten havreplanta sög upp Plupp och förde vattnet hela vägen upp till bladen.
– Tack, viskade plantan. Utan vatten kan jag inte växa.`,
      fragor: [
        ['h','Varför var bonden glad för regnet?','Åkern var torr','Bonden ville bada','Det var varmt ute'],
        ['h','Vilken sorts planta sög upp Plupp?','En havreplanta','En ros','En tall'],
        ['o','Vad betyder nederbörd?','Regn eller snö som faller från himlen','Ett hål i marken','Vind som blåser hårt']
      ]
    }
  },
  {
    namn: 'Ut i havet',
    bild: { bg: 'kust', saker: [['sol',60,45,1],['droppe',300,165,0.9,0,'glad'],['fisk',230,195,0.8],['fisk',350,205,0.6,1]] },
    latt: {
      text: `En del av vattnet rinner vidare i jorden. Plupp hamnar i en bäck.
Bäcken rinner till en å. Ån rinner till havet.
Havet är stort och salt. Där simmar fiskar.
Sedan kommer solen fram igen. Plupp blir varm.
– Nu åker jag upp igen! skrattar Plupp.
Vattnet åker runt, runt, hela tiden. Det kallas vattnets kretslopp.`,
      fragor: [
        ['h','Vart rinner ån?','Till havet','Upp på ett berg','In i ett hus'],
        ['h','Vad händer när solen kommer fram igen?','Plupp åker upp i luften igen','Plupp fryser till is','Plupp somnar'],
        ['o','Vattnet åker runt, runt hela tiden. Vad heter det?','Vattnets kretslopp','Vattnets rutschkana','Vattnets semester']
      ]
    },
    svar: {
      text: `Plantan behöll inte allt vatten. En del av Plupps vänner fortsatte djupare ner och blev grundvatten, och några av dem sipprade ut i en porlande bäck. Plupp följde med.
Bäcken mynnade i en slingrande å, och ån rann i sin tur ut i havet. Vattnet där smakade salt, och stim av silverglänsande fiskar svepte förbi.
Plupp guppade på vågorna och tittade upp mot himlen. Solen värmde igen, och Plupp kände den välbekanta pirrande känslan.
– Det här är vattnets kretslopp, tänkte Plupp förnöjt. Vattnet avdunstar, bildar moln, faller som regn och rinner tillbaka till havet. Resan tar aldrig slut.
Och så steg Plupp åter mot skyn.`,
      fragor: [
        ['h','Hur smakade vattnet i havet?','Salt','Sött','Som jordgubbar'],
        ['h','Vad blev en del av Plupps vänner nere i jorden?','Grundvatten','Is','Sand'],
        ['o','Bäcken mynnade i en å. Vad betyder mynnade?','Rann ut i','Tog slut i öknen','Frös till is']
      ]
    }
  }
  ]
}
];
