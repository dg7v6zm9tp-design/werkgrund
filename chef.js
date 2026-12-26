// Spielprinzip „Planen, bauen, abrechnen“: S.chef = 1. Ohne den Schalter läuft das Spiel gemütlich wie bis Version 2.1.
// Ein Monat ist eine Runde: Am Anfang verteilst du Team und Schichten, auf der Baustelle entscheidest du, am Ende wird abgerechnet.
const DAYS=20; // Sekunden je Tag im Kalender
const CHEFM=['frei','kamp','hart'];
// Kunden: a Art, j was sie bauen lassen. Vertrauen t von 0 bis 100, aw Monate bei der Konkurrenz
const KA={
 lieb:{n:'Geduldig',d:'Gibt dir 25 % mehr Zeit und zahlt 3 % weniger',t:1.25,p:.97,g:58},
 spar:{n:'Sparsam',d:'Schaut weniger auf Güte und zahlt 4 % weniger',t:1.1,p:.96,g:52},
 genau:{n:'Genau',d:'Verspätung kostet doppelt Vertrauen',t:1,p:1.02,g:68},
 eil:{n:'Eilig',d:'Hat 20 % weniger Zeit und zahlt 6 % mehr',t:.8,p:1.06,g:60},
 edel:{n:'Anspruchsvoll',d:'Erwartet hohe Güte und zahlt 6 % mehr',t:1,p:1.06,g:80}};
const KU={
 fam:{n:'Familie Sommer',a:'lieb',j:['hut','garage','house','farm']},
 hof:{n:'Holzhof Brandt',a:'spar',j:['hut','garage','depot','farm']},
 stadt:{n:'Stadtverwaltung',a:'genau',j:['garage','school','fire','bridge','tunnel','museum','airport']},
 sped:{n:'Spedition Falk',a:'eil',j:['depot','garage','bridge','airport']},
 wohn:{n:'Wohnbau Adler',a:'edel',j:['house','tower','office']},
 kanz:{n:'Kanzlei Voss',a:'edel',j:['office','museum','tower']},
 luna:{n:'Freizeit Luna',a:'eil',j:['funpark','zoo','stadium','tvtower']},
 klin:{n:'Klinik Auental',a:'genau',j:['hospital','school','fire']},
 land:{n:'Landesamt für Verkehr',a:'spar',j:['bridge','tunnel','dam','airport']},
 werk:{n:'Energiewerk Nord',a:'lieb',j:['windpark','dam','tvtower','stadium']}};
const kuOf=k=>S.cx.cu[k]??={t:50,aw:0,n:0,iv:0},kuFor=j=>Object.keys(KU).filter(k=>KU[k].j.includes(j)),kuSt=k=>Math.min(...KU[k].j.filter(j=>!JOBS[j].reg||openReg().includes(JOBS[j].reg)).map(j=>JOBS[j].st)),kuN=t=>Object.keys(S.cx.cu).filter(k=>KU[k]&&S.cx.cu[k].t>=t).length;
const trust=(k,n)=>{if(!KU[k])return;const c=kuOf(k);c.t=Math.max(0,Math.min(100,c.t+n));if(c.t<20&&!c.aw){c.aw=3;S.riv[2].v*=S.riv[2].own?1:1.04;emit('toast',KU[k].n+' baut die nächsten Monate mit Krall.')}};
// Führungsteam: r Aufgabe, w Gehaltsfaktor; bei Bauleitungen v Tempo, g Güte, q Risiko, s Gewichte für Entscheidungen
const FU={
 jana:{n:'Jana Berg',r:'bau',w:1,v:.92,g:8,q:.5,z:3,d:'Gründlich, aber langsam',s:{g:1.4,r:60,d:.8,c:40,k:.6}},
 timo:{n:'Timo Kranz',r:'bau',w:.9,v:1.15,g:-6,q:1.3,z:9,d:'Schnell, aber mit mehr Mängeln',s:{g:.3,r:14,d:3,c:35,k:.4}},
 selma:{n:'Selma Arslan',r:'bau',w:1,v:1,g:0,q:1,z:14,d:'Hält das Geld zusammen',s:{g:.6,r:35,d:1.1,c:140,k:.5}},
 marek:{n:'Marek Lindner',r:'bau',w:1.2,v:1,g:3,q:.9,z:23,k:4,d:'Beliebt bei den Kunden',s:{g:1,r:40,d:1.6,c:45,k:2}},
 ute:{n:'Ute Planck',r:'dis',w:1.3,z:31,d:'Verteilt Team, Baumaschinen, Schichten und Bauleitungen'},
 deniz:{n:'Deniz Kaya',r:'wer',w:1,z:46,d:'Stellt nach Bedarf her und wartet die Maschinen'},
 carla:{n:'Carla Weiss',r:'haus',w:.8,z:52,d:'Kümmert sich um Mieter und hält die Häuser in Schuss'},
 oskar:{n:'Oskar Reimann',r:'ver',w:1.1,z:68,d:'Nimmt passende Aufträge an und gibt Angebote ab'},
 greta:{n:'Greta Holm',r:'geo',w:.7,z:75,d:'Sucht neue Vorkommen, bevor die alten leer sind'}};
const FUR={bau:'Bauleitung',dis:'Einteilung',wer:'Produktion',haus:'Hausverwaltung',ver:'Vertrieb',geo:'Geologie'};
const fuMax=()=>[0,0,0,2,4,6,8][S.stage],fuN=()=>Object.keys(S.cx.ma).length,fuOn=r=>!!S.chef&&Object.keys(S.cx.ma).some(k=>FU[k].r===r),fuC=k=>Math.round([0,0,0,18e3,110e3,900e3,4e6][S.stage]*FU[k].w),fuPay=()=>S.chef?Object.keys(S.cx.ma).reduce((a,k)=>a+fuC(k),0):0,fuFee=k=>fuC(k)*2;
const fuJobs=k=>S.sites.filter(s=>s&&s.bl===k).length,fuCap=k=>S.cx.ma[k]?.x>=3?2:1,fuFree=()=>Object.keys(S.cx.ma).filter(k=>FU[k].r==='bau'&&fuJobs(k)<fuCap(k));
// Betriebskosten wachsen mit jeder Etappe, damit eine neue Stufe nicht mit einem Schlag teuer wird
const OVH=[0,0,6e3,90e3,7e5,8e6,25e6],ovh=()=>{if(!S.chef)return 0;const a=OVH[S.stage-1]||0;return Math.round((a+(OVH[S.stage]-a)*Math.min(1,(S.et+1)/7))*(fo('spar')?.6:1)/100)*100},fixC=()=>ovh()+fuPay();
// Fachkräfte und Maschinen sind knapp: mehr als das gibt es in dieser Stufe nicht
const stMax=k=>S.chef?{m:[0,0,2,4,7,11,14],k:[0,0,1,1,2,3,4],i:[0,0,1,1,2,2,3]}[k][S.stage]:60,maMax=k=>S.chef?[0,0,1,1,2,3,4][S.stage]:20;
// Vorhaben: eins davon wählst du jeden Monat
const FO={
 ueber:{n:'Überstunden',d:'Baustellen 20 % schneller, Laune −12'},
 sorg:{n:'Sorgfalt',d:'Güte +6 auf jeder Baustelle, Risiko halbiert, 8 % langsamer'},
 fuhr:{n:'Volle Fahrt',d:'LKW fahren 25 % schneller'},
 halle:{n:'Volldampf',d:'Fabrik 30 % schneller, Verschleiß doppelt'},
 werb:{n:'Werbung',d:'Zwei zusätzliche Anfragen, Ruf steigt',c:.3},
 kund:{n:'Kundenbesuche',d:'Vertrauen aller Kunden +6',c:.25},
 schul:{n:'Weiterbildung',d:'Erfahrung +0,5 für alle, Laune +8, Baustellen 6 % langsamer',c:.25},
 spar:{n:'Sparmonat',d:'Löhne 15 % und Betriebskosten 40 % niedriger, Laune −8'},
 miet:{n:'Mieterfest',d:'Alle Mieten 15 % höher, Zufriedenheit +5',if:()=>ownB().length>1},
 einkauf:{n:'Großeinkauf',d:'Baustoffe zukaufen kostet 30 % weniger'},
 prae:{n:'Prämie',d:'Laune +18, Baustellen 8 % schneller',c:.35},
 foerd:{n:'Förderschicht',d:'Abbaustellen fördern 30 % mehr'},
 winter:{n:'Winterfest',d:'Schnee und Kälte bremsen den Bau nicht',c:.2,if:()=>season()===3&&!rs('winter')}};
const fo=k=>!!S.chef&&S.cx.f===k,foC=k=>Math.round((FO[k].c||0)*E0());
const shMax=()=>S.hall?Math.min(4,S.hall+(S.stage>4?1:0)):0,shN=()=>Object.keys(S.cx.sh).length;
// Entscheidungen je Bauphase p. Folgen: c Kosten und e Einnahme als Anteil am Überschuss, d Tage (60 = ganze Frist), g Güte, r Risiko für Mängel, v Tempo dieser Phase, k Vertrauen, l Laune, u Ruf, h halbiert das Risiko
const SI={
 wasser:{p:0,n:'Wasser in der Baugrube',t:'Über Nacht ist Grundwasser eingedrungen.',if:()=>season()!==3,o:[{n:'Abpumpen',d:4},{n:'Pfähle setzen',c:.09,g:4},{n:'Trotzdem weiterbauen',g:-4,r:.3}]},
 fels:{p:0,n:'Fels im Boden',t:'Der Bagger kommt nicht weiter. Unter dem Lehm liegt harter Fels.',o:[{n:'Sprengen lassen',c:.07},{n:'Vorsichtig abtragen',d:4,g:3},{n:'Flacher gründen',g:-7,r:.15}]},
 frost:{p:0,n:'Der Boden ist gefroren',t:'Bei minus acht Grad bindet der Beton nicht richtig ab.',if:()=>season()===3,o:[{n:'Heizmatten auslegen',c:.07},{n:'Auf Tauwetter warten',d:5,g:2},{n:'Trotzdem betonieren',g:-6,r:.3}]},
 leitung:{p:0,n:'Alte Leitung entdeckt',t:'Mitten im Baufeld liegt eine Leitung, die in keinem Plan steht.',o:[{n:'Umlegen lassen',c:.07},{n:'Drumherum bauen',d:4}]},
 laerm:{p:0,n:'Beschwerde der Nachbarn',t:'Der Lärm beginnt ihnen zu früh am Morgen.',o:[{n:'Später anfangen',d:3,u:4},{n:'Zum Grillen einladen',c:.03},{n:'Weitermachen',u:-6}]},
 haerten:{p:0,n:'Beton aushärten lassen',t:'Das Fundament ist gegossen. Wie lange darf es ruhen?',o:[{n:'Voll aushärten',d:3,g:7},{n:'Wie üblich'},{n:'Sofort weiterbauen',d:-3,g:-4,r:.2}]},
 gutacht:{p:0,n:'Ist der Boden fest genug?',t:'Ein Gutachten gibt Sicherheit, kostet aber Geld.',o:[{n:'Gutachten bestellen',c:.04,g:5},{n:'Auf Erfahrung vertrauen',r:.15}]},
 leihen:{p:0,n:'Ein Bagger zum Ausleihen',t:'Ein Kollege leiht dir für ein paar Tage seinen größten Bagger.',o:[{n:'Mieten',c:.05,v:1.5},{n:'Ablehnen'}]},
 mauern:{p:0,st:4,n:'Mauern aus alter Zeit',t:'Unter der Erde liegen Reste eines römischen Hauses.',o:[{n:'Grabung abwarten',d:6,u:14},{n:'Dem Museum die Bergung bezahlen',c:.07,u:7},{n:'Zuschütten',u:-20}]},
 schief:{p:1,n:'Schiefe Wand',t:'Eine Wand steht drei Zentimeter aus dem Lot.',o:[{n:'Abreißen und neu mauern',d:5,g:6},{n:'Aufwendig begradigen',c:.06,g:1},{n:'Verputzen und schweigen',g:-8,r:.25}]},
 fenster:{p:1,ku:1,n:'Der Kunde möchte mehr Licht',t:'Im Erdgeschoss sollen die Fenster größer werden.',o:[{n:'Gegen Aufpreis',e:.09,d:4},{n:'Schenken',c:.05,k:8},{n:'Ablehnen',k:-5}]},
 wind:{p:1,n:'Starker Wind',t:'Bei diesem Wind sollte kein Kran arbeiten.',o:[{n:'Abwarten',d:3},{n:'Von Hand heben',d:1,l:-8},{n:'Trotzdem heben',r:.25}]},
 schicht:{p:1,n:'Zweite Schicht',t:'Das Team bietet an, auch abends zu arbeiten.',o:[{n:'Annehmen',c:.06,v:1.4},{n:'Ablehnen'}]},
 statik:{p:1,n:'Die Statikerin hat Fragen',t:'An zwei Stützen ist die Last größer als geplant.',o:[{n:'Neu berechnen lassen',d:3,g:5},{n:'Verstärken',c:.07,g:8},{n:'So lassen',r:.25}]},
 rest:{p:1,n:'Billige Restware',t:'Ein Händler bietet Mauersteine zum halben Preis an.',o:[{n:'Kaufen',e:.06,g:-7},{n:'Ablehnen'}]},
 azubi:{p:1,n:'Drei Azubis',t:'Die Berufsschule fragt nach Plätzen auf deiner Baustelle.',o:[{n:'Einstellen',d:2,l:8,u:5},{n:'Absagen'}]},
 hitze:{p:1,n:'Hitzewelle',t:'Auf dem Gerüst sind es 41 Grad.',if:()=>season()===1,o:[{n:'Früh anfangen, mittags Pause',d:3,l:5},{n:'Wasser, Eis und Schatten',c:.03},{n:'Durcharbeiten',g:-3,l:-12}]},
 streik:{p:1,st:4,n:'Der Zulieferer streikt',t:'Wichtige Teile hängen im Hafen fest.',o:[{n:'Ersatz einfliegen lassen',c:.08},{n:'Warten',d:5}]},
 sturm:{p:2,n:'Sturmwarnung',t:'Morgen soll es stürmen, und das Dach ist erst halb fertig.',o:[{n:'Abdecken und sichern',c:.05},{n:'Nachtschicht, bis es dicht ist',d:-1,l:-9},{n:'Auf Glück hoffen',r:.35}]},
 tropf:{p:2,n:'Es tropft',t:'An zwei Stellen ist das neue Dach undicht.',o:[{n:'Neu eindecken',d:4,g:7},{n:'Stellen abdichten',c:.04,g:1},{n:'Eimer darunterstellen',g:-9,r:.25}]},
 richt:{p:2,n:'Zeit für das Richtfest',t:'Der Dachstuhl steht. Das Team möchte feiern.',o:[{n:'Großes Fest',c:.05,l:14,k:5},{n:'Kurz anstoßen',d:1,l:5},{n:'Weiterarbeiten',l:-6}]},
 solar:{p:2,ku:1,n:'Strom vom Dach',t:'Der Kunde fragt nach Solarzellen.',o:[{n:'Einbauen',e:.11,d:4},{n:'Nur vorbereiten',c:.03,k:5},{n:'Ablehnen',k:-4}]},
 geruest:{p:2,n:'Wackeliges Gerüst',t:'Im vierten Stock schwankt das Gerüst.',o:[{n:'Neu aufbauen',d:3,l:5},{n:'Verstärken',c:.05},{n:'Wird schon halten',l:-6,r:.2}]},
 schnee:{p:2,n:'Schnee auf dem Dach',t:'Es liegen dreißig Zentimeter, und es schneit weiter.',if:()=>season()===3,o:[{n:'Räumen lassen',c:.05},{n:'Tauwetter abwarten',d:4},{n:'Darauf weiterbauen',g:-6,r:.2}]},
 decker:{p:2,n:'Dachdecker mit freier Woche',t:'Eine Firma aus dem Nachbarort hat gerade Zeit.',o:[{n:'Dazuholen',c:.05,v:1.5},{n:'Selbst machen'}]},
 falke:{p:2,n:'Ein Nest im Dachstuhl',t:'Ein Turmfalke brütet genau über dem Eingang.',o:[{n:'Rücksicht nehmen',d:3,u:8},{n:'Umsetzen lassen',c:.03},{n:'Nicht beachten',u:-7}]},
 presse:{p:2,st:4,n:'Das Fernsehen ist da',t:'Ein Kamerateam möchte die Baustelle filmen.',o:[{n:'Einen Tag Zeit nehmen',d:2,u:15},{n:'Keine Zeit'}]},
 farbe:{p:3,ku:1,n:'Falsche Farbe',t:'Der Maler hat das Treppenhaus grün gestrichen.',o:[{n:'Neu streichen',d:3,g:3},{n:'Rabatt geben',c:.04},{n:'So lassen',g:-4,k:-5}]},
 kabel:{p:3,n:'Kabel vertauscht',t:'Wer im Bad das Licht anmacht, klingelt an der Haustür.',o:[{n:'Alles prüfen',d:3,g:7},{n:'Nur diesen Fehler beheben',c:.03},{n:'Schild ankleben',g:-3,r:.3}]},
 besuch:{p:3,ku:1,n:'Besuch auf der Baustelle',t:'Der Kunde steht vor der Tür und möchte schon hinein.',o:[{n:'Rundgang machen',d:1,k:6},{n:'Um Geduld bitten',k:-3}]},
 ausst:{p:3,n:'Die Ausstattung',t:'Welche Böden und Türen kommen hinein?',o:[{n:'Hochwertig',c:.08,g:12},{n:'Solide'},{n:'Billig',e:.05,g:-10}]},
 putz:{p:3,n:'Der Putz trocknet nicht',t:'Die Wände sind noch feucht, die Maler warten.',o:[{n:'Trockner aufstellen',c:.04},{n:'Warten',d:3,g:3},{n:'Überstreichen',g:-3,r:.25}]},
 spurt:{p:3,n:'Endspurt',t:'Das Team kann am Wochenende durcharbeiten.',o:[{n:'Mit Zuschlag bezahlen',c:.05,v:1.5},{n:'Wochenende ist frei'}]},
 gedrang:{p:3,n:'Zu viele Handwerker',t:'Maler, Elektriker und Fliesenleger stehen sich im Weg.',o:[{n:'Nacheinander arbeiten lassen',d:3,g:5},{n:'Alle gleichzeitig',v:1.3,g:-6},{n:'Ablauf planen lassen',c:.04}]},
 vorab:{p:3,n:'Prüfung vor der Abnahme',t:'Eine Prüferin geht mit dir durch das Haus, bevor der Kunde kommt.',o:[{n:'Prüfen lassen',c:.04,h:1},{n:'Verzichten'}]},
 flucht:{p:3,st:4,n:'Der Brandschutz',t:'Der Prüfer verlangt breitere Fluchtwege.',o:[{n:'Umbauen',d:5,g:8},{n:'Sprinkler einbauen',c:.08,g:4},{n:'Ausnahme beantragen',r:.2,k:-3}]}};
// Anliegen der Mieter: c Kosten in Monatsmieten, z Zustand, w Monate leer, m Miete auf Dauer, s Zufriedenheit der Stadt
const MI={
 heiz:{n:'Die Heizung ist ausgefallen',t:'Bei uns sind es zwölf Grad, und die Kinder schlafen in Mützen.',o:[{n:'Sofort reparieren',c:1},{n:'Heizlüfter verteilen',c:.3,z:-.1},{n:'Nicht reagieren',w:2,s:-3}]},
 rohr:{n:'Wasserrohrbruch',t:'Das Wasser läuft die Treppe hinunter.',o:[{n:'Rohr und Böden erneuern',c:1.4},{n:'Nur das Rohr flicken',c:.5,z:-.12},{n:'Die Mieter machen lassen',z:-.22,w:1}]},
 trompete:{n:'Streit im Treppenhaus',t:'Im dritten Stock wird jede Nacht Trompete geübt.',o:[{n:'Probenraum im Keller einrichten',c:.8,m:.04,s:1},{n:'Übungszeiten festlegen',z:-.03},{n:'Der Trompeterin kündigen',w:1,s:-2}]},
 miete:{n:'Mieten anpassen',t:'Die Häuser in der Nachbarschaft sind teurer geworden.',o:[{n:'Um 8 % erhöhen',m:.08,s:-5},{n:'Um 3 % erhöhen',m:.03},{n:'Gleich lassen',s:3}]},
 bewerber:{n:'Zwei Bewerber',t:'Eine Familie und eine Werbeagentur wollen dieselben Räume.',o:[{n:'An die Familie',s:3},{n:'An die Agentur',m:.05,z:-.06}]},
 fassade:{n:'Die Fassade bröckelt',t:'Gestern lag ein Stück Putz auf dem Gehweg.',if:b=>(b.c??1)<.85,o:[{n:'Fassade erneuern',c:1.8,z:.25},{n:'Netz spannen',c:.4},{n:'Abwarten',z:-.12,s:-2}]},
 garten:{n:'Wunsch nach einem Garten',t:'Hinter dem Haus ist doch noch Platz.',o:[{n:'Garten anlegen',c:1.2,m:.05,s:3},{n:'Hochbeete aufstellen',c:.3,s:1},{n:'Ablehnen'}]}};
const freshA=(m=0)=>({m0:m,bau:0,gp:0,vk:0,mi:0,ko:0,w:{},tm:0,wet:0,dz:0,done:[],cl:0}),freshC=()=>({chef:0,cx:{pl:-1,f:'',fo:[],sh:{},pr:-1,cu:{},rq:[],qn:0,rt:0,ma:{},cl:[],te:null,no:0,a:freshA(),r:null,zi:0,h:[],st:0,ok:0,n:0,ls:[]}});
const bk=(k,n)=>{if(S.chef)S.cx.a[k]+=n};
// Kalender
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],MLEN=[31,28,31,30,31,30,31,31,30,31,30,31],dAt=sec=>{const h=(8+(S.time+sec)/DAY*24)/24,n=Math.floor(h),m=(n+3)%12;return[Math.floor((h-n)*MLEN[m])+1,m]},days=sec=>Math.max(1,Math.round(sec/DAYS));
// Termine: Bauzeit bei üblicher Besetzung plus Zeit für das Material
const VREF=[1,1,1,1.35,1.75,2.1,2.3],limOf=(j,a,x=1)=>{const J=JOBS[j];return Math.round((J.build/VREF[J.st]*1.3+(J.t-J.build*1.4)*[0,0,1,.8,.6,.6][J.st])*[0,0,.8,.68,.68,.48][J.st]*KA[a].t*x/DAYS)*DAYS};
// Bauen bringt mehr als im gemütlichen Spiel, dafür sättigt sich der Markt für Baustoffe schneller
const chefPF=j=>(JOBS[j].sub+(JOBS[j].pay-JOBS[j].sub)*[1,1,1.8,2,1.4,1.35][JOBS[j].st])/JOBS[j].pay,sellK=()=>[0,.0004,.002,.004][Math.min(3,S.stage)];
const marg=s=>Math.max(s.pay-s.sub,s.pay*.1),kaOf=s=>KA[KU[s.ku]?.a]||KA.lieb,late=s=>s.des?0:Math.max(0,s.t-limit(s)),lateF=s=>Math.min(.1,.1*late(s)/(limit(s)*.4))*(S.mode==='hart'?1.5:1),lateC=s=>s.pay*.1*DAYS/(limit(s)*.4)*(S.mode==='hart'?1.5:1);
const guete=s=>{const l=S.ppl.filter(p=>p.k==='m'),x=l.length?l.reduce((a,p)=>a+p.x,0)/l.length:0;return Math.max(0,Math.min(100,(s.g??60)+8*siteQ(s)+x+5*s.e))};
// Die Ansprüche der Kunden steigen mit deiner Stufe
const wantG=A=>Math.min(88,A.g+[0,0,0,3,7,10,12][S.stage]);
const gName=g=>g>=80?'Hervorragend':g>=65?'Gut':g>=50?'Solide':g>=35?'Mäßig':'Schlecht';
const rate=s=>{const d=guete(s)-wantG(kaOf(s)),l=late(s);return Math.max(1,Math.min(5,3+(d>=14?1:d<-15?-2:d<0?-1:0)+(l?l>limit(s)*.2?-2:-1:1)-(s.def?1:0)))};
const chefPay=s=>Math.max(0,Math.round(s.pay*(.1-lateF(s)+(rate(s)-3)*.02+.02*s.e+(s.wish==='ing'&&s.e>=.5?.05:0)-.02*s.def+.02*siteQ(s)+(rs('karbon')?.03:0)+(setOk('muenz')?.01:0)+(s.wish==='top'&&siteQ(s)>=.99?.08:0))));
const chefV=(s,p)=>(fo('ueber')?1.2:1)*(fo('sorg')?.92:1)*(fo('prae')?1.08:1)*(fo('schul')?.94:1)*(FU[s.bl]?FU[s.bl].v*(1+.02*(S.cx.ma[s.bl]?.x||0)):1)*(p===phaseNo(s)?s.vf||1:1);
const chefF=t=>(S.cx.sh[t]?1.6:1)*(fo('halle')?1.3:1),wearK=t=>(rs('voll')?0:1.6)*(S.cx.sh[t]?1.3:1)*(fo('halle')?2:1);
// Tutorial: wie bisher, aber mit Team einteilen und Entscheidungen
const TUTC=TUT.slice(0,13).concat([
 {t:'Nimm deinen ersten Bauauftrag an. Familie Sommer wünscht sich eine Hütte.',ok:()=>S.sites.some(Boolean)||S.built.length,go:['job','fix'],hi:()=>'req|'+(S.cx.rq.find(r=>r.j==='hut')?.id||1)},
 {t:'Schick deine Kolonne mit dem Pluszeichen auf die Baustelle. Ohne sie geht es kaum voran.',ok:()=>S.sites.some(s=>s&&(s.crew.m||s.p>=1))||S.built.length,go:['job','site'],hi:'crew|0|crew|m|1'},
 {t:'LKW bringen das Material, dein Team baut. Kommt eine Frage auf, wartet das Spiel auf deine Entscheidung. Übergib die Hütte, sobald sie fertig ist.',ok:()=>S.built.length,go:['job','site'],hi:'hand|0'},
 {t:'Deine erste Hütte steht! Ab jetzt planst du jeden Monat, entscheidest auf den Baustellen und bekommst am Ende eine Abrechnung. Unter „Heute“ steht immer, was ansteht. Bald warten auch riesige Projekte mit Ausschreibung.',ok:()=>S.seen,go:['map','view','all'],hi:'seen|'}]);
// Voraussichtliches Ende einer Baustelle in Sekunden: Arbeit, Verzug und Material, das noch entsteht
const MADE={},FLOW={};let flT=0,flS=null;
function flow(dt){if(flS!==S){flS=S;for(const m in MAT){MADE[m]=0;FLOW[m]=0}}if((flT+=dt)<10)return;for(const m in MAT){FLOW[m]=FLOW[m]*.94+MADE[m]/flT*.06;MADE[m]=0}flT=0}
// Stück je Sekunde: gemessen, mindestens aber ein Teil dessen, was die Maschinen könnten
const rateOf=m=>{let a=0;for(const k in S.cells){const c=S.cells[k],P=PARTS[c.t];if(P.out===m)a+=(P.mul||1)/P.t/QT[S.qm[m]||0]*chefF(c.t)}return Math.max(FLOW[m]||0,a*.3,.02)};
const canMake=m=>S.stock[m]>0||Object.values(S.cells).some(c=>PARTS[c.t].out===m&&ordOf(c.t));
function fore(s){if(s.p>=1)return 0;const J=jobOf(s),P=phaseNo(s);let w=s.dz||0;for(let p=P;p<4;p++)w+=J.build*((p+1)/4-Math.max(s.p,p/4))/Math.max(.05,siteSpeed(s,p));const N=needOf(s);let q=0;
 for(const m in N){const f=N[m]-s.got[m]-Math.max(0,S.stock[m]);if(f>0)q=Math.max(q,canMake(m)?f/rateOf(m):1e9)}return Math.max(w,q)}
const amp=s=>{if(s.des)return['ok','Eigenes Projekt'];const l=limit(s)-s.t,f=fore(s);return l<0?['bad',`${days(-l)} ${days(-l)>1?'Tage':'Tag'} überfällig`]:f>1e8?['bad','Material fehlt']:f<l*.92?['ok','Im Zeitplan']:f<l*1.08?['mid','Wird knapp']:!s.crew.m&&S.staff.m?['bad','Kolonne fehlt']:days(f-l)>60?['bad','Weit hinter dem Plan']:['bad',`Etwa ${days(f-l)} ${days(f-l)>1?'Tage':'Tag'} zu spät`]};
// Baustelle beginnen
function chefBegin(s,q={}){s.g=60;s.r=0;s.dn=0;s.dz=0;if(!s.des){s.ku=q.ku||pickKu(s.j);s.lim=q.lim||limOf(s.j,KU[s.ku]?.a||'lieb')}
 if(fuOn('dis')){const k=fuFree()[0];if(k)s.bl=k}}
const pickKu=j=>{const l=kuFor(j).filter(k=>!kuOf(k).aw);return l.length?pick(l):'neu'};
// Schritt je Baustelle: false heißt, hier wird gerade nicht gebaut
function chefSite(s,i,dt){const p=phaseNo(s);if(s.ask){s.t-=dt;return false}
 const go=delivered(s)>s.p+1e-9;if(!go){const N=needOf(s);let c=0;const cum={};for(const q of phases(s).slice(0,p+1))for(const m in q){cum[m]=(cum[m]||0)+q[m];if(s.got[m]<cum[m]&&c<1){S.cx.a.w[m]=(S.cx.a.w[m]||0)+dt;c=1}}return true}
 if(p>=(s.dn||0)){s.dn=p+1;s.vf=1;phaseIn(s,p);if(jobOf(s).st>2||p%2===0){const k=askFor(s,p);if(k){s.ask=k;if(FU[s.bl]&&S.cx.ma[s.bl])siteAns(s,fuPick(s));else{emit('ask','s'+i);return false}}}}
 if(s.dz>0){s.dz=Math.max(0,s.dz-dt);S.cx.a.dz+=dt;return false}
 if(!s.crew.m&&S.staff.m)S.cx.a.tm+=dt;if((S.rain>0||winter())&&!rs('winter')&&!fo('winter'))S.cx.a.wet+=dt;return true}
// Zu Beginn einer Bauphase: Maschinen, die nichts mehr nützen, werden frei, freie Maschinen kommen dazu
const helps=(k,p)=>k==='bagger'?p===0:k==='pumpe'?p<2:p===1||p===2;
function phaseIn(s,p){if(S.autoTeam)return;for(const k in MACH){const kr=k==='kran';if(!helps(k,p)){s.mach[k]=0;if(kr)s.crew.k=0}else if(!s.mach[k]&&used('mach',k)<S.mach[k]&&(!kr||used('crew','k')<S.staff.k)){s.mach[k]=1;if(kr)s.crew.k=1}}}
function askFor(s,p){const l=Object.keys(SI).filter(k=>{const D=SI[k];return D.p===p&&S.stage>=(D.st||1)&&jobOf(s).st>=(D.st||1)&&(!D.ku||s.ku)&&(!D.if||D.if())&&!S.cx.ls.includes(k)});if(!l.length)return'';const k=pick(l);S.cx.ls.push(k);if(S.cx.ls.length>12)S.cx.ls.shift();return k}
const siCost=(s,o)=>o.c?Math.max(500,Math.round(o.c*marg(s)*(s.bl==='selma'?.7:1)/500)*500):0,siGain=(s,o)=>o.e?Math.round(o.e*marg(s)/500)*500:0,siDay=(s,o)=>o.d?Math.sign(o.d)*Math.max(1,Math.round(Math.abs(o.d)*limit(s)/60/DAYS)):0;
const riskK=s=>(s.crew.i?.5:1)*(fo('sorg')?.5:1)*(FU[s.bl]?.q||1),plus=n=>(n>0?'+':'−')+Math.abs(n);
const tage=n=>n===1?'1 Tag':n+' Tage';
// Folgen einer Antwort in Worten: [Text, gut oder schlecht]
function siTxt(s,o){const r=[],d=siDay(s,o),k=(o.r||0)*riskK(s);if(o.e)r.push(['Bringt '+eur(siGain(s,o)),'ok']);if(d)r.push(d>0?[tage(d)+' länger','bad']:[tage(-d)+' schneller','ok']);if(o.v)r.push([`Phase ${Math.round((o.v-1)*100)} % schneller`,'ok']);if(o.g)r.push(['Güte '+plus(o.g),o.g>0?'ok':'bad']);if(k)r.push([`Mängel zu ${Math.round(k*100)} %`,'bad']);if(o.h)r.push(['Risiko halbiert','ok']);if(o.k)r.push(['Vertrauen '+plus(o.k),o.k>0?'ok':'bad']);if(o.l)r.push(['Laune '+plus(o.l),o.l>0?'ok':'bad']);if(o.u)r.push(['Ruf '+plus(o.u),o.u>0?'ok':'bad']);return r.length?r:[[o.c?'Keine weiteren Folgen':'Ändert nichts','']]}
function siteAns(s,i){const D=SI[s.ask],o=D?.o[i];if(!o){s.ask='';return false}const c=siCost(s,o);if(c&&!pay(c))return false;if(c)bk('bau',-c);const e=siGain(s,o);if(e){gain(e);bk('bau',e)}const d=siDay(s,o);if(d>0)s.dz=(s.dz||0)+d*DAYS;if(d<0)s.p=Math.max(s.p,Math.min(delivered(s),(phaseNo(s)+1)/4-.001,s.p-d*DAYS/jobOf(s).build*siteSpeed(s)));
 if(o.v)s.vf=o.v;s.g=Math.max(0,Math.min(100,(s.g??60)+(o.g||0)));s.r=Math.min(.95,(s.r||0)+(o.r||0)*riskK(s));if(o.h)s.r*=.5;if(o.k)trust(s.ku,o.k);if(o.l)mood(o.l);if(o.u)rep(o.u);s.ask='';S.cnt.ev++;return true}
const fuPick=s=>{const w=FU[s.bl].s,sl=(fore(s)>limit(s)-s.t?2:1);let b=0,bs=-1e9;SI[s.ask].o.forEach((o,i)=>{const c=siCost(s,o);if(c&&c>S.money*.5)return;const v=(o.g||0)*w.g-(o.r||0)*w.r-(o.d||0)*w.d*sl-(o.c||0)*w.c+(o.e||0)*50+(o.k||0)*w.k+(o.v?(o.v-1)*8*w.d*sl:0)+(o.h?s.r*w.r*.5:0)+(o.l||0)*.15+(o.u||0)*.15;if(v>bs){bs=v;b=i}});return b};
const chefDef=s=>R()<Math.min(.95,(s.r||0)+Math.max(0,.45-guete(s)/100))?1+Math.floor(R()*3):0;
// Übergabe: Sterne, Vertrauen und mögliche Reklamation
function chefDone(s,keep){const c=S.cx;if(!S.built.length)c.pl=S.mon; // der erste Plan kommt am nächsten Ersten
 const L=late(s),k=s.ku;if(s.bl&&c.ma[s.bl])c.ma[s.bl].x=Math.min(5,c.ma[s.bl].x+(jobOf(s).st>2?.35:.15));c.n++;if(s.des)return 0;
 if(keep){trust(k,-8);return 0}
 const n=rate(s),v=[0,-20,-9,1,6,11][n]*(n>3?.6:1)*(n<3&&KU[k]?.a==='genau'&&L?1.5:1)+(FU[s.bl]?.k||0);trust(k,v);if(KU[k])kuOf(k).n++;if(!L)c.ok++;c.a.done.push([s.j,n,L?1:0]);
 const p=Math.min(.9,(s.def?.7:0)+Math.max(0,(58-guete(s))/60));if(R()<p&&c.cl.length<4)c.cl.push({j:s.j,ku:k,t:1+Math.floor(R()*3),c:Math.round(s.pay*(.015+R()*.03)*(1+s.def*.4)/500)*500});return n}
// Vorkommen: r Rest in Teilen, q Ertrag; ein Ausbau erschließt auch mehr Boden
const RESM=10,resNew=(l,mo=RESM)=>Math.round(digs(l)*DAY*mo),resK=k=>{const m=S.mines[k];return(m.r==null?1:m.r<=0?.15:m.q||1)*(fo('foerd')?1.3:1)},resMo=k=>{const m=S.mines[k];return m.r==null?RESM:m.r/(digs(m.l)*DAY)},probeC=k=>Math.round(price.mine(k)*.12/500)*500;
const mineUse=(k,n)=>{const m=S.mines[k];if(m.r==null)m.r=resNew(m.l);const o=m.r;m.r=Math.max(0,m.r-n);if(o>0&&m.r<=0)emit('toast',MINES[k].n+' ist erschöpft. Suche ein neues Vorkommen.')};
const finds=()=>{const a=()=>Math.round((.85+R()*.2)*20)/20,l=[[14+Math.floor(R()*5),a()-.1],[9+Math.floor(R()*4),a()+.1],[5+Math.floor(R()*3),a()+.35]];return l.map(([m,q])=>({m,q:Math.round(q*20)/20}))};
// Anfragen von Kunden
const rqMax=()=>[0,0,3,4,4,5,5][S.stage];
function newRq(j){const k=pickKu(j),D=KU[k],A=KA[D?.a]||KA.lieb,x=pick([.85,1,1,1.2]),t=D?kuOf(k).t:50,w=pick(['','','','ing',WOODEN.includes(j)?'holz':'',S.stage>3?'top':'']);const id=++S.cx.qn;if(j==='hut'&&!S.built.length)return{id,j,ku:'fam',w:'',lim:limOf(j,'lieb',1.6),pay:JOBS[j].pay,left:9e9,r:S.reg};
 return{id,j,ku:k,w,lim:limOf(j,D?.a||'lieb',x),pay:Math.round(JOBS[j].pay*payF(j)*(D?A.p:.92)*(1+(t-50)/500)*(x<1?1.05:x>1?.97:1)*(S.mode==='hart'?.95:1)*(w==='holz'?1.05:1)/1e3)*1e3,left:DAY*(1.2+R()),r:S.reg}}
function fillRq(n=rqMax()){const q=S.cx.rq=S.cx.rq.filter(r=>!locked(r.j)),o=()=>q.filter(r=>r.r===S.reg);if(S.stage<2)return;
 if(!S.built.length&&!S.sites.some(Boolean)){if(!o().some(r=>r.j==='hut'))q.unshift(newRq('hut'));return}
 for(const j of new Set(wantJobs()))if(S.stage>=JOBS[j].st&&(!JOBS[j].reg||JOBS[j].reg===S.reg)&&!locked(j)&&!o().some(r=>r.j===j))q.push(newRq(j));
 if(!locked('airport')&&S.stage>=5&&!S.built.includes('airport')&&!o().some(r=>r.j==='airport')&&!S.sites.some(s=>s?.j==='airport'))q.unshift(newRq('airport'));
 const J=openJobs().filter(j=>j!=='airport'||S.built.includes('airport'));for(let g=0;o().length<n&&g<30;g++){const j=wantJob();if(J.includes(j)&&o().filter(r=>r.j===j).length<1)q.push(newRq(j))}}
const rqHere=()=>S.cx.rq.map(r=>[r,r.id]).filter(([r])=>r.r===S.reg),rqV=j=>{const f=Math.max(0,S.staff.m-used('crew','m')),v=.35+.4*Math.max(1,Math.min(4,f));return JOBS[j].build/v/(rs('modul')?1.25:1)/(rs('bim')?1.2:1)/(S.mach.kran&&S.staff.k?1.35:1)};
// Passt der Auftrag zur freien Mannschaft und zu dem, was die Fabrik schafft?
const rqAmp=r=>{const N=needOf({j:r.j}),L=Object.keys(N).filter(m=>S.stock[m]-(RES[m]||0)<N[m]);const no=L.filter(m=>!canMake(m));let q=0;for(const m of L)q=Math.max(q,(N[m]-Math.max(0,S.stock[m]-(RES[m]||0)))/rateOf(m));const t=Math.max(rqV(r.j),q);return no.length?['bad','Dir fehlt: '+no.map(m=>MAT[m].n).join(', ')]:t<r.lim*.85?['ok','Gut zu schaffen']:t<r.lim*1.05?['mid','Sportlicher Termin']:['bad','Kaum pünktlich zu schaffen']};
// Baustoffe zukaufen: teuer, dafür sofort auf der Baustelle; nur für die laufende Bauphase
const zukL=s=>{const c={},r={};phases(s).slice(0,phaseNo(s)+1).forEach(p=>{for(const m in p)c[m]=(c[m]||0)+p[m]});for(const m in c){const n=Math.ceil(c[m]-s.got[m]);if(n>0)r[m]=n}return r},zukC=s=>{const l=zukL(s);return Math.round(Object.keys(l).reduce((a,m)=>a+l[m]*Q*MAT[m].w,0)*1.7*(fo('einkauf')?.7:1)/500)*500};
// Monatsplan und Abrechnung
const planOn=()=>!!S.chef&&S.stage>1&&S.built.length>0,planDue=()=>planOn()&&S.cx.pl<S.mon;
const askN=()=>S.chef?S.sites.reduce((a,s)=>a+(s?.ask?1:0),0)+(S.cx.cl.some(c=>c.t<=0)?1:0)+(S.map[S.cx.te?.k]?.k==='b'?1:0)+(S.gp.run?.ask?1:0)+(S.cx.no?1:0)+(S.ev.k?1:0):0,holdT=()=>!!S.chef&&!PZ.on&&(planDue()||askN()>0);
function asks(){const r=[];if(S.chef){
 S.sites.forEach((s,i)=>{if(!s?.ask||!SI[s.ask])return;const D=SI[s.ask];r.push({id:'s'+i,n:D.n,w:`${jobOf(s).n}, ${PHASES[phaseNo(s)]}`,t:D.t,s,o:D.o.map(o=>({n:o.n,c:siCost(s,o),f:siTxt(s,o)}))})});
 const g=S.gp.run;if(g?.ask){const D=GQ[g.ask],q=gpQ(g);r.push({id:'gp',n:D.n,w:GPR[g.k].n,t:D.t,gp:g,o:D.o.map(o=>({n:o.n,c:siCost(q,o),f:siTxt(q,o)}))})}
 const c=S.cx.cl.find(c=>c.t<=0);if(c)r.push({id:'cl',n:'Reklamation',w:`${KU[c.ku]?.n||'Neuer Kunde'}, ${JOBS[c.j].n}`,t:'In den Wänden zeigen sich Risse, und eine Tür klemmt.',o:[{n:'Sauber beheben',c:c.c,f:[['Vertrauen +5','ok']]},{n:'Nachlass anbieten',c:Math.round(c.c*.5/500)*500,f:[['Vertrauen −4','bad']]},{n:'Zurückweisen',c:0,f:[['Vertrauen −18','bad'],['Ruf −8','bad']]}]});
 const m=S.cx.te,b=m&&S.map[m.k];if(b&&MI[m.e]){const D=MI[m.e];r.push({id:'te',n:D.n,w:'Mieter, '+bnC(b),t:D.t,o:D.o.map(o=>({n:o.n,c:miC(b,o),f:miTxt(o)}))})}
 if(S.cx.no){const L=STAGES[S.stage].loan-S.loan,x=noV();r.push({id:'no',n:'Die Kasse ist leer',w:'Deine Bank',t:'Die Rechnungen lassen sich gerade nicht bezahlen. Wir finden eine Lösung.',o:[{n:'Kredit aufnehmen',c:0,no:L<x*.5,f:[[`Bringt ${eur(Math.min(L,x))}`,'ok'],['Kostet Zinsen','bad']]},{n:'Lager räumen',c:0,f:[['Alles Material wird verkauft','bad']]},{n:'Sanierungsplan der Bank',c:0,f:[[`Bringt ${eur(x)}`,'ok'],['Vertrauen −8 bei allen Kunden','bad'],['Ruf −10 %','bad']]}]})}}
 if(S.ev.k)r.push({id:'ev',n:EV[S.ev.k].n,w:EV[S.ev.k].w,t:EV[S.ev.k].t,o:evOpt().map(o=>({n:o.n,c:Math.round(o.c||0),f:[[o.s,'']]}))});
 return r}
const noV=()=>Math.round((wages()+fixC())*3+E0()),bnC=b=>b.old?'Altbau':jobOf(b).n,miC=(b,o)=>o.c?Math.max(500,Math.round(o.c*rentOf(b)*.55/500)*500):0;
const miTxt=o=>{const r=[];if(o.m)r.push([`Miete dauerhaft +${Math.round(o.m*100)} %`,'ok']);if(o.z)r.push([`Zustand ${o.z>0?'+':'−'}${Math.round(Math.abs(o.z)*100)} %`,o.z>0?'ok':'bad']);if(o.w)r.push([o.w>1?`${o.w} Monate keine Miete`:'Ein Monat keine Miete','bad']);if(o.s)r.push(['Zufriedenheit '+plus(o.s),o.s>0?'ok':'bad']);return r.length?r:[[o.c?'Problem gelöst':'Ändert nichts','']]};
function miAns(b,o){const c=miC(b,o);if(c&&!pay(c))return false;if(c)bk('mi',-c);if(o.z)b.c=Math.max(.3,Math.min(1,(b.c??1)+o.z));if(o.w)b.vac=o.w;if(o.m)b.rf=Math.min(1.35,(b.rf||1)+o.m);if(o.s)TR.sat=Math.max(5,Math.min(100,TR.sat+o.s));S.cnt.ev++;return true}
const chefRent=b=>S.chef?.55*(b.vac>0?0:1)*(b.rf||1)*((b.c??1)<.6?.6:1)*(fo('miet')?1.15:1):1;
// Pflege: alle eigenen Häuser unter 80 % auf einmal
const careL=()=>Object.keys(S.map).filter(k=>{const b=S.map[k];return b.k==='b'&&b.own&&!b.old&&(b.c??1)<.8}),careC=()=>careL().reduce((a,k)=>a+renoC(S.map[k]),0);
// Gewinnziel: etwas unter dem Schnitt der letzten drei Monate, mindestens ein Grundbetrag je Stufe
const opA=a=>a.bau+a.gp+a.vk+a.mi-a.ko,nice=n=>{const k=10**Math.max(0,Math.floor(Math.log10(Math.max(1,n)))-1);return Math.round(n/k)*k},goalM=()=>{const h=S.cx.h;return nice(Math.max(E0()*.5,h.length?h.reduce((a,b)=>a+b,0)/h.length*.92:0))},stB=()=>nice(E0()*.25),ziel=()=>S.cx.zi||goalM();
function chefMonth(){const c=S.cx,a=c.a;if(!S.chef)return;
 const run=S.sites.filter(s=>s&&s.p<1&&!s.des),op=opA(a),zi=ziel(),s1=op>=zi&&op>0,s2=a.done.length+run.length+(gpOn()?1:0)>0&&!a.done.some(d=>d[2])&&!run.some(s=>late(s))&&!(gpOn()&&gpLate(S.gp.run)),s3=a.done.length>0&&!a.done.some(d=>d[1]<4)&&!a.cl;
 if(planOn()){const n=s1+s2+s3,pr=n*stB();if(pr)gain(pr);c.r={...a,op,zi,pr,d:S.money-a.m0,s:[+s1,+s2,+s3],mo:(dAt(0)[1]+11)%12};c.st+=n;rep(n*[0,0,1,2,4,8,12][S.stage]);c.h.push(op-a.gp);if(c.h.length>3)c.h.shift()}
 c.zi=goalM();
 c.f='';const F=Object.keys(FO).filter(k=>(!FO[k].if||FO[k].if())&&!c.fo.includes(k));c.fo=[];while(c.fo.length<3&&F.length)c.fo.push(F.splice(Math.floor(R()*F.length),1)[0]);
 for(const k in c.cu){const q=c.cu[k];q.iv=0;if(q.aw&&--q.aw<1){q.t=Math.max(q.t,40);emit('toast',KU[k].n+' fragt wieder bei dir an.')}else if(q.t>50)q.t-=1.2}
 for(const q of c.cl)q.t--;if(c.cl.some(q=>q.t<=0))a.cl=1;
 const own=Object.keys(S.map).filter(k=>S.map[k].k==='b'&&S.map[k].own&&!S.map[k].old);for(const k of own)if(S.map[k].vac>0)S.map[k].vac--;
 if(!c.te&&own.length&&R()<Math.min(.7,.2+.06*own.length)){const k=pick(own),e=pick(Object.keys(MI).filter(e=>!MI[e].if||MI[e].if(S.map[k])));c.te={k,e}}
 if(S.money<1&&(wages()+fixC())>0)c.no=1;c.a=freshA(S.money);c.a.cl=c.cl.some(q=>q.t<=0)?1:0;c.rq=c.rq.filter(r=>r.left>0);fillRq();
 if(!planOn())c.pl=S.mon;fuMonth()}
// Was das Führungsteam von selbst erledigt
function fuMonth(){const c=S.cx;if(fuOn('dis')){c.sh=fuSh();const k=c.fo.find(k=>!FO[k].c&&k!=='spar');if(!c.f&&c.auto)c.f=k||''}
 if(fuOn('haus')){for(const k of careL())if(S.money>renoC(S.map[k])*3)ACT.reno(k)}}
const fuSh=()=>{const r={},L=[...new Set(Object.values(S.cells).filter(q=>PARTS[q.t].use).map(q=>q.t))].filter(t=>ordOf(t)).sort((a,b)=>shNeed(b)-shNeed(a));for(const t of L.slice(0,shMax()))r[t]=1;return r},shNeed=t=>{const o=PARTS[t].out;return Math.max(0,(RES[o]||0)+(gpOn()&&!S.gp.run.pr?gpNeed()[o]||0:0)-S.stock[o])/rateOf(o)};
let fuT=0;function stepChef(dt){if(!S.chef)return;const c=S.cx;flow(dt);if(!S.time)return;
 if(S.stage>1&&(c.rt-=dt)<=0){c.rt=150;if(rqHere().length<rqMax())fillRq(Math.min(rqMax(),rqHere().length+1))}for(const r of c.rq)r.left-=dt;c.rq=c.rq.filter(r=>r.left>0);
 if((fuT+=dt)<3)return;fuT=0;if(c.te&&S.map[c.te.k]?.k!=='b')c.te=null;S.autoTeam=fuOn('dis')?1:0;
 if(fuOn('dis')){for(const s of S.sites)if(s&&s.p<1&&!s.bl){const k=fuFree()[0];if(k)s.bl=k}if(c.pr<0||!S.sites[c.pr]||S.sites[c.pr].p>=1)c.pr=worst()}
 S.sites.forEach((s,i)=>{if(!s||s.p<1||s.des||!FU[s.bl]||!c.ma[s.bl])return;if(s.def&&(s.bl!=='timo'||s.def>1)&&S.money>defC(s))ACT.fixDef(i);ACT.hand(i)});
 if(fuOn('haus')&&c.te&&S.map[c.te.k]){const b=S.map[c.te.k],o=MI[c.te.e].o,i=o.findIndex(o=>miC(b,o)<S.money*.3&&!(o.w||0)&&(o.z||0)>-.08);if(miAns(b,o[i<0?o.length-1:i]))c.te=null}
 if(fuOn('geo'))for(const k in S.mines)if(resMo(k)<1.5&&S.money>probeC(k)*3){if(!S.mines[k].f)ACT.probe(k);if(S.mines[k].f)ACT.find(k+'|1')}
 if(fuOn('ver')){if(S.deals.length<2)S.tend.forEach((t,i)=>{if(!t.bid)ACT.bid(i)});if(SITES.some((s,i)=>S.stage>=s.st&&!S.sites[i])&&spot('b')){const w=wantJobs(),l=rqHere().filter(([r])=>S.stage>=JOBS[r.j].st&&Object.keys(needOf({j:r.j})).every(canMake)).sort((a,b)=>w.includes(b[0].j)-w.includes(a[0].j)||(rqAmp(a[0])[0]==='bad')-(rqAmp(b[0])[0]==='bad')||(b[0].pay-JOBS[b[0].j].sub)/b[0].lim-(a[0].pay-JOBS[a[0].j].sub)/a[0].lim);if(l[0])ACT.req(l[0][1]);else if(S.deals.length)ACT.deal(0)}}}
const slack=s=>s.des?1e8:limit(s)-s.t-fore(s),worst=()=>{let b=-1,v=1e12;S.sites.forEach((s,i)=>{if(s&&s.p<1){const q=slack(s);if(q<v){v=q;b=i}}});return b};
// Einschalten für laufende Firmen
function chefOn(s){s.chef=1;if(s.mode==='ruhe')s.mode='frei';const o=S;S=s;try{s.autoTeam=0;s.care=0;const c=s.cx;if(!c.st&&s.stage>2){c.st=[0,0,0,10,34,80,110][s.stage];c.ok=[0,0,0,4,12,34,50][s.stage]}for(const k in s.mines)s.mines[k].r??=resNew(s.mines[k].l);for(const q of s.sites)if(q&&!q.dn&&q.g==null){chefBegin(q);q.dn=q.p>0?phaseNo(q)+1:0;if(q.lim)q.lim+=q.t}
  c.a=freshA(s.money);c.pl=s.built.length?s.mon-1:s.mon;chefFo();fillRq()}finally{S=o}return s}
const chefFo=()=>{const F=Object.keys(FO).filter(k=>!FO[k].if||FO[k].if());S.cx.fo=[];while(S.cx.fo.length<3)S.cx.fo.push(F.splice(Math.floor(R()*F.length),1)[0])};
Object.assign(ACT,{
 ans(x){const[id,i]=x.split('|'),c=S.cx;if(id[0]==='s'&&id.length===2){const s=S.sites[+id[1]];return!!s?.ask&&siteAns(s,+i)}
  if(id==='gp')return gpAns(+i);
  if(id==='cl'){const q=c.cl.find(c=>c.t<=0);if(!q)return false;const o=asks().find(a=>a.id==='cl').o[i];if(!o||o.c&&!pay(o.c))return false;bk('bau',-o.c);trust(q.ku,[5,-4,-18][i]);if(+i===2)rep(-8);c.cl.splice(c.cl.indexOf(q),1);S.cnt.ev++;return true}
  if(id==='te'){const b=S.map[c.te?.k],o=b&&MI[c.te.e].o[i];if(!b||!o){c.te=null;return true}if(!miAns(b,o))return false;c.te=null;return true}
  if(id==='no'){const L=STAGES[S.stage].loan-S.loan,v=noV();if(+i===0){const a=Math.min(L,v);if(a<v*.5)return false;S.loan+=a;S.money+=a}else if(+i===1){let g=0;for(const m in MAT)g+=sell(m,S.stock[m])}else{S.money+=v;for(const k in KU)if(c.cu[k])trust(k,-8);rep(-S.rep*.1)}c.no=S.money<1?1:0;return true}
  if(id==='ev')return evDo(+i);return false},
 focus(k){const c=S.cx;if(c.fo.includes(k))c.f=c.f===k?'':k},
 shift(t){const c=S.cx;if(c.sh[t])delete c.sh[t];else if(shN()<shMax())c.sh[t]=1},
 planGo(){const c=S.cx,k=c.f;if(!planDue())return;if(k&&!pay(foC(k))){c.f='';return emit('toast','Dafür fehlt Geld: '+eur(foC(k)))}c.pl=S.mon;c.r=null;
  if(k==='ueber')mood(-12);if(k==='spar')mood(-8);if(k==='prae')mood(18);if(k==='schul'){mood(8);for(const p of S.ppl)p.x=Math.min(5,p.x+.5)}if(k==='werb'){fillRq(rqMax()+2);rep(6*S.stage)}if(k==='kund')for(const q in KU)if(kuSt(q)<=S.stage)trust(q,6);if(k==='sorg')for(const s of S.sites)if(s&&s.p<1)s.g=Math.min(100,(s.g??60)+6);if(k==='miet')TR.sat=Math.min(100,TR.sat+5)},
 prio(i){S.cx.pr=S.cx.pr===+i?-1:+i},
 mv(x){const[i,k]=x.split('|'),s=S.sites[i];if(!s||s.p>=1||!S.mach[k])return;const kr=k==='kran';if(s.mach[k]){s.mach[k]=0;if(kr)s.crew.k=0;return}if(kr&&!S.staff.k)return emit('toast','Der Kran braucht einen Kranführer. Stell ihn unter „Firma“, „Team“ ein.');
  if(used('mach',k)>=S.mach[k]||kr&&used('crew','k')>=S.staff.k){const o=S.sites.find(o=>o&&o!==s&&o.p<1&&o.mach[k]);if(!o)return;o.mach[k]=0;if(kr)o.crew.k=0}s.mach[k]=1;if(kr)s.crew.k=1},
 lead(x){const[i,k]=x.split('|'),s=S.sites[i];if(!s)return;if(!k){delete s.bl;return}if(!S.cx.ma[k]||FU[k].r!=='bau')return;if(s.bl!==k&&fuJobs(k)>=fuCap(k)){const o=S.sites.find(o=>o&&o!==s&&o.bl===k);if(o)delete o.bl}s.bl=k;if(s.ask&&s.p<1)siteAns(s,fuPick(s))},
 fuIn(k){if(FU[k]&&!S.cx.ma[k]&&S.stage>2&&fuN()<fuMax()&&pay(fuFee(k))){S.cx.ma[k]={x:0};if(FU[k].r==='dis'){S.autoTeam=1;team()}}},
 fuOut(k){delete S.cx.ma[k];for(const s of S.sites)if(s?.bl===k)delete s.bl;S.autoTeam=fuOn('dis')?1:0},
 req(x){const[i,k]=at2(x),r=S.cx.rq.find(r=>r.id===+i);if(!r)return emit('toast','Diese Anfrage ist abgelaufen.');if(begin(r.j,r.pay,r.w,k,null,r))S.cx.rq.splice(S.cx.rq.indexOf(r),1)},
 more(){const c=moreC();if(S.stage>1&&pay(c)){const w=wantJobs();S.cx.rq=S.cx.rq.filter(r=>r.r!==S.reg||w.includes(r.j)||r.j==='airport'||!S.built.length);fillRq()}},
 zuk(i){const s=S.sites[i];if(!s||s.p>=1)return;const l=zukL(s),c=zukC(s);if(!c||!pay(c))return;bk('bau',-c);for(const m in l){s.got[m]+=l[m];const b=S.trucks.filter(t=>t.tgt==='s'+i&&t.m===m);if(b.length)for(const t of b)t.sell=0}},
 kuIn(k){const c=kuOf(k);if(!kuIv()&&!c.aw&&pay(kuC())){c.iv=1;trust(k,8)}},
 probe(k){const m=S.mines[k];if(m&&!m.f&&pay(probeC(k)))m.f=finds()},
 find(x){const[k,i]=x.split('|'),m=S.mines[k],f=m?.f?.[i];if(!f)return;m.r=Math.round(Math.max(0,m.r||0)*.5+resNew(m.l,f.m));m.q=f.q;delete m.f},
 careAll(){const c=careC();if(c&&S.money>=c)for(const k of careL())ACT.reno(k)},
 chefT(){if(S.chef){S.chef=0;S.autoTeam=1;if(S.mode==='frei')S.mode='ruhe';for(const s of S.sites)if(s)s.ask='';if(S.gp.run)S.gp.run.ask=''}else if(CHEFM.includes(S.mode)||S.mode==='ruhe')chefOn(S)}});
const moreC=()=>Math.round(E0()*.25),kuC=()=>Math.round(E0()*.3),kuIv=()=>Object.values(S.cx.cu).some(c=>c.iv);
// Etappen: zusätzliche Ziele, die nur mit diesem Spielprinzip gelten
const OKN=()=>S.cx.ok,MST=()=>S.cx.st,ETC={2:{0:[['Pünktlich übergeben',OKN,2]],1:[['Monatssterne',MST,3]],3:[['Kunden ab 60 Vertrauen',()=>kuN(60),1]]},
 3:{0:[['Führungskräfte',fuN,1]],2:[['Kunden ab 65 Vertrauen',()=>kuN(65),2]],4:[['Pünktlich übergeben',OKN,12]],5:[['Monatssterne',MST,24]]},
 4:{1:[['Führungskräfte',fuN,3]],4:[['Kunden ab 70 Vertrauen',()=>kuN(70),3]],7:[['Monatssterne',MST,60]]},
 5:{2:[['Pünktlich übergeben',OKN,50]],5:[['Kunden ab 75 Vertrauen',()=>kuN(75),5]],7:[['Monatssterne',MST,110]]},6:{3:[['Kunden ab 80 Vertrauen',()=>kuN(80),6]],7:[['Monatssterne',MST,150]]}};
Object.assign(HINT,{Pünktlich:'Halte den Termin ein, der bei jeder Baustelle steht.',Monatssterne:'Bis zu drei Sterne im Monat: Gewinnziel, Termine und zufriedene Kunden.',Kunden:'Das Vertrauen siehst du unter „Aufträge“, „Kunden“.',Führungskräfte:'Du stellst sie unter „Firma“, „Führung“ ein.'});
AREA.kun={n:'Stammkunden ab 75 Vertrauen',go:'job|kun',w:8,if:()=>!!S.chef,v:()=>[kuN(75),Object.keys(KU).length]};
// Spielstände prüfen
function cleanC(f,o,N,I){f.chef=o.chef&&(CHEFM.includes(f.mode))?1:0;if(o.chef==null&&f.mode==='frei')f.mode='ruhe';const x=o.cx||{},c=f.cx,K=(O,k)=>typeof k==='string'&&Object.hasOwn(O,k)?k:'',arr=a=>Array.isArray(a)?a:[],Z=(v,d,a,b)=>v!=null&&Number.isFinite(+v)?Math.max(a,Math.min(b,+v)):d;
 c.pl=Math.floor(Z(x.pl,-1,-1,1e6));c.f=K(FO,x.f);c.fo=arr(x.fo).filter(k=>K(FO,k)).slice(0,3);for(const k in x.sh||{})if(K(PARTS,k)&&PARTS[k].use)c.sh[k]=1;c.pr=Math.floor(Z(x.pr,-1,-1,SITES.length-1));c.rt=N(x.rt,60,600);c.zi=N(x.zi,0,1e13);c.h=arr(x.h).slice(-3).map(v=>Z(v,0,-1e13,1e13));c.no=x.no?1:0;c.auto=x.auto?1:0;
 for(const k in KU){const q=x.cu?.[k];if(q)c.cu[k]={t:N(q.t,50,100),aw:I(q.aw,0,12),n:I(q.n,0,1e5),iv:q.iv?1:0}}
 for(const k in FU){const q=x.ma?.[k];if(q&&Object.keys(c.ma).length<8)c.ma[k]={x:N(q.x,0,5)}}
 c.rq=arr(x.rq).filter(r=>r&&K(JOBS,r.j)&&Object.hasOwn(REG,r.r)).slice(0,24).map((r,i)=>({id:i+1,j:r.j,ku:K(KU,r.ku)||'neu',w:K(WISH,r.w),lim:Math.max(DAYS,N(r.lim,600,1e5)),pay:N(r.pay,JOBS[r.j].pay),left:N(r.left,300,9e9),r:r.r}));c.qn=c.rq.length;
 c.cl=arr(x.cl).filter(r=>r&&K(JOBS,r.j)).slice(0,4).map(r=>({j:r.j,ku:K(KU,r.ku)||'neu',t:Math.floor(Z(r.t,1,-99,12)),c:N(r.c)}));if(x.te&&K(MI,x.te.e)&&typeof x.te.k==='string')c.te={k:x.te.k,e:x.te.e};
 const A=a=>{const r=freshA();for(const k of['m0','bau','gp','vk','mi','ko'])r[k]=Z(a?.[k],0,-1e13,1e13);for(const k of['tm','wet','dz','cl'])r[k]=N(a?.[k]);for(const m in MAT)if(a?.w?.[m])r.w[m]=N(a.w[m]);r.done=arr(a?.done).filter(d=>Array.isArray(d)&&K(JOBS,d[0])).slice(0,40).map(d=>[d[0],Math.max(1,I(d[1],3,5)),d[2]?1:0]);return r};
 c.a=A(x.a);if(x.r)c.r={...A(x.r),op:Z(x.r.op,0,-1e13,1e13),zi:N(x.r.zi),pr:N(x.r.pr),d:Z(x.r.d,0,-1e13,1e13),s:[0,1,2].map(i=>x.r.s?.[i]?1:0),mo:I(x.r.mo,0,11)};for(const k of['st','ok','n'])c[k]=I(x[k],0,1e6);c.ls=arr(x.ls).filter(k=>K(SI,k)).slice(-12)}
function cleanSC(r,s,N,I){if(s.g==null&&s.lim==null&&s.dn==null)return;r.g=N(s.g,60,100);r.r=N(s.r,0,1);r.dn=I(s.dn,0,4);r.dz=N(s.dz,0,1e5);r.vf=Math.max(.5,N(s.vf,1,3));if(typeof s.ask==='string'&&Object.hasOwn(SI,s.ask))r.ask=s.ask;if(typeof s.bl==='string'&&Object.hasOwn(FU,s.bl))r.bl=s.bl;if(typeof s.ku==='string'&&(Object.hasOwn(KU,s.ku)||s.ku==='neu'))r.ku=s.ku;if(s.lim)r.lim=N(s.lim,600,1e6)}
