// Fahrzeuge, Qualität, Fernhandel, Inneneinrichtung, Umbauten, Einwohner, Feste, Firmenzentrale
// Fahrzeuge: only = nur diese Baustoffe und nur für Baustellen, k = Ladung, v = Tempo
const VEH={
 kipp:{n:'Kipper',cost:45e3,st:1,k:1,v:1,d:'Holt Rohstoffe und beliefert Baustellen'},
 misch:{n:'Fahrmischer',cost:140e3,st:3,k:2.5,v:1,only:['concrete','cement'],d:'Bringt 2,5-mal so viel Beton und Zement, nur zu Baustellen'},
 tief:{n:'Tieflader',cost:190e3,st:3,k:2.5,v:.85,only:['steel','girder','pipe','cable','window','glass'],d:'Bringt 2,5-mal so viel Stahl, Träger, Glas, Fenster, Rohre und Kabel, nur zu Baustellen'},
 elek:{n:'E-LKW',cost:350e3,st:4,k:1.3,v:1.25,d:'Lädt 30 % mehr, fährt 25 % schneller und belastet den Verkehr kaum'}};
const vehOf=t=>VEH[t.v]||VEH.kipp,fits=(t,m)=>!vehOf(t).only||vehOf(t).only.includes(m),tcapOf=t=>Math.round(tcap()*vehOf(t).k),truckLoad=()=>S.trucks.reduce((a,t)=>a+(t.v==='elek'?1:3),0),vehN=()=>new Set(S.trucks.map(t=>t.v)).size;
// Qualität: qx = freigeschaltete Stufe, qm = gewählte Stufe, qa = Durchschnitt im Lager (0 bis 2)
const QN=['Einfach','Gut','Spitze'],QT=[1,1.2,1.45],goods=()=>Object.keys(MAT).filter(m=>!MAT[m].raw&&m!=='rubble');
const qK=a=>1+(a<=1?.2*a:.2+.25*(a-1)),qName=a=>QN[Math.min(2,Math.round(a||0))],qOf=m=>S.qa[m]||0;
const qMix=(o,m,n,q)=>{const a=o.stock[m]||0;o.qa[m]=a+n>0?(a*(o.qa[m]||0)+n*q)/(a+n):0},stockIn=(m,n,q=0,o=S)=>{qMix(o,m,n,q);o.stock[m]+=n};
const qC=m=>[0,0,100e3,500e3,3e6,12e6][MAT[m].s]*(S.qx[m]?5:1),qLvl=n=>goods().filter(m=>(S.qx[m]||0)>=n).length,siteQ=s=>s.qn?s.qs/s.qn:0;
// Fernhandel: jede Region zahlt andere Preise
Object.assign(REG.coast,{pr:{sand:.75,clay:.85,glass:.9,stone:1.3,wood:1.15,plank:1.15,steel:1.15,girder:1.2}});
Object.assign(REG.mount,{pr:{stone:.7,iron:.75,coal:.75,copper:.85,cement:.9,plank:1.2,brick:1.25,sand:1.4,glass:1.3,window:1.3}});
Object.assign(REG.metro,{pr:{wood:1.4,stone:1.5,sand:1.4,plank:1.25,brick:1.3,concrete:1.3,cement:1.25,steel:1.2,girder:1.2,glass:1.3,insul:1.3,window:1.35,cable:1.15,pipe:1.15}});
const regK=(m,r=S.reg)=>REG[r].pr?.[m]||1,regO=k=>k===S.reg?S:S.regs[k],openReg=()=>Object.keys(REG).filter(k=>k===S.reg||S.regs[k]);
const FT=180,RTT=200,shipC=(m,n)=>Math.round(n*Q*(MAT[m].p*.05+2)*(hqHas('karte')?.8:1)),farP=(m,b,q=0)=>MAT[m].p*Q*S.mk[m]*regK(m,b)*qK(q);
function sendTo(m,n,a,b,s){const o=regO(a);if(!o||!regO(b)||a===b||!MAT[m]||S.tr.length>=12)return 0;n=Math.min(Math.floor(n),o.stock[m]);if(n<1||!pay(shipC(m,n)))return 0;o.stock[m]-=n;S.tr.push({m,n,b,s:s?1:0,q:o.qa[m]||0,t:FT});return n}
function arrive(x){const o=regO(x.b);if(!o)return;S.cnt.far+=x.n;const room=x.s?0:Math.max(0,Math.min(x.n,100*o.capL-o.stock[x.m])),rest=x.n-room;if(room)stockIn(x.m,room,x.q,o);let g=0;if(rest){g=rest*farP(x.m,x.b,x.q);gain(g);S.sold+=rest;S.mk[x.m]=Math.max(.5,S.mk[x.m]*(1-.0002*Math.min(rest,300)))}
 emit('toast',`${MAT[x.m].n} in ${REG[x.b].n} angekommen${g?': '+eur(g):''}`)}
// Minen in anderen Regionen füllen ihr Lager langsam weiter, bis es halb voll ist
function remote(dt){for(const k in S.regs){const r=S.regs[k];if(!r?.trucks?.length)continue;for(const m in r.mines){const top=50*r.capL,n=Math.floor(digs(r.mines[m].l)*(REG[k].f[m]||1)*.4*dt);if(r.stock[m]<top)r.stock[m]=Math.min(top,r.stock[m]+n)}}}
// Inneneinrichtung: Raster 8 × 6, Tür unten in Spalte 4, Fenster oben
const IW=8,IH=6,ITM={
 W:{n:'Wand',c:.15,fix:1},D:{n:'Tür',c:.25,fix:1},b:{n:'Bett',c:1,fl:'wc',u:'w'},k:{n:'Küche',c:1.6,fl:'t',u:'wb'},d:{n:'Bad',c:1.8,fl:'t',u:'wbl'},t:{n:'Tisch',c:.6,u:'wb'},s:{n:'Sofa',c:.9,fl:'wc',u:'wb'},v:{n:'Fernseher',c:.7,u:'w'},
 e:{n:'Schreibtisch',c:.9,fl:'wc',u:'b'},h:{n:'Theke',c:1.2,u:'l'},r:{n:'Regal',c:.6,u:'wbl'},x:{n:'Auslage',c:.8,u:'l'},l:{n:'Lampe',c:.3,u:'wbl'},p:{n:'Pflanze',c:.25,u:'wbl'}},FLO={w:{n:'Holzboden'},c:{n:'Teppich'},t:{n:'Fliesen'}};
const NEED={w:{b:2,k:2,d:1,t:1,s:1,v:1,r:1,l:2,p:2},b:{e:4,t:1,k:1,d:1,s:1,r:2,l:2,p:2},l:{h:1,x:4,r:4,d:1,l:2,p:2}},INN={w:'Wohnung',b:'Büro',l:'Laden'};
const innOf=b=>b.k!=='b'||b.old?'':b.des?{wohn:'w',buero:'b',laden:'l'}[b.des.u]:{hut:'w',house:'w',tower:'w',office:'b'}[b.j]||'';
const RULE={
 w:[['Bett am Fenster',g=>g.any('b',(x,y)=>y===0)],['Tisch neben der Küche',g=>g.next('t','k')],['Sofa mit Blick auf den Fernseher',g=>g.near('s','v',3)]],
 b:[['Zwei Schreibtische am Fenster',g=>g.cnt('e',(x,y)=>y===0)>1],['Tisch neben der Küche',g=>g.next('t','k')],['Sofa neben einer Pflanze',g=>g.next('s','p')]],
 l:[['Theke nahe am Eingang',g=>g.any('h',(x,y)=>Math.abs(x-3)+5-y<=2)],['Auslage am Fenster',g=>g.cnt('x',(x,y)=>y===0)>1],['Lampe neben einer Auslage',g=>g.next('l','x')]]};
const innNew=()=>({f:'.'.repeat(IW*IH),t:'w'.repeat(IW*IH)});
function innScore(u,o){const F=o.f,at=(x,y)=>x<0||y<0||x>=IW||y>=IH?'#':F[y*IW+x],cells=[...F].map((c,i)=>[c,i%IW,Math.floor(i/IW)]),fur=cells.filter(q=>ITM[q[0]]&&!ITM[q[0]].fix),N4=(x,y)=>DIR.map(([a,b])=>[x+a,y+b]);
 const g={cnt:(c,f=()=>1)=>cells.filter(q=>q[0]===c&&f(q[1],q[2])).length,any:(c,f)=>g.cnt(c,f)>0,next:(a,b)=>cells.some(q=>q[0]===a&&N4(q[1],q[2]).some(p=>at(...p)===b)),near:(a,b,n)=>cells.some(q=>q[0]===a&&cells.some(p=>p[0]===b&&(p[1]===q[1]||p[2]===q[2])&&Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2])<=n))};
 let need=0,have=0;for(const c in NEED[u]){need+=NEED[u][c];have+=Math.min(NEED[u][c],g.cnt(c))}
 const go=new Set(),st=[[3,IH-1]],free=c=>c==='.'||c==='D';while(st.length){const[x,y]=st.pop(),k=y*IW+x;if(go.has(k)||!free(at(x,y)))continue;go.add(k);for(const p of N4(x,y))st.push(p)}
 const reach=fur.length?fur.filter(q=>N4(q[1],q[2]).some(([x,y])=>go.has(y*IW+x)&&x>=0&&x<IW)).length/fur.length:0;
 // Das Bad braucht einen eigenen Raum hinter Wand und Tür
 let bath=0;const d=cells.find(q=>q[0]==='d');if(d){const seen=new Set(),q=[[d[1],d[2]]];let ok=1,door=0;while(q.length){const[x,y]=q.pop(),k=y*IW+x,c=at(x,y);if(c==='D'){door=1;continue}if(c==='#'||c==='W'||seen.has(k))continue;seen.add(k);if(ITM[c]&&!'dlp'.includes(c)||x===3&&y===IH-1)ok=0;for(const p of N4(x,y))q.push(p)}bath=ok&&door?1:0}
 const pf=fur.filter(q=>ITM[q[0]].fl),fl=pf.length?pf.filter(q=>ITM[q[0]].fl.includes(o.t[q[2]*IW+q[1]])).length/pf.length:0,full=have/need;
 const l=[['Ausstattung vollständig',Math.round(50*full),50],['Alles ist erreichbar',Math.round(15*reach*Math.min(1,full*2)),15],['Bad in eigenem Raum',bath*10,10],['Passende Böden',Math.round(10*fl*Math.min(1,full*2)),10],...RULE[u].map(r=>[r[0],r[1](g)?5:0,5])];
 return{s:l.reduce((a,x)=>a+x[1],0),l}}
// Einfache Vorschläge: brauchbar, aber mit viel Luft nach oben
const PRE={w:{f:'b..kk..........s........................d....t.l',t:'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww'},b:{f:'e.e..r......................k...........d......p',t:'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww'},l:{f:'x.x..r.r................................d...h..l',t:'wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww'}};
const innOk=o=>o&&typeof o.f==='string'&&o.f.length===48&&[...o.f].every(c=>c==='.'||Object.hasOwn(ITM,c))&&typeof o.t==='string'&&o.t.length===48&&[...o.t].every(c=>Object.hasOwn(FLO,c)),innS=b=>b.in?b.is??(b.is=innScore(innOf(b),b.in).s):0;
const innC=(b,o)=>{const a=b.in||innNew();let w=0;for(let i=0;i<48;i++){if(o.f[i]!==a.f[i]&&ITM[o.f[i]])w+=ITM[o.f[i]].c;if(o.t[i]!==a.t[i])w+=.03}return Math.round(w*jobOf(b).pay*.0045)};
// Umbauten an eigenen Gebäuden
const EXT={stock:{n:'Aufstocken',d:'Ein Stockwerk mehr bringt Miete und Platz',t:400},sol:{n:'Solardach',d:'Liefert Strom und 4 % mehr Miete',t:150},balk:{n:'Balkone',d:'6 % mehr Miete und zufriedenere Einwohner',t:200}};
const exB={house:[2,2],office:[5,4],tower:[14,6]},exF=b=>b.ex?.f||0,exOn=b=>b.k==='b'&&b.own&&!b.old&&(b.des||['hut','house','office','tower'].includes(b.j)),exMax=b=>b.des?Math.max(0,desMax(b.des.w,S.stage)-b.des.f):exB[b.j]?exB[b.j][1]-exF(b):0;
const payOf=b=>jobOf(b).pay*(1+(exB[b.j]?exF(b)/exB[b.j][0]:0)),exRent=b=>(1+(b.ex?.s?.04:0)+(b.ex?.b?.06:0))*(b.in?1+.4*innS(b)/100:1)*(b.up?.5:1)*(1+.05*(b.q||0));
const exC=(b,k)=>k==='stock'?Math.round((b.des?desJob({...b.des,f:b.des.f+1}).pay-jobOf(b).pay:jobOf(b).pay/(exB[b.j]||[1])[0])*.7):Math.round(Math.max(20e3,payOf(b)*(k==='sol'?.06:.05)));
const exM=(b,k)=>k!=='stock'?{}:b.j==='tower'?{concrete:24,girder:10,window:12}:b.j==='office'?{concrete:18,girder:6}:{concrete:6,plank:4,brick:4},exHas=(b,k)=>Object.entries(exM(b,k)).every(([m,n])=>S.stock[m]>=n),exCan=(b,k)=>exOn(b)&&!b.up&&(k==='stock'?exMax(b)>0:!b.ex?.[k==='sol'?'s':'b'])&&S.stage>2;
const solKW=()=>Object.values(S.map).reduce((a,b)=>a+(b.ex?.s?Math.min(400,20+jobOf(b).pay/4e5):0),0);
// Beleuchtete Wahrzeichen und Feste am Abend
const LIT={tvtower:'#ff7a5c',bridge:'#ffd27a',museum:'#ffe7b0',stadium:'#9fd0ff',tower:'#b9a5ff',airport:'#8fe0ff',dam:'#7fd6c8'},litN=()=>allMap().filter(b=>b.li).length,litC=b=>Math.round(jobOf(b).pay*.01),mIdx=()=>(dayNo()+2)%12;
const FE={
 floh:{n:'Flohmarkt',st:2,c:.4,d:'Stände im Park, Zufriedenheit +6',w:'braucht einen Park',sat:6,if:()=>tileN2('park')>0,at:'park'},
 weih:{n:'Weihnachtsmarkt',st:2,c:.8,d:'Nur im Dezember, Zufriedenheit +14',w:'im Dezember, braucht einen Park',sat:14,if:()=>mIdx()===11&&tileN2('park')>0,at:'park'},
 feuer:{n:'Feuerwerk',st:3,c:.8,d:'Über der ganzen Stadt, Zufriedenheit +8',w:'',sat:8,if:()=>true,at:'hq'},
 konz:{n:'Konzert',st:4,c:1.6,d:'Große Bühne mit Lichtshow, Zufriedenheit +10',w:'braucht Stadion oder Freizeitpark',sat:10,if:()=>Object.values(S.map).some(b=>b.k==='b'&&['stadium','funpark'].includes(b.j)),at:'stage'},
 licht:{n:'Lichterfest',st:4,c:1.2,d:'Leuchtende Laternen steigen auf, Zufriedenheit +12',w:'braucht zwei beleuchtete Wahrzeichen',sat:12,if:()=>Object.values(S.map).filter(b=>b.li).length>1,at:'hq'}};
const tileN2=k=>Object.values(S.map).filter(t=>t.k===k).length,feTile=k=>{const a=FE[k].at,l=Object.keys(S.map).filter(q=>a==='park'?S.map[q].k==='park':a==='stage'?S.map[q].k==='b'&&['stadium','funpark'].includes(S.map[q].j):S.map[q].k==='hq');return l.sort((p,q)=>(S.map[q].j==='stadium')-(S.map[p].j==='stadium'))[0]||''};
const night=()=>light()<.05;
function stepFest(){const f=S.fest;f.cd=Math.max(0,f.cd-1);if(!f.k)return;const E=FE[f.k];
 if(!f.on){if(night()){f.on=1;f.x=feTile(f.k);emit('toast',E.n+' hat begonnen. Sieh es dir auf der Karte an.');emit('snd','done')}}
 else if(!night()){const g=E0()*E.c*(.5+TR.sat/100*Math.min(1.2,.5+S.pop/600));f.on=0;f.k='';f.cd=300;gain(g);TR.sat=Math.min(100,TR.sat+E.sat);S.rep+=[0,3,5,10,25,50,80][S.stage];S.cnt.fest++;emit('toast',`${E.n} zu Ende. Einnahmen ${eur(g)}, Zufriedenheit +${E.sat}`)}}
// Einwohner mit Namen und Wünschen
const NACH=['Acar','Berger','Costa','Dorn','Ekinci','Falk','Grün','Haas','Ivanova','Jansen','Koch','Lang','Morel','Nowak','Otto','Peters','Reis','Sommer','Tran','Vogt','Weber','Yildiz'],BERUF=['Bäckerei','Schule','Klinik','Werkstatt','Café','Rathaus','Gärtnerei','Buchladen','Feuerwehr','Musikschule','Fabrik','Bauernhof'];
const WU={
 park:{t:'Ich wünsche mir mehr Grün in der Nähe.',g:'Parks',n:1,v:()=>tileN2('park')},
 platz:{t:'Meine Schwester möchte herziehen, findet aber keine Wohnung.',g:'Wohnplätze',n:20,v:()=>TR.cap.pop},
 arbeit:{t:'Mein Bruder sucht Arbeit. Gibt es bald neue Stellen?',g:'Arbeitsplätze',n:30,v:()=>TR.cap.jobs},
 weg:{t:'Ich komme schlecht zu Fuß. Neue Wege würden mir helfen.',g:'Straßenfelder',n:3,v:()=>TR.cap.road},
 heim:{t:'In meiner Wohnung stehen nur Kisten. Schön eingerichtet wäre sie ein Zuhause.',g:'Einrichtungen ab 60 Punkten',n:1,v:()=>innN(60)},
 altbau:{t:'Das alte Haus an der Ecke tut mir leid. Kann das jemand retten?',g:'Sanierte Altbauten',n:1,v:()=>S.cnt.reno,if:()=>Object.values(S.map).some(b=>b.old)},
 bus:{t:'Ohne Bus brauche ich eine Stunde zur Arbeit.',g:'Haltestellen',n:1,st:3,v:()=>tileN2('bus')},
 stolz:{t:'Andere Städte haben ein Denkmal. Wir haben nur eine Pfütze.',g:'Denkmäler',n:1,st:3,v:()=>tileN2('mon')},
 balkon:{t:'Ein Balkon oder ein Stockwerk mehr, das wäre was!',g:'Umbauten',n:1,st:3,v:()=>S.cnt.ext},
 feiern:{t:'Hier ist abends nichts los. Wann feiern wir mal wieder?',g:'Feste',n:1,st:3,v:()=>S.cnt.fest},
 leise:{t:'Die LKW wecken mein Baby. Gibt es die auch leise?',g:'E-LKW',n:1,st:4,v:()=>S.trucks.filter(t=>t.v==='elek').length,if:()=>S.trucks.length<16},
 lernen:{t:'In der Klasse meiner Tochter sitzen 40 Kinder.',g:'Schulplätze',n:300,st:4,v:()=>TR.cap.edu},
 kultur:{t:'Am Wochenende fahren alle weg. Gebt uns etwas zu erleben!',g:'Freizeitplätze',n:1000,st:4,v:()=>TR.cap.fun},
 glanz:{t:'Unsere Wahrzeichen verschwinden nachts im Dunkeln.',g:'Beleuchtete Wahrzeichen',n:1,st:4,v:litN,if:()=>Object.values(S.map).some(b=>b.k==='b'&&LIT[b.j]&&!b.li)}};
const innN=p=>allMap().filter(b=>b.k==='b'&&b.own&&b.in&&innS(b)>=p).length,citMax=()=>S.stage<2?0:Math.min(8,Math.floor(S.pop/10)),wishK=()=>Object.keys(WU).filter(k=>S.stage>=(WU[k].st||2)&&(!WU[k].if||WU[k].if())&&!S.cit.some(c=>c.w===k));
const newWish=c=>{const l=wishK();if(!l.length){c.t=60;return}c.w=pick(l);c.b=WU[c.w].v();c.t=0},citP=c=>{const w=c.w&&wuOf(c);return w?Math.max(0,Math.min(1,(w.v()-c.b)/w.n)):0};
function stepCit(){const nm=S.cit.filter(c=>!c.s).length;if(nm>citMax())S.cit.splice(S.cit.findLastIndex(c=>!c.s),1);if(nm<citMax()&&R()<.05){const c={n:pick(NAMEN)+' '+pick(NACH),z:Math.floor(R()*1e6),j:Math.floor(R()*BERUF.length),a:20+Math.floor(R()*55),w:'',b:0,g:0,t:0};if(!S.cit.some(q=>q.n===c.n)){newWish(c);S.cit.push(c)}}
 for(const c of S.cit)if(!c.w&&(c.t-=1)<=0)c.s?stoWish(c):newWish(c)}
const wishR=()=>[0,0,30e3,150e3,1e6,5e6,20e6][S.stage],wishRep=()=>[0,0,6,14,35,70,120][S.stage];
// Firmenzentrale: acht Plätze, jedes Möbelstück gibt es einmal
const HQI={
 tisch:{n:'Chefschreibtisch',cost:8e3,d:'Hier fing alles an'},palme:{n:'Zimmerpalme',cost:2e3,d:'Laune im Team +1 im Monat'},kaffee:{n:'Kaffeebar',cost:25e3,d:'Laune im Team +4 im Monat'},sofa:{n:'Besuchersofa',cost:30e3,d:'Bessere Chancen bei Ausschreibungen'},
 plan:{n:'Planungstisch',cost:120e3,d:'Forschung geht 10 % schneller'},buch:{n:'Fachbibliothek',cost:90e3,d:'Leitende lernen doppelt so schnell'},modell:{n:'Stadtmodell',cost:400e3,d:'Ruf +4 im Monat'},karte:{n:'Weltkarte',cost:600e3,d:'Fernhandel kostet 20 % weniger'},
 aqua:{n:'Aquarium',cost:250e3,d:'Zufriedenheit der Stadt +2'},flip:{n:'Flipper',cost:60e3,d:'Laune im Team +2 im Monat'},kunst:{n:'Goldener Kran',cost:5e6,d:'Ruf +15 im Monat'},musik:{n:'Konzertflügel',cost:1.5e6,d:'Feste kosten 20 % weniger'}},HQP=['Fenster links','Fenster rechts','Mitte links','Mitte','Mitte rechts','Wand links','Wand rechts','Eingang'];
const hqHas=k=>S.off.s.includes(k),hqN=()=>S.off.s.filter(Boolean).length,HQW=['#e8e3d4','#cfdde0','#d9e0cf','#e6cfc4','#50555c'];
// Neue Felder im Spielstand
const freshX=()=>({qx:{},qm:{},tr:[],rt:[],mu:{},fest:{k:'',on:0,x:'',cd:0},off:{s:HQP.map(()=>''),w:0},pz:{}});
function cleanX(f,o,N,I){
 for(const m of goods()){const l=I(o.qx?.[m],0,2);if(l){f.qx[m]=l;f.qm[m]=I(o.qm?.[m],0,l)}}
 const T=(a,n)=>(Array.isArray(a)?a:[]).filter(x=>x&&typeof x.m==='string'&&Object.hasOwn(MAT,x.m)&&typeof x.b==='string'&&Object.hasOwn(REG,x.b)&&(x.b===f.reg||o.regs?.[x.b])).slice(0,n);
 f.tr=T(o.tr,12).map(x=>({m:x.m,n:I(x.n,1,1e4),b:x.b,s:x.s?1:0,q:N(x.q,0,2),t:N(x.t,FT,FT)}));f.rt=T(o.rt,6).filter(x=>x.a!==x.b&&typeof x.a==='string'&&(x.a===f.reg||Object.hasOwn(REG,x.a)&&o.regs?.[x.a])).map(x=>({m:x.m,n:I(x.n,10,1e4),a:x.a,b:x.b,s:x.s?1:0,t:N(x.t,0,RTT)}));
 for(const u in NEED)if(innOk(o.mu?.[u]))f.mu[u]={f:o.mu[u].f,t:o.mu[u].t};if(typeof o.fest?.k==='string'&&Object.hasOwn(FE,o.fest.k))f.fest.k=o.fest.k;f.fest.cd=N(o.fest?.cd,0,300);
 f.off.w=I(o.off?.w,0,HQW.length-1);if(Array.isArray(o.off?.s))HQP.forEach((_,i)=>{const k=o.off.s[i];if(typeof k==='string'&&Object.hasOwn(HQI,k)&&!f.off.s.includes(k))f.off.s[i]=k});
 for(let i=0;i<20;i++)if(o.pz?.[i])f.pz[i]=I(o.pz[i],1,3)}
function cleanB(b,t,N,I){if(t.old)return;if(t.q)b.q=N(t.q,0,2);if(t.li&&LIT[b.j])b.li=1;const e=t.ex;if(e){b.ex={f:exB[b.j]?I(e.f,0,exB[b.j][1]):0,s:e.s?1:0,b:e.b?1:0}}if(t.up&&Object.hasOwn(EXT,t.up.k))b.up={k:t.up.k,t:N(t.up.t,0,400)};if(innOf(b)&&innOk(t.in))b.in={f:t.in.f,t:t.in.t}}
const cleanCit=(o,N,I)=>(Array.isArray(o.cit)?o.cit:[]).slice(0,10).filter(c=>c&&typeof c.n==='string').map(c=>({n:c.n.slice(0,24),z:I(c.z,1,1e6),j:I(c.j,0,BERUF.length-1),a:I(c.a,30,99),w:typeof c.w==='string'&&(Object.hasOwn(WU,c.w)||c.w==='*'&&typeof c.s==='string'&&Object.hasOwn(STORY,c.s)&&c.c<STORY[c.s].k.length)?c.w:'',b:N(c.b),g:I(c.g),t:N(c.t,0,600),...(typeof c.s==='string'&&Object.hasOwn(STORY,c.s)&&c.c<STORY[c.s].k.length?{s:c.s,c:I(c.c)}:{})}));
let xT=0,rmT=0;
function stepX(dt){
 for(const x of S.tr)x.t-=dt;if(S.tr.some(x=>x.t<=0)){const l=S.tr.filter(x=>x.t<=0);S.tr=S.tr.filter(x=>x.t>0);l.forEach(arrive)}
 for(const r of S.rt)if((r.t-=dt)<=0){r.t=RTT;sendTo(r.m,r.n,r.a,r.b,r.s)}
 if((rmT+=dt)>=60){remote(rmT);rmT=0}
 if((xT+=dt)<1)return;xT=0;stepFest();stepCit();
 for(const k in S.map){const b=S.map[k];if(!b.up||(b.up.t-=1)>0)continue;const u=b.up.k;delete b.up;b.ex??={f:0,s:0,b:0};if(u==='stock'){if(b.des)b.des={...b.des,f:Math.min(16,b.des.f+1)};else b.ex.f++}else b.ex[u==='sol'?'s':'b']=1;S.cnt.ext++;touch();emit('toast',jobOf(b).n+': '+EXT[u].n+' fertig');emit('snd','done')}}
const monthX=()=>{mood((hqHas('palme')?1:0)+(hqHas('kaffee')?4:0)+(hqHas('flip')?2:0));S.rep+=(hqHas('modell')?4:0)+(hqHas('kunst')?15:0);if(mIdx()===0)emit('fire',9)};
const feC=k=>Math.round(E0()*FE[k].c*(hqHas('musik')?.8:1));
Object.assign(ACT,{
 truck(x){const k=Object.hasOwn(VEH,x||'')?x:'kipp';if(S.stage>=VEH[k].st&&(k==='kipp'&&!S.trucks.length||base())&&S.trucks.length<16&&pay(VEH[k].cost))S.trucks.push(newTruck(k))},
 sellT(i){const t=S.trucks[i];if(!t)return;if(!vehOf(t).only&&S.trucks.filter(q=>!vehOf(q).only).length<2)return emit('toast','Ein LKW für Rohstoffe muss bleiben.');if(t.n)stockIn(t.m,t.n,t.q||0);S.trucks.splice(i,1);S.money+=vehOf(t).cost*.6},
 qUp(m){const l=S.qx[m]||0;if(S.stage>2&&l<2&&(l<1||rs('lab'))&&S.stage>=MAT[m].s&&pay(qC(m))){S.qx[m]=l+1;S.qm[m]=l+1;emit('snd','done')}},qSet(x){const[m,l]=x.split('|');if(+l<=(S.qx[m]||0))S.qm[m]=+l},
 send(x){const[m,n,b,s]=x.split('|'),g=sendTo(m,+n,S.reg,b,+s);if(g)emit('toast',`${qty(m,g)} ${MAT[m].n} unterwegs`)},rtAdd(x){const[m,n,a,b,s]=x.split('|');if(S.rt.length<6&&a!==b&&regO(a)&&regO(b))S.rt.push({m,n:+n,a,b,s:+s,t:0})},rtDel(i){S.rt.splice(i,1)},
 ext(x){const[k,q]=x.split('|'),b=S.map[k];if(!b||!exCan(b,q)||!exHas(b,q)||!pay(exC(b,q)))return;const M=exM(b,q);for(const m in M)S.stock[m]-=M[m];b.up={k:q,t:S.mode==='bau'?2:EXT[q].t};touch()},
 inn(k,o){const b=S.map[k];if(!b?.own||!innOf(b)||!innOk(o)||!pay(innC(b,o)))return false;b.in={f:o.f,t:o.t};delete b.is;return true},
 light(k){const b=S.map[k];if(b?.k==='b'&&LIT[b.j]&&!b.li&&pay(litC(b))){b.li=1;S.rep+=10;touch()}},
 thx(i){const c=S.cit[i];if(!c||citP(c)<1)return;c.w='';c.g++;c.t=120+R()*240;S.cnt.wish++;gain(wishR());S.rep+=wishRep();TR.sat=Math.min(100,TR.sat+4);emit('toast','Wunsch erfüllt. Ruf +'+wishRep());emit('snd','cash');if(c.s)stoNext(c)},
 skip(i){const c=S.cit[i];if(c?.w&&!c.s){c.w='';c.t=90}},
 fest(k){const E=FE[k];if(!S.fest.k&&S.fest.cd<=0&&S.stage>=E.st&&E.if()&&pay(feC(k))){S.fest={k,on:0,x:'',cd:0};emit('toast',E.n+' ist geplant und beginnt, sobald es dunkel wird.')}},
 hqBuy(k){const i=S.off.s.indexOf('');if(S.stage<2||hqHas(k)||!pay(HQI[k].cost))return;if(i<0){S.money+=HQI[k].cost;return emit('toast','Alle Plätze sind belegt. Räum zuerst etwas weg.')}S.off.s[i]=k},
 hqDel(i){const k=S.off.s[i];if(k){S.money+=HQI[k].cost*.5;S.off.s[i]=''}},hqMv(i){i=+i;const j=(i+1)%HQP.length,s=S.off.s;[s[i],s[j]]=[s[j],s[i]]},hqWall(i){S.off.w=+i}});
Object.assign(ACH,{knob:['Knobler','Löse 10 Rätsel',()=>pzN()>=10],knob2:['Mastermind','Hol alle 60 Sterne in den Rätseln',()=>pzStars()>=60],nett:['Gute Seele','Erfülle 10 Wünsche',()=>S.cnt.wish>=10],deko:['Innenarchitektur','Richte ein Gebäude mit 90 Punkten ein',()=>innN(90)>0],edel:['Meisterklasse','Stelle drei Baustoffe in Spitzenqualität her',()=>qLvl(2)>=3],fern:['Weltenbummler','Verschicke 10.000 Einheiten zwischen Regionen',()=>S.cnt.far*Q>=10000],party:['Partystadt','Feiere 5 Feste',()=>S.cnt.fest>=5],buero:['Chefsache','Stelle acht Möbel in deine Zentrale',()=>hqN()>=8]});
RS.lab={n:'Materiallabor',s:'Labor',need:'recy',cost:1.5e6,m:2,st:3,d:'Schaltet Spitzenqualität für Baustoffe frei'};
WISH.top={n:'Beste Qualität',d:'8 % mehr, wenn das Material im Schnitt mindestens „Gut“ ist'};
// Alte Etappen-Nummern in die neue Reihenfolge übertragen
const etFix=(st,et)=>et>=[0,0,3,4,5,5][st]?ET[st].length:([0,0,[0,1,3],[0,1,3,4],[0,1,2,4,7],[0,1,3,4,7]][st]?.[et]??0);
// Routenplaner: jede Fahrt gehört genau einem LKW
{const T=x=>{const[i,n,d]=String(x).split('|');return[S.trucks[i],+n,+d]},first=t=>vehOf(t).only||!Object.keys(S.mines).length?{f:'store',t:'site',m:'',n:1}:{f:Object.keys(S.mines)[0],t:'store',m:'',n:1};
Object.assign(ACT,{
 rtMode(x){const[i,k]=x.split('|'),t=S.trucks[i];if(!t||!['auto','site','route'].includes(k))return;t.task=k;t.rn=0;if(k==='route'&&!t.rt.length)t.rt=[first(t)]},
 legAdd(i){const t=S.trucks[i];if(t&&t.rt.length<RTMAX){const M=Object.keys(S.mines).filter(k=>!t.rt.some(l=>l.f===k));t.rt.push(vehOf(t).only||!M.length||!t.rt.some(l=>l.f==='store')?{f:'store',t:'site',m:'',n:1}:{f:M[0],t:'store',m:'',n:1})}},
 legDel(x){const[t,n]=T(x);if(t?.rt[n]){t.rt.splice(n,1);t.ri=t.rn=0}},
 legUp(x){const[t,n]=T(x);if(t?.rt[n]&&n>0){t.rt.splice(n-1,0,...t.rt.splice(n,1));t.ri=t.rn=0}},
 legN(x){const[t,n,d]=T(x),l=t?.rt[n];if(l){l.n=Math.max(1,Math.min(9,l.n+d));t.rn=0}},
 rtCopy(i){const t=S.trucks[i];if(!t)return;S.trucks.forEach(o=>{if(o!==t&&o.v===t.v)Object.assign(o,{task:t.task,rt:t.rt.map(l=>({...l})),ri:0,rn:0,full:t.full})});emit('toast','Route übernommen')}})}
