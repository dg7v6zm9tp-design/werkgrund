// Etappen: abwechslungsreiche Ziele je Stufe, bis der Aufstieg oder der Flughafen frei ist
const nb=j=>S.built.filter(x=>x===j).length,regN=()=>1+Object.values(S.regs).filter(Boolean).length,popAll=()=>S.pop+Object.values(S.regs).reduce((a,r)=>a+(r?.pop||0),0);
const allMap=()=>[S.map,...Object.values(S.regs).filter(Boolean).map(r=>r.map)].flatMap(m=>Object.values(m)),ownN=()=>allMap().filter(b=>b.k==='b'&&b.own).length,tileN=k=>allMap().filter(t=>t.k===k).length;
const greenKW=()=>S.plant.solar*PLANT.solar.kw+S.plant.wind*PLANT.wind.kw,rsN=()=>Object.keys(S.res.done).length,rentM=()=>rent()+away();
const B=(j,n)=>[(j==='eigen'?'Eigenen Entwurf':JOBS[j].n)+' bauen',()=>nb(j),n],RP=n=>['Ruf',()=>S.rep,n],RE=n=>['Forschungen',rsN,n];
const ET=[null,[],
 [{n:'Erste Baustellen',g:[B('hut',2),B('garage',2),['LKW',()=>S.trucks.length,3]],r:60e3},
  {n:'Eingespieltes Team',g:[['Gebäude fertigstellen',()=>S.built.length,8],['Maurerkolonnen',()=>S.staff.m,2],RE(1)],r:100e3},
  {n:'Zuhause gesucht',g:[['Einrichtungen ab 50 Punkten',()=>innN(50),1],['Erfüllte Wünsche',()=>S.cnt.wish,2]],r:120e3},
  {n:'Der erste Mieter',g:[['Eigene Gebäude vermieten',ownN,2],['Altbauten sanieren',()=>S.cnt.reno,1],['Verkaufte Menge',()=>S.sold*Q,3000],RP(130)],r:200e3}],
 [{n:'Beton und Stahl',g:[B('house',4),B('depot',1),['Abbaustellen',()=>Object.keys(S.mines).length,5]],r:400e3},
  {n:'Eigene Energie',g:[['Sonne und Wind in kW',greenKW,4000],RE(4),['LKW',()=>S.trucks.length,8]],r:800e3},
  {n:'Klasse statt Masse',g:[['Baustoffe ab Qualität Gut',()=>qLvl(1),2],['Verschiedene Fahrzeuge',vehN,3],['Gelöste Rätsel',()=>pzN(),3]],r:900e3},
  {n:'Ein richtiger Ort',g:[['Einwohner',popAll,140],['Zufriedenheit in %',()=>TR.sat,60],['Parks',()=>tileN('park'),3],['Haltestellen',()=>tileN('bus'),1]],r:1.2e6},
  {n:'Großes Vertrauen',g:[B('eigen',2),B('depot',4),['Lieferungen aus Verträgen',()=>S.cnt.con,4],RP(750)],r:2.5e6},
  {n:'Neuer Schwung',g:[['Umbauten',()=>S.cnt.ext,4],['Erfüllte Wünsche',()=>S.cnt.wish,8],['Möbel in der Zentrale',()=>hqN(),3],['Feste',()=>S.cnt.fest,1]],r:3e6}],
 [{n:'Stadtplaner',g:[B('school',1),B('office',2),B('fire',1)],r:6e6},
  {n:'Skyline',g:[B('tower',2),B('museum',1),B('funpark',1)],r:12e6},
  {n:'Neue Horizonte',g:[['Regionen',regN,2],['Gebäude außerhalb der Heimat',()=>S.cnt.out,3],RE(9)],r:15e6},
  {n:'Fernhandel',g:[['Zwischen Regionen verschickt',()=>S.cnt.far*Q,15000],['Feste Handelswege',()=>S.rt.length,1]],r:18e6},
  {n:'Versorger',g:[['Sonne und Wind in kW',greenKW,14000],['Einwohner',popAll,900],RP(1900)],r:20e6},
  {n:'Die Stadt bei Nacht',g:[['Beleuchtete Wahrzeichen',litN,2],['Feste',()=>S.cnt.fest,4],['Erfüllte Wünsche',()=>S.cnt.wish,20]],r:24e6},
  {n:'Gute Adressen',g:[['Einrichtungen ab 75 Punkten',()=>innN(75),5],['Umbauten',()=>S.cnt.ext,12],['Baustoffe ab Qualität Gut',()=>qLvl(1),8]],r:26e6},
  {n:'Konzernzentrale',g:[['Ausbaustufen der Tochterfirmen',()=>S.sub.sped+S.sub.beton+S.sub.immo,3],['Mieteinnahmen im Monat',rentM,5e6,1],['Firmenwert',value,3e8,1]],r:30e6}],
 [{n:'Lebensadern',g:[B('bridge',3),B('hospital',2),['Einwohner',popAll,2200]],r:40e6},
  {n:'Vier Regionen',g:[['Regionen',regN,4],['Gebäude außerhalb der Heimat',()=>S.cnt.out,16]],r:60e6},
  {n:'Weltklasse',g:[['Baustoffe in Spitzenqualität',()=>qLvl(2),4],['Einrichtungen ab 75 Punkten',()=>innN(75),10],['Gelöste Rätsel',()=>pzN(),8]],r:70e6},
  {n:'Wahrzeichen',g:[B('stadium',2),B('tvtower',2),B('tunnel',2),B('dam',2),B('windpark',2)],r:90e6},
  {n:'Marktführer',g:[['Übernommene Konkurrenten',()=>S.riv.filter(r=>r.own).length,1],RE(15),RP(10000)],r:120e6},
  {n:'Herz der Stadt',g:[['Gebäude fertigstellen',()=>S.built.length,160],['Erfüllte Wünsche',()=>S.cnt.wish,45],['Umbauten',()=>S.cnt.ext,24],['Zwischen Regionen verschickt',()=>S.cnt.far*Q,150000],['Möbel in der Zentrale',()=>hqN(),8]],r:130e6},
  {n:'Vorzeigestadt',g:[['Einrichtungen ab 90 Punkten',()=>innN(90),16],['Baustoffe in Spitzenqualität',()=>qLvl(2),8],['Umbauten',()=>S.cnt.ext,40],['Beleuchtete Wahrzeichen',litN,8]],r:150e6},
  {n:'Genehmigung für den Flughafen',g:[['Zufriedenheit in %',()=>TR.sat,70],['Gebäude fertigstellen',()=>S.built.length,195],['Einwohner',popAll,3500],['Firmenwert',value,1.5e9,1]],r:200e6}],
 [{n:'Der erste Schritt in die Welt',g:[['Abgeschlossene Weltaufträge',()=>S.wo.n,1],['Gekauftes Land',landN,1]],r:150e6},
  {n:'Großbaustelle',g:[['Bauphasen an Weltwundern',wwPhN,4],['Gebäude fertigstellen',()=>S.built.length,215]],r:180e6},
  {n:'Fliegende Baustoffe',g:[['Ins Ausland geliefert',()=>S.cnt.wor*Q,30000],['Abgeschlossene Weltaufträge',()=>S.wo.n,3]],r:200e6},
  {n:'Naturfreunde',g:[B('farm',1),B('zoo',1),['Geschichten mit gutem Ende',stoN,2]],r:220e6},
  {n:'Das erste Wunder',g:[['Eröffnete Weltwunder',wwDone,1],['Länder mit eigenem Bauwerk',woLand,5]],r:260e6},
  {n:'Platz für alle',g:[['Gekauftes Land',landN,4],['Gebäude fertigstellen',()=>S.built.length,240],['Erfüllte Wünsche',()=>S.cnt.wish,60]],r:280e6},
  {n:'Guter Ruf rund um die Erde',g:[['Sterne bei Weltaufträgen',woStars,16],['Eröffnete Weltwunder',wwDone,2]],r:320e6},
  {n:'Weltbekannt',g:[['Eröffnete Weltwunder',wwDone,3],['Ins Ausland geliefert',()=>S.cnt.wor*Q,110000],['Geschichten mit gutem Ende',stoN,4]],r:360e6},
  {n:'Überall zu Hause',g:[['Länder mit eigenem Bauwerk',woLand,12],['Eröffnete Weltwunder',wwDone,4]],r:420e6},
  {n:'Griff nach den Sternen',g:[['Eröffnete Weltwunder',wwDone,5],['Sterne bei Weltaufträgen',woStars,30]],r:1e9}]];
const etOn=()=>['frei','kamp','hart','ruhe'].includes(S.mode),etNow=()=>{const e=etOn()?ET[S.stage][S.et]:null,x=e&&S.chef&&ETC[S.stage]?.[S.et];return e&&S.chef?{...e,g:[...e.g.map(q=>q[1]===rentM||q[1]===value?[q[0],q[1],q[2]*(q[1]===value?.75:.6),q[3]]:q),...(x||[])]}:e},etOk=()=>!etNow();
const etHit=q=>q[1]()>=q[2]-1e-6;
// Wo man neue Aufgaben findet
const HINT={Einrichtungen:'Öffne unter „Aufträge“, „Gebäude“ ein eigenes Gebäude und wähle „Einrichten“.',Umbauten:'Öffne unter „Aufträge“, „Gebäude“ ein eigenes Gebäude und baue es um.',Erfüllte:'Du findest die Wünsche unter „Firma“, „Leute“.',Feste:'Feste planst du unter „Firma“, „Stadt“.',Beleuchtete:'Strahler schaltest du unter „Firma“, „Stadt“ frei.',Baustoffe:'Die Qualität stellst du unter „Produktion“, „Qualität“ ein.',Gelöste:'Die Rätsel stehen unter „Produktion“, „Rätsel“.',Verschiedene:'Neue Fahrzeuge gibt es unter „Logistik“, „LKW“.',Zwischen:'Waren verschickst du unter „Logistik“, „Fernhandel“.',Abgeschlossene:'Weltaufträge nimmst du unter „Aufträge“, „Welt“ an.',Länder:'Weltaufträge nimmst du unter „Aufträge“, „Welt“ an.',Sterne:'Die passende Bauweise und Pünktlichkeit bringen Sterne.',Ins:'Flugzeuge bringen dein Material von selbst zu laufenden Weltaufträgen.',Gekauftes:'Land kaufst du unter „Karte“, „Land“.',Bauphasen:'Weltwunder baust du unter „Aufträge“, „Weltwunder“.',Eröffnete:'Weltwunder baust du unter „Aufträge“, „Weltwunder“.',Geschichten:'Einige Bewohner unter „Firma“, „Leute“ haben eine Geschichte.',Möbel:'Möbel kaufst du unter „Firma“, „Zentrale“.'},hintOf=s=>s==='Feste Handelswege'?'':HINT[s.split(' ')[0]]||'';
const etF=q=>q[3]?eur:num;
// Bauaufträge, die der aktuellen Etappe noch fehlen; laufende Baustellen zählen mit
const wantJobs=()=>{const e=etNow();if(!e)return[];const o=[],run=j=>S.sites.filter(s=>s&&s.j===j&&!s.des).length;for(const q of e.g){if(etHit(q))continue;const j=Object.keys(JOBS).find(j=>JOBS[j].n+' bauen'===q[0]);if(j&&run(j)<q[2]-q[1]())o.push(j);if(q[0]==='Einwohner'){const h=S.stage>3?'tower':'house';if(run(h)<2)o.push(h)}}return o};
let etT=0;function stepEt(dt){if((etT+=dt)<1)return;etT=0;const e=etNow();if(e&&e.g.every(etHit)){S.et++;gain(e.r);emit('toast','Etappe geschafft: '+e.n+'. Belohnung '+eur(e.r));emit('snd','done')}}
