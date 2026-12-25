// Anpacken: kurze Geschicklichkeitsspiele auf einer 2D-Fläche
const MINI={kran:{n:'Kran',d:'Lass die Last los, wenn sie über dem Ziel schwebt.',b:'Loslassen'},bagger:{n:'Bagger',d:'Stoppe den Zeiger im grünen Bereich, fünfmal.',b:'Graben'},lkw:{n:'LKW',d:'Weiche den Hindernissen aus. Tippe links oder rechts.',b:''}};
let MG=null;
function miniStart(k){MG={k,t:0,n:0,q:0,end:0,sc:[],drop:-1,x:0,lane:1,px:1,ob:[],hit:0,flash:0}}
function miniKey(d){const g=MG;if(!g||g.end)return;
 if(g.k==='lkw'){g.lane=Math.max(0,Math.min(2,g.lane+(d||0)));return}
 if(g.k==='kran'){if(g.drop<0){g.drop=0;g.dx=g.x}return}
 if(g.flash>0)return;const v=Math.max(0,1-Math.abs(g.x-g.z)/.32);g.sc.push(v*100);g.flash=.5;g.last=v;g.n++}
function miniStep(dt){const g=MG;if(!g||g.end)return;g.t+=dt;
 if(g.k==='kran'){g.z??=.2+Math.random()*.6;if(g.drop<0){g.x=.5+.42*Math.sin(g.t*(1.5+g.n*.45));}else if((g.drop+=dt*1.6)>=1){g.sc.push(Math.max(0,100-Math.abs(g.dx-g.z)*520));g.n++;g.drop=-1;g.z=.2+Math.random()*.6}if(g.n>=4)fin()}
 if(g.k==='bagger'){g.z??=.5;g.flash-=dt;if(g.flash<=0){g.x=.5+.5*Math.sin(g.t*(2.1+g.n*.5));if(g.fl){g.z=.25+Math.random()*.5}g.fl=0}else g.fl=1;if(g.n>=5&&g.flash<=0)fin()}
 if(g.k==='lkw'){g.px+=(g.lane-g.px)*Math.min(1,dt*10);if((g.sp=(g.sp||0)-dt)<=0){g.sp=.85-Math.min(.35,g.t*.018);const l=Math.floor(Math.random()*3);g.ob.push({l,y:-.1});if(g.t>8&&Math.random()<.5)g.ob.push({l:(l+1)%3,y:-.1})}
  const v=.55+g.t*.022;for(const o of g.ob){o.y+=dt*v;if(!o.h&&o.y>.74&&o.y<.94&&Math.abs(o.l-g.px)<.55){o.h=1;g.hit++;g.flash=.3}}g.ob=g.ob.filter(o=>o.y<1.2);g.flash-=dt;if(g.t>20||g.hit>4){g.sc=[Math.max(0,100-g.hit*18)];fin()}}
 function fin(){g.end=1;g.q=Math.round(g.sc.reduce((a,b)=>a+b,0)/Math.max(1,g.sc.length))}}
function miniDraw(cv){const g=MG,w=cv.clientWidth,h=cv.clientHeight,r=Math.min(2,devicePixelRatio||1);if(!g||!w)return;if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
 const c=cv.getContext('2d'),B=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x*w,y*h,a*w,b*h)},Y='#ffc91f';c.setTransform(r,0,0,r,0,0);
 if(g.k==='kran'){B(0,0,1,1,'#cfe0e4');B(0,.86,1,.14,'#b89b70');const z=g.z??.5;B(z-.09,.74,.18,.12,'#b9bcb8');B(z-.09,.72,.18,.025,'#21704a');B(z-.012,.66,.024,.06,'#21704a');B(0,.08,1,.035,Y);for(let i=0;i<14;i++)B(i/14,.115,.01,.03,'#d8a90f');const x=g.drop<0?g.x:g.dx,y=g.drop<0?.3:.3+Math.min(1,g.drop)**2*.34;B(x-.03,.07,.06,.055,'#33363b');if(g.drop<0)B(x-.003,.12,.006,.18,'#33363b');B(x-.08,y,.16,.08,'#cf4b30');for(let i=0;i<4;i++)B(x-.078+i*.04,y+.036,.036,.006,'#e8dcc0')}
 if(g.k==='bagger'){B(0,0,1,1,'#cfe0e4');B(0,.55,1,.45,'#a8744f');const d=Math.min(5,g.n)*.05;c.fillStyle='#74432a';c.beginPath();c.moveTo(.5*w,.55*h);c.lineTo(.92*w,.55*h);c.lineTo(.84*w,(.6+d)*h);c.lineTo(.6*w,(.6+d)*h);c.fill();const a=g.flash>0?Math.sin(g.flash*12)*.12:0;B(.08,.47,.26,.08,'#33363b');B(.1,.33,.22,.15,Y);B(.22,.27,.09,.12,'#5fa8c9');c.save();c.translate(.3*w,.38*h);c.rotate(-.5+a);c.fillStyle='#e0ac10';c.fillRect(0,-.02*h,.3*w,.045*h);c.restore();c.save();c.translate(.56*w,(.28)*h);c.rotate(1.1+a);c.fillStyle='#e0ac10';c.fillRect(0,0,.3*h,.035*h);c.fillStyle='#33363b';c.fillRect(.26*h,-.03*h,.08*h,.1*h);c.restore();
  B(.08,.88,.84,.06,'#fff');const z=g.z??.5;B(.08+.84*(z-.13),.88,.26*.84,.06,'#9fd3a8');B(.08+.84*(z-.05),.88,.1*.84,.06,'#21704a');B(.075+.84*g.x,.86,.014,.1,'#1f2226')}
 if(g.k==='lkw'){B(0,0,1,1,'#93ad5c');B(.14,0,.72,1,'#5b5f63');for(let i=-1;i<8;i++)for(const x of[.38,.62])B(x-.006,i/7+(g.t*.6%(1/7)),.012,.07,'#f3efe0');for(const o of g.ob){const x=.26+o.l*.24;B(x-.08,o.y-.03,.16,.06,o.h?'#8a8f94':'#c8321f');B(x-.08,o.y-.008,.16,.016,'#f4f4ef')}const x=.26+g.px*.24;B(x-.055,.78,.11,.17,'#33363b');B(x-.06,.84,.12,.12,'#9a6a3c');B(x-.055,.75,.11,.07,g.flash>0?'#c8321f':Y);B(x-.045,.76,.09,.025,'#42657a')}}
