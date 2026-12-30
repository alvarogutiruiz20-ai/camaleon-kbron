/* ══ La pianola del saloon: música propia, compuesta para este juego y tocada al momento, sin archivos ══
 Cada pieza: u, lo que dura una parte en segundos; m, la melodía («nota:partes»); n, quién la toca; b, el acompañamiento en la parte s de la vuelta w.
 Se va apuntando medio segundo por delante para que no se atasque si el móvil está ocupado. */
const Mus=(()=>{const R=Math.random,hz=m=>440*2**((m-69)/12),BL={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 const nota=s=>s==="-"?0:12*(+s.at(-1)+1)+BL[s[0]]+(s[1]==="#"?1:s[1]==="b"?-1:0),mel=t=>t.trim().split(/[\s|]+/).map(x=>{const[n,d]=x.split(":");return[nota(n),+(d||1)]});
 let ac,g,mu={},Z=null;
 /* Las cuerdas y el piano se fabrican una vez cada tres notas y luego se afinan con la velocidad */
 function muestra(q,b){const k=q+b;if(mu[k])return mu[k];const f=hz(b);let o;
  if(q==="piano"){const S=22050,N=S*1.5|0;o=ac.createBuffer(1,N,S);const d=o.getChannelData(0);for(const[x,a,c]of[[1,1,2.6],[2.003,.55,3.6],[3.01,.3,5],[4.03,.2,7],[5.05,.1,10],[6.1,.07,14]])for(const y of[.9982,1.0018]){const w=2*Math.PI*f*x*y/S;if(w>2.9)continue;const r=Math.exp(-c/S),k=2*Math.cos(w)*r,j=r*r;let y1=a*.22*r*Math.sin(w),y2=0;for(let i=1;i<N;i++){d[i]+=y1;const z=k*y1-j*y2;y2=y1;y1=z}}for(let i=0;i<300;i++)d[i]=d[i]*Math.min(1,i/30)+(R()-.5)*.12*(1-i/300);for(let i=1;i<=900;i++)d[N-i]*=i/900;return mu[k]={o,r:1}}
  const S=44100,n=Math.round(S/f),N=S*(q==="banjo"?.7:q==="bajo"?1.3:2.4)|0;o=ac.createBuffer(1,N,S);const d=o.getChannelData(0),su=q==="banjo"?1:q==="bajo"?9:4;for(let i=0;i<n;i++)d[i]=R()*2-1;for(let z=0;z<su;z++)for(let i=0;i<n;i++)d[i]=(d[i]+d[(i+1)%n])/2;let mx=0,me=0;for(let i=0;i<n;i++)me+=d[i]/n;for(let i=0;i<n;i++)mx=Math.max(mx,Math.abs(d[i]-=me));for(let i=0;i<n;i++)d[i]*=.8/mx;
  const p=(q==="banjo"?.986:q==="bajo"?.99:.9985)/2;d[n]=d[n-1]*p*2;for(let i=n+1;i<N;i++)d[i]=(d[i-n]+d[i-n-1])*p;for(let i=1;i<=1500;i++)d[N-i]*=i/1500;return mu[k]={o,r:(n+.5)*f/S*1.0033}}
 /* Las notas se van fabricando de una en una en los ratos libres, para que al cambiar de música no haya parón */
 let hechas=false;function adelanta(){if(hechas)return;hechas=true;const l=[];for(let b=39;b<=90;b+=3)l.push(["piano",b]);for(let b=39;b<=84;b+=3)l.push(["guit",b]);for(let b=27;b<=57;b+=3)l.push(["bajo",b]);if(modo==="familia")for(let b=66;b<=90;b+=3)l.unshift(["banjo",b]);
  const sig=()=>{const x=l.shift();if(!x)return;muestra(...x);setTimeout(sig,70)};setTimeout(sig,900)}
 const pulsa=(q,m,t,v,d=9,br=0)=>{const b=Math.round(m/3)*3,{o,r}=muestra(q,b),s=ac.createBufferSource(),e=ac.createGain();s.buffer=o;s.playbackRate.value=r*2**((m-b)/12);e.gain.setValueAtTime(v,t);e.gain.setTargetAtTime(0,t+d,.06);let n=s;if(br){const w=ac.createBiquadFilter();w.type="lowpass";w.frequency.value=br;s.connect(w);n=w}n.connect(e).connect(g);s.start(t);s.stop(t+d+.4)};
 const osc=(tp,f,t,d,v,o={})=>{const s=ac.createOscillator(),e=ac.createGain(),a=o.a||.01;s.type=tp;s.frequency.setValueAtTime(o.de||f,t);if(o.de)s.frequency.exponentialRampToValueAtTime(f,t+(o.en||.06));e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+a);e.gain.setValueAtTime(v,t+Math.max(a,d*.7));e.gain.linearRampToValueAtTime(0,t+d);
  if(o.vib&&d>.4){const l=ac.createOscillator(),h=ac.createGain();l.frequency.value=5.3;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(f*o.vib,t+.5);l.connect(h).connect(s.frequency);l.start(t);l.stop(t+d+.02)}
  let n=s;if(o.lp){const w=ac.createBiquadFilter();w.type=o.tipo||"lowpass";w.frequency.value=o.lp;w.Q.value=o.q||.7;s.connect(w);n=w}n.connect(e).connect(g);s.start(t);s.stop(t+d+.02)};
 let ru;const roce=(f,q,t,d,v,tp="bandpass")=>{if(!ru){ru=ac.createBuffer(1,44100,44100);const c=ru.getChannelData(0);for(let i=0;i<44100;i++)c[i]=R()*2-1}const s=ac.createBufferSource(),w=ac.createBiquadFilter(),e=ac.createGain();s.buffer=ru;w.type=tp;w.frequency.value=f;w.Q.value=q;e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(1e-4,t+d);s.connect(w).connect(e).connect(g);s.start(t,R()*.5);s.stop(t+d+.02)};
 const I={guit:(m,t,d,v)=>pulsa("guit",m,t,v,d,2600),apag:(m,t,v)=>pulsa("guit",m,t,v,.07,1300),banjo:(m,t,v)=>pulsa("banjo",m,t,v,1),bajo:(m,t,v,d=.5)=>pulsa("bajo",m,t,v,d,900),piano:(m,t,d,v)=>pulsa("piano",m,t,v,d),
  silba:(m,t,d,v)=>{const f=hz(m);osc("sine",f,t,d,v,{a:.05,vib:.011,de:f*.965,en:.07});roce(f,16,t,d*.8,v*.5)},
  armo:(m,t,d,v)=>{const f=hz(m);for(const k of[.997,1.003])osc("sawtooth",f*k,t,d,v*.5,{a:.07,vib:.006,lp:Math.min(2600,f*3.4)});osc("square",f*2,t,d,v*.1,{a:.09,lp:2400})},
  casco:(t,v,k=0)=>{osc("sine",k?560:720,t,.05,v,{a:.002,de:k?900:1150,en:.03});roce(1500,2,t,.03,v*.7)},pie:(t,v)=>{osc("sine",58,t,.17,v,{a:.003,de:190,en:.06});roce(330,1.4,t,.07,v*1.1)},palma:(t,v)=>{roce(1500,1.1,t,.07,v);roce(1300,1.2,t+.013,.09,v*.7)},esco:(t,v)=>roce(5200,.6,t,.07,v,"highpass"),tris:(t,v)=>{roce(2600,5,t,.03,v)}};
 const AC={Am:[45,[57,60,64]],F:[41,[57,60,65]],C:[48,[55,60,64]],G:[43,[55,59,62]],E:[40,[56,59,64]],Dm:[50,[57,62,65]],Gm:[43,[58,62,67]],Bb:[46,[58,62,65]],A7:[45,[55,61,64]],D7:[50,[57,60,66]],E7:[40,[56,62,64]],G7:[43,[53,59,62]],Cm:[48,[55,60,63]],C7:[48,[58,60,64]],Fm:[41,[56,60,65]],Em:[40,[55,59,64]]},ac_=t=>t.split(" ").map(x=>AC[x]);
 const PZ={
 /* Portada: el Kbron llega al trote. Silbido, luego armónica, luego guitarra */
 portada:{u:.158,v:.44,m:mel(`E5:6 D5:2 C5:4 B4:4 | A4:12 -:4 | A4:4 C5:4 F5:6 E5:2 | C5:12 -:4 | E5:6 F5:2 G5:4 E5:4 | D5:8 B4:6 G4:2 | A4:14 -:2 | -:16 | A5:8 G5:4 F5:4 | F5:6 E5:2 C5:8 | G5:8 E5:4 C5:4 | E5:12 -:4 | D5:6 E5:2 D5:4 B4:4 | B4:6 C5:2 B4:4 G#4:4 | A4:16 | -:16`),c:ac_("Am Am F F C G Am Am F F C C G E Am Am"),
  n(m,t,d,w){w%3===0?I.silba(m+12,t,d*.95,.085):w%3===1?I.armo(m,t,d*.95,.075):(I.guit(m,t,d+.3,.3),d>1&&I.guit(m+12,t+.16,d,.1))},
  b(s,t,w){const x=s%16,[b,l]=this.c[(s>>4)%16];if(x%8===0)I.bajo(b-(b>46?12:0),t,.42,.7);if(x%8===4)I.bajo(b-(b>46?12:0)+7,t,.3,.5);if([0,2,3].includes(x%4))I.casco(t,x%4?.022:.04,x%4===3);if(x%4===2)I.apag(l[x%8>4?2:1],t,.2);if(x%4===3)I.apag(l[1],t,.13);if(x===0)l.forEach((m,i)=>I.guit(m,t+i*.028,1.5,.13))}},
 /* La sala: piano de saloon, un poco desafinado como tiene que ser */
 sala:{u:.132,v:.5,sw:.03,m:mel(`D5 E5 G5:2 E5 G5:2 B5 | D6:2 B5 G5:2 E5 D5:2 | E5 G5 C6:2 G5 C6:2 E6 | D6:3 B5 G5:4 | D5 E5 G5:2 E5 G5:2 B5 | B5:2 G#5 B5:2 D6 B5:2 | C#6:2 A5 C#6:2 B5 A5:2 | A5:3 F#5 D5:2 C#5 D5 | D5 E5 G5:2 E5 G5:2 B5 | D6:2 B5 F5:2 G5 B5:2 | C6:2 E6 C6:2 G5 E5:2 | Eb6:2 C6 Eb6:2 C6 G5:2 | D6 B5 G5 D5:2 G5 B5:2 | A5:2 C6 A5:2 F#5 D5:2 | G5:3 D5 B4:2 D5:2 | G5:4 -:4`),c:ac_("G G C G G E7 A7 D7 G G7 C Cm G D7 G G"),
  n(m,t,d,w){I.piano(m,t,d*.13+.1,.3);if(w%2&&d>1)I.piano(m-12,t,d*.13,.16)},b(s,t,w){const x=s%8,[b,l]=this.c[(s>>3)%16];if(x%4===0)I.piano(x?b-5:b,t,.22,.34);if(x%4===2)l.forEach(m=>I.piano(m,t,.12,.13));if(w%2&&x%4===2)I.esco(t,.03)}},
 /* Escribir: a hurtadillas. Bajo, chasquidos y una guitarra que cotillea */
 escribe:{u:.285,v:.55,sw:.07,m:mel(`-:2 D5 F5 A5:2 G#5 A5 | F5:2 D5:2 -:4 | -:2 G4 Bb4 D5:2 C#5 D5 | A4:4 -:4 | - Bb4 D5 F5 G#5:2 F5:2 | E5:2 C#5:2 A4:4 | D5 - A4 - F4 E4 D4:2 | -:8`),c:[[38,41,43,44],[45,44,43,41],[43,46,48,49],[38,45,44,41],[46,45,44,43],[45,40,43,45],[38,41,43,44],[45,43,41,40]],
  n(m,t,d,w){w%2?(I.silba(m+12,t,d*.26,.04)):I.guit(m,t,d*.28+.1,.34)},b(s,t){const x=s%8;if(x%2===0)I.bajo(this.c[(s>>3)%8][x/2],t,.5,.24);if(x%4===2)I.tris(t,.16);if(x%2)I.esco(t,.018)}},
 /* La pared: duelo al sol. Casi nada, un latido y un reloj */
 pared:{u:.46,v:.5,m:mel(`E3:6 F3:2 E3:8 | -:8 B3:4 A3:4 | G#3:12 -:4 | E3:4 F3:4 D3:8 | -:8 C4:3 B3 A3:4 | A3:12 -:4`),
  n(m,t,d,w){I.guit(m,t,d*.46+1,.42);if(d>7)for(let i=1;i<10;i++)I.apag(m+12,t+.9+i*.115,.03+i*.007)},b(s,t,w){const x=s%16;if(x===0)osc("sawtooth",hz(33),t,7.2,.1,{a:2.4,lp:520}),osc("sawtooth",hz(s%32?34:40),t+1.5,5.4,.045,{a:2,lp:620});if(s%4===0){I.pie(t,.34);I.pie(t+.21,.2)}I.casco(t,.013,s%2);if(x===12&&s%48===12)I.silba(81,t,1.1,.022),I.silba(76,t+1.2,1.4,.018)}},
 /* Contestar: se habla en voz alta, así que solo queda un pulso. Se acelera según le dan a la seta */
 responde:{u:.4,v:.4,m:mel("-:32"),n(){},b(s,t){const x=s%8;if(x===0)I.bajo(33,t,.5,.8);if(x===3)I.bajo(40,t,.24,.3);if(x===6)I.bajo(s%32>23?39:36,t,.3,.4);if(x%4===2)I.esco(t,.035);if(x%2)I.esco(t,.012)}},
 /* Fin de ronda y cierre: el último vals */
 fin:{u:.43,v:.6,m:mel(`E4:2 G4 | C5:3 | A4:2 C5 | G4:3 | A4:2 C5 | E5:2 D5 | D5:3 | - B4 D5 | E5:2 D5 | C5:2 Bb4 | A4:2 C5 | Ab4:2 C5 | E5:2 C5 | D5:2 B4 | C5:3 | -:3`),c:ac_("C C F C Am Am G G C C7 F Fm C G C C"),
  n(m,t,d,w){w%2?I.guit(m+12,t,d*.43+.4,.3):I.armo(m+12,t,d*.42,.07)},b(s,t){const x=s%3,[b,l]=this.c[(s/3|0)%16];x?l.forEach((m,i)=>I.guit(m,t+i*.012,.4,.1)):I.bajo(b-(b>45?12:0),t,.5,1)}},
 /* Familia: banjo, palmas y pisotones */
 familia:{u:.142,v:.5,m:mel(`B4:2 D5:2 G5:3 E5 | D5:2 B4:2 D5:4 | E5:2 G5:2 E5:2 C5:2 | D5:6 B4 A4 | B4:2 D5:2 G5:3 E5 | E5:2 G5:2 B5:4 | A5:3 G5 E5:2 C#5:2 | D5:8 | B4:2 D5:2 G5:3 E5 | D5:2 B4:2 G5:4 | C5:2 E5:2 G5:2 A5:2 | B5:4 G5:4 | A5:2 G5:2 E5:2 C5:2 | F#5:2 E5:2 D5:2 A4:2 | G4:2 B4 D5 G5:4 | -:8`),c:ac_("G G C G G Em A7 D7 G G C G C D7 G G"),
  n(m,t,d,w){w%2?(I.silba(m+12,t,d*.13,.055),I.banjo(m,t,.14)):I.banjo(m,t,.4)},b(s,t){const x=s%8,[b,l]=this.c[(s>>3)%16];if(x%4===0){I.bajo(x?b-5:b,t,.42,.3);I.pie(t,.2)}if(x%4===2){I.palma(t,.07);l.forEach(m=>I.guit(m,t,.1,.1))}if(x%2)I.banjo(l[(s>>1)%3]+12,t,.1)}}};
 const suelta=(z,s)=>{if(!z)return;const t=ac.currentTime;z.g.gain.cancelScheduledValues(t);z.g.gain.setTargetAtTime(0,t,s/3);setTimeout(()=>z.g.disconnect(),s*1000+900)};
 return{get suena(){return Z?.n||""},PZ,
 /* n: qué pieza («» para callar); vel: prisa; vol: volumen; fin: segundos de fundido */
 pon(n,vel=1,vol=1,fun=.9){ac=Son.x;if(!ac||ac.state!=="running"||Son.mudo)n="";
  if(!n){if(Z&&ac)suelta(Z,fun);Z=null;return}adelanta();const p=PZ[n],y=ac.currentTime;
  if(Z?.n!==n){suelta(Z,fun);const e=ac.createGain();e.gain.setValueAtTime(0,y);e.gain.setTargetAtTime(p.v*vol,y+.05,.5);e.connect(Son.sal());const h=ac.createGain();h.gain.value=.5;e.connect(h).connect(Son.eco());Z={n,g:e,t:y+.35,s:0,i:0,q:0,w:0,vol}}
  if(Z.vol!==vol){Z.vol=vol;Z.g.gain.setTargetAtTime(p.v*vol,y,.4)}if(Z.t<y-.3)Z.t=y+.08;g=Z.g;
  while(Z.t<y+(this.lejos||.55)){const t=Math.max(y,Z.t)+(Z.s%2?p.sw||0:0);if(Z.s===Z.q){const[m,d]=p.m[Z.i];if(m)p.n(m,t,d/vel,Z.w);Z.q+=d;if(++Z.i===p.m.length){Z.i=0;Z.w++}}p.b(Z.s,t,Z.w);Z.s++;Z.t+=p.u/vel}}}})();
