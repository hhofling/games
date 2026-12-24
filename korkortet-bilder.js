/* Bilder till Körkortet: vägmärken, trafiksignaler och trafiksituationer som SVG.
   KORKORT_BILDER.marken: { id: {namn, grupp, syn, svg} }
     namn = vad märket betyder, syn = hur det ser ut (läses upp, avslöjar inte svaret).
   KORKORT_BILDER.scener: { id: {syn, svg} } används av frågorna i korkortet-fragor.js. */
(function(g){
'use strict';
const GUL='#ffd21f', ROD='#d11f2d', BLA='#1257a8', GRON='#0b7a43', SV='#141414', VIT='#fff';
const svg=(inre,vb)=>'<svg viewBox="'+(vb||'0 0 100 100')+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+inre+'</svg>';
const linje=(d,f,b,extra)=>'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+b+'" stroke-linecap="round" stroke-linejoin="round" '+(extra||'')+'/>';
const yta=(d,f)=>'<path d="'+d+'" fill="'+f+'"/>';
const txt=(t,x,y,s,f)=>'<text x="'+x+'" y="'+y+'" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="'+s+'" text-anchor="middle" fill="'+f+'">'+t+'</text>';
/* Former */
const triangel=i=>svg('<path d="M50 9 L95 88 L5 88 Z" fill="'+GUL+'" stroke="'+ROD+'" stroke-width="10" stroke-linejoin="round"/>'+i);
const rund=i=>svg('<circle cx="50" cy="50" r="42" fill="'+GUL+'" stroke="'+ROD+'" stroke-width="11"/>'+i);
const pabud=i=>svg('<circle cx="50" cy="50" r="46" fill="'+BLA+'" stroke="#fff" stroke-width="3"/>'+i);
const ruta=(i,f)=>svg('<rect x="4" y="4" width="92" height="92" rx="7" fill="'+(f||BLA)+'" stroke="#fff" stroke-width="3"/>'+i);
const pparkering=i=>svg('<circle cx="50" cy="50" r="42" fill="'+BLA+'" stroke="'+ROD+'" stroke-width="10"/>'+i);
const romb=i=>svg('<path d="M50 4 L96 50 L50 96 L4 50 Z" fill="#fff" stroke="#141414" stroke-width="2" stroke-linejoin="round"/><path d="M50 17 L83 50 L50 83 L17 50 Z" fill="'+GUL+'"/>'+i);
/* Figurer */
const person=(x,y,s,f)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><circle cx="0" cy="-19" r="5" fill="'+f+'"/>'+linje('M0 -11 L0 4 M0 4 L-7 20 M0 4 L7 19 M0 -9 L-8 1 M0 -9 L8 0',f,5)+'</g>';
const cykel=(x,y,s,f)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><g fill="none" stroke="'+f+'" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="-15" cy="6" r="10"/><circle cx="15" cy="6" r="10"/><path d="M-15 6 L-7 -9 L10 -9 L0 6 Z M0 6 L-9 -14 M15 6 L8 -16 L14 -17 M-13 -14 L-5 -14"/></g></g>';
const bilfram=(x,y,s,f,h)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-17 13 L-17 0 L-11 -13 L11 -13 L17 0 L17 13 Z" fill="'+f+'"/><path d="M-11 -1 L-8 -9 L8 -9 L11 -1 Z" fill="'+h+'"/><circle cx="-11" cy="6" r="2.6" fill="'+h+'"/><circle cx="11" cy="6" r="2.6" fill="'+h+'"/><rect x="-16" y="12" width="6" height="6" fill="'+f+'"/><rect x="10" y="12" width="6" height="6" fill="'+f+'"/></g>';
const bilsida=(x,y,s,f)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-20 6 L-20 -2 L-12 -4 L-7 -12 L8 -12 L14 -4 L20 -1 L20 6 Z" fill="'+f+'"/><circle cx="-11" cy="7" r="4.5" fill="'+f+'"/><circle cx="11" cy="7" r="4.5" fill="'+f+'"/></g>';
const pilupp=(x,y1,y2,f,b,h)=>linje('M'+x+' '+y1+' L'+x+' '+(y2+h*.8),f,b,'style="stroke-linecap:butt"')+yta('M'+x+' '+y2+' l'+h*.75+' '+h+' l'+(-h*1.5)+' 0 Z',f);
const snett='<path d="M20 80 L80 20" stroke="'+ROD+'" stroke-width="9"/>';
const tre='<path d="M22 72 L72 22 M29 79 L79 29 M15 65 L65 15" stroke="'+SV+'" stroke-width="3"/>';

const M={};
const m=(id,grupp,namn,syn,bild)=>{M[id]={namn,grupp,syn,svg:bild};};
const T='Gul triangel med röd kant och ', C='Gul cirkel med röd kant och ', D='Blå cirkel med ', E='Blå fyrkantig skylt med ';

/* Varningsmärken */
m('kurva','varning','Varning för farlig kurva',T+'en svängd pil.',triangel(linje('M45 78 L45 62 Q45 52 54 47 L58 44',SV,7)+yta('M66 37 L62 54 L50 41 Z',SV)));
m('flerakurvor','varning','Varning för flera farliga kurvor',T+'en slingrande pil.',triangel(linje('M44 80 L44 72 Q44 65 51 62 Q59 58 57 51 L55 48',SV,6)+yta('M50 36 L63 47 L47 53 Z',SV)));
m('lutning','varning','Varning för brant nedförslutning',T+'en sluttning med procentsiffra.',triangel(yta('M24 80 L24 60 L76 80 Z',SV)+txt('10%',57,60,15,SV)));
m('smal','varning','Varning för avsmalnande väg',T+'två linjer som går närmare varandra.',triangel(linje('M38 80 L38 66 L44 56 L44 42 M62 80 L62 66 L56 56 L56 42',SV,5)));
m('farthinder','varning','Varning för farthinder',T+'en enkel puckel.',triangel(yta('M24 78 L24 73 L36 73 Q50 48 64 73 L76 73 L76 78 Z',SV)));
m('ojamn','varning','Varning för ojämn väg',T+'två pucklar bredvid varandra.',triangel(yta('M22 78 L22 73 L27 73 Q38 52 49 72 L51 72 Q62 52 73 73 L78 73 L78 78 Z',SV)));
m('slirig','varning','Varning för slirig väg',T+'en bil med slingrande hjulspår.',triangel('<g transform="rotate(14 50 48)">'+bilfram(50,48,.72,SV,GUL)+'</g>'+linje('M40 62 Q47 67 40 72 Q34 77 40 81 M58 64 Q65 69 58 74 Q53 78 57 81',SV,3.4)));
m('vovergang','varning','Varning för övergångsställe',T+'en gående på vita streck.',triangel(person(50,56,.9,SV)+linje('M28 81 L36 74 M42 81 L46 76 M58 81 L55 76 M72 81 L64 74',SV,3.4)));
m('barn','varning','Varning för barn',T+'två barn som springer.',triangel(person(41,62,.8,SV)+person(60,65,.68,SV)));
m('cyklande','varning','Varning för cyklande och mopedförare',T+'en cykel.',triangel(cykel(50,65,.95,SV)));
m('djur','varning','Varning för djur (älg)',T+'en älg.',triangel(yta('M31 58 Q34 53 42 54 L56 54 Q59 47 63 45 L72 50 L71 54 L65 54 L62 64 L62 80 L58 80 L57 67 L42 67 L40 80 L36 80 L36 66 Q31 65 31 58 Z',SV)+linje('M62 45 L57 38 M60 42 L54 42 M64 45 L66 37 M65 41 L70 38',SV,2.6)));
m('vagarbete','varning','Varning för vägarbete',T+'en person som skottar.',triangel(person(45,60,.88,SV)+linje('M40 60 L62 74',SV,3.5)+yta('M58 80 Q66 64 76 80 Z',SV)));
m('signalv','varning','Varning för flerfärgssignal',T+'en röd, en gul och en grön cirkel.',triangel('<rect x="41" y="34" width="18" height="48" rx="5" fill="'+SV+'"/><circle cx="50" cy="43" r="6" fill="#e8323c"/><circle cx="50" cy="58" r="6" fill="#ffd21f"/><circle cx="50" cy="73" r="6" fill="#23b45d"/>'));
m('motande','varning','Varning för mötande trafik',T+'två pilar åt motsatta håll.',triangel(pilupp(60,79,44,SV,6,13)+'<g transform="rotate(180 41 61.5)">'+pilupp(41,79,44,SV,6,13)+'</g>'));
m('korsning','varning','Varning för vägkorsning',T+'ett svart kryss med lika tjocka linjer.',triangel(linje('M36 44 L64 78 M64 44 L36 78',SV,8)));
m('korsningprio','varning','Varning för vägkorsning där trafikanter på anslutande väg har väjningsplikt eller stopplikt',T+'en tjock lodrät pil som korsas av en smal linje.',triangel(pilupp(50,80,34,SV,10,14)+linje('M33 65 L67 65',SV,4.5)));
m('vrondell','varning','Varning för cirkulationsplats',T+'tre pilar i en ring.',triangel('<g transform="translate(50 62) scale(-1 1)">'+[0,120,240].map(a=>'<g transform="rotate('+a+')">'+linje('M-11 -9 A14 14 0 0 1 7 -12',SV,4.6)+yta('M15 -7 L4 -6 L9 -17 Z',SV)+'</g>').join('')+'</g>'));
m('jvgbom','varning','Varning för järnvägskorsning med bommar',T+'ett staket.',triangel(linje('M32 58 L68 58 M32 70 L68 70 M37 52 L37 79 M50 52 L50 79 M63 52 L63 79',SV,5)));
m('jvgutan','varning','Varning för järnvägskorsning utan bommar',T+'ett ånglok.',triangel(yta('M28 74 L28 50 L42 50 L42 60 L58 60 L58 49 L64 49 L64 60 L70 60 L74 74 Z',SV)+'<circle cx="36" cy="76" r="5" fill="'+SV+'"/><circle cx="51" cy="76" r="5" fill="'+SV+'"/><circle cx="65" cy="76" r="5" fill="'+SV+'"/><rect x="32" y="53" width="7" height="6" fill="'+GUL+'"/>'));
m('annanfara','varning','Varning för annan fara',T+'ett utropstecken.',triangel(yta('M44 36 L56 36 L53 64 L47 64 Z',SV)+'<circle cx="50" cy="74" r="5" fill="'+SV+'"/>'));

/* Väjningspliktsmärken */
m('vajning','vajning','Väjningsplikt','Gul triangel med röd kant och spetsen nedåt.',svg('<path d="M50 91 L5 12 L95 12 Z" fill="'+GUL+'" stroke="'+ROD+'" stroke-width="10" stroke-linejoin="round"/>'));
m('stopp','vajning','Stopplikt','Röd åttakantig skylt.',svg('<path d="M31 4 L69 4 L96 31 L96 69 L69 96 L31 96 L4 69 L4 31 Z" fill="'+ROD+'" stroke="#fff" stroke-width="3"/>'+txt('STOP',50,61,31,VIT)));
m('overgang','vajning','Övergångsställe',E+'en vit triangel och en gående på streck.',ruta(yta('M50 14 L88 84 L12 84 Z',VIT)+person(50,57,.85,SV)+linje('M27 80 L35 73 M42 80 L45 75 M58 80 L56 75 M73 80 L65 73',SV,3.4)));
m('huvudled','vajning','Huvudled','Gul fyrkant ställd på högkant, med vit kant.',romb(''));
m('sluthuvudled','vajning','Huvudled upphör','Gul fyrkant ställd på högkant, med vit kant och svarta streck tvärs över.',romb('<path d="M27 73 L73 27 M22 66 L66 22 M34 78 L78 34" stroke="'+SV+'" stroke-width="3.6"/>'));
m('vajmot','vajning','Väjningsplikt mot mötande trafik',C+'en röd pil uppåt och en svart pil nedåt.',rund(pilupp(63,74,26,ROD,8,17)+'<g transform="rotate(180 37 50)">'+pilupp(37,74,26,SV,8,17)+'</g>'));
m('motvaj','vajning','Mötande trafik har väjningsplikt',E+'en vit pil uppåt och en röd pil nedåt.',ruta(pilupp(65,80,20,VIT,11,22)+'<g transform="rotate(180 34 50)">'+pilupp(34,74,28,ROD,7,16)+'</g>'));
m('cykeloverfart','vajning','Cykelöverfart',E+'en vit triangel och en cykel på rutor.',ruta(yta('M50 14 L88 84 L12 84 Z',VIT)+cykel(50,60,.82,SV)+'<path d="M26 79 L74 79" stroke="'+SV+'" stroke-width="4" stroke-dasharray="6 5"/>'));

/* Förbudsmärken */
m('infart','forbud','Förbud mot infart med fordon','Röd cirkel med ett gult vågrätt streck.',svg('<circle cx="50" cy="50" r="46" fill="'+ROD+'" stroke="#fff" stroke-width="2"/><rect x="17" y="41" width="66" height="18" fill="'+GUL+'"/>'));
m('fordon','forbud','Förbud mot trafik med fordon','Gul cirkel med röd kant, helt tom i mitten.',rund(''));
m('motordrivet','forbud','Förbud mot trafik med annat motordrivet fordon än moped klass II',C+'en motorcykel över en bil.',rund(bilsida(50,64,.95,SV)+'<g transform="translate(50 37) scale(.7)"><circle cx="-14" cy="6" r="7" fill="none" stroke="'+SV+'" stroke-width="4"/><circle cx="14" cy="6" r="7" fill="none" stroke="'+SV+'" stroke-width="4"/>'+linje('M-14 4 L-3 -4 L8 -4 L14 6 M8 -4 L5 -12 L11 -13',SV,6)+'</g>'));
m('bredd','forbud','Begränsad fordonsbredd',C+'siffran 2,3 meter mellan två trianglar i sidled.',rund(yta('M15 50 L26 42 L26 58 Z M85 50 L74 42 L74 58 Z',SV)+txt('2,3 m',50,56,16,SV)));
m('hojd','forbud','Begränsad fordonshöjd',C+'siffran 3,5 meter mellan en triangel upptill och en nedtill.',rund(yta('M50 29 L41 17 L59 17 Z M50 71 L41 83 L59 83 Z',SV)+txt('3,5 m',50,57,20,SV)));
m('vikt','forbud','Begränsad bruttovikt på fordon',C+'texten 8 t.',rund(txt('8 t',50,61,33,SV)));
m('vsvang','forbud','Förbud mot sväng till vänster i korsning',C+'en pil åt vänster med rött streck över.',rund(linje('M59 74 L59 50 Q59 42 51 42 L42 42',SV,8,'style="stroke-linecap:butt"')+yta('M24 42 L43 30 L43 54 Z',SV)+snett));
m('usvang','forbud','Förbud mot U-sväng',C+'en pil som vänder tillbaka, med rött streck över.',rund(linje('M63 74 L63 44 Q63 31 51 31 Q39 31 39 44 L39 54',SV,8,'style="stroke-linecap:butt"')+yta('M39 72 L28 53 L50 53 Z',SV)+snett));
m('omkorning','forbud','Förbud mot omkörning',C+'en röd och en svart bil bredvid varandra.',rund(bilfram(35,52,.72,ROD,GUL)+bilfram(65,52,.72,SV,GUL)));
m('slutomkorning','forbud','Slut på förbud mot omkörning','Gul cirkel med två grå bilar och svarta streck tvärs över.',svg('<circle cx="50" cy="50" r="45" fill="'+GUL+'" stroke="#141414" stroke-width="2"/>'+bilfram(35,52,.72,'#8d8d80',GUL)+bilfram(65,52,.72,'#8d8d80',GUL)+tre));
m('hastighet','forbud','Högsta tillåtna hastighet är 60 km/h',C+'siffran 60.',rund(txt('60',50,65,42,SV)));
m('stopptull','forbud','Stopp vid tull',C+'ett vågrätt streck och texten tull douane.',rund('<rect x="13" y="46" width="74" height="7" fill="'+SV+'"/>'+txt('TULL',50,40,15,SV)+txt('DOUANE',50,69,12.5,SV)));
m('pforbud','forbud','Förbud mot att parkera fordon','Blå cirkel med röd kant och ett rött snedstreck.',pparkering('<path d="M21 21 L79 79" stroke="'+ROD+'" stroke-width="9"/>'));
m('stannaforbud','forbud','Förbud mot att stanna och parkera fordon','Blå cirkel med röd kant och ett rött kryss.',pparkering('<path d="M21 21 L79 79 M79 21 L21 79" stroke="'+ROD+'" stroke-width="9"/>'));
m('udda','forbud','Förbud mot att parkera på dag med udda datum','Blå cirkel med röd kant, ett rött snedstreck och ett lodrätt vitt streck.',pparkering('<rect x="46" y="27" width="8" height="46" fill="#fff"/><path d="M21 21 L79 79" stroke="'+ROD+'" stroke-width="8"/>'));
m('jamnt','forbud','Förbud mot att parkera på dag med jämnt datum','Blå cirkel med röd kant, ett rött snedstreck och två lodräta vita streck.',pparkering('<rect x="36" y="27" width="8" height="46" fill="#fff"/><rect x="56" y="27" width="8" height="46" fill="#fff"/><path d="M21 21 L79 79" stroke="'+ROD+'" stroke-width="8"/>'));

/* Påbudsmärken */
m('rakt','pabud','Påbjuden körriktning rakt fram',D+'en vit pil uppåt.',pabud(pilupp(50,80,18,VIT,11,24)));
m('hoger','pabud','Påbjuden körriktning till höger',D+'en vit pil åt höger.',pabud('<g transform="rotate(90 50 50)">'+pilupp(50,80,18,VIT,11,24)+'</g>'));
m('korbana','pabud','Påbjuden körbana',D+'en vit pil snett nedåt.',pabud('<g transform="rotate(135 50 50)">'+pilupp(50,80,18,VIT,11,24)+'</g>'));
m('rondell','pabud','Cirkulationsplats',D+'tre vita pilar i en ring.',pabud('<g transform="translate(50 50) scale(-1 1)">'+[0,120,240].map(a=>'<g transform="rotate('+a+')">'+linje('M-20 -16 A25.6 25.6 0 0 1 13 -22',VIT,7)+yta('M27 -13 L8 -11 L17 -31 Z',VIT)+'</g>').join('')+'</g>'));
m('cykelbana','pabud','Påbjuden cykelbana',D+'en vit cykel.',pabud(cykel(50,53,1.25,VIT)));
m('gangbana','pabud','Påbjuden gångbana',D+'en vuxen som håller ett barn i handen.',pabud(person(42,52,1.25,VIT)+person(65,61,.82,VIT)));
m('gangcykel','pabud','Påbjuden gemensam gång- och cykelbana',D+'gående ovanför en cykel, åtskilda av ett vågrätt streck.',pabud(person(43,29,.7,VIT)+person(58,33,.5,VIT)+'<rect x="14" y="48" width="72" height="3.5" fill="#fff"/>'+cykel(50,69,.8,VIT)));

/* Anvisningsmärken */
const mvag=f=>'<path d="M32 84 L43 20 L47 20 L47 84 Z M68 84 L57 20 L53 20 L53 84 Z" fill="'+f+'"/><rect x="18" y="36" width="64" height="7" fill="'+f+'"/><path d="M22 43 L22 50 M78 43 L78 50" stroke="'+f+'" stroke-width="5"/>';
m('motorvag','anvisning','Motorväg','Grön skylt med en vit väg i två körbanor under en bro.',ruta(mvag(VIT),GRON));
m('slutmotorvag','anvisning','Motorväg upphör','Grön skylt med en vit väg under en bro och ett rött snedstreck.',ruta(mvag(VIT)+'<path d="M8 92 L92 8" stroke="'+ROD+'" stroke-width="9"/>',GRON));
m('motortrafikled','anvisning','Motortrafikled','Grön skylt med en vit bil sedd framifrån.',ruta(bilfram(50,52,1.75,VIT,GRON),GRON));
const stad='<path d="M12 78 L12 56 L26 44 L40 56 L40 38 L56 38 L56 60 L62 60 L62 34 L70 20 L78 34 L78 56 L88 56 L88 78 Z" fill="#fff"/>';
m('tatort','anvisning','Tättbebyggt område',E+'vita siluetter av hus och en kyrka.',ruta(stad));
m('sluttatort','anvisning','Tättbebyggt område upphör',E+'vita siluetter av hus och ett rött snedstreck.',ruta(stad+'<path d="M8 92 L92 8" stroke="'+ROD+'" stroke-width="9"/>'));
m('gangfart','anvisning','Gångfartsområde',E+'ett hus, en vuxen och ett barn med boll.',ruta('<path d="M56 78 L56 44 L73 28 L90 44 L90 78 Z" fill="#fff"/><rect x="68" y="58" width="10" height="20" fill="'+BLA+'"/>'+person(25,52,1.15,VIT)+person(43,63,.65,VIT)+'<circle cx="51" cy="74" r="3.6" fill="#fff"/>'));
m('reklagre','anvisning','Rekommenderad lägre hastighet',E+'siffran 30 i vitt.',ruta(txt('30',50,68,52,VIT)));
m('enkelriktat','anvisning','Enkelriktad trafik',E+'en bred vit pil uppåt.',ruta(pilupp(50,86,14,VIT,15,28)));
m('atervandsvag','anvisning','Återvändsväg',E+'en vit väg som slutar i ett rött tvärstreck.',ruta('<rect x="43" y="34" width="14" height="52" fill="#fff"/><rect x="26" y="20" width="48" height="14" fill="'+ROD+'" stroke="#fff" stroke-width="2"/>'));
m('motesplats','anvisning','Mötesplats',E+'ett stort vitt M.',ruta(txt('M',50,75,70,VIT)));
m('parkering','anvisning','Parkering',E+'ett stort vitt P.',ruta(txt('P',50,77,76,VIT)));
m('hallplats','anvisning','Hållplats för buss',E+'en svart buss i en vit ruta.',ruta('<rect x="16" y="22" width="68" height="56" fill="#fff"/><path d="M24 62 L24 36 Q24 33 27 33 L73 33 Q76 33 76 36 L76 62 Z" fill="'+SV+'"/><path d="M29 39 h9 v9 h-9 Z M41 39 h9 v9 h-9 Z M53 39 h9 v9 h-9 Z M65 39 h7 v9 h-7 Z" fill="#fff"/><circle cx="36" cy="63" r="6" fill="'+SV+'"/><circle cx="64" cy="63" r="6" fill="'+SV+'"/>'));

/* ---------- trafiksituationer ---------- */
const S={};
const GRAS='#9fd18b', ASF='#5b6670', KANT='#e9eef2';
const FARG={blå:'#2f7de1',röd:'#e2453a',gul:'#f4c21c',grön:'#2aa35a',vit:'#f5f7f8'};
const pil=t=>({rak:'M127 156 L127 48',vanster:'M127 156 L127 110 Q127 93 110 93 L52 93',hoger:'M127 156 L127 142 Q127 127 142 127 L170 127'}[t]);
const spets=t=>({rak:'M127 36 L119 52 L135 52 Z',vanster:'M38 93 L54 85 L54 101 Z',hoger:'M184 127 L168 119 L168 135 Z'}[t]);
const VR={s:0,v:90,n:180,o:270};
function bil(hall,farg,t,namn){
  const a=VR[hall];
  return '<g transform="rotate('+a+' 110 110)">'+
    (t?'<path d="'+pil(t)+'" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="8 5"/><path d="'+spets(t)+'" fill="#fff"/>':'')+
    '<rect x="115" y="160" width="24" height="42" rx="6" fill="'+FARG[farg]+'" stroke="#141414" stroke-width="2"/><rect x="118" y="169" width="18" height="9" rx="2" fill="#dff1ff"/><rect x="118" y="190" width="18" height="6" rx="2" fill="#dff1ff"/>'+
    (namn?'<g transform="translate(127 184) rotate('+(-a)+')">'+txt(namn,0,4,12,farg==='gul'||farg==='vit'?SV:VIT)+'</g>':'')+'</g>';
}
function korsning(bilar,opt){
  opt=opt||{};
  const utan=opt.utan;
  let s='<rect width="220" height="220" fill="'+GRAS+'"/>';
  const arm={n:'M80 0 H140 V80 H80 Z',s:'M80 140 H140 V220 H80 Z',v:'M0 80 H80 V140 H0 Z',o:'M140 80 H220 V140 H140 Z'};
  const mitt={n:'M110 4 V76',s:'M110 144 V216',v:'M4 110 H76',o:'M144 110 H216'};
  for(const k in arm)if(k!==utan)s+=yta(arm[k],ASF);
  s+=yta('M80 80 H140 V140 H80 Z',ASF);
  for(const k in mitt)if(k!==utan)s+='<path d="'+mitt[k]+'" stroke="#fff" stroke-width="2.5" stroke-dasharray="9 8"/>';
  for(const b of bilar)s+=bil(...b);
  if(opt.skylt)for(const [k,x] of opt.skylt)s+='<g transform="rotate('+VR[k]+' 110 110) translate(148 143) rotate('+(-VR[k])+' 14 14)"><svg width="28" height="28" viewBox="0 0 100 100">'+M[x].svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg></g>';
  return svg(s,'0 0 220 220');
}
const sc=(id,syn,bild)=>{S[id]={syn,svg:bild};};
sc('hogerregeln','Korsning sedd uppifrån. Du kommer nedifrån. En röd bil kommer från höger.',korsning([['s','blå','rak','DU'],['o','röd','rak','A']]));
sc('franvanster','Korsning sedd uppifrån. Du kommer nedifrån. En gul bil kommer från vänster.',korsning([['s','blå','rak','DU'],['v','gul','rak','A']]));
sc('vanstersvang','Korsning sedd uppifrån. Du svänger vänster. En röd bil möter dig och ska rakt fram.',korsning([['s','blå','vanster','DU'],['n','röd','rak','A']]));
sc('trebilar','Korsning sedd uppifrån. Du kommer nedifrån, bil A från höger och bil B från vänster.',korsning([['s','blå','rak','DU'],['o','röd','rak','A'],['v','gul','rak','B']]));
sc('huvudledkors','Korsning sedd uppifrån. Du har huvudled. En röd bil från höger har väjningsplikt.',korsning([['s','blå','rak','DU'],['o','röd','rak','A']],{skylt:[['s','huvudled'],['o','vajning']]}));
sc('tkors','T-korsning sedd uppifrån. Du kommer nedifrån på vägen som slutar. En gul bil kommer från vänster.',korsning([['s','blå','hoger','DU'],['v','gul','rak','A']],{utan:'n'}));
sc('stoppkors','Korsning sedd uppifrån. Du har stopplikt. En gul bil kommer från vänster.',korsning([['s','blå','rak','DU'],['v','gul','rak','A']],{skylt:[['s','stopp']]}));
sc('bada','Korsning sedd uppifrån. Du och en röd mötande bil ska båda svänga vänster.',korsning([['s','blå','vanster','DU'],['n','röd','vanster','A']]));
function vag(inre){return svg('<rect width="220" height="220" fill="'+GRAS+'"/><rect x="55" width="110" height="220" fill="'+ASF+'"/><path d="M59 0 V220 M161 0 V220" stroke="'+KANT+'" stroke-width="2.5" stroke-dasharray="6 9"/>'+inre,'0 0 220 220');}
const du='<g transform="translate(9 0)">'+bil('s','blå',null,'DU')+'</g>';
sc('heldragen','Väg med en heldragen linje i mitten.',vag('<path d="M110 0 V220" stroke="#fff" stroke-width="4"/>'+du));
sc('varningslinje','Väg med en mittlinje av långa streck och korta mellanrum.',vag('<path d="M110 0 V220" stroke="#fff" stroke-width="4" stroke-dasharray="33 11"/>'+du));
sc('mittlinje','Väg med en mittlinje av korta streck och långa mellanrum.',vag('<path d="M110 0 V220" stroke="#fff" stroke-width="4" stroke-dasharray="14 34"/>'+du));
sc('kombinerad','Väg med en heldragen linje närmast dig och en streckad linje bredvid.',vag('<path d="M113 0 V220" stroke="#fff" stroke-width="4"/><path d="M105 0 V220" stroke="#fff" stroke-width="4" stroke-dasharray="24 14"/>'+du));
const zebra=[60,76,92,108,124,140].map(x=>'<rect x="'+x+'" y="70" width="9" height="42" fill="#fff"/>').join('');
sc('zebra','Du närmar dig ett övergångsställe. En person är på väg ut från höger.',vag('<path d="M110 120 V220" stroke="#fff" stroke-width="3" stroke-dasharray="14 14"/>'+zebra+du+person(180,90,1.1,'#7a2ea0')));
sc('skymd','En buss står stilla vid kanten strax före ett övergångsställe och skymmer sikten.',vag(zebra+'<rect x="122" y="122" width="34" height="86" rx="6" fill="#d98a1f" stroke="#141414" stroke-width="2"/>'+txt('BUSS',139,168,10,SV)+'<g transform="translate(-22 14)">'+bil('s','blå',null,'DU')+'</g>'));
sc('rondellbild','Cirkulationsplats sedd uppifrån. Du ska köra in. En gul bil är redan i cirkulationen och kommer från vänster.',svg('<rect width="220" height="220" fill="'+GRAS+'"/><path d="M82 0 H138 V220 H82 Z M0 82 H220 V138 H0 Z" fill="'+ASF+'"/><circle cx="110" cy="110" r="70" fill="'+ASF+'"/><circle cx="110" cy="110" r="30" fill="'+GRAS+'" stroke="#fff" stroke-width="3"/>'+'<path d="M112 180 H138" stroke="#fff" stroke-width="5" stroke-dasharray="6 4"/><g transform="translate(-2 20)">'+bil('s','blå',null,'DU')+'</g><g transform="translate(62 128) rotate(135)"><rect x="-12" y="-20" width="24" height="40" rx="6" fill="#f4c21c" stroke="#141414" stroke-width="2"/><rect x="-9" y="-12" width="18" height="8" rx="2" fill="#dff1ff"/></g><path d="M80 150 Q102 162 124 152" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="7 5"/><path d="M137 144 L121 145 L129 159 Z" fill="#fff"/>','0 0 220 220'));
const inre=x=>x.replace(/^<svg[^>]*>|<\/svg>$/g,'');
const hogerbil=t=>korsning([['s','blå','rak','DU'],['o','röd','rak','A']],t);
sc('tvakorsningar','Två korsningar sedda uppifrån, märkta 1 och 2. I båda kommer du nedifrån och en röd bil från höger. I den första har du märke för huvudled och den röda bilen väjningsplikt. I den andra finns inga märken.',
  svg('<rect width="452" height="250" fill="#fff"/>'+txt('1',110,22,20,SV)+txt('2',342,22,20,SV)+'<g transform="translate(0 30)">'+inre(hogerbil({skylt:[['s','huvudled'],['o','vajning']]}))+'</g><g transform="translate(232 30)">'+inre(hogerbil())+'</g>','0 0 452 250'));
sc('vajkors','Korsning sedd uppifrån. Du har väjningsplikt och ska svänga vänster. Bil A kommer från höger och bil B från vänster på en huvudled.',
  korsning([['s','blå','vanster','DU'],['o','röd','rak','A'],['v','gul','rak','B']],{skylt:[['s','vajning'],['o','huvudled'],['v','huvudled']]}));
sc('hogercykel','Korsning sedd uppifrån. Du ska svänga höger. Till höger om dig finns en cyklist på en cykelbana som ska rakt fram.',
  svg(inre(korsning([['s','blå','hoger','DU']]))+'<path d="M150 140 V220 M150 0 V80" stroke="#b5654a" stroke-width="16"/><path d="M144 80 V140 M156 80 V140" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>'+'<path d="M150 158 V52" stroke="#ffd21f" stroke-width="3.5" stroke-dasharray="7 5"/><path d="M150 40 L143 54 L157 54 Z" fill="#ffd21f"/><g transform="translate(150 178)"><path d="M0 -15 V15" stroke="#141414" stroke-width="3.5"/><path d="M-7 -8 H7" stroke="#141414" stroke-width="2.5"/><ellipse cx="0" cy="2" rx="7" ry="5" fill="#7a2ea0"/><circle cx="0" cy="-1" r="4" fill="#ffd21f"/></g>','0 0 220 220'));
sc('regbevis','Utdrag ur ett registreringsbevis. Tjänstevikt 1450 kilo. Maxlast 480 kilo. Totalvikt 1930 kilo. Släpvagnsvikt högst 1500 kilo med broms och 700 kilo utan broms.',
  svg('<rect x="2" y="2" width="296" height="196" rx="10" fill="#fffdf3" stroke="#2b5d82" stroke-width="4"/><rect x="2" y="2" width="296" height="36" rx="10" fill="#2b5d82"/>'+txt('Registreringsuppgifter',150,27,18,VIT)+
  [['Tjänstevikt','1 450 kg'],['Maxlast','480 kg'],['Totalvikt','1 930 kg'],['Släp med broms, högst','1 500 kg'],['Släp utan broms, högst','700 kg']].map(([a,b],i)=>'<g font-family="Arial,Helvetica,sans-serif" font-size="16" fill="#141414"><text x="16" y="'+(64+i*29)+'">'+a+'</text><text x="284" y="'+(64+i*29)+'" text-anchor="end" font-weight="700">'+b+'</text></g>').join(''),'0 0 300 200'));
function signal(r,y,gr){const l=(cy,på,f)=>'<circle cx="50" cy="'+cy+'" r="13" fill="'+(på?f:'#3a3f44')+'"'+(på?' stroke="#fff" stroke-width="2"':'')+'/>';return svg('<rect x="29" y="3" width="42" height="94" rx="9" fill="#141414"/>'+l(20,r,'#ff3b3b')+l(50,y,'#ffd21f')+l(80,gr,'#2fd06c'));}
sc('sigrodgul','Trafiksignal som visar rött och gult samtidigt.',signal(1,1,0));
sc('siggul','Trafiksignal som visar fast gult ljus.',signal(0,1,0));
sc('siggron','Trafiksignal som visar grönt.',signal(0,0,1));
sc('tider','Förbud mot parkering med tilläggstavla. Översta raden är svart: 8 till 18. Mittenraden är svart inom parentes: 8 till 14. Nedersta raden är röd: 10 till 13.',svg('<svg x="24" y="0" width="52" height="52" viewBox="0 0 100 100">'+M.pforbud.svg.replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</svg><rect x="14" y="56" width="72" height="62" rx="4" fill="#ffd21f" stroke="#141414" stroke-width="2"/>'+txt('8–18',50,74,15,SV)+txt('(8–14)',50,92,15,SV)+txt('10–13',50,110,15,ROD),'0 0 100 122'));

g.KORKORT_BILDER={marken:M,scener:S,hamta:id=>M[id]||S[id]||null};
})(typeof globalThis!=='undefined'?globalThis:window);
