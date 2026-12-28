/* ══ Sonidos, todos sintetizados aquí mismo: no hay ni un archivo de audio ══ */
const vibra=x=>{try{if(!Son.mudo)navigator.vibrate?.(x)}catch{}};
const Son=(()=>{const R=Math.random;let ac,sal,eco,ru,F={},nivel=2;
 function abre(){if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();sal=ac.createGain();const c=ac.createDynamicsCompressor();sal.connect(c).connect(ac.destination);
   ru=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;
   const n=ac.sampleRate*1.6|0,b=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const e=b.getChannelData(k);for(let i=0;i<n;i++)e[i]=(R()*2-1)*(1-i/n)**3.2}eco=ac.createConvolver();eco.buffer=b;const g=ac.createGain();g.gain.value=.22;eco.connect(g).connect(sal)}
  if(ac.state!=="running")ac.resume()}
 const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(1e-4,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(1e-4,t+a+d)};
 const sale=(n,o)=>{n.connect(sal);if(o.eco!==0)n.connect(eco)};
 function ruido(f,q,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ru;b.type=o.tipo||"bandpass";b.frequency.setValueAtTime(f,t);if(o.f2)b.frequency.exponentialRampToValueAtTime(o.f2,t+a+d);b.Q.value=q;env(g,t,v,a,d);s.connect(b).connect(g);sale(g,o);s.start(t,R());s.stop(t+a+d+.05)}
 function tono(f,f2,v,a,d,o={}){const t=ac.currentTime+(o.t||0),s=ac.createOscillator(),g=ac.createGain();s.type=o.tipo||"sine";s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,v,a,d);let n=s;if(o.vib){const l=ac.createOscillator(),m=ac.createGain();l.frequency.value=o.vib;m.gain.value=f*(o.hon||.02);l.connect(m).connect(s.frequency);l.start(t);l.stop(t+a+d+.05)}if(o.paso){const w=ac.createBiquadFilter();w.type="lowpass";w.frequency.value=o.paso;s.connect(w);n=w}n.connect(g);sale(g,o);s.start(t);s.stop(t+a+d+.05)}
 function cuerda(f,t0,v=.5,o={}){const n=Math.round(ac.sampleRate/f),N=ac.sampleRate*(o.dur||2.2)|0,b=ac.createBuffer(1,N,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=R()*2-1;const k=(o.seca||.997)/2;d[n]=d[n-1];for(let i=n+1;i<N;i++)d[i]=(d[i-n]+d[i-n-1])*k;
  const s=ac.createBufferSource(),g=ac.createGain(),w=ac.createBiquadFilter(),t=ac.currentTime+t0;s.buffer=b;w.type="lowpass";w.frequency.value=o.brillo||2600;g.gain.setValueAtTime(v,t);const af=f*(n+.5)/ac.sampleRate;s.playbackRate.setValueAtTime(af*1.004,t);s.playbackRate.linearRampToValueAtTime(af,t+.08);s.connect(w).connect(g);sale(g,o);s.start(t)}
 const silba=(l)=>l.forEach(([f,t,d,f0])=>{tono(f0||f*.97,f,.13,.05,d,{t,vib:5.6,hon:.012});ruido(f,14,.05,.04,d,{t})});
 const ja=(t,f,v=.5)=>{ruido(1600,.8,.1*v,.02,.05,{t});for(const[q,g]of[[760,1],[1250,.55],[2600,.18]]){const T=ac.currentTime+t,s=ac.createOscillator(),b=ac.createBiquadFilter(),e=ac.createGain();s.type="sawtooth";s.frequency.setValueAtTime(f*1.18,T);s.frequency.exponentialRampToValueAtTime(f*.82,T+.15);b.type="bandpass";b.frequency.value=q;b.Q.value=7;env(e,T+.02,v*g,.02,.13);s.connect(b).connect(e);sale(e,{});s.start(T);s.stop(T+.25)}};
 const campana=(f,t,v=.3)=>[[1,1,2.6],[2.01,.5,1.8],[2.76,.45,1.3],[5.4,.22,.7],[8.1,.1,.4]].forEach(([k,g,d])=>tono(f*k,f*k*.998,v*g,.002,d,{t}));
 const golpe=(t,f=140,v=.8)=>{tono(f,f*.4,v,.003,.14,{t});ruido(f*8,1.2,v*.5,.001,.05,{t})};
 /* El silbido del Kbron: cuatro notas suyas, las mismas de la portada */
 const lema=t=>silba([[1318.5,t,.15],[1046.5,t+.2,.13],[1174.7,t+.38,.16],[880,t+.6,.85]]),tiq=(t,f=3600,v=.3)=>{ruido(f,7,v,.001,.018,{t,eco:0});tono(f*.42,f*.3,v*.25,.001,.02,{t,tipo:"triangle",eco:0})};
 F={
 duelo(){[[110,0],[164.8,.26],[220,.52],[261.6,.78],[233.1,1.3],[220,1.56],[207.7,1.82],[220,2.34],[110,2.36]].forEach(([f,t])=>cuerda(f,t,.42));lema(2.5)},
 silbido(){lema(0)},
 calada(){for(let i=0;i<26;i++)ruido(2500+R()*4000,3,.05+R()*.12,.002,.02,{t:R()*1.5,eco:0});ruido(900,1,.05,.6,.8,{eco:0})},
 suelta(){ruido(700,.7,.13,.25,1.5,{f2:260,eco:0})},
 cerilla(){ruido(3200,1.2,.35,.01,.12,{f2:6500});ruido(1400,.7,.25,.08,.7,{t:.12,f2:500});for(let i=0;i<9;i++)ruido(3000+R()*4000,4,.12,.002,.02,{t:.2+R()*.8})},
 puertas(){for(let k=0;k<3;k++){const v=.12/(k+1),t=k*.42;tono(260-k*30,410-k*30,v,.05,.2,{t,tipo:"sawtooth",paso:900,vib:34,hon:.05});tono(400-k*30,230,v*.8,.04,.18,{t:t+.2,tipo:"sawtooth",paso:800,vib:29,hon:.05});golpe(t+.05,120,.5/(k+1))}},
 espuelas(){for(let i=0;i<5;i++){const t=i*.34;golpe(t,95,.4);for(let j=0;j<4;j++)tono(3100+R()*2600,3000+R()*2000,.035,.001,.12+R()*.12,{t:t+.06+j*.022})}},
 disparo(){ruido(900,.3,2.2,.001,.35,{tipo:"lowpass",f2:120});tono(170,34,1.3,.001,.3);ruido(5000,.6,.5,.001,.06);for(let i=1;i<4;i++)ruido(600,.5,.25/i,.02,.3,{t:.22*i,tipo:"lowpass"})},
 pillada(){F.disparo();campana(740,.35,.34);campana(740,.8,.2);[392,493.9,587.3,784].forEach((f,i)=>cuerda(f,1.05+i*.07,.3,{brillo:5000,dur:1.2}))},
 sello(){golpe(0,90,1.3);ruido(420,1,.7,.002,.12)},
 carcajada(){[0,.19,.38,.57,.76,.95,1.5,1.69,1.88,2.07,2.26,2.9,3.12,3.36].forEach((t,i)=>ja(t,(i<6?150:i<11?172:128)*(1-.018*(i%6)),.55-.02*i));cuerda(82.4,0,.4)},
 fallo(){[[220,0],[207.6,.22],[196,.44],[185,.66]].forEach(([f,t],i)=>tono(f,f*(i>2?.8:.97),.16,.02,i>2?.7:.18,{t,tipo:"sawtooth",paso:900,vib:6}));setTimeout(()=>F.carcajada(),650)},
 pulsa(k=1){tono(150,48,.9,.003,.16);ruido(1800,1.2,.5,.001,.05);ruido(320,2,.5,.002,.12);tono(900+k*70,500,.12,.002,.09,{tipo:"triangle",t:.03})},
 rasca(k=0){ruido(2600+R()*1200+k*350,2.5,.03+k*.026,.004,.05+R()*.05,{eco:0});if(k>2)tono(90+k*22,96+k*24,.03*k,.02,.16,{tipo:"sawtooth",eco:0})},
 sirena(){tono(300,980,.22,.9,.2,{tipo:"sawtooth",paso:2200,vib:17,hon:.05});for(let i=0;i<14;i++)ruido(3000+R()*3000,6,.2,.001,.03,{t:i*.075})},
 boom(){tono(120,24,1.4,.004,1.3);ruido(2400,.4,1.5,.003,1.5,{tipo:"lowpass",f2:90});for(let i=0;i<22;i++)ruido(1500+R()*5000,9,.25*R(),.001,.07+R()*.12,{t:.15+R()*1.3});[523,660,784].forEach(f=>tono(f*1.5,f*1.42,.13,.12,1.5,{tipo:"sawtooth",t:.35}));campana(1318,.1,.25)},
 papel(){for(let i=0;i<7;i++)ruido(2200+R()*3000,1.4,.05+R()*.09,.01,.04+R()*.06,{t:i*.04+R()*.03})},
 clava(i=0){golpe(0,120+i%3*22,1);ruido(2600,1.6,.4,.001,.05);if(i%2)for(let k=0;k<5;k++)tono(210-k*8,190-k*8,.11/(k+1),.002,.05,{t:.03+k*.055,tipo:"triangle"});else tono(2300+i*90,2200,.07,.001,.2)},
 arranca(){ruido(1500,.9,.4,.01,.09,{f2:5200});for(let i=0;i<6;i++)ruido(2400+R()*3600,1.6,.09,.004,.04,{t:.08+i*.035})},
 madera(){golpe(0,190,.45)},
 repregunta(){golpe(0,240,.5);golpe(.14,240,.5);golpe(.34,300,.6);F.papel()},
 grillos(){for(let k=0;k<4;k++)for(let i=0;i<5;i++)tono(4300+R()*60,4380,.045,.006,.028,{t:k*.75+i*.055,tipo:"triangle"})},
 bebe(){for(let i=0;i<3;i++)tono(210+i*24,360+i*40,.4,.03,.09,{t:.25+i*.26,paso:900});campana(2100,0,.12);golpe(1.2,160,.6);tono(230,120,.3,.05,.5,{t:1.45,tipo:"sawtooth",paso:600,vib:12,hon:.06})},
 acierto(){campana(988,0,.22);campana(1318.5,.13,.24);[392,493.9,587.3,784].forEach((f,i)=>cuerda(f,.1+i*.08,.3,{brillo:5000,dur:1.3}))},
 moneda(){campana(2400,0,.14);campana(3200,.09,.16)},
 redoble(){for(let i=0;i<26;i++)ruido(260+R()*80,1.6,.1+i*.012,.002,.05,{t:i*.05});golpe(1.35,110,1)},
 /* la ruleta */
 bala(){ruido(2600,3,.2,.002,.05);tono(3400,3300,.09,.001,.35,{t:.02});ruido(1500,2,.3,.001,.05,{t:.2});tono(2100,1900,.12,.001,.18,{t:.2});golpe(.42,210,.5);tiq(.44,2400,.4)},
 rueda(){ruido(1700,1.1,.3,.03,.3,{f2:3600});for(let i=0;i<8;i++)tiq(.02+i*.026,2600+R()*900,.14)},
 tope(v=5){const k=pinza(1.25-v/26,.28,1);tiq(0,2300+R()*350,.5*k);golpe(0,175,.3*k*k)},
 clicseco(){tiq(0,1900,.7);tiq(.012,3300,.45);golpe(.004,230,.5)},
 tiro1(){F.disparo();tono(2600,2500,.05,.002,1.1,{t:.18})},
 /* cosas pequeñas */
 clic(){ruido(2300,2,.16,.001,.02,{eco:0});tono(380,250,.07,.001,.03,{eco:0})},
 palanca(si){tiq(0,2900);tiq(.07,si?4300:2200,.36);golpe(.075,si?210:150,.12)},
 tambor(){for(let i=0;i<6;i++)tiq(i*.034,3000+i*170,.12+i*.02);tiq(.24,2500,.34)},
 amartilla(){tiq(0,2600,.4);tiq(.11,3400,.45);tiq(.15,2100,.4);golpe(.15,170,.2)},
 enfunda(){ruido(700,.8,.22,.06,.16,{f2:1700,eco:0});golpe(.2,130,.35);tiq(.22,2600,.12)},
 fogonazo(){tiq(0,2200,.4);ruido(1800,.35,1,.004,.5,{t:.05,f2:500});for(let i=0;i<10;i++)ruido(4000+R()*4000,5,.12*R(),.001,.03,{t:.12+R()*.6})},
 pluma(){ruido(3300+R()*2600,2.6,.022+R()*.022,.008,.035+R()*.04,{eco:0})},
 vuela(){ruido(420,1.1,.34,.16,.2,{f2:2600});for(let i=0;i<4;i++)ruido(2600,1.6,.05,.004,.03,{t:.05+i*.07})},
 cadena(){for(let i=0;i<9;i++)tono(2300+R()*2300,2200+R()*1500,.045,.001,.05+R()*.06,{t:i*.03+R()*.02});golpe(.27,105,.7);tono(300,230,.05,.04,.22,{t:.36,tipo:"sawtooth",paso:800,vib:27,hon:.05})},
 candil(){ruido(1000,.5,.3,.12,.42,{f2:260});golpe(.72,84,.7);tiq(.98,1900,.3)},
 listo(){tono(2093,2085,.07,.002,.35);tono(3950,3940,.025,.002,.2)},
 todos(){campana(1568,0,.13);campana(1568,.16,.1)},
 camufla(){tono(260,900,.09,.06,.22,{vib:19,hon:.09,tipo:"triangle"});ruido(900,2,.12,.05,.22,{f2:3600});tono(1250,820,.045,.02,.16,{t:.2})},
 cuenta(n=6){for(let i=0;i<Math.min(16,n);i++)tono(2500+i*70+R()*90,2450+i*70,.055,.001,.13,{t:i*.065});campana(2637,Math.min(16,n)*.065+.05,.09)},
 mosca(d=3){const t=ac.currentTime,s=ac.createOscillator(),l=ac.createOscillator(),m=ac.createGain(),b=ac.createBiquadFilter(),g=ac.createGain();s.type="sawtooth";s.frequency.value=205;l.frequency.value=2.7;m.gain.value=26;l.connect(m).connect(s.frequency);b.type="bandpass";b.frequency.value=900;b.Q.value=1.2;g.gain.setValueAtTime(1e-4,t);for(let i=1;i<=d*3;i++)g.gain.linearRampToValueAtTime(.012+R()*.035,t+i/3);s.connect(b).connect(g).connect(sal);s.start(t);l.start(t);s.stop(t+d+.5);l.stop(t+d+.5);F.calla=()=>{try{g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(0,ac.currentTime,.01);s.stop(ac.currentTime+.1)}catch{}}},
 lengua(){F.calla?.();tono(160,1100,.4,.008,.06,{tipo:"triangle",eco:0});ruido(1500,.8,.55,.002,.05,{t:.07});tono(700,150,.22,.01,.13,{t:.12,tipo:"triangle",eco:0});tono(190,330,.4,.03,.09,{t:.42,paso:900});tono(150,95,.3,.02,.1,{t:.54,paso:700})},
 viento(){ruido(420,2.2,.13,1.1,1.9,{f2:760});ruido(900,4,.03,1.4,1.4,{f2:620,t:.3})},
 balazos(){for(const[t,v]of[[.12,.8],[.42,1]]){ruido(1000,.35,1.3*v,.001,.28,{tipo:"lowpass",f2:140,t});tono(180,40,.8*v,.001,.2,{t});ruido(700,.5,.1,.02,.3,{t:t+.2,tipo:"lowpass"})}},
 campanilla(){campana(1175,0,.16);campana(1568,.13,.15)},
 gana(){[[392,0],[493.9,.09],[587.3,.18],[784,.27],[659.3,.45],[784,.54],[987.8,.63],[1174.7,.72]].forEach(([f,t])=>cuerda(f,t,.34,{brillo:5000,dur:1.4}));[196,293.7,392].forEach(f=>cuerda(f,.9,.36));campana(1568,.92,.16);F.cuentaTarde=setTimeout(()=>F.cuenta(12),1100)}};
 return{abre,F,get x(){return ac},sal:()=>sal,eco:()=>eco,get mudo(){return!nivel},get nivel(){return nivel},set nivel(x){nivel=x},
 toca(n,...a){if(!nivel||!ac||ac.state!=="running"||document.hidden)return;try{F[n](...a)}catch(e){console.error(n,e)}}}})();
