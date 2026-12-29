/* ══ La ruleta: un revólver con un hueco por jugador y una sola bala, que va pasando de móvil en móvil ══
 Cada uno dispara en el suyo. A quien le toque la bala, empieza a responder. Dónde está la bala solo lo sabe H, en el móvil que lleva la partida.
 El tambor se dibuja en la tarjeta gráfica, así que vale para 3 huecos o para 16. El revólver son tres piezas: cuerpo, martillo y gatillo. */
const Ruleta=(()=>{const cv=$("#rul"),L=300;cv.width=cv.height=L*DPR;
 const FS=`precision highp float;varying vec2 v;uniform float ang,n,vel,den,tiro,ba;
float az(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float nu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(az(i),az(i+vec2(1,0)),f.x),mix(az(i+vec2(0,1)),az(i+vec2(1,1)),f.x),f.y);}
mat2 gi(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float rr,rc,rf;
vec2 pl(vec2 p,float des){float s=6.28318/n,a=atan(p.x,p.y)+des*s;a=mod(a+s*.5,s)-s*.5;return length(p)*vec2(sin(a),cos(a));}
float cuerpo(vec2 p){float d=length(p)-.86;return max(d,rf-length(pl(p,.5)-vec2(0.,.9+rf*.32)));}
float hueco(vec2 p){return length(pl(p,0.)-vec2(0.,rr))-rc;}
float forma(vec2 p){return max(cuerpo(p),-hueco(p));}
vec3 acero(vec2 q,vec2 p){float r=length(p),a=atan(p.y,p.x);
 float an=pow(abs(cos(a-2.2)),7.)*.55+pow(abs(cos(a-.75)),16.)*.28,su=.82+.18*nu(vec2(r*150.,a*2.)),ra=nu(q*vec2(9.,70.)+3.)*nu(q*vec2(80.,7.));
 vec3 c=mix(vec3(.105,.10,.105),vec3(.66,.60,.53),an*su);c*=.78+.42*nu(q*5.);c+=smoothstep(.62,.8,ra)*.16;c+=vec3(.10,.05,.02)*nu(q*3.+7.);return c*(1.05+.35*p.y);}
vec4 tambor(vec2 p,float g){vec2 q=gi(g)*p;float d=forma(q),e=.004,al=smoothstep(.006,-.006,cuerpo(q));vec3 c=vec3(0.);
 vec2 N=vec2(forma(q+vec2(e,0.))-d,forma(q+vec2(0.,e))-d)/e;N=N*gi(g);
 if(d<0.){c=acero(q,p);float b=smoothstep(-.034,-.002,d);float l=dot(N,normalize(vec2(-.45,.9)));c+=b*(max(l,0.)*vec3(.95,.80,.58)*.75-max(-l,0.)*.16);c*=1.-.35*smoothstep(-.05,-.034,d)*(1.-b);
  float R=length(p);float k=smoothstep(.012,.0,abs(R-.2))*.7+smoothstep(.008,0.,abs(R-.83))*.35;c*=1.-k;if(R<.19){vec2 z=p/.19;float h=sqrt(max(0.,1.-dot(z,z)));c=mix(vec3(.12,.11,.11),vec3(.85,.76,.62),pow(max(0.,dot(normalize(vec3(z,h*1.4)),normalize(vec3(-.4,.75,.6)))),5.))*(.7+.5*nu(q*40.));c*=smoothstep(.0,.03,abs(R-.085))*.6+.4;}}
 else{vec2 w=pl(q,0.)-vec2(0.,rr);vec2 o=p;float hh=-hueco(q);float pr=hueco(gi(g)*(p+vec2(0.,rc*.34)));c=vec3(.012,.008,.006);c+=vec3(.42,.30,.19)*smoothstep(-.01,.03,pr)*(.35+.65*smoothstep(0.,.05,hh))*.55;}
 vec2 b=gi(ba)*gi(g-ang)*p-vec2(0.,rr);float s=1.+(1.-den)*1.5,k=rc*.94*s,D=length(b);if(den>.0&&D<k){vec2 z=(b*gi(ba+g-ang))/k;float R=D/k;vec3 m=vec3(.80,.55,.20);float an=pow(abs(cos(atan(z.y,z.x)-2.1)),5.);vec3 y=m*(.42+.75*an+.25*z.y)*(.86+.2*nu(vec2(R*60.,1.)));
  y*=1.-.55*smoothstep(.03,.0,abs(R-.80));y+=smoothstep(.86,.97,R)*max(0.,dot(normalize(z),vec2(-.45,.9)))*vec3(.9,.72,.4)*.7;y*=1.-.5*smoothstep(.95,1.,R);float P=smoothstep(.36,.34,R);y=mix(y,vec3(.72,.47,.30)*(.6+.55*an+.3*z.y),P);y*=1.-.7*smoothstep(.035,.0,abs(R-.37));y=mix(y,y*(.35+.65*smoothstep(0.,.17,length(z-vec2(.02,.0)))),tiro);
  c=mix(c,y,smoothstep(0.,.25,den)*smoothstep(1.,.96,R));}
 return vec4(c,1.)*al;}
void main(){vec2 p=(vec2(v.x,1.-v.y)*2.-1.)*1.08;p.y-=.05;rr=n<5.?.50:n<9.?.55:.60;rc=min(.2,rr*sin(3.14159/n)*.70);rf=min(.17,.9*sin(3.14159/n)*.52);
 vec4 c=vec4(0.);if(vel<.02)c=tambor(p,ang);else{for(int i=0;i<7;i++)c+=tambor(p,ang-vel*(float(i)/6.-.5));c/=7.;}
 vec4 l=vec4(0.);for(int i=1;i<9;i++){float k=float(i)/8.;vec2 q=p+vec2(0.,k*.13);float a=smoothstep(.008,-.008,cuerpo(gi(ang)*q));if(a>l.a){float x=p.x;l=vec4(vec3(.17,.14,.125)*(.35+1.1*pow(max(0.,1.-abs(x+.32)*1.5),3.)+.5*pow(max(0.,1.-abs(x-.5)*3.),2.))*(1.15-k*.6),1.)*a;}}
 c=c+l*(1.-c.a);float so=smoothstep(.34,-.2,length((p+vec2(-.03,.17))*vec2(1.,1.04))-.86)*.75;c=c+vec4(0.,0.,0.,so)*(1.-c.a);
 c.rgb+=tiro*vec3(1.,.62,.25)*c.a*.5*exp(-length(p)*1.5);gl_FragColor=c;}`;
 const pinta=tapiz(cv,[],FS,["ang","n","vel","den","tiro","ba"]);let key="",t0=0,n=6,base=0,meta=0,tp=0,ant=0,ult=0,den=0,fogon=0,fin="",sola=false,T=[];
 let dib="";
 const pieza=(i,k,o)=>$(i)?.animate(k,{fill:"forwards",...o}),luego=(ms,f)=>T.push(setTimeout(()=>{if($("#arma"))f()},ms));
 /* se arma el martillo y el tambor avanza un hueco */
 function amartilla(){if(tp||fin)return;tp=performance.now();base=meta;meta=base+1;Son.toca("amartilla");vibra(20);pieza("#martillo",[{transform:"none"},{transform:"rotate(27deg)"}],{duration:380,easing:"cubic-bezier(.5,0,.3,1)"});pieza("#gatillo",[{transform:"none"},{transform:"rotate(7deg)"}],{duration:380});pieza("#arma",[{transform:"none"},{transform:"rotate(-1.6deg) scale(1.02)"}],{duration:420,easing:"ease-out"})}
 function cae(e){pieza("#martillo",[{transform:"rotate(27deg)"},{transform:"rotate(-2deg)"}],{duration:45});pieza("#gatillo",[{transform:"rotate(7deg)"},{transform:"rotate(16deg)"},{transform:"none"}],{duration:260});
  if(e==="clic"){Son.toca("clicseco");vibra(35);pieza("#arma",[{transform:"rotate(-1.6deg) scale(1.02)"},{transform:"rotate(.9deg)"},{transform:"none"}],{duration:300})}
  else{fogon=1;den=1;Son.toca("tiro1");vibra([260,60,120]);pieza("#arma",[{transform:"rotate(-1.6deg) scale(1.02)"},{transform:"translate(2.4rem,-1.6rem) rotate(13deg) scale(1.05)",offset:.12},{transform:"translate(.4rem,0) rotate(4deg)",offset:.45},{transform:"none"}],{duration:900,easing:"ease-out"});
   if(!calma){mueve(pon("fogo",0,0),[{opacity:.9},{opacity:0}],{duration:520,easing:"ease-out"});$("#app").animate([{transform:"none"},{transform:"translate(-.9rem,.5rem)"},{transform:"translate(.8rem,-.4rem)"},{transform:"translate(-.4rem,.2rem)"},{transform:"none"}],{duration:380});
    const a=$("#arma")?.getBoundingClientRect();if(a){const x=a.left+a.width*.01,y=a.top+a.height*.155;mueve(pon("llama",x,y),[{transform:"translate(-88%,-50%) scale(.3)",opacity:1},{transform:"translate(-88%,-50%) scale(1.15)",opacity:1,offset:.3},{transform:"translate(-88%,-50%) scale(1.3)",opacity:0}],{duration:230});for(let i=0;i<9;i++)mueve(pon("polvo",x,y,"width:13rem;height:13rem"),[{transform:"translate(-50%,-50%) scale(.2)",opacity:.75},{transform:`translate(${-60+(R()-.6)*90}%,${-70-R()*110}%) scale(${1+R()*1.3})`,opacity:0}],{duration:1200+R()*1300,easing:"ease-out"})}}}}
 return{nitido(k){cv.width=cv.height=L*DPR*k;dib=""},/* k: el turno; h: cuántos huecos; i: cuántos se han gastado ya */
 va(k,h,i){if(key===k||!$("#arma"))return;key=k;dib="";n=h;T.forEach(clearTimeout);T=[];t0=performance.now();tp=0;fin="";fogon=0;den=0;sola=i===0;base=meta=sola?0:i;ant=ult=meta;
  pieza("#arma",[{transform:"translateX(42rem) rotate(18deg)",opacity:0},{transform:"translateX(-.8rem) rotate(-2deg)",opacity:1,offset:.75},{transform:"none",opacity:1}],{duration:calma?1:620,easing:"cubic-bezier(.2,.8,.3,1)"});
  if(sola){base=0;meta=n*Math.max(2,Math.ceil(16/n));luego(200,()=>Son.toca("bala"));luego(950,()=>Son.toca("rueda"))}else Son.toca("enfunda")},
 /* cuando: el momento en que se puso el dedo. Un toque que venía de antes, o con el tambor aún girando, no dispara */
 aprieta(cuando){if(fin||cuando-t0<(sola?3300:1100))return false;amartilla();return true},
 /* llega lo que ha pasado: «clic» o «bala» */
 pasa(e){if(fin||!$("#arma"))return;if(!tp){t0=Math.min(t0,performance.now()-4e3);amartilla()}fin=e;luego(Math.max(0,760-(performance.now()-tp)),()=>cae(e))},
 paso(dt){const y=performance.now(),s=(y-t0)/1000;let u,b=0;if(tp)u=base+sua(0,.34,(y-tp)/1000);else if(sola){const k=calma?+(s>1):1-(1-pinza((s-.95)/2.3,0,1))**3;u=meta*k;den=sua(.12,.4,s)*(1-sua(1.15,1.5,s));b=u}else u=meta;
  if(fin==="bala")b=0;const i=Math.round(u);if(i!==ult){if(!tp||s<99)Son.toca("tope",Math.abs(u-ant)/Math.max(.001,dt));ult=i}const ve=(u-ant)*6.28318/n;ant=u;fogon*=Math.exp(-dt*3);
  /* Quieto no se vuelve a dibujar: el móvil descansa mientras alguien se lo piensa */
  if(fogon<.004)fogon=0;const o={ang:-(u%n)*6.28318/n,n,vel:pinza(Math.abs(ve)*.9,0,.9),den,tiro:fogon,ba:fin==="bala"?0:-(b%n)*6.28318/n},d=Object.values(o).map(x=>x.toFixed(4)).join();if(d===dib)return;pinta(o);if(pinta.ya)dib=d}}})();
