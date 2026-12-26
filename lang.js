// Sprache: Texte entstehen auf Deutsch und werden beim Anzeigen übersetzt.
// Im Schlüssel steht # für eine Zahl und @ für einen bekannten Namen. $1 und &1 greifen gezielt auf Zahl und Name zu.
let LANG='de',NRE=null,STAT=null;const TC=new Map(),MISS=new Set(),ENN={},EN={};
function setLang(l){PREF.lang=LANG=l==='en'?'en':'de';LOC=LANG==='en'?'en-GB':'de-DE';TC.clear();document.documentElement.lang=LANG;
 if(!STAT){STAT=[];for(const e of document.querySelectorAll('.fig:not(.firm) span,#cam button,#no3d,#hud,#hud button,#shot button,#mini>div>button,[aria-label]')){if(e.hasAttribute('aria-label'))STAT.push([e,'aria-label',e.getAttribute('aria-label')]);else if(!e.children.length)STAT.push([e,'',e.textContent])}}
 for(const[e,a,t]of STAT)a?e.setAttribute(a,tr(t)):e.textContent=tr(t)}
const NUM=/[−-]?\d(?:[\d.,]*\d)?(?: (?:Mio\.|Mrd\.))?(?: €)?/g;
const numEN=n=>{const m=/^([−-]?)(.*?)( Mio\.| Mrd\.)?( €)?$/.exec(n);let v=m[2];if(/^\d{1,3}(\.\d{3})+$/.test(v))v=v.replace(/\./g,',');else v=v.replace(/,(\d{1,2})$/,'.$1');return m[1]+(m[4]?'€':'')+v+(m[3]===' Mio.'?'m':m[3]?'bn':'')};
const fill=(p,ns,ts)=>{let i=0,j=0;return p.replace(/\$\d|&\d|[#@]/g,c=>c==='#'?ns[i++]??'':c==='@'?ts[j++]??'':c[0]==='$'?ns[c[1]-1]??'':ts[c[1]-1]??'')};
function trOne(s){const ns=[];const k=s.replace(NUM,n=>{ns.push(numEN(n));return'#'});if(Object.hasOwn(EN,k))return fill(EN[k],ns,[]);
 const ts=[],q=k.replace(NRE,n=>{ts.push(ENN[n]);return'@'});if(Object.hasOwn(EN,q))return fill(EN[q],ns,ts);return/\p{L}/u.test(q)?null:fill(q,ns,ts)}
const upc=(s,r)=>/^\p{Lu}/u.test(s)?r.replace(/^\p{Ll}/u,c=>c.toUpperCase()):r;
function part(s){const r=trOne(s);if(r!==null)return r;if(s.endsWith(':')){const e=part(s.slice(0,-1));return e===null?e:e+':'}for(const[re,d]of[[/(?<!Mio|Mrd)\. /,'. '],[': ',': '],[', ',', '],[' → ',' → '],[' + ',' + ']]){const a=s.split(re);if(a.length<2)continue;
  const o=a.map((x,i)=>{let e=d==='. '&&i<a.length-1?part(x+'.')?.replace(/\.$/,'')??null:null;e??=part(x);return e===null?e:d==='. '?upc(x,e):e});if(!o.includes(null))return o.join(d)}return null}
function tr(s){if(LANG==='de'||!s)return s;if(TC.has(s))return TC.get(s);const m=/^(\s*)([\s\S]*?)(\s*)$/.exec(s);if(!m[2])return s;let r=part(m[2]);if(r===null){if(/\p{L}/u.test(m[2]))MISS.add(m[2]);r=m[2]}else r=upc(m[2],r);r=m[1]+r+m[3];if(TC.size>4000)TC.clear();TC.set(s,r);return r}
function trTree(n){if(LANG==='de')return;for(const c of n.childNodes)if(c.nodeType===3)c.data=tr(c.data);else if(c.nodeType===1&&c.getAttribute('translate')!=='no'){for(const a of['aria-label','placeholder'])if(c.hasAttribute(a))c.setAttribute(a,tr(c.getAttribute(a)));trTree(c)}}
const rd=(o,t)=>{for(const l of t.trim().split('\n')){const i=l.indexOf('|');o[l.slice(0,i)]=l.slice(i+1)}};
rd(ENN,`Geologische Karten|geological maps
Selbstfahrende LKW|self-driving trucks
Digitaler Zwilling|digital twin
Energiequartiere|energy districts
Digitale Baustelle|digital building site
Carbonbeton|carbon concrete
Wasserstoffantrieb|hydrogen drive
Wartungsfreie Maschinen|maintenance-free machines
Klimaneutrale Stadt|climate-neutral city
Weltlogistik|world logistics
Ammonit|ammonite
Trilobit|trilobite
Farnabdruck|fern imprint
Haizahn|shark tooth
Bernstein|amber
Mammutzahn|mammoth tusk
Tonkrug|clay jug
Silbertaler|silver coin
Römische Münze|Roman coin
Siegelring|signet ring
Schatzkiste|treasure chest
Kleine Krone|small crown
Spitzhacke|pickaxe
Wagenrad|cartwheel
Grubenlampe|miner's lamp
Zahnrad|gear wheel
Dampfkessel|steam boiler
Grubenlok|mine locomotive
Bergkristall|rock crystal
Katzengold|fool's gold
Amethyst|amethyst
Malachit|malachite
Goldklumpen|gold nugget
Rohdiamant|rough diamond
Fossilien|fossils
Schätze|treasures
Alte Technik|old machinery
Kristalle|crystals
Holz|wood
Lehm|clay
Stein|stone
Sand|sand
Kohle|coal
Eisenerz|iron ore
Kupferkonzentrat|copper concentrate
Bretter|planks
Ziegel|bricks
Beton|concrete
Stahl|steel
Stahlträger|steel beams
Glas|glass
Zement|cement
Dämmung|insulation
Fenster|windows
Bauschutt|rubble
Rohre|pipes
Kabel|cables
Forst|forest
Lehmgrube|clay pit
Steinbruch|quarry
Eisenmine|iron mine
Kohlemine|coal mine
Sandgrube|sand pit
Kupfermine|copper mine
Hütte|cabin
Doppelgarage|double garage
Wohnhaus|house
Lagerhalle|warehouse
Bürogebäude|office building
Schule|school
Hochhaus|tower
Brücke|bridge
Krankenhaus|hospital
Stadion|stadium
Bauernhof|farm
Zoo|zoo
Weltkonzern|Global corporation
Flughafen|airport
Freizeitpark|theme park
Windpark|wind farm
Feuerwache|fire station
Museum|museum
Fernsehturm|TV tower
Haltestelle|bus stop
Denkmal|monument
Tunnel|tunnel
Staudamm|dam
Maurerkolonne|bricklaying crew
Kranführer|crane operator
Ingenieurteam|engineering team
Bagger|excavator
Betonpumpe|concrete pump
Turmdrehkran|tower crane
Solarfeld|solar field
Windrad|wind turbine
Kohlekraftwerk|coal plant
Bahnhof|station
Hafen|harbour
Rohstoffhändler|raw materials dealer
Handwerksbetrieb|trade business
Bauunternehmen|construction company
Baukonzern|construction group
Infrastrukturkonzern|infrastructure group
Förderband|conveyor
Lagerausgabe|storage out
Lagereingang|storage in
Verteiler|splitter
Filter|filter
Roboterarm|robot arm
Aufzug|lift
Sägewerk|sawmill
Ziegelofen|brick kiln
Betonmischer|concrete mixer
Recycler|recycler
Schmelzofen|smelter
Metallpresse|metal press
Glasofen|glass furnace
Zementwerk|cement works
Fasermühle|fibre mill
Fensterbau|window maker
Kabelwerk|cable works
Rohrwalzwerk|pipe mill
Heimattal|Home Valley
Küste|Coast
Gebirge|Mountains
Großstadt|Metropolis
Bessere Reifen|better tyres
Moderne Fördertechnik|modern mining
Winterbau|winter building
Präzisionsmaschinen|precision machines
Baustoffrecycling|materials recycling
Robotik|robotics
Vorausschauende Wartung|predictive maintenance
Leichtbau-Auflieger|lightweight trailers
Neue Solar- und Windtechnik|new solar and wind technology
Sparsame Antriebe|efficient drives
Zweites Hallengeschoss|second factory floor
Modulbau|modular building
Grüner Beton|green concrete
Digitale Angebotsplanung|digital bidding
Smarte Gebäude|smart buildings
Spedition|haulage firm
Betonwerk|concrete plant
Immobilienfirma|property company
Stahlknappheit|steel shortage
Zinsanstieg|interest rate rise
Bauboom|building boom
Flaute|slump
Freies Spiel|Free play
Kampagne|Campaign
Schwer|Hard
Unbegrenztes Geld|Unlimited money
Szenario: Die Altstadt|Scenario: The Old Town
Szenario: Sauberer Strom|Scenario: Clean Power
Szenario: Nach der Flut|Scenario: After the Flood
Kran|crane
LKW|trucks
Wohnungen|flats
Büros|offices
Läden|shops
Satteldach|pitched roof
Flachdach|flat roof
Gründach|green roof
Fundament|foundation
Rohbau|shell
Dach|roof
Ausbau|interior
Zug|train
Schiff|ship
Viktor Krall Bau|Viktor Krall Bau
Pfeilerwerk|Pfeilerwerk
Granitus|Granitus`);
rd(EN,`# % mehr Geld je Auftrag, zufriedenere Einwohner|# % more money per job, happier residents
Dauer # Monate|takes # months
Dauer # Monat|takes # month
# % mehr Miete|# % more rent
# % mehr, wenn das @ mindestens den halben Bau begleitet|# % more if the @ works on at least half the build
# % verkaufen|Sell # %
# % verkauft, Kurs #|# % sold, share price #
# % weniger Zeit, dafür # % statt # % Bonus|# % less time, but # % bonus instead of # %
# % zurückkaufen|Buy back # %
# Arbeitsplätze|# jobs
# Schulplätze|# school places
Freizeit für # Einwohner|leisure for # residents
Versorgung für # Einwohner|care for # residents
# Baumängel gefunden.|# defects found.
Ein Baumangel gefunden.|One defect found.
Bei Übergabe mit Mängeln gibt es weniger Geld und nur halben Ruf.|Handing over with defects means less money and only half the renown.
# Einwohner|# residents
# Konkurrenten|# competitors
Entscheidung in #:#|decision in #:#
endet in #:#|ends in #:#
# Personen.|# people.
Bedienen einen @ im Wechsel.|They take turns operating a @.
Beschleunigt den Bau um #×.|Speeds up building by #×.
Bis zu # % mehr Geld für den Auftrag.|Up to # % more money for the job.
# im Monat|# a month
# im Einsatz|# at work
# Plätze|# places
# Solarfelder|# solar fields
# Windräder|# wind turbines
# Kohlekraftwerke|# coal plants
# Stück|# pieces
# Stück @|# @
je Stück #|# each
# Wohnplätze|homes for #
# h # min|# h # min
# kW|# kW
# s|# s
# m³|# m³
# t|# t
# m³ @|# m³ @
# t @|# t @
# vorhanden|# built
Verschleiß # %|wear # %
pausiert, Lager halb voll|paused, storage half full
wartet auf Material|waiting for material
läuft|running
kein Strom|no power
# m³ im Monat für #|# m³ a month for #
# t im Monat für #|# t a month for #
# Stück im Monat für #|# pieces a month for #
# % über Normalpreis|# % above normal price
# Monate|# months
# Monat|# month
Noch #:#|#:# left
noch # Monate|# months left
noch # Monat|# month left
noch # Monate. Im Lager|# months left. In storage
Noch # Monate.|# months left.
Noch # Monat.|# month left.
Im Lager|In storage
# m³ pro Sekunde auf normalem Boden|# m³ per second on normal ground
# t pro Sekunde auf normalem Boden|# t per second on normal ground
Marktpreis # je m³|market price # per m³
Marktpreis # je t|market price # per t
Marktpreis # je Stück|market price # each
je m³ #|# per m³
je t #|# per t
# von #|# of #
# von # Stück|# of # pieces
# von # Stück @|# of # @
# von # m³|# of # m³
# von # m³ @|# of # m³ @
# von # t|# of # t
# von # t @|# of # t @
# von # m³ warten auf Abholung|# of # m³ waiting for pickup
# von # t warten auf Abholung|# of # t waiting for pickup
Belohnung #|reward #
# × # Felder|# × # tiles
# Teile|# parts
danach # × #|then # × #
# → # Einheiten je Fahrt für alle @|# → # units per trip for all @
noch #:# verfügbar|available for #:#
@ #|@ #
# m³ @ pro Sekunde|# m³ @ per second
# t @ pro Sekunde|# t @ per second
Boden # %|ground # %
@ (# Stück)|@ (# pieces)
@ (# m³)|@ (# m³)
@ (# t)|@ (# t)
@ ab Stufe #|@ from level #
@ alle # s|@ every # s
bis # Einheiten|up to # units
# % über Marktpreis|# % above market price
Nächste Ankunft in # s|next arrival in # s
@ bringen das Material, dein Team baut.|@ bring the material, your team builds.
Übergib die @, sobald sie fertig ist.|Hand over the @ as soon as it is finished.
@ doppelt so schnell.|@ twice as fast.
@ und @ #× so schnell.|@ and @ #× as fast.
@ und @ doppelt so schnell, braucht @.|@ and @ twice as fast, needs a @.
@ fahren # % schneller|@ drive # % faster
@ fahren je Stufe # % schneller, dazu Fremdaufträge.|@ drive # % faster per level, plus outside jobs.
Gewinn # im Monat je Stufe|profit # a month per level
@ für die Fabrik|@ for the factory
@ wird zu @|@ becomes @
@ ist fertig.|@ is finished.
Übergib oder vermiete das Gebäude unter „Aufträge“.|Hand over or rent out the building under “Jobs”.
@ laden # % mehr|@ carry # % more
@ statt @|@ instead of @
# % höhere Auftragssumme|# % higher contract price
@ und @ für die Fabrik|@ and @ for the factory
@ und Träger sind sehr teuer|@ and beams are very expensive
@ und Träger sind sehr teuer.|@ and beams are very expensive.
Noch etwa # Monate|about # months left
Noch etwa # Monat|about # month left
Jan|Jan
Feb|Feb
März|Mar
Apr|Apr
Mai|May
Juni|June
Juli|July
Aug|Aug
Sep|Sep
Okt|Oct
Nov|Nov
Dez|Dec
Jahr #|year #
# Uhr|#:00
Regen|rain
Schnee|snow
Erfahrung # von #|experience # of #
Laune # %|mood # %
Stufe #|level #
Stufe # von #|level # of #
# h # min gespielt|# h # min played
ohne Geldlimit|no money limit
@.|@.
Er wächst mit jeder Stufe.|It grows with every level.
Aufträge und Baustoffe bringen weniger|Jobs and materials earn less
Aufträge und Baustoffe bringen weniger.|Jobs and materials earn less.
Kreditzinsen sind doppelt so hoch|Loan interest is twice as high
Kreditzinsen sind doppelt so hoch.|Loan interest is twice as high.
Neue Ausschreibungen bringen # % mehr|New tenders pay # % more
Neue Ausschreibungen bringen # % mehr.|New tenders pay # % more.
Ab # Einwohnern wichtig|matters from # residents
Abbau|Mining
Abbau # % schneller|mining # % faster
Abholen|Collect
Abreißen #|Demolish #
Wirklich abreißen?|Really demolish?
Wirklich löschen?|Really delete?
Wirklich umziehen?|Really move?
Acht Kapitel mit Figuren, Zielen und Belohnungen.|Eight chapters with characters, goals and rewards.
Alles #|All #
Alles ist freigeschaltet, nichts kostet Geld.|Everything is unlocked, nothing costs money.
Ohne Bestenliste.|No leaderboard.
Altbau|Old building
Altbauten zum Kauf|Old buildings for sale
Alter Charme|Old Charm
Andere Regionen|other regions
Angebote|Offers
Angebote für #|Bids for #
Annehmen|Accept
Anpacken|Lend a hand
Arbeit|Work
Architekt|Architect
Aufgabe des Tages|Task of the day
Aufgabe für @ #|Task for truck #
Aufgaben|Goals
Aufnehmen #|Borrow #
Aufsteigen für #|Level up for #
Aufstieg|Level up
Aufstieg möglich|Level up available
Auftrag #|contract #
Bonus noch #:#|bonus for #:#
fertig gebaut|finished
Überschuss #|surplus #
Ruf +#|renown +#
Auftrag abbrechen|Cancel job
Auftrag suchen|Find a job
Aufträge|Jobs
Aus|Off
Aus dem Netz|from the grid
Ausbauen #|Upgrade #
Auslastung # %, @-Tempo # %|usage # %, truck speed # %
Ausschreibungen|Tenders
Ausschreibungen gibt es ab Stufe #, @.|Tenders start at level #, @.
Auswählen|Select
Auto-Verkauf|Auto-sell
Auto-Verkauf nur bei mindestens normalem Preis|Auto-sell only at normal price or better
Automatik|Automatic
Automatik beliefert zuerst die Baustellen und holt danach Rohstoffe, die im Lager knapp sind.|Automatic supplies the building sites first, then fetches raw materials that are low in storage.
Automatisch|Automatic
Bahn & @|Rail & harbour
Bahn und @|Rail and harbour
Bandtempo|Conveyor speed
Bau deine Fabrikhalle.|Build your factory hall.
Verarbeitetes Material ist viel mehr wert als Rohstoffe.|Processed material is worth far more than raw materials.
Bau im Zeitraffer|Build in time-lapse
Bauaufträge gibt es ab Stufe #, @.|Building jobs start at level #, @.
Baubeginn|Start of work
Baue # Gebäude|Build # buildings
Baue # Gebäude fertig|Finish # buildings
Baue dein erstes Gebäude|Build your first building
Baue den @|Build the @
Baue den @.|Build the @.
Baue ein @.|Build a @.
Baue eine @.|Build a @.
Baue einen eigenen Entwurf|Build your own design
Baue in deinem Tempo bis zum @ und darüber hinaus.|Build at your own pace up to the @ and beyond.
Baue zwei Brücken und ein @ in # Monaten.|Build two bridges and a @ in # months.
Bauen|Build
Bauen #|Build #
Bauherren zahlen # % mehr, Vorkommen sind mager.|Clients pay # % more, deposits are poor.
Baukosten ohne Material|Building cost without material
Baumaschinen gibt es ab Stufe #, @.|Construction machines start at level #, @.
Bauplan #|Blueprint #
Baupläne|Blueprints
Baustellen|Building sites
Baustellen # % schneller|building sites # % faster
Baut die nächsten # Felder nach einem festen Muster|Builds the next # tiles in a fixed pattern
Bautempo #× mit #× @|Building speed #× with #× @
Bautempo #×|Building speed #×
Behalten für #|Keep for #
Du zahlst die Abschläge zurück und bekommst # Miete im Monat.|You pay back the instalments and receive # rent a month.
Behalten|Keep
Beim Abriss entsteht @, den der @ zu @ macht.|Demolition leaves rubble, which the recycler turns into concrete.
Beliebt|Popular
Belohnung # und Ruf +#|Reward # and renown +#
Bereich markieren|Mark area
Bereich speichern|Save area
Besitze #|Own #
Besitze # Mietobjekte|Own # rental buildings
Besonders schnell|extra fast
Bessere Chancen bei Ausschreibungen|better chances in tenders
Bestand|In stock
Bestes Minispiel|Best mini-game
Betrieb|Company
Bewegt Teile weiter|Moves parts along
Bieten|Bid
Bis # kW|up to # kW
je nach Wind.|depending on wind.
nur bei Tag|daytime only
wenig bei Regen.|little in rain.
Höchstens #|at most #
verbrennt bis zu # t @ pro Minute.|burns up to # t @ per minute.
Bis Stufe # ist der Strom für deine Fabrik kostenlos.|Up to level # power for your factory is free.
Ab Stufe # bezahlst du Netzstrom oder erzeugst ihn selbst.|From level # you pay for grid power or make your own.
Bis zum nächsten Quartal # Monate.|# months to the next quarter.
Bis zum nächsten Quartal # Monat.|# month to the next quarter.
Die Aktionäre erwarten # % Wachstum im Quartal|Shareholders expect # % growth per quarter
Bisher|So far
Blau|Blue
Boden|ground
Braucht @|Needs @
Bring die Stadt auf # Einwohner.|Grow the town to # residents.
Bringt Teile zum @ an gleicher Stelle im anderen Geschoss|Takes parts to the @ in the same spot on the other floor
Bringt bis zu # % Baufortschritt auf einer Baustelle, wenn Material da ist.|Adds up to # % progress on a building site if material is there.
Börse|Stock market
Börsenglocke|Opening Bell
Chance etwa # %|chance about # %
Code hier einfügen|Paste code here
Code kopieren|Copy code
Code laden|Load code
Das @ braucht einen Platz.|The @ needs a place.
Bau dein Lager.|Build your storage.
Das Team verteilt sich selbst auf die Baustellen.|The team spreads itself across the sites.
Das braucht die Stadt|What the town needs
Das günstigste Angebot gewinnt.|The cheapest bid wins.
Dein Ruf verbessert die Chance.|Your renown improves your chance.
Unter Kosten kannst du nicht bieten.|You cannot bid below cost.
Dein Angebot ist abgegeben.|Your bid is in.
Dein Labor ist frei.|Your lab is free.
Es arbeitet immer an einem Thema.|It works on one topic at a time.
Der @ fährt von selbst los.|The truck sets off by itself.
Mit #×, #× oder #× oben spulst du die Zeit vor.|Use #×, #× or #× at the top to speed up time.
Der Börsengang ist ab Stufe # möglich.|You can go public from level #.
Der Markt ist ruhig.|The market is calm.
Der Platzhirsch.|The top dog.
Wert #|value #
Der Überschuss ist die Auftragssumme abzüglich Planung und Subunternehmern.|The surplus is the contract price minus planning and subcontractors.
Dein Material kommt aus dem Lager.|Your material comes from storage.
Deutsch|Deutsch
Die Fabrikhalle gibt es ab Stufe #, @.|The factory hall starts at level #, @.
Die Preise schwanken laufend.|Prices change all the time.
Große Mengen drücken den Preis.|Large amounts push the price down.
Mit Auto-Verkauf bleibt das Lager halb voll.|Auto-sell keeps storage half full.
Die Zeit ist abgelaufen.|Time is up.
Du kannst weiterspielen oder neu beginnen.|You can keep playing or start again.
Dieses Material läuft geradeaus, alles andere zur Seite|This material goes straight on, everything else to the side
Doppelte Hallenfläche|twice the factory floor space
Drehen|Rotate
Du bezahlst den Bau selbst, dafür gehört dir das Gebäude, und du kassierst die Miete.|You pay for the build yourself, but you own the building and collect the rent.
Du bist hier|You are here
Du brauchst gerade keinen Strom aus dem Netz.|You need no grid power right now.
Du hast die höchste Stufe erreicht.|You have reached the highest level.
Du lieferst jeden Monat eine feste Menge zu einem festen Preis über dem Markt.|You deliver a fixed amount every month at a fixed price above market.
Fehlt sie am Monatsende, zahlst du # % Strafe.|If it is missing at the end of the month, you pay a # % penalty.
Du startest mit wenig Geld und viel freiem Gelände.|You start with little money and plenty of open land.
Du teilst das Team unter „Aufträge“ selbst ein.|You assign the team yourself under “Jobs”.
Du verkaufst Anteile und bekommst sofort viel Geld.|You sell shares and get a lot of money at once.
Dafür erwarten die Aktionäre jedes Quartal # % Wachstum und Dividende|In return, shareholders expect # % growth and a dividend every quarter
Du vermietest noch nichts.|You are not renting anything out yet.
Behalte fertige Bauten oder kaufe einen Altbau.|Keep finished buildings or buy an old one.
Dunkler Streifen|Dark stripe
Eigene Entwürfe gibt es ab Stufe #, @.|Your own designs start at level #, @.
Eigenes @|Own @
Eigenes Bürohaus|Own office block
Eigenes Gebäude|Own building
Eigenes Geschäftshaus|Own shop building
Ein Tag und eine Nacht im Spiel stehen für einen Monat.|One day and night in the game stand for one month.
Ein alter Bau in schlechtem Zustand.|An old building in poor condition.
Nach der Sanierung ist er viel mehr wert.|After renovation it is worth far more.
Eine Eilfahrt gegen Bezahlung.|A paid express run.
Eine fertige Linie holt Material aus dem Lager, verarbeitet es und bringt es zurück.|A ready-made line takes material from storage, processes it and brings it back.
Baustoffe für offene Baustellen bleiben reserviert.|Materials for open sites stay reserved.
Einnahmen|Income
Einnahmen je Monat|Income per month
Einsetzen #|Place #
Einstellungen|Settings
Einsätze beim Anpacken|Times you lent a hand
Einteilung|Assignment
Energie|Power
Energiepark|Energy park
Energiepark ab Stufe #|Energy park from level #
English|English
Entfernen|Remove
Entlastet den Verkehr|eases traffic
Entwerfen|Design
Entwickelt sich gerade zu # %.|Heading towards # %.
Zufriedene Einwohner zahlen mehr Miete|Happy residents pay more rent
#×|#×
Erdgeschoss|Ground floor
Obergeschoss|Upper floor
Erfolg|Achievement
Erste Million|First Million
Ganz oben|At the Top
Kleinstadt|Small Town
Richtfest|Topping Out
Serienbau|Mass Production
Startbahn frei|Cleared for Take-off
Vermieter|Landlord
Übernahme|Takeover
Erster Euro|First Euro
Expansion|Expansion
Genie|Genius
Milliardär|Billionaire
Ruhige Hand|Steady Hand
Stadtbauer|City Builder
Tüftler|Tinkerer
Erfolge|Achievements
Erforsche # Technologien|Research # technologies
Erforsche alles|Research everything
Erforscht|Researched
Ergebnis|Result
Erkunde dein Viertel zu Fuß|Explore your district on foot
Erreiche Stufe #|Reach level #
Erster @|first @
Erzeuge # kW ohne @, in # Monaten.|Produce # kW without coal within # months.
Eröffne eine zweite Region|Open a second region
Eröffnen #|Open #
Fabrik|Factory
Fabrik braucht # % weniger Strom|factory uses # % less power
Fabrikhalle|Factory hall
Fabrikmaschinen # % schneller|factory machines # % faster
Farbe|Colour
Fassade|Facade
Fertig|Done
Fertig in #:#|Done in #:#
Feste Aufträge|Fixed jobs
Finanzen|Finances
Firma|Company
Firma gründen|Found a company
Firmenname|Company name
Firmensitz|Head office
Firmenwert|Company value
Firmenwert #|Company value #
Forschung|Research
Forschung gibt es ab Stufe #, @.|Research starts at level #, @.
Fotomodus|Photo mode
Freizeit|Leisure
Fördert auf einen Schlag viel Rohstoff in einer deiner Abbaustellen.|Digs up a lot of raw material at once in one of your mines.
Führt unter bis zu vier Feldern hindurch zum nächsten @ in gleicher Richtung|Runs under up to four tiles to the next tunnel in the same direction
Für @ brauchst du @.|For @ you need @.
Kauf die @.|Buy the @.
Gebaute Gebäude|Buildings finished
Gebrauchter Kipper|Used tipper
# von # im Fuhrpark|# of # in your fleet
Gebäude|Buildings
Gebühren und Zulassungen|Fees and permits
Geh an die Börse|Go public
Gehört dir|Yours
Gehört dir und ist vermietet.|Yours and rented out.
Gehört dem Bauherrn.|Belongs to the client.
Gelb|Yellow
Geld, Gebäude, Betrieb und Beteiligungen minus Schulden|Money, buildings, operations and holdings minus debt
Gerade keine Baustelle.|No building site right now.
Gerade keine offen.|None open right now.
Neue kommen laufend.|New ones arrive all the time.
Gerade keine.|None right now.
Neue Angebote kommen laufend.|New offers arrive all the time.
Geschafft|Done
Gespeichert in diesem Browser auf Platz #, alle fünf Sekunden.|Saved in this browser in slot #, every five seconds.
Löschst du die Browserdaten, ist der Stand weg.|If you clear your browser data, the save is gone.
Mit dem Code sicherst du ihn.|The code lets you back it up.
Gesperrt|Locked
Gespielt|Played
Graben|Dig
Grafik|Graphics
Grafikstufe|Graphics level
Greift Teile von hinten und legt sie zwei Felder weiter ab|Grabs parts from behind and puts them down two tiles ahead
Großzügig|Generous
Großzügige Löhne kosten # % mehr und halten die Laune hoch.|Generous wages cost # % more and keep spirits high.
Bei schlechter Laune kündigen Leute.|Unhappy people quit.
Grundstück wählen|Choose a plot
Größere Ladefläche|Bigger truck bed
Grün|Green
Gründen #|Found #
Gut gemacht! Unter „Bauen“ legst du Straßen und Parks an, unter „Stadt“ siehst du, was den Einwohnern fehlt.|Well done! Under “Build” you lay roads and parks, under “Town” you see what residents need.
Halle|Hall
Halle betreten|Enter hall
Heller Streifen|Light stripe
Hier beginnt deine Firma.|Your company starts here.
Hier bauen|Build here
Hier erscheint der Code|The code appears here
Hilf selbst mit.|Lend a hand yourself.
Je besser du bist, desto größer der Bonus.|The better you are, the bigger the bonus.
Nächster Einsatz in # s.|Next go in # s.
Hoch|High
Holt dieses Material aus dem Lager|Takes this material from storage
Höhere Löhne, knappere Aufträge und mehr Krisen.|Higher wages, tighter jobs and more crises.
Jana Berg, Bauleiterin|Jana Berg, site manager
Je Stufe # % mehr Miete.|# % more rent per level.
Jede Region hat eigenes Gelände, Lager, Fabrik und Aufträge.|Every region has its own land, storage, factory and jobs.
Während du weg bist, ruhen die Baustellen dort, und du bekommst # % der Miete.|While you are away its sites pause and you receive # % of the rent.
Jetzt fehlt ein @, der das @ vom @ ins Lager fährt.|Now you need a truck to take the wood from the forest to storage.
Jetzt warten #|Service now #
Kapitel # geschafft.|Chapter # complete.
Hol dir die Belohnung unter „Firma“, „Aufgaben“.|Collect your reward under “Company”, “Goals”.
Kapitel # von #|Chapter # of #
Kapitel #|Chapter #
Das Angebot|The Offer
Das erste @|The First Roof
Der Bürgermeister|The Mayor
Ein leeres Gelände|An Empty Field
Hoch hinaus|Reaching High
Klassenzimmer|Classrooms
Krall schläft nicht|Krall Never Sleeps
Tor zur Welt|Gateway to the World
Karte|Map
Kauf zuerst @, Lager und einen @.|First buy a forest, storage and a truck.
Danach ist alles Weitere frei.|After that everything else is open.
Kauf zuerst den @.|First buy the forest.
Er liefert @, deinen ersten Rohstoff.|It gives you wood, your first raw material.
Kaufe einen Konkurrenten|Buy a competitor
Kaufe und saniere sechs Altbauten in # Monaten.|Buy and renovate six old buildings in # months.
Kaufen #|Buy #
Kaufpreis #|Price #
Kein Platz frei|No space free
Keine Baustelle frei|No site free
Konkurrenten|Competitors
Konzern|Group
Kraftwerke|Power plants
Kredit|Loan
Kreditzinsen|loan interest
Lackierung|Paint
Laden|Load
Lager|Storage
Lass die Last los, wenn sie über dem Ziel schwebt.|Let go of the load when it hangs over the target.
Laufend|Active
Laufend im Monat|Running costs per month
Leer|Empty
Leitende Mitarbeiter|Key staff
Liefert je Stufe # m³ @ im Monat ins Lager.|Delivers # m³ @ a month to storage per level.
Lieferverträge gibt es ab Stufe #, @.|Supply contracts start at level #, @.
Linien|Lines
Linien pausieren, wenn das Lager halb voll ist|Pause lines when storage is half full
Links|Left
Rechts|Right
Logistik|Logistics
Logo|Logo
Logo berg|Mountain logo
Logo blitz|Lightning logo
Logo haus|House logo
Logo kran|Crane logo
Logo stein|Brick logo
Logo turm|Tower logo
Los|Go
Loslassen|Let go
Loslaufen|Start walking
Lärm|Noise
Löhne|wages
Löhne zurzeit|Wages at the moment
# im Monat.|# a month.
Löschen|Delete
Marktlage|Market
Maschinen|Machines
Maschinen jeden Monat automatisch warten|Service machines automatically every month
Maschinen verschleißen halb so schnell|machines wear half as fast
Material wählen|Choose material
Medizin|Health
Meister|Master
Miete|rent
Miete # im Monat|rent # a month
Zustand # %|condition # %
Miete im Monat|Rent per month
Mieteinnahmen|Rental income
Minen und Fabrik stören die Einwohner|Mines and factory disturb residents
Mit @|With @
Mittel|Medium
Monat|month
Musik|Music
Nach jeder Bauphase kommt eine Abschlagszahlung, davon gehen Planung und Subunternehmer ab.|After each building phase you receive an instalment, minus planning and subcontractors.
# % gibt es bei der Übergabe.|# % is paid at handover.
Nach zwei Monaten Spielzeit siehst du hier deine Entwicklung.|After two months of play you will see your progress here.
Nachbessern #|Fix #
Netzstrom|grid power
Neues Spiel|New game
Niedrig|Low
Niedrig läuft auch auf älteren Handys|Low also runs on older phones
Nimm deinen ersten Bauauftrag an|Take your first building job
die @.|the @.
Nimmt alles ins Lager auf|Takes everything into storage
Noch keine Baupläne gespeichert.|No blueprints saved yet.
Noch nicht an der Börse|Not public yet
Noch nicht gebaut.|Not built yet.
Hier entstehen @, @ und alles Weitere.|This is where @, @ and everything else are made.
Ohne Lager können @ nichts abladen.|Without storage, trucks cannot unload.
Normal|Normal
Nur @|Only @
Nur Baustellen|Sites only
Nutzung|Use
Nächste Stufe|Next level
Sie bringt @, @, @, @, @, @, den @ und eine dritte Baustelle.|It brings @, @, @, @, @, @, the @ and a third site.
Sie bringt Eisen, @, @, @, @, eigene Energie, den @ und eine zweite Baustelle.|It brings iron, @, @, @, @, your own power, the @ and a second site.
Sie bringt Kupfer, @, @, zwei weitere Baustellen und Großprojekte bis zum @.|It brings copper, @, @, two more sites and major projects up to the @.
Sie bringt die Fabrikhalle, @, @, Personal und die erste Baustelle.|It brings the factory hall, @, @, staff and the first site.
Offen|Open
Ohne Streifen|No stripe
Olaf Steen, Bürgermeister|Olaf Steen, mayor
Viktor Krall, Konkurrent|Viktor Krall, competitor
Online|Online
Online sichern geht nur, wenn du das Spiel angemeldet auf claude.ai öffnest.|Online saving only works when you open the game signed in on claude.ai.
Orange|Orange
Panne, noch # s.|Breakdown, # s left.
Panne|Breakdown
Wartet am Lager|Waiting at storage
Park|Park
Park entfernen|Remove park
Parks|Parks
Parks machen die Einwohner zufriedener.|Parks make residents happier.
Personal gibt es ab Stufe #, @.|Staff start at level #, @.
Platz #|Slot #
Platz für #|Room for #
Platz für # Einheiten je Material|Room for # units per material
danach #|then #
Rahmen in dieser Stufe #|Limit at this level #
# % Zinsen im Jahr|# % interest a year
Regen und Winter bremsen den Bau nicht mehr|rain and winter no longer slow building
Regionen|Regions
Reiche Vorkommen an @, Erz und @.|Rich deposits of @, ore and @.
Hier gibt es @ und Staudämme.|Tunnels and dams are built here.
Rot|Red
Ruf|Renown
Kasse|Cash
Rundgang|Walking tour
Sammle # Ruf|Earn # renown
Saniere einen Altbau|Renovate an old building
Sanieren #|Renovate #
Sanierte Altbauten|Old buildings renovated
Schaffe # Einsätze unter „Anpacken“|Finish # tasks under “Lend a hand”
Schaffe ein Minispiel mit # %|Finish a mini-game with # %
Schneller #|Faster #
Schulden|debt
Schulen #|Train #
Selbst einteilen|Assign myself
Sie verkaufen große Mengen in andere Regionen zu besseren Preisen.|They sell large amounts to other regions at better prices.
Ein Viertel des Lagers bleibt immer liegen.|A quarter of your storage is always kept.
Sofort reparieren #|Repair now #
Sonne|Sun
Wind|Wind
Sonne und Wind liefern # % mehr|sun and wind deliver # % more
Sparsam|Frugal
Speichere einen Teil deiner Halle und setze ihn beliebig oft wieder ein.|Save part of your hall and place it again as often as you like.
Spiel|Game
Spielart|Game mode
Spielstand aus Code laden|Load a save from a code
Spielstand-Code|Save code
Spielstände|Saved games
Sprache|Language
Stadt|Town
Stark bei Brücken und Hallen.|Strong in bridges and halls.
Vorsichtig und günstig.|Cautious and cheap.
Statistik|Statistics
Stell eine @ ein.|Hire a @.
Ohne sie baust du nur mit #-fachem Tempo.|Without one you build at only #× speed.
Stell eine fertige Linie für @ auf.|Set up a ready-made line for @.
Sie holt @ aus dem Lager und bringt @ zurück.|It takes @ from storage and brings back @.
Stell jetzt die Linie für @ auf.|Now set up the line for @.
Stockwerke|Storeys
Stockwerke, Fassade und @ selbst wählen|Choose storeys, facade and roof yourself
Stoppe den Zeiger im grünen Bereich, fünfmal.|Stop the pointer in the green zone, five times.
Straße|Road
Straße entfernen|Remove road
Straßennetz erweitern|Extend the road network
Freies Grundstück|Empty plot
Summe|Total
Szenario geschafft!|Scenario complete!
Szenario geschafft! Du kannst weiterspielen.|Scenario complete! You can keep playing.
pausiert|paused
Lager halb voll|storage half full
Pause|Pause
Normales Tempo|Normal speed
Doppeltes Tempo|Double speed
Vierfaches Tempo|Four times speed
Achtfaches Tempo|Eight times speed
Team|Team
Teil wählen und ins Raster setzen.|Choose a part and place it on the grid.
Bänder ziehst du mit gedrückter Maus oder dem Finger, Taste R dreht.|Drag conveyors with the mouse or your finger, R rotates.
Entfernen erstattet den vollen Preis.|Removing refunds the full price.
Mit „Auswählen“ verschiebst du die Halle.|Use “Select” to move the hall.
Tilgen|Repay
Tilgen #|Repay #
Tippe auf der Karte auf Lager, Fabrik, Firmensitz oder eine Abbaustelle und wähle „Versetzen“.|On the map, tap storage, factory, head office or a mine and choose “Move”.
Tippe auf der Karte auf ein Gebäude, um hinzufahren.|Tap a building on the map to go there.
Jede Abbaustelle fördert, bis ihr Vorrat voll ist.|Every mine produces until its stockpile is full.
Tochterfirmen|Subsidiaries
Tochterfirmen und Übernahmen gibt es ab Stufe #, @.|Subsidiaries and takeovers start at level #, @.
Ton aus|Sound off
Ton an|Sound on
Tutorial # von #|Tutorial # of #
Tutorial ausschalten|Turn tutorial off
Tutorial einschalten|Turn tutorial on
Umziehen|Move there
Unbegrenzt|Unlimited
Unterschreiben|Sign
Unterwegs|on the way
Verbrauch der Fabrik|Factory consumption
Verkauf|Sales
Verkauf dein @.|Sell your @.
Die Preise schwanken, grün heißt über dem Normalpreis.|Prices change, green means above normal.
Verkauf insgesamt # m³ oder Tonnen und steig zum @ auf.|Sell # m³ or tonnes in total and level up to @.
Auto-Verkauf nimmt dir Arbeit ab.|Auto-sell saves you work.
Verkaufe # m³ oder Tonnen|Sell # m³ or tonnes
Verkaufe # m³ oder Tonnen Rohstoffe.|Sell # m³ or tonnes of raw materials.
Verkaufe Rohstoffe|Sell raw materials
Verkaufen #|Sell #
Verkauft, m³ und Tonnen|Sold, m³ and tonnes
Verkaufte Menge|Amount sold
Verkehr|Traffic
Verschlissene Maschinen laufen langsamer.|Worn machines run slower.
Schlechteste|Worst
# %|# %
Versetzen|Move
Versetzen #|Move #
Versorgung für #|care for #
Verteilt Teile auf alle freien Seiten|Spreads parts to all free sides
Verträge|Contracts
Viel @ und Wind.|Lots of @ and wind.
Hier entstehen Windparks, der @ zahlt mehr.|Wind farms are built here and the harbour pays more.
Violett|Purple
Vom ersten Baumstamm zum eigenen @.|From the first log to your own @.
Wartung|Maintenance
Was fehlt, schreibt die Stadt öfter aus und bezahlt bis zu # % mehr.|Whatever is missing is put out to tender more often and pays up to # % more.
Was nicht mehr passt, verkauft der @ direkt.|What no longer fits is sold directly by the truck.
Weiche den Hindernissen aus.|Avoid the obstacles.
Tippe links oder rechts.|Tap left or right.
Weiterer @|another @
Weiterspielen|Continue
Werde @, Stufe #.|Become a @, level #.
Werkgrund|Werkgrund
Werkgrund Bau|Werkgrund Bau
Werte als Tabelle|Values as a table
Wird gerade gebraucht|needed right now
Wähle etwas aus und tippe auf ein helles Feld der Karte.|Choose something and tap a bright tile on the map.
Gebäude brauchen eine Straße daneben.|Buildings need a road next to them.
@ nehmen immer den kürzesten Weg.|Trucks always take the shortest route.
Zeig mir|Show me
Zeigen|Show
Zuerst laufen Sonne und Wind, dann @.|Sun and wind run first, then @.
Was fehlt, kommt für # je kWh aus dem Netz.|Anything missing comes from the grid at # per kWh.
Zufriedenheit # %|Satisfaction # %
Zugesagt|Confirmed
Zum Aufstieg|To level up
Zum Beispiel Nordbau|For example Northbuild
Zum Startbildschirm|To the start screen
Zurück|Back
Zurück zur Übersicht|Back to overview
Zustand|Condition
ab Stufe #|from level #
ansehen|look
erst erforschen|research first
erstattet|refunds
fehlt|missing
fertig|finished
@ fertig|@ finished
fließt|flowing
gut|good
wenig|low
höchstens # mit dieser Fassade|at most # with this facade
nach rechts|to the right
nach links|to the left
nach unten|down
nach oben|up
Übergeben|Hand over
Restzahlung #|final payment #
Übergib oder vermiete dein erstes Gebäude.|Hand over or rent out your first building.
Übernehmen #|Take over #
Übernimm einen Konkurrenten.|Take over a competitor.
Überschuss # vor Material|surplus # before material
Überspringen|Skip
„Die Kinder fahren jeden Morgen zwei Stunden. Bitte bauen Sie uns eine @.“|“The children travel two hours every morning. Please build us a @.”
„Ein @. Davon habe ich mein Leben lang geträumt.“|“A @. I have dreamed of that all my life.”
„Ein eigenes @ und eine @. Danach nimmt dich die Stadt ernst.“|“Your own @ and a @. After that the town will take you seriously.”
„Nett, Ihre kleine Firma. Bei Ausschreibungen haben Sie gegen mich keine Chance.“|“Sweet little company you have. You stand no chance against me in tenders.”
„Sie haben mir drei Großprojekte weggenommen. Reden wir über einen Verkauf. Meinen.“|“You have taken three major projects from me. Let us talk about a sale. Mine.”
„Uns fehlen @. Bringen Sie Leben in den Ort, und ich vergesse das nicht.“|“We are short of @. Bring life to this place and I will not forget it.”
„Vom Holzplatz zum @. Diese Stadt trägt Ihre Handschrift.“|“From the timber yard to the @. This town bears your signature.”
„Willkommen! Ich habe viele Firmen gründen sehen. Die besten fingen mit @ an.“|“Welcome! I have seen many companies start. The best ones began with @.”
Die Löhne sind nicht gedeckt, dein Personal arbeitet nicht.|Wages are not covered, your staff are not working.
Verkaufe Material im Lager.|Sell material in storage.
Du kannst zum @ aufsteigen.|You can level up to @.
Öffne „Firma“.|Open “Company”.
Verkaufe Rohstoffe im Lager: # von # m³ oder Tonnen.|Sell raw materials in storage: # of # m³ or tonnes.
Spare # für den Aufstieg zum @.|Save # to level up to @.
Öffne die Fabrik und stelle dein erstes @ auf.|Open the factory and set up your first @.
Am schnellsten geht es mit „Fertige Linie“.|A ready-made line under “Lines” is quickest.
Nimm unter „Aufträge“ ein Projekt an oder gib ein Angebot ab.|Accept a project under “Jobs” or place a bid.
Es fehlen # m³ @.|# m³ @ missing.
Es fehlen # t @.|# t @ missing.
Es fehlen # Stück @.|# @ missing.
Dafür brauchst du noch eine Produktionslinie.|You still need a production line for that.
Stelle unter „Firma“ eine @ ein.|Hire a @ under “Company”.
Allein baust du nur mit #-fachem Tempo.|Alone you build at only #× speed.
Nächste Stufe @|Next level @
Ruf # von #|renown # of #
Gebühr #.|fee #.
Endziel|Final goal
@ übergeben|@ handed over
Dein @ ist eröffnet.|Your @ is open.
Du hast das Endziel erreicht!|You have reached the final goal!
eine kleine Firma aus der Nachbarschaft|a small local company
Ausschreibung @ verloren an eine kleine Firma aus der Nachbarschaft.|Tender for @ lost to a small local company.
Bauplatz|building site
Bauplatz #|Building site #
@ vermietet|@ rented out
# pro Monat|# a month
Frei|free
Bonuszeit abgelaufen|bonus time is over
Eröffnen und vermieten|Open and rent out
Für die nächste Bauphase fehlen #.|# missing for the next building phase.
Keine Straßenverbindung zum Lager.|No road connection to storage.
Stau|jammed
Für Bauherren gebaut|Built for clients
Miete dort|Rent there
Hinreisen|Travel there
Ziehe in der Halle ein Rechteck auf.|Drag a rectangle in the hall.
Tippe in der Halle auf das Feld oben links.|Tap the top left tile in the hall.
Alle gebaut|All built
Lädt|loading
Lädt ab|unloading
Fährt zurück|returning
Voll ausgebaut|Fully upgraded
Erledigt|Done
Dieser Browser erlaubt kein Speichern.|This browser does not allow saving.
Eigenes Projekt|Own project
du bezahlst jede Bauphase selbst|you pay for each phase yourself
Bauleiter|Site manager
Einen Bauleiter gibt es ab Stufe #, @.|Site managers start at level #, @.
Er nimmt dir Routine ab.|They take routine work off your hands.
Gehalt|Pay
# im Monat, sobald er mindestens eine Aufgabe hat.|# a month once they have at least one task.
Fertige Bauten übergeben|Hand over finished buildings
Baumängel lässt er vorher beheben|has defects fixed first
Feste Aufträge annehmen|Accept fixed jobs
Nur wenn du das Material hast oder herstellst|only if you have or make the material
Angebote abgeben|Place bids
Bietet auf jede offene Ausschreibung|bids on every open tender
Eigene Gebäude sanieren|Renovate own buildings
Sobald der Zustand unter # % fällt|as soon as condition drops below # %
An|On
Für den Bauleiter fehlt Geld.|No money for the site manager.
Er macht Pause.|They are taking a break.
Busse nehmen Autos von der Straße.|Buses take cars off the road.
Busse nehmen Autos von der Straße|Buses take cars off the road
Stau und Auslastung sinken.|Jams and road usage go down.
Macht die Einwohner stolz und bringt jeden Monat etwas Ruf.|Makes residents proud and brings a little renown every month.
Straßen, Parks und mehr|roads, parks and more
Tippe auf das, was weg soll.|Tap what should go.
Hier fehlt eine Straße daneben.|There is no road next to this tile.
Feuerschutz|Fire safety
Feuerschutz für # Einwohner|fire safety for # residents
Schutz für # Einwohner|cover for # residents
Haltestellen|Bus stops
Tief #|low #
Hoch #|high #
Vermächtnis|Legacy
Du kannst neu anfangen und einen dauerhaften Vorteil mitnehmen.|You can start again and take a permanent advantage with you.
Diese Firma endet damit, deine Erfolge bleiben.|This company ends, your achievements stay.
Danach kannst du eine neue Firma mit einem dauerhaften Vorteil gründen.|After that you can found a new company with a permanent advantage.
Wählen|Choose
Sicher?|Sure?
Deine neue Firma startet mit|Your new company starts with
Erbe|Inheritance
Handwerk|Craftsmanship
Guter Name|Good Name
Bergmannsglück|Miner's Luck
# mehr Startgeld|# more starting money
# % mehr Geld je Auftrag|# % more money per job
Diplomat|Diplomat
Triff # Entscheidungen|Make # decisions
Weitblick|Far View
Alle einsteigen|All Aboard
Baue # Haltestellen|Build # bus stops
Gründe eine zweite Firma mit Vermächtnis|Found a second company with a legacy
Entscheidung|Decision
noch #:#|#:# left
Später entscheiden|Decide later
Ansehen|View
# für #|# for #
Fund in der Baugrube|Find in the Pit
Der @ ist auf alte Mauern gestoßen.|The excavator has hit old walls.
Das @ möchte sie untersuchen.|The museum would like to examine them.
Grabung bezahlen|Pay for the dig
Einfach weiterbauen|Just keep building
Ruf #|renown #
Das Team will mehr Geld|The Team Wants More Money
Die Leute arbeiten viel und bitten um eine Prämie.|People are working hard and ask for a bonus.
Prämie zahlen|Pay the bonus
Laune +#|mood +#
Laune #|mood #
Ablehnen|Decline
Stadtfest|Town Festival
Wir feiern im Sommer.|We are celebrating this summer.
Hilft Ihre Firma mit einer Spende?|Will your company help with a donation?
Spenden|Donate
Zufriedenheit +#|satisfaction +#
Absagen|Say no
Nichts passiert|nothing happens
Besuch auf der Baustelle|Visitors on Site
Eine Schulklasse möchte sehen, wie ein Haus entsteht.|A school class would like to see how a house is built.
Einladen|Invite them
Riskantes Geschäft|Risky Deal
Unbekannte Investorin|Unknown investor
Ein Grundstück vor der Stadt könnte bald Bauland werden.|A plot outside town could soon become building land.
Sicher ist das nicht.|It is not certain.
Einsteigen|Join in
# % Chance auf das #-Fache|# % chance of # times the stake
Das Grundstück ist Bauland geworden.|The plot has become building land.
Du bekommst #|You receive #
Das Grundstück bleibt Wiese.|The plot stays a meadow.
Der Einsatz ist verloren.|Your stake is lost.
Sturmschaden|Storm Damage
Der Sturm hat Dächer deiner Mietshäuser beschädigt.|The storm has damaged roofs of your rental buildings.
Sofort reparieren|Repair now
Alle Gebäude bleiben in Schuss|all buildings stay in shape
Später|Later
Zustand aller eigenen Gebäude # %|condition of all your buildings # %
Unter vier Augen|In Private
Sie halten sich bei der nächsten Ausschreibung zurück, ich zeige mich erkenntlich.|Hold back in the next tender and I will show my gratitude.
Geld annehmen|Take the money
Du bekommst Geld|you receive money
Der Stadt melden|Report it to the town
Feuer!|Fire!
In deinem Viertel brennt es, und eine @ fehlt.|Your district is on fire and there is no fire station.
Löschzug aus der Nachbarstadt|Fire crew from the next town
Der Schaden bleibt klein|damage stays small
Selbst löschen|Put it out yourself
Restposten|Clearance Sale
Baustoffhändler|Materials dealer
Mein Lager muss leer werden.|My storage has to go.
Halber Preis, nur heute.|Half price, today only.
Kaufen|Buy
Baumesse|Construction Fair
Auf der Messe treffen wir viele Bauherren.|We meet many clients at the fair.
Ein Stand ist aber teuer.|But a stand is expensive.
Stand buchen|Book a stand
Drei neue Ausschreibungen|three new tenders
Zu Hause bleiben|Stay at home
Etappen|Milestones
Etappe geschafft|Milestone reached
Nach der letzten Etappe darfst du den @ bauen.|After the last milestone you may build the @.
Der @ braucht zuerst alle Etappen dieser Stufe.|The @ needs all milestones of this level first.
Erst alle Etappen|Milestones first
Erfüllte Lieferungen|Deliveries made
@ bauen|build: @
Eigenen Entwurf bauen|build your own design
Erste Baustellen|First Sites
Eingespieltes Team|A Practised Team
Der erste Mieter|The First Tenant
@ und @|@ and @
Eigene Energie|Your Own Power
Ein richtiger Ort|A Proper Town
Großes Vertrauen|Great Trust
Stadtplaner|Town Planner
Skyline|Skyline
Neue Horizonte|New Horizons
Versorger|Provider
Konzernzentrale|Group Headquarters
Lebensadern|Lifelines
Vier Regionen|Four Regions
Wahrzeichen|Landmarks
Marktführer|Market Leader
Genehmigung für den @|Permit for the @
Gebäude fertigstellen|finish buildings
Maurerkolonnen|bricklaying crews
Forschungen|research topics
Eigene Gebäude vermieten|rent out own buildings
Altbauten sanieren|renovate old buildings
Abbaustellen|mines
Sonne und Wind in kW|sun and wind in kW
Einwohner|residents
Zufriedenheit in %|satisfaction in %
Lieferungen aus Verträgen|contract deliveries
Gebäude außerhalb der Heimat|buildings outside Home Valley
Ausbaustufen der Tochterfirmen|subsidiary levels
Mieteinnahmen im Monat|rental income per month
Übernommene Konkurrenten|competitors taken over
Endziel erreicht.|Final goal reached.
Baue dein Viertel weiter aus.|Keep expanding your district.
Du hast die Kampagne geschafft.|You have completed the campaign.
Die Stadt gehört zu dir.|This town is yours.
Bau zuerst eine Forschung ab|Research first
Als App installieren|Install as an app
Online sichern|Save online
Auf diesem Platz liegt online schon eine andere Firma.|There is already another company online in this slot.
Tippe noch einmal, um sie zu ersetzen.|Tap again to replace it.
gesichert am|saved on
Online gesichert|Saved online
Online gesichert.|Saved online.
In Bestenliste eintragen|Enter the leaderboard
Du stehst in der Bestenliste.|You are on the leaderboard.
Bestenliste nach Firmenwert|Leaderboard by company value
Der Online-Speicher ist voll.|Online storage is full.
Das hat gerade nicht geklappt.|That did not work just now.
Dein Stand im Browser ist sicher.|Your save in this browser is safe.
Sichere diesen Spielstand online und lade ihn auf einem anderen Gerät über den Startbildschirm.|Save this game online and load it on another device from the start screen.
Dieser Stand lässt sich nicht laden.|This save cannot be loaded.
Alle drei Plätze sind belegt.|All three slots are taken.
Lösche zuerst einen Spielstand.|Delete a save first.
Geladen auf Platz #.|Loaded into slot #.
Dieser Code ist ungültig oder stammt aus Version # oder älter.|This code is invalid or comes from version # or older.
Dein Stand aus Version # passt nicht zu den neuen Preisen.|Your save from version # does not fit the new prices.
Er bleibt in diesem Browser gespeichert.|It stays saved in this browser.
Alten Code kopieren|Copy old code
Hier bauen?|Build here?
Tippe auf helle Felder.|Tap bright tiles.
Tippe auf ein helles Feld.|Tap a bright tile.
Tippe auf ein Feld.|Tap a tile.
Grün ist besonders ergiebig.|Green is especially rich.
Tippe auf eine Straße oder einen Park.|Tap a road or a park.
Bestätigen|Confirm
Guter Platz|Good spot
Abbrechen|Cancel
Dafür fehlt Geld|Not enough money
Straßen müssen an eine Straße anschließen.|Roads must connect to a road.
Dieses Feld ist belegt.|This tile is taken.
Hier geht das nicht.|That does not work here.
Das Grundstück muss frei sein und an einer Straße liegen.|The plot must be free and next to a road.
Kein freies Grundstück an einer Straße.|No free plot next to a road.
Bau unter „Bauen“ zuerst eine Straße.|Build a road first under “Build”.
Ausschreibung @ verloren an @.|Tender for @ lost to @.
Bauplan gespeichert.|Blueprint saved.
Das ging daneben.|That went wrong.
In einer Minute kannst du es wieder versuchen.|You can try again in a minute.
Die Aktionäre sind enttäuscht.|Shareholders are disappointed.
Kurs und Ruf sinken.|Share price and renown fall.
Die Marktlage hat sich beruhigt.|The market has calmed down.
Eilauftrag|Urgent job
Fünf Minuten Zeit zum Annehmen.|Five minutes to accept.
Eilfahrt geschafft|Express run complete
Hier ist nicht genug Platz für den Bauplan.|Not enough space here for the blueprint.
In diesem Bereich steht nichts.|There is nothing in this area.
Kein Platz für eine ganze Linie.|No space for a whole line.
Entferne zuerst etwas.|Remove something first.
Liefervertrag erfüllt|Supply contract fulfilled
Neue Stufe|New level
@ # steht # Sekunden.|Truck # stopped for # seconds.
Quartal über den Erwartungen.|Quarter above expectations.
Der Kurs steigt.|The share price rises.
Bau und @ sind langsamer|building and trucks are slower
Windräder laufen besser.|wind turbines run better.
Willkommen|Welcome
Zuschlag|Tender won
@ für #|@ for #
@ verkauft @ für #|@ sells @ for #
@ abgenommen|@ approved
@ fehlt für den Liefervertrag.|@ missing for the supply contract.
Vertragsstrafe #|Penalty #
@ ist gerade sehr gefragt.|@ is in high demand right now.
Der Preis steigt stark.|The price is rising sharply.
# m³ zusätzlich gefördert|# m³ extra mined
# t zusätzlich gefördert|# t extra mined
@ gehört jetzt dir.|@ is now yours.
Höchstens acht Baupläne.|Eight blueprints at most.
Markiere zuerst einen Bereich in der Halle.|Mark an area in the hall first.
Baufortschritt +# %|building progress +# %
@ ist fertig|@ is finished
Das Spiel wird geladen …|Loading the game …
Rundgang beenden|End tour
Foto machen|Take photo
Schließen|Close
Nach links drehen|Turn left
Nach rechts drehen|Turn right
Vorwärts|Forward
Rückwärts|Back
Karte nach links drehen|Rotate map left
Karte nach rechts drehen|Rotate map right
Näher heran|Zoom in
Weiter weg|Zoom out
Spieltempo|Game speed
Untermenü|Submenu
Hauptmenü|Main menu
Fabrikhalle mit Raster|Factory hall with grid
#D-Karte mit Abbaustellen, Lager, Fabrik und Baustellen|#D map with mines, storage, factory and building sites
Die #D-Karte kann in diesem Browser nicht angezeigt werden.|The #D map cannot be shown in this browser.
Über die Menüs lässt sich das Spiel trotzdem bedienen.|You can still play using the menus.`);
rd(ENN,`Materiallabor|materials lab
Kipper|tipper truck
Fahrmischer|mixer truck
Tieflader|low loader
E-LKW|electric truck
Aufstocken|extra floor
Solardach|solar roof
Balkone|balconies
Flohmarkt|flea market
Weihnachtsmarkt|Christmas market
Feuerwerk|fireworks
Konzert|concert
Lichterfest|festival of lights
Einfach|basic
Gut|good
Spitze|top`);
rd(EN,`Säule|Pillar
Wand|Wall
Tür|Door
Bett|Bed
Küche|Kitchen
Bad|Bathroom
Tisch|Table
Sofa|Sofa
Fernseher|TV
Schreibtisch|Desk
Regal|Shelf
Auslage|Display
Lampe|Lamp
Pflanze|Plant
Holzboden|Wood floor
Teppich|Carpet
Fliesen|Tiles
Chefschreibtisch|Executive desk
Zimmerpalme|Potted palm
Kaffeebar|Coffee bar
Besuchersofa|Visitor sofa
Planungstisch|Planning table
Fachbibliothek|Technical library
Stadtmodell|City model
Weltkarte|World map
Aquarium|Aquarium
Flipper|Pinball machine
Goldener Kran|Golden crane
Konzertflügel|Grand piano
Erste Bretter|First planks
Um die Ecke|Around the corner
Doppelt gebrannt|Double fired
Gut gemischt|Well mixed
Unter der Straße|Under the road
Stahl nach Maß|Steel to measure
Schlangenlinie|Serpentine
Bunte Mischung|Mixed bag
Über die Mauer|Over the wall
Glasklar|Crystal clear
Freie Sicht|Clear view
Ein Ausgang für alle|One exit for all
Steinreich|Rich in stone
Aus Alt mach Neu|Old into new
Halbe-halbe|Fifty-fifty
Zwei Wege für Stahl|Two ways for steel
Dreifach verkabelt|Triple wired
Kreuzung|Crossroads
Drei auf einem Band|Three on one belt
Das Meisterstück|The masterpiece
Leute|People
Feste|Festivals
Die ersten Bewohner lernst du ab Stufe # kennen|You meet the first residents from level #
Feste gibt es ab Stufe #|Festivals unlock at level #
Stände im Park|Stalls in the park
braucht einen Park|needs a park
Nur im Dezember|Only in December
im Dezember|in December
Über der ganzen Stadt|Above the whole city
Große Bühne mit Lichtshow|Big stage with a light show
braucht @ oder @|needs @ or @
Leuchtende Laternen steigen auf|Glowing lanterns rise into the sky
braucht zwei beleuchtete Wahrzeichen|needs two illuminated landmarks
Wahrzeichen beleuchten|Illuminate landmarks
@ und @ kannst du nachts anstrahlen.|@ and @ can be lit up at night.
Qualität|Quality
Rätsel|Puzzles
Bessere Baustoffe gibt es ab Stufe #|Better materials unlock at level #
Rätsel gibt es ab Stufe #|Puzzles unlock at level #
Fernhandel|Regional trade
Holt Rohstoffe und beliefert Baustellen|Collects raw materials and supplies building sites
Jede Region zahlt andere Preise.|Every region pays different prices.
Im @ ist @ billig|In the @, @ is cheap
in der @ sehr gefragt.|in the @ it is in high demand.
Minen in anderen Regionen fördern langsam weiter|Mines in other regions keep working slowly
solange du weg bist.|while you are away.
Eröffne zuerst eine zweite Region unter „Karte“|First open a second region under “Map”
„Regionen“.|“Regions”.
Das geht ab Stufe #.|Available from level #.
Zentrale|Headquarters
Deine eigene Zentrale gibt es ab Stufe #|Your own headquarters unlocks at level #
Knobler|Puzzler
Löse # Rätsel|Solve # puzzles
Mastermind|Mastermind
Hol alle # Sterne in den Rätseln|Earn all # stars in the puzzles
Gute Seele|Good soul
Erfülle # Wünsche|Grant # wishes
Innenarchitektur|Interior design
Richte ein Gebäude mit # Punkten ein|Furnish a building with # points
Meisterklasse|Master class
Stelle drei Baustoffe in Spitzenqualität her|Make three materials in top quality
Weltenbummler|Globetrotter
Verschicke # Einheiten zwischen Regionen|Ship # units between regions
Partystadt|Party town
Feiere # Feste|Celebrate # festivals
Chefsache|Boss level
Stelle acht Möbel in deine Zentrale|Put eight pieces of furniture in your headquarters
Noch kennst du hier niemanden.|You don't know anyone here yet.
Je mehr Einwohner|The more residents
desto mehr Leute lernst du kennen.|the more people you get to know.
Ein Fest beginnt am Abend und dauert die ganze Nacht.|A festival starts in the evening and lasts all night.
Je zufriedener die Stadt|The happier the city
desto mehr nimmst du ein.|the more you earn.
# kleine Fabriken zum Knobeln.|# small factories to puzzle over.
Solange du rätselst|While you are puzzling
steht deine Firma still.|your company stands still.
Jeder neue Stern bringt # und Ruf +#.|Each new star earns # and renown +#.
# von # Sternen|# of # stars
Spielen|Play
Löse zuerst die Rätsel davor|Solve the earlier puzzles first
Schaltet Spitzenqualität für Baustoffe frei|Unlocks top quality for materials
Schaltet Spitzenqualität für Baustoffe frei.|Unlocks top quality for materials.
Bringt #-mal so viel @ und @|Carries # times as much @ and @
Bringt #-mal so viel @|Carries # times as much @
Träger|girders
nur zu Baustellen|only to building sites
Lädt # % mehr|Carries # % more
fährt # % schneller und belastet den Verkehr kaum|drives # % faster and hardly affects traffic
Zuhause gesucht|Looking for a home
Richte dein Büro ein und geh darin spazieren.|Furnish your office and take a walk in it.
An der Rückwand stehen deine Pokale|Your trophies stand on the back wall
# von #.|# of #.
Zentrale betreten|Enter headquarters
Plätze|Spots
Fenster links|Window left
Fenster rechts|Window right
Wand links|Wall left
Wand rechts|Wall right
Mitte links|Centre left
Mitte|Centre
Mitte rechts|Centre right
Eingang|Entrance
Möbel|Furniture
Hier fing alles an|Where it all began
Laune im Team +# im Monat|Team mood +# per month
Forschung geht # % schneller|Research is # % faster
Leitende lernen doppelt so schnell|Managers learn twice as fast
Ruf +# im Monat|Renown +# per month
Fernhandel kostet # % weniger|Regional trade costs # % less
Zufriedenheit der Stadt +#|City happiness +#
Feste kosten # % weniger|Festivals cost # % less
Wandfarbe|Wall colour
Wandfarbe #|Wall colour #
Gute Ware verkauft sich für # % mehr|Good goods sell for # % more
Spitzenware für # % mehr.|top goods for # % more.
Auf der Baustelle bringt sie mehr Geld|On site they earn more money
mehr Ruf und weniger Mängel.|more renown and fewer defects.
Dafür arbeiten die Maschinen langsamer.|In return the machines work more slowly.
Für Spitze brauchst du die Forschung Materiallabor.|For top quality you need the Materials lab research.
Für @ brauchst du die Forschung @.|For @ quality you need the @ research.
leer|empty
@ freischalten #|Unlock @ #
Klasse statt Masse|Quality over quantity
Neuer Schwung|Fresh momentum
Die Stadt bei Nacht|The city by night
Weltklasse|World class
Gute Adressen|Good addresses
Vorzeigestadt|Showcase city
Etappenziele zuerst|Milestone goals first
sonst was sich lohnt.|otherwise whatever pays off.
Halte dafür ein Grundstück an einer Straße frei.|Keep a plot by a road free for it.
Die Karte ist voll.|The map is full.
Reiß ein eigenes Gebäude ab, kauf dafür notfalls eines, oder bau in einer anderen Region.|Demolish one of your buildings, buy one for that if needed, or build in another region.
Tippe auf der Karte ein eigenes Gebäude an und wähle „Einrichten“.|Tap one of your buildings on the map and choose “Furnish”.
Tippe auf der Karte ein eigenes Gebäude an und wähle „Umbauen“.|Tap one of your buildings on the map and choose an upgrade.
Neue Fahrzeuge gibt es unter „Logistik“, „LKW“.|New vehicles are under “Logistics”, “Trucks”.
Waren verschickst du unter „Logistik“, „Fernhandel“.|Ship goods under “Logistics”, “Regional trade”.
Möbel kaufst du unter „Firma“, „Zentrale“.|Buy furniture under “Company”, “Headquarters”.
Herz der Stadt|Heart of the city
noch nicht eingerichtet|not furnished yet
Einrichtung # Punkte|furnishing # points
Fuhrpark|Fleet
Einrichtung|Furnishing
Einrichten|Furnish
Eine schöne Einrichtung bringt bis zu # % mehr Miete|Nice furnishing brings up to # % more rent
Umbauen|Upgrades
Ein Stockwerk mehr bringt Miete und Platz|One more floor brings rent and space
Braucht # m³ @|Needs # m³ @
Braucht # t @|Needs # t @
Braucht # m³ @ aus dem Lager|Needs # m³ @ from storage
Braucht # t @ aus dem Lager|Needs # t @ from storage
Braucht # m² @|Needs # m² @
Braucht # m @|Needs # m @
Braucht # Stück @|Needs # @
# m³ @ aus dem Lager|# m³ @ from storage
# t @ aus dem Lager|# t @ from storage
# m² @ aus dem Lager|# m² @ from storage
# m @ aus dem Lager|# m @ from storage
# Stück @ aus dem Lager|# @ from storage
Liefert Strom und # % mehr Miete|Supplies power and # % more rent
# % mehr Miete und zufriedenere Einwohner|# % more rent and happier residents
Einrichtungen ab # Punkten|Furnishings with # points or more
Erfüllte Wünsche|Wishes granted
Baustoffe ab Qualität @|Materials of @ quality or better
Verschiedene Fahrzeuge|Different vehicles
Gelöste Rätsel|Puzzles solved
Umbauten|Upgrades
Möbel in der Zentrale|Furniture in headquarters
Zwischen Regionen verschickt|Shipped between regions
Feste Handelswege|Fixed trade routes
Beleuchtete Wahrzeichen|Illuminated landmarks
Baustoffe in Spitzenqualität|Materials in top quality
# m³ @ unterwegs|# m³ @ on the way
# t @ unterwegs|# t @ on the way
# m² @ unterwegs|# m² @ on the way
# m @ unterwegs|# m @ on the way
# Stück @ unterwegs|# @ on the way
Diese Menschen laufen auch auf der Karte herum.|These people also walk around on the map.
Ein gelbes Zeichen über dem Kopf heißt|A yellow marker above the head means
Sie haben einen Wunsch.|They have a wish.
Tippe sie an.|Tap them.
# Jahre|Age #
arbeitet hier|works here
Du hast schon einen Wunsch erfüllt|You have already granted one wish
Du hast schon # Wünsche erfüllt|You have already granted # wishes
Bäckerei|bakery
Klinik|clinic
Werkstatt|workshop
Café|café
Rathaus|town hall
Gärtnerei|garden centre
Buchladen|bookshop
Feuerwehr|fire brigade
Musikschule|music school
Bauernhof|farm
„Ich wünsche mir mehr Grün in der Nähe.“|“I'd like more green nearby.”
„Meine Schwester möchte herziehen, findet aber keine Wohnung.“|“My sister wants to move here but can't find a flat.”
„Mein Bruder sucht Arbeit. Gibt es bald neue Stellen?“|“My brother is looking for work. Will there be new jobs soon?”
„Ich komme schlecht zu Fuß. Neue Wege würden mir helfen.“|“Walking is hard for me. New roads would help.”
„In meiner Wohnung stehen nur Kisten. Schön eingerichtet wäre sie ein Zuhause.“|“There are only boxes in my flat. Nicely furnished, it would be a home.”
„Das alte Haus an der Ecke tut mir leid. Kann das jemand retten?“|“I feel sorry for the old house on the corner. Can anyone save it?”
„Ohne Bus brauche ich eine Stunde zur Arbeit.“|“Without a bus it takes me an hour to get to work.”
„Andere Städte haben ein Denkmal. Wir haben nur eine Pfütze.“|“Other cities have a monument. All we have is a puddle.”
„Ein Balkon oder ein Stockwerk mehr, das wäre was!“|“A balcony or one more floor, that would be something!”
„Hier ist abends nichts los. Wann feiern wir mal wieder?“|“Nothing happens here in the evening. When do we celebrate again?”
„Die LKW wecken mein Baby. Gibt es die auch leise?“|“The trucks wake my baby. Do they come in quiet, too?”
„In der Klasse meiner Tochter sitzen # Kinder.“|“There are # children in my daughter's class.”
„Am Wochenende fahren alle weg. Gebt uns etwas zu erleben!“|“Everyone leaves at the weekend. Give us something to do!”
„Unsere Wahrzeichen verschwinden nachts im Dunkeln.“|“Our landmarks vanish into the dark at night.”
„Im Moment bin ich rundum zufrieden.“|“Right now I'm perfectly happy.”
Wohnplätze|Homes
Arbeitsplätze|Jobs
Straßenfelder|Road tiles
Denkmäler|Monuments
Schulplätze|School places
Freizeitplätze|Leisure places
# von # neu|# of # new
Dank annehmen #|Accept thanks #
Noch nicht erfüllt|Not granted yet
Anderer Wunsch|Another wish
Bisher erfüllte Wünsche|Wishes granted so far
Wunsch erfüllt.|Wish granted.
# von # Punkten|# of # points
Miete +# %|Rent +# %
Umgestalten|Redesign
Hier wird gerade umgebaut.|Upgrade in progress.
Fertig in #:#.|Done in #:#.
Solange gibt es nur die halbe Miete|Until then you only get half the rent
Beleuchtung|Lighting
Macht die Einwohner zufriedener|Makes residents happier
Höchste Höhe|Maximum height
Vorhanden|Built
Nachts beleuchtet|Lit at night
Die Stadt ist stolz auf dieses Wahrzeichen|The city is proud of this landmark
Beleuchtet|Illuminated
Die Stadt erholt sich noch.|The city is still recovering.
Nächstes Fest in #:#.|Next festival in #:#.
beginnt|starts
sobald es dunkel wird|as soon as it gets dark
sobald es dunkel wird.|as soon as it gets dark.
läuft gerade|happening now
Menge|Amount
Ziel|Destination
Nach @|To @
Bei Ankunft|On arrival
Dort verkaufen|Sell there
Dort einlagern|Store there
# je m³|# per m³
# je t|# per t
# je m²|# per m²
# je m|# per m
# je Stück|# each
Fracht #|Freight #
Fahrzeit #:#.|travel time #:#.
Gegenüber dem Verkauf hier etwa #.|Compared with selling here, about #.
Was nicht ins Lager passt|Whatever does not fit in storage
wird dort verkauft.|is sold there.
Einmal verschicken|Ship once
Fester Handelsweg hin|Fixed route there
Fester Handelsweg her|Fixed route back
# m³ je Fahrt|# m³ per trip
# t je Fahrt|# t per trip
# m² je Fahrt|# m² per trip
# m je Fahrt|# m per trip
# Stück je Fahrt|# per trip
nächste in #:#|next in #:#
Beenden|End
# m³ nach @|# m³ to @
# t nach @|# t to @
# m² nach @|# m² to @
# m nach @|# m to @
# Stück nach @|# to @
Weiterrücken|Move on
Steht im Büro|In the office
Ausstattung vollständig|Everything needed is there
Alles ist erreichbar|Everything can be reached
Bad in eigenem Raum|Bathroom in its own room
Passende Böden|Matching floors
Bett am Fenster|Bed by the window
Tisch neben der Küche|Table next to the kitchen
Sofa mit Blick auf den Fernseher|Sofa facing the TV
Zwei Schreibtische am Fenster|Two desks by the window
Sofa neben einer Pflanze|Sofa next to a plant
Theke nahe am Eingang|Counter near the entrance
Theke|Counter
Auslage am Fenster|Display by the window
Lampe neben einer Auslage|Lamp next to a display
Nochmal|Again
Starten|Start
Leeren|Clear
Zurück zur Firma|Back to company
Gelöst|Solved
Nächstes Rätsel|Next puzzle
Kosten|Cost
Zeit|Time
# s von # s|# s of # s
Ein Stern fürs Lösen|One star for solving
einer für die Kosten und einer für die Zeit.|one for cost and one for time.
Lagerausgaben|Storage outlets
Eingänge und Säulen stehen fest.|inlets and pillars are fixed.
Rätsel #|Puzzle #
Neu starten|Restart
Wohnung einrichten|Furnish flat
Büro einrichten|Furnish office
Laden einrichten|Furnish shop
Einbauen #|Install #
Einfacher Vorschlag|Simple suggestion
Als Muster merken|Save as pattern
Raum teilen|divide room
Radierer|Eraser
wegräumen|clear away
ziehen|drag
Punkte|Points
Muster gemerkt|Pattern saved
Mein Muster laden|Load my pattern
Die Zeit ist um.|Time is up.
Bau um und versuch es noch einmal.|Rebuild and try again.
Gelöst mit # von # Sternen.|Solved with # of # stars.
Eingerichtet|Furnished
# Punkte|# points
Pokal|Trophy
Noch offen|Still open
@ in @ angekommen|@ arrived in @
@ hat begonnen.|@ has started.
Sieh es dir auf der Karte an.|Have a look on the map.
@ zu Ende.|@ is over.
Einnahmen #|Income #
Ein @ für Rohstoffe muss bleiben.|One @ for raw materials must stay.
@ ist geplant und beginnt|@ is planned and starts
Alle Plätze sind belegt.|All spots are taken.
Räum zuerst etwas weg.|Clear something away first.
Materialqualität bisher|Material quality so far
Gutes Material bringt mehr Geld und weniger Mängel|Good material brings more money and fewer defects
Wirklich verkaufen?|Really sell?
Vom ersten Baumstamm bis zur eigenen Rakete.|From the first log to your own rocket.
Ostfeld|East Field
Hügelland|Hill Country
Rehwald|Deer Wood
Seeufer|Lakeside
Ostfeld kaufen|Buy East Field
Hügelland kaufen|Buy Hill Country
Rehwald kaufen|Buy Deer Wood
Seeufer kaufen|Buy Lakeside
Land|Land
Kauf Gelände dazu, wenn der Platz knapp wird.|Buy more ground when space gets tight.
Es gehört dann fest zu @.|It then belongs to @ for good.
# Felder|# plots
Ebenes Bauland am Ende der Hauptstraße.|Flat building land at the end of the main road.
Hügel stehen im Weg und lassen sich abtragen.|Hills stand in the way and can be levelled.
Abbaustellen fördern hier # % mehr.|Extraction sites yield # % more here.
Zwischen den Bäumen leben Rehe.|Deer live among the trees.
Parks zählen hier doppelt.|Parks count double here.
Mit See und Bach.|With a lake and a stream.
Häuser am Wasser bringen # % mehr Miete.|Houses by the water bring # % more rent.
Straßen über Wasser werden zu Brücken.|Roads across water become bridges.
Welt|World
Weltwunder|Wonders
Nach dem Flughafen steigst du zum Weltkonzern auf.|After the airport you rise to global corporation.
Dann warten hier Aufträge aus zwölf Ländern.|Then contracts from twelve countries await you here.
Riesige Bauwerke in acht Bauphasen.|Huge structures in eight building phases.
Du bezahlst sie selbst, danach bringen sie jeden Monat Geld und machen die Stadt stolz.|You pay for them yourself. Afterwards they earn money every month and make the town proud.
Sie entstehen nördlich vom Heimattal.|They rise north of the home valley.
Weltwunder gibt es ab Stufe #, @.|Wonders are available from level #, @.
Panorama-Seilbahn|Panorama cable car
Schwebt vom Tal bis auf den höchsten Gipfel.|Floats from the valley to the highest peak.
Kosten zusammen #|Total cost #
danach # im Monat|then # a month
Weltarena|World Arena
Platz für # Menschen unter einem Dach, das sich öffnen lässt.|Room for # people under a roof that opens.
#-Meter-Turm|#-metre tower
Von oben sieht man alle vier Regionen.|From the top you can see all four regions.
Gläserner Garten|Glass Garden
Drei Klimazonen unter riesigen Glaskuppeln.|Three climate zones under huge glass domes.
Raumfahrtzentrum|Space centre
Hier startet am Ende deine eigene Rakete ins All.|In the end your own rocket lifts off from here.
Heute|Today
# von # geschafft|# of # done
Baue # Mal eine Abbaustelle aus|Upgrade an extraction site # times
Alle drei geschafft|All three done
Morgen gibt es drei neue Aufgaben.|There are three new tasks tomorrow.
An mehreren Tagen hintereinander wächst die Belohnung.|The reward grows on consecutive days.
Gutsherr|Landowner
Kaufe vier Stück Land|Buy four pieces of land
Koffer packen|Pack your bags
Schließe einen Weltauftrag ab|Complete a world contract
Einmal um die Welt|Around the world
Baue in allen zwölf Ländern|Build in all twelve countries
Fünf-Sterne-Ruf|Five-star reputation
Sammle # Sterne bei Weltaufträgen|Collect # stars from world contracts
Wunderwerk|Marvel
Eröffne ein Weltwunder|Open a wonder
Griff nach den Sternen|Reaching for the stars
Eröffne alle fünf Weltwunder|Open all five wonders
Geschichtenerzähler|Storyteller
Bring drei Geschichten zu einem guten Ende|Bring three stories to a happy ending
Frühaufsteher|Early bird
Schaffe an # Tagen alle Tagesaufgaben|Finish all daily tasks on # days
Tierfreund|Animal lover
Baue einen Bauernhof und einen Zoo|Build a farm and a zoo
Geschichten|Stories
# von # gut ausgegangen|# of # with a happy ending
Noch unbekannt|Not met yet
Zieht vielleicht bald in die Stadt|May move to town soon
Beginnen|Start
Sie bringt Weltaufträge in zwölf Ländern, drei weitere Weltwunder und zehn neue Etappen.|It brings world contracts in twelve countries, three more wonders and ten new milestones.
Lies die Bedingungen vor Ort und wähle die passende Bauweise.|Read the local conditions and choose the right building method.
Danach bringen deine Flugzeuge das Material von selbst hin.|After that your planes deliver the material on their own.
Baustellen zu Hause gehen vor.|Sites at home come first.
Norwegen|Norway
Japan|Japan
Ägypten|Egypt
Brasilien|Brazil
Island|Iceland
Niederlande|Netherlands
Kanada|Canada
Schweiz|Switzerland
Kenia|Kenya
Singapur|Singapore
Chile|Chile
Australien|Australia
Auslandsteam|Overseas team
Jede Stufe baut schneller|Each level builds faster
Frachtflugzeuge|Cargo planes
Jedes bringt # Einheiten auf einmal.|Each carries # units at a time.
Laufende Aufträge|Running contracts
Gerade läuft kein Auftrag im Ausland.|No contract abroad is running right now.
Anfragen|Requests
Fjordbrücke|Fjord bridge
Salzige Gischt nagt hier an jedem Stahl.|Salt spray gnaws at every piece of steel here.
Leichtbau|Lightweight construction
Rostschutz|Rust protection
Sonnensegel|Sun sails
Hauptbahnhof|Central station
Jeden Monat bebt die Erde.|The earth shakes every month.
Starre Bauten bekommen Risse.|Rigid buildings crack.
Dicke Mauern|Thick walls
Federnde Lager|Spring bearings
Glatte Fassade|Smooth facade
Universität in der Wüste|University in the desert
Mittags sind es # Grad, und Schatten gibt es keinen.|At noon it is # degrees, and there is no shade.
Dreifache Dämmung|Triple insulation
Tiefe Pfähle|Deep piles
Kommt, sobald du mehr Länder kennst|Opens once you know more countries
Der erste Schritt in die Welt|The first step into the world
Abgeschlossene Weltaufträge|World contracts completed
Weltaufträge nimmst du unter „Aufträge“, „Welt“ an.|You accept world contracts under “Jobs”, “World”.
Gekauftes Land|Land bought
Land kaufst du unter „Karte“, „Land“.|You buy land under “Map”, “Land”.
Großbaustelle|Major site
Fliegende Baustoffe|Flying materials
Naturfreunde|Friends of nature
Das erste Wunder|The first wonder
Platz für alle|Room for everyone
Guter Ruf rund um die Erde|A good name around the globe
Weltbekannt|World famous
Überall zu Hause|At home everywhere
Gebaut|Built
Bauphasen an Weltwundern|Wonder building phases
Weltwunder baust du unter „Aufträge“, „Weltwunder“.|You build wonders under “Jobs”, “Wonders”.
Ins Ausland geliefert|Delivered abroad
Flugzeuge bringen dein Material von selbst zu laufenden Weltaufträgen.|Planes carry your material to running world contracts on their own.
Geschichten mit gutem Ende|Stories with a happy ending
Eröffnete Weltwunder|Wonders opened
Länder mit eigenem Bauwerk|Countries with a building of yours
Sterne bei Weltaufträgen|Stars from world contracts
Die passende Bauweise und Pünktlichkeit bringen Sterne.|The right method and being on time earn stars.
Kauf unter „Karte“, „Land“ neues Gelände dazu oder reiß ein eigenes Gebäude ab.|Buy more ground under “Map”, “Land” or demolish a building you own.
Erfülle # Wunsch deiner Bewohner|Grant # wish of your residents
Lege # Park an|Build # park
Richte # Gebäude ein, mindestens # Punkte|Furnish # building with at least # points
Feiere # Fest|Hold # festival
Baue # eigenes Gebäude um|Convert # building you own
Erfülle # Lieferung aus Verträgen|Make # contract delivery
Hol # Stern in den Rätseln|Earn # star in the puzzles
Weltwunder baust du nur vom Heimattal aus.|You can only build wonders from the home valley.
Reise zuerst zurück.|Travel back first.
eigenes Café|own café
eigene Band|own band
Tierpflege im Zoo|zoo keeper
Planungsbüro|planning office
Sportverein|sports club
Eröffne alle fünf Weltwunder.|Open all five wonders.
Neues Land gekauft|New land bought
Bauphase # von #|Phase # of #
Diese Phase braucht|This phase needs
Phase bezahlen #|Pay for phase #
Im Bau|Under construction
Der Bauzug holt Material aus dem Lager.|The works train fetches material from storage.
Baustellen gehen vor.|Building sites come first.
Weiterbauen|Continue
Talstation ausheben|Dig out the valley station
Talstation bauen|Build the valley station
Weg zum Gipfel|Path to the peak
Erste Stützen|First pylons
Hohe Stützen|Tall pylons
Gipfelstation|Peak station
Tragseil spannen|Stretch the cable
Gondeln einhängen|Hang the gondolas
Baugrube|Excavation
Bodenplatte|Base slab
Unterrang|Lower tier
Mittelrang|Middle tier
Oberrang|Upper tier
Dachring|Roof ring
Rasen und Licht|Pitch and lights
# Meter tiefe Pfähle|Piles # metres deep
Sockel|Base
Bis # Meter|Up to # metres
Aussichtsdeck|Viewing deck
Spitze auf # Meter|Spire at # metres
Boden vorbereiten|Prepare the ground
Wasserbecken|Water basin
Kleine Kuppel|Small dome
Mittlere Kuppel|Medium dome
Große Kuppel|Large dome
Klimatechnik|Climate systems
Wege und Brücken|Paths and bridges
# Pflanzen|# plants
Sperrgebiet einrichten|Set up the restricted area
Montagehalle|Assembly hall
Kontrollzentrum|Control centre
Startrampe|Launch pad
Treibstofftanks|Fuel tanks
Startturm|Launch tower
Rakete bauen|Build the rocket
Letzte Prüfung|Final check
Bauweise|method
Die Bauweise passt nicht gut.|The method is not a good fit.
Der Bau dauert länger.|Building takes longer.
Die Bauweise passt.|The method fits.
Pünktlich, wenn du in #:# fertig bist|On time if you finish within #:#
Der Termin ist vorbei|The deadline has passed
Übergeben #|Hand over #
Sterne # von #|stars # of #
Straßen dorthin baust du unter „Bauen“.|You build roads there under “Build”.
Ein Hügel kostet # und bringt Stein und Lehm ins Lager.|A hill costs # and puts stone and clay into storage.
Bringt # im Monat|Earns # a month
Eröffnet|Open
Rakete starten|Launch rocket
Endziel erreicht|Final goal reached
Alle fünf Weltwunder stehen.|All five wonders are standing.
Starte unter „Aufträge“, „Weltwunder“ eine Rakete.|Launch a rocket under “Jobs”, “Wonders”.
bisher # von # Sternen|# of # stars so far
Beim zweiten Mal gibt es weniger Geld|The second time pays less
Forschungsstation im Regenwald|Rainforest research station
In der Regenzeit steht der Waldboden zwei Meter unter Wasser.|In the rainy season the forest floor is two metres under water.
Auf Stelzen|On stilts
Wärmekraftwerk|Geothermal plant
Orkane mit # Kilometern pro Stunde reißen alles mit, was vorsteht.|Gales of # kilometres an hour tear off anything that sticks out.
Sturmflutwehr|Storm surge barrier
Der Boden ist weich wie Pudding.|The ground is soft as pudding.
Fester Sand liegt erst in # Metern Tiefe.|Firm sand only starts # metres down.
Winterhafen|Winter harbour
Acht Monate Frost.|Eight months of frost.
Ohne Schutz friert innen jede Leitung ein.|Without protection every pipe inside freezes.
Tunnel durch die Alpen|Tunnel through the Alps
Zwei Kilometer harter Granit liegen zwischen beiden Tälern.|Two kilometres of hard granite lie between the two valleys.
Tunnelbohrer|Tunnel borer
Klinik am Berg|Mountain clinic
Die Straße ist schmal.|The road is narrow.
Schwere Lastwagen kommen nicht hinauf.|Heavy lorries cannot get up.
Gartenhochhaus|Garden tower
Enge Straßen, feuchte Hitze.|Narrow streets, humid heat.
Die Sonne heizt jede Glasfläche auf.|The sun heats up every glass surface.
Riesenteleskop|Giant telescope
Das Teleskop muss ruhig stehen, obwohl hier zwei Erdplatten aneinander reiben.|The telescope has to stand still although two tectonic plates grind together here.
Meerwasserwerk|Seawater plant
Direkt an der Brandung, umgeben von Salz und Sand.|Right by the surf, surrounded by salt and sand.
Höchste Stufe|Highest level
Alle gekauft|All bought
Wasser|Water
Eine Straße über Wasser wird zur Brücke und kostet mehr.|A road across water becomes a bridge and costs more.
Häuser am Ufer bringen # % mehr Miete.|Houses on the shore bring # % more rent.
Hügel|Hill
Trag ihn ab, um Platz zu schaffen.|Level it to make room.
Du bekommst Stein und Lehm.|You get stone and clay.
Abtragen #|Level #
Schöne Lage am Wasser.|A lovely spot by the water.
Geschichte|Story
Gutes Ende|Happy ending
„Ich melde mich bald wieder bei dir.“|“I will get back to you soon.”
„Ich bin gestern hergezogen und suche Arbeit. Gibt es hier freie Stellen?“|“I moved here yesterday and I am looking for work. Are there any openings?”
„Ich habe eine Stelle in der Bäckerei! Jetzt fehlt mir noch eine gemütliche Wohnung.“|“I got a job at the bakery! Now I just need a cosy flat.”
„Mein Traum ist ein eigenes Café. Entwirfst du mir ein Geschäftshaus?“|“My dream is a café of my own. Will you design a shop building for me?”
„Das Café läuft! Meine Gäste hätten gern einen Park vor der Tür.“|“The café is doing well! My guests would love a park outside the door.”
„Das Café wird ein Jahr alt. Feiern wir mit der ganzen Stadt?“|“The café turns one. Shall we celebrate with the whole town?”
Lena führt jetzt das beliebteste Café der Stadt.|Lena now runs the most popular café in town.
„Ich übe Gitarre im Treppenhaus, und alle schimpfen. Ein Park wäre die Rettung.“|“I practise guitar in the stairwell and everyone complains. A park would save me.”
„Im Park blieben Leute stehen! Ich möchte einmal auf einem richtigen Fest spielen.“|“People stopped to listen in the park! I would love to play at a real festival.”
„Wir sind jetzt zu viert. Zur Probe schleppen wir das Schlagzeug zu Fuß. Fährt hier bald ein Bus?“|“There are four of us now. We carry the drums to rehearsal on foot. Will there be a bus soon?”
„Jeder Keller ist ausverkauft. Wir brauchen etwas Größeres.“|“Every basement is sold out. We need something bigger.”
„Alle Karten sind weg. Jetzt fehlt nur noch der große Abend!“|“All the tickets are gone. Now we just need the big night!”
Yusufs Band spielt jetzt vor vollen Rängen.|Yusuf’s band now plays to full houses.
„In diesem alten Haus bin ich geboren. Bitte lass es nicht verfallen.“|“I was born in that old house. Please don’t let it fall apart.”
„Wie schön es geworden ist! Früher gab es hier überall Grün. Fangen wir wieder damit an?“|“How lovely it has become! There used to be green everywhere here. Shall we start again?”
„Meine Enkel glauben, Milch wächst im Regal. Die Stadt braucht einen Bauernhof.“|“My grandchildren think milk grows on shelves. The town needs a farm.”
„Auf dem Hof helfe ich jeden Tag. Weißt du, was ich noch einmal sehen möchte? Einen Elefanten.“|“I help out at the farm every day. Do you know what I would like to see once more? An elephant.”
Greta begrüßt jeden Morgen die ersten Besucher im Zoo.|Greta greets the first zoo visitors every morning.
„Ich will Häuser planen, aber die Abendschule ist überfüllt.“|“I want to design houses, but the evening school is full.”
„Bestanden! Bevor ich plane, will ich verstehen, wie gebaut wird. Packst du mit mir an?“|“I passed! Before I design, I want to understand how things are built. Will you lend a hand with me?”
„Jetzt suche ich eine Stelle in einem Büro. Gibt es bald mehr davon?“|“Now I am looking for a job in an office. Will there be more of them soon?”
„Mein erster Auftrag! Darf ich eines deiner Häuser umbauen?“|“My first commission! May I convert one of your buildings?”
Kemal plant jetzt mit dir die Häuser von morgen.|Kemal now designs the houses of tomorrow with you.
„Ich erwarte Zwillinge, und wir wohnen zu dritt in einem Zimmer.“|“I am expecting twins, and three of us share one room.”
„Die Zwillinge sind da! Aber die LKW vor dem Fenster wecken sie jede Nacht.“|“The twins are here! But the lorries outside the window wake them every night.”
„Mit dem Kinderwagen komme ich nirgends durch. Ein paar neue Straßen würden helfen.“|“I can’t get through anywhere with the pram. A few new roads would help.”
„Ich möchte Kindern helfen, gesund zu werden. Dafür braucht die Stadt mehr Betten.“|“I want to help children get well. For that the town needs more beds.”
Ines leitet jetzt die Kinderklinik.|Ines now runs the children’s hospital.
„Ich laufe jeden Morgen im Kreis, weil unsere Straße im Nichts endet.“|“I run in circles every morning because our road leads nowhere.”
„Mein Trainer sagt, ich habe Talent. Aber wir trainieren auf einem Parkplatz.“|“My coach says I have talent. But we train in a car park.”
„Ich darf bei der Meisterschaft starten! Nur hat unsere Stadt kein Stadion.“|“I get to compete in the championship! But our town has no stadium.”
„Das Finale ist am Abend. Kannst du das Stadion oder ein anderes Wahrzeichen beleuchten?“|“The final is in the evening. Can you light up the stadium or another landmark?”
Jonas läuft jetzt für die Stadt bei den Weltspielen.|Jonas now runs for the town at the World Games.
Eigene Geschäftshäuser|Own shop buildings
Bauernhöfe|Farms
Zoos|Zoos
Stadien|Stadiums
Plätze in der Klinik|Hospital places
Lena Haas ist in die Stadt gezogen.|Lena Haas has moved to town.
Yusuf Tran ist in die Stadt gezogen.|Yusuf Tran has moved to town.
Greta Falk ist in die Stadt gezogen.|Greta Falk has moved to town.
Kemal Berger ist in die Stadt gezogen.|Kemal Berger has moved to town.
Ines Costa ist in die Stadt gezogen.|Ines Costa has moved to town.
Jonas Weber ist in die Stadt gezogen.|Jonas Weber has moved to town.
Tage in Folge|Days in a row
Fertig.|Done.
Übergib das Bauwerk unter „Aufträge“, „Welt“.|Hand it over under “Jobs”, “World”.
Bauphase # von # geschafft|Phase # of # done
Weltwunder eröffnet|Wonder opened
Es bringt # im Monat.|It earns # a month.
Das Raumfahrtzentrum steht.|The space centre is standing.
Du kannst deine erste Rakete starten!|You can launch your first rocket!
Drei, zwei, eins, Start!|Three, two, one, lift-off!
Die Rakete ist schon unterwegs.|The rocket is already on its way.
Dein Flughafen ist eröffnet.|Your airport is open.
Jetzt steht dir die Welt offen!|Now the world is open to you!
Wirklich abbrechen?|Really cancel?
Baue den Flughafen.|Build the airport.
Danach kannst du zum Weltkonzern aufsteigen.|After that you can rise to global corporation.
Alle Menüs|All menus
Orte|Places
Tippe auf der Karte etwas an oder spring von hier direkt hin.|Tap something on the map or jump straight to it from here.
Produktion|Production
Jede Abbaustelle fördert, bis ihr Vorrat voll ist. @ holen ihn ab. Ein @ fördert deutlich schneller.|Each extraction site works until its stock is full. &1 collect it. An upgrade works much faster.
Rohstoffe und Baustoffe bringen wenig, erst als Gebäude sind sie viel wert.|Raw and building materials earn little, they only become valuable as buildings.
Verkauf nur, was übrig ist.|Only sell what is left over.
Außerdem fördert dich die Stadt mit #.|The town also supports you with #.
Rohstoffe fördern|Extract raw materials
Verarbeiten|Processing
Bestand und Platz|Stock and space
Kaufen und Routen planen|Buy and plan routes
Überschuss zu Geld machen|Turn surplus into money
Alles auf der Karte finden|Find everything on the map
Gelände dazukaufen|Buy more land
Selbst mithelfen|Lend a hand
Nächste Stufe und Etappen|Next level and milestones
Tagesaufgaben und Erfolge|Daily tasks and achievements
Einnahmen und Kredit|Income and loan
Was den Einwohnern fehlt|What residents are missing
Zahlen und Diagramme|Figures and charts
Speichern und Einstellungen|Saving and settings
Zu den Weltwundern|Go to the wonders
Route übernommen|Route copied
Die Stadt fördert dich mit #|The town supports you with #
Rohstoffe bringen nur wenig, richtig verdienst du später mit Gebäuden.|Raw materials earn very little, the real money comes later with buildings.
Dann fördert dich die Stadt.|Then the town will support you.
Hier wird aus Rohstoffen das Material für deine Gebäude.|This is where raw materials become the material for your buildings.
Wähle mit dem Regler, wie viel @ zu Brettern wird.|Use the slider to choose how much @ becomes planks.
Die @ braucht # m³ @.|The &1 needs # m³ of &2.
Brenn aus @ # t @, so viele braucht die @.|Turn &1 into # t of &2, that is what the &3 needs.
Eine @ bringt viel mehr als ihr Material.|A @ earns far more than its material.
Für jeden @ kannst du jetzt eine eigene Route planen, und unter „Alle Menüs“ findest du alles Weitere.|You can now plan a route for every @, and you will find everything else under “All menus”.
Stell zuerst eine Linie auf.|Set up a line first.
Danach wählst du, wie viel sie verarbeitet.|Then choose how much it processes.
Neue Linie aufstellen|Set up a new line
@ aus @|@ from @
Das Material allein brächte im Verkauf nur #|Selling the material alone would only bring #
Öffnen|Open
Baumaschinen|Construction machines
Rohstoffe umwandeln, Menge wählen|Convert raw materials, choose the amount
Fabrik selbst bauen|Build the factory yourself
Teile der Halle speichern|Save parts of the hall
Neue Technik|New technology
Fabriken zum Knobeln|Factory brain-teasers
Feste Lieferungen|Regular deliveries
Was gerade gebaut wird|What is being built
Bauen und verdienen|Build and earn
Um Aufträge bieten|Bid for contracts
Vermieten, sanieren, einrichten|Rent out, renovate, furnish
Personal und Baumaschinen|Staff and construction machines
Wünsche und Geschichten|Wishes and stories
Feiern und Beleuchtung|Festivals and lighting
Dein @|Your @
Bessere Baustoffe|Better building materials
Strom für die Fabrik|Power for the factory
Große Mengen verkaufen|Sell large amounts
Eigene Häuser planen|Design your own buildings
Routine abgeben|Hand over routine work
Zwischen Regionen handeln|Trade between regions
Andere Gegenden|Other areas
Töchter, Konkurrenz, Börse|Subsidiaries, rivals, stock market
Riesige Bauwerke|Gigantic structures
Aufträge in zwölf Ländern|Contracts in twelve countries
Baustelle, # % gebaut|Site, # % built
# % voll|# % full
Du bestimmst, wie viel Rohstoff verarbeitet wird.|You decide how much raw material is processed.
Was offene Baustellen schon brauchen, bleibt reserviert.|What open sites already need stays reserved.
Bereit, gerade braucht niemand etwas|Ready, nobody needs anything right now
# m³ @ im Lager|# m³ of @ in storage
# t @ im Lager|# t of @ in storage
# Stück @ im Lager|# pcs of @ in storage
# m³ @ im Lager.|# m³ of @ in storage.
# t @ im Lager.|# t of @ in storage.
Fertig: # m³ @|Finished: # m³ of @
Fertig: # t @|Finished: # t of @
Fertig: # Stück @|Finished: # pcs of @
Umwandeln|Convert
Nach Bedarf|On demand
Dauerhaft|Continuous
Anhalten|Stop
Stellt nur her, was Baustellen und Verträge brauchen.|Only makes what sites and contracts need.
Zurzeit: # m³|Right now: # m³
Zurzeit: # t|Right now: # t
Zurzeit: # Stück|Right now: # pcs
Dauerhafte Linien pausieren, wenn das Lager halb voll ist|Pause continuous lines when storage is half full
Alles klar, Tutorial beenden|Got it, end tutorial
Route planen|Plan route
Alle @|All @
Lädt bis # Einheiten.|Carries up to # units.
Eigene Route|Own route
Der @ beliefert zuerst die Baustellen und holt danach Rohstoffe, die im Lager knapp sind.|The @ supplies the sites first, then fetches raw materials that are low in storage.
@ verkaufen #|Sell @ #
Dieser @ bringt Material zu allen Baustellen, immer das, was dort am meisten fehlt.|This @ brings material to all sites, always what is needed most.
Alle Baustellen|All sites
Der @ fährt diese Liste der Reihe nach ab und beginnt dann von vorn.|The @ works through this list in order and then starts again.
Geht eine Fahrt gerade nicht, nimmt er die nächste.|If a trip is not possible right now, it takes the next one.
Fahrt #|Trip #
Als Nächstes.|Up next.
Hin und zurück etwa #:#|Round trip about #:#
Hier gibt es gerade keine Baustelle|There is no site here right now
Keine Straße zum Lager|No road to storage
Von|From
Nach|To
Direkt verkaufen|Sell directly
Material|Material
Was gerade fehlt|Whatever is needed
Nach oben|Move up
Fahrt hinzufügen|Add trip
Für alle gleichen @ übernehmen|Use for all @ of this kind
Nur mit voller Ladung losfahren|Only leave with a full load
Noch keine Fahrt geplant|No trip planned yet
Steht still, wähle eine Menge|Idle, choose an amount
Das Material im Lager reicht erst für # m³.|The material in storage is only enough for # m³.
Das Material im Lager reicht erst für # t.|The material in storage is only enough for # t.
Das Material im Lager reicht erst für # Stück.|The material in storage is only enough for # pcs.
Der Rest folgt, sobald Nachschub da ist.|The rest follows as soon as more arrives.
Es wird nichts umgewandelt.|Nothing is being converted.
Es arbeiten # Maschinen daran.|# machines are working on it.
@ fehlt im Lager|@ missing in storage
@ fehlen im Lager|@ missing in storage
Dazunehmen|Add
Noch # m³ in Arbeit, dann steht die Linie still.|# m³ still to go, then the line stops.
Noch # t in Arbeit, dann steht die Linie still.|# t still to go, then the line stops.
Noch # Stück in Arbeit, dann steht die Linie still.|# pcs still to go, then the line stops.
Lager ist voll|Storage is full
Pausiert, Lager halb voll|Paused, storage half full
Läuft|Running
steht still, keine Menge gewählt|idle, no amount chosen
Verarbeitet alles, was ins Lager kommt.|Processes everything that enters storage.
Menge wählen|Choose amount
Öffne unter „Aufträge“, „Gebäude“ ein eigenes Gebäude und wähle „Einrichten“.|Open one of your buildings under “Jobs”, “Buildings” and choose “Furnish”.
Öffne unter „Aufträge“, „Gebäude“ ein eigenes Gebäude und baue es um.|Open one of your buildings under “Jobs”, “Buildings” and convert it.
Du findest die Wünsche unter „Firma“, „Leute“.|You will find the wishes under “Company”, “People”.
Die Qualität stellst du unter „Produktion“, „Qualität“ ein.|Set the quality under “Production”, “Quality”.
Die Rätsel stehen unter „Produktion“, „Rätsel“.|You will find the puzzles under “Production”, “Puzzles”.
Feste planst du unter „Firma“, „Feste“.|Plan festivals under “Company”, “Festivals”.
Strahler schaltest du unter „Firma“, „Feste“ frei.|Unlock spotlights under “Company”, “Festivals”.
Einige Bewohner unter „Firma“, „Leute“ haben eine Geschichte.|Some residents under “Company”, “People” have a story.
Gebäude fertig|Building finished
Belohnung abholen|Collect reward
Labor ist frei|Lab is free
Baubeginn möglich|Ready to build
Auftrag fertig|Contract finished
Wunsch erfüllt|Wish granted
Verkaufe Material oder nimm unter „Firma“, „Finanzen“ einen Kredit auf.|Sell material or take out a loan under “Company”, “Finances”.
Verkaufe Rohstoffe unter „Logistik“: # von # m³ oder Tonnen.|Sell raw materials under “Logistics”: # of # m³ or tonnes.
Bau unter „Produktion“ deine Fabrikhalle.|Build your factory hall under “Production”.
Reicht das Geld nicht, hilft ein Kredit unter „Firma“, „Finanzen“.|If you are short of money, take out a loan under “Company”, “Finances”.
Stell unter „Produktion“, „Verarbeiten“ deine erste Linie auf.|Set up your first line under “Production”, “Processing”.
Wähle unter „Produktion“, „Verarbeiten“ eine Menge.|Choose an amount under “Production”, “Processing”.
Bau unter „Karte“, „Bauen“ zuerst eine Straße.|Build a road first under “Map”, “Build”.
Linie abbauen|Remove line
Linie abgebaut|Line removed
Diese Linie hast du selbst gebaut.|You built this line yourself.
Entferne sie unter „Halle“.|Remove it under “Hall”.
Die Halle ist voll.|The hall is full.
Vergrößere sie oder bau eine Linie ab, die du nicht mehr brauchst.|Expand it or remove a line you no longer need.
Geräusche|Sounds
Herstellen|Make
Ab Stufe #|From level #
+# später|+# later
Nach allen Etappen|After all milestones
Erklärung|Explanation
Alltag|Everyday
Noch nicht gebaut|Not built yet
@ kaufen|Buy @
Hilfe|Help
Fortschritt|Progress
Heute # von #|Today # of #
+# im Monat|+# a month
# Einwohner, # % zufrieden|# residents, # % happy
Mehr|More
Überblick|Overview
Dein Ziel|Your goal
Jetzt zu tun|To do now
Nichts Dringendes, alles läuft.|Nothing urgent, everything is running.
Für jeden @ kannst du jetzt eine eigene Route planen, und oben unter „Überblick“ siehst du danach immer, was zu tun ist und wie weit du bist.|You can now plan a route for every @, and “Overview” at the top always shows what to do next and how far you are.
Rohstoffe|Raw materials
Baustoffe|Building materials
Nur # m³|Only # m³
Nur # t|Only # t
Nur # Stück|Only # pcs
Besser werden|Improve
# von # erforscht|# of # researched
Ausbauen und warten|Upgrade and maintain
Jeder Zweig wächst aus dem davor.|Every branch grows from the one before it.
Tippe auf eine Knospe, um sie anzusehen.|Tap a bud to look at it.
Dein Labor arbeitet immer an einem Thema.|Your lab always works on one topic.
Bereit|Ready
Reifen|Tyres
Fördertechnik|Mining tech
Präzision|Precision
Recycling|Recycling
Auflieger|Trailers
Solar und Wind|Solar and wind
Antriebe|Drives
Smarte Häuser|Smart homes
Labor|Lab
Erforschen #|Research #
Löse diese Rätsel, dann kommen weitere dazu.|Solve these puzzles to unlock more.
Große Mengen|Large amounts
Keine Baustelle|No site
# Platz frei|# spot free
# Plätze frei|# spots free
Alle Plätze belegt|All spots taken
Gerade keine|None right now
Besitz|Property
Überschuss|Surplus
Material ist da|Material is ready
Einzelheiten|Details
Es fehlt noch:|Still missing:
Stufe #, Etappe # von #|Level #, milestone # of #
# Personen|# people
# von # Pokalen|# of # trophies
Alle Etappen|All milestones
Plätze, # von # belegt|Spots, # of # used
Möbel kaufen|Buy furniture
Hingehen|Go there
Braucht zuerst: @|Needs first: @
# offen|# open
Eigener Strom reicht|Own power is enough
# in Betrieb|# running
# in Betrieb, # voll|# running, # full
# von # laufen|# of # running
# gespeichert|# saved
@ #, # m³ pro Sekunde|Upgrade #, # m³ per second
@ #, # t pro Sekunde|Upgrade #, # t per second
@ #, # m³ pro Sekunde, Boden # %|Upgrade #, # m³ per second, soil # %
@ #, # t pro Sekunde, Boden # %|Upgrade #, # t per second, soil # %
Vorrat # von # m³|Stock # of # m³
Vorrat # von # t|Stock # of # t
Platz für # je Material|Room for # per material
# im Einsatz, # warten|# in use, # waiting
# laufen, # im Angebot|# running, # on offer
Ladefläche und Farbe|Cargo bed and colour
# in Arbeit|# in progress
Fertig, bereit zur Übergabe|Finished, ready to hand over
Baumängel gefunden|Defects found
@ wird gebaut|Building: @
Läuft gerade|In progress
Das Labor ist gerade belegt|The lab is busy right now
# unterwegs|# on the way
Panorama-Seilbahn, Phase # von #|Panorama cable car, phase # of #
Weltarena, Phase # von #|World arena, phase # of #
#-Meter-Turm, Phase # von #|#-metre tower, phase # of #
Gläserner Garten, Phase # von #|Glass garden, phase # of #
Raumfahrtzentrum, Phase # von #|Space centre, phase # of #
# Wunsch offen|# wish open
# Wünsche offen|# wishes open
Auto-Verkauf an|Auto-sell on
Netzstrom # im Monat|Grid power # a month
# Aufgabe an|# task on
# Aufgaben an|# tasks on
Phase # von #|Phase # of #
@, noch #:#|@, #:# left
Forschung, noch #:#|Research, #:# left
Wartet auf @|Waiting for @
Wartet auf @ + @|Waiting for @ + @
Wartet auf @ + @ + @|Waiting for @ + @ + @
@ gerade +# %|@ now +# %
Altbauten zum Kauf, #|Old buildings for sale, #
Für Bauherren gebaut, #|Built for clients, #
Leitende Mitarbeiter, #|Lead staff, #
Ansicht|Appearance
Wie das Gerät|Same as device
Hell|Light
Dunkel|Dark
Große Schrift|Large text
Produktionskette|Production chain
Auswertung|Truck report
Wie gut deine @ fahren|How well your trucks are doing
Du hast noch keinen @.|You don't have a truck yet.
# % geschafft|# % complete
Sammelalbum|Collection
# von # gefunden|# of # found
Was du schon geschafft hast|What you have achieved
Fundstücke aus dem Boden|Finds from the ground
Der Anfang ist gemacht|A start has been made
Gut unterwegs|Well on your way
Mitten im Aufbau|Halfway there
Fast am Ziel|Nearly there
Alles geschafft!|All done!
Bei # % gibt es # und Ruf +#|At # % you get # and reputation +#
Bereiche|Areas
Jeder Bereich zählt unterschiedlich stark, der Aufstieg am meisten. Tippe auf einen Bereich, um dorthin zu springen.|Each area counts differently, promotion counts most. Tap an area to go there.
Aufstieg und Etappen|Promotion and milestones
Gebäudearten gebaut|Building types built
Bauphasen der Weltwunder|World wonder phases
Neue Regionen|New regions
Geschichten der Bewohner|Residents' stories
Sterne in den Rätseln|Puzzle stars
Kapitel der @|Campaign chapters
Spürnase|Treasure hunter
Finde fünf Fundstücke|Find five items
Museumsreif|Museum piece
Vervollständige das Sammelalbum|Complete the collection
Halbzeit|Half-time
Erreiche # % Gesamtfortschritt|Reach # % overall progress
Fundstücke tauchen auf, wenn @ an einer Abbaustelle laden. Tippe auf ein Fragezeichen, um zu sehen, wo du suchen musst. Jede volle Reihe bringt einen dauerhaften Vorteil. In deiner Zentrale steht alles in der Vitrine.|Finds turn up when trucks load at a mine. Tap a question mark to see where to look. Each full set gives a permanent bonus. Everything is on display in your headquarters.
@, # von #|@, # of #
Vorteil|Bonus
Vorteil aktiv|Bonus active
Zufriedenheit der Stadt +#|City satisfaction +#
# % der Auftragssumme zusätzlich bei jeder Übergabe|# % of the contract value extra on every handover
Fabrikmaschinen # % schneller|Factory machines # % faster
Abbau # % schneller|Mining # % faster
Noch nicht gefunden|Not found yet
Offen|Open
Gesamtfortschritt|Overall progress
Schnellzugriff|Quick access
Sehen, wo es klemmt|See what is stuck
Oben stehen die Rohstoffe, unten das Gebäude. Rot heißt: Hier klemmt es. Tippe eine Stelle an, um zu sehen, was hilft.|Raw materials are at the top, the building is at the bottom. Red means something is stuck. Tap a spot to see what helps.
Gebäude wählen|Choose a building
Planen: @|Plan: @
Planen|Plan
Klemmt|Stuck
Wartet|Waiting
Genug da|Enough
Noch nicht begonnen|Not started yet
Nichts klemmt.|Nothing is stuck.
Eine Stelle klemmt.|One spot is stuck.
# Stellen klemmen.|# spots are stuck.
Klemmt an einer Stelle|Stuck in one spot
Klemmt an # Stellen|Stuck in # spots
Alles im Fluss|Everything flowing
Zu den Aufträgen|Go to jobs
Jeder Zweig wächst aus dem davor. Tippe auf eine Knospe, um sie anzusehen. Dein Labor arbeitet immer an einem Thema. Der Baum wechselt mit den Jahreszeiten sein Laub.|Each branch grows from the one before. Tap a bud to look at it. Your lab always works on one topic. The tree changes its leaves with the seasons.
Frühling|Spring
Sommer|Summer
Herbst|Autumn
Winter|Winter
Geologie|Geology
Autopilot|Autopilot
Digitale Fabrik|Digital factory
Quartiere|Districts
Digitaler Bau|Digital building
Wasserstoff|Hydrogen
Wartungsfrei|No wear
Klimastadt|Climate city
Abbau # % schneller, Fundstücke doppelt so oft|Mining # % faster, finds twice as often
@ fahren # % schneller und haben keine Pannen mehr|Trucks drive # % faster and no longer break down
Fabrikmaschinen noch einmal # % schneller|Factory machines another # % faster
Noch einmal # % mehr Miete|Another # % more rent
Baustellen noch einmal # % schneller|Building sites another # % faster
@ laden noch einmal # % mehr|Trucks carry another # % more
Maschinen verschleißen gar nicht mehr|Machines no longer wear out
Weltaufträge und Weltwunder # % schneller|World jobs and world wonders # % faster
@ unterwegs|@ on the way
Das Lebenswerk|A life's work
Fundstücke|Finds
Fundstück|Find
Gesamtfortschritt in %|Overall progress in %
Sie tauchen beim Abbau auf. Unter „Firma“, „Sammelalbum“ steht, wo du suchen musst.|They turn up while mining. “Company”, “Collection” shows where to look.
Unter „Firma“, „Fortschritt“ siehst du, was noch fehlt.|“Company”, “Progress” shows what is still missing.
Gezählt werden die letzten Minuten. Jeder @ fährt einen Weg leer, mehr als die Hälfte beladen ist deshalb kaum möglich. Wichtig ist, dass er selten steht.|This covers the last few minutes. Every truck drives one way empty, so more than half loaded is hardly possible. What matters is that it rarely stands still.
Beladen|Loaded
Leer|Empty
Steht|Standing
Route|Route
Noch keine Zahlen, der @ ist gerade erst losgefahren.|No figures yet, the truck has only just set off.
Beladen # %, leer # %, steht # %|Loaded # %, empty # %, standing # %
Steht oft|Often standing
Oft halb leer|Often half empty
Es gibt zu wenig zu holen. Bau eine Abbaustelle aus oder plane eine andere Route.|There is too little to collect. Upgrade a mine or plan another route.
In einer eigenen Route hilft „Nur mit voller Ladung losfahren“.|In a custom route, “Only leave with a full load” helps.
# @ schlecht ausgelastet|# trucks poorly used
@ in der Minute|@ a minute
# m³ @ in der Minute|# m³ of @ a minute
# t @ in der Minute|# t of @ a minute
# Stück @ in der Minute|# @ a minute
Transportiert in der Minute|Transported per minute
Der @ hat gerade kein Ziel.|The truck has no destination right now.
Produktionskette ansehen|View production chain
Auf der Karte zeigen|Show on the map
@ fehlt|@ missing
Die Fabrikhalle fehlt|The factory hall is missing
Halle bauen|Build the hall
Im Lager # t|In storage # t
Im Lager # m³|In storage # m³
Im Lager # Stück|In storage #
gebraucht # t|needed # t
gebraucht # m³|needed # m³
gebraucht # Stück|needed #
Kommt aus: @|Comes from: @
Kommt aus|Comes from
Abbaustelle kaufen|Buy the mine
Keine Menge gewählt|No amount chosen
Nach Bedarf herstellen|Make as needed
Zur Baustelle|Go to site
Alles geliefert|Everything delivered
Genug im Lager|Enough in storage
Lager ist gut gefüllt|Storage is well filled
Wird hergestellt|In production
Wird gefördert|Being mined
Hier ist nichts zu tun|Nothing to do here
Wird gerade nicht gebraucht|Not needed right now
Keine Straße zum Lager|No road to storage
Straße bauen|Build a road
Kein @ holt es ab|No truck collects it
@ einteilen|Assign trucks
Vorrat voll, @ fehlen|Stock full, trucks missing
Linie aufstellen|Set up a line
Wartet auf Material|Waiting for material
Zum Auftrag|Go to job
Neues Fundstück|New find
# neue Fundstücke|# new finds
Häufig|Common
Selten|Rare
Sehr selten|Very rare
Suche hier|Look here
Dafür fehlt dir noch die Abbaustelle.|You don't have that mine yet.
Fundstück: @. Belohnung #|Find: @. Reward #
Lebte vor # Millionen Jahren im Meer.|Lived in the sea # million years ago.
Ein Krebstier mit dreiteiligem Panzer.|A crustacean with a three-part shell.
Aus einem Wald, der heute @ ist.|From a forest that is now coal.
So lang wie deine Hand.|As long as your hand.
Mit einer Mücke darin, fast wie neu.|With a mosquito inside, almost like new.
Ein ganzer Stoßzahn. Das @ ruft täglich an.|A complete tusk. The museum calls every day.
Ein ganzer Stoßzahn.|A complete tusk.
Das @ ruft täglich an.|The museum calls every day.
Älter als die Stadt, und noch dicht.|Older than the city, and still watertight.
Einmal quer durch den Wald verloren.|Lost somewhere in the woods.
Ein Kaiser mit sehr großer Nase.|An emperor with a very big nose.
Mit einem Wappen, das niemand kennt.|With a coat of arms nobody knows.
Uralt, schwer und voller Knöpfe.|Ancient, heavy and full of buttons.
Für einen sehr kleinen König.|For a very small king.
Der Stiel ist neu, sagt der Vorarbeiter.|The handle is new, says the foreman.
Hier fuhren schon Karren, bevor du @ hattest.|Carts ran here before you had trucks.
Ein Tropfen Öl, und sie brennt wieder.|A drop of oil and it burns again.
Aus der ersten Fabrik der Gegend.|From the first factory in the area.
Er pfeift noch, wenn man ihn heizt.|It still whistles when you heat it.
Zwanzig Jahre verschüttet und nur leicht verbogen.|Buried for twenty years and only slightly bent.
Klar wie Fensterglas.|Clear as window glass.
Glänzt wie Gold, ist aber keins.|Shines like gold, but isn't.
Eine ganze Höhle voll davon wäre schön.|A whole cave full of it would be nice.
Grün gestreift, wo Kupfer im Boden liegt.|Striped green where there is copper in the ground.
Echt. Diesmal wirklich.|Real. This time for sure.
Echt.|Real.
Diesmal wirklich.|This time for sure.
Unter der @, wo sonst.|Under the coal, where else.
Gefunden im Monat #|Found in month #
Noch offen: @|Still missing: @
Sammlung vollständig: @. Belohnung #|Set complete: @. Reward #
Gesamtfortschritt # %. Belohnung #|Overall progress # %. Reward #
# h # min gespielt, # % geschafft|# h # min played, # % complete
# h # min gespielt|# h # min played
#, # frei|#, # free
Januar|January
Februar|February
April|April
August|August
September|September
Oktober|October
November|November
Dezember|December
#. Januar|# January
#. Februar|# February
#. März|# March
#. April|# April
#. Mai|# May
#. Juni|# June
#. Juli|# July
#. August|# August
#. September|# September
#. Oktober|# October
#. November|# November
#. Dezember|# December
noch #:# bis|#:# until
Datum und Restzeit stehen immer ganz oben.|The date and time left are always at the very top.
Nächste Lieferung am|Next delivery on
letzte Lieferung am|last delivery on
Es fehlen # t|# t missing
Es fehlen # m³|# m³ missing
Es fehlen # Stück|# missing
Angebot gilt noch #:#|Offer valid for #:#
# m|# m
Wohnung|Flat
Büro|Office
Läuft rund.|Running smoothly.
Noch zu wenig Fahrten für ein Urteil.|Too few trips to judge yet.
Steht oft.|Often standing.
Oft halb leer.|Often half empty.
Es gibt zu wenig zu holen.|There is too little to collect.
Bau eine Abbaustelle aus oder plane eine andere Route.|Upgrade a mine or plan another route.`);
// Version 3.0: Planen, bauen, abrechnen
rd(ENN,`Gemütlich|Relaxed
Jana Berg|Jana Berg
Timo Kranz|Timo Kranz
Selma Arslan|Selma Arslan
Marek Lindner|Marek Lindner
Ute Planck|Ute Planck
Deniz Kaya|Deniz Kaya
Carla Weiss|Carla Weiss
Oskar Reimann|Oskar Reimann
Greta Holm|Greta Holm
Familie Sommer|Sommer family
Holzhof Brandt|Brandt Timber
Stadtverwaltung|City council
Spedition Falk|Falk Haulage
Wohnbau Adler|Adler Homes
Kanzlei Voss|Voss Law Firm
Freizeit Luna|Luna Leisure
Klinik Auental|Auental Hospital
Landesamt für Verkehr|Transport Authority
Energiewerk Nord|Nord Energy
Hervorragend|excellent
Solide|solid
Mäßig|fair
Schlecht|poor
Januar|January
Februar|February
März|March
April|April
Mai|May
Juni|June
Juli|July
August|August
September|September
Oktober|October
November|November
Dezember|December`);
rd(EN,`# % mehr, wenn das Material im Schnitt mindestens „@“ ist|# % more if the materials average at least “@”
Anfragen warten|requests waiting
# Anfragen warten|# requests waiting
# Anfrage wartet|# request waiting
# Anfragen|# requests
# Anfrage|# request
# Gebäude für diesen Kunden|# buildings for this customer
# Häuser brauchen Pflege|# buildings need care
# Monate keine Miete|# months without rent
# im Einsatz.|# in use.
In dieser Stufe höchstens #|At most # at this stage
# Tag|# day
# Tage|# days
# Tage Zeit|# days to finish
Ruf +#.|renown +#.
Anfrage gilt noch # Tage|Request open for # more days
Anfrage gilt noch # Tage.|Request open for # more days.
Anfrage gilt noch # Tag|Request open for # more day
# Tage länger|# days longer
# Tage schneller|# days faster
# Tag länger|# day longer
# Tag schneller|# day faster
# Tage überfällig|# days overdue
# Tag überfällig|# day overdue
# von # Plätzen besetzt|# of # positions filled
# von # Plätzen besetzt.|# of # positions filled.
Gehälter|Salaries
#. Verteile dein Team|#. Assign your team
#. Wähle ein Vorhaben|#. Choose a focus
#. Zusatzschichten|#. Extra shifts
@ baut die nächsten Monate mit Krall.|@ will build with Krall for the next few months.
@ fragt wieder bei dir an.|@ is sending you requests again.
Eilig|In a hurry
Verzug|Late
noch # Tag|# day left
noch # Tage|# days left
@ aushärten lassen|Let the @ cure
Kommt eine Frage auf, wartet das Spiel auf deine Entscheidung.|If a question comes up, the game waits for your decision.
@ fahren zuerst hierher|@ come here first
@ geht zu Ende|@ is running out
@ hat gefehlt|@ was missing
@ haben gefehlt|@ were missing
@ ist erschöpft|@ is exhausted
@ ist erschöpft.|@ is exhausted.
Suche ein neues Vorkommen.|Look for a new deposit.
@ vertauscht|@ mixed up
@ zu schaffen|Comfortably doable
erwartet @|expects @
Etwa # Tage zu spät|About # days late
Etwa # Tag zu spät|About # day late
Ab Stufe # handelst du hier auch mit anderen Regionen.|From stage # you also trade with other regions here.
Ab jetzt planst und entscheidest du.|From now on you plan and decide.
Abbaustellen fördern # % mehr|Mines yield # % more
Abdecken und sichern|Cover and secure it
Ablauf planen lassen|Have the schedule planned
Abpumpen|Pump it out
Abrechnung @|Report for @
Abreißen und neu mauern|Tear it down and rebuild
Abwarten|Wait
Alle Bauplätze sind belegt.|All building plots are taken.
Übergib zuerst ein Gebäude.|Hand over a building first.
Alle Mieten # % höher|All rents # % higher
Alle Termine gehalten|Every deadline met
Alle da|All here
Material fehlt|Materials missing
steht hier nur|idle here
steht still|stopped
fehlt gerade|running short
Eigenes Projekt ohne Termin|Own project without a deadline
Zahlt # % weniger|Pays # % less
trocken und warm.|dry and warm.
Es regnet öfter.|it rains more often.
Kälte und Schnee stören dich nicht.|cold and snow don’t bother you.
Schnee und Kälte bremsen den Bau um ein Viertel.|snow and cold slow building by a quarter.
Nichts, der Monat lief rund.|Nothing, the month ran smoothly.
Übergebene Gebäude|Buildings handed over
Rückzahlung #|refund #
Gerade keine Anfragen.|No requests right now.
Such dir einen neuen Auftrag|Look for a new job
Wartet auf deine Entscheidung|Waiting for your decision
Alle gleichzeitig|Everyone at once
Alle pflegen #|Care for all #
Alles Material wird verkauft|All materials are sold
Alles geregelt.|Everything is settled.
Lass die Zeit laufen oder schau dich auf der Karte um.|Let time run or look around the map.
Alles prüfen|Check everything
Alte Leitung entdeckt|Old pipe discovered
An die Agentur|To the agency
An die Familie|To the family
An zwei Stellen ist das neue @ undicht.|The new @ leaks in two places.
An zwei Stützen ist die Last größer als geplant.|Two columns carry more load than planned.
Jeden Monat planen, auf der Baustelle entscheiden, Termine halten|Plan every month, make decisions on site, meet deadlines
Andere Aufträge suchen|Look for other jobs
Anspruchsvoll|Demanding
Anspruchsvoll.|Demanding.
Erwartet hohe Güte und zahlt # % mehr|Expects high quality and pays # % more
Erwartet hohe Güte und zahlt # % mehr.|Expects high quality and pays # % more.
Will Güte @|Wants quality: @
@ beginnen|Start @
Auf Erfahrung vertrauen|Trust your experience
Auf Glück hoffen|Hope for luck
Auf Tauwetter warten|Wait for a thaw
Auf dem Gerüst sind es # Grad.|It is # degrees on the scaffolding.
Auftragssumme #.|Contract value #.
Aufwendig begradigen|Straighten it at some cost
Deine Firma läuft gemütlich, fast alles geht von allein|Your company runs at a relaxed pace, almost everything happens by itself
Auslastung|Use of capacity
Ausnahme beantragen|Apply for an exemption
Ausschalten|Turn off
Einschalten|Turn on
@, @ und andere Regionen|@, @ and other regions
Bahn, @ und andere Regionen|Railway, @ and other regions
Bauleitung|Site management
Bauleitung.|Site management.
Beliebt bei den Kunden.|Popular with customers.
Gründlich, aber langsam.|Thorough but slow.
Hält das Geld zusammen.|Keeps costs down.
Schnell, aber mit mehr Mängeln.|Fast, but with more defects.
Gründlich, aber langsam|Thorough but slow
Schnell, aber mit mehr Mängeln|Fast, but with more defects
Beliebt bei den Kunden|Popular with customers
Hält das Geld zusammen|Keeps costs down
Einteilung.|Scheduling.
Verteilt Team, Baumaschinen, Schichten und Bauleitungen.|Assigns the team, machines, shifts and site managers.
Produktion.|Production.
Stellt nach Bedarf her und wartet die Maschinen.|Produces to demand and services the machines.
Hausverwaltung|Property management
Hausverwaltung.|Property management.
Kümmert sich um Mieter und hält die Häuser in Schuss.|Looks after tenants and keeps the buildings in good shape.
Vertrieb|Sales
Vertrieb.|Sales.
Nimmt passende Aufträge an und gibt Angebote ab.|Accepts suitable jobs and submits bids.
Geologie.|Geology.
Sucht neue Vorkommen, bevor die alten leer sind.|Finds new deposits before the old ones run dry.
Baustellen ohne Kolonne|Sites without a crew
Baustoffe zukaufen kostet # % weniger|Buying in materials costs # % less
Baut mit Krall|Builds with Krall
Bautempo #× mit @|Building speed #× with @
Bautempo #×.|Building speed #×.
noch ohne Team|no team yet
Zukaufen kostet deutlich mehr als selbst herstellen, spart aber Zeit.|Buying in costs much more than making it yourself, but it saves time.
Der Kunde ist enttäuscht.|The customer is disappointed.
Bei diesem Wind sollte kein @ arbeiten.|No @ should work in this wind.
Bei minus acht Grad bindet der @ nicht richtig ab.|At minus eight degrees the @ does not set properly.
Bei uns sind es zwölf Grad, und die Kinder schlafen in Mützen.|It is twelve degrees in here, and the children sleep in woolly hats.
Belohnungen und Kredite|Rewards and loans
Beschwerde der Nachbarn|Complaint from the neighbours
Beste Qualität|Best quality
Betriebskosten|Running costs
Bewerbungen|Applications
Billig|Cheap
Billige Restware|Cheap leftover stock
Bis zu drei Sterne im Monat|Up to three stars a month
Gewinnziel, Termine und zufriedene Kunden.|profit target, deadlines and happy customers.
Gewinnziel|Profit target
Gewinnziel im @|Profit target for @
Bisher|So far
Alle Übergaben mit mindestens # Sternen|All handovers with at least # stars
Kein Gebäude übergeben|No building handed over
Prämie für deine Sterne|Bonus for your stars
Ziele im @|Goals for @
Alle Termine halten|Meet every deadline
Kolonne fehlt|No crew assigned
Weit hinter dem Plan|Far behind schedule
Jeder Stern bringt # und Ruf.|Each star brings # and renown.
Bringt #|Brings #
Dachdecker mit freier Woche|Roofers with a free week
Darauf weiterbauen|Build on top of it
Das @ ist gegossen.|The @ has been poured.
Wie lange darf es ruhen?|How long may it rest?
Das Fernsehen ist da|The TV crew is here
Das Spiel wartet auf deine Entscheidungen|The game waits for your decisions
Das Team bietet an, auch abends zu arbeiten.|The team offers to work evenings too.
Das Team kann am Wochenende durcharbeiten.|The team can work through the weekend.
Das Vertrauen siehst du unter „Aufträge“, „Kunden“.|You can see trust under “Jobs”, “Customers”.
Das Wasser läuft die Treppe hinunter.|Water is running down the stairs.
Das hat dich gebremst|What slowed you down
Dazuholen|Bring them in
Dein Team|Your team
Deine Bank|Your bank
Deine Firma läuft jetzt gemütlich.|Your company now runs at a relaxed pace.
Deine erste @ steht! Ab jetzt planst du jeden Monat, entscheidest auf den Baustellen und bekommst am Ende eine Abrechnung.|Your first @ is finished! From now on you plan every month, make decisions on your sites and get a report at the end.
Unter „Heute“ steht immer, was ansteht.|“Today” always shows what needs doing.
Dem @ die Bergung bezahlen|Pay the @ to recover it
Den @ gibt es ab Stufe #, @.|The @ is available from stage #, @.
@ wartet die Maschinen jeden Monat.|@ services the machines every month.
Der @ braucht einen @.|The @ needs a @.
Stell ihn unter „Firma“, „Team“ ein.|Hire one under “Company”, “Team”.
Der @ kommt nicht weiter.|The @ cannot get any further.
Unter dem @ liegt harter Fels.|There is hard rock beneath the @.
Der Boden ist gefroren|The ground is frozen
Der Brandschutz|Fire safety
Der Dachstuhl steht.|The roof frame is up.
Das Team möchte feiern.|The team wants to celebrate.
Der Kunde fragt nach Solarzellen.|The customer asks about solar panels.
Der Kunde möchte mehr Licht|The customer wants more light
Der Kunde steht vor der Tür und möchte schon hinein.|The customer is at the door and would like to come in already.
Der Lärm beginnt ihnen zu früh am Morgen.|The noise starts too early in the morning for them.
Der Maler hat das Treppenhaus grün gestrichen.|The painter has painted the stairwell green.
Der Plan für diesen Monat steht.|This month’s plan is set.
Am Ersten planst du neu.|You plan again on the first.
Der Prüfer verlangt breitere Fluchtwege.|The inspector demands wider escape routes.
Der Putz trocknet nicht|The plaster won’t dry
Der Trompeterin kündigen|Give the trumpeter notice
Der Zulieferer streikt|The supplier is on strike
Knappe Termine bringen mehr Geld.|Tight deadlines bring more money.
Neue Anfragen kommen laufend dazu.|New requests keep coming in.
Die Ausstattung|The interior fittings
Die Berufsschule fragt nach Plätzen auf deiner Baustelle.|The trade school asks for places on your site.
Die Bohrungen haben drei Stellen gefunden|The test drillings found three places
Die Fassade bröckelt|The façade is crumbling
Die Heizung ist ausgefallen|The heating has failed
Die Häuser in der Nachbarschaft sind teurer geworden.|Homes in the neighbourhood have become more expensive.
Die Kasse ist leer|The till is empty
Die Mieter machen lassen|Leave it to the tenants
Die Rechnungen lassen sich gerade nicht bezahlen.|The bills can’t be paid right now.
Wir finden eine Lösung.|We will find a solution.
Die Statikerin hat Fragen|The structural engineer has questions
Die Wände sind noch feucht, die Maler warten.|The walls are still damp and the painters are waiting.
Die Zeit läuft weiter, sobald dein Plan steht|Time moves on as soon as your plan is set
Diese Anfrage ist abgelaufen.|This request has expired.
Diesen Monat eingeladen|Invited this month
Dir fehlt|You are short of
Drei Azubis|Three apprentices
Drumherum bauen|Build around it
Du entscheidest selbst|You decide yourself
Du planst jeden Monat, entscheidest auf den Baustellen und hältst Termine ein.|You plan every month, make decisions on your sites and meet deadlines.
Du stellst sie unter „Firma“, „Führung“ ein.|You hire them under “Company”, “Management”.
Du verteilst das Team auf die Baustellen.|You assign the team to the sites.
Später kann das eine Führungskraft übernehmen.|Later a manager can take over.
Durcharbeiten|Work through
Eilig.|In a hurry.
Hat # % weniger Zeit und zahlt # % mehr.|Has # % less time and pays # % more.
Hat # % weniger Zeit und zahlt # % mehr|Has # % less time and pays # % more
Eimer darunterstellen|Put a bucket underneath
Ein @ zum Ausleihen|A @ to borrow
Mit Mängeln zahlt der Kunde weniger, und eine Reklamation ist wahrscheinlich.|With defects the customer pays less, and a complaint is likely.
Ein Bauplatz ist frei|A building plot is free
Ein Gutachten gibt Sicherheit, kostet aber Geld.|A survey gives certainty but costs money.
Ein Haus braucht Pflege|One building needs care
Ein Händler bietet Mauersteine zum halben Preis an.|A trader offers bricks at half price.
Ein Kamerateam möchte die Baustelle filmen.|A camera team wants to film the site.
Ein Kollege leiht dir für ein paar Tage seinen größten @.|A colleague will lend you their biggest @ for a few days.
Ein Monat keine Miete|One month without rent
Ein Nest im Dachstuhl|A nest in the roof frame
Ein Turmfalke brütet genau über dem Eingang.|A kestrel is nesting right above the entrance.
Einbauen|Install them
Eine Wand steht drei Zentimeter aus dem Lot.|A wall is three centimetres out of true.
Eine Anzeige bringt sofort neue Anfragen|An advert brings new requests at once
Eine Familie und eine Werbeagentur wollen dieselben Räume.|A family and an advertising agency want the same rooms.
Eine Firma aus dem Nachbarort hat gerade Zeit.|A company from the next town has time right now.
Eine Führungskraft nimmt dir Arbeit ab|A manager takes work off your hands
Eine Kolonne ist frei|One crew is free
# Kolonnen sind frei|# crews are free
Eine Prüferin geht mit dir durch das Haus, bevor der Kunde kommt.|An inspector walks through the building with you before the customer comes.
Eine Zusatzschicht macht eine Linie # % schneller.|An extra shift makes a line # % faster.
Vergeben|Assigned
Einen Tag Zeit nehmen|Take a day for it
Einstellen|Hire
Einstellen #|Hire #
Einteilen|Assign
Endspurt|Final push
Entlassen|Dismiss
Entscheiden|Decide
Entscheidung offen|Decision pending
Erfahrung +# für alle|Experience +# for everyone
Baustellen # % langsamer|sites # % slower
Ergebnis im Monat|Result for the month
Ergiebige Ader|Rich vein
Ersatz einfliegen lassen|Fly in replacements
Erschöpft.|Exhausted.
Fördert nur noch # %|Yields only # %
Fördert nur noch # %.|Yields only # %.
Ertrag # %|Yield # %
Es liegen dreißig Zentimeter, und es schneit weiter.|There are thirty centimetres and it is still snowing.
Es tropft|It’s dripping
Fabrik # % schneller|Factory # % faster
Verschleiß doppelt|double wear
Falsche Farbe|Wrong colour
Geduldig|Patient
Geduldig.|Patient.
Fassade erneuern|Renew the façade
Fehlendes zukaufen #|Buy what’s missing #
Fels im Boden|Rock in the ground
Feste planst du unter „Firma“, „Stadt“.|You plan festivals under “Company”, “City”.
Feste und Beleuchtung|Festivals and lighting
Flacher gründen|Shallower foundations
Folgen deiner Entscheidungen|Results of your decisions
Früh anfangen, mittags Pause|Start early, break at midday
gutes Bauwetter.|good building weather.
Löhne und Betrieb kosten diesen Monat etwa #.|Wages and running costs are about # this month.
Förderschicht|Mining shift
Führung|Management
Führungskräfte|Managers
Führungskräfte gibt es ab Stufe #, @.|Managers are available from stage #, @.
Führungskräfte nehmen dir Aufgaben ab, jede auf ihre Art.|Managers take tasks off your hands, each in their own way.
Bauleitungen entscheiden auf ihrer Baustelle selbst und übergeben fertige Gebäude.|Site managers make the decisions on their site and hand over finished buildings.
Ab Erfahrung # schaffen sie zwei Baustellen.|From experience # they can handle two sites.
Garten anlegen|Create a garden
Gibt dir # % mehr Zeit und zahlt # % weniger.|Gives you # % more time and pays # % less.
Gibt dir # % mehr Zeit und zahlt # % weniger|Gives you # % more time and pays # % less
Gegen Aufpreis|For a surcharge
Gehört dir, steht aber gerade leer.|It is yours but currently empty.
Gekauft und ausgebaut|Bought and expanded
Geld|Money
Genau|Exact
Genau.|Exact.
Verspätung kostet doppelt Vertrauen|Lateness costs double trust
Verspätung kostet doppelt Vertrauen.|Lateness costs double trust.
Gestern lag ein Stück Putz auf dem Gehweg.|Yesterday a piece of plaster was lying on the pavement.
Gleich lassen|Leave as is
Grabung abwarten|Wait for the dig
Großeinkauf|Bulk buying
Großes Fest|Big party
Großes Vorkommen|Large deposit
Gutachten bestellen|Order a survey
Güte|Quality
Güte #|quality #
Güte +#|quality +#
Güte @|quality: @
Güte +# auf jeder Baustelle|Quality +# on every site
Risiko halbiert|risk halved
# % langsamer|# % slower
Halte den Termin ein, der bei jeder Baustelle steht.|Meet the deadline shown for every site.
Heizlüfter verteilen|Hand out fan heaters
Heizmatten auslegen|Lay out heating mats
Hinter dem Haus ist doch noch Platz.|There is still room behind the building.
Hitzewelle|Heatwave
Hochbeete aufstellen|Set up raised beds
Hochwertig|High-quality
Sparsam.|Thrifty.
Schaut weniger auf Güte und zahlt # % weniger|Cares less about quality and pays # % less
Schaut weniger auf Güte und zahlt # % weniger.|Cares less about quality and pays # % less.
Im Erdgeschoss sollen die @ größer werden.|The @ on the ground floor should be larger.
Im Zeitplan|On schedule
Im dritten Stock wird jede Nacht Trompete geübt.|Someone practises the trumpet every night on the third floor.
Im vierten Stock schwankt das Gerüst.|The scaffolding sways on the fourth floor.
In den Wänden zeigen sich Risse, und eine Tür klemmt.|Cracks are showing in the walls and a door is jamming.
Ingenieur|Engineer
Ist der Boden fest genug?|Is the ground firm enough?
Je schlechter der Zustand, desto weniger Miete|The worse the condition, the lower the rent
Kaufen, Routen, Auslastung|Buying, routes, use of capacity
Kaum pünktlich zu schaffen|Hardly doable on time
Kein Platz|No room
Keine|None
Keine Zeit|No time
Keine weiteren Folgen|No further effects
Kette ansehen|View the chain
Kolonnen|Crews
Kostet Zinsen|Costs interest
Kredit aufnehmen|Take out a loan
Kunden|Customers
Kunden ab # Vertrauen|Customers with # trust or more
Kundenbesuche|Customer visits
Vertrauen aller Kunden +#|Trust of all customers +#
Kurz anstoßen|A quick toast
Lager räumen|Clear the store
Leitet # von # Baustellen.|Runs # of # sites.
Löhne # % und Betriebskosten # % niedriger|Wages # % and running costs # % lower
Löhne und Betrieb|Wages and running costs
Maler, Elektriker und Fliesenleger stehen sich im Weg.|Painters, electricians and tilers are in each other’s way.
Material und mehr|Materials and more
Mauern aus alter Zeit|Ancient walls
Miete dauerhaft +# %|Rent up # % for good
Mieten|Rents
Mieten anpassen|Adjust the rents
Mieter|Tenants
Mieterfest|Tenants’ party
Mit Zuschlag bezahlen|Pay extra for it
Mitten im Baufeld liegt eine Leitung, die in keinem Plan steht.|There is a pipe in the middle of the site that is on no plan.
Monatsplan|Monthly plan
Monatsplan @|Plan for @
Monatssterne|Monthly stars
Morgen soll es stürmen, und das @ ist erst halb fertig.|A storm is forecast for tomorrow and the @ is only half finished.
Mängel zu # %|Defects # % likely
Nach Bedarf, braucht Produktionsleitung|To demand, needs a production manager
# % gibt es bei der Übergabe, je nach Sternen etwas mehr oder weniger.|You get # % at handover, slightly more or less depending on the stars.
Verspätung kostet jeden Tag Geld und Vertrauen.|Every day late costs money and trust.
Nacheinander arbeiten lassen|Let them work one after another
Nachlass anbieten|Offer a discount
Nachtschicht, bis es dicht ist|Night shift until it is sealed
Netz spannen|Put up a net
Neu aufbauen|Set it up again
Neu berechnen lassen|Have it recalculated
Neu eindecken|Re-cover it
Neu streichen|Repaint
Neue Aufträge|New jobs
Neue Kunden zahlen # % weniger.|New customers pay # % less.
Neuer Kunde|New customer
Neues Vorkommen suchen #|Look for a new deposit #
Nicht beachten|Ignore it
Nicht reagieren|Don’t react
Nimm deinen ersten Bauauftrag an.|Accept your first building job.
@ wünscht sich eine @.|@ would like a @.
Noch kein Gebäude|No building yet
Nur das Rohr flicken|Only patch the pipe
Nur diesen Fehler beheben|Fix only this mistake
Nur vorbereiten|Only prepare for it
Ohne Termine und Entscheidungen auf der Baustelle.|No deadlines and no decisions on site.
Team und @ regeln fast alles allein.|Team and @ handle almost everything themselves.
Pack # Mal unter „Baustellen“ selbst mit an|Lend a hand # times under “Sites”
Phase # % schneller|Phase # % faster
Pfähle setzen|Drive piles
Planen, bauen, abrechnen|Plan, build, settle up
Platz in der Führung|Management position
Probenraum im Keller einrichten|Set up a rehearsal room in the basement
Problem gelöst|Problem solved
Prämie|Bonus
Prüfen lassen|Have it inspected
Prüfung vor der Abnahme|Inspection before handover
Pünktlich|On time
Pünktlich übergeben|Handed over on time
Rabatt geben|Give a discount
Reicht etwa # Monate|Lasts about # months
Reicht noch etwa # Monate|Lasts about # more months
Reicht noch etwa # Monate.|Lasts about # more months.
Reicht noch etwa einen Monat|Lasts about one more month
Reicht noch etwa einen Monat.|Lasts about one more month.
Reicht noch weniger als einen Monat|Lasts less than one more month
Reicht noch weniger als einen Monat.|Lasts less than one more month.
Reklamation|Complaint
Risiko für Mängel|Risk of defects
Rohr und Böden erneuern|Replace the pipe and floors
Ruf # %|Renown # %
Rundgang machen|Give a tour
Räumen lassen|Have it cleared
Rücksicht nehmen|Be considerate
Sanierungsplan der Bank|The bank’s rescue plan
Sauber beheben|Fix it properly
Schenken|Give it for free
Schick deine Kolonne mit dem Pluszeichen auf die Baustelle.|Send your crew to the site with the plus sign.
Ohne sie geht es kaum voran.|Without it there is hardly any progress.
Schick sie auf eine Baustelle|Send it to a site
Schick sie auf die Baustellen|Send them to the sites
Schiefe Wand|Crooked wall
Häuser brauchen Pflege|Buildings need care
Schild ankleben|Put up a sign
Schlechtes Wetter|Bad weather
Schnee auf dem @|Snow on the @
Schnee und Kälte bremsen den Bau nicht|Snow and cold don’t slow down building
Selbst machen|Do it yourselves
Selbst mit anpacken|Lend a hand
So lassen|Leave it
Sofort weiterbauen|Keep building right away
Solides Vorkommen|Solid deposit
Sonst sinkt die Miete|Otherwise the rent falls
Sorgfalt|Care
Sparmonat|Savings month
Sportlicher Termin|Tight deadline
Sprengen lassen|Have it blasted
Sprinkler einbauen|Install sprinklers
Später anfangen|Start later
Stammkunden ab # Vertrauen|Regular customers with # trust or more
Starker Wind|Strong wind
Stellen abdichten|Seal the spots
Strahler schaltest du unter „Firma“, „Stadt“ frei.|You unlock spotlights under “Company”, “City”.
Streit im Treppenhaus|Row in the stairwell
Strom vom @|Power from the @
Sturmwarnung|Storm warning
Such ein neues Vorkommen|Look for a new deposit
Tauwetter abwarten|Wait for a thaw
Termin #. @, voraussichtlich fertig am #. @|Deadline # @, expected to finish on # @
Trockner aufstellen|Set up dryers
Trotzdem betonieren|Pour the concrete anyway
Trotzdem heben|Lift anyway
Trotzdem weiterbauen|Keep building anyway
Um # % erhöhen|Raise by # %
Um Geduld bitten|Ask for patience
Umlegen lassen|Have it rerouted
Umsetzen lassen|Have it relocated
Unter der Erde liegen Reste eines römischen Hauses.|The remains of a Roman house lie underground.
@ (abziehen)|@ (move)
@ hat eingeteilt|@ has assigned
@ teilt ein|@ assigns
gerade niemand frei|nobody free right now
@ verteilt das Team.|@ assigns the team.
Verputzen und schweigen|Plaster over it and say nothing
Verstärken|Reinforce
Vertrauen #|Trust #
Vertrauen # bei allen Kunden|Trust # with all customers
Vertrauen +#|Trust +#
Vertrauen wächst durch pünktliche und gute Arbeit.|Trust grows through punctual, good work.
Ab # zahlen Kunden mehr, bis zu # %.|Above # customers pay more, up to # %.
Unter # bauen sie für einige Monate mit Krall.|Below # they build with Krall for a few months.
Mit jeder Stufe steigen ihre Ansprüche an die Güte.|Their quality demands rise with every stage.
Zeit für ein Essen hast du nur einmal im Monat.|You only have time for one dinner a month.
Verzichten|Skip it
Voll aushärten|Let it cure fully
Volldampf|Full steam
Volle Fahrt|Full speed
Von Hand heben|Lift by hand
Vorhaben|Focus
Vorkommen geht zu Ende|Deposit is running out
Vorrang|Priority
Vorsichtig abtragen|Remove it carefully
Wackeliges Gerüst|Wobbly scaffolding
Warten|Wait
Wartet auf dich|Waiting for you
Wasser in der Baugrube|Water in the pit
Wasser, Eis und Schatten|Water, ice and shade
Wasserrohrbruch|Burst water pipe
Weiter zum Monatsplan|On to the monthly plan
Weiterarbeiten|Keep working
Weiterbildung|Training
Weitere Aufgaben|More tasks
Weitermachen|Carry on
Welche Böden und Türen kommen hinein?|Which floors and doors should go in?
Wer dir vertraut|Who trusts you
Wer im Bad das Licht anmacht, klingelt an der Haustür.|Turning on the bathroom light rings the doorbell.
Werbung|Advertising
Wichtige Teile hängen im @ fest.|Important parts are stuck at the @.
Wie üblich|As usual
Winterfest|Winter-proof
Wird knapp|Will be tight
Wird schon halten|It will hold
Wirklich entlassen?|Really dismiss?
Wirklich umstellen?|Really switch?
Wochenende ist frei|Weekends are off
Wunsch nach einem Garten|Wish for a garden
Wähle ein Vorhaben und verteile dein Team.|Choose a focus and assign your team.
Zeit für das Richtfest|Time for the topping-out party
Zeit für die Übergabe|Time for the handover
Zu den Baustellen|To the sites
Zu spät|Late
Zu viele Handwerker|Too many tradespeople
Zufriedenheit #|Satisfaction #
Zum Essen einladen #|Invite to dinner #
Zum Grillen einladen|Invite them to a barbecue
Zum Team|To the team
Zurückweisen|Reject
Zusatzschichten|Extra shifts
Zuschütten|Fill it in
Zustand +# %|Condition +# %
Zwei Bewerber|Two applicants
Zwei zusätzliche Anfragen|Two extra requests
Ruf steigt|renown rises
Zweite Schicht|Second shift
Zählt für deine Etappe|Counts towards your stage goal
einen Monat|one month
frei|free
genug da|enough in store
im Einsatz|in use
und # weitere|and # more
von # @|of # @
von # @,|of # @,
von # Kolonnen,|of # crews,
von # Kolonnen|of # crews
woanders abziehen|move from elsewhere
Ändert nichts|Changes nothing
Über Nacht ist Grundwasser eingedrungen.|Groundwater seeped in overnight.
Überstreichen|Paint over it
Überstunden|Overtime
Übungszeiten festlegen|Set practice hours`);
// Großprojekte
rd(ENN,`Feriendorf am Waldrand|Forest Edge Holiday Village
Gemeinde Auental|Auental council
Wohnsiedlung Sonnenhang|Sunny Slope Estate
Gewerbepark Süd|South Business Park
Wirtschaftsförderung|business development agency
Stadtviertel am Fluss|Riverside Quarter
Stadt und Land Wohnen|Town and Country Homes
Messegelände|Exhibition Grounds
Messegesellschaft|exhibition company
Universitätsstadt|University Town
Kultusministerium|ministry of education
Autobahnkreuz|Motorway Junction
Autobahnamt|motorway authority
Containerhafen|Container Port
Hafenverwaltung|port authority
Neuer Hauptbahnhof|New Central Station
Eisenbahngesellschaft|railway company
Fusionskraftwerk|Fusion Power Station
Zwölf Länder gemeinsam|twelve countries together
Schnellbahn quer durchs Land|Cross-Country Maglev
Verkehrsministerium|ministry of transport
Planstadt für eine Million Menschen|New City for a Million People
Regierung|government
Weiss und Söhne|Weiss and Sons
Nora Stahl|Nora Stahl`);
rd(EN,`Riesige Ausschreibungen|Huge tenders
Zurück zur Liste|Back to the list
Großprojekt leiten|Run the major project
Bezahlt jeden Bauabschnitt, sobald genug Geld da ist|Pays for every stage as soon as there is enough money
Bald warten auch riesige Projekte mit Ausschreibung.|Soon there will also be huge projects to bid for.
Deine erste große Ausschreibung wartet.|Your first major tender is waiting.
Schreib ein Angebot unter „Aufträge“, „Großprojekte“.|Write a bid under “Jobs”, “Major projects”.
Zuschlag! Du bekommst # Anzahlung und kannst sofort anfangen.|You won the contract! You receive a down payment of # and can start right away.
Weiter|Continue
Güte @, Risiko für Mängel # %.|Quality: @, risk of defects # %.
# von #, im Lager #|# of #, # in storage
# Tage zu spät|# days late
# Tag zu spät|# day late
Großprojekte|Major projects
Großprojekt|Major project
Große Ausschreibungen gibt es ab Stufe #, @.|Major tenders are available from level #, @.
Riesige Bauvorhaben werden ausgeschrieben.|Huge building projects are put out to tender.
Das beste Angebot bekommt den Zuschlag.|The best bid wins the contract.
Gebaut wird in mehreren Abschnitten auf eigenem Gelände südlich vom Fluss, und mit jeder Stufe werden die Projekte größer.|You build in several stages on separate land south of the river, and the projects get bigger with every level.
Offene Ausschreibungen|Open tenders
Weitere Ausschreibungen: #|More tenders: #
Kleinere Ausschreibungen: #|Smaller tenders: #
Du kannst immer nur ein Großprojekt gleichzeitig bauen.|You can only build one major project at a time.
Gerade ist nichts ausgeschrieben.|There are no tenders right now.
Mit der nächsten Etappe oder Stufe kommen neue Projekte.|New projects arrive with the next milestone or level.
Zu den Großprojekten|Go to major projects
Ausschreibung entschieden|Tender decided
Großprojekt fertig|Major project finished
Nächster Bauabschnitt|Next stage
Ausschreibung offen|Tender open
Angebot nicht abgegeben|Bid not submitted
Angebot abgegeben|Bid submitted
Angebot abgegeben.|Bid submitted.
In zehn Tagen werden alle Angebote geöffnet.|All bids will be opened in ten days.
so viel wie # Wohnhäuser|as much as # houses
# Bauabschnitte|# stages
etwa # Monate Bauzeit|about # months to build
etwa einen Monat Bauzeit|about one month to build
#× @ gebaut|#× @ built
# für den ersten Bauabschnitt|# for the first stage
Du hast #|You have #
Neue Ausschreibung|New tender
Angebot schreiben|Write a bid
Dein Angebot|Your bid
Chance auf den Zuschlag|Chance of winning
Überschuss, wenn alles gut geht|Surplus if all goes well
Billiger, schneller oder besser geplant: So steigt deine Chance.|Cheaper, faster or better planned: that raises your chances.
Preis|Price
Preis # %|Price # %
Bauzeit|Building time
Kürzer bringt mehr Punkte, Verspätung kostet Geld|Shorter earns more points, delays cost money
Kürzer bringt mehr Punkte|Shorter earns more points
Schnell|Fast
Mit Reserve|With slack
Konzept|Concept
Mehr Aufwand bringt mehr Punkte und bessere Güte|More effort earns more points and better quality
Schlicht|Plain
Vorbildlich|Exemplary
kostet #|costs #
ohne Aufpreis|no extra cost
Bewertung|Scoring
Erfahrung|Experience
Letzte Runde|Last round
Zusammen|Total
Mitbewerber|Competitors
Sie kommen auf # bis # Punkte.|They score # to # points.
Angebot abgeben|Submit bid
Du|You
Zuschlag!|You won the contract!
Zuschlag! Du baust: @|You won! You are building: @
Ausschreibung verloren: @|Tender lost: @
Du bekommst # Anzahlung und kannst sofort anfangen.|You receive a down payment of # and can start right away.
Diesmal hat es nicht gereicht.|It was not enough this time.
In einem Monat wird neu ausgeschrieben, dann bekommst du sechs Punkte mehr.|There will be a new tender in a month, and you will get six extra points.
Zur Großbaustelle|To the major site
Dein Angebot liegt vor: #|Your bid is in: #
Öffnung der Angebote|Bids are opened
Fertig, bereit zur Eröffnung|Finished, ready to open
Der nächste Bauabschnitt ist noch nicht bezahlt|The next stage has not been paid for yet
Geht weiter, sobald du in der Heimat bist|Continues once you are back home
Auftragssumme #|contract value #
Pünktlich fertig|Finished on time
Fertig gebaut|Finished
Bei der Abnahme wurden Mängel gefunden.|Defects were found at the final inspection.
Danach bekommst du # im Monat für die Wartung.|After that you receive # per month for maintenance.
Feierlich eröffnen #|Grand opening #
Bauabschnitt # von #|Stage # of #
Fertig zu # %, danach kommen # Abschlag|# % done, then a payment of # follows
Nach diesem Abschnitt kommen # Abschlag|A payment of # follows after this stage
Nachunternehmer|Subcontractor
# % schneller, #|# % faster, #
Material zuerst hierher|Materials here first
Andere Baustellen warten|Other sites wait
Andere Baustellen gehen vor|Other sites come first
Bauabschnitt beginnen #|Start stage #
Es fehlen noch #.|You are still # short.
Bauabschnitte und Vertrag|Stages and contract
Jeder Bauabschnitt wird vorher bezahlt, für Planer, Maschinen und Fachfirmen.|Each stage is paid for in advance, for planners, machines and specialist firms.
Nach jedem Abschnitt kommt ein Abschlag, der Rest bei der Eröffnung.|You receive a payment after each stage and the rest at the opening.
Wirklich kündigen?|Really cancel?
Vertrag kündigen, Strafe #|Cancel contract, penalty #
Vertrag gekündigt: @|Contract cancelled: @
Wartungsverträge bringen dir # im Monat.|Maintenance contracts earn you # per month.
Wartungsverträge|Maintenance contracts
Der Wartungsvertrag bringt # im Monat.|The maintenance contract earns # per month.
ab Etappe #|from milestone #
@, # %|@, # %
# von # eröffnet|# of # opened
Großprojekt, eröffnet|Major project, open
Großprojekt, # % gebaut|Major project, # % built
Eröffne das Bauwerk unter „Aufträge“, „Großprojekte“.|Open it under “Jobs”, “Major projects”.
Bauabschnitt # von # fertig, Abschlag #|stage # of # finished, payment #
@ eröffnet: #, Ruf +#|@ opened: #, renown +#
Großprojekte in dieser Stufe|Major projects at this level
Die Ausschreibungen stehen unter „Aufträge“, „Großprojekte“.|The tenders are listed under “Jobs”, “Major projects”.
Ganz groß|Thinking big
Eröffne ein Großprojekt|Open a major project
Baumeister des Landes|Master builder of the country
Eröffne acht Großprojekte|Open eight major projects
Leitet das Großprojekt, bezahlt jeden Bauabschnitt und entscheidet dort selbst|Runs the major project, pays for every stage and makes the decisions there
Ute Planck teilt ein: #× Kolonne|Ute Planck assigns: #× crew
Zwölf Ferienhütten rund um einen Badeteich.|Twelve holiday cabins around a swimming pond.
# Wohnhäuser mit Straßen, Gärten und Kita.|# houses with streets, gardens and a nursery.
Acht Hallen, ein Bürohaus und eine eigene Zufahrt.|Eight halls, an office block and its own access road.
Wohnungen für # Menschen, Läden und eine Promenade.|Homes for # people, shops and a promenade.
Fünf Hallen, ein Turm und Platz für # Gäste am Tag.|Five halls, a tower and room for # visitors a day.
Hörsäle, Labore, Bibliothek und Wohnheime auf einem Hügel.|Lecture halls, labs, a library and student housing on a hill.
Zwei Autobahnen, vier Schleifen und eine Raststätte.|Two motorways, four loops and a service area.
# Meter Kaimauer und Kräne, so hoch wie ein Hochhaus.|# metres of quay wall and cranes as tall as a tower block.
Zwölf Gleise unter einem Glasdach, mitten in der Stadt.|Twelve tracks under a glass roof, right in the city centre.
Strom wie in der Sonne, für vier Millionen Haushalte.|Power made like in the sun, for four million homes.
# Kilometer auf Stelzen, von Küste zu Küste in zwei Stunden.|# kilometres on stilts, coast to coast in two hours.
Eine ganze Stadt auf der grünen Wiese, mit Park, See und eigener Bahn.|A whole city built from scratch, with a park, a lake and its own railway.
Wege und Teich|Paths and pond
Hütten aufstellen|Put up the cabins
Dächer decken|Tile the roofs
Spielplatz und Stege|Playground and jetties
Straßen und Leitungen|Streets and pipes
Fundamente|Foundations
Mauern hochziehen|Build the walls
Dachstühle|Roof trusses
Kita und Gärten|Nursery and gardens
Gelände ebnen|Level the ground
Stützen setzen|Set the columns
Hallen bauen|Build the halls
Bürohaus|Office block
Zufahrt und Tore|Access road and gates
Alte Hallen abreißen|Demolish the old halls
Uferwand|Embankment wall
Tiefgarage|Underground car park
Wohntürme|Residential towers
Fenster und Fassaden|Windows and facades
Läden und Promenade|Shops and promenade
Bodenplatten|Floor slabs
Hallen eins und zwei|Halls one and two
Hallen drei bis fünf|Halls three to five
Glasdach über den Wegen|Glass roof over the walkways
Messeturm|Exhibition tower
Technik und Parkplätze|Technical systems and parking
Hügel ebnen|Shape the hill
Hörsäle|Lecture halls
Bibliothek|Library
Labore|Labs
Wohnheime|Student housing
Mensa und Park|Canteen and park
Trasse freiräumen|Clear the route
Erste Fahrbahn|First carriageway
Pfeiler|Piers
Brücke über die Autobahn|Bridge over the motorway
Vier Schleifen|Four loops
Raststätte|Service area
Schilder und Lärmschutz|Signs and noise barriers
Fluss ausbaggern|Dredge the river
Kaimauer|Quay wall
Lagerflächen|Storage yards
Gleisanschluss|Rail connection
Containerbrücken|Container cranes
Leitstand|Control tower
Schleuse|Lock
Alten Bahnhof abreißen|Demolish the old station
Gleise und Weichen|Tracks and points
Bahnsteige|Platforms
Empfangshalle|Station hall
Glasdach|Glass roof
Anzeigen und Rolltreppen|Displays and escalators
Erdbebensichere Platte|Earthquake-proof slab
Ringfundament|Ring foundation
Reaktorhalle|Reactor hall
Magnetspulen|Magnet coils
Vakuumkammer|Vacuum chamber
Kühltürme|Cooling towers
Umspannwerk|Substation
Erster Probelauf|First test run
Strecke vermessen und roden|Survey and clear the route
Pfähle für # Stützen|Piles for # columns
Stützen im Westen|Columns in the west
Stützen im Osten|Columns in the east
Fahrweg im Westen|Guideway in the west
Fahrweg im Osten|Guideway in the east
Magnetspulen verlegen|Lay the magnet coils
Zwei Endbahnhöfe|Two terminal stations
Züge und Leitzentrale|Trains and control centre
Land vorbereiten|Prepare the land
Straßennetz|Street network
Wasser und Kanäle|Water and canals
Wohnviertel im Norden|Housing in the north
Wohnviertel im Süden|Housing in the south
Geschäftsviertel|Business district
Schulen und Kliniken|Schools and clinics
Stadtbahn|City railway
Park und See|Park and lake
Rathaus mit Goldkuppel|Town hall with a golden dome
Die Ministerin kommt|The minister is coming
Sie möchte den Grundstein legen, mit Kapelle und Fernsehen.|She wants to lay the foundation stone, with a brass band and television.
Kurzer Termin|Short visit
Bürgerinitiative|Citizens' protest
Vor dem Bauzaun stehen # Menschen mit Schildern.|# people with signs are standing outside the site fence.
Zum Infoabend einladen|Invite them to an information evening
Lärmschutz bezahlen|Pay for noise protection
Eidechsen auf der Baustelle|Lizards on the site
Auf dem Gelände leben geschützte Eidechsen.|Protected lizards live on the site.
Umsiedeln lassen|Have them relocated
Warten, bis sie umziehen|Wait until they move
Leise drumherum bauen|Quietly build around them
Eine alte Fliegerbombe|An old aerial bomb
Der Bagger ist auf eine Bombe aus dem Krieg gestoßen.|The excavator has hit a wartime bomb.
Gelände räumen und entschärfen|Clear the site and defuse it
Spezialfirma mit Roboter holen|Call specialists with a robot
Der Plan ändert sich|The plan changes
Der Auftraggeber möchte alles drei Meter breiter.|The client wants everything three metres wider.
Nachtrag stellen|Submit an additional claim
Auf eigene Kosten umplanen|Redesign at your own cost
Ein Partner ist pleite|A partner is bankrupt
Die Firma für die Leitungen hat über Nacht geschlossen.|The firm laying the pipes closed overnight.
Sofort Ersatz holen|Get a replacement at once
Die billigste Firma nehmen|Take the cheapest firm
Stahl wird teurer|Steel gets more expensive
Der Lieferant verlangt plötzlich # % mehr.|The supplier suddenly wants # % more.
Zahlen|Pay
Neu verhandeln|Renegotiate
Billigen Stahl nehmen|Take cheap steel
Die Rauchmelder melden alles, nur keinen Rauch.|The smoke detectors detect everything except smoke.
Anlage austauschen|Replace the system
Nachrüsten|Retrofit it
Wachleute mit Trillerpfeifen|Guards with whistles
Dauerregen|Endless rain
Die Baugrube ist jetzt ein See.|The excavation is now a lake.
Pumpen aufstellen|Set up pumps
Im Schlamm weiterbauen|Keep building in the mud
Krall bietet Hilfe an|Krall offers help
Viktor Krall hätte zwei große Kräne frei, gegen gutes Geld.|Viktor Krall has two large cranes to spare, for good money.
Arbeiten rund um die Uhr|Work around the clock
Mit einer Nachtschicht ginge es viel schneller.|A night shift would speed things up a lot.
Nachtschicht einrichten|Set up a night shift
Nachts ist Ruhe|Nights are for sleeping
Der Rechnungshof prüft|The audit office is checking
Ein Herr mit Aktenkoffer möchte jede Rechnung sehen.|A gentleman with a briefcase wants to see every invoice.
Alles vorlegen|Show everything
Buchprüfer beauftragen|Hire an accountant
Ihn warten lassen|Keep him waiting
Funde aus der Steinzeit|Stone Age finds
Unter dem Bauplatz liegt ein # Jahre altes Dorf.|There is a #-year-old village under the site.
Bergung bezahlen|Pay for the recovery
Tag der offenen Baustelle|Open site day
# Menschen möchten sich die Baustelle ansehen.|# people want to see the site.
Alle einladen|Invite everyone
Nur eine Schulklasse|Just one school class
Zwei Hälften, die nicht passen|Two halves that don't fit
Die beiden Bautrupps liegen # Zentimeter auseinander.|The two teams are # centimetres apart.
Zurückbauen|Take it down again
Aufwendig ausgleichen|Make a costly correction
Eine kleine Kurve einbauen|Build in a small curve
Kunst am Bau|Public art
Eine Künstlerin schlägt ein zwölf Meter hohes Huhn vor.|An artist suggests a chicken twelve metres tall.
Aufstellen|Put it up
Ein kleineres Huhn|A smaller chicken
Kein Huhn|No chicken
Das Team ist müde|The team is tired
Seit Wochen gab es kein freies Wochenende.|There has been no weekend off for weeks.
Ein paar Tage freigeben|Give them a few days off
Durchhalten|Push through
Der Probelauf|The test run
Vor der Eröffnung lässt sich alles einmal testen.|Everything can be tested once before the opening.
Gründlich testen|Test thoroughly
Kurz testen|Test briefly
Ohne Probe eröffnen|Open without a test`);
NRE=new RegExp('(?<![\\p{L}])('+Object.keys(ENN).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}])','gu');
