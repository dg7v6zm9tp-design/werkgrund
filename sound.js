// Ton: alles im Browser erzeugt, startet erst nach einem Klick
const PREF={snd:0,q:'mid',mus:0,lang:'de',dark:'auto',big:0,hold:1,use:{}};
const SND={c:null,rain:null,t:0};
function sndOn(){if(!PREF.snd&&!PREF.mus)return;try{if(!SND.c){const c=SND.c=new(window.AudioContext||window.webkitAudioContext)(),b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 SND.b=b;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=SND.rain=c.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=1400;g.gain.value=0;s.connect(f).connect(g).connect(c.destination);s.start()}
 SND.c.resume().catch(()=>{})}catch{SND.c=null}}
function tone(f,at,len,vol,type='triangle'){const c=SND.c,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g).connect(c.destination);o.start(t);o.stop(t+len)}
function play(n){if(!PREF.snd||!SND.c||SND.c.state!=='running')return;
 if(n==='cash'){tone(880,0,.12,.1);tone(1320,.08,.25,.1)}
 if(n==='done')[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.35,.1));
 if(n==='hammer'){tone(210+Math.random()*60,0,.07,.07,'square');tone(1500,0,.04,.02)}}
// Musik: ruhige Akkordfolge mit zufälliger Melodie, läuft unabhängig vom Spieltempo
const CHO=[[196,247,294,392],[165,196,247,330],[131,196,262,330],[147,220,294,370]];let mt=0,mi=0;
function music(dt){if(!PREF.mus||!SND.c||SND.c.state!=='running')return;if((mt-=dt)>0)return;mt=.6;const c=CHO[Math.floor(mi/8)%4],n=mi++%8;if(n===0)for(const f of c.slice(0,3))tone(f/2,0,4.6,.035,'sine');if(n===0||n===4)tone(c[0]/2,0,1.1,.06);if(n%2===0||Math.random()<.4)tone(c[Math.floor(Math.random()*4)]*2,0,.9,.022)}
function sndTick(dt){if(!SND.c)return;music(dt);SND.rain.gain.value=PREF.snd&&S.rain>0&&S.speed?.05:0;
 if((SND.t+=dt)>.55){SND.t=0;if(S.speed&&S.sites.some(s=>s&&s.p<delivered(s)))play('hammer')}}
