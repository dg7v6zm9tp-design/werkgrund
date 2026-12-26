// Entscheidungen, Bauleiter, Haltestellen und Denkmäler, Preisverlauf, Vermächtnis
const TILE={road:{n:'Straße',cost:ROADC},park:{n:'Park',cost:PARKC},bus:{n:'Haltestelle',cost:120e3,st:3,d:'Busse nehmen Autos von der Straße. Stau und Auslastung sinken.'},mon:{n:'Denkmal',cost:400e3,st:3,d:'Macht die Einwohner stolz und bringt jeden Monat etwas Ruf.'}};
const E0=()=>[0,10e3,30e3,200e3,1.2e6,6e6,25e6][S.stage],ownB=()=>Object.values(S.map).filter(b=>b.k==='b'&&b.own),rep=n=>{S.rep=Math.max(0,S.rep+n)},mood=n=>S.ppl.forEach(p=>p.h=Math.max(0,Math.min(100,p.h+n))),hurt=n=>ownB().forEach(b=>b.c=Math.max(.3,(b.c??1)-n));
// Jede Entscheidung: w Person, t Text, o Antworten mit Kosten c, Folge s und Wirkung f. Ohne Antwort gilt die letzte.
const EV={
 fund:{n:'Fund in der Baugrube',w:'Jana Berg, Bauleiterin',t:'Der Bagger ist auf alte Mauern gestoßen. Das Museum möchte sie untersuchen.',if:()=>S.sites.some(s=>s&&s.p<.3),o:()=>[{n:'Grabung bezahlen',c:E0(),s:'Ruf +20',f:()=>rep(20)},{n:'Einfach weiterbauen',s:'Ruf −15',f:()=>rep(-15)}]},
 lohn:{n:'Das Team will mehr Geld',w:'Jana Berg, Bauleiterin',t:'Die Leute arbeiten viel und bitten um eine Prämie.',if:()=>S.ppl.length>1,o:()=>[{n:'Prämie zahlen',c:E0()*.6,s:'Laune +25',f:()=>mood(25)},{n:'Ablehnen',s:'Laune −20',f:()=>mood(-20)}]},
 fest:{n:'Stadtfest',w:'Olaf Steen, Bürgermeister',t:'Wir feiern im Sommer. Hilft Ihre Firma mit einer Spende?',if:()=>S.pop>60,o:()=>[{n:'Spenden',c:E0(),s:'Zufriedenheit +15, Ruf +10',f:()=>{TR.sat=Math.min(100,TR.sat+15);rep(10)}},{n:'Absagen',s:'Nichts passiert',f(){}}]},
 schule:{n:'Besuch auf der Baustelle',w:'Olaf Steen, Bürgermeister',t:'Eine Schulklasse möchte sehen, wie ein Haus entsteht.',if:()=>S.sites.some(s=>s&&s.p<.9),o:()=>[{n:'Einladen',c:E0()*.1,s:'Ruf +8',f:()=>rep(8)},{n:'Absagen',s:'Nichts passiert',f(){}}]},
 wette:{n:'Riskantes Geschäft',w:'Unbekannte Investorin',t:'Ein Grundstück vor der Stadt könnte bald Bauland werden. Sicher ist das nicht.',o:()=>[{n:'Einsteigen',c:E0()*2,s:'55 % Chance auf das 2,3-Fache',f:()=>{if(R()<.55){gain(E0()*4.6);return'Das Grundstück ist Bauland geworden. Du bekommst '+eur(E0()*4.6)}return'Das Grundstück bleibt Wiese. Der Einsatz ist verloren.'}},{n:'Ablehnen',s:'Nichts passiert',f(){}}]},
 sturm:{n:'Sturmschaden',w:'Jana Berg, Bauleiterin',t:'Der Sturm hat Dächer deiner Mietshäuser beschädigt.',if:()=>ownB().length>0,o:()=>[{n:'Sofort reparieren',c:E0()*.8,s:'Alle Gebäude bleiben in Schuss',f(){}},{n:'Später',s:'Zustand aller eigenen Gebäude −15 %',f:()=>hurt(.15)}]},
 krall:{n:'Unter vier Augen',w:'Viktor Krall, Konkurrent',t:'Sie halten sich bei der nächsten Ausschreibung zurück, ich zeige mich erkenntlich.',if:()=>!S.riv[2].own&&S.stage>2,o:()=>[{n:'Geld annehmen',s:'Du bekommst Geld, Ruf −25',f:()=>{gain(E0()*3);rep(-25);return'Du bekommst '+eur(E0()*3)}},{n:'Der Stadt melden',s:'Ruf +15',f:()=>rep(15)}]},
 feuer:{n:'Feuer!',w:'Olaf Steen, Bürgermeister',t:'In deinem Viertel brennt es, und eine Feuerwache fehlt.',if:()=>S.pop>150&&ownB().length>0&&TR.cap.safe<S.pop,o:()=>[{n:'Löschzug aus der Nachbarstadt',c:E0()*1.5,s:'Der Schaden bleibt klein',f:()=>hurt(.03)},{n:'Selbst löschen',s:'Zustand aller eigenen Gebäude −30 %',f:()=>hurt(.3)}]},
 posten:{n:'Restposten',w:'Baustoffhändler',t:'Mein Lager muss leer werden. Halber Preis, nur heute.',if:()=>S.capL>1&&cap()-S.stock[restM()]>=10,o(){const m=restM(),n=Math.max(0,Math.min(40,cap()-S.stock[m]));return[{n:'Kaufen',c:Math.round(n*Q*MAT[m].p*.5),s:qty(m,n)+' '+MAT[m].n,f:()=>stockIn(m,n)},{n:'Ablehnen',s:'Nichts passiert',f(){}}]}},
 messe:{n:'Baumesse',w:'Jana Berg, Bauleiterin',t:'Auf der Messe treffen wir viele Bauherren. Ein Stand ist aber teuer.',o:()=>[{n:'Stand buchen',c:E0(),s:'Drei neue Ausschreibungen, Ruf +10',f:()=>{rep(10);S.tend=S.tend.filter(t=>t.bid);while(S.tend.length<3)S.tend.push({j:wantJob(),wish:'',left:120,d:104,bid:0,riv:1})}},{n:'Zu Hause bleiben',s:'Nichts passiert',f(){}}]}};
const restM=()=>S.stage<3?'plank':S.stage<4?'concrete':'girder';
let evO=null; // Antworten der laufenden Entscheidung, damit Preise während der Wahl fest bleiben
const evOpt=()=>S.ev.k?evO?.k===S.ev.k?evO.o:(evO={k:S.ev.k,o:EV[S.ev.k].o()}).o:[];
function evDo(i){const o=evOpt()[i];if(!o||o.c&&!pay(Math.round(o.c)))return false;const r=o.f();S.ev={k:'',t:700+R()*700,l:S.ev.k};evO=null;S.cnt.ev++;emit('toast',r||o.n+': '+o.s);return true}
// Bauleiter: übernimmt Routine gegen Gehalt
const BOT={hand:{n:'Fertige Bauten übergeben',d:'Baumängel lässt er vorher beheben'},acc:{n:'Feste Aufträge annehmen',d:'Etappenziele zuerst, sonst was sich lohnt. Nur wenn du das Material hast oder herstellst'},bid:{n:'Angebote abgeben',d:'Bietet auf jede offene Ausschreibung'},reno:{n:'Eigene Gebäude sanieren',d:'Sobald der Zustand unter 70 % fällt'},gp:{n:'Großprojekt leiten',d:'Bezahlt jeden Bauabschnitt, sobald genug Geld da ist'}},botOn=()=>Object.keys(BOT).some(k=>S.bot[k]),botPay=()=>botOn()&&!S.chef?[0,0,0,30e3,90e3,250e3,1e6][S.stage]:0;
const makes=m=>S.stock[m]>0&&MAT[m].raw||Object.values(S.cells).some(c=>PARTS[c.t].out===m&&ordOf(c.t)!==0);
function bot(){if(S.chef||S.stage<3||!botOn())return;
 if(S.bot.hand)S.sites.forEach((s,i)=>{if(!s||s.p<1||s.des)return;if(s.def&&S.money>defC(s))ACT.fixDef(i);if(!s.def)ACT.hand(i)});
 if(S.bot.bid&&S.deals.length<2)S.tend.forEach((t,i)=>{if(!t.bid)ACT.bid(i)});
 if(S.bot.reno)for(const k in S.map){const b=S.map[k];if(b.k==='b'&&b.own&&(b.c??1)<.7&&S.money>renoC(b)*2)ACT.reno(k)}
 if(S.bot.acc&&SITES.some((s,i)=>S.stage>=s.st&&!S.sites[i])&&spot('b')){const ok=j=>S.stage>=JOBS[j].st&&(!JOBS[j].reg||JOBS[j].reg===S.reg)&&!locked(j)&&Object.entries(needOf({j})).every(([m,n])=>S.stock[m]>=n||makes(m)),w=wantJobs().find(ok);if(w)return ACT.accept(w);for(let i=S.deals.length-1;i>=0;i--)return ACT.deal(i);
  const l=Object.keys(JOBS).filter(j=>S.stage>=JOBS[j].st&&(!JOBS[j].reg||JOBS[j].reg===S.reg)&&!locked(j)&&!S.sites.some(s=>s&&s.j===j)&&Object.entries(needOf({j})).every(([m,n])=>S.stock[m]>=n||makes(m))).sort((a,b)=>(JOBS[b].pay-JOBS[b].sub)*(1+need(b))-(JOBS[a].pay-JOBS[a].sub)*(1+need(a)));if(l[0])ACT.accept(l[Math.floor(R()*Math.min(3,l.length))])}}
// Preisverlauf der letzten Minuten
const PX={};let pxT=0,pxS=null,botT=0;
function stepMore(dt){stepLate(dt);stepEt(dt);stepX(dt);
 if((pxT+=dt)>=8||pxS!==S){pxT=0;if(pxS!==S){pxS=S;evO=null;for(const m in MAT)PX[m]=[]}for(const m in MAT){PX[m].push(MAT[m].p*S.mk[m]);if(PX[m].length>40)PX[m].shift()}}
 if((botT+=dt)>=4){botT=0;bot()}
 if(S.stage<2||S.tut&&!S.seen||S.mode==='bau')return;
 if((S.ev.t-=dt)>0)return;
 if(S.ev.k)evDo(evOpt().length-1);else{const l=Object.keys(EV).filter(k=>k!==S.ev.l&&(!EV[k].if||EV[k].if()));S.ev={k:pick(l),t:300,l:S.ev.l};evO=null;emit('snd','done')}}
const monthMore=()=>{monthX();const p=botPay();if(p&&!pay(p)){for(const k in BOT)S.bot[k]=0;emit('toast','Für den Bauleiter fehlt Geld. Er macht Pause.')}S.rep+=Object.values(S.map).filter(t=>t.k==='mon').length*2};
// Vermächtnis: neue Firma mit dauerhaftem Vorteil
const LEG={geld:{n:'Erbe',d:'250.000 € mehr Startgeld'},bau:{n:'Handwerk',d:'Baustellen 10 % schneller'},pay:{n:'Guter Name',d:'5 % mehr Geld je Auftrag'},min:{n:'Bergmannsglück',d:'Abbau 15 % schneller'}},legN=()=>Object.values(S.leg).reduce((a,b)=>a+b,0),canHeir=()=>S.built.includes('airport')&&S.mode!=='bau';
function heirOf(k){const o=S,s=setMode(fresh(o.mode==='hart'?'hart':o.chef?'frei':'ruhe'));s.leg={...o.leg,[k]:o.leg[k]+1};s.money+=250e3*s.leg.geld;s.ach=o.ach;s.alb=o.alb;s.name=o.name;s.color=o.color;s.logo=o.logo;s.paint=o.paint;s.tut=0;return s}
Object.assign(ACT,{
 bus(x){const k=at2(x)[1];if(S.stage>=3&&k&&canPut(k,'bus')&&pay(TILE.bus.cost)){S.map[k]={k:'bus'};touch()}},
 mon(x){const k=at2(x)[1];if(S.stage>=3&&k&&canPut(k,'mon')&&pay(TILE.mon.cost)){S.map[k]={k:'mon'};touch()}},
 botSet(k){if(BOT[k]&&S.stage>=3)S.bot[k]=S.bot[k]?0:1}});
