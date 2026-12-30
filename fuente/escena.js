/* ══ Lo que se mueve: el Kbron, su carcajada, el polígrafo con la seta y las fotos que se borran ══ */
const R=Math.random,sua=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},calma=matchMedia("(prefers-reduced-motion:reduce)").matches;
const pinza=(x,a,b)=>Math.min(b,Math.max(a,x));
/* Dibuja una foto deformándola en la tarjeta gráfica. Si el móvil no puede, se queda la foto quieta. */
function tapiz(cv,imgs,fs,nombres){
 let gl,U={},listo=false,fotos=null,yendo=false;
 /* Las fotos se abren fuera del hilo principal para que la portada no dé tirones. Si el navegador no sabe, se abren como siempre */
 const abre=async s=>{try{return await createImageBitmap(await(await fetch(s)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{const i=new Image();i.src=s;await i.decode();return i}};
 const prepara=()=>{if(yendo)return;yendo=true;Promise.all(imgs.map(abre)).then(f=>{fotos=f;monta()}).catch(()=>setTimeout(()=>{yendo=false},2500))};
 const VS="attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}";
 function monta(){gl=cv.getContext("webgl",{antialias:false,depth:false,stencil:false,powerPreference:"low-power"});if(!gl){cv.style.background=`url(${imgs[0]}) 47% 0/auto 100%`;cv.classList.add("ya");return}
  const sh=(k,x)=>{const o=gl.createShader(k);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,"a");gl.linkProgram(p);gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  fotos.forEach((f,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());const q=i?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,q,q,gl.UNSIGNED_BYTE,f);
   for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);gl.uniform1i(gl.getUniformLocation(p,"s"+i),i)});
  for(const n of nombres)U[n]=gl.getUniformLocation(p,n);gl.viewport(0,0,cv.width,cv.height);listo=true}
 cv.addEventListener("webglcontextlost",e=>{e.preventDefault();listo=false});cv.addEventListener("webglcontextrestored",()=>monta());
 const pinta=o=>{if(!listo)return prepara();if(cv.width!==pinta.w){pinta.w=cv.width;gl.viewport(0,0,cv.width,cv.height)}for(const k in o){const x=o[k];x.length?gl["uniform"+x.length+"fv"](U[k],x):gl.uniform1f(U[k],x)}gl.drawArrays(gl.TRIANGLES,0,3);if(!pinta.ya){pinta.ya=true;cv.classList.add("ya")}};pinta.prepara=prepara;return pinta}
const CAB=`precision highp float;varying vec2 v;uniform sampler2D s0;
float m(vec2 p,vec2 c,vec2 r){vec2 d=(p-c)/r;float k=max(0.,1.-dot(d,d));return k*k;}
float azar(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float nub(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(azar(i),azar(i+vec2(1,0)),f.x),mix(azar(i+vec2(0,1)),azar(i+vec2(1,1)),f.x),f.y);}
`;

/* ── El Kbron sentado a la mesa. La foto mide 1920x2540 y se ve a 390x576 ── */
const DPR=Math.min(2,devicePixelRatio||1),ESC=576/2540,IZQ=(1920*ESC-390)*.47,aPx=(x,y)=>[x*ESC-IZQ,y*ESC];
const FSK=CAB+`uniform sampler2D s1;uniform float t,resp,cab,chupa,brasa,luz,par,sin_;uniform vec2 ga,gb;uniform vec3 enc;
/* El ojo es una bola: el iris gira por encima de ella y la cara no se toca. */
void ojo(inout vec3 c,vec2 p,vec2 C,vec2 Q,float px,vec2 g){vec2 q=(p-C)/Q;float d=dot(q,q);if(d>=1.)return;
 vec3 n=vec3(q,sqrt(1.-d)),k=vec3(g,sqrt(1.-dot(g,g))),w=vec3(k.y,-k.x,0.);n=n*k.z+cross(w,n)+w*dot(w,n)/(1.+k.z);if(n.z<0.)return;
 vec2 u=n.xy*Q/px;if(max(abs(u.x),abs(u.y))>=1.)return;
 vec4 i=texture2D(s1,(u*.5+.5)*vec2(.496)+.002);float a=(1.-par)*.86*(1.-.75*u.x*u.x*step(.02,par)),b=abs(u.y+.06*par);
 float ve=i.a*smoothstep(a+.07,a-.07,b*step(.02,par))*smoothstep(1.,.86,d);
 vec3 lin=c*(1.-.62*smoothstep(.07,0.,b)*smoothstep(.75,1.,par)*smoothstep(.72,.5,abs(u.x)));
 c=mix(lin,i.rgb*(.72+.36*sqrt(1.-d)),ve);}
void main(){vec2 p=vec2((v.x*390.+enc.x)/enc.y,v.y*576./enc.y);
 float w=smoothstep(1150.,1400.,p.y)*(1.-smoothstep(1650.,1880.,p.y));p.y+=w*resp*13.;p.x+=w*resp*7.*(p.x-1050.)/600.;
 float h=m(p,vec2(1080.,690.),vec2(720.,760.));h=min(1.,h*1.5)*(1.-smoothstep(1060.,1260.,p.y));vec2 q=p-vec2(1040.,1180.);p-=h*vec2(-q.y,q.x)*cab;p.y+=h*resp*5.;
 float j=m(p,vec2(1080.,1010.),vec2(330.,150.));p.y+=j*chupa*16.;
 float g=m(p,vec2(1385.,985.),vec2(190.,170.));vec2 z=p-vec2(1290.,930.);p-=g*vec2(-z.y,z.x)*(-.11*chupa);
 vec3 c=texture2D(s0,p/vec2(1920.,2540.)).rgb;
 vec2 f=(p-vec2(1170.,850.))/vec2(340.,240.);if(sin_>0.&&f.x>0.&&f.y>0.&&f.x<1.&&f.y<1.){vec4 b=texture2D(s1,vec2(f.x*340./512.,.5+f.y*240./512.));c=mix(c,b.rgb,b.a*sin_);}
 ojo(c,p,vec2(965.,686.),vec2(97.,104.),46.,ga);ojo(c,p,vec2(1348.,775.),vec2(58.,92.),39.,gb);
 float l=length((p-vec2(1475.,230.))/vec2(1.,1.1));c*=1.+luz*(.10+.75*exp(-l/420.));
 float B=brasa*(1.-sin_);vec2 T=p-vec2(1428.,1018.);float r=length(T*vec2(1.15,.85));float n=nub(p*.13+vec2(t*1.3,-t))*.6+nub(p*.31-t*2.)*.4;
 c+=B*vec3(1.,.36,.07)*smoothstep(30.,8.,r)*(.35+1.5*n*n)*1.5;c+=B*vec3(1.,.8,.4)*smoothstep(17.,2.,r)*n*n;
 c+=B*vec3(1.,.34,.08)*exp(-r/95.)*.30*(.4+2.*c.g);c+=B*c*vec3(1.4,.55,.2)*exp(-r/330.)*.8;
 float al=1.-smoothstep(.62,.99,v.y);gl_FragColor=vec4(min(c*(1.+.16*sin_),1.)*al,al);}`;
const nubes=[...Array(5)].map(()=>{const c=document.createElement("canvas");c.width=c.height=96;const x=c.getContext("2d"),d=x.createImageData(96,96),o=[...Array(4)].map((_,k)=>{const n=4<<k,g=[...Array((n+1)**2)].map(R);return(u,v)=>{u*=n;v*=n;const i=u|0,j=v|0,a=u-i,b=v-j,A=a*a*(3-2*a),B=b*b*(3-2*b),G=(p,q)=>g[q*(n+1)+p];return(G(i,j)*(1-A)+G(i+1,j)*A)*(1-B)+(G(i,j+1)*(1-A)+G(i+1,j+1)*A)*B}});
 for(let j=0;j<96;j++)for(let i=0;i<96;i++){const u=i/96,v=j/96,n=o.reduce((s,f,k)=>s+f(u,v)*.5**(k+1),0),r=Math.hypot(u-.5,v-.5)*2,al=Math.max(0,1-r*r)**1.5*Math.max(0,n*3.6-1.25),k=(j*96+i)*4;d.data[k]=214;d.data[k+1]=206;d.data[k+2]=200;d.data[k+3]=Math.min(255,al*235)}x.putImageData(d,0,0);return c});
const echa=(l,x,y,vx,vy,t,cre,vida,al,o)=>l.push({x,y,vx,vy,t,cre,vida,al,e:0,a:R()*6.3,g:(R()-.5)*.9,n:nubes[R()*5|0],f:R()*9,...o});
function dibujaHumo(c,l,dt,T){c.clearRect(0,0,390,844);for(let i=l.length;i--;){const p=l[i];p.e+=dt;if(p.e>p.vida){l.splice(i,1);continue}const k=p.e/p.vida;p.vx+=Math.sin(p.y*.035+p.f*.25+T*.9)*(p.ri??16)*dt;p.vx*=1-.55*dt;p.vy*=1-(p.fr??.25)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.g*dt;const s=p.t+p.cre*Math.sqrt(k);c.globalAlpha=p.al*Math.min(1,k*9)*(1-k)**1.4;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.drawImage(p.n,-s/2,-s/2,s,s);c.restore()}c.globalAlpha=1}

const Kbron=(()=>{const cv=$("#gl");cv.width=390*DPR;cv.height=576*DPR;
 const pinta=tapiz(cv,[ARTE.mesa,ARTE.atlas],FSK,["t","resp","cab","chupa","brasa","luz","par","sin_","ga","gb","enc"]),hx=$("#humo").getContext("2d");
 let H=[],ciclo=-1.2,ojos=[-.16,-.7,.2,-.05],meta=[...ojos],tMira=1,tPar=2.2,parp=0,sale=0,hizoS=false,sin=0,ult=0;
 return{nitido(k){cv.width=390*DPR*k;cv.height=576*DPR*k},sano:false,ojos,humo:()=>H.length,
 /* sigue algo con la mirada: x e y van de 0 a 1 dentro de su foto */
 sigue(x,y,s=.25){meta=[pinza((x-.36)*1.5,-.6,.52),pinza((y-.27)*1.6,-.66,.45),pinza((x-.52)*1.1,-.14,.35),pinza((y-.3)*1.5,-.5,.44)];tMira=s},
 traga(){parp=1;tMira=.5},
 calada(){if((ciclo>4.6||ciclo<0)&&!this.sano){ciclo=0;hizoS=false;Son.toca("calada")}},
 paso(dt,T){if(T-ult>1)sin=this.sano?1:0;ult=T;sin+=((this.sano?1:0)-sin)*Math.min(1,dt*3);if(sin<.004)sin=0;if(sin>.996)sin=1;ciclo+=dt;if(ciclo>9.5){ciclo=0;hizoS=false;if(!this.sano)Son.toca("calada")}
  const c=ciclo,f=1-sin,chu=sua(0,.35,c)*(1-sua(1.6,2,c))*f,exh=sua(2.3,2.6,c)*(1-sua(3.6,4.4,c))*f,br=.28+.1*Math.sin(T*2.3)+chu*(1+.18*Math.sin(T*23))-.1*exh;
  if((tMira-=dt)<0){tMira=.7+R()*2.2;if(R()<.78){meta[0]=R()*1.15-.6;meta[1]=R()*1.15-.68}if(R()<.7){meta[2]=R()*.5-.14;meta[3]=R()*.95-.5}}
  if(chu>.5)meta=[.42,.34,.3,.42];for(let i=0;i<4;i++)ojos[i]+=(meta[i]-ojos[i])*Math.min(1,dt*10);
  if((tPar-=dt)<0){tPar=2+R()*3.5;parp=1}parp=Math.max(0,parp-dt*4.2);const pr=pinza(Math.max(Math.sin(parp*Math.PI)*1.1,chu*.3,exh*.38),0,1);
  const cab=.012*Math.sin(T*.55)+.006*Math.sin(T*1.3)-.022*chu+.02*exh,resp=Math.sin(T*1.5)*.6+chu*1.5-exh*1.1,luz=.12*Math.sin(T*9.1)*Math.sin(T*2.7)+.1*Math.sin(T*17)*(R()*.5+.5)-.02;
  pinta({t:T%200,resp,cab,chupa:chu,brasa:br,luz,par:this.par??pr,sin_:sin,ga:[ojos[0],ojos[1]],gb:[ojos[2],ojos[3]],enc:[IZQ,ESC,0]});
  const X=388,Y=-162,gi=cab*.45,[tx,ty]=aPx(1428-Y*gi+chu*6,1018+X*gi-chu*14);
  if(f>.5){sale+=dt*(chu>.3?5:17);while(sale>1){sale--;echa(H,tx+(R()-.5)*2,ty-3,(R()-.5)*3+2,-30-R()*9,5,34+R()*22,3.4+R()*1.6,.34)}}
  if(exh>.2){if(!hizoS){hizoS=true;Son.toca("suelta")}const[mx,my]=aPx(1120+R()*120,915+R()*26);if(R()<dt*46*exh)echa(H,mx,my,14+R()*85,14-R()*42,10,90+R()*120,2.4+R()*2.4,.17+R()*.1,{fr:.6,ri:26})}
  dibujaHumo(hx,H,dt,T)}}})();

/* ── La carcajada: la foto mide 820x1083 y se ve a 390x515 ── */
const Risa=(()=>{const cv=$("#risa");cv.width=390*DPR;cv.height=515*DPR;
 const FS=CAB+`uniform float t,ja,luz,cab;void main(){vec2 p=v*vec2(820.,1083.);
 float h=m(p,vec2(430.,330.),vec2(420.,470.));h=min(1.,h*1.5)*(1.-smoothstep(600.,720.,p.y));vec2 q=p-vec2(430.,700.);p-=h*vec2(-q.y,q.x)*cab;p.y+=h*ja*9.;
 p.y-=m(p,vec2(430.,575.),vec2(270.,130.))*ja*30.;p.x-=m(p,vec2(520.,550.),vec2(120.,110.))*sin(t*19.)*ja*5.;
 float o=m(p,vec2(200.,770.),vec2(260.,260.));p-=o*vec2(sin(t*6.)*9.,cos(t*6.)*6.+ja*6.);p.y+=smoothstep(620.,800.,p.y)*ja*7.;
 vec3 c=texture2D(s0,p/vec2(820.,1083.)).rgb;float l=length(p-vec2(650.,70.));c*=1.+luz*(.1+.7*exp(-l/200.));
 float r=length((p-vec2(764.,574.))*vec2(1.,1.));c+=vec3(1.,.4,.1)*smoothstep(34.,6.,r)*(.2+.5*nub(p*.2+t*2.));float al=1.-smoothstep(.62,.99,v.y);gl_FragColor=vec4(min(c,1.)*al,al);}`;
 const pinta=tapiz(cv,[ARTE.risa],FS,["t","ja","luz","cab"]);let t0=0;
 return{prepara:pinta.prepara,nitido(k){cv.width=390*DPR*k;cv.height=515*DPR*k},empieza(){t0=0},paso(dt,T){t0+=dt;const fu=Math.max(0,1-t0/6.5),ja=(.5-.5*Math.cos(t0*2*Math.PI*4.4))*(.35+.65*sua(0,.2,(t0%2.2)/2.2)*(1-sua(.62,.8,(t0%2.2)/2.2)))*(.18+.82*fu);
  pinta({t:T%200,ja,luz:.12*Math.sin(T*9.1)*Math.sin(T*2.7),cab:.03*Math.sin(T*1.9)+.012*ja})}}})();

/* ── Polígrafo y seta. Va en una caja de 390x844 en la que la máquina está en y=206 ── */
const Maq=(()=>{const $i=i=>document.getElementById(i),px=$i("pol").getContext("2d"),fxx=$i("fx").getContext("2d"),ANG=[-140,-84,-30,18,60,126],AMP=[5,17,34,56,84,112];
 let nivel=0,meta=0,ang=-140,vel=0,traza=[],pend=0,golpe=0,roto=0,ruta=0,F2=[],chis=[],sacude=0,tRasca=0,ult=0,aCaer=0,muerta=false,ultB="";
 const papelTex=(()=>{const c=document.createElement("canvas");c.width=260;c.height=400;const x=c.getContext("2d");x.fillStyle="#e6dcc4";x.fillRect(0,0,260,400);for(let i=0;i<900;i++){x.fillStyle=`rgba(${R()<.5?"120,85,45":"255,250,235"},${R()*.09})`;const s=1+R()*9;x.fillRect(R()*260,R()*400,s,s*.6)}return c})();
 const chispas=(n,x,y,f)=>{for(let i=0;i<n;i++){const a=R()*6.28,v=f*(.3+R());chis.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-f*.5,v:.3+R()*.9,g:1+R()*2})}};
 function revienta(){roto=.001;meta=0;sacude=26;Son.toca("boom");chispas(110,195,330,330);for(let i=0;i<34;i++){const a=R()*6.28,v=40+R()*130;echa(F2,195+(R()-.5)*50,320+(R()-.5)*60,Math.cos(a)*v,Math.sin(a)*v-30,40,130+R()*110,1.6+R()*2.4,.75,{fr:1.4})}$i("maq").style.transform="rotate(-7deg) translateY(8px)";$i("mal").classList.add("si");$i("otravez").classList.add("si");vibra([300,80,400])}
 function repon(){roto=0;nivel=0;traza=[];ang=-140;vel=0;$i("maq").style.transform="";$i("mal").classList.remove("si");$i("otravez").classList.remove("si")}
 return{nitido(k){px.canvas.width=730*k;px.canvas.height=1180*k;px.setTransform(k,0,0,k,0,0);fxx.canvas.width=390*k;fxx.canvas.height=844*k;fxx.setTransform(k,0,0,k,0,0)},limpia(){meta=0;aCaer=0;repon();F2.length=chis.length=0},estado:()=>({nivel,roto,meta}),
 apaga(x){muerta=x;$i("zona").classList.toggle("averia",x)},
 votos(k){k=Math.min(4.6,k);if(roto||aCaer)return;if(k>meta){golpe=1;Son.toca("pulsa",k);vibra(45);chispas(5+k*5,195,300,120+k*20)}meta=k},
 estalla(){if(roto)return;golpe=1;meta=5;nivel=Math.max(nivel,3.2);Son.toca("sirena");aCaer=1.1},
 paso(dt,T){if(aCaer&&(aCaer-=dt)<=0){aCaer=0;revienta()}
  nivel+=(meta-nivel)*Math.min(1,dt*3.2);golpe*=Math.exp(-dt*3);const f=roto||muerta?0:1,i=Math.min(4,nivel|0),k=nivel-i,amp=(AMP[i]*(1-k)+AMP[i+1]*k)*f*(1+golpe*.5),mt=!f?-150+Math.sin(T*3)*2:ANG[i]*(1-k)+ANG[i+1]*k+golpe*16+(R()-.5)*(3+nivel*7);
  vel+=((mt-ang)*95-vel*(roto?3:9))*dt;ang+=vel*dt;if(ang>134){ang=134;vel*=-.5}if(ang<-152){ang=-152;vel*=-.4}
  const v=(38+nivel*46+golpe*50)*f;ruta+=v*dt;pend+=v*dt;const paso=2.2;while(pend>paso){pend-=paso;ult+=paso;const fr=.05+nivel*.018;let y=(Math.sin(ult*fr)*.5+Math.sin(ult*fr*2.7+1)*.28+(R()-.5)*.75)*amp;const lat=(ult*(.007+nivel*.0025))%1;if(lat<.07)y+=amp*1.05*Math.sin(lat/.07*6.28);traza.unshift(pinza(y,-107,107));if(traza.length>250)traza.pop()}
  const c=px;c.clearRect(0,0,730,1180);c.save();c.beginPath();c.moveTo(247,634);c.lineTo(474,634);c.lineTo(488,1165);c.lineTo(222,1165);c.closePath();c.clip();
  for(let o=-(400-ruta%400);o<540;o+=400)c.drawImage(papelTex,220,634+o,270,401);c.strokeStyle="#8f7a5a55";c.lineWidth=1.6;c.beginPath();for(let o=ruta%36;o<540;o+=36){c.moveTo(225,634+o);c.lineTo(490,634+o)}for(let g=0;g<=7;g++){c.moveTo(250+g*32,634);c.lineTo(227+g*36.6,1165)}c.stroke();
  c.lineJoin="round";c.lineWidth=3.6;c.strokeStyle=nivel>3.4?"#a3170c":"#24170f";c.beginPath();traza.forEach((y,n)=>{const d=n*paso+pend,x=360-4*d/390+y*(1+.1*d/390);n?c.lineTo(x,636+d):c.moveTo(x,636+d)});c.stroke();
  let g=c.createLinearGradient(0,634,0,690);g.addColorStop(0,"#1a0d06cc");g.addColorStop(1,"#1a0d0600");c.fillStyle=g;c.fillRect(220,634,270,60);g=c.createLinearGradient(230,0,484,0);g.addColorStop(0,"#3a220f88");g.addColorStop(.14,"#3a220f00");g.addColorStop(.86,"#3a220f00");g.addColorStop(1,"#3a220f77");c.fillStyle=g;c.fillRect(220,634,270,540);c.restore();
  c.save();c.translate(363,427);c.rotate(ang*Math.PI/180);c.shadowColor="#0009";c.shadowBlur=7;c.shadowOffsetX=5;c.shadowOffsetY=6;c.fillStyle="#17100c";c.beginPath();c.moveTo(-8,34);c.lineTo(-3.4,-60);c.lineTo(0,-119);c.lineTo(3.4,-60);c.lineTo(8,34);c.closePath();c.fill();c.restore();g=c.createRadialGradient(357,420,2,363,427,24);g.addColorStop(0,"#f3d78c");g.addColorStop(1,"#6d4a1c");c.fillStyle=g;c.beginPath();c.arc(363,427,23,0,7);c.fill();
  if(f){c.globalCompositeOperation="lighter";const e=(.12+nivel*.17)*(1-.35*R()*Math.min(1,nivel));for(const x of[137,592]){g=c.createRadialGradient(x,78,4,x,78,70+nivel*26);g.addColorStop(0,`rgba(255,205,120,${Math.min(1,e*1.3)})`);g.addColorStop(.35,`rgba(255,130,40,${e*.55})`);g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(0,0,730,420)}
   if(nivel>2.5&&R()<(nivel-2.3)*.13){c.strokeStyle="#bfe2ff";c.lineWidth=4;c.shadowColor="#6fb4ff";c.shadowBlur=22;c.beginPath();let x=330,y=60;c.moveTo(x,y);while(x<408){x+=9+R()*9;y=60+(R()-.5)*70;c.lineTo(x,y)}c.stroke();c.shadowBlur=0}c.globalCompositeOperation="source-over"}
  else{c.globalCompositeOperation="multiply";c.fillStyle="#2a1c14cc";c.beginPath();c.ellipse(137,80,52,78,0,0,7);c.ellipse(592,80,52,78,0,0,7);c.fill();c.globalCompositeOperation="source-over"}
  if(!roto&&!calma){const s=Math.max(0,nivel-1)*.75+golpe*2.5;$i("maq").style.transform=s<.05?"":`translate(${(R()-.5)*s}px,${(R()-.5)*s}px) rotate(${(R()-.5)*s*.25}deg)`}
  if((tRasca-=dt)<0&&f){tRasca=.24-nivel*.036;Son.toca("rasca",nivel)}
  const kb=Math.min(1,nivel/5*1.1+golpe*.15);const vb=(roto?-roto:kb).toFixed(2);if(vb!==ultB){ultB=vb;$i("brasa").style.opacity=roto?Math.max(0,1-roto/2):Math.min(1,nivel*1.1);$i("brasa").style.filter=`brightness(${.42+.58*kb}) hue-rotate(${-22*(1-kb)}deg) saturate(${1+1.6*(1-kb)})`}
  if(roto){roto+=dt;if(R()<dt*26&&roto<4)echa(F2,150+R()*90,260+R()*60,(R()-.5)*20,-40-R()*40,16,90,2.4,.4)}
  sacude*=Math.exp(-dt*3.4);$i("fondo").style.transform=sacude>.2&&!calma?`translate(${(R()-.5)*sacude}px,${(R()-.5)*sacude}px)`:"";if(roto>5.2)repon()
  /* Sin humo ni chispas no hay nada que pintar encima */
  const hay=F2.length||chis.length||roto;if(!hay&&!fxx.sucio)return;fxx.sucio=hay;
  dibujaHumo(fxx,F2,dt,T);fxx.globalCompositeOperation="lighter";for(let n=chis.length;n--;){const p=chis[n];p.v-=dt;if(p.v<0){chis.splice(n,1);continue}p.vy+=640*dt;const x=p.x,y=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;fxx.strokeStyle=`rgba(255,${120+p.v*130|0},50,${Math.min(1,p.v*2)})`;fxx.lineWidth=p.g;fxx.beginPath();fxx.moveTo(x-p.vx*.012,y-p.vy*.012);fxx.lineTo(p.x,p.y);fxx.stroke()}
  if(roto&&roto<.45){const a=1-roto/.45,g=fxx.createRadialGradient(195,320,5,195,320,420);g.addColorStop(0,`rgba(255,240,200,${a})`);g.addColorStop(.25,`rgba(255,150,40,${a*.8})`);g.addColorStop(1,"#0000");fxx.fillStyle=g;fxx.fillRect(0,0,390,844)}fxx.globalCompositeOperation="source-over";
  }}})();

/* ── La foto falsa se quema por los bordes y debajo sale la buena ── */
const Quema=(()=>{const N=150,ru=new Float32Array(N*N);{const g=[4,9,20].map(n=>[n,[...Array((n+1)**2)].map(R)]);for(let j=0;j<N;j++)for(let i=0;i<N;i++){let s=0;g.forEach(([n,q],k)=>{const u=i/N*n,v=j/N*n,a=u|0,b=v|0,A=u-a,B=v-b,G=(x,y)=>q[y*(n+1)+x];s+=((G(a,b)*(1-A)+G(a+1,b)*A)*(1-B)+(G(a,b+1)*(1-A)+G(a+1,b+1)*A)*B)*[.55,.3,.15][k]});ru[j*N+i]=s*.8+.2*(i+N-j)/(2*N)}
  const o=[...ru].sort((a,b)=>a-b),lo=o[0],hi=o.at(-1);for(let i=0;i<ru.length;i++)ru[i]=(ru[i]-lo)/(hi-lo)}
 let vivo=null;
 return{fin(){vivo=null},async pon(cv,falsa,buena,ya){const carga=s=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>r(i);i.src=s}),[a,b]=await Promise.all([carga(falsa),carga(buena)]);cv.width=cv.height=N*2;const c=cv.getContext("2d"),yo=vivo={},t=document.createElement("canvas");t.width=t.height=N;const x=t.getContext("2d");x.drawImage(a,0,0,N,N);const A=x.getImageData(0,0,N,N),of=new Uint8ClampedArray(A.data);
  const p0=performance.now()+900;const f=()=>{if(vivo!==yo||!cv.isConnected)return;const k=ya||calma?1.2:(performance.now()-p0)/1700,d=A.data;
   c.drawImage(b,0,0,N*2,N*2);if(k<1.15){for(let i=0;i<ru.length;i++){const q=ru[i]-k*1.12,j=i*4;if(q>.1){d[j]=of[j];d[j+1]=of[j+1];d[j+2]=of[j+2];d[j+3]=255}else if(q>.045){const z=(q-.045)/.055;d[j]=of[j]*z*.6+20;d[j+1]=of[j+1]*z*.45+8;d[j+2]=of[j+2]*z*.3;d[j+3]=255}else if(q>0){d[j]=255;d[j+1]=90+q*3600;d[j+2]=q*1500;d[j+3]=255}else d[j+3]=0}
    x.putImageData(A,0,0);c.drawImage(t,0,0,N*2,N*2);requestAnimationFrame(f)}};f()}}})();

/* ── Reloj: solo se mueve lo que se ve ── */
let antes=0,auto=true,lentos=0,fino=1;
const afina=k=>{fino=k;for(const x of[Kbron,Risa,Maq,Ruleta])x.nitido(k)};
/* Como mucho 60 veces por segundo, y 30 el camaleón cuando está tranquilo. Si el móvil no llega, se baja la nitidez antes que la fluidez */
function reloj(n){const d=n-reloj.n,q=$("#kb").closest("#garaje")&&$("#risa").closest("#garaje")&&(fino>.8||$("#zona").closest("#garaje"))?14:27;if(d<q||!$("#menu").hidden||!$("#encuadre").hidden)return;reloj.n=n;if(d<400){lentos=pinza(lentos+(d>(q<20?31:46)?1:-.34),0,40);if(lentos>=30&&fino>.5){afina(fino-.25);lentos=0}}fotograma(n)}reloj.n=0;
function fotograma(n){const T=n/1000,dt=pinza(T-antes,0,.05);antes=T;const ve=i=>$(i).isConnected&&!$(i).closest("#garaje");
 if(ve("#kb"))Kbron.paso(calma?dt*.4:dt,T);if(ve("#risa"))Risa.paso(calma?dt*.2:dt,T);if(ve("#zona"))Maq.paso(dt,T);if(ve("#rul"))Ruleta.paso(dt)}
