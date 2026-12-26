// 2D-Fabrik: Raster, Förderbänder, Maschinen
const hallW=l=>8+4*Math.max(1,l),hallH=l=>6+2*Math.max(1,l);let GW=12,GH=8;const setHall=()=>{GW=hallW(S.hall);GH=hallH(S.hall)};
const DX=[1,0,-1,0],DY=[0,1,0,-1];
const PARTS={
 belt:{n:'Förderband',st:2,cost:1500},in:{n:'Lagerausgabe',st:2,cost:5000},out:{n:'Lagereingang',st:2,cost:5000},split:{n:'Verteiler',st:2,cost:8000},filt:{n:'Filter',st:3,cost:12000},tun:{n:'Tunnel',st:3,cost:10000},arm:{n:'Roboterarm',st:3,cost:40000,rs:'robo'},lift:{n:'Aufzug',st:3,cost:30000,rs:'robo'},
 saw:{n:'Sägewerk',st:2,cost:50000,kw:100,use:{wood:2},out:'plank',t:1.5,c:'#d08b3e'},kiln:{n:'Ziegelofen',st:2,cost:60000,kw:150,use:{clay:2},out:'brick',t:1.8,c:'#b5452d'},
 mixer:{n:'Betonmischer',st:3,cost:200000,kw:80,use:{stone:2,sand:1},out:'concrete',t:1.8,c:'#e39b1b'},recy:{n:'Recycler',st:3,cost:500000,kw:200,use:{rubble:2},out:'concrete',t:1.6,c:'#6f7d52',rs:'recy'},furnace:{n:'Schmelzofen',st:3,cost:700000,kw:2000,use:{iron:2,coal:1},out:'steel',t:2,c:'#50555c'},
 press:{n:'Metallpresse',st:3,cost:350000,kw:800,use:{steel:1},out:'girder',t:2.4,c:'#2f6f8f'},glassf:{n:'Glasofen',st:4,cost:3000000,kw:1500,use:{sand:2,coal:1},out:'glass',t:2,c:'#2a8a8c'},
 cem:{n:'Zementwerk',st:4,cost:4000000,kw:1500,use:{stone:2,clay:1},out:'cement',t:1.6,c:'#8c8674'},fib:{n:'Fasermühle',st:4,cost:1800000,kw:300,use:{wood:1},out:'insul',t:1.8,c:'#a99a2c'},winm:{n:'Fensterbau',st:4,cost:1500000,kw:200,use:{glass:1,plank:1},out:'window',mul:4,t:3,c:'#3f7fa6'},
 cabm:{n:'Kabelwerk',st:5,cost:8000000,kw:600,use:{copper:2},out:'cable',t:1.5,c:'#b5541f'},pipem:{n:'Rohrwalzwerk',st:5,cost:6000000,kw:1200,use:{steel:1},out:'pipe',t:1.8,c:'#56636d'},block:{n:'Säule',st:9,cost:0,hid:1}};
const newCell=(t,d)=>({t,d,m:t==='in'||t==='filt'?'wood':'',it:null,buf:{},w:0,o:0,v:0});
const partOk=t=>S.stage>=PARTS[t].st&&(!PARTS[t].rs||rs(PARTS[t].rs));
function give(x,y,m,f){ // f = Bewegungsrichtung des Teils
 const c=S.cells[x+','+y];if(!c)return false;
 if(c.t==='belt'){if(c.it||f===(c.d+2)%4)return false;c.it={m,p:0,f};return true}
 if(c.t==='split'){if(c.it)return false;c.it={m,p:0,f};return true}
 if(c.t==='filt'){if(c.it||f===(c.d+2)%4)return false;c.it={m,p:0,f};return true}
 if(c.t==='lift'){if(c.it)return false;c.it={m,p:0,f};return true}
 if(c.t==='tun'||c.t==='arm'){if(c.it||f!==c.d)return false;c.it={m,p:0,f};return true}
 if(c.t==='out'){if(c.m&&c.m!==m||S.stock[m]>=cap())return false;S.stock[m]++;return true}
 const u=PARTS[c.t].use;if(!u||!u[m]||(c.buf[m]||0)>=u[m]*2)return false;
 c.buf[m]=(c.buf[m]||0)+1;return true}
// Wie viel Rohstoff die Lagerausgaben noch holen dürfen: nur so viel, wie die Aufträge brauchen
function allow(){const A={},n={},C=Object.values(S.cells);let fix=0;for(const c of C)if(PARTS[c.t].use)n[c.t]=(n[c.t]||0)+1;
 for(const t in n){const P=PARTS[t],o=ordOf(t),on=ordOn(t);for(const m in P.use){A[m]??=0;if(!on)continue;if(o<0)A[m]=Infinity;else{A[m]+=Math.ceil(o/(P.mul||1))*P.use[m]+(n[t]-1)*(P.use[m]-1);fix=1}}}
 if(fix)for(const c of C){if(c.it&&A[c.it.m]!=null)A[c.it.m]--;for(const m in c.buf)if(A[m]!=null)A[m]-=c.buf[m]}
 return A}
function stepFactory(dt){
 const A=PZ.on?{}:allow();
 const v=dt*4*(1+.5*(S.belt-1));
 for(const k in S.cells){const c=S.cells[k],i=k.indexOf(','),x=+k.slice(0,i),y=+k.slice(i+1),P=PARTS[c.t],push=(m,d)=>give(x+DX[d],y+DY[d],m,d);
  if(c.t==='belt'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v))>=1&&push(c.it.m,c.d))c.it=null}
  else if(c.t==='filt'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v))>=1&&(c.it.m===c.m?push(c.it.m,c.d):push(c.it.m,(c.d+1)%4)||push(c.it.m,(c.d+3)%4)))c.it=null}
  else if(c.t==='tun'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v))>=1){if(c.it.x){if(push(c.it.m,c.d))c.it=null}else for(let n=1;n<=5;n++){const o=S.cells[(x+DX[c.d]*n)+','+(y+DY[c.d]*n)];if(o&&o.t==='tun'&&o.d===c.d){if(!o.it){o.it={m:c.it.m,p:0,f:c.d,x:1};c.it=null}break}}}}
  else if(c.t==='arm'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v*.7))>=1&&give(x+2*DX[c.d],y+2*DY[c.d],c.it.m,c.d))c.it=null}
  else if(c.t==='lift'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v*.5))>=1){if(c.it.x){if(push(c.it.m,c.d))c.it=null}else{const o=S.cells[x+','+(y>=100?y-100:y+100)];if(o&&o.t==='lift'&&!o.it){o.it={m:c.it.m,p:0,f:c.d,x:1};c.it=null}}}}
  else if(c.t==='split'){if(c.it&&(c.it.p=Math.min(1,c.it.p+v))>=1)for(let n=1;n<=4;n++){const d=(c.o+n)%4;if(d!==(c.it.f+2)%4&&push(c.it.m,d)){c.o=d;c.it=null;break}}}
  else if(c.t==='in'){c.w=Math.max(0,c.w-dt);if(c.w<=0&&c.m&&S.stock[c.m]>(RES[c.m]||0)&&(A[c.m]??1)>0&&push(c.m,c.d)){S.stock[c.m]--;if(A[c.m]!=null)A[c.m]--;c.w=.3/(1+.5*(S.belt-1))}}
  else if(P.use){
   if(c.w>0){c.w-=dt*PW.f*(rs('prec')?1.2:1)*(rs('zwil')?1.2:1)*(setOk('masch')?1.05:1)*(S.chef?chefF(c.t):1)*(c.v>.6?Math.max(.1,1-(c.v-.6)*2.2):1);if(c.w<=0){c.w=0;c.o+=P.mul||1;if(S.chef)MADE[P.out]+=P.mul||1;qMix(S,P.out,P.mul||1,S.qm[P.out]||0);c.v=Math.min(1,c.v+(rs('voll')?0:rs('care')?.0006:.0012)*(S.chef?wearK(c.t):1))}}
   if(c.w<=0&&c.o<3&&ordOn(c.t)&&!(S.eco&&ordOf(c.t)===-1&&S.stock[P.out]>=cap()/2)&&Object.keys(P.use).every(m=>(c.buf[m]||0)>=P.use[m])){for(const m in P.use)c.buf[m]-=P.use[m];if(S.ord[c.t]>0)S.ord[c.t]=Math.max(0,S.ord[c.t]-(P.mul||1));c.w=P.t*QT[S.qm[P.out]||0]}
   if(c.o>0&&push(P.out,c.d))c.o--}}}
const F={tool:'belt',dir:0,sel:null,hover:null,z:1,px:0,py:0};
F.fl=0;F.mark=null;F.plan=null;const ck=(x,y)=>x+','+(y+100*F.fl),floors=()=>rs('floor')?2:1;
const at=(x,y)=>S.cells[ck(x,y)],inside=(x,y)=>x>=0&&y>=0&&x<GW&&y<GH;
function place(x,y,t=F.tool,d=F.dir){
 if(!S.hall||!inside(x,y)||at(x,y)||!partOk(t)||!pzPart(t))return false;
 if(!pay(PARTS[t].cost)){emit('toast','Dafür fehlt Geld: '+eur(PARTS[t].cost));return false}
 S.cells[ck(x,y)]=newCell(t,d);return true}
function removeCell(k){const c=S.cells[k];if(!c||c.fix)return;S.money+=PARTS[c.t].cost;delete S.cells[k];if(F.sel===k)F.sel=null;
 const back=m=>{S.stock[m]++};if(c.it)back(c.it.m);for(const m in c.buf)for(let i=0;i<c.buf[m];i++)back(m);if(PARTS[c.t].out)for(let i=0;i<c.o;i++)back(PARTS[c.t].out)}
const lineCost=t=>PARTS[t].cost+2*PARTS.in.cost+2*PARTS.belt.cost+PARTS.in.cost*(Object.keys(PARTS[t].use).length-1);
function lineSpot(t){const two=Object.keys(PARTS[t].use).length>1;
 for(let x=0;x+5<=GW;x+=6)for(let y=0;y<GH;y++){let ok=!two||(y>0&&!at(x+2,y-1));for(let i=0;i<5;i++)if(at(x+i,y))ok=false;if(ok)return{x,y}}
 return null}
function buildLine(t){const s=lineSpot(t);if(!partOk(t)||!S.hall)return;if(!s)return emit('toast','Die Halle ist voll. Vergrößere sie oder bau eine Linie ab, die du nicht mehr brauchst.');
 if(S.money<lineCost(t))return emit('toast','Dafür fehlt Geld: '+eur(lineCost(t)));
 const m=Object.keys(PARTS[t].use);['in','belt',t,'belt','out'].forEach((p,i)=>place(s.x+i,s.y,p,0));at(s.x,s.y).m=m[0];
 if(m[1]){place(s.x+2,s.y-1,'in',1);at(s.x+2,s.y-1).m=m[1]}}
// fertige Linie wieder abbauen, die zuletzt aufgestellte zuerst; das Geld gibt es voll zurück
ACT.unline=t=>{const fl=F.fl;F.fl=0;unline(t);F.fl=fl}; // Schlüssel enthalten das Stockwerk schon
function unline(t){if(!Object.hasOwn(PARTS,t)||!PARTS[t].use)return;const is=(x,y,p)=>at(x,y)?.t===p,L=Object.keys(S.cells).filter(k=>S.cells[k].t===t).map(k=>k.split(',').map(Number)).reverse(),p=L.find(([x,y])=>['in','belt',t,'belt','out'].every((q,i)=>is(x-2+i,y,q)));
 if(!p)return emit('toast','Diese Linie hast du selbst gebaut. Entferne sie unter „Halle“.');const[x,y]=p;for(let i=-2;i<3;i++)removeCell(ck(x+i,y));if(Object.keys(PARTS[t].use).length>1&&is(x,y-1,'in'))removeCell(ck(x,y-1));if(L.length<2)S.ord[t]=0;reserve();emit('toast','Linie abgebaut')}
// Aufträge: x = Maschine|Teile, Teile −1 dauerhaft, −2 nach Bedarf, 0 anhalten; Mengen kommen zum laufenden Auftrag dazu
const ordMax=t=>{const P=PARTS[t];return Math.max(0,Math.min(...Object.keys(P.use).map(m=>Math.floor(Math.max(0,S.stock[m]-(RES[m]||0))/P.use[m]))))}; // so oft reicht das Material im Lager
ACT.ord=x=>{const[t,v]=x.split('|'),P=PARTS[t],n=Math.floor(+v);if(!P?.use||!Number.isFinite(n)||n<-2)return;S.ord[t]=n>0?Math.min(1e5,Math.max(0,S.ord[t]||0)+n*(P.mul||1)):n;reserve()};
const LS=t=>{const o=ordOf(t),P=PARTS[t],m=Object.keys(P.use).find(m=>S.stock[m]-(RES[m]||0)<P.use[m]);return!o?'Steht still, wähle eine Menge':S.stock[P.out]>=cap()?'Lager ist voll':o===-1&&S.eco&&S.stock[P.out]>=cap()/2?'Pausiert, Lager halb voll':o===-2&&!ordOn(t)?'Bereit, gerade braucht niemand etwas':m?MAT[m].n+' fehlt im Lager':'Läuft'};
// Zeichnen
const fcv=document.getElementById('fab'),fx=fcv.getContext('2d');let FG={s:40,ox:0,oy:0};
function drawFactory(now){
 const w=fcv.clientWidth,h=fcv.clientHeight,r=Math.min(2,devicePixelRatio||1);if(!w||!h)return;
 if(fcv.width!==Math.round(w*r)||fcv.height!==Math.round(h*r)){fcv.width=Math.round(w*r);fcv.height=Math.round(h*r)}
 const s=Math.min((w-24)/GW,(h-24)/GH)*F.z,mx=Math.max(0,(s*GW+24-w)/2),my=Math.max(0,(s*GH+24-h)/2);F.px=Math.max(-mx,Math.min(mx,F.px));F.py=Math.max(-my,Math.min(my,F.py));const ox=(w-s*GW)/2+F.px,oy=(h-s*GH)/2+F.py,g=fx;FG={s,ox,oy};
 g.setTransform(r,0,0,r,0,0);g.fillStyle='#aeb1aa';g.fillRect(0,0,w,h);
 g.fillStyle='#868a84';g.fillRect(ox-8,oy-8,s*GW+16,s*GH+16);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){g.fillStyle=(x+y)%2?'#d3d5ce':'#dadcd5';g.fillRect(ox+x*s,oy+y*s,s-1,s-1)}
 const t=S.speed?now/1000:0,at0=(k,f)=>{const i=k.indexOf(',');g.save();g.translate(ox+(+k.slice(0,i)+.5)*s,oy+(+k.slice(i+1)%100+.5)*s);g.scale(s,s);f();g.restore()};
 const ks=Object.keys(S.cells).filter(k=>(+k.slice(k.indexOf(',')+1)>=100)===!!F.fl);
 for(const k of ks){const c=S.cells[k];if(FLAT(c.t))at0(k,()=>{g.fillStyle='#4a4e54';g.fillRect(-.5,-.5,1,1);
   if(c.t==='split'){g.fillStyle='#ffc91f';g.beginPath();g.moveTo(0,-.36);g.lineTo(.36,0);g.lineTo(0,.36);g.lineTo(-.36,0);g.fill();return}
   if(c.t==='filt'){g.fillStyle='#f4f4ef';g.beginPath();g.arc(0,0,.36,0,7);g.fill();if(c.m){g.save();g.scale(.95,.95);item(g,c.m);g.restore()}g.rotate(c.d*Math.PI/2);arrow(g,.36);return}
   if(c.t==='lift'){g.fillStyle='#8b9099';g.fillRect(-.42,-.42,.84,.84);g.fillStyle='#17191c';g.fillRect(-.3,-.3,.6,.6);g.fillStyle='#ffc91f';for(const q of[-1,1]){g.beginPath();g.moveTo(-.14,q*.05);g.lineTo(.14,q*.05);g.lineTo(0,q*.24);g.fill()}g.rotate(c.d*Math.PI/2);arrow(g,.38);return}
   if(c.t==='arm'){g.rotate(c.d*Math.PI/2);g.fillStyle='#8b9099';g.beginPath();g.arc(0,0,.34,0,7);g.fill();const a=c.it?Math.PI*(1-c.it.p):Math.PI;g.save();g.rotate(a);g.fillStyle='#ffc91f';g.fillRect(-.08,-.08,.62,.16);g.fillStyle='#17191c';g.fillRect(.46,-.14,.1,.28);g.restore();g.fillStyle='#17191c';g.beginPath();g.arc(0,0,.12,0,7);g.fill();return}
   if(c.t==='tun'){g.rotate(c.d*Math.PI/2);g.fillStyle='#8b9099';g.fillRect(-.42,-.42,.84,.84);g.fillStyle='#17191c';g.fillRect(-.3,-.26,.6,.52);arrow(g,.02);return}
   g.rotate(c.d*Math.PI/2);g.fillStyle='#33363b';g.fillRect(-.5,-.5,1,.1);g.fillRect(-.5,.4,1,.1);g.beginPath();g.rect(-.5,-.4,1,.8);g.clip();g.strokeStyle='#8b9099';g.lineWidth=.06;
   for(let i=-1;i<2;i++){const a=i*.5+(t*2%1)*.5;g.beginPath();g.moveTo(a-.1,-.18);g.lineTo(a+.08,0);g.lineTo(a-.1,.18);g.stroke()}})}
 for(const k of ks){const c=S.cells[k];if(c.it&&c.t!=='tun'&&c.t!=='arm'&&c.t!=='lift')at0(k,()=>{const p=c.it.p,sp=c.t!=='belt',d=p<.5||sp?c.it.f:c.d,a=(sp?Math.min(p,.5):p)-.5;g.translate(DX[d]*a,DY[d]*a);item(g,c.it.m)})}
 for(const k of ks){const c=S.cells[k];if(!FLAT(c.t))at0(k,()=>machine(g,c,t))}
 if(F.sel&&S.cells[F.sel])at0(F.sel,()=>{g.strokeStyle='#1463c4';g.lineWidth=.07;g.strokeRect(-.48,-.48,.96,.96)});
 if(F.mark){const a=F.mark;g.strokeStyle='#1463c4';g.lineWidth=3;g.setLineDash([8,6]);g.strokeRect(ox+a.x*s,oy+a.y*s,a.w*s,a.h*s);g.setLineDash([])}
 if(F.hover&&PARTS[F.tool]&&!S.cells[F.hover])at0(F.hover,()=>{g.globalAlpha=.55;const c=newCell(F.tool,F.dir);if(FLAT(F.tool)){g.fillStyle='#4a4e54';g.fillRect(-.5,-.5,1,1);g.rotate(F.dir*Math.PI/2);arrow(g,0)}else machine(g,c,0)})}
const FLAT=t=>t==='arm'||t==='lift'||t==='belt'||t==='split'||t==='filt'||t==='tun';
function arrow(g,x){g.fillStyle='#ffc91f';g.beginPath();g.moveTo(x-.12,-.18);g.lineTo(x+.14,0);g.lineTo(x-.12,.18);g.fill()}
function item(g,m){g.fillStyle='#0004';g.fillRect(-.17,-.13,.38,.34);g.fillStyle=MAT[m].c;
 if(MAT[m].raw){g.beginPath();g.arc(0,0,.2,0,7);g.fill();g.fillStyle='#fff4';g.beginPath();g.arc(-.05,-.06,.09,0,7);g.fill()}
 else{g.fillRect(-.21,-.16,.42,.32);g.fillStyle='#fff5';g.fillRect(-.21,-.16,.42,.08)}}
function machine(g,c,t){
 const P=PARTS[c.t],run=c.w>0&&P.use,B=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},O=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
 if(c.t==='block'){B(-.5,-.5,1,1,'#6d7175');B(-.4,-.4,.8,.8,'#8b9099');for(const q of[-.25,0,.25])B(-.4,q-.03,.8,.06,'#6d7175');return}
 B(-.42,-.38,.9,.88,'#0003');B(-.46,-.46,.92,.92,P.use?P.c:'#2b2e33');B(-.46,-.46,.92,.1,'#fff4');B(-.46,.36,.92,.1,'#0003');
 if(c.t==='in'||c.t==='out'){B(-.34,-.34,.68,.68,c.t==='in'?'#f4f4ef':'#ffc91f');
  if(c.t==='in'&&c.m){g.save();g.scale(1.25,1.25);item(g,c.m);g.restore()}
  if(c.t==='out'&&c.m){g.save();g.scale(1.25,1.25);item(g,c.m);g.restore()}else if(c.t==='out'){g.fillStyle='#1f2226';g.beginPath();g.moveTo(-.24,-.02);g.lineTo(0,-.24);g.lineTo(.24,-.02);g.fill();B(-.18,-.02,.36,.24,'#1f2226');B(-.09,.06,.18,.16,'#ffc91f')}}
 else if(c.t==='saw'){B(-.34,-.05,.68,.3,'#f0d2a2');g.save();g.rotate(run?t*9:0);g.fillStyle='#e9edf0';g.beginPath();for(let i=0;i<24;i++){const a=i*Math.PI/12,r=i%2?.27:.21;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore();O(0,0,.06,'#555')}
 else if(c.t==='kiln'||c.t==='furnace'||c.t==='glassf'){B(.12,-.44,.2,.2,'#0005');g.fillStyle='#231a18';g.beginPath();g.arc(0,.02,.27,Math.PI,0);g.lineTo(.27,.3);g.lineTo(-.27,.3);g.fill();
  const f=run?.8+Math.sin(t*12)*.2:.25;g.globalAlpha*=f;O(0,.14,.17,c.t==='glassf'?'#7be3ea':'#ff7a1f');O(0,.17,.09,'#ffe27a');g.globalAlpha=1}
 else if(c.t==='press'){B(-.34,.18,.68,.14,'#dfe6ea');const y=run?Math.abs(Math.sin(t*3))*.22:0;B(-.07,-.36,.14,.2+y,'#c9d2d8');B(-.27,-.2+y,.54,.14,'#ffc91f')}
 else if(c.t==='mixer'){g.save();g.rotate(run?t*3:.3);O(0,0,.29,'#f4f4ef');B(-.05,-.27,.1,.54,'#8d918d');B(-.27,-.05,.54,.1,'#8d918d');g.restore()}
 else if(c.t==='recy'){for(const q of[0,1,2]){g.save();g.rotate(q*2.094+(run?t:0));B(-.18,-.3,.3,.1,'#e8f0d8');g.fillStyle='#e8f0d8';g.beginPath();g.moveTo(.1,-.37);g.lineTo(.28,-.25);g.lineTo(.1,-.13);g.fill();g.restore()}}
 else if(c.t==='cem'){g.save();g.rotate(-.35);B(-.36,-.13,.72,.28,'#e8e4d6');for(let i=0;i<4;i++)B(-.34+((i*.18+(run?t*.3:0))%.7),-.13,.05,.28,'#6d6858');g.restore();O(.3,.2,.1,run?'#ff9a3d':'#4a4437')}
 else if(c.t==='fib'){for(const q of[-.16,.16]){g.save();g.translate(q,.04);g.rotate((run?t*5:0)*Math.sign(q));O(0,0,.18,'#f3e9a4');for(let i=0;i<6;i++){g.rotate(Math.PI/3);B(-.03,.1,.06,.12,'#6b6016')}g.restore()}}
 else if(c.t==='winm'){B(-.28,-.28,.56,.58,'#f4f4ef');for(const x of[-.22,.03])for(const y of[-.22,.04])B(x,y,.19,.2,'#9fdcec');if(run)B(-.28+(t*.5%1)*.5,-.28,.05,.58,'#ffc91f')}
 else if(c.t==='cabm'){O(0,.02,.3,'#f0d9c4');for(const r of[.24,.18,.12]){g.strokeStyle='#d2662a';g.lineWidth=.045;g.beginPath();g.arc(0,.02,r,(run?t*4:0)+r*9,(run?t*4:0)+r*9+5);g.stroke()}O(0,.02,.05,'#33363b')}
 else if(c.t==='pipem'){for(const y of[-.2,0,.2]){B(-.32,y-.07,.64,.15,'#c3ccd2');B(-.32,y-.07,.64,.04,'#eef2f4');O(.27,y,.05,'#33363b')}if(run)B(-.05,-.3,.1,.62,'#ffc91f')}
 if(P.use)for(let i=0;i<(S.qm[P.out]||0);i++)B(.24-i*.16,-.44,.11,.11,'#ffc91f');
 if(P.use){O(-.34,-.34,.07,run?'#4fd16a':'#e0442e');if(c.v>.6)O(.34,-.34,.09,c.v>.9?'#e0442e':'#ffb52e')}
 if(c.t!=='out'){g.save();g.rotate(c.d*Math.PI/2);arrow(g,.4);g.restore()}}
// Bedienung
let drag=null;const cellAt=e=>{const b=fcv.getBoundingClientRect();return{x:Math.floor((e.clientX-b.left-FG.ox)/FG.s),y:Math.floor((e.clientY-b.top-FG.oy)/FG.s)}};
const FP=new Map();let pin=0,panning=false;
fcv.addEventListener('pointerdown',e=>{FP.set(e.pointerId,{x:e.clientX,y:e.clientY});pin=0;if(FP.size>1){drag=null;return}panning=F.tool==='sel';const p=cellAt(e);if(!inside(p.x,p.y)||S.stage<2)return;try{fcv.setPointerCapture(e.pointerId)}catch{}drag=p;const k=ck(p.x,p.y);if(F.tool==='mark'){F.mark={x:p.x,y:p.y,w:1,h:1,o:p};emit('ui');return}if(F.tool==='plan'){putPlan(p.x,p.y);emit('ui');return}
 if(F.tool==='del')removeCell(k);else if(F.tool==='sel')F.sel=at(p.x,p.y)?k:null;
 else if(at(p.x,p.y))F.sel=k;else if(place(p.x,p.y)&&F.tool!=='belt')F.sel=k;emit('ui')});
fcv.addEventListener('pointermove',e=>{const q=FP.get(e.pointerId);if(q){const dx=e.clientX-q.x,dy=e.clientY-q.y;q.x=e.clientX;q.y=e.clientY;
  if(FP.size===2){const[a,b]=[...FP.values()],d=Math.hypot(a.x-b.x,a.y-b.y);if(pin)F.z=Math.max(1,Math.min(3,F.z*d/pin));pin=d;F.px+=dx/2;F.py+=dy/2;return}
  if(panning){F.px+=dx;F.py+=dy;return}}
 const p=cellAt(e);F.hover=e.pointerType==='mouse'&&inside(p.x,p.y)?ck(p.x,p.y):null;if(drag&&F.tool==='mark'&&F.mark&&inside(p.x,p.y)){const o=F.mark.o;Object.assign(F.mark,{x:Math.min(o.x,p.x),y:Math.min(o.y,p.y),w:Math.abs(o.x-p.x)+1,h:Math.abs(o.y-p.y)+1});return}
 while(drag&&(p.x!==drag.x||p.y!==drag.y)){const ax=Math.abs(p.x-drag.x)>=Math.abs(p.y-drag.y),d=ax?(p.x>drag.x?0:2):(p.y>drag.y?1:3),n={x:drag.x+DX[d],y:drag.y+DY[d]};
  if(!inside(n.x,n.y))break;
  if(F.tool==='del')removeCell(ck(n.x,n.y));
  else if(F.tool==='belt'){const c0=at(drag.x,drag.y),c=c0?.fix?null:c0,old=at(n.x,n.y);if(c&&c.t!=='out'&&!(c.t==='belt'&&old&&old.t==='belt'&&old.d===(d+2)%4))c.d=d;F.dir=d;if(!old&&!place(n.x,n.y,'belt',d)){drag=null;break}}
  drag=n}});
for(const n of['pointerup','pointercancel'])fcv.addEventListener(n,e=>{FP.delete(e.pointerId);pin=0;drag=null;panning=false;emit('ui')});
fcv.addEventListener('wheel',e=>{e.preventDefault();F.z=Math.max(1,Math.min(3,F.z*Math.exp(-Math.max(-60,Math.min(60,e.deltaY))*.003)))},{passive:false});
fcv.addEventListener('pointerleave',()=>{F.hover=null});
function rotate(){const c=S.cells[F.sel];if(c&&c.t!=='out'&&!c.fix)c.d=(c.d+1)%4;else F.dir=(F.dir+1)%4;emit('ui')}

// Eigene Baupläne
function savePlan(){const a=F.mark;if(!a||S.plans.length>=8)return emit('toast',a?'Höchstens acht Baupläne.':'Markiere zuerst einen Bereich in der Halle.');const c=[];for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++){const q=at(a.x+x,a.y+y);if(q)c.push([x,y,q.t,q.d,q.m])}
 if(!c.length)return emit('toast','In diesem Bereich steht nichts.');S.plans.push({n:'Bauplan '+(S.plans.length+1),w:a.w,h:a.h,c});F.mark=null;F.tool='sel';emit('toast','Bauplan gespeichert.')}
const planCost=p=>p.c.reduce((a,q)=>a+PARTS[q[2]].cost,0);
function putPlan(x,y){const p=S.plans[F.plan];if(!p)return;if(p.c.some(q=>!inside(x+q[0],y+q[1])||at(x+q[0],y+q[1])||!partOk(q[2])))return emit('toast','Hier ist nicht genug Platz für den Bauplan.');if(S.money<planCost(p))return emit('toast','Dafür fehlt Geld: '+eur(planCost(p)));
 for(const q of p.c){place(x+q[0],y+q[1],q[2],q[3]);at(x+q[0],y+q[1]).m=q[4]}}
const service=()=>Object.values(S.cells).reduce((a,c)=>a+(PARTS[c.t].use?PARTS[c.t].cost*.04*c.v:0),0);
