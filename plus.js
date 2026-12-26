// Freies Bauen, Stadt, Forschung, Konzern, Regionen, Kampagne, Aufgaben
// Raster: Kachel i,j liegt bei x=16i, z=16j
const GI=[-7,11],GJ=[-5,3],TS=16;
const REG={
 home:{n:'Heimattal',cost:0,st:1,d:'Hier beginnt deine Firma.',f:{}},
 coast:{n:'Küste',cost:20e6,st:4,d:'Viel Sand und Wind. Hier entstehen Windparks, der Hafen zahlt mehr.',f:{sand:1.6,clay:1.2,iron:.7},wind:1.4,ship:1.3},
 mount:{n:'Gebirge',cost:35e6,st:4,d:'Reiche Vorkommen an Stein, Erz und Kohle. Hier gibt es Tunnel und Staudämme.',f:{stone:1.6,iron:1.6,coal:1.5,copper:1.5,sand:.6}},
 metro:{n:'Großstadt',cost:80e6,st:5,d:'Bauherren zahlen 12 % mehr, Vorkommen sind mager.',f:{wood:.6,clay:.7,stone:.7,iron:.6,coal:.6,sand:.8,copper:.6},pay:1.12}};
const RF=['qa','cit','pop','capL','hall','stock','auto','mines','trucks','sites','cells','plant','fr','tend','deals','map','land','ord'];
const MODES={frei:{n:'Freies Spiel',d:'Du planst jeden Monat, entscheidest auf den Baustellen und hältst Termine ein.'},kamp:{n:'Kampagne',d:'Acht Kapitel mit Figuren, Zielen und Belohnungen.'},hart:{n:'Schwer',d:'Höhere Löhne, knappere Aufträge und mehr Krisen.'},ruhe:{n:'Gemütlich',d:'Ohne Termine und Entscheidungen auf der Baustelle. Team und LKW regeln fast alles allein.'},bau:{n:'Unbegrenztes Geld',d:'Alles ist freigeschaltet, nichts kostet Geld. Ohne Bestenliste.'},
 sanier:{n:'Szenario: Die Altstadt',d:'Kaufe und saniere sechs Altbauten in 18 Monaten.',sc:18},strom:{n:'Szenario: Sauberer Strom',d:'Erzeuge 20.000 kW ohne Kohle, in 24 Monaten.',sc:24},flut:{n:'Szenario: Nach der Flut',d:'Baue zwei Brücken und ein Krankenhaus in 20 Monaten.',sc:20}};
const RS={
 tyre:{n:'Bessere Reifen',s:'Reifen',cost:150e3,m:1,st:2,d:'LKW fahren 20 % schneller'},drill:{n:'Moderne Fördertechnik',s:'Fördertechnik',cost:300e3,m:1,st:2,d:'Abbau 25 % schneller'},winter:{n:'Winterbau',s:'Winterbau',cost:400e3,m:1,st:2,d:'Regen und Winter bremsen den Bau nicht mehr'},
 prec:{n:'Präzisionsmaschinen',s:'Präzision',need:'drill',cost:800e3,m:2,st:3,d:'Fabrikmaschinen 20 % schneller'},recy:{n:'Baustoffrecycling',s:'Recycling',need:'winter',cost:700e3,m:1,st:3,d:'Recycler für die Fabrik: Bauschutt wird zu Beton'},robo:{n:'Robotik',s:'Robotik',need:'prec',cost:1.2e6,m:2,st:3,d:'Roboterarm und Aufzug für die Fabrik'},care:{n:'Vorausschauende Wartung',s:'Wartung',need:'drill',cost:900e3,m:1,st:3,d:'Maschinen verschleißen halb so schnell'},
 load:{n:'Leichtbau-Auflieger',s:'Auflieger',need:'tyre',cost:1.5e6,m:2,st:3,d:'LKW laden 25 % mehr'},sun:{n:'Neue Solar- und Windtechnik',s:'Solar und Wind',need:'drive',cost:3e6,m:2,st:4,d:'Sonne und Wind liefern 30 % mehr'},drive:{n:'Sparsame Antriebe',s:'Antriebe',need:'load',cost:2.5e6,m:2,st:4,d:'Fabrik braucht 25 % weniger Strom'},
 floor:{n:'Zweites Hallengeschoss',s:'Obergeschoss',cost:4e6,m:2,st:4,need:'robo',d:'Doppelte Hallenfläche'},modul:{n:'Modulbau',s:'Modulbau',need:'winter',cost:5e6,m:3,st:4,d:'Baustellen 25 % schneller'},green:{n:'Grüner Beton',s:'Grüner Beton',cost:6e6,m:3,st:4,need:'lab',d:'3 % mehr Geld je Auftrag, zufriedenere Einwohner'},
 ki:{n:'Digitale Angebotsplanung',s:'Angebote',need:'modul',cost:12e6,m:3,st:5,d:'Bessere Chancen bei Ausschreibungen'},smart:{n:'Smarte Gebäude',s:'Smarte Häuser',need:'sun',cost:25e6,m:4,st:5,d:'15 % mehr Miete'}};
const rs=k=>!!S.res.done[k];
const RIV=[{n:'Granitus',v:4e6,d:'Vorsichtig und günstig'},{n:'Pfeilerwerk',v:25e6,d:'Stark bei Brücken und Hallen'},{n:'Viktor Krall Bau',v:160e6,d:'Der Platzhirsch'}];
const SUBS={sped:{n:'Spedition',cost:4e6,inc:60e3,d:'LKW fahren je Stufe 5 % schneller, dazu Fremdaufträge'},beton:{n:'Betonwerk',cost:6e6,inc:40e3,d:'Liefert je Stufe 400 m³ Beton im Monat ins Lager'},immo:{n:'Immobilienfirma',cost:10e6,inc:90e3,d:'Je Stufe 5 % mehr Miete'}};
const CRI={stahl:{n:'Stahlknappheit',up:{steel:1.6,girder:1.55,iron:1.3},d:'Stahl und Träger sind sehr teuer'},zins:{n:'Zinsanstieg',d:'Kreditzinsen sind doppelt so hoch'},boom:{n:'Bauboom',d:'Neue Ausschreibungen bringen 12 % mehr'},flaute:{n:'Flaute',up:{plank:.8,brick:.8,concrete:.8},d:'Aufträge und Baustoffe bringen weniger'}};
const NAMEN=['Aylin','Bernd','Carla','Deniz','Elif','Frank','Greta','Hassan','Ines','Jonas','Kemal','Lena','Marek','Nadja','Oskar','Paula','Rafael','Selma','Timo','Ute','Yusuf','Zoe'];
const CHAP=[
 {n:'Ein leeres Gelände',w:'Jana Berg, Bauleiterin',t:'„Willkommen! Ich habe viele Firmen gründen sehen. Die besten fingen mit Holz an.“',g:'Verkaufe 500 m³ oder Tonnen Rohstoffe.',ok:()=>S.sold>=50,r:40e3},
 {n:'Das erste Dach',w:'Jana Berg, Bauleiterin',t:'„Ein eigenes Sägewerk und eine Hütte. Danach nimmt dich die Stadt ernst.“',g:'Übergib oder vermiete dein erstes Gebäude.',ok:()=>S.built.length>0,r:80e3},
 {n:'Der Bürgermeister',w:'Olaf Steen, Bürgermeister',t:'„Uns fehlen Wohnungen. Bringen Sie Leben in den Ort, und ich vergesse das nicht.“',g:'Bring die Stadt auf 80 Einwohner.',ok:()=>S.pop>=80,r:250e3},
 {n:'Krall schläft nicht',w:'Viktor Krall, Konkurrent',t:'„Nett, Ihre kleine Firma. Bei Ausschreibungen haben Sie gegen mich keine Chance.“',g:'Werde Baukonzern, Stufe 4.',ok:()=>S.stage>=4,r:1e6},
 {n:'Klassenzimmer',w:'Olaf Steen, Bürgermeister',t:'„Die Kinder fahren jeden Morgen zwei Stunden. Bitte bauen Sie uns eine Schule.“',g:'Baue eine Schule.',ok:()=>S.built.includes('school'),r:2e6},
 {n:'Hoch hinaus',w:'Jana Berg, Bauleiterin',t:'„Ein Hochhaus. Davon habe ich mein Leben lang geträumt.“',g:'Baue ein Hochhaus.',ok:()=>S.built.includes('tower'),r:5e6},
 {n:'Das Angebot',w:'Viktor Krall, Konkurrent',t:'„Sie haben mir drei Großprojekte weggenommen. Reden wir über einen Verkauf. Meinen.“',g:'Übernimm einen Konkurrenten.',ok:()=>S.riv.some(r=>r.own),r:15e6},
 {n:'Tor zur Welt',w:'Olaf Steen, Bürgermeister',t:'„Vom Holzplatz zum Flughafen. Diese Stadt trägt Ihre Handschrift.“',g:'Baue den Flughafen.',ok:()=>S.built.includes('airport'),r:50e6}];
const ACH={
 holz:['Erster Euro','Verkaufe Rohstoffe',()=>S.sold>0],hut:['Richtfest','Baue dein erstes Gebäude',()=>S.built.length>0],zehn:['Serienbau','Baue 10 Gebäude',()=>S.built.length>=10],fuenfzig:['Stadtbauer','Baue 50 Gebäude',()=>S.built.length>=50],
 mio:['Erste Million','Besitze 1 Mio. €',()=>S.money>=1e6],mrd:['Milliardär','Besitze 1 Mrd. €',()=>S.money>=1e9],st5:['Ganz oben','Erreiche Stufe 5',()=>S.stage>=5],airport:['Startbahn frei','Baue den Flughafen',()=>S.built.includes('airport')],
 vermieter:['Vermieter','Besitze 5 Mietobjekte',()=>Object.values(S.map).filter(b=>b.k==='b'&&b.own).length>=5],pop:['Kleinstadt','500 Einwohner',()=>S.pop>=500],pop2:['Großstadt','3.000 Einwohner',()=>S.pop>=3000],froh:['Beliebt','Zufriedenheit 85 %',()=>TR.sat>=85],
 forsch:['Tüftler','Erforsche 5 Technologien',()=>Object.keys(S.res.done).length>=5],alles:['Genie','Erforsche alles',()=>Object.keys(S.res.done).length>=Object.keys(RS).length],mini:['Ruhige Hand','Schaffe ein Minispiel mit 90 %',()=>S.cnt.best>=90],
 region:['Expansion','Eröffne eine zweite Region',()=>Object.values(S.regs).some(Boolean)],krall:['Übernahme','Kaufe einen Konkurrenten',()=>S.riv.some(r=>r.own)],boerse:['Börsenglocke','Geh an die Börse',()=>S.ipo.q>0],entwurf:['Architekt','Baue einen eigenen Entwurf',()=>S.built.includes('eigen')],wahl:['Diplomat','Triff 10 Entscheidungen',()=>S.cnt.ev>=10],turm:['Weitblick','Baue den Fernsehturm',()=>S.built.includes('tvtower')],bus:['Alle einsteigen','Baue 5 Haltestellen',()=>Object.values(S.map).filter(t=>t.k==='bus').length>=5],erbe:['Vermächtnis','Gründe eine zweite Firma mit Vermächtnis',()=>legN()>0],altbau:['Alter Charme','Saniere einen Altbau',()=>S.cnt.reno>0]};
const freshPlus=()=>({mode:'frei',seen:0,reg:'home',regs:{},res:{done:{},cur:'',t:0},ppl:[],wk:1,riv:RIV.map(r=>({v:r.v,own:0})),sub:{sped:0,beton:0,immo:0},ipo:{q:0,p:0,v:0,t:0},cri:{k:'',t:240},con:[],offer:[],conT:60,plans:[],care:0,
 inc:0,mon:0,hist:[],ch:0,chOn:1,sc:0,ach:{},et:0,cnt:{out:0,con:0,far:0,fest:0,ext:0,wish:0,ev:0,mini:0,best:0,reno:0,built:0,sold:0,wor:0,sto:0,day:0},ev:{k:'',t:240,l:''},bot:{hand:0,acc:0,bid:0,reno:0,gp:0},leg:{geld:0,bau:0,pay:0,min:0},day:{d:'',l:[],all:0,s:0},mg:0,paint:{c:-1,s:0}});
// Eigene Entwürfe
const USE={wohn:{n:'Wohnungen',k:1},buero:{n:'Büros',k:1.15},laden:{n:'Läden',k:1.1}},FAC={brick:{n:'Ziegel',k:1,st:3},wood:{n:'Holz',k:1.05,st:3},concrete:{n:'Beton',k:.95,st:3},glass:{n:'Glas',k:1.35,st:4}},ROOF={sattel:{n:'Satteldach',k:1,st:3},flach:{n:'Flachdach',k:1,st:3},gruen:{n:'Gründach',k:1.1,st:4}};
const desMax=(f,st)=>f==='wood'?4:[0,0,0,4,8,16,16][st]||4;
const cleanDes=d=>d&&USE[d.u]&&FAC[d.w]&&ROOF[d.r]?{u:d.u,w:d.w,r:d.r,f:Math.max(1,Math.min(16,Math.floor(+d.f)||1))}:null;
const DC={};function desJob(d){const key=d.u+d.w+d.r+d.f;if(DC[key])return DC[key];const f=d.f,pay=Math.round(f*500e3*USE[d.u].k*FAC[d.w].k*ROOF[d.r].k);
 return DC[key]={n:'Eigenes '+(d.u==='wohn'?'Wohnhaus':d.u==='buero'?'Bürohaus':'Geschäftshaus'),st:3,own:1,pay,sub:Math.round(pay*.6),rep:8+4*f,t:3300+1100*f,build:1500+480*f,
  ph:[{concrete:6+3*f},{brick:{brick:8*f},wood:{plank:7*f},concrete:{concrete:10*f},glass:{girder:3*f,concrete:5*f}}[d.w],d.r==='sattel'?{plank:4}:d.r==='flach'?{concrete:6}:{concrete:6,insul:8},d.w==='glass'?{glass:5*f}:{plank:1+f}],
  city:d.u==='wohn'?{pop:12*f}:d.u==='buero'?{jobs:20*f}:{jobs:8*f,fun:60*f}}}
const jobOf=o=>o.des?desJob(o.des):JOBS[o.j],cityOf=b=>{if(b.des)return desJob(b.des).city;const c=CITY[b.j]||{},x=b.ex?.f&&exB[b.j]?1+b.ex.f/exB[b.j][0]:1;return x>1?Object.fromEntries(Object.entries(c).map(([k,v])=>[k,Math.round(v*x)])):c};
// Karte
const LAY={store:'0,-1',fab:'0,1',hq:'1,-1',wood:'-1,1',clay:'-1,-1',stone:'-2,1',iron:'-2,-1',coal:'-3,1',sand:'-3,-1',copper:'-4,-1'},OLD=[[6,1],[7,-1],[8,1],[10,-1],[10,1],[5,-1],[7,1],[6,-1]];
function layout(reg,old=reg==='metro'?8:reg==='home'?3:2){const m={};for(let i=-7;i<=11;i++)m[i+',0']={k:'road'};for(const i of[4,-5,9])for(const j of[-1,1])m[i+','+j]={k:'road'};m['1,-1']={k:'hq'};OLD.slice(0,old).forEach(([i,j])=>m[i+','+j]={k:'b',j:'house',old:1,own:0,c:.3});return m}
let mapV=0,IDX=null,PC={};const touch=()=>{mapV++;IDX=null;PC={}};
const ij=k=>k.split(',').map(Number),DIR=[[0,1],[1,0],[0,-1],[-1,0]],near=k=>{const[i,j]=ij(k);return DIR.map(([a,b])=>(i+a)+','+(j+b))};
const onMap=(k,L=S?.land)=>{const m=/^(-?\d+),(-?\d+)$/.exec(k);return!!m&&(+m[1]>=GI[0]&&+m[1]<=GI[1]&&+m[2]>=GJ[0]&&+m[2]<=GJ[1]||!!L?.[landAt(+m[1],+m[2])])};
function idx(){if(IDX)return IDX;const o=IDX={};for(const k in S.map){const t=S.map[k];if(t.k==='mine')o[t.m]=k;else if(t.k==='s')o['s'+t.n]=k;else if(['store','fab','hq'].includes(t.k))o[t.k]=k}return o}
const tileOf=id=>onMap(id)?id:idx()[id]||'',xz=k=>{const[i,j]=ij(k);return{x:i*TS,z:j*TS}};
const exits=k=>near(k).map((n,d)=>S.map[n]?.k==='road'?d:-1).filter(d=>d>=0);
const faceOf=k=>exits(k)[0]??0; // Richtung der Zufahrt: 0 Süden, 1 Osten, 2 Norden, 3 Westen
// Kürzester Weg vom Lager über Straßen; Ergebnis ist eine Linie mit Längen
function pathOf(t){if(!t)return null;if(t in PC)return PC[t];const a=tileOf('store'),b=tileOf(t);let r=null;
 if(a&&b){const from={},q=[],goal=new Set(near(b).filter(n=>S.map[n]?.k==='road'));for(const d of exits(a)){const n=near(a)[d];from[n]='';q.push(n)}let hit='';
  while(q.length){const n=q.shift();if(goal.has(n)){hit=n;break}for(const m of near(n))if(!(m in from)&&S.map[m]?.k==='road'){from[m]=n;q.push(m)}}
  if(hit){const ks=[];for(let n=hit;n;n=from[n])ks.unshift(n);const P=ks.map(xz),A=xz(a),B=xz(b),mix=(p,o)=>({x:p.x+(o.x-p.x)*.45,z:p.z+(o.z-p.z)*.45}),pts=[mix(A,P[0]),...P,mix(B,P.at(-1))],L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].z-pts[i-1].z));r={pts,L,len:L.at(-1)}}}
 return PC[t]=r}
function posOn(p,s){let i=1;while(i<p.L.length-1&&p.L[i]<s)i++;const a=p.pts[i-1],b=p.pts[i],d=p.L[i]-p.L[i-1]||1,f=Math.max(0,Math.min(1,(s-p.L[i-1])/d));return{x:a.x+(b.x-a.x)*f,z:a.z+(b.z-a.z)*f,dx:(b.x-a.x)/d,dz:(b.z-a.z)/d}}
// Ergiebigkeit eines Feldes je Rohstoff, 60 bis 150 Prozent
const richAt=(k,m)=>{if(S.reg==='home'&&LAY[m]===k)return 1;const[i,j]=ij(k),n=Object.keys(MINES).indexOf(m),q=Math.sin(i*12.9+j*78.2+n*37.7+Object.keys(REG).indexOf(S.reg)*9.1)*43758.5453;return Math.round((.6+.9*(q-Math.floor(q)))*(landAt(i,j)==='west'?1.4:1)*10)/10};
const richOf=k=>{const t=tileOf(k);return t?richAt(t,k)*(REG[S.reg].f[k]||1):1};
const canPut=(k,kind)=>onMap(k)&&(!S.map[k]||kind==='road'&&S.map[k].k==='water')&&(kind==='road'?near(k).some(n=>S.map[n]?.k==='road'):kind==='park'||kind==='mon'||exits(k).length>0);
// Freie Felder, die man von einer Straße aus noch erreichen kann
const reach=()=>{const o=new Set(),q=Object.keys(S.map).filter(k=>S.map[k].k==='road');while(q.length)for(const n of near(q.pop()).map(String))if(!o.has(n)&&onMap(n)&&!S.map[n]){o.add(n);q.push(n)}return o},mapFull=()=>!reach().size,
 landLeft=()=>[...reach()].some(k=>{const[i,j]=ij(k);return!axis(i,j)});
function spot(kind,m){const L=LAY[kind==='mine'?m:kind];if(L&&canPut(L,kind))return L;let best='',bs=-1e9;const o=ij(tileOf(kind==='b'?'hq':'store')||'0,0');
 for(const k of allTiles()){const[i,j]=ij(k);if(axis(i,j)||!canPut(k,kind))continue; // geplante Straßenachsen frei halten
  const d=Math.abs(i-o[0])+Math.abs(j-o[1]),v=(kind==='mine'?richAt(k,m)*10:kind==='b'&&i>1?3:0)-d*(kind==='mine'?.6:1);if(v>bs){bs=v;best=k}}
 if(!best&&kind==='b'&&!landLeft())for(const k of allTiles())if(canPut(k,kind))return k; // erst wenn sonst nichts frei ist, auch auf den Achsen
 return best}
const putAt=(kind,k,m)=>{const p=k&&canPut(k,kind)?k:k?'':spot(kind,m);if(!p)emit('toast','Hier geht das nicht. Das Grundstück muss frei sein und an einer Straße liegen.');return p};
// Vorschlag für die nächste Straße: Querstraßen und parallele Straßen nach festem Muster
function nextRoad(){const want=[];for(const i of[4,-5,9])for(let j=-1;j>=-5;j--)want.push([i,j]);for(const i of[4,-5,9])for(let j=1;j<=3;j++)want.push([i,j]);for(const j of[-3,3])for(let i=GI[0];i<=GI[1];i++)want.push([i,j]);
 for(const i of[12,13,14,15,-8,-9,-10,-11])want.push([i,0]);for(const i of[14,-10])for(const s of[-1,1])for(let j=1;j<=5;j++)want.push([i,j*s]);for(const j of[-3,3])for(const i of[12,13,14,15,-8,-9,-10,-11])want.push([i,j]);for(const i of[4,-5,9])for(let j=-6;j>=-9;j--)want.push([i,j]);for(const i of[3,4,5,6,7,8,9,10,11,-7,-6,-5,-4,-3,-2])want.push([i,-6]);
 const o=[];const free=new Set(want.map(String));let ch=true;while(ch&&o.length<4){ch=false;for(const q of want){const k=q+'';if(!onMap(k)||S.map[k]&&S.map[k].k!=='water'||o.includes(k)||!near(k).some(n=>S.map[n]?.k==='road'||o.includes(n)))continue;o.push(k);ch=true;break}}return o}
const ROADC=25e3,PARKC=80e3;
const valB=b=>payOf(b)*(b.c??1)*(1+.05*innS(b)/100),renoC=b=>Math.round((1-(b.c??1))*payOf(b)*.35);
// Stadt
const TR={v:1,rent:1,sat:60,load:0,cap:{pop:0,jobs:0,edu:0,med:0,fun:0,road:0,parks:0,safe:0,bus:0,mon:0}};
function city(dt){const c={pop:0,jobs:0,edu:0,med:0,fun:0,road:0,parks:0,noise:0,safe:0,bus:0,mon:0};let nl=0;for(const k in S.map){const t=S.map[k];if(t.k==='road')c.road++;else if(t.k==='park')c.parks+=landOf(k)==='wald'?2:1;else if(t.k==='bus')c.bus++;else if(t.k==='mon')c.mon++;else if(t.k==='mine')c.noise+=t.m==='wood'?.3:1;else if(t.k==='fab')c.noise+=1.5;else if(t.k==='b'){if(t.li)nl+=.8;if(t.own){if(t.in&&innS(t)>=60)nl+=.4;if(t.ex?.b)nl+=.2}const q=cityOf(t);for(const x in q)c[x]+=q[x]*(x==='pop'?t.c??1:1)}}
 c.nice=Math.min(8,nl)+wwDone()*1.5;c.jobs+=20+Object.keys(S.mines).length*8+(S.hall?25*S.hall:0)+S.trucks.length*2;TR.cap=c;const P=Math.max(1,S.pop),cov=(a,from)=>P<from?1:Math.min(1,a/P);
 TR.load=Math.min(1.5,(P*.12*(1-Math.min(.5,c.bus*60/Math.max(150,P)))+truckLoad())/(c.road*4));TR.v=TR.load<.7?1:Math.max(.55,1-(TR.load-.7)*.6);
 const want=48+14*Math.min(1,c.jobs/P*2)+13*(cov(c.edu*5,150)*2-1)+13*(cov(c.med,400)*2-1)+8*Math.min(1,c.fun/P)+Math.min(14,c.parks*3*Math.sqrt(100/Math.max(100,P/3)))-c.noise*1.2-Math.max(0,TR.load-.7)*28+(rs('green')?4:0)+(rs('klima')?8:0)+(setOk('foss')?3:0)+(P<300?0:cov(c.safe,300)*8-4)+Math.min(6,c.mon*2)+c.nice+(hqHas('aqua')?2:0);
 TR.want=Math.max(5,Math.min(100,want));TR.sat+=(TR.want-TR.sat)*Math.min(1,dt*.05);TR.rent=.7+.5*TR.sat/100;
 const target=c.pop*Math.min(1,.25+TR.sat/80)*Math.min(1,.5+c.jobs/P);S.pop=Math.max(0,S.pop+(target-S.pop)*Math.min(1,dt*.02))}
function need(j){const c=TR.cap,q=CITY[j]||{},P=S.pop;if(j==='school')return P<150?0:Math.max(0,1-c.edu*5/P);if(j==='hospital')return P<400?0:Math.max(0,1-c.med/P);if(q.safe)return P<300?0:Math.max(0,1-c.safe/P);if(q.pop)return Math.max(0,Math.min(1,P/Math.max(20,c.pop)*(c.jobs>P?1:.4)));if(q.fun>400)return P<300?0:Math.max(0,1-c.fun/P);if(q.road)return Math.max(0,Math.min(1,TR.load-.5));if(q.jobs)return Math.max(0,Math.min(1,1-c.jobs/Math.max(60,P)));return 0}
// Personal mit Namen
const person=k=>({n:NAMEN[Math.floor(R()*NAMEN.length)]+' '+'ABDEFGHKLMNPRSTW'[Math.floor(R()*16)]+'.',k,x:Math.round(R()*10)/10,h:65});
const crewK=()=>{const l=S.ppl.filter(p=>p.k==='m');if(!l.length)return 1;return l.reduce((a,p)=>a+(1+.04*p.x)*(.9+.2*p.h/100),0)/l.length/1.03};
// Konzern
const value=()=>Math.max(0,(S.mode==='bau'?0:S.money)-S.loan+Object.values(S.map).reduce((a,b)=>a+(b.k==='b'&&b.own?valB(b):0),0)+Object.values(S.regs).reduce((a,r)=>a+(r?(r.rent||0)*20:0),0)+[0,.2,.5,3,15,80,400][S.stage]*1e6+Object.keys(SUBS).reduce((a,k)=>a+S.sub[k]*SUBS[k].cost*.8,0)+S.riv.reduce((a,r)=>a+(r.own?r.v:0),0)+Object.keys(S.ww.done).reduce((a,k)=>a+wwTot(k)*.8,0));
const subInc=()=>Object.keys(SUBS).reduce((a,k)=>a+S.sub[k]*SUBS[k].inc,0)+S.riv.reduce((a,r)=>a+(r.own?r.v*.012:0),0);
const lost=j=>{const l=S.riv.map((r,i)=>[r,i]).filter(([r])=>!r.own);if(!l.length)return'eine kleine Firma aus der Nachbarschaft';const[r,i]=pick(l);r.v+=JOBS[j].pay*.04;return RIV[i].n};
function newOffer(){const ks=Object.keys(MAT).filter(m=>m!=='rubble'&&(MAT[m].raw?S.mines[m]:S.stage>=MAT[m].s&&Object.values(S.cells).some(c=>PARTS[c.t].out===m)));if(!ks.length||S.offer.length>=3)return;const m=pick(ks),n=Math.round((10+R()*20)*(S.stage-.5))*2;S.offer.push({m,n,p:Math.round(MAT[m].p*(1.4+R()*.5)*100)/100,mo:3+Math.floor(R()*4),left:420})}
function month(){
 S.hist.push({r:Math.round(S.inc),v:Math.round(value())});if(S.hist.length>60)S.hist.shift();S.inc=0;monthMore();
 S.con=S.con.filter(c=>{const g=c.n*Q*c.p;if(S.stock[c.m]>=c.n){S.stock[c.m]-=c.n;gain(g);bk('vk',g);S.sold+=c.n;S.cnt.con++;emit('toast','Liefervertrag erfüllt: '+eur(g))}else{S.money=Math.max(0,S.money-g*.3);S.rep=Math.max(0,S.rep-5);emit('toast',MAT[c.m].n+' fehlt für den Liefervertrag. Vertragsstrafe '+eur(g*.3))}return--c.mo>0});
 for(const b of Object.values(S.map))if(b.k==='b'&&b.own)b.c=Math.max(.35,(b.c??1)-(S.chef?.018:.006));
 if(S.sub.beton&&S.stock.concrete<cap())stockIn('concrete',Math.min(cap()-S.stock.concrete,40*S.sub.beton));
 for(const r of S.riv)r.v*=r.own?1.004:1+.008+R()*.01;
 const aim=[35,65,92][S.wk];for(const p of[...S.ppl]){p.h+=(aim-p.h)*.35;if(S.sites.some(s=>s&&s.p<1))p.x=Math.min(5,Math.round((p.x+(hqHas('buch')?.24:.12))*100)/100);if(p.h<42&&R()<.12&&S.staff[p.k]>0){emit('toast',p.n+' hat gekündigt. Bessere Löhne halten dein Team.');S.staff[p.k]--;S.ppl.splice(S.ppl.indexOf(p),1);team()}}
 if(S.chef?fuOn('wer'):S.care){const c=service();if(pay(c))for(const k in S.cells)S.cells[k].v=0}
 if(S.ipo.q&&++S.ipo.t>=3){S.ipo.t=0;const v=value(),g=v/Math.max(1,S.ipo.v)-1,div=Math.max(0,v-S.ipo.v)*S.ipo.q/100*.15;S.ipo.v=v;S.money=Math.max(0,S.money-div);if(g>=.03){S.ipo.p*=1+Math.min(.25,g);S.rep+=10;emit('toast','Quartal über den Erwartungen. Der Kurs steigt.')}else{S.ipo.p*=.92;S.rep=Math.max(0,S.rep-8);emit('toast','Die Aktionäre sind enttäuscht. Kurs und Ruf sinken.')}}
 if(S.chef)chefMonth()}
let cyT=0;
function stepPlus(dt){
 if(S.mode==='bau')S.money=1e10;
 if((cyT+=dt)>=1){city(cyT);cyT=0;if(R()<.02&&S.offer.length<2&&S.stage>1)newOffer();
  for(const k in ACH)if(!S.ach[k]&&ACH[k][2]()){S.ach[k]=1;S.rep+=3;emit('toast','Erfolg: '+ACH[k][0]);emit('snd','done')}
  if(S.sc===0&&MODES[S.mode].sc){if(scDone()){S.sc=1;emit('toast','Szenario geschafft!');emit('snd','done')}else if(dayNo()>MODES[S.mode].sc)S.sc=2}}
 S.offer=S.offer.filter(o=>(o.left-=dt)>0);
 const n=dayNo()-1;if(n>S.mon){S.mon=n;month()}
 if(S.res.cur&&(S.res.t-=dt*(hqHas('plan')?1.1:1))<=0){S.res.done[S.res.cur]=1;emit('toast','Erforscht: '+RS[S.res.cur].n);emit('snd','done');S.res.cur=''}
 S.mg=Math.max(0,S.mg-dt);stepMore(dt);
 if(S.stage>=3&&(S.cri.t-=dt)<=0){if(S.cri.k){S.cri={k:'',t:(S.mode==='hart'?1200:2200)+R()*1200};emit('toast','Die Marktlage hat sich beruhigt.')}else{S.cri={k:pick(Object.keys(CRI)),t:1200};emit('toast',CRI[S.cri.k].n+': '+CRI[S.cri.k].d+'.')}}}
const scDone=()=>S.mode==='sanier'?S.cnt.reno>=6:S.mode==='strom'?S.plant.solar*PLANT.solar.kw+S.plant.wind*PLANT.wind.kw>=20000:S.built.filter(j=>j==='bridge').length>=2&&S.built.includes('hospital');
function storyGoal(){const M=MODES[S.mode];if(M.sc)return S.sc===1?'Szenario geschafft! Du kannst weiterspielen.':S.sc===2?'Die Zeit ist abgelaufen. Du kannst weiterspielen oder neu beginnen.':`${M.d} Noch ${Math.max(0,M.sc-dayNo()+1)} Monate.`;
 if(S.mode==='kamp'&&CHAP[S.ch])return CHAP[S.ch].ok()?`Kapitel ${S.ch+1} geschafft. Hol dir die Belohnung unter „Firma“, „Aufgaben“.`:`Kapitel ${S.ch+1}: ${CHAP[S.ch].g}`;return''}
// Startbedingungen der Spielarten
function setMode(s){if(s.mode==='hart')s.money=200e3;
 if(s.mode==='bau'){s.stage=6;s.money=1e10;s.tut=0}
 if(MODES[s.mode].sc){s.tut=0;s.capL=3;s.hall=1;s.map[LAY.store]={k:'store'};s.map[LAY.fab]={k:'fab'};for(const m of['wood','clay','stone']){s.mines[m]={l:3,b:60};s.map[LAY[m]]={k:'mine',m}}s.trucks=Array.from({length:4},newTruck);s.stage=s.mode==='sanier'?3:s.mode==='strom'?4:5;s.money=s.mode==='sanier'?1.6e6:s.mode==='strom'?22e6:40e6;if(s.mode==='sanier')s.map={...layout('home',8),...s.map}
  if(s.mode==='flut'){s.rep=350;s.capL=6;s.hall=2;for(const m of['iron','coal','sand','copper']){s.mines[m]={l:3,b:60};s.map[LAY[m]]={k:'mine',m}}s.stock={...s.stock,cement:200,girder:200,concrete:300}}}
 return s}
// Regionen
function travel(k){if(k===S.reg||!REG[k]||!S.regs[k])return;const r={rent:rent()};for(const f of RF)r[f]=S[f];const n=S.regs[k];delete S.regs[k];S.regs[S.reg]=r;S.reg=k;for(const f of RF)S[f]=n[f];setHall();touch();TR.sat=60;team();reserve();if(S.chef){S.cx.pr=-1;S.cx.te=null;fillRq()}}
Object.assign(ACT,{
 road(x){const k=at2(x)[1]||x;if(canPut(k,'road')&&pay(roadC(k))){const w=S.map[k]?.k==='water';S.map[k]={k:'road'};if(w)S.map[k].w=1;touch()}},
 roadAuto(){for(const k of nextRoad())ACT.road('@'+k)},
 park(x){const k=at2(x)[1]||spot('park');if(k&&canPut(k,'park')&&pay(PARKC)){S.map[k]={k:'park'};touch()}},
 move(x){const[id,k]=at2(x),o=tileOf(id);if(!o||!canPut(k,S.map[o].k))return emit('toast','Hier geht das nicht. Das Grundstück muss frei sein und an einer Straße liegen.');if(!pay(moveC(id)))return;S.map[k]=S.map[o];delete S.map[o];if(S.map[k].k==='s')S.sites[S.map[k].n].tile=k;touch()},
 raze(k){const t=S.map[k];if(!t)return;if(t.w){S.map[k]={k:'water'};return touch()}if(t.k==='hill'){if(!pay(HILLC))return;stockIn('stone',60,0);stockIn('clay',30,0);delete S.map[k];return touch()}if(t.k==='b'){if(!t.own||!pay(jobOf(t).pay*.03))return;S.stock.rubble+=Math.round(jobOf(t).pay/2e5)+4}else if(!TILE[t.k])return;delete S.map[k];touch()},
 buyB(k){const t=S.map[k];if(t?.k==='b'&&!t.own&&pay(buyC(t)))t.own=1,touch()},
 sellB(k){const t=S.map[k];if(t?.k==='b'&&t.own){t.own=0;gain(valB(t)*.95);touch();emit('snd','cash')}},
 reno(k){const t=S.map[k];if(t?.k==='b'&&t.own&&(t.c??1)<.95&&pay(renoC(t))){t.c=1;if(t.old){delete t.old;S.cnt.reno++;S.rep+=8}S.stock.rubble+=2;touch()}},
 fixDef(i){const s=S.sites[i];if(s?.def&&pay(defC(s)))s.def=0},
 own(x){const[a,k]=at2(x),d=cleanDes(JSON.parse(a));if(d&&S.stage>=Math.max(FAC[d.w].st,ROOF[d.r].st)&&d.f<=desMax(d.w,S.stage))begin('eigen',0,'',k,d)},
 res(k){const D=RS[k];if(!S.res.cur&&!rs(k)&&S.stage>=D.st&&(!D.need||rs(D.need))&&pay(D.cost))S.res={...S.res,cur:k,t:S.mode==='bau'?1:D.m*DAY}},
 train(i){const p=S.ppl[i];if(p&&p.x<5&&pay(trainC(p))){p.x=Math.min(5,p.x+1);p.h=Math.min(100,p.h+10)}},
 wk(v){S.wk=+v},maint(){if(pay(service()))for(const k in S.cells)S.cells[k].v=0},
 con(i){const o=S.offer[i];if(o&&S.con.length<4){S.offer.splice(i,1);S.con.push({m:o.m,n:o.n,p:o.p,mo:o.mo})}},
 subs(k){if(S.stage>=4&&S.sub[k]<5&&pay(subC(k)))S.sub[k]++},
 take(i){const r=S.riv[i];if(r&&!r.own&&S.stage>=4&&pay(r.v*1.4)){r.own=1;S.rep+=40;emit('toast',RIV[i].n+' gehört jetzt dir.');emit('snd','done')}},
 ipo(d){if(S.stage<5)return;const v=value();if(+d>0){if(S.ipo.q>=45)return;if(!S.ipo.q){S.ipo.p=100;S.ipo.v=v;S.ipo.t=0}S.ipo.q+=15;S.money+=v*.15*S.ipo.p/100}else if(S.ipo.q&&pay(v*.15*S.ipo.p/100*1.05))S.ipo.q-=15},
 region(k){const D=REG[k];if(S.regs[k])return travel(k);if(k===S.reg||S.stage<D.st||!pay(D.cost))return;const r=freshReg();r.map=layout(k);r.capL=4;r.map[LAY.store]={k:'store'};r.map[LAY.wood]={k:'mine',m:'wood'};r.mines.wood={l:3,b:0};r.trucks=[newTruck(),newTruck()];r.rent=0;S.regs[k]=r;travel(k);emit('toast','Willkommen: '+D.n)},
 chap(){const c=CHAP[S.ch];if(S.mode==='kamp'&&c?.ok()){gain(c.r);S.rep+=10;S.ch++;emit('snd','done')}},
 paintC(v){S.paint.c=+v},paintS(v){S.paint.s=+v},care(){S.care=S.care?0:1},delPlan(i){S.plans.splice(i,1);F.plan=null;if(F.tool==='plan')F.tool='sel'}});
const moveC=id=>({store:80e3,fab:200e3,hq:100e3}[id]||(MINES[id]?MINES[id].cost*.3:0)),buyC=b=>Math.round(b.old?jobOf(b).pay*.4:valB(b)*1.05),defC=s=>Math.round(s.def*s.pay*.012),trainC=p=>Math.round(4000*(1+p.x)),subC=k=>Math.round(SUBS[k].cost*1.7**S.sub[k]);
// Ergebnis eines Minispiels, q von 0 bis 100
function miniDone(k,q){S.mg=60;if(q<40)return emit('toast','Das ging daneben. In einer Minute kannst du es wieder versuchen.');S.cnt.mini++;S.cnt.best=Math.max(S.cnt.best,q);
 if(k==='kran'){const s=S.sites.find(s=>s&&s.p<1);if(s){const o=s.p,q4=Math.ceil(s.p*4+1e-9)/4;s.p=Math.min(q4-.001,delivered(s),s.p+.1*q/100);s.p=Math.max(o,s.p);emit('toast',jobOf(s).n+': Baufortschritt +'+Math.round((s.p-o)*100)+' %')}}
 if(k==='bagger'){const m=pick(Object.keys(S.mines));S.mines[m].b+=Math.round(mineCap(m)*q/100);emit('toast',MINES[m].n+': '+qty(m,Math.round(mineCap(m)*q/100))+' zusätzlich gefördert')}
 if(k==='lkw'){const g=[4e3,12e3,40e3,150e3,500e3,2e6][S.stage-1]*q/100;gain(g);emit('toast','Eilfahrt geschafft: '+eur(g))}emit('snd','cash')}
// Spielstände prüfen
function cleanPlus(f,o,N,I){
 f.mode=Object.hasOwn(MODES,o.mode)?o.mode:'frei';f.reg=typeof o.reg==='string'&&Object.hasOwn(REG,o.reg)?o.reg:'home';f.seen=o.seen?1:0;f.wk=I(o.wk,1,2);f.care=o.care?1:0;f.inc=N(o.inc);f.ch=I(o.ch,0,CHAP.length);f.sc=I(o.sc,0,2);f.mg=N(o.mg,0,60);f.et=I(o.et,0,20);for(const k in f.bot)f.bot[k]=o.bot?.[k]?1:0;for(const k in f.leg)f.leg[k]=I(o.leg?.[k],0,20);f.ev={k:typeof o.ev?.k==='string'&&Object.hasOwn(EV,o.ev.k)?o.ev.k:'',t:N(o.ev?.t,240,1500),l:String(o.ev?.l||'').slice(0,10)};
 f.mon=o.mon==null?Math.floor((8+f.time/DAY*24)/24):I(o.mon);
 for(const k in RS)if(o.res?.done?.[k])f.res.done[k]=1;if(typeof o.res?.cur==='string'&&Object.hasOwn(RS,o.res.cur)){f.res.cur=o.res.cur;f.res.t=N(o.res.t,60,6000)*(o.v===2?2.5:1)}
 for(const k in STAFF){const l=(Array.isArray(o.ppl)?o.ppl:[]).filter(p=>p?.k===k).slice(0,f.staff[k]);for(let i=0;i<f.staff[k];i++){const p=person(k),q=l[i];if(q){p.n=String(q.n).slice(0,20);p.x=N(q.x,0,5);p.h=N(q.h,65,100)}f.ppl.push(p)}}
 f.riv=RIV.map((r,i)=>({v:N(o.riv?.[i]?.v,r.v,1e13),own:o.riv?.[i]?.own?1:0}));for(const k in SUBS)f.sub[k]=I(o.sub?.[k],0,5);
 for(const k of['q','p','v','t'])f.ipo[k]=N(o.ipo?.[k],0,1e13);f.ipo.q=Math.min(45,f.ipo.q);f.cri={k:typeof o.cri?.k==='string'&&Object.hasOwn(CRI,o.cri.k)?o.cri.k:'',t:N(o.cri?.t,240,4000)};
 const D=a=>(Array.isArray(a)?a:[]).filter(c=>c&&MAT[c.m]).slice(0,4).map(c=>({m:c.m,n:Math.max(1,I(c.n,10,1e4)),p:N(c.p,1,1e5),mo:Math.max(1,I(c.mo,1,12)),left:N(c.left,60,600)}));f.con=D(o.con);f.offer=D(o.offer);
 f.plans=(Array.isArray(o.plans)?o.plans:[]).slice(0,8).map(p=>({n:String(p?.n||'Bauplan').slice(0,30),w:I(p?.w,1,20),h:I(p?.h,1,20),c:(Array.isArray(p?.c)?p.c:[]).slice(0,250).filter(q=>Array.isArray(q)&&typeof q[2]==='string'&&Object.hasOwn(PARTS,q[2])).map(q=>[I(q[0],0,20),I(q[1],0,20),q[2],I(q[3],0,3),MAT[q[4]]?q[4]:''])}));
 f.hist=(Array.isArray(o.hist)?o.hist:[]).slice(-60).map(h=>({r:N(h?.r,0,1e13),v:N(h?.v,0,1e13)}));for(const k in ACH)if(o.ach?.[k])f.ach[k]=1;for(const k in f.cnt)f.cnt[k]=N(o.cnt?.[k]);
 if(Array.isArray(o.day?.l))f.day={d:String(o.day.d).slice(0,10),l:o.day.l.filter(q=>q&&typeof q.k==='string'&&Object.hasOwn(DAYK,q.k)).slice(0,3).map(q=>({k:q.k,n:Math.max(1,N(q.n,1)),b:N(q.b),ok:q.ok?1:0})),all:o.day.all?1:0,s:I(o.day.s,0,999)};f.paint={c:Math.floor(Math.max(-1,Math.min(5,+(o.paint?.c??-1)||0))),s:I(o.paint?.s,0,2)}}
function cleanMap(f,o,N,I,reg){const m={};
 if(o.map&&typeof o.map==='object')for(const k in o.map){const t=o.map[k];if(!onMap(k,f.land)||!t)continue;
  if(Object.hasOwn(TILE,t.k)||t.k==='hq'||t.k==='store'&&f.capL||t.k==='fab'&&f.hall)m[k]=t.w&&WATER.includes(k)?{k:t.k,w:1}:{k:t.k};else if(t.k==='hill'&&HILLT.includes(k))m[k]={k:'hill'};else if(t.k==='mine'&&typeof t.m==='string'&&f.mines[t.m])m[k]={k:'mine',m:t.m};else if(t.k==='s'&&f.sites[t.n]&&!f.sites[t.n].tile){f.sites[t.n].tile=k;m[k]={k:'s',n:+t.n}}
  else if(t.k==='b'){const des=t.j==='eigen'?cleanDes(t.des):null;if(!des&&!(typeof t.j==='string'&&Object.hasOwn(JOBS,t.j)))continue;m[k]={k:'b',j:t.j,own:t.own?1:0,c:N(t.c,1,1)};if(des)m[k].des=des;if(t.old)m[k].old=1;cleanB(m[k],t,N,I)}}
 else Object.assign(m,layout(reg));
 landFill(m,f.land,0);
 // Was noch keinen Platz hat, etwa aus Version 0.11, bekommt einen
 const old=S;S={map:m,reg,capL:f.capL,land:f.land};touch();for(const k in m)if(m[k].k==='b'&&byWater(k))m[k].ws=1;const has=id=>!!tileOf(id),set=(kind,t,mm)=>{let k=spot(kind,mm);for(let n=0;!k&&n<20;n++){for(const r of nextRoad())m[r]={k:'road'};k=spot(kind,mm)}if(k){m[k]=t;touch()}return k};
 if(!has('hq'))set('hq',{k:'hq'});if(f.capL&&!has('store'))set('store',{k:'store'});if(f.hall&&!has('fab'))set('fab',{k:'fab'});for(const k in f.mines)if(!has(k))set('mine',{k:'mine',m:k},k);
 f.sites.forEach((s,i)=>{if(s&&!s.tile){s.tile=set('b',{k:'s',n:i})||'';if(!s.tile)f.sites[i]=null}});
 if(!o.map&&reg==='home'){const own={...o.own};f.built.slice(-24).forEach(j=>{const t={k:'b',j,own:own[j]>0?1:0,c:1};if(own[j]>0)own[j]--;set('b',t)});for(const j in own)if(JOBS[j])f.money+=Math.floor(Math.min(500,+own[j]||0))*JOBS[j].pay*.95}
 S=old;touch();f.map=m}
