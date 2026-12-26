// Land dazukaufen, Weltaufträge, Weltwunder, Geschichten der Bewohner, Tagesaufgaben
const LAND={
 ost:{n:'Ostfeld',i:[12,15],j:[-5,3],cost:15e6,st:4,d:'Ebenes Bauland am Ende der Hauptstraße.'},
 west:{n:'Hügelland',i:[-11,-8],j:[-5,3],cost:40e6,st:4,d:'Hügel stehen im Weg und lassen sich abtragen. Abbaustellen fördern hier 40 % mehr.'},
 wald:{n:'Rehwald',i:[-7,-2],j:[-9,-6],cost:90e6,st:5,d:'Zwischen den Bäumen leben Rehe. Parks zählen hier doppelt.'},
 nord:{n:'Seeufer',i:[3,11],j:[-9,-6],cost:200e6,st:5,d:'Mit See und Bach. Häuser am Wasser bringen 20 % mehr Miete. Straßen über Wasser werden zu Brücken.'}};
const HILLT=['-11,2','-9,-2','-8,1','-11,-1','-9,-4','-8,-5','-11,-4'],WATER=['5,-8','6,-8','5,-9','6,-9','7,-8','8,-8','9,-8','10,-8','11,-8'],HILLC=600e3;
const landAt=(i,j)=>Object.keys(LAND).find(k=>{const L=LAND[k];return i>=L.i[0]&&i<=L.i[1]&&j>=L.j[0]&&j<=L.j[1]})||'';
const landOf=k=>{const[i,j]=k.split(',').map(Number);return landAt(i,j)},landN=()=>[S,...Object.values(S.regs).filter(Boolean)].reduce((a,r)=>a+Object.keys(r.land||{}).length,0);
const axis=(i,j)=>[4,-5,9,14,-10].includes(i)||Math.abs(j)===3||j===-6; // geplante Straßen
const allTiles=()=>{const o=[];for(let i=GI[0];i<=GI[1];i++)for(let j=GJ[0];j<=GJ[1];j++)o.push(i+','+j);for(const k in LAND)if(S.land?.[k])for(let i=LAND[k].i[0];i<=LAND[k].i[1];i++)for(let j=LAND[k].j[0];j<=LAND[k].j[1];j++)o.push(i+','+j);return o};
const roadC=k=>S.map[k]?.k==='water'?ROADC*8:ROADC,byWater=k=>near(k).some(n=>S.map[n]?.k==='water'||S.map[n]?.w);
function landFill(m,L,neu){if(L.nord)for(const k of WATER){if(m[k]?.k==='road')m[k].w=1;else m[k]={k:'water'}}if(L.west&&neu)for(const k of HILLT)if(!m[k])m[k]={k:'hill'}}
// Weltaufträge: jedes Land hat Bedingungen, zu denen eine von drei Bauweisen passt
const METH={rost:'Rostschutz',schatten:'Sonnensegel',leicht:'Leichtbau',feder:'Federnde Lager',masse:'Dicke Mauern',pfahl:'Tiefe Pfähle',stelz:'Auf Stelzen',daemm:'Dreifache Dämmung',bohr:'Tunnelbohrer',glatt:'Glatte Fassade'};
const WP={
 no:{l:'Norwegen',n:'Fjordbrücke',t:'Salzige Gischt nagt hier an jedem Stahl.',o:['leicht','rost','schatten'],ok:'rost',m:{girder:380,cement:300,cable:40},pay:200e6,b:1500,T:3900},
 jp:{l:'Japan',n:'Hauptbahnhof',t:'Jeden Monat bebt die Erde. Starre Bauten bekommen Risse.',o:['masse','feder','glatt'],ok:'feder',m:{girder:300,concrete:420,window:200},pay:220e6,b:1700,T:4400},
 eg:{l:'Ägypten',n:'Universität in der Wüste',t:'Mittags sind es 48 Grad, und Schatten gibt es keinen.',o:['schatten','daemm','pfahl'],ok:'schatten',m:{concrete:450,brick:400,glass:180},pay:240e6,b:1800,T:4600},
 br:{l:'Brasilien',n:'Forschungsstation im Regenwald',t:'In der Regenzeit steht der Waldboden zwei Meter unter Wasser.',o:['masse','leicht','stelz'],ok:'stelz',m:{plank:520,girder:160,cable:60},pay:260e6,b:1800,T:4600},
 is:{l:'Island',n:'Wärmekraftwerk',t:'Orkane mit 180 Kilometern pro Stunde reißen alles mit, was vorsteht.',o:['glatt','schatten','stelz'],ok:'glatt',m:{pipe:320,concrete:420,insul:260},pay:280e6,b:2000,T:5100},
 nl:{l:'Niederlande',n:'Sturmflutwehr',t:'Der Boden ist weich wie Pudding. Fester Sand liegt erst in 30 Metern Tiefe.',o:['pfahl','leicht','feder'],ok:'pfahl',m:{cement:460,girder:340,concrete:400},pay:320e6,b:2100,T:5300},
 ca:{l:'Kanada',n:'Winterhafen',t:'Acht Monate Frost. Ohne Schutz friert innen jede Leitung ein.',o:['rost','daemm','glatt'],ok:'daemm',m:{insul:420,pipe:300,girder:260},pay:340e6,b:2200,T:5600},
 ch:{l:'Schweiz',n:'Tunnel durch die Alpen',t:'Zwei Kilometer harter Granit liegen zwischen beiden Tälern.',o:['stelz','bohr','feder'],ok:'bohr',m:{cement:520,concrete:480,girder:280,cable:60},pay:390e6,b:2400,T:6100},
 ke:{l:'Kenia',n:'Klinik am Berg',t:'Die Straße ist schmal. Schwere Lastwagen kommen nicht hinauf.',o:['masse','leicht','pfahl'],ok:'leicht',m:{plank:380,window:340,insul:300,pipe:160},pay:420e6,b:2500,T:6400},
 sg:{l:'Singapur',n:'Gartenhochhaus',t:'Enge Straßen, feuchte Hitze. Die Sonne heizt jede Glasfläche auf.',o:['schatten','daemm','rost'],ok:'schatten',m:{girder:420,glass:380,concrete:460,cable:80},pay:480e6,b:2700,T:6800},
 cl:{l:'Chile',n:'Riesenteleskop',t:'Das Teleskop muss ruhig stehen, obwohl hier zwei Erdplatten aneinander reiben.',o:['glatt','masse','feder'],ok:'feder',m:{girder:380,glass:420,cable:140,steel:300},pay:540e6,b:2900,T:7300},
 au:{l:'Australien',n:'Meerwasserwerk',t:'Direkt an der Brandung, umgeben von Salz und Sand.',o:['stelz','schatten','rost'],ok:'rost',m:{pipe:460,cement:480,cable:160,window:260},pay:600e6,b:3100,T:7800}};
const freshWo=()=>({team:1,pl:1,run:[],fly:[],done:{},n:0}),woLand=()=>Object.keys(S.wo.done).length,woStars=()=>Object.values(S.wo.done).reduce((a,b)=>a+b,0),woOpen=()=>S.stage>=6,woFree=k=>{const i=Object.keys(WP).indexOf(k);return i<3||woLand()>=i-2};
const woPart=r=>{const M=WP[r.k].m;let a=0,b=0;for(const m in M){a+=r.got[m]||0;b+=M[m]}return a/b},woV=r=>(.6+.2*S.wo.team)*(r.o===WP[r.k].ok?1.2:.85),woPay=r=>Math.round(WP[r.k].pay*(S.wo.done[r.k]?.6:1)*(1+.15*(woStar(r)-1))),woStar=r=>1+(r.o===WP[r.k].ok?1:0)+(r.t<=WP[r.k].T?1:0),teamC=()=>Math.round(60e6*1.7**(S.wo.team-1)),planeC=()=>Math.round(80e6*1.6**(S.wo.pl-1));
const FLY=45,LOADN=120,spare=m=>S.stock[m]-(RES[m]||0);
function stepWo(){const w=S.wo;
 for(const f of w.fly){f.t-=1;if(f.t>0)continue;const r=w.run.find(r=>r.k===f.k);if(r)r.got[f.m]=(r.got[f.m]||0)+f.n;S.cnt.wor+=f.n}w.fly=w.fly.filter(f=>f.t>0);
 for(const r of w.run){if(w.fly.length>=w.pl)break;const M=WP[r.k].m;let b=null;for(const m in M){const left=M[m]-(r.got[m]||0)-w.fly.filter(f=>f.k===r.k&&f.m===m).reduce((a,f)=>a+f.n,0),n=Math.min(left,LOADN,Math.floor(spare(m)));if(n>0&&n>=Math.min(left,30)&&(!b||left/M[m]>b.q))b={m,n,q:left/M[m]}}if(b){S.stock[b.m]-=b.n;w.fly.push({k:r.k,m:b.m,n:b.n,t:FLY})}}
 for(const r of w.run){if(r.p>=1)continue;r.t+=1;r.p=Math.min(woPart(r),r.p+woV(r)*(rs('welt')?1.25:1)/WP[r.k].b);if(r.p>.9999){r.p=1;emit('toast',WP[r.k].n+', '+WP[r.k].l+': Fertig. Übergib das Bauwerk unter „Aufträge“, „Welt“.');emit('snd','done')}}}
// Weltwunder: je acht Bauphasen, die du selbst bezahlst; Material holt ein eigener Bauzug aus dem Lager
const wph=(n,m,c,t)=>({n,m,c:Math.round(c*1.7)*1e6,t});
const WOND={
 seil:{n:'Panorama-Seilbahn',st:5,x:-128,z:-186,inc:21e6,d:'Schwebt vom Tal bis auf den höchsten Gipfel.',ph:[wph('Talstation ausheben',{concrete:260},40,300),wph('Talstation bauen',{brick:240,window:80},50,320),wph('Weg zum Gipfel',{plank:260,stone:300},60,340),wph('Erste Stützen',{girder:200,cement:180},80,360),wph('Hohe Stützen',{girder:300,cement:200},90,380),wph('Gipfelstation',{plank:240,glass:120},90,380),wph('Tragseil spannen',{cable:120,steel:220},120,400),wph('Gondeln einhängen',{steel:200,window:160},110,400)]},
 arena:{n:'Weltarena',st:5,x:-66,z:-190,inc:36e6,d:'Platz für 80.000 Menschen unter einem Dach, das sich öffnen lässt.',ph:[wph('Baugrube',{cement:360},80,360),wph('Bodenplatte',{concrete:520},100,380),wph('Unterrang',{concrete:420,girder:160},120,400),wph('Mittelrang',{concrete:420,girder:200},130,420),wph('Oberrang',{concrete:360,girder:260},140,440),wph('Fassade',{glass:300,steel:180},150,440),wph('Dachring',{girder:420,cable:60},180,460),wph('Rasen und Licht',{pipe:140,cable:120},160,460)]},
 turm:{n:'500-Meter-Turm',st:6,x:8,z:-196,inc:68e6,d:'Von oben sieht man alle vier Regionen.',ph:[wph('60 Meter tiefe Pfähle',{cement:520,girder:220},200,440),wph('Sockel',{concrete:620},220,460),wph('Bis 100 Meter',{concrete:420,girder:300},260,480),wph('Bis 200 Meter',{concrete:420,girder:340},280,500),wph('Bis 300 Meter',{girder:420,glass:260},300,520),wph('Bis 400 Meter',{girder:440,window:300},320,540),wph('Aussichtsdeck',{glass:360,cable:120},320,560),wph('Spitze auf 500 Meter',{steel:360,cable:140},300,600)]},
 glas:{n:'Gläserner Garten',st:6,x:76,z:-190,inc:51e6,d:'Drei Klimazonen unter riesigen Glaskuppeln.',ph:[wph('Boden vorbereiten',{cement:420,stone:400},140,420),wph('Wasserbecken',{concrete:460,pipe:180},160,440),wph('Kleine Kuppel',{girder:240,glass:220},190,460),wph('Mittlere Kuppel',{girder:280,glass:300},210,480),wph('Große Kuppel',{girder:380,glass:420},240,520),wph('Klimatechnik',{pipe:300,cable:120},220,520),wph('Wege und Brücken',{plank:360,brick:260},180,480),wph('10.000 Pflanzen',{pipe:160,window:200},220,500)]},
 raum:{n:'Raumfahrtzentrum',st:6,x:146,z:-190,inc:120e6,d:'Hier startet am Ende deine eigene Rakete ins All.',ph:[wph('Sperrgebiet einrichten',{cement:520,steel:200},380,520),wph('Montagehalle',{girder:460,concrete:520},440,560),wph('Kontrollzentrum',{window:380,cable:140},440,580),wph('Startrampe',{cement:620,girder:360},500,620),wph('Treibstofftanks',{steel:460,pipe:340},520,640),wph('Startturm',{girder:560,cable:160},540,660),wph('Rakete bauen',{steel:520,cable:260,glass:180},600,720),wph('Letzte Prüfung',{pipe:280,cable:240,insul:400},580,760)]}};
for(const k in WOND)for(const p of WOND[k].ph)p.c=Math.round(p.c*(WOND[k].st>5?.6:.3)/1e6)*1e6; // bezahlbar aus Bauaufträgen, ohne Rohstoffhandel
const freshWw=()=>({on:'',p:{},done:{}}),wwNow=()=>S.ww.on?S.ww.p[S.ww.on]:null,wwPh=()=>S.ww.on?WOND[S.ww.on].ph[wwNow().ph]:null,wwDone=()=>Object.keys(S.ww.done).length,wwPhN=()=>Object.keys(WOND).reduce((a,k)=>a+(S.ww.done[k]?8:S.ww.p[k]?.ph||0),0),wwInc=()=>Object.keys(S.ww.done).reduce((a,k)=>a+WOND[k].inc,0),wwTot=k=>WOND[k].ph.reduce((a,p)=>a+p.c,0);
const wwFull=()=>{const p=wwNow(),M=wwPh()?.m;return!!M&&Object.keys(M).every(m=>(p.got[m]||0)>=M[m])},wwF=k=>{if(S.ww.done[k])return 1;const p=S.ww.p[k];return p?(p.ph+Math.min(1,p.t/WOND[k].ph[p.ph].t))/8:0};
function stepWw(){const p=wwNow();if(!p||!p.go||S.reg!=='home')return;const D=wwPh();for(const m in D.m){const n=Math.min(6,D.m[m]-(p.got[m]||0),Math.floor(spare(m)));if(n>0){S.stock[m]-=n;p.got[m]=(p.got[m]||0)+n}}
 // Gebaut wird, soweit das Material reicht
 let f=1;for(const m in D.m)f=Math.min(f,(p.got[m]||0)/D.m[m]);if(p.t<D.t*f)p.t+=rs('welt')?1.25:1;if(p.t<D.t)return;
 const k=S.ww.on;S.rep+=60;Object.assign(p,{ph:p.ph+1,got:{},t:0,go:0});emit('snd','done');if(p.ph<8)return emit('toast',`${WOND[k].n}: Bauphase ${p.ph} von 8 geschafft. Ruf +60`);
 S.ww.done[k]=1;delete S.ww.p[k];S.ww.on='';S.rep+=500;TR.sat=Math.min(100,TR.sat+15);emit('fire',30);touch();emit('toast',k==='raum'?'Das Raumfahrtzentrum steht. Du kannst deine erste Rakete starten!':`Weltwunder eröffnet: ${WOND[k].n}. Es bringt ${eur(WOND[k].inc)} im Monat.`)}
// Geschichten: Wünsche, die aufeinander aufbauen
const shopN=()=>allMap().filter(b=>b.k==='b'&&b.des?.u==='laden').length;
BERUF.push('eigenes Café','eigene Band','Tierpflege im Zoo','Planungsbüro','Sportverein');
const JB=n=>BERUF.indexOf(n),sc=(w,t,o={})=>({...WU[w],t,...o});
const STORY={
 lena:{n:'Lena Haas',a:27,z:10,j:'Bäckerei',e:'Lena führt jetzt das beliebteste Café der Stadt.',k:[
  sc('arbeit','Ich bin gestern hergezogen und suche Arbeit. Gibt es hier freie Stellen?',{n:20}),
  sc('heim','Ich habe eine Stelle in der Bäckerei! Jetzt fehlt mir noch eine gemütliche Wohnung.'),
  {t:'Mein Traum ist ein eigenes Café. Entwirfst du mir ein Geschäftshaus?',g:'Eigene Geschäftshäuser',n:1,st:3,v:shopN,j:'eigenes Café'},
  sc('park','Das Café läuft! Meine Gäste hätten gern einen Park vor der Tür.'),
  sc('feiern','Das Café wird ein Jahr alt. Feiern wir mit der ganzen Stadt?')]},
 yusuf:{n:'Yusuf Tran',a:22,z:36,j:'Musikschule',e:'Yusufs Band spielt jetzt vor vollen Rängen.',k:[
  sc('park','Ich übe Gitarre im Treppenhaus, und alle schimpfen. Ein Park wäre die Rettung.'),
  sc('feiern','Im Park blieben Leute stehen! Ich möchte einmal auf einem richtigen Fest spielen.'),
  sc('bus','Wir sind jetzt zu viert. Zur Probe schleppen wir das Schlagzeug zu Fuß. Fährt hier bald ein Bus?',{j:'eigene Band'}),
  sc('kultur','Jeder Keller ist ausverkauft. Wir brauchen etwas Größeres.'),
  sc('feiern','Alle Karten sind weg. Jetzt fehlt nur noch der große Abend!',{st:4})]},
 greta:{n:'Greta Falk',a:71,z:115,j:'Gärtnerei',e:'Greta begrüßt jeden Morgen die ersten Besucher im Zoo.',k:[
  sc('altbau','In diesem alten Haus bin ich geboren. Bitte lass es nicht verfallen.',{if:()=>Object.values(S.map).some(b=>b.old)}),
  sc('park','Wie schön es geworden ist! Früher gab es hier überall Grün. Fangen wir wieder damit an?',{n:2}),
  {t:'Meine Enkel glauben, Milch wächst im Regal. Die Stadt braucht einen Bauernhof.',g:'Bauernhöfe',n:1,st:3,v:()=>nb('farm')},
  {t:'Auf dem Hof helfe ich jeden Tag. Weißt du, was ich noch einmal sehen möchte? Einen Elefanten.',g:'Zoos',n:1,st:4,v:()=>nb('zoo'),j:'Tierpflege im Zoo'}]},
 kemal:{n:'Kemal Berger',a:19,z:58,j:'Werkstatt',e:'Kemal plant jetzt mit dir die Häuser von morgen.',k:[
  sc('lernen','Ich will Häuser planen, aber die Abendschule ist überfüllt.'),
  {t:'Bestanden! Bevor ich plane, will ich verstehen, wie gebaut wird. Packst du mit mir an?',g:'Einsätze beim Anpacken',n:2,st:4,v:()=>S.cnt.mini},
  sc('arbeit','Jetzt suche ich eine Stelle in einem Büro. Gibt es bald mehr davon?',{n:120,st:4,j:'Planungsbüro'}),
  sc('balkon','Mein erster Auftrag! Darf ich eines deiner Häuser umbauen?',{n:2})]},
 ines:{n:'Ines Costa',a:34,z:23,j:'Klinik',e:'Ines leitet jetzt die Kinderklinik.',k:[
  sc('platz','Ich erwarte Zwillinge, und wir wohnen zu dritt in einem Zimmer.',{n:12}),
  sc('leise','Die Zwillinge sind da! Aber die LKW vor dem Fenster wecken sie jede Nacht.'),
  sc('weg','Mit dem Kinderwagen komme ich nirgends durch. Ein paar neue Straßen würden helfen.'),
  {t:'Ich möchte Kindern helfen, gesund zu werden. Dafür braucht die Stadt mehr Betten.',g:'Plätze in der Klinik',n:2500,st:5,v:()=>TR.cap.med}]},
 jonas:{n:'Jonas Weber',a:16,z:128,j:'Schule',e:'Jonas läuft jetzt für die Stadt bei den Weltspielen.',k:[
  sc('weg','Ich laufe jeden Morgen im Kreis, weil unsere Straße im Nichts endet.',{n:4}),
  sc('kultur','Mein Trainer sagt, ich habe Talent. Aber wir trainieren auf einem Parkplatz.',{j:'Sportverein'}),
  {t:'Ich darf bei der Meisterschaft starten! Nur hat unsere Stadt kein Stadion.',g:'Stadien',n:1,st:5,v:()=>nb('stadium')},
  sc('glanz','Das Finale ist am Abend. Kannst du das Stadion oder ein anderes Wahrzeichen beleuchten?')]}};
const wuOf=c=>c.w==='*'?STORY[c.s].k[c.c]:WU[c.w],stoLeft=()=>Object.keys(STORY).filter(k=>(S.sto[k]||0)<STORY[k].k.length&&!S.cit.some(c=>c.s===k)&&!Object.values(S.regs).some(r=>r?.cit?.some(c=>c.s===k))&&(STORY[k].k[S.sto[k]||0].st||2)<=S.stage);
const stoN=()=>Object.keys(STORY).filter(k=>S.sto[k]>=STORY[k].k.length).length;
const stoWish=c=>{const L=STORY[c.s].k;while(L[c.c].if&&!L[c.c].if()&&c.c<L.length-1)S.sto[c.s]=++c.c; // Was es nicht mehr gibt, überspringt die Geschichte
 const K=L[c.c];if((K.st||2)>S.stage||K.if&&!K.if()){c.w='';c.t=60;return}c.w='*';c.b=K.v();c.t=0};
function stoNew(){const k=stoLeft()[0];if(!k||S.cit.filter(c=>c.s).length>1)return;const D=STORY[k];const c={n:D.n,z:D.z,j:JB(D.j),a:D.a,w:'',b:0,g:S.sto[k]||0,t:0,s:k,c:S.sto[k]||0};for(let q=0;q<c.c;q++)if(D.k[q].j)c.j=JB(D.k[q].j);stoWish(c);S.cit.push(c);emit('toast',D.n+' ist in die Stadt gezogen.')}
function stoNext(c){const D=STORY[c.s],K=D.k[c.c];if(K.j)c.j=JB(K.j);c.c++;S.sto[c.s]=c.c;S.cnt.sto++;if(c.c<D.k.length){c.t=40;return}const g=wishR()*5;gain(g);S.rep+=wishRep()*3;TR.sat=Math.min(100,TR.sat+8);emit('fire',6);emit('toast',D.e+' Belohnung '+eur(g));delete c.s;delete c.c;c.t=200}
// Tagesaufgaben: drei kleine Ziele nach Datum
const mineL=()=>Object.values(S.mines).reduce((a,m)=>a+m.l,0);
const DAYK={sold:['Verkaufe {n} m³ oder Tonnen',()=>S.sold*Q,()=>[300,600,1500,4000,8000,12000][S.stage-1]],mini:['Pack {n} Mal unter „Baustellen“ selbst mit an',()=>S.cnt.mini,()=>2],mine:['Baue {n} Mal eine Abbaustelle aus',mineL,()=>S.stage<3?1:2],
 built:['Baue {n} Gebäude fertig',()=>S.built.length,()=>2,2],rep:['Sammle {n} Ruf',()=>S.rep,()=>[5,30,60,120,200,300][S.stage-1],2],wish:['Erfülle {n} Wunsch deiner Bewohner',()=>S.cnt.wish,()=>1,2],park:['Lege {n} Park an',()=>tileN2('park'),()=>1,2],
 inn:['Richte {n} Gebäude ein, mindestens 50 Punkte',()=>innN(50),()=>1,3],fest:['Feiere {n} Fest',()=>S.cnt.fest,()=>1,3],ext:['Baue {n} eigenes Gebäude um',()=>S.cnt.ext,()=>1,3],con:['Erfülle {n} Lieferung aus Verträgen',()=>S.cnt.con,()=>1,3],pz:['Hol {n} Stern in den Rätseln',()=>pzStars(),()=>1,2]};
const today=(o=0)=>{const d=new Date(Date.now()-o*864e5);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},dayR=()=>[10e3,30e3,150e3,1e6,5e6,15e6][S.stage-1];
function daily(){const d=today(),D=S.day;if(D.d!==d||!D.l.length){let h=[...d].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);const ks=Object.keys(DAYK).filter(k=>(DAYK[k][3]||1)<=S.stage&&(k!=='pz'||pzStars()<60)),l=[];while(l.length<3&&ks.length){h=Math.imul(h^h>>>13,1597334677)>>>0;l.push(...ks.splice(h%ks.length,1))}
  S.day={d,l:l.map(k=>({k,b:DAYK[k][1](),n:DAYK[k][2](),ok:0})),all:0,s:D.all&&D.d===today(1)?D.s:0}}
 return S.day.l.map(q=>({t:DAYK[q.k][0].replace('{n}',num(q.n)),a:Math.max(0,Math.min(q.n,DAYK[q.k][1]()-q.b)),n:q.n,ok:q.ok}))}
const dayBonus=()=>Math.round(dayR()*3*(1+.1*Math.min(10,S.day.s)));
// Neue Felder im Spielstand
const freshL=()=>({wo:freshWo(),ww:freshWw(),sto:{}});
function cleanL(f,o,N,I){const O=(a,k)=>typeof k==='string'&&Object.hasOwn(a,k),got=(M,g)=>{const r={};for(const m in M)r[m]=I(g?.[m],0,M[m]);return r},w=o.wo||{};
 f.wo.team=Math.max(1,I(w.team,1,6));f.wo.pl=Math.max(1,I(w.pl,1,6));f.wo.n=I(w.n);for(const k in WP)if(w.done?.[k])f.wo.done[k]=Math.max(1,I(w.done[k],1,3));
 const seen=new Set();f.wo.run=(Array.isArray(w.run)?w.run:[]).filter(r=>r&&O(WP,r.k)&&!seen.has(r.k)&&seen.add(r.k)).slice(0,3).map(r=>({k:r.k,o:WP[r.k].o.includes(r.o)?r.o:WP[r.k].o[0],got:got(WP[r.k].m,r.got),p:N(r.p,0,1),t:N(r.t)}));
 for(const q of(Array.isArray(w.fly)?w.fly:[]).slice(0,6)){const r=f.wo.run.find(r=>r.k===q?.k);if(r&&O(WP[r.k].m,q.m))f.wo.fly.push({k:r.k,m:q.m,n:I(q.n,0,LOADN),t:N(q.t,1,FLY)})}
 for(const k in WOND){if(o.ww?.done?.[k]){f.ww.done[k]=1;continue}const p=o.ww?.p?.[k];if(p){const ph=I(p.ph,0,7);f.ww.p[k]={ph,got:got(WOND[k].ph[ph].m,p.got),t:N(p.t,0,WOND[k].ph[ph].t),go:p.go?1:0}}}
 if(O(f.ww.p,o.ww?.on))f.ww.on=o.ww.on;for(const k in STORY)if(o.sto?.[k])f.sto[k]=I(o.sto[k],0,STORY[k].k.length)}
let ltT=0;function stepLate(dt){if((ltT+=dt)<1)return;ltT=0;stepWo();stepWw();if(S.stage>1&&S.pop>30&&R()<.012)stoNew()}
Object.assign(ACT,{
 land(k){const L=LAND[k];if(!L||S.land[k]||S.stage<L.st||!pay(L.cost))return;S.land[k]=1;landFill(S.map,S.land,k==='west');touch();emit('toast','Neues Land gekauft: '+L.n);emit('snd','done')},
 woGo(x){const[k,o]=x.split('|'),D=WP[k];if(!D||!woOpen()||!woFree(k)||!D.o.includes(o)||S.wo.run.length>2||S.wo.run.some(r=>r.k===k))return;S.wo.run.push({k,o,got:{},p:0,t:0});emit('snd','done')},
 woEnd(k){const i=S.wo.run.findIndex(r=>r.k===k),r=S.wo.run[i];if(!r||r.p<1)return;const st=woStar(r),g=woPay(r);S.wo.run.splice(i,1);S.wo.done[k]=Math.max(S.wo.done[k]||0,st);S.wo.n++;gain(g);S.rep+=80*st;emit('toast',`${WP[k].n}: ${eur(g)}, Ruf +${80*st}`);emit('snd','cash')},
 woStop(k){const i=S.wo.run.findIndex(r=>r.k===k);if(i<0)return;S.wo.run.splice(i,1);S.wo.fly=S.wo.fly.filter(f=>f.k!==k)},
 woTeam(){if(S.wo.team<6&&pay(teamC()))S.wo.team++},woPl(){if(S.wo.pl<6&&pay(planeC()))S.wo.pl++},
 wwOn(k){if(!WOND[k]||S.ww.done[k]||S.stage<WOND[k].st||S.reg!=='home')return;S.ww.p[k]??={ph:0,got:{},t:0,go:0};S.ww.on=k;touch()},
 wwGo(){const p=wwNow();if(p&&!p.go&&pay(wwPh().c)){p.go=1;emit('snd','cash')}},
 dayGet(i){const q=daily()[i];if(!q||q.ok||q.a<q.n)return;S.day.l[i].ok=1;gain(dayR());S.rep+=3;emit('snd','cash')},
 dayAll(){daily();if(S.day.all||!S.day.l.every(q=>q.ok))return;gain(dayBonus());S.day.all=1;S.day.s++;S.cnt.day++;S.rep+=10;emit('snd','done')}});
Object.assign(ACH,{land:['Gutsherr','Kaufe vier Stück Land',()=>landN()>=4],welt1:['Koffer packen','Schließe einen Weltauftrag ab',()=>S.wo.n>0],welt2:['Einmal um die Welt','Baue in allen zwölf Ländern',()=>woLand()>=12],welt3:['Fünf-Sterne-Ruf','Sammle 30 Sterne bei Weltaufträgen',()=>woStars()>=30],wund:['Wunderwerk','Eröffne ein Weltwunder',()=>wwDone()>0],all:['Griff nach den Sternen','Eröffne alle fünf Weltwunder',()=>wwDone()>=5],buch:['Geschichtenerzähler','Bring drei Geschichten zu einem guten Ende',()=>stoN()>=3],tag:['Frühaufsteher','Schaffe an 7 Tagen alle Tagesaufgaben',()=>S.cnt.day>=7],tier:['Tierfreund','Baue einen Bauernhof und einen Zoo',()=>S.built.includes('farm')&&S.built.includes('zoo')]});
