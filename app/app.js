// App für den Home-Bildschirm: offline spielbar, Hinweis zum Installieren
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{});
{const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,app=navigator.standalone||matchMedia('(display-mode:standalone)').matches;
 let no,en;try{no=localStorage.getItem('werkgrund-install');en=JSON.parse(localStorage.getItem('werkgrund-prefs'))?.lang==='en'}catch{}
 if(ios&&!app&&!no){const d=document.createElement('div');d.id='install';d.setAttribute('translate','no');d.innerHTML=en?'<p>Install as an app: tap Share, then “Add to Home Screen”.</p><button>Close</button>':'<p>Als App installieren: Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“.</p><button>Schließen</button>';d.lastChild.onclick=()=>{d.hidden=true;try{localStorage.setItem('werkgrund-install','1')}catch{}};document.body.append(d)}}
// iPhones beenden Apps im Hintergrund ohne Vorwarnung, darum beim Verlassen sofort speichern
for(const n of['visibilitychange','pagehide'])addEventListener(n,()=>{if(n==='pagehide'||document.hidden)save()},true);
