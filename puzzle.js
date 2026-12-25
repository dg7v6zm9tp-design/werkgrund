// Bauplan-Rätsel: kleine Fabrikaufgaben mit eigener Halle. n Name, need Ziel, t und c Vorgaben für Zeit und Kosten, p erlaubte Teile, f feste Teile
const PZL=/*PZL*/[
 {n:'Erste Bretter',w:6,h:3,need:{plank:8},t:14,c:93000,p:'belt saw',f:'. . . . . ./in:wood> . . . out ./. . . . . .'},
 {n:'Um die Ecke',w:7,h:5,need:{brick:8},t:18,c:120500,p:'belt kiln',f:'in:clay> . . . # . ./. # . . # . ./. # . . . . ./. . . # . . ./. . . . . out .'},
 {n:'Doppelt gebrannt',w:7,h:5,need:{brick:20},t:22,c:237000,p:'belt kiln split',f:'. . . . . . ./. . . . . . ./in:clay> . . . . out ./. . . . . . ./. . . . . . .'},
 {n:'Gut gemischt',w:6,h:4,need:{concrete:10},t:20,c:354500,p:'belt mixer',f:'. . in:sandv . . ./. . . . . ./in:stone> . . . out ./. . . . . .'},
 {n:'Unter der Straße',w:7,h:5,need:{plank:8,brick:8},t:17,c:111500,p:'belt saw tun',f:'. . . in:clayv . . ./. . . v . . ./in:wood> . . v . . out/. . . kilnv . . ./. . . out . . .'},
 {n:'Stahl nach Maß',w:7,h:5,need:{girder:6},t:20,c:1812000,p:'belt furnace press',f:'in:iron> . # in:coalv . . ./. . # . . . ./. . . . . . ./. . . . . . ./. . . . . . out'},
 {n:'Schlangenlinie',w:4,h:4,need:{plank:10},t:18,c:100500,p:'belt saw',f:'in:wood> . # out/# . # ./# . # ./# . . .'},
 {n:'Bunte Mischung',w:7,h:5,need:{plank:10,brick:10},t:21,c:218000,p:'belt filt saw kiln',f:'. . . . . . ./. . . . . . ./in:wood> > . . . out ./. in:clay^ . . . . ./. . . . . out .'},
 {n:'Über die Mauer',w:7,h:3,need:{plank:10,brick:10},t:21,c:286000,p:'belt saw arm kiln split filt tun',f:'in:wood> . . # . . ./. . . # . . out/in:clay> . . # . . .'},
 {n:'Glasklar',w:6,h:5,need:{glass:12},t:15,c:6015500,p:'belt glassf split filt tun',f:'. . in:coalv . . ./. . . . . ./in:sand> . # . out ./. . . . . ./. . in:coal^ . . .'},
 {n:'Freie Sicht',w:7,h:4,need:{window:16},t:19,c:4599000,p:'belt glassf winm saw split filt tun',f:'in:sand> . . . . . ./. in:coal^ . . . . ./. . . . . out ./in:wood> . . . . . .'},
 {n:'Ein Ausgang für alle',w:7,h:3,need:{plank:10,brick:10},t:22,c:222500,p:'belt filt saw kiln split tun',f:'in:wood> > . . . . ./. in:clay^ . . . . ./. . . . . . out'},
 {n:'Steinreich',w:6,h:5,need:{cement:12,concrete:12},t:25,c:4364000,p:'belt cem split mixer filt tun',f:'. . in:clayv . . ./. . . . out:cement ./in:stone> . # . . ./. . . . out:concrete ./. . in:sand^ . . .'},
 {n:'Aus Alt mach Neu',w:6,h:4,need:{concrete:30},t:29,c:859000,p:'belt recy mixer split filt tun',f:'in:rubble> . . . . ./. . . . . out/in:stone> . . . . ./. in:sand^ . . . .'},
 {n:'Halbe-halbe',w:6,h:3,need:{plank:12,insul:12},t:25,c:1908500,p:'belt split saw fib filt tun',f:'in:wood> . . . . ./. . . # # out/. . . . . .'},
 {n:'Zwei Wege für Stahl',w:6,h:3,need:{girder:8,pipe:8},t:38,c:7814000,p:'belt press furnace split pipem filt tun',f:'. in:coalv . . . out:girder/in:iron> . . # . ./. . . . . out:pipe'},
 {n:'Dreifach verkabelt',w:7,h:3,need:{cable:24},t:21,c:24018500,p:'belt cabm split filt tun',f:'. . . . . . ./in:copper> . . . . . out/. . . . . . .'},
 {n:'Kreuzung',w:6,h:5,need:{plank:10,brick:10},t:22,c:236500,p:'belt saw tun kiln split filt',f:'in:wood> . . . . out:brick/. . . . . ./. . . . . ./. . . . . ./in:clay> . . . . out:plank'},
 {n:'Drei auf einem Band',w:7,h:5,need:{plank:8,brick:8,cable:8},t:17,c:8228500,p:'belt filt saw cabm kiln split tun',f:'. in:clayv . . . . ./in:wood> > . . . out ./. in:copper> . . . . out/. . . . . . ./. . out . . . .'},
 {n:'Das Meisterstück',w:7,h:6,need:{girder:8,window:24},t:25,c:6408500,p:'belt furnace press split glassf winm saw filt tun',f:'in:iron> . . . out:girder . ./. . . . . . ./in:coal> . # . . . ./. . . . . . ./in:sand> . . . . out:window ./. . . . . . in:wood<'}]/*END*/;
// Kürzel: Teil, bei Bedarf :Material, dann Richtung > v < ^. Ein Pfeil allein ist ein Förderband.
function pzTok(t){const m=/^([a-z#]*)(?::([a-z]+))?([>v<^]?)$/.exec(t)||[],d='>v<^'.indexOf(m[3]||'>');let k=m[1]||'belt';if(t==='v'){return newCell('belt',1)}if(k==='#')k='block';if(!PARTS[k]&&k.endsWith('v')&&PARTS[k.slice(0,-1)])return newCell(k.slice(0,-1),1);let mat=m[2]||'',dir=d;if(mat&&!MAT[mat]&&mat.endsWith('v')){mat=mat.slice(0,-1);dir=1}const c=newCell(k,dir);c.m=mat;return c}
const PZ={on:0,i:0,run:0,t:0,ok:0,home:null,mem:{}},pzN=()=>Object.keys((PZ.home||S).pz).length,pzStars=()=>Object.values((PZ.home||S).pz).reduce((a,b)=>a+b,0),pzPart=t=>!PZ.on||PZL[PZ.i].p.split(' ').includes(t),pzOpen=i=>i<3||pzN()>=i-2;
const pzCost=()=>Object.values(S.cells).reduce((a,c)=>a+(c.fix?0:PARTS[c.t].cost),0),pzMoney=i=>PZL[i].c*2+50e3,pzPay=()=>Math.round(E0()*.5);
function pzFill(){const D=PZL[PZ.i];for(const m in MAT)S.stock[m]=MAT[m].raw||m==='rubble'?2000:0;PZ.t=0;PZ.ok=0;for(const k in S.cells){const c=S.cells[k];Object.assign(c,{it:null,buf:{},w:0,o:0,v:0})}}
function pzStart(i){const D=PZL[i];if(!D||!pzOpen(i))return;if(!PZ.on)PZ.home=S;Object.assign(PZ,{on:1,i,run:0});const h=PZ.home;S=Object.assign(fresh(),{stage:5,tut:0,hall:1,capL:50,eco:0,name:h.name,color:h.color,logo:h.logo,speed:2,money:pzMoney(i)});S.res.done={robo:1};GW=D.w;GH=D.h;RES={};PW.f=1;
 D.f.split('/').forEach((r,y)=>r.split(' ').forEach((t,x)=>{if(t!=='.'){S.cells[x+','+y]=pzTok(t);S.cells[x+','+y].fix=1}}));const m=PZ.mem[i];if(m)for(const k in m){const c=S.cells[k]=newCell(m[k].t,m[k].d);c.m=m[k].m;S.money-=PARTS[c.t].cost}pzFill();Object.assign(F,{sel:null,fl:0,mark:null,plan:null,tool:'belt',dir:0,z:1,px:0,py:0})}
function pzKeep(){const o={};for(const k in S.cells){const c=S.cells[k];if(!c.fix)o[k]={t:c.t,d:c.d,m:c.m}}PZ.mem[PZ.i]=o}
function pzExit(){if(!PZ.on)return;pzKeep();S=PZ.home;PZ.on=0;PZ.home=null;setHall();reserve();Object.assign(F,{sel:null,tool:'belt',z:1})}
function pzRun(){pzFill();PZ.run=1}
function pzStep(dt){if(!PZ.run)return;PW.f=1;stepFactory(dt);PZ.t+=dt;const D=PZL[PZ.i];if(PZ.t>240){PZ.run=0;emit('toast','Die Zeit ist um. Bau um und versuch es noch einmal.');return}
 if(Object.keys(D.need).every(m=>S.stock[m]>=D.need[m])){PZ.run=0;const st=1+(pzCost()<=D.c?1:0)+(PZ.t<=D.t?1:0),h=PZ.home,add=Math.max(0,st-(h.pz[PZ.i]||0));PZ.ok=st;if(add){const p=S;S=h;S.pz[PZ.i]=st;const g=pzPay()*add;S.money+=g;S.rep+=3*add;S=p;emit('toast',`Gelöst mit ${st} von 3 Sternen. Belohnung ${eur(g)}`)}else emit('toast',`Gelöst mit ${st} von 3 Sternen.`);emit('snd','done')}}
