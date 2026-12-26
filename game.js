// Spieldaten und Simulation: Abbau, Transport, Lager, Markt, Baustellen, Personal, Strom, Ereignisse, Stufen
// p: Verkaufspreis in Euro je echter Einheit, w: Wert des Materials in einem Bauauftrag. Bauen lohnt sich viel mehr als Verkaufen. Ein Spielteil steht für Q Einheiten, eine Fahrt für viele echte Fahrten.
const Q=10;
const MAT={
 wood:{n:'Holz',u:'m³',c:'#9a6a3c',p:25,w:125,raw:1},clay:{n:'Lehm',u:'t',c:'#b9643c',p:5,w:15,raw:1},stone:{n:'Stein',u:'t',c:'#8b8f94',p:6,w:20,raw:1},
 sand:{n:'Sand',u:'t',c:'#e2c579',p:6,w:18,raw:1},coal:{n:'Kohle',u:'t',c:'#33353a',p:28,w:120,raw:1},iron:{n:'Eisenerz',u:'t',c:'#8a4a3a',p:24,w:90,raw:1},copper:{n:'Kupferkonzentrat',u:'t',c:'#3f8f7a',p:550,w:2600,raw:1},
 plank:{n:'Bretter',u:'m³',c:'#d9a866',p:65,w:380,s:2},brick:{n:'Ziegel',u:'t',c:'#cf4b30',p:35,w:180,s:2},concrete:{n:'Beton',u:'m³',c:'#b9bcb8',p:30,w:150,s:3},
 steel:{n:'Stahl',u:'t',c:'#7f93a8',p:130,w:700,s:3},girder:{n:'Stahlträger',u:'t',c:'#4c6078',p:230,w:1300,s:3},glass:{n:'Glas',u:'t',c:'#8fd3dc',p:150,w:800,s:4},
 cement:{n:'Zement',u:'t',c:'#d8d5c8',p:28,w:130,s:4},insul:{n:'Dämmung',u:'m³',c:'#e7d36a',p:45,w:220,s:4},window:{n:'Fenster',u:'Stück',c:'#5fa8c9',p:120,w:600,s:4},
 rubble:{n:'Bauschutt',u:'t',c:'#a08f7d',p:4,w:12,s:3},
 pipe:{n:'Rohre',u:'t',c:'#5d6b75',p:210,w:1200,s:5},cable:{n:'Kabel',u:'t',c:'#d2662a',p:1500,w:9000,s:5}};
const MINES={
 wood:{n:'Forst',st:1,cost:90e3},clay:{n:'Lehmgrube',st:1,cost:50e3},stone:{n:'Steinbruch',st:1,cost:100e3},
 iron:{n:'Eisenmine',st:3,cost:500e3},coal:{n:'Kohlemine',st:3,cost:400e3},sand:{n:'Sandgrube',st:3,cost:200e3},copper:{n:'Kupfermine',st:5,cost:15e6}};
const SITES=[{st:2},{st:3},{st:4},{st:5},{st:5}]; // gleichzeitige Baustellen je Stufe
// Tempo des Spiels: Bauzeit und Material je Stufe. So dauert der Weg bis zum Flughafen rund 20 Stunden.
const PACE={build:[0,1,14,48,84,100],mat:[0,1,1,1.4,1.6,1.8],mine:.15,lvl:1.45};
const digs=l=>PACE.mine*l**PACE.lvl; // Förderung je Sekunde nach Ausbaustufe
const PHASES=['Fundament','Rohbau','Dach','Ausbau'];
// pay: Auftragssumme, sub: Fremdleistungen (Planung, Haustechnik, Subunternehmer)
const JOBS={
 hut:{n:'Hütte',st:2,ph:[{brick:3},{plank:6},{plank:4},{brick:2}],pay:120e3,sub:45e3,rep:10,t:240,build:20},
 garage:{n:'Doppelgarage',st:2,ph:[{brick:3},{brick:5},{plank:4},{brick:1}],pay:70e3,sub:22e3,rep:12,t:300,build:25},
 house:{n:'Wohnhaus',st:3,ph:[{concrete:9},{brick:8,concrete:3},{plank:3},{plank:1,brick:2}],pay:500e3,sub:250e3,rep:25,t:480,build:45},
 depot:{n:'Lagerhalle',st:3,ph:[{concrete:45},{girder:5,brick:6},{girder:3},{concrete:15}],pay:1.8e6,sub:1.2e6,rep:30,t:600,build:45},
 office:{n:'Bürogebäude',st:4,ph:[{concrete:60},{girder:20,concrete:80},{girder:5,concrete:20},{glass:30}],pay:12e6,sub:9.6e6,rep:50,t:800,build:70},
 school:{n:'Schule',st:4,ph:[{concrete:80},{brick:150},{concrete:40,insul:60},{window:60}],pay:15e6,sub:12.2e6,rep:60,t:900,build:80},
 tower:{n:'Hochhaus',st:4,ph:[{concrete:130},{girder:100,concrete:220},{girder:20,concrete:50},{glass:100}],pay:80e6,sub:66e6,rep:120,t:1500,build:120},
 bridge:{n:'Brücke',st:5,ph:[{cement:120},{girder:100},{girder:50},{cable:20}],pay:45e6,sub:37e6,rep:90,t:1200,build:110},
 hospital:{n:'Krankenhaus',st:5,ph:[{concrete:150},{concrete:200,pipe:30},{insul:150},{window:200,cable:30,pipe:30}],pay:150e6,sub:125e6,rep:130,t:1600,build:130},
 stadium:{n:'Stadion',st:5,ph:[{cement:250},{concrete:450},{girder:200},{cable:25}],pay:180e6,sub:151e6,rep:180,t:2000,build:160},
 airport:{n:'Flughafen',st:5,ph:[{cement:400},{girder:180},{girder:70,pipe:150},{window:250,cable:60}],pay:600e6,sub:500e6,rep:300,t:2600,build:200},
 funpark:{n:'Freizeitpark',st:4,ph:[{concrete:60},{girder:40,plank:40},{girder:20},{plank:30,glass:10}],pay:28e6,sub:22e6,rep:80,t:1000,build:90},
 fire:{n:'Feuerwache',st:4,ph:[{concrete:50},{brick:60},{girder:10,concrete:20},{window:40}],pay:9e6,sub:7.2e6,rep:50,t:800,build:70},
 museum:{n:'Museum',st:4,ph:[{concrete:80},{brick:60,concrete:60},{girder:30},{glass:50}],pay:22e6,sub:17.8e6,rep:85,t:1000,build:85},
 tvtower:{n:'Fernsehturm',st:5,ph:[{cement:200},{concrete:300},{girder:120},{cable:20,glass:40}],pay:95e6,sub:78e6,rep:160,t:1500,build:130},
 windpark:{n:'Windpark',st:4,reg:'coast',ph:[{concrete:90},{girder:90},{girder:40},{glass:20}],pay:38e6,sub:31e6,rep:90,t:1000,build:90},
 tunnel:{n:'Tunnel',st:4,reg:'mount',ph:[{cement:80},{concrete:160},{girder:50},{pipe:0,glass:20}],pay:60e6,sub:49e6,rep:110,t:1300,build:120},
 dam:{n:'Staudamm',st:5,reg:'mount',ph:[{cement:350},{concrete:500},{girder:120},{pipe:80,cable:15}],pay:260e6,sub:217e6,rep:210,t:2200,build:180}};
JOBS.farm={n:'Bauernhof',st:3,ph:[{concrete:10},{plank:14},{plank:8},{brick:6}],pay:900e3,sub:520e3,rep:30,t:520,build:48};
JOBS.zoo={n:'Zoo',st:4,ph:[{concrete:70},{plank:60,brick:40},{girder:24,plank:20},{glass:30}],pay:24e6,sub:19e6,rep:90,t:1000,build:90};
delete JOBS.tunnel.ph[3].pipe;
for(const j in JOBS){const J=JOBS[j],k=PACE.mat[J.st];let x=0;for(const p of J.ph)for(const m in p){const n=Math.max(1,Math.round(p[m]*k));x+=(n-p[m])*Q*MAT[m].w;p[m]=n}J.pay=Math.round((J.pay+x*1.15)/1e3)*1e3;J.build=Math.round(J.build*PACE.build[J.st]);J.t=Math.round(J.t+J.build*1.4)}
// Wirkung auf die Stadt: Wohnplätze, Arbeitsplätze, Plätze in Schule und Klinik, Freizeit, Verkehr
const CITY={hut:{pop:4},garage:{},house:{pop:12},depot:{jobs:40},office:{jobs:150},school:{jobs:30,edu:600},tower:{pop:300},bridge:{road:12},hospital:{jobs:200,med:2500},stadium:{jobs:60,fun:4000},airport:{jobs:900,fun:500},funpark:{jobs:80,fun:2500},fire:{jobs:40,safe:3000},museum:{jobs:50,fun:1800},tvtower:{jobs:40,fun:1500},windpark:{jobs:10},tunnel:{road:10},dam:{jobs:30,fun:200},farm:{jobs:20,fun:150},zoo:{jobs:70,fun:3200}};
const WISH={eil:{n:'Besonders schnell',d:'40 % weniger Zeit, dafür 8 % statt 3 % Bonus'},holz:{n:'Nur Holz',d:'Bretter statt Ziegel, 5 % höhere Auftragssumme'},ing:{n:'Mit Ingenieurteam',d:'5 % mehr, wenn das Ingenieurteam mindestens den halben Bau begleitet'}};
const WOODEN=['hut','garage','house'];
const STAFF={m:{n:'Maurerkolonne',ps:6,fee:10e3,wage:27e3,max:4,d:'Beschleunigt den Bau um 0,4×'},k:{n:'Kranführer',ps:2,fee:4e3,wage:10400,max:1,d:'Bedienen einen Kran im Wechsel'},i:{n:'Ingenieurteam',ps:3,fee:15e3,wage:21e3,max:1,d:'Bis zu 2 % mehr Geld für den Auftrag'}};
const MACH={bagger:{n:'Bagger',cost:120e3,d:'Fundament doppelt so schnell'},pumpe:{n:'Betonpumpe',cost:250e3,d:'Fundament und Rohbau 1,5× so schnell'},kran:{n:'Turmdrehkran',cost:180e3,d:'Rohbau und Dach doppelt so schnell, braucht Kranführer'}};
const PLANT={solar:{n:'Solarfeld',cost:800e3,kw:1000,max:12,st:3,d:'nur bei Tag, wenig bei Regen'},wind:{n:'Windrad',cost:4.5e6,kw:3000,max:6,st:3,d:'je nach Wind'},coalp:{n:'Kohlekraftwerk',cost:20e6,kw:10000,max:4,st:3,d:'verbrennt bis zu 80 t Kohle pro Minute'}};
const FR={train:{n:'Bahnhof',v:'Zug',st:3,cost:3e6,iv:60,cap:200,k:1.15},ship:{n:'Hafen',v:'Schiff',st:4,cost:25e6,iv:150,cap:600,k:1.3}};
const STAGES=[null,{n:'Rohstoffhändler',loan:200e3},{n:'Handwerksbetrieb',fee:20e3,sold:50,gift:250e3,loan:1e6,gives:'die Fabrikhalle, Sägewerk, Ziegelofen, Personal und die erste Baustelle'},
 {n:'Bauunternehmen',fee:600e3,rep:40,gift:1e6,loan:5e6,gives:'Eisen, Kohle, Sand, Stahl, Beton, eigene Energie, den Bahnhof und eine zweite Baustelle'},
 {n:'Baukonzern',fee:5e6,rep:120,gift:3e6,loan:30e6,gives:'Glas, Fenster, Dämmung, Zement, Schule, Hochhaus, den Hafen und eine dritte Baustelle'},
 {n:'Infrastrukturkonzern',fee:200e6,rep:350,gift:40e6,loan:150e6,gives:'Kupfer, Kabel, Rohre, zwei weitere Baustellen und Großprojekte bis zum Flughafen'},
 {n:'Weltkonzern',fee:600e6,air:1,loan:2e9,gives:'Weltaufträge in zwölf Ländern, drei weitere Weltwunder und zehn neue Etappen'}];
const LAST=STAGES.length-1,DAY=600; // ein Tag-Nacht-Wechsel steht für einen Monat
const KW=108; // Netzstrom: 0,15 € je kWh, also 108 € je kW und Monat
const START=300e3,COLORS=['#ffc91f','#ff9142','#f27a6a','#6fb4f2','#7cc65a','#c9b8f0'];
const LOGOS={kran:'M8 22V7H3V5h5V2h3v3h11v2h-3v6h-2V7h-6v15z',haus:'M3 12 12 4l9 8v8h-6v-6H9v6H3z',turm:'M7 21V5l5-3 5 3v16h-3v-4h-4v4z',berg:'M2 20 9 7l4 6 3-4 6 11z',stein:'M3 6h8v5H3zM13 6h8v5h-8zM3 13h4v5H3zM9 13h8v5H9zM19 13h2v5h-2z',blitz:'M13 2 5 13h6l-1 9 9-12h-6z'};
let LOC='de-DE';const num=n=>Math.floor(n).toLocaleString(LOC);
const eur=n=>{const a=Math.abs(n),f=(v,u)=>v.toLocaleString(LOC,{maximumFractionDigits:v<100?2:1})+' '+u;return a>=1e9?f(Math.floor(n/1e7)/100,'Mrd. €'):a>=1e6?f(Math.floor(n/1e4)/100,'Mio. €'):num(n)+' €'};
const qty=(m,n)=>num(n*Q)+' '+MAT[m].u;
let R=Math.random;
const newTruck=(v='kipp')=>({v,task:'auto',rt:[],ri:0,rn:0,full:0,ph:'idle',tgt:'',s:0,w:0,m:'',n:0,br:0,sell:0});
// LKW steht wieder am Lager; Aufgabe und Route bleiben
const parkT=t=>Object.assign(t,{ph:'idle',tgt:'',s:0,w:0,m:'',n:0,br:0,sell:0});
const zero=(o,v=0)=>Object.fromEntries(Object.keys(o).map(k=>[k,v]));
// Bedarf einer Baustelle je Bauphase; der Kundenwunsch „Nur Holz“ tauscht Ziegel gegen Bretter
const phases=s=>s.wish!=='holz'?jobOf(s).ph:jobOf(s).ph.map(p=>{const r={};for(const m in p){const k=m==='brick'?'plank':m;r[k]=(r[k]||0)+p[m]}return r});
const needOf=s=>{const r={};for(const p of phases(s))for(const m in p)r[m]=(r[m]||0)+p[m];return r};
const newSite=(j,pay,wish='',des=null)=>{const s={j,wish,paid:0,p:0,t:0,e:0,tile:'',def:0,chk:0,pd:0,qs:0,qn:0,crew:zero(STAFF),mach:zero(MACH)};if(des)s.des=des;const J=jobOf(s);s.pay=pay||J.pay;s.sub=J.sub;s.got=zero(needOf(s));return s};
const freshReg=()=>({pop:30,capL:0,hall:0,stock:zero(MAT),auto:{},mines:{},trucks:[],sites:SITES.map(()=>null),cells:{},plant:zero(PLANT),fr:{train:{o:0,m:'wood',t:60},ship:{o:0,m:'wood',t:150}},tend:[],deals:[],map:{},land:{},qa:{},cit:[],ord:{}});
function fresh(mode='frei'){const s={v:4,name:'Werkgrund Bau',color:0,logo:'kran',tut:1,loan:0,played:0,money:START,rep:0,stage:1,sold:0,time:0,speed:1,truckL:1,won:0,belt:1,wait:0,autoTeam:1,eco:1,rain:0,evt:90,tdT:0,
 mk:zero(MAT,1),built:[],staff:zero(STAFF),mach:zero(MACH),...freshReg(),...freshPlus(),...freshX(),...freshL(),...freshN(),...freshC(),...freshG()};s.mode=MODES[mode]?mode:'frei';if(CHEFM.includes(s.mode)){s.chef=1;s.autoTeam=0}s.map=layout('home');return s}
// Gespeicherte oder eingefügte Stände werden Feld für Feld übernommen; Fehlendes aus älteren Versionen bekommt Startwerte
function clean(o){
 const f=fresh(),N=(v,d=0,max=1e12)=>v!=null&&Number.isFinite(+v)?Math.min(max,Math.max(0,+v)):d,I=(v,d,max)=>Math.floor(N(v,d,max));
 if(!o||typeof o!=='object'||o.v!==2&&o.v!==3&&o.v!==4)return null;
 if(typeof o.name==='string'&&o.name.trim())f.name=o.name.trim().slice(0,24);f.color=I(o.color,0,COLORS.length-1);if(Object.hasOwn(LOGOS,o.logo))f.logo=o.logo;f.tut=o.tut===0?0:1;f.loan=N(o.loan);f.played=N(o.played);
 for(const k of['money','rep','sold','time','rain'])f[k]=N(o[k]);if(o.v===2)f.time*=2.5;f.evt=N(o.evt,90,300);f.tdT=N(o.tdT,0,300);
 f.stage=Math.max(1,I(o.stage,1,LAST));f.speed=[0,1,2,4,8].includes(o.speed)?o.speed:1;
 for(const k of['won','wait'])f[k]=o[k]?1:0;f.autoTeam=o.autoTeam===0?0:1;f.eco=o.eco===0?0:1;
 f.truckL=Math.max(1,I(o.truckL,1,20));f.belt=Math.max(1,I(o.belt,1,3));for(const k in MAT)f.mk[k]=Math.max(.5,N(o.mk?.[k],1,1.8));
 for(const k in STAFF)f.staff[k]=I(o.staff?.[k],0,60);for(const k in MACH)f.mach[k]=I(o.mach?.[k],0,20);
 const J=j=>typeof j==='string'&&Object.hasOwn(JOBS,j);f.built=(Array.isArray(o.built)?o.built:[]).filter(j=>J(j)||j==='eigen').slice(-500);
 cleanPlus(f,o,N,I);cleanX(f,o,N,I);cleanL(f,o,N,I);cleanN(f,o,N,I);cleanC(f,o,N,I);cleanG(f,o,N,I);if(o.v<4)f.et=etFix(f.stage,f.et);cleanReg(f,o,N,I,f.reg);
 for(const k in REG)if(k!==f.reg&&o.regs?.[k]&&typeof o.regs[k]==='object'){const r=freshReg();cleanReg(r,o.regs[k],N,I,k);r.rent=N(o.regs[k].rent);f.regs[k]=r}
 return f}
// Alles, was zu einer Region gehört
function cleanReg(f,o,N,I,reg){
 const W=w=>typeof w==='string'&&Object.hasOwn(WISH,w)?w:'',J=j=>typeof j==='string'&&Object.hasOwn(JOBS,j);
 for(const k in LAND)if(o.land?.[k])f.land[k]=1;f.pop=N(o.pop,30,1e6);f.capL=I(o.capL,0,40);f.hall=I(o.hall,0,3);
 for(const k in MAT){f.stock[k]=I(o.stock?.[k]);if(o.auto?.[k])f.auto[k]=1;if(!MAT[k].raw)f.qa[k]=N(o.qa?.[k],0,2)}f.cit=cleanCit(o,N,I);
 for(const k in MINES)if(o.mines?.[k]){const q=o.mines[k],m=f.mines[k]={l:Math.max(1,I(q.l,1,20)),b:N(q.b)};if(q.r!=null){m.r=N(q.r);m.q=Math.max(.5,N(q.q,1,2));if(Array.isArray(q.f)&&q.f.length===3)m.f=q.f.map(x=>({m:Math.max(1,N(x?.m,8,30)),q:Math.max(.5,N(x?.q,1,2))}))}}
 for(const k in PLANT)f.plant[k]=I(o.plant?.[k],0,PLANT[k].max);
 for(const k in FR){const a=o.fr?.[k];if(a)f.fr[k]={o:a.o?1:0,m:MAT[a.m]?a.m:'',t:N(a.t,FR[k].iv,FR[k].iv)}}
 f.trucks=(Array.isArray(o.trucks)?o.trucks:[]).slice(0,16).map(t=>{const r=newTruck(typeof t?.v==='string'&&Object.hasOwn(VEH,t.v)?t.v:'kipp');cleanRt(r,t,I);cleanU(r,t?.u);if(MAT[t?.m])f.stock[t.m]+=I(t.n);return r}); // Ladung unterwegs kommt zurück ins Lager
 // Aufträge für die Fabrik; ältere Stände verarbeiten weiter alles
 for(const k in PARTS)if(PARTS[k].use){const v=o.ord?o.ord[k]:Object.values(o.cells||{}).some(c=>c?.t===k)?-1:null;if(v!=null)f.ord[k]=v==-1||v==-2?+v:I(v,0,1e5)}
 f.sites=SITES.map((_,i)=>{const s=o.sites?.[i];if(!s)return null;const des=s.j==='eigen'?cleanDes(s.des):null;if(!des&&!J(s.j))return null;const r=newSite(s.j,N(s.pay),W(s.wish),des);for(const m in r.got)r.got[m]=I(s.got?.[m]);r.p=N(s.p,0,1);r.t=N(s.t);r.e=N(s.e,0,1);r.paid=N(s.paid);r.qs=N(s.qs);r.qn=N(s.qn);r.def=I(s.def,0,5);r.chk=s.chk?1:0;r.pd=I(s.pd,0,4);cleanSC(r,s,N,I);
  for(const k in STAFF)r.crew[k]=I(s.crew?.[k],0,STAFF[k].max);for(const k in MACH)r.mach[k]=I(s.mach?.[k],0,1);return r});
 f.tend=(Array.isArray(o.tend)?o.tend:[]).filter(t=>t&&J(t.j)).slice(0,3).map(t=>({j:t.j,wish:W(t.wish),left:N(t.left,30,300),d:Math.max(minBid(t.j),N(t.d,100,112)),bid:N(t.bid,0,112),riv:Math.max(1,I(t.riv,2,3))}));
 f.deals=(Array.isArray(o.deals)?o.deals:[]).filter(t=>t&&J(t.j)).slice(0,5).map(t=>({j:t.j,wish:W(t.wish),pay:N(t.pay,JOBS[t.j].pay),left:N(t.left,0,300)}));
 for(const k in o.cells||{}){const c=o.cells[k],m=/^(\d+),(\d+)$/.exec(k);if(!m||+m[1]>=hallW(f.hall)||(+m[2])%100>=hallH(f.hall)||+m[2]>=200||!c||!Object.hasOwn(PARTS,c.t))continue;
  const r=f.cells[k]=newCell(c.t,I(c.d,0,3));if(MAT[c.m]||c.m==='')r.m=c.m;r.v=N(c.v,0,1);
  if(MAT[c.it?.m]){r.it={m:c.it.m,p:N(c.it.p,0,1),f:I(c.it.f,0,3)};if(c.it.x)r.it.x=1}
  for(const b in c.buf||{})if(MAT[b])r.buf[b]=I(c.buf[b],0,20);r.w=N(c.w);r.o=I(c.o,0,5)}
 cleanMap(f,o,N,I,reg)}
let S=null;
const cap=()=>100*S.capL,tcap=()=>Math.round((12+6*(S.truckL-1))*(rs('load')?1.25:1)*(rs('wasser')?1.2:1)),mineCap=k=>30*S.mines[k].l,mineRate=k=>digs(S.mines[k].l)*(rs('drill')?1.25:1)*(rs('geo')?1.2:1)*(setOk('krist')?1.05:1)*(1+.15*S.leg.min)*richOf(k)*(S.chef?resK(k):1),priceOf=m=>MAT[m].p*Q*S.mk[m]*regK(m)*qK(qOf(m));
const base=()=>!!(S.mines.wood&&S.capL&&S.trucks.length); // Forst, Lager und LKW zuerst, damit kein Fehlkauf das Spiel beendet
const minBid=j=>Math.ceil(JOBS[j].sub/.9/JOBS[j].pay*100);
const price={truck:()=>45e3,truckL:()=>Math.round(150e3*1.7**(S.truckL-1)),cap:()=>S.capL?Math.round(120e3*1.6**Math.min(S.capL-1,9)):60e3,
 mine:k=>Math.round(MINES[k].cost*.6*1.6**(S.mines[k].l-1)),hall:()=>[90e3,2e6,10e6][S.hall],belt:()=>[0,800e3,4e6][S.belt],plant:k=>PLANT[k].cost,mach:k=>MACH[k].cost};
const pathLen=t=>pathOf(t)?.len??0;
const listeners=[];const emit=(e,x)=>listeners.forEach(f=>f(e,x));
function pay(c){if(S.mode==='bau')return true;if(S.money<c)return false;S.money-=c;return true}
const gain=n=>{S.money+=n;S.inc+=n};
function sell(m,n,k=1){n=Math.min(Math.floor(n),S.stock[m]);if(n<1)return 0;const g=n*priceOf(m)*k;S.stock[m]-=n;gain(g);S.sold+=n;bk('vk',g);S.mk[m]=Math.max(S.chef?.35:.5,S.mk[m]*(1-(S.chef?sellK():.0004)*Math.min(n,300)));return g}
// Tageszeit und Wetter
const hour=()=>(8+S.time/DAY*24)%24,dayNo=()=>Math.floor((8+S.time/DAY*24)/24)+1;
const season=()=>Math.floor(((dayNo()-1+1)%12)/3),winter=()=>season()===3; // Start im April
const light=()=>{const h=hour();return Math.max(0,Math.min(1,Math.sin((h-5.5)/14*Math.PI)*2.4))*(h>5.5&&h<19.5?1:0)};
const windF=()=>Math.min(1.2,.62+.28*Math.sin(S.time/37)+.12*Math.sin(S.time/11)+(S.rain>0?.3:0));
// Transport
const enroute=(tgt,m)=>S.trucks.reduce((a,t)=>a+(t.tgt===tgt&&t.m===m&&(t.ph==='go'||t.ph==='unload')?t.n:0),0);
function siteTrip(t,only=-1,mat='',full=0){
 const pr=S.chef?S.cx.pr:-1;for(let q=pr<0?0:-1;q<S.sites.length;q++){const i=q<0?pr:q,s=S.sites[i];if(only>=0&&i!==only||!s||s.p>=1||!pathOf('s'+i))continue;const cum={};
  for(const p of phases(s)){let best=null;
   for(const m in p){cum[m]=(cum[m]||0)+p[m];if(!fits(t,m)||mat&&m!==mat)continue;const left=cum[m]-s.got[m]-enroute('s'+i,m),n=Math.min(left,S.stock[m],tcapOf(t));
    if(n>0&&n>=Math.min(left,full?tcapOf(t):6)&&(!best||left/p[m]>best.r))best={m,n,r:left/p[m]}}
   if(best){S.stock[best.m]-=best.n;Object.assign(t,{tgt:'s'+i,m:best.m,n:best.n,q:qOf(best.m),ph:'go',s:0});return true}}}
 return false}
function mineTrip(t,k,full=0,sale=0){
 if(!S.mines[k]||!sale&&S.stock[k]>=cap()||!pathOf(k))return false;
 const coming=S.trucks.filter(o=>o!==t&&o.tgt===k&&(o.ph==='go'||o.ph==='load')).reduce((a,o)=>a+tcapOf(o),0);
 if(S.mines[k].b-coming<(full?Math.min(tcapOf(t),mineCap(k)):Math.min(6,tcap())))return false;
 Object.assign(t,{sell:sale,tgt:k,m:'',n:0,q:0,ph:'go',s:0});return true}
// Eigene Route: Fahrten f (Lager oder Abbaustelle) nach t (Lager, Verkauf, alle Baustellen oder eine bestimmte), m Material, n Wiederholungen
const RTMAX=5,legOk=(v,l)=>!!l&&typeof l.f==='string'&&(l.f==='store'?/^s[0-4]$|^site$/.test(l.t)&&(!l.m||typeof l.m==='string'&&Object.hasOwn(MAT,l.m)&&fits(v,l.m)):Object.hasOwn(MINES,l.f)&&!vehOf(v).only&&(l.t==='store'||l.t==='sell'));
function cleanRt(r,t,I){const only=vehOf(r).only;r.task=t?.task==='site'?'site':t?.task==='route'?'route':'auto';r.full=t?.full?1:0;
 r.rt=(Array.isArray(t?.rt)?t.rt:[]).filter(l=>legOk(r,l)).slice(0,RTMAX).map(l=>({f:l.f,t:l.t,m:l.f==='store'&&l.m||'',n:Math.max(1,I(l.n,1,9))}));
 if(typeof t?.task==='string'&&Object.hasOwn(MINES,t.task)&&!only){r.task='route';r.rt=[{f:t.task,t:'store',m:'',n:1}]}} // „Nur Forst“ aus älteren Ständen
function routeTrip(t){for(let i=0;i<t.rt.length;i++){const l=t.rt[t.ri%=t.rt.length];
  if(l.f==='store'?siteTrip(t,l.t==='site'?-1:+l.t[1],l.m,t.full):mineTrip(t,l.f,t.full,l.t==='sell'?1:0)){if(++t.rn>=l.n){t.rn=0;t.ri=(t.ri+1)%t.rt.length}return true}
  t.rn=0;t.ri=(t.ri+1)%t.rt.length}
 return false}
function dispatch(t){
 if(t.task==='route')return routeTrip(t);
 if(t.task==='site'||vehOf(t).only)return siteTrip(t);
 if(siteTrip(t))return true;
 return Object.keys(S.mines).sort((a,b)=>S.stock[a]-S.stock[b]).some(k=>mineTrip(t,k))} // zuerst, was im Lager knapp ist
const truckV=t=>(S.rain>0?7.6:9)*(rs('tyre')?1.2:1)*(rs('auto')?1.15:1)*TR.v*(fo('fuhr')?1.25:1)*(S.sub.sped?1+.05*S.sub.sped:1)*vehOf(t).v;
function stepTruck(t,dt){noteT(t,dt);
 if(t.br>0){t.br=Math.max(0,t.br-dt);return}
 const V=truckV(t);
 if(t.ph!=='idle'&&!pathOf(t.tgt)){if(t.n)S.stock[t.m]+=t.n;parkT(t);return}
 if(t.ph==='idle'){dispatch(t);if(t.tgt)t.lt=t.tgt}
 else if(t.ph==='go'){t.s+=V*dt;if(t.s>=pathLen(t.tgt)){t.s=pathLen(t.tgt);t.w=1.2;t.ph=MINES[t.tgt]?'load':'unload'}}
 else if(t.ph==='load'){if((t.w-=dt)<=0){const M=S.mines[t.tgt],n=M?Math.min(tcapOf(t),Math.floor(M.b)):0;if(M)M.b-=n;t.m=n?t.tgt:'';t.n=n;t.w=0;t.ph='back';if(n)dig(t.m)}}
 else if(t.ph==='unload'){if((t.w-=dt)<=0){noteD(t);const s=S.sites[+t.tgt[1]];let rest=t.n;if(s&&t.m in s.got){const n=Math.min(rest,needOf(s)[t.m]-s.got[t.m]);s.got[t.m]+=n;rest-=n;if(!MAT[t.m].raw){s.qn+=n;s.qs+=n*(t.q||0)}}S.stock[t.m]+=rest;t.n=0;t.m='';t.w=0;t.ph='back'}}
 else if(t.ph==='back'){t.s-=V*dt;if(t.s<=0){if(t.n){noteD(t);const fit=t.sell?0:Math.max(0,Math.min(t.n,cap()-S.stock[t.m]));S.stock[t.m]+=t.n;if(t.n>fit)sell(t.m,t.n-fit)}parkT(t)}}}
// Baustelle: wie weit das gelieferte Material reicht, und wie schnell gebaut wird
function delivered(s){let l=0;const cum={};for(const p of phases(s)){let f=1;for(const m in p){f=Math.min(f,Math.max(0,(s.got[m]-(cum[m]||0))/p[m]));cum[m]=(cum[m]||0)+p[m]}l+=f/4;if(f<1)break}return Math.min(1,l)}
const phaseNo=s=>Math.min(3,Math.floor(s.p*4+1e-9));
let unpaid=false;
// Baustoffe, die offene Baustellen noch brauchen: die Fabrik verarbeitet sie nicht weiter
let RES={};function reserve(){RES={};S.sites.forEach((s,i)=>{if(!s||s.p>=1)return;const N=needOf(s);for(const m in N)if(!MAT[m].raw)RES[m]=(RES[m]||0)+Math.max(0,N[m]-s.got[m]-enroute('s'+i,m))});if(gpOn()&&S.gp.run.pr){const N=gpNeed();for(const m in N)RES[m]=(RES[m]||0)+N[m]}DEM=demand()}
// Fabrikaufträge je Maschine: −1 dauerhaft, −2 nach Bedarf, sonst so viele Teile, danach steht die Maschine still
let DEM={};const ordOf=t=>{if(PZ.on)return-1;const o=S.ord[t]??0;return o===-2&&S.chef&&!fuOn('wer')?-1:o}, // „Nach Bedarf“ braucht im neuen Spielprinzip eine Produktionsleitung
 ordOn=t=>{const o=ordOf(t);return o===-1||o>0||o===-2&&S.stock[PARTS[t].out]<(DEM[PARTS[t].out]||0)};
function demand(){const D={},has=new Set(Object.values(S.cells).map(c=>c.t)),add=(m,n)=>{if(n>0)D[m]=(D[m]||0)+n};for(const m in RES)add(m,RES[m]);for(const c of S.con)add(c.m,c.n);
 if(S.reg==='home'){const w=wwNow();if(w?.go)for(const m in wwPh().m)add(m,wwPh().m[m]-(w.got[m]||0))}for(const r of S.wo.run)for(const m in WP[r.k].m)add(m,WP[r.k].m[m]-(r.got[m]||0));if(!gpOn()||!S.gp.run.pr){const N=gpNeed();for(const m in N)add(m,N[m])}
 // vom fertigen Teil zurück zu den Vorprodukten
 for(const t of ['winm','press','pipem','cabm','cem','mixer','recy','glassf','furnace','fib','saw','kiln']){if(!has.has(t))continue;const P=PARTS[t],o=ordOf(t),n=o===-2?Math.max(0,(D[P.out]||0)-S.stock[P.out]):Math.max(0,o);for(const m in P.use)if(!MAT[m].raw)add(m,Math.ceil(n/(P.mul||1))*P.use[m])}
 return D}
function siteSpeed(s,p=phaseNo(s)){const c=unpaid?zero(STAFF):s.crew;let v=.35+.4*c.m;if(s.mach.bagger&&p===0)v*=2;if(s.mach.pumpe&&p<2)v*=1.5;if(s.mach.kran&&c.k&&(p===1||p===2))v*=2;if(rs('modul'))v*=1.25;if(rs('bim'))v*=1.2;v*=1+.1*S.leg.bau;if(c.m)v*=crewK();if(S.chef)v*=chefV(s,p);return v*(rs('winter')||fo('winter')?1:(S.rain>0?.7:1)*(winter()?.75:1))}
const used=(g,k)=>S.sites.reduce((a,s)=>a+(s&&s.p<1?s[g][k]:0),0)+(g==='crew'&&k==='m'?gpM():0);
function team(){ // automatische Verteilung
 const act=S.sites.filter(s=>s&&s.p<1);S.sites.forEach(s=>{if(s&&(s.p>=1||S.autoTeam)){s.crew=zero(STAFF);s.mach=zero(MACH)}});if(!S.autoTeam)return;
 if(S.chef)act.sort((a,b)=>slack(a)-slack(b));const by=act.filter(s=>delivered(s)>s.p).concat(act.filter(s=>delivered(s)<=s.p)),L={...S.staff},M={...S.mach};if(S.chef&&S.reg==='home'&&gpOn()){const g=S.gp.run;g.m=g.go?Math.min(gpMx(),Math.ceil(L.m*(act.length?.3:1))):0;L.m-=g.m}
 for(let r=0;r<4;r++)for(const s of by)if(L.m>0){s.crew.m++;L.m--}
 for(const s of by){const p=phaseNo(s);if(p===0&&M.bagger>0){s.mach.bagger=1;M.bagger--}if(p<2&&M.pumpe>0){s.mach.pumpe=1;M.pumpe--}if((p===1||p===2)&&M.kran>0&&L.k>0){s.mach.kran=1;s.crew.k=1;M.kran--;L.k--}}
 for(const s of[...act].sort((a,b)=>(b.wish==='ing')-(a.wish==='ing')||b.pay-a.pay))if(L.i>0){s.crew.i=1;L.i--}}
const limit=s=>S.chef&&s.lim||jobOf(s).t*(s.wish==='eil'?.6:1),inTime=s=>s.t<=limit(s);
const payout=s=>S.chef?chefPay(s):Math.round(s.pay*(.1+(inTime(s)?s.wish==='eil'?.08:.03:0)+.02*s.e+(s.wish==='ing'&&s.e>=.5?.05:0)-.02*s.def+.02*siteQ(s)+(rs('karbon')?.03:0)+(setOk('muenz')?.01:0)+(s.wish==='top'&&siteQ(s)>=.99?.08:0)));
const quarters=s=>Math.floor(s.p*4+1e-9),refund=s=>s.des?0:Math.max(0,s.paid-s.sub/4*quarters(s)); // bei Abbruch geht der Überschuss zurück
// Laufende Einnahmen und Kosten je Monat
const rentOf=b=>payOf(b)/20,rentB=b=>b.own?rentOf(b)*(b.ws?1.2:1)*exRent(b)*(b.c??1)*TR.rent*(rs('smart')?1.15:1)*(rs('quart')?1.1:1)*(1+.05*S.sub.immo)*chefRent(b):0,rent=()=>Object.values(S.map).reduce((a,b)=>a+(b.k==='b'?rentB(b):0),0),away=()=>Object.values(S.regs).reduce((a,r)=>a+(r?.rent||0)*.8,0);
const wages=()=>Object.keys(STAFF).reduce((a,k)=>a+S.staff[k]*STAFF[k].wage,0)*[.9,1,1.15][S.wk]*(S.mode==='hart'?1.25:1)*(fo('spar')?.85:1),zins=()=>.005*(S.cri.k==='zins'?2:1);
const PW={dem:0,solar:0,wind:0,coalp:0,grid:0,f:1};
function stepPower(dt){
 let d=0;for(const k in S.cells){const c=S.cells[k];if(c.w>0&&PARTS[c.t].use)d+=PARTS[c.t].kw}if(rs('drive'))d*=.75;const gk=rs('sun')?1.3:1;
 PW.dem=d;PW.solar=S.plant.solar*PLANT.solar.kw*light()*(S.rain>0?.2:1)*(winter()?.6:1)*gk;PW.wind=S.plant.wind*PLANT.wind.kw*windF()*gk*(REG[S.reg].wind||1);PW.solar+=solKW()*light()*(S.rain>0?.2:1);
 let left=Math.max(0,d-PW.solar-PW.wind);PW.coalp=0;
 if(left&&S.plant.coalp&&S.stock.coal>=1){PW.coalp=Math.min(left,S.plant.coalp*PLANT.coalp.kw);burn+=PW.coalp/PLANT.coalp.kw*8/60*dt;while(burn>=1&&S.stock.coal>0){burn--;S.stock.coal--}left-=PW.coalp}
 PW.grid=S.stage<3?0:left;const c=PW.grid*KW/DAY*dt;PW.f=1;if(c){bk('ko',c);if(S.money>=c)S.money-=c;else PW.f=.5}}
let burn=0,mkT=0,tmT=0;
const pick=a=>a[Math.floor(R()*a.length)],openJobs=()=>Object.keys(JOBS).filter(j=>S.stage>=JOBS[j].st&&JOBS[j].st>=Math.min(S.stage,5)-1&&(!JOBS[j].reg||JOBS[j].reg===S.reg)&&!locked(j));
const wantJob=()=>{const o=openJobs(),w=o.map(j=>1+3*need(j));let x=R()*w.reduce((a,b)=>a+b);return o.find((j,i)=>(x-=w[i])<=0)||o[0]};
const payF=j=>(S.chef?chefPF(j):1)*(1+.1*need(j))*({boom:1.12,flaute:.96}[S.cri.k]||1)*(REG[S.reg].pay||1)*(rs('green')?1.03:1)*(1+.05*S.leg.pay);
const chance=(bid,riv)=>{const e=bid/100*(1-Math.min(.06,S.rep/8000)-(rs('ki')?.03:0)+(S.mode==='hart'?.03:0)-(hqHas('sofa')?.012:0));return Math.max(0,Math.min(1,(1.12-e)/.22))**riv};
function stepWorld(dt){
 // Markt: Preise pendeln um den Normalwert
 if((mkT+=dt)>=8){mkT=0;for(const m in MAT)S.mk[m]=Math.max(S.chef?.35:.55,Math.min(1.7,S.mk[m]+((CRI[S.cri.k]?.up?.[m]||1)-S.mk[m])*(S.chef?.025:.07)+(R()-.5)*(S.chef?.08:.14)))}
 S.rain=Math.max(0,S.rain-dt);
 for(const k in FR){const f=S.fr[k];if(!f.o)continue;f.t-=dt;if(f.t<=0){f.t=FR[k].iv;if(f.m){const g=sell(f.m,Math.min(FR[k].cap,S.stock[f.m]-cap()/4),FR[k].k);if(g)emit('toast',FR[k].v+' verkauft '+MAT[f.m].n+' für '+eur(g))}}}
 if(S.stage<2)return;
 if((S.tdT-=dt)<=0){S.tdT=100;if(S.tend.length<3){const j=wantJob(),w=pick(['',S.chef?'':'eil','ing',WOODEN.includes(j)?'holz':'',S.stage>2?'top':'']);S.tend.push({j,wish:w,left:240,d:100,bid:0,riv:Math.max(1,(R()<.5?2:3)-S.riv.filter(r=>r.own).length)})}}
 S.tend=S.tend.filter(t=>{if((t.left-=dt)>0)return true;if(!t.bid)return false;
  if(R()<chance(t.bid,t.riv)){S.deals.push({j:t.j,wish:t.wish,pay:Math.round(JOBS[t.j].pay*payF(t.j)*t.bid/100*(t.wish==='holz'?1.05:1)),left:0});emit('toast','Zuschlag: '+JOBS[t.j].n+' für '+eur(S.deals.at(-1).pay));emit('snd','cash')}
  else emit('toast','Ausschreibung '+JOBS[t.j].n+' verloren an '+lost(t.j)+'.');return false});
 S.deals=S.deals.filter(d=>!d.left||(d.left-=dt)>0);
 if((S.evt-=dt)<=0){S.evt=150+R()*150;const e=pick(['rain','break','spike','eil']);
  if(e==='rain'){S.rain=90;emit('toast','Regen: Bau und LKW sind langsamer, Windräder laufen besser.')}
  if(e==='break'&&S.trucks.length&&!rs('auto')){const t=pick(S.trucks);if(t.ph!=='idle'){t.br=30;emit('toast','Panne: LKW '+(S.trucks.indexOf(t)+1)+' steht 30 Sekunden.')}}
  if(e==='spike'){const m=pick(Object.keys(MAT).filter(m=>MAT[m].raw?S.mines[m]:S.stage>=MAT[m].s));S.mk[m]=1.65;emit('toast',MAT[m].n+' ist gerade sehr gefragt. Der Preis steigt stark.')}
  if(e==='eil'&&S.deals.length<4){const j=pick(openJobs());S.deals.push({j,wish:S.chef?'':'eil',pay:Math.round(JOBS[j].pay*1.08),left:300});emit('toast','Eilauftrag: '+JOBS[j].n+'. Fünf Minuten Zeit zum Annehmen.')}}}
function step(dt){
 S.time+=dt;stepWorld(dt);stepPlus(dt);stepIn(dt);stepChef(dt);stepGp(dt);
 for(const k in S.mines){const m=S.mines[k],b=Math.min(Math.max(mineCap(k),m.b),m.b+mineRate(k)*dt);if(S.chef)mineUse(k,b-m.b);m.b=b}
 for(const t of S.trucks)stepTruck(t,dt);
 {const g=(rent()+away()+subInc())/DAY*dt;gain(g+(wwInc()+gpInc())/DAY*dt);bk('mi',g+(wwInc()+gpInc())/DAY*dt)}const w=(wages()+S.loan*zins()+fixC())/DAY*dt;bk('ko',w);unpaid=S.money<w;S.money=unpaid?0:S.money-w;
 if(S.stage>1){stepPower(dt);stepFactory(dt)}
 for(const m in S.auto){const h=cap()/2;if(S.stock[m]>h&&(!S.wait||S.mk[m]>=1))sell(m,S.stock[m]-h)}
 if((tmT+=dt)>=1){tmT=0;team();reserve()}
 S.sites.forEach((s,i)=>{if(!s||s.p>=1)return;s.t+=dt;const old=s.p,J=jobOf(s);
  if(S.chef&&!chefSite(s,i,dt))return; // wartet auf eine Entscheidung oder ihre Folgen
  if(s.des&&s.pd<=phaseNo(s)){if(!pay(s.sub/4))return;s.pd++} // eigene Projekte bezahlst du Phase für Phase selbst
  const v=siteSpeed(s),to=Math.min(delivered(s),s.p+dt/J.build*v);if(to>s.p){s.p=to>.99999?1:to;if(s.crew.i&&!unpaid)s.e+=s.p-old;s.v=Math.max(s.v||0,v);
  const n=quarters(s)-Math.floor(old*4+1e-9);if(n>0&&!s.des){const g=s.pay*.9/4*n;s.paid+=g;gain(g);S.money-=s.sub/4*n;bk('bau',g-s.sub/4*n);if(s.p<1)emit('toast',J.n+': '+PHASES[quarters(s)-1]+' abgenommen, Überschuss '+eur(g-s.sub/4*n))}}
  if(s.p>=1){if(!s.chk){s.chk=1;if(S.chef)s.def=chefDef(s);else if(R()<Math.max(0,Math.min(.45,((s.v||1)-1.6)*.16))*(1-.35*siteQ(s))*(s.e>.3?.3:1))s.def=1+Math.floor(R()*3)}team();emit('done',i)}})}
const locked=j=>j==='airport'&&!etOk()&&!S.built.includes('airport');
function begin(j,p,w,key,des,rq){if(locked(j)){emit('toast','Der Flughafen braucht zuerst alle Etappen dieser Stufe.');return false}const i=SITES.findIndex((s,i)=>S.stage>=s.st&&!S.sites[i]);if(i<0||(!des&&(S.stage<JOBS[j].st||JOBS[j].reg&&JOBS[j].reg!==S.reg)))return false;const k=key&&canPut(key,'b')?key:spot('b');if(!k){emit('toast',mapFull()?'Die Karte ist voll. Kauf unter „Karte“, „Land“ neues Gelände dazu oder reiß ein eigenes Gebäude ab.':'Kein freies Grundstück an einer Straße. Bau unter „Karte“, „Bauen“ zuerst eine Straße.');return false}
 const s=S.sites[i]=newSite(j,p||(des?0:Math.round(JOBS[j].pay*(S.mode==='hart'?.95:1))),w,des);s.tile=k;S.map[k]={k:'s',n:i};if(S.chef)chefBegin(s,rq||{});touch();team();return true}
function finish(i,keep){const s=S.sites[i];if(!s||s.p<1)return;const J=jobOf(s),g=payout(s);if(s.des)keep=true;else if(keep&&!pay(s.paid))return;const st=S.chef?chefDone(s,keep):0;S.rep+=Math.round(J.rep*(s.def?.5:1)*(1+.1*siteQ(s))*(st?[0,.4,.7,1,1.15,1.3][st]:1));S.built.push(s.j);if(S.reg!=='home')S.cnt.out++;S.sites[i]=null;let t;
 const b=S.map[s.tile]={k:'b',j:s.j,own:keep?1:0,c:1-.08*s.def};if(s.des)b.des=s.des;if(byWater(s.tile))b.ws=1;if(siteQ(s)>.05)b.q=Math.round(siteQ(s)*100)/100;touch();
 if(keep)t=J.n+' vermietet: '+eur(rentB(b))+' pro Monat';else{gain(g);bk('bau',g);t=J.n+' übergeben: '+eur(g)+(st?`, ${st} von 5 Sternen`:'')}
 if(s.j==='airport'&&S.built.filter(j=>j==='airport').length===1)t='Dein Flughafen ist eröffnet. Jetzt steht dir die Welt offen!',emit('fire',25);
 if(s.j==='tower')S.won=1;emit('toast',t);emit('snd','cash')}
const at2=x=>{const[a,k]=String(x).split('@');return[a,k]};
const ACT={
 buyMine(x){const[k,q]=at2(x);if((k==='wood'||base())&&S.stage>=MINES[k].st&&!S.mines[k]&&S.money>=MINES[k].cost){const p=putAt('mine',q,k);if(p&&pay(MINES[k].cost)){S.map[p]={k:'mine',m:k};S.mines[k]={l:1,b:0};if(S.chef)S.mines[k].r=resNew(1,14);touch()}}},
 upMine(k){if(base()&&S.mines[k].l<20&&pay(price.mine(k))){const m=S.mines[k];if(S.chef)m.r=(m.r??resNew(m.l))*digs(m.l+1)/digs(m.l);m.l++}},
 truckL(){if(base()&&S.truckL<20&&pay(price.truckL()))S.truckL++},
 fix(i){const t=S.trucks[i];if(t.br>0&&pay(2500))t.br=0},
 cap(x){if(S.capL){if(base()&&S.capL<40&&pay(price.cap()))S.capL++;return}const q=at2(x)[1];if(S.money>=price.cap()){const p=putAt('store',q);if(p&&pay(price.cap())){S.capL=1;S.map[p]={k:'store'};touch()}}},
 hall(x){if(S.stage<(S.hall?3:2)||S.hall>2||S.money<price.hall())return;if(!S.hall){const p=putAt('fab',at2(x)[1]);if(!p)return;S.map[p]={k:'fab'};touch()}if(pay(price.hall())){S.hall++;setHall()}},
 belt(){if(S.hall&&S.stage>=3&&S.belt<3&&pay(price.belt()))S.belt++},
 fr(k){if(S.stage>=FR[k].st&&!S.fr[k].o&&pay(FR[k].cost))S.fr[k].o=1},
 plant(k){if(S.stage>=PLANT[k].st&&S.plant[k]<PLANT[k].max&&pay(price.plant(k)))S.plant[k]++},
 hire(k){if(S.stage>1&&S.staff[k]<stMax(k)&&pay(STAFF[k].fee)){S.staff[k]++;S.ppl.push(person(k))}team()},
 fire(k){if(S.staff[k]<1)return;S.staff[k]--;{const l=S.ppl.filter(p=>p.k===k).sort((a,b)=>a.x-b.x)[0];S.ppl=S.ppl.filter(p=>p!==l)}if(used('crew',k)>S.staff[k]){const s=S.sites.find(s=>s&&s.p<1&&s.crew[k]);if(s)s.crew[k]--}team()},
 mach(k){if(S.stage>1&&S.mach[k]<maMax(k)&&pay(price.mach(k)))S.mach[k]++;team()},
 crew(x){const[i,g,k,d]=x.split('|'),s=S.sites[i],own=g==='crew'?S.staff:S.mach,max=g==='crew'?STAFF[k].max:1,n=s[g][k]+ +d;if(n<0||n>max||(+d>0&&used(g,k)>=own[k]))return;s[g][k]=n},
 loan(d){const L=STAGES[S.stage].loan,x=L/4;if(+d>0){const a=Math.min(x,L-S.loan);if(a>0){S.loan+=a;S.money+=a}}else{const a=Math.min(x,S.loan,S.money);S.loan-=a;S.money-=a;if(S.loan<1)S.loan=0}},
 sell10(m){if(sell(m,10))emit('snd','cash')},sellAll(m){if(sell(m,1e9))emit('snd','cash')},
 accept(x){const[j,k]=at2(x);begin(j,0,'',k)},
 deal(x){const[i,k]=at2(x),d=S.deals[i];if(d&&begin(d.j,d.pay,d.wish,k))S.deals.splice(i,1)},
 bidStep(x){const[i,d]=x.split('|'),t=S.tend[i];if(t&&!t.bid)t.d=Math.max(minBid(t.j),Math.min(112,t.d+ +d))},
 bid(i){const t=S.tend[i];if(t&&!t.bid&&S.deals.length<4){t.bid=t.d;t.left=Math.min(t.left,8)}},
 hand(i){finish(i,false)},keep(i){finish(i,true)},
 cancel(i){const s=S.sites[i];if(!s||s.p>=1)return;for(const m in s.got)S.stock[m]+=s.got[m];S.money=Math.max(0,S.money-refund(s));S.sites[i]=null;delete S.map[s.tile];touch();team()},
 stage(){if(canStage()&&pay(STAGES[S.stage+1].fee)){S.stage++;S.et=0;const g=STAGES[S.stage].gift;if(g)S.money+=g;if(S.chef)fillRq();emit('fire',7);emit('toast','Neue Stufe: '+STAGES[S.stage].n+(g?'. Die Stadt fördert dich mit '+eur(g):''));emit('snd','done')}}};
function canStage(){const n=STAGES[S.stage+1];return!!n&&(!n.air||S.built.includes('airport'))&&S.money>=n.fee&&S.sold>=(n.sold||0)&&S.rep>=(n.rep||0)&&etOk()}
// Tutorial: der erste nicht erledigte Schritt ist aktiv. go: Menü und Untermenü, hi: Knopf, der hervorgehoben wird
const has=k=>Object.values(S.cells).some(c=>c.t===k);ACT.seen=()=>{S.seen=1};
const TUT=[
 {t:'Kauf zuerst den Forst. Er liefert Holz, deinen ersten Rohstoff.',ok:()=>S.mines.wood,go:['fab','mine'],hi:'buyMine|wood'},
 {t:'Das Holz braucht einen Platz. Bau dein Lager.',ok:()=>S.capL,go:['log','store'],hi:'cap|'},
 {t:'Jetzt fehlt ein LKW, der das Holz vom Forst ins Lager fährt.',ok:()=>S.trucks.length,go:['log','truck'],hi:'truck|'},
 {t:'Der LKW fährt von selbst los. Mit 2×, 4× oder 8× oben spulst du die Zeit vor.',ok:()=>S.stock.wood>=10||S.sold,go:['log','store'],hi:'speed|4'},
 {t:'Verkauf dein Holz. Rohstoffe bringen nur wenig, richtig verdienst du später mit Gebäuden.',ok:()=>S.sold,go:['log','trade'],hi:'sellAll|wood'},
 {t:'Verkauf insgesamt 500 m³ oder Tonnen und steig zum Handwerksbetrieb auf. Dann fördert dich die Stadt.',ok:()=>S.stage>1,go:['firm','up'],hi:'stage|'},
 {t:'Bau deine Fabrikhalle. Hier wird aus Rohstoffen das Material für deine Gebäude.',ok:()=>S.hall,go:['fab','hall'],hi:'hall|'},
 {t:'Stell eine fertige Linie für Bretter auf.',ok:()=>has('saw'),go:['fab','line'],hi:'line|saw'},
 {t:'Wähle mit dem Regler, wie viel Holz zu Brettern wird. Die Hütte braucht 100 m³ Bretter.',ok:()=>S.ord.saw||S.stock.plank||S.sites.some(Boolean)||S.built.length,go:['fab','line'],hi:'mk|saw'},
 {t:'Für Ziegel brauchst du Lehm. Kauf die Lehmgrube.',ok:()=>S.mines.clay,go:['fab','mine'],hi:'buyMine|clay'},
 {t:'Stell jetzt die Linie für Ziegel auf.',ok:()=>has('kiln'),go:['fab','line'],hi:'line|kiln'},
 {t:'Brenn aus Lehm 50 t Ziegel, so viele braucht die Hütte.',ok:()=>S.ord.kiln||S.stock.brick||S.sites.some(Boolean)||S.built.length,go:['fab','line'],hi:'mk|kiln'},
 {t:'Stell eine Maurerkolonne ein. Ohne sie baust du nur mit 0,35-fachem Tempo.',ok:()=>S.staff.m||S.built.length,go:['firm','team'],hi:'hire|m'},
 {t:'Nimm deinen ersten Bauauftrag an: die Hütte.',ok:()=>S.sites.some(Boolean)||S.built.length,go:['job','fix'],hi:'accept|hut'},
 {t:'LKW bringen das Material, dein Team baut. Übergib die Hütte, sobald sie fertig ist.',ok:()=>S.built.length,go:['job','site'],hi:'hand|0'},
 {t:'Eine Hütte bringt viel mehr als ihr Material. Für jeden LKW kannst du jetzt eine eigene Route planen, und oben unter „Überblick“ siehst du danach immer, was zu tun ist und wie weit du bist. Bald warten auch riesige Projekte mit Ausschreibung.',ok:()=>S.seen,go:['log','truck'],hi:'seen|'}];
const tutL=()=>S.chef?TUTC:TUT,tutStep=()=>S.tut?tutL().findIndex(s=>!s.ok()):-1;
function goal(){
 const sg=storyGoal();if(sg)return sg;
 const n=STAGES[S.stage+1],open=S.sites.find(s=>s&&s.p>=1);
 if(unpaid&&wages())return'Die Löhne sind nicht gedeckt, dein Personal arbeitet nicht. Verkaufe Material oder nimm unter „Firma“, „Finanzen“ einen Kredit auf.';
 if(open)return jobOf(open).n+' ist fertig. Übergib oder vermiete das Gebäude unter „Aufträge“.';
 if(canStage())return'Du kannst zum '+n.n+' aufsteigen. Öffne „Firma“.';
 if(!base())return'Kauf zuerst Forst, Lager und einen LKW.';
 if(S.stage===1)return S.sold<n.sold?`Verkaufe Rohstoffe unter „Logistik“: ${num(S.sold*Q)} von ${num(n.sold*Q)} m³ oder Tonnen.`:`Spare ${eur(n.fee)} für den Aufstieg zum Handwerksbetrieb.`;
 if(!S.hall)return'Bau unter „Produktion“ deine Fabrikhalle.'+(S.money<price.hall()&&!S.loan?' Reicht das Geld nicht, hilft ein Kredit unter „Firma“, „Finanzen“.':'');
 if(!Object.values(S.cells).some(c=>c.t==='out'))return'Stell unter „Produktion“, „Verarbeiten“ deine erste Linie auf.';
 if(!S.sites.some(Boolean))return'Nimm unter „Aufträge“ ein Projekt an oder gib ein Angebot ab.';
 for(const s of S.sites)if(s){const N=needOf(s);for(const m in N){const left=N[m]-s.got[m];
  if(left>0&&S.stock[m]<1&&!Object.values(S.cells).some(c=>PARTS[c.t].out===m))return`${jobOf(s).n}: Es fehlen ${qty(m,left)} ${MAT[m].n}. Dafür brauchst du noch eine Produktionslinie.${S.loan<STAGES[S.stage].loan?' Reicht das Geld nicht, hilft ein Kredit unter „Firma“, „Finanzen“.':''}`;
  const lt=left>S.stock[m]&&Object.keys(S.ord).concat(Object.values(S.cells).map(c=>c.t)).find(t=>PARTS[t].out===m&&has(t)&&!ordOf(t));if(lt)return`${jobOf(s).n}: Es fehlen ${qty(m,left-S.stock[m])} ${MAT[m].n}. Wähle unter „Produktion“, „Verarbeiten“ eine Menge.`}}
 if(!S.staff.m)return'Stelle unter „Firma“ eine Maurerkolonne ein. Allein baust du nur mit 0,35-fachem Tempo.';
 if(!gpN()&&gpFlag()==='Ausschreibung offen')return'Deine erste große Ausschreibung wartet. Schreib ein Angebot unter „Aufträge“, „Großprojekte“.';
 const e=etNow(),q=e?.g.find(q=>!etHit(q));if(q)return`${e.n}: ${q[0]}, ${etF(q)(Math.min(q[2],q[1]()))} von ${etF(q)(q[2])}`;
 if(n?.air)return S.built.includes('airport')?`Nächste Stufe ${n.n}: Gebühr ${eur(n.fee)}.`:'Baue den Flughafen. Danach kannst du zum Weltkonzern aufsteigen.';
 if(n)return`Nächste Stufe ${n.n}: Ruf ${num(Math.min(S.rep,n.rep))} von ${n.rep}, Gebühr ${eur(n.fee)}.`;
 return wwDone()>4?'Endziel erreicht: Alle fünf Weltwunder stehen. Starte unter „Aufträge“, „Weltwunder“ eine Rakete.':'Endziel: Eröffne alle fünf Weltwunder.'}
