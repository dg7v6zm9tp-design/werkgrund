// Einblicke: neue Forschungen, Sammelalbum, LKW-Auswertung, Produktionskette und Gesamtfortschritt
Object.assign(RS,{
 geo:{n:'Geologische Karten',s:'Geologie',need:'lab',cost:8e6,m:3,st:4,d:'Abbau 20 % schneller, Fundstücke doppelt so oft'},
 auto:{n:'Selbstfahrende LKW',s:'Autopilot',need:'sun',cost:30e6,m:4,st:5,d:'LKW fahren 15 % schneller und haben keine Pannen mehr'},
 zwil:{n:'Digitaler Zwilling',s:'Digitale Fabrik',need:'floor',cost:35e6,m:4,st:5,d:'Fabrikmaschinen noch einmal 20 % schneller'},
 quart:{n:'Energiequartiere',s:'Quartiere',need:'smart',cost:45e6,m:4,st:5,d:'Noch einmal 10 % mehr Miete'},
 bim:{n:'Digitale Baustelle',s:'Digitaler Bau',need:'ki',cost:50e6,m:4,st:5,d:'Baustellen noch einmal 20 % schneller'},
 karbon:{n:'Carbonbeton',s:'Carbonbeton',need:'green',cost:60e6,m:4,st:5,d:'3 % der Auftragssumme zusätzlich bei jeder Übergabe'},
 wasser:{n:'Wasserstoffantrieb',s:'Wasserstoff',need:'auto',cost:150e6,m:5,st:6,d:'LKW laden noch einmal 20 % mehr'},
 voll:{n:'Wartungsfreie Maschinen',s:'Wartungsfrei',need:'zwil',cost:160e6,m:5,st:6,d:'Maschinen verschleißen gar nicht mehr'},
 klima:{n:'Klimaneutrale Stadt',s:'Klimastadt',need:'quart',cost:220e6,m:5,st:6,d:'Zufriedenheit der Stadt +8'},
 welt:{n:'Weltlogistik',s:'Weltlogistik',need:'bim',cost:240e6,m:5,st:6,d:'Weltaufträge und Weltwunder 25 % schneller'}});
// Sammelalbum: vier Reihen mit je sechs Fundstücken, m sind die Abbaustellen, w die Häufigkeit
const SETS={foss:{n:'Fossilien',b:'Zufriedenheit der Stadt +3'},muenz:{n:'Schätze',b:'1 % der Auftragssumme zusätzlich bei jeder Übergabe'},masch:{n:'Alte Technik',b:'Fabrikmaschinen 5 % schneller'},krist:{n:'Kristalle',b:'Abbau 5 % schneller'}};
const FIND={
 ammon:{n:'Ammonit',s:'foss',m:['stone','clay'],w:3,c:'#a07b52',d:'Lebte vor 180 Millionen Jahren im Meer.',p:'M12 2a10 10 0 1 0 10 10h-3a7 7 0 1 1-7-7 6 6 0 0 1 6 6 5 5 0 1 1-6-5v3a2 2 0 1 0 3 2 3 3 0 0 0-3-3 9 9 0 0 1 9 2q-1-9-9-9z'},
 trilo:{n:'Trilobit',s:'foss',m:['stone'],w:3,c:'#6f6a5c',d:'Ein Krebstier mit dreiteiligem Panzer.',p:'M12 2q7 0 8 6H4q1-6 8-6zM4 9h16l-1 2.5H5zm1 3.5h14l-1 2.5H6zm1 3.5h12l-2 2.5H8zm3 3.5h6l-3 3z'},
 farn:{n:'Farnabdruck',s:'foss',m:['coal'],w:3,c:'#4d6b3c',d:'Aus einem Wald, der heute Kohle ist.',p:'M11 22 12 2l1 20zM11 6Q7 3 4 5q3 4 7 4zm0 5Q6 8 3 10q3 5 8 4zm0 5q-5-3-7-1 3 4 7 4zM13 6q4-3 7-1-3 4-7 4zm0 5q5-3 8-1-3 5-8 4zm0 5q5-3 7-1-3 4-7 4z'},
 hai:{n:'Haizahn',s:'foss',m:['sand','clay'],w:3,c:'#8c93a0',d:'So lang wie deine Hand.',p:'M3 4q9 4 18 0l-1 5q-5 3-8 13Q9 12 4 9z'},
 bern:{n:'Bernstein',s:'foss',m:['sand','wood'],w:2,c:'#d98a1f',d:'Mit einer Mücke darin, fast wie neu.',p:'M8 3l8-1 6 7-2 9-8 4-8-4-2-8zm3.4 6v8h1.2V9zM10.5 9.5l-4.5-2 1.5 4.5zm3 0 4.5-2-1.5 4.5z'},
 zahn:{n:'Mammutzahn',s:'foss',m:['clay','sand'],w:1,c:'#c9ae7a',d:'Ein ganzer Stoßzahn. Das Museum ruft täglich an.',p:'M3 3q4-1 5 2 1 10 13 8-3 9-12 6Q2 16 3 3z'},
 krug:{n:'Tonkrug',s:'muenz',m:['clay'],w:3,c:'#b5623a',d:'Älter als die Stadt, und noch dicht.',p:'M8 2h8v3l-1 2q6 3 5 9-1 6-6 6h-4q-5 0-6-6-1-6 5-9L8 5zm8 6q4-3 5 1 0 3-2 4z'},
 taler:{n:'Silbertaler',s:'muenz',m:['wood','clay'],w:3,c:'#8d99a6',d:'Einmal quer durch den Wald verloren.',p:'M12 2a10 10 0 1 0 .1 0zm0 3a7 7 0 1 1-.1 0zm1 2h-2L8.5 8.5l.8 1.6 1.7-.8V17h2z'},
 rom:{n:'Römische Münze',s:'muenz',m:['stone','clay'],w:2,c:'#c08a1e',d:'Ein Kaiser mit sehr großer Nase.',p:'M12 2a10 10 0 1 0 .1 0zm-3 5q5-3 7 1l2 3-2 1q0 4-4 4l1 2H8z'},
 ring:{n:'Siegelring',s:'muenz',m:['sand','wood'],w:2,c:'#d1a126',d:'Mit einem Wappen, das niemand kennt.',p:'M8 2h8l2 4-3 3a7 7 0 1 1-6 0L6 6zm4 9a4 4 0 1 0 .1 0z'},
 kiste:{n:'Schatzkiste',s:'muenz',m:['wood','sand'],w:1,c:'#8a5a2c',d:'Uralt, schwer und voller Knöpfe.',p:'M4 4h16q2 2 2 6H2q0-4 2-6zM2 11h8v3h4v-3h8v9H2z'},
 krone:{n:'Kleine Krone',s:'muenz',m:['stone'],w:1,c:'#e0a800',d:'Für einen sehr kleinen König.',p:'M2 6l5 5 5-8 5 8 5-5-2 12H4zm2 14h16v2H4z'},
 pickel:{n:'Spitzhacke',s:'masch',m:['stone','coal'],w:3,c:'#6b5138',d:'Der Stiel ist neu, sagt der Vorarbeiter.',p:'M3 9q9-9 18 0l-2 2q-3-3-5-3v14h-4V8q-2 0-5 3z'},
 rad:{n:'Wagenrad',s:'masch',m:['wood','clay'],w:3,c:'#8b6238',d:'Hier fuhren schon Karren, bevor du LKW hattest.',p:'M12 2a10 10 0 1 0 .1 0zm1 3q5 1 6 6h-6zm-2 0v6H5q1-5 6-6zM5 13h6v6q-5-1-6-6zm8 0h6q-1 5-6 6z'},
 lampe:{n:'Grubenlampe',s:'masch',m:['coal','iron'],w:3,c:'#b98a2f',d:'Ein Tropfen Öl, und sie brennt wieder.',p:'M10 2h4v2h-4zM8 5h8l1 3H7zm-1 4h2v8H7zm8 0h2v8h-2zm-3 1q3 3 2 5-2 3-4 0-1-2 2-5zM6 18h12v4H6z'},
 zahnr:{n:'Zahnrad',s:'masch',m:['iron','sand'],w:2,c:'#5f6b78',d:'Aus der ersten Fabrik der Gegend.',p:'M10 2h4l1 3 3 1 3-1 1 4-2 2v2l2 2-2 4-3-1-2 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-2L1 9l2-4 3 1 3-1zm2 7a3 3 0 1 0 .1 0z'},
 dampf:{n:'Dampfkessel',s:'masch',m:['iron'],w:1,c:'#9a4a2f',d:'Er pfeift noch, wenn man ihn heizt.',p:'M6 2h3v5H6zM3 8h16q3 0 3 5t-3 5H3zm4 3v4h3v-4zM4 19h4v3H4zm11 0h4v3h-4z'},
 lok:{n:'Grubenlok',s:'masch',m:['coal'],w:1,c:'#3f5a48',d:'Zwanzig Jahre verschüttet und nur leicht verbogen.',p:'M3 3h9v3h-1v4h4V5h3v5h3v7H2V6h1zm2 3v4h4V6zm1 12a2.5 2.5 0 1 0 .1 0zm10 0a2.5 2.5 0 1 0 .1 0z'},
 quarz:{n:'Bergkristall',s:'krist',m:['stone'],w:3,c:'#7fa9c4',d:'Klar wie Fensterglas.',p:'M12 1l4 5v15H8V6zM3 11l3-2v12H3zm15-2 4 3v9h-4z'},
 pyrit:{n:'Katzengold',s:'krist',m:['coal','iron'],w:3,c:'#c9a63a',d:'Glänzt wie Gold, ist aber keins.',p:'M3 8l8-4v9l-8 4zm9-4 9 4v9l-9-4zm-8 14 8-4 8 4-8 4z'},
 ameth:{n:'Amethyst',s:'krist',m:['stone','iron'],w:2,c:'#8a5fb5',d:'Eine ganze Höhle voll davon wäre schön.',p:'M8 3l3 4v13H4V8zm9-1 4 6v12h-8V7zM2 21h20v2H2z'},
 mala:{n:'Malachit',s:'krist',m:['copper'],w:3,c:'#1f8a63',d:'Grün gestreift, wo Kupfer im Boden liegt.',p:'M4 8q4-7 10-5 8 2 7 10-1 8-9 8-9 0-10-6 0-4 2-7zm4 2q-3 5 1 8 6 2 8-3 1-6-4-7-4 0-5 2zm3 2q3-1 3 2-1 2-3 1-2-1 0-3z'},
 gold:{n:'Goldklumpen',s:'krist',m:['sand','copper'],w:1,c:'#e3a700',d:'Echt. Diesmal wirklich.',p:'M7 5l6-2 5 3 4 6-2 6-7 3-8-2-3-6zm3 3-2 4 3-1 3-4z'},
 dia:{n:'Rohdiamant',s:'krist',m:['coal'],w:1,c:'#58b4d1',d:'Unter der Kohle, wo sonst.',p:'M6 3h12l5 6-11 13L1 9zm1 2L4 8h4zm5 0L9 8h6zm5 0-1 3h4zM9 10l3 8 3-8z'}};
const freshN=()=>({alb:{f:{},t:240,n:0},pm:0});
const albN=()=>Object.keys(S.alb.f).length,albOf=s=>Object.keys(FIND).filter(k=>FIND[k].s===s),setOk=s=>albOf(s).every(k=>S.alb.f[k]);
const findR=k=>Math.round(dayR()/4*[0,4,2,1][FIND[k].w]);
// Beim Beladen an einer Abbaustelle taucht ab und zu etwas auf
function dig(m){const A=S.alb;if(A.t>0)return;const l=Object.keys(FIND).filter(k=>!A.f[k]&&FIND[k].m.includes(m));if(!l.length)return;
 let x=R()*l.reduce((a,k)=>a+FIND[k].w,0);const k=l.find(k=>(x-=FIND[k].w)<=0)||l[0],s=FIND[k].s,g=findR(k);
 A.f[k]=Math.max(1,S.mon);A.n++;A.t=200+90*albN();gain(g);S.rep+=2;emit('toast',`Fundstück: ${FIND[k].n}. Belohnung ${eur(g)}`);emit('snd','done');
 if(setOk(s)){gain(dayR()*3);S.rep+=10;emit('fire',5);emit('toast',`Sammlung vollständig: ${SETS[s].n}. Belohnung ${eur(dayR()*3)}`)}}
// LKW-Auswertung: Sekunden beladen, leer und im Stand; dazu Fahrten, Füllung und Menge. Ältere Werte zählen immer weniger
const freshU=()=>({l:0,e:0,w:0,x:0,c:0,q:0,h:{}}),uT=u=>u.l+u.e+u.w+u.x;
function noteT(t,dt){const u=t.u??=freshU();u[t.br>0?'x':t.ph==='idle'?'w':t.ph==='go'||t.ph==='back'?t.n?'l':'e':'x']+=dt;if(uT(u)>900){for(const k of['l','e','w','x','c','q'])u[k]/=2;for(const m in u.h)if((u.h[m]/=2)<.5)delete u.h[m]}}
function noteD(t){const u=t.u??=freshU();u.c++;u.q+=Math.min(1,t.n/tcapOf(t));u.h[t.m]=(u.h[t.m]||0)+t.n}
function cleanU(r,o){const N=v=>Number.isFinite(+v)?Math.min(1e6,Math.max(0,+v)):0;if(!o||typeof o!=='object')return;r.u=freshU();for(const k of['l','e','w','x','c','q'])r.u[k]=N(o[k]);for(const m in MAT)if(o.h?.[m])r.u.h[m]=N(o.h[m])}
const useOf=t=>{const u=t.u||freshU(),T=uT(u);return{T,l:T?u.l/T:0,e:T?u.e/T:0,w:T?(u.w+u.x)/T:0,idle:T?u.w/T:0,fill:u.c?u.q/u.c:0,h:Object.fromEntries(Object.keys(u.h).map(m=>[m,u.h[m]/Math.max(60,T)*60]))}};
const tipFor=w=>w==='Steht oft'?'Es gibt zu wenig zu holen. Bau eine Abbaustelle aus oder plane eine andere Route.':'In einer eigenen Route hilft „Nur mit voller Ladung losfahren“.';
const tipOf=t=>{const u=useOf(t),w=u.T<90?'':u.idle>.35?'Steht oft':u.fill&&u.fill<.6?'Oft halb leer':'';return u.T<90?['','Noch zu wenig Fahrten für ein Urteil.','']:w?['bad',w+'. '+tipFor(w),w]:['ok','Läuft rund.','']};
// Welche Strecke auf der Karte hervorgehoben ist: Ziele des LKW und ob die Hinfahrt beladen ist
const RV={i:-1};
function routeOf(t){if(!t)return[];const o=[],add=k=>{if(k&&pathOf(k)&&!o.some(r=>r.k===k))o.push({k,out:!MINES[k]})};
 if(t.task==='route')for(const l of t.rt){if(l.f!=='store')add(l.f);else if(l.t==='site')S.sites.forEach((s,i)=>s&&s.p<1&&add('s'+i));else if(S.sites[+l.t[1]])add(l.t)}
 else add(t.tgt||t.lt);return o}
// Produktionskette: vom Rohstoff bis zum Gebäude, mit der Stelle, an der es klemmt
const MAKE={};for(const t in PARTS)if(PARTS[t].use&&t!=='recy')MAKE[PARTS[t].out]=t;
function chainOf(N,got={}){const D={},near={},go=(m,l)=>{near[m]=Math.max(near[m]||0,l);if(!MAT[m].raw)for(const i in PARTS[MAKE[m]].use)go(i,l+1)};
 for(const m in N){D[m]=Math.max(0,N[m]-(got[m]||0));go(m,1)}
 const L=Object.keys(near).filter(m=>!MAT[m].raw).sort((a,b)=>near[a]-near[b]),top=Math.max(0,...L.map(m=>near[m])),out=[];
 for(const m of L){const P=PARTS[MAKE[m]],need=D[m]||0,miss=Math.max(0,Math.ceil(need-S.stock[m]-1e-9));for(const i in P.use)D[i]=(D[i]||0)+Math.ceil(miss/(P.mul||1))*P.use[i];out.push({m,l:near[m],need,miss,...chainP(m,need,miss)})}
 for(const m in near)if(MAT[m].raw){const need=D[m]||0;out.push({m,l:top+1,need,miss:Math.max(0,need-S.stock[m]),...chainR(m,need)})}
 return out}
// s: ok genug da, run läuft, wait wartet auf etwas davor, bad hier klemmt es
function chainP(m,need,miss){const t=MAKE[m],P=PARTS[t];if(!need)return{s:'ok',t:'Alles geliefert'};if(!miss)return{s:'ok',t:'Genug im Lager'};
 if(S.stage<P.st)return{s:'bad',t:'ab Stufe '+P.st,go:['nav','firm|up','Zum Aufstieg']};
 if(!S.hall)return{s:'bad',t:'Die Fabrikhalle fehlt',go:['nav','fab|hall','Halle bauen']};
 if(!Object.values(S.cells).some(c=>c.t===t))return{s:'bad',t:P.n+' fehlt',go:['nav','fab|line','Linie aufstellen']};
 if(!ordOf(t))return{s:'bad',t:'Keine Menge gewählt',go:['ord',t+'|-2','Nach Bedarf herstellen']};
 const i=Object.keys(P.use).find(i=>S.stock[i]-(RES[i]||0)<P.use[i]);if(S.stock[m]>=cap()/2)return{s:'run',t:'Lager ist gut gefüllt'};
 return i?{s:'wait',t:'Wartet auf '+MAT[i].n}:{s:'run',t:'Wird hergestellt'}}
function chainR(m,need){const D=MINES[m];if(!need)return{s:'ok',t:'Wird gerade nicht gebraucht'};if(S.stock[m]>=need)return{s:'ok',t:'Genug im Lager'};
 if(S.stage<D.st)return{s:'bad',t:'ab Stufe '+D.st,go:['nav','firm|up','Zum Aufstieg']};if(!S.mines[m])return{s:'bad',t:D.n+' fehlt',go:['nav','fab|mine','Abbaustelle kaufen']};
 if(!pathOf(m))return{s:'bad',t:'Keine Straße zum Lager',go:['nav','map|lay','Straße bauen']};if(S.stock[m]>=cap()/2)return{s:'run',t:'Lager ist gut gefüllt'};
 const T=S.trucks.filter(t=>!vehOf(t).only&&(t.task==='auto'||t.task==='route'&&t.rt.some(l=>l.f===m)));if(!T.length)return{s:'bad',t:'Kein LKW holt es ab',go:['nav','log|truck','LKW einteilen']};
 return S.mines[m].b>=mineCap(m)-.01&&!T.some(t=>t.tgt===m)?{s:'bad',t:'Vorrat voll, LKW fehlen',go:['nav','log|truck','LKW kaufen']}:{s:'run',t:'Wird gefördert'}}
// Was gebaut wird oder werden könnte: Baustellen, Weltwunder, Weltaufträge und mögliche Aufträge
function chainFor(k){let q;if((q=/^s(\d)$/.exec(k))&&S.sites[+q[1]]?.p<1){const s=S.sites[+q[1]];return{n:jobOf(s).n,N:needOf(s),got:s.got,s}}
 if(k==='g'&&gpOn())return{n:GPR[S.gp.run.k].n,N:gpPh(S.gp.run)[1],got:S.gp.run.got};if(k==='w'&&wwNow())return{n:WOND[S.ww.on].n,N:wwPh().m,got:wwNow().got};const r=k[0]==='r'&&S.wo.run.find(r=>r.k===k.slice(2));if(r&&r.p<1)return{n:WP[r.k].n,N:WP[r.k].m,got:r.got};
 return k.startsWith('j-')&&JOBS[k.slice(2)]?{n:JOBS[k.slice(2)].n,N:needOf({j:k.slice(2)}),plan:1}:null}
const chainKeys=()=>[...S.sites.map((s,i)=>s&&s.p<1?'s'+i:'').filter(Boolean),...(S.reg==='home'&&S.gp.run?.go&&gpOn()?['g']:[]),...(S.reg==='home'&&wwNow()?['w']:[]),...S.wo.run.filter(r=>r.p<1).map(r=>'r-'+r.k)],chainBad=k=>{const c=chainFor(k);return c?chainOf(c.N,c.got).filter(n=>n.s==='bad'):[]},chainAll=()=>[...new Set(chainKeys().flatMap(k=>chainBad(k).map(n=>n.m)))];
// Gesamtfortschritt: Bereiche mit Gewicht w und Stand v
const AREA={
 up:{n:'Aufstieg und Etappen',go:'firm|up',w:30,v(){let a=S.stage-1,b=LAST-1;if(etOn())for(let s=2;s<=LAST;s++){b+=ET[s].length;a+=s<S.stage?ET[s].length:s===S.stage?Math.min(S.et,ET[s].length):0}return[a,b]}},
 fix:{n:'Gebäudearten gebaut',go:'job|fix',w:13,v(){const l=[...Object.keys(JOBS),'eigen'];return[l.filter(j=>S.built.includes(j)).length,l.length]}},
 res:{n:'Forschung',go:'fab|res',w:12,v:()=>[rsN(),Object.keys(RS).length]},wond:{n:'Bauphasen der Weltwunder',go:'job|wond',w:12,v:()=>[wwPhN(),8*Object.keys(WOND).length]},
 world:{n:'Länder mit eigenem Bauwerk',go:'job|world',w:8,v:()=>[woLand(),Object.keys(WP).length]},reg:{n:'Neue Regionen',go:'map|reg',w:4,v:()=>[regN()-1,Object.keys(REG).length-1]},
 alb:{n:'Sammelalbum',go:'firm|alb',w:6,v:()=>[albN(),Object.keys(FIND).length]},folk:{n:'Geschichten der Bewohner',go:'firm|folk',w:4,v:()=>[stoN(),Object.keys(STORY).length]},
 puz:{n:'Sterne in den Rätseln',go:'fab|puz',w:5,v:()=>[pzStars(),60]},goals:{n:'Erfolge',go:'firm|goals',w:6,v:()=>[Object.keys(S.ach).length,Object.keys(ACH).length]},
 kamp:{n:'Kapitel der Kampagne',go:'firm|goals',w:8,if:()=>S.mode==='kamp',v:()=>[S.ch,CHAP.length]}};
const areas=()=>Object.keys(AREA).filter(k=>!AREA[k].if||AREA[k].if()).map(k=>{const[a,b]=AREA[k].v();return{k,...AREA[k],a:Math.min(a,b),b}});
const progT=()=>{const l=areas();return Math.floor(l.reduce((s,q)=>s+q.w*q.a/q.b,0)/l.reduce((s,q)=>s+q.w,0)*100+1e-9)};
const progOf=s=>{const o=S;S=s;try{return progT()}finally{S=o}},progR=()=>dayR();
function cleanN(f,o,N,I){const a=o.alb||{};for(const k in FIND)if(a.f?.[k])f.alb.f[k]=Math.max(1,I(a.f[k],1));f.alb.t=N(a.t,240,4000);f.alb.n=I(a.n,0,24);f.pm=o.pm==null?-1:I(o.pm,0,10)}
let inT=0;function stepIn(dt){if(S.alb.t>0)S.alb.t-=dt*(rs('geo')?2:1);if((inT+=dt)<5)return;inT=0;const p=Math.floor(progT()/10);if(S.pm<0||S.mode==='bau'){S.pm=p;return}
 if(p>S.pm){S.pm++;gain(progR());S.rep+=3;emit('toast',`Gesamtfortschritt ${S.pm*10} %. Belohnung ${eur(progR())}`);emit('snd','done');if(S.pm===5||S.pm===10)emit('fire',S.pm*3)}}
Object.assign(ACH,{fund:['Spürnase','Finde fünf Fundstücke',()=>albN()>=5],album:['Museumsreif','Vervollständige das Sammelalbum',()=>albN()>=Object.keys(FIND).length],halb:['Halbzeit','Erreiche 50 % Gesamtfortschritt',()=>progT()>=50]});
ET[6].push({n:'Das Lebenswerk',g:[['Forschungen',rsN,Object.keys(RS).length],['Fundstücke',albN,Object.keys(FIND).length],['Gesamtfortschritt in %',progT,90]],r:1.5e9});
Object.assign(HINT,{Fundstücke:'Sie tauchen beim Abbau auf. Unter „Firma“, „Sammelalbum“ steht, wo du suchen musst.',Gesamtfortschritt:'Unter „Firma“, „Fortschritt“ siehst du, was noch fehlt.'});
