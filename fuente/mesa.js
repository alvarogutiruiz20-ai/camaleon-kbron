/* ══ El móvil que lleva la partida ══
 P: lo que ven todos. Nunca lleva quién ha escrito cada cosa hasta que se destapa.
 H: lo que solo sabe este móvil (autores, votos, fotos). No se enseña en ningún sitio, ni a quien crea la partida. */
const CABEN=16;
let P=null,H=null,net=null,sec="",host=false;
const SERIE={disf:true,rul:true,miente:true,pct:80,poli:2,det:"app",int:0,np:1,beber:false,escr:false,pro:true,vueltas:1,wifi:false};
/* O: los ajustes de ahora. Los guardados son los que quedan para las próximas partidas; la app guarda además su copia, que no se pierde al cerrarla de golpe */
const guardados=()=>{let a={};try{a=JSON.parse(APP?.lee?.()||"{}")}catch{}return{...SERIE,...disco.lee("o",{}),...a}};
const guardaO=o=>{disco.pon("o",o);try{APP?.guarda?.(JSON.stringify(o))}catch{}};
let O=guardados();const sinGuardar=()=>{const g=guardados();return Object.keys(SERIE).some(k=>O[k]!==g[k])};
/* Las preguntas vuestras: todo lo que escribe cualquiera se queda en el móvil que lleva la partida hasta que se quite a mano. n: la partida en la que se escribió; de: quién, si no fue en este móvil */
const TOPE=300,igual_=t=>t.toLowerCase().normalize("NFD").replace(/[^a-z0-9ñ]/g,"");
let pre=(()=>{let a=disco.lee("pre",null);if(!Array.isArray(a))try{a=JSON.parse(APP?.leeDe?.("pre")||"[]")}catch{}return Array.isArray(a)?a.filter(x=>x?.t):[]})();
const guardaPre=()=>{disco.pon("pre",pre);try{APP?.guardaEn?.("pre",JSON.stringify(pre))}catch{}if(P&&host)P.nm=propias().length};
const propias=()=>pre.filter(x=>O.pro||x.n===sec).map(x=>x.t);
const apuntaPre=(t,de="")=>{t=limpia(t,140);if(!t||pre.length>=TOPE||pre.some(x=>igual_(x.t)===igual_(t)))return false;pre.unshift({t,n:sec,...(de?{de}:{})});guardaPre();return true};
/* Las que han escrito otros en esta partida no se enseñan hasta que salen */
const tapada=x=>!!(x.de&&P&&P.f!=="fin"&&x.n===sec&&!H?.usP?.includes(x.t));
const pj=id=>P?.pl.find(p=>p.id===id)||{n:"Alguien",id:"",c:0},vivos=()=>P.pl.filter(p=>p.on),fam=()=>P?.modo==="familia";
const limpia=(s,n)=>String(s||"").replace(/\s+/g," ").trim().slice(0,n);
let eK=0,eT=0;
function emite(){if(!host||!P)return;const e=Date.now()-eK;if(e<160){eT||=setTimeout(()=>{eT=0;emite()},165-e);return}
 if(P.f==="responde"){P.fa=falta();P.no=vivos().filter(p=>p.id!==P.a).length}
 eK=P.k=Math.max(Date.now(),(P.k||0)+1);guardaMesa();net?.di(P)}
let gT=0;function guardaMesa(){gT||=setTimeout(()=>{gT=0;if(host&&P)disco.pon("mesa",P.f==="fin"?null:{sec,P,H:{...H,fotos:{},vis:{}},k:Date.now()})},500)}
function cambio(){emite();pinta()}
const escena=(f,o={})=>{P.f=f;P.t++;P.pl.forEach(p=>p.ok=false);Object.assign(P,o)};
const mesaNueva=modo=>{P={modo,f:"sala",t:1,k:0,pl:[],fuera:[],r:0,x:{},wifi:!!(APP&&O.wifi)};H={q:{},hechos:[],ult:{},vis:{},fotos:{},env:{},usP:[],usW:[],vis_:[]}};
const ajustes=()=>{P.x=Object.fromEntries(Object.keys(SERIE).map(k=>[k,O[k]]))};

/* ── Modo amigos ── */
const intentos=n=>O.int||(n<=3?1:n===4?2:3);
const suyas=(r,a,b)=>(H.q[r]?.[a]?.[b]||[]);
const listo=(id,r)=>vivos().every(p=>p.id===id||suyas(r,id,p.id).length>=P.x.np);
function ronda(){ajustes();P.r++;delete H.q[P.r-1];H.hechos=[];P.poli=0;escena("escribe",{a:"",ql:[]});mira()}
function mira(){ // ¿han terminado ya todos?
 if(P.f==="escribe"){let c=false;for(const p of P.pl){const k=listo(p.id,P.r);if(p.ok!==k){p.ok=k;c=true}}if(vivos().length>2&&vivos().every(p=>p.ok))return turno();return c}
 const f=vivos().every(p=>p.ok);
 if(P.f==="fpreg"&&f)return aVotar();if(P.f==="fvota"&&f)return destapa();if(P.f==="iver"&&f)return pistas();if(P.f==="ivota"&&f)return cuentaInf()}
/* La ruleta. Si quien tiene la bala se ha ido, la bala se cambia de hueco entre los que quedan por disparar */
function cargada(){const{l,i}=P.ru,b=H.bala;if(b>=i&&pj(l[b]).on)return true;const c=l.map((x,k)=>k).filter(k=>k>=i&&pj(l[k]).on&&H.pu.includes(l[k]));if(!c.length)return false;H.bala=uno(c);return true}
function dispara(){if(P.f!=="ruleta"||P.ru.e)return;if(!cargada())return turno("-");H.rt=Date.now();P.ru={...P.ru,e:P.ru.i===H.bala?"bala":"clic"}}
function pasaArma(){const{l}=P.ru;let i=P.ru.i+1;while(i<l.length&&!pj(l[i]).on)i++;P.ru={l,i,e:""};if(i>=l.length||!cargada())return turno("-");H.rt=Date.now();escena("ruleta",{ru:P.ru})}
/* Con «quien» se fuerza a quien le ha tocado la bala. El primero de cada ronda lo decide la ruleta */
function turno(quien){const de=id=>P.pl.flatMap(p=>p.id===id?[]:suyas(P.r,p.id,id).slice(0,P.x.np).map(([t,d])=>({t,d,au:p.id})));
 const q=vivos().filter(p=>!H.hechos.includes(p.id)&&de(p.id).length);
 if(!q.length)return escena("finronda",{a:"",ql:[]});
 if(!H.hechos.length&&!quien&&P.x.rul&&q.length>1){const l=mezcla(vivos().map(p=>p.id));H.pu=q.map(p=>p.id);H.rt=Date.now();H.bala=l.indexOf(uno(H.pu));return escena("ruleta",{a:"",ql:[],ru:{l,i:0,e:""}})}
 const a=H.hechos.length?q[0]:q.find(p=>p.id===quien)||uno(q);H.hechos.push(a.id);H.l=mezcla(de(a.id));
 const max=Math.min(intentos(vivos().length),H.l.length);
 escena("adivina",{a:a.id,ql:H.l.map(({d})=>({t:"",d})),est:H.l.map(()=>0),pi:{},q:-1,max,ac:0,ca:false,re:null,rp:"",res:""})}
/* La pared: nadie recibe lo que pone un papel (t) hasta que se toca. Al tocarlo ya se está contestando (canta). En cuanto se contesta uno (ca) ya no se puede acusar. q: el papel abierto (-1, ninguno). est: 0 clavado, 1 pillado, 2 contestado */
function aLaPared(ca){P.ca=!!(P.ca||ca||P.ac>=P.max);if(!P.est.includes(0))return turno();escena("adivina",{q:-1,re:null,rp:"",res:"",otra:false})}
function canta(i){if(P.est[i]!==0||!H.l[i])return;P.ql=P.ql.map((q,k)=>k===i?{...q,t:H.l[i].t}:q);H.mv=[];H.rps={};H.esc=[];escena("responde",{q:i,rp:"",res:"",mi:0,nrp:0,esc:false,otra:false})}
const falta=()=>Math.max(1,Math.ceil(vivos().filter(p=>p.id!==P.a).length*P.x.pct/100-1e-9)),quedaPoli=()=>P.x.miente&&P.poli<P.x.poli;
function sigue(){const l=Object.values(H.rps||{});if(!P.rp&&l.length){H.mv=[];H.rps={};H.esc=[];return escena("responde",{rp:uno(l),res:"",mi:0,nrp:0,esc:false,otra:false})}P.est[P.q]=2;aLaPared(true)}
function amigos(m,a){const p=pj(m.id);
 if(P.f==="ruleta"){if(a.tiro&&!P.ru.e&&P.ru.l[P.ru.i]===m.id)return dispara(),1;return}
 if(m.id===P.a){
  if(P.f==="adivina"){if(Array.isArray(a.canta))return canta(a.canta[0]),1;if(a.q>=0)return canta(a.q),1}
  else if(P.f==="pillada"){if(a.sigo)return aLaPared(),1;if(a.canta)return aLaPared(true),1}
  else if(P.f==="fallo"&&a.canta){P.ca=true;canta(P.q);return 1}
  else if(P.f==="responde"){if(a.acusa){if(P.ca||P.otra||P.rp||P.res||P.ac>=P.max)return;const[i,id]=a.acusa,l=H.l[i];if(P.est[i]!==0||i!==P.q||!l||id===P.a||!P.pl.some(x=>x.id===id))return;
    if(l.au===id){P.est[i]=1;P.pi[i]=id;P.ac++;escena("pillada",{q:i,re:{id,d:l.d}})}else escena("fallo",{q:i,re:{id,cam:P.x.disf&&l.d===id}});return 1}
   if(P.x.escr&&a.res&&!P.res){P.res=limpia(a.res,200);return 1}if(a.sig)return sigue(),1;if(a.bebe&&P.x.beber){P.est[P.q]=2;P.beb=[P.a,P.t];aLaPared(true);return 1}}
  return}
 if(P.f!=="responde")return;let c;
 if(a.mi&&quedaPoli()&&!P.otra&&!P.rp&&!H.mv.includes(m.id)&&Date.now()>(H.calma||0)){H.mv.push(m.id);P.mi=H.mv.length;c=1;
  if(P.mi>=falta()){P.poli++;H.calma=Date.now()+6800;H.mv=[];H.rps={};H.esc=[];escena("responde",{mi:0,otra:true,res:"",nrp:0,esc:false,bum:(P.bum||0)+1})}}
 if(P.otra&&!P.rp&&a.rp&&P.x.det!=="voz"&&!H.rps[m.id]){H.rps[m.id]=limpia(a.rp,140);P.nrp=Object.keys(H.rps).length;c=1}
 const e=P.otra&&!!a.esc&&!H.rps[m.id]&&!P.rp;if(e!==H.esc.includes(m.id)){H.esc=e?[...H.esc,m.id]:H.esc.filter(x=>x!==m.id);if(P.esc!==H.esc.length>0){P.esc=!P.esc;c=1}}
 return c}

/* El revólver no se queda parado: si alguien no dispara en 25 segundos se dispara solo, y si ha perdido la conexión pasa al siguiente */
setInterval(()=>{if(!host||P?.f!=="ruleta"||sinRed())return;const{l,i,e}=P.ru,s=Date.now()-(H.rt||0),t=P.t;if(e==="bala"){if(s<3800)return;turno(l[i])}else if(e==="clic"){if(s<2300)return;pasaArma()}else if(!pj(l[i]).on)pasaArma();else if(s>25e3)dispara();else return;cambio()},250);

/* ── Modo familia ── */
function saca(l,us){let q=l.filter(x=>!us.includes(x));if(!q.length){us.length=0;q=l}const x=uno(q);us.push(x);return x}
function pregunta(){ajustes();P.r++;H.re={};const m=propias();escena("fpreg",{juego:"dicho",fq:saca([...PREGUNTAS,...m,...m,...m],H.usP),pv:{},re:null})}
function aVotar(){const l=mezcla(Object.entries(H.re));if(!l.length)return pregunta();H.fl=l;H.v={};escena("fvota",{fl:l.map(([,[t,d]])=>({t,d})),i:0,re:null})}
function destapa(){const au=H.fl[P.i][0],v={...H.v};delete v[au];const g={};for(const i in v){const q=v[i]===au?i:au;g[q]=(g[q]||0)+1}
 for(const i in g)pj(i).pts=(pj(i).pts||0)+g[i];escena("fdest",{re:{id:au,d:P.fl[P.i].d,v,g}})}
function sigueDicho(){if(P.i+1<P.fl.length){H.v={};escena("fvota",{i:P.i+1,re:null})}else escena("fmarca",{re:null})}
function infiltrado(){ajustes();P.r++;const cat=uno(Object.keys(PALABRAS)),w=saca(PALABRAS[cat],H.usW),ids=vivos().map(p=>p.id),inf=uno(ids);H.inf=inf;H.w=w;H.v={};let o=mezcla(ids);if(o[0]===inf)o.push(o.shift());
 const op=mezcla([w,...mezcla(PALABRAS[cat].filter(x=>x!==w)).slice(0,5)]);escena("iver",{juego:"inf",cat,ord:o,vu:1,op,pv:Object.fromEntries(ids.map(i=>[i,i===inf?{inf:1}:{w}])),re:null})}
function pistas(){escena("ipista",{i:0,vu:1})}
function sigPista(){if(P.i+1<P.ord.length)P.i++;else if(P.vu<P.x.vueltas){P.vu++;P.i=0}else return escena("ivota",{});escena("ipista",{})}
function cuentaInf(){const c={};Object.values(H.v).forEach(x=>c[x]=(c[x]||0)+1);const o=Object.entries(c).sort((a,b)=>b[1]-a[1]),caz=o[0]?.[0]===H.inf&&o[0][1]>(o[1]?.[1]||0);H.caz=caz;if(caz)escena("iadiv",{re:{id:H.inf}});else resInf(false)}
function resInf(ok){const g={};for(const i in H.v)if(H.v[i]===H.inf&&i!==H.inf)g[i]=1;if(!H.caz)g[H.inf]=3;else if(ok)g[H.inf]=2;for(const i in g)pj(i).pts=(pj(i).pts||0)+g[i];escena("ires",{re:{id:H.inf,w:H.w,caz:H.caz,ok,v:H.v,g},pv:{}})}
function familia(m,a){const p=pj(m.id),hay=id=>P.pl.some(x=>x.id===id);
 if(P.f==="fpreg"&&!p.ok&&a.r){const t=limpia(a.r[0],140);if(!t)return;H.re[m.id]=[t,hay(a.r[1])?a.r[1]:""];p.ok=true;return 1}
 if((P.f==="fvota"||P.f==="ivota")&&!p.ok&&hay(a.v)&&(P.f==="fvota"||a.v!==m.id)){H.v[m.id]=a.v;p.ok=true;return 1}
 if(P.f==="iver"&&!p.ok&&a.visto){p.ok=true;return 1}
 if(P.f==="ipista"&&a.dicho&&P.ord[P.i]===m.id)return sigPista(),1;
 if(P.f==="iadiv"&&m.id===H.inf&&P.op.includes(a.g))return resInf(a.g===H.w),1}

/* ── Irse y cancelar ── */
/* Alguien se sale. En la sala se borra de la lista; a mitad de partida se queda apagado, y si le tocaba se pasa al siguiente. */
function seVa(id){const p=P.pl.find(x=>x.id===id);if(!p||P.f==="fin")return;P.ido=[p.n,(P.ido?.[1]||0)+1];
 if(P.f==="sala"){P.pl=P.pl.filter(x=>x!==p);return cambio()}
 H.vis[id]=0;p.on=false;const t=P.t;
 if(P.f==="ruleta"&&P.ru.l[P.ru.i]===id)P.ru.e==="bala"?turno():pasaArma();else if(P.a===id&&["adivina","pillada","fallo","responde"].includes(P.f))turno();else if(P.f==="ipista"&&P.ord[P.i]===id)sigPista();else if(P.f==="iadiv"&&P.re.id===id)resInf(false);
 if(P.t===t)mira();cambio()}
/* Se deja a medias lo que haya y se vuelve a la sala con la misma gente */
function aLaSala(){P.pl=P.pl.filter(p=>p.on);P.r=0;H.q={};H.l=[];H.re={};H.v={};H.fl=[];H.rps={};escena("sala",{a:"",ql:[],pv:{},re:null,rp:"",res:""});cambio()}

/* ── Llega lo que quiere hacer un móvil (el propio incluido) ── */
function recibe(m){if(!P||!m.id||P.fuera.includes(m.id))return;
 if(m.adios){if((H.ult[m.id]||0)>=m.k)return;H.ult[m.id]=m.k;return seVa(m.id)}
 if(m.foto){if(typeof m.foto==="string"&&/^data:image\/(jpeg|webp);base64,[\w+/=]+$/.test(m.foto)&&m.foto.length<90000&&P.pl.some(p=>p.id===m.id)){H.fotos[m.id]={h:m.h,d:m.foto};pj(m.id).h=m.h;ponFoto(m.id,m.h,m.foto);cambio()}return}
 if((H.ult[m.id]||0)>=m.k)return;H.ult[m.id]=m.k;H.vis[m.id]=Date.now();
 let p=P.pl.find(x=>x.id===m.id),c=false;const n=limpia(m.n,14);
 if(!p&&n&&P.pl.length>=CABEN&&P.f==="sala"){const f=P.pl.findIndex(x=>!x.on);if(f>0)P.pl.splice(f,1)}
 if(!p){if(!n||P.pl.length>=CABEN||P.f==="fin"||!/^[0-9a-f]{12}$/.test(m.id))return;p={id:m.id,n,h:"",on:true,pts:0,ok:false,c:[...Array(CABEN).keys()].find(i=>!P.pl.some(x=>x.c===i))};let i=2;while(P.pl.some(x=>x.n===p.n))p.n=n+" "+i++;P.pl.push(p);c=true}
 if(!p.on){p.on=true;c=true}
 if(!m.h&&p.h&&!m.fh){p.h="";c=true}
 for(const id of m.pide||[]){const f=H.fotos[id];if(f&&Date.now()-(H.env[id]||0)>1500){H.env[id]=Date.now();net?.di({ft:id,h:f.h,d:f.d})}}
 if(fam()){if(Array.isArray(m.mias)&&P.f==="sala"){/* cada una se apunta una vez: si luego se quita de la lista, no vuelve */const n0=P.nm;for(const x of m.mias.slice(0,15)){const t=limpia(x,140),k=m.id+igual_(t);if(!t||(H.vis_??=[]).includes(k))continue;H.vis_.push(k);apuntaPre(t,p.n)}const q=propias().length;if(n0!==q){P.nm=q;c=true}}}
 else if(P.f!=="fin")for(const r in m.qs||{})if(+r===P.r&&P.f==="escribe"||+r===P.r+1){const l={};for(const b in m.qs[r])if(b!==m.id&&Array.isArray(m.qs[r][b]))l[b]=m.qs[r][b].slice(0,5).map(([t,d])=>[limpia(t,140),d&&d!==b&&P.pl.some(x=>x.id===d)?d:""]).filter(x=>x[0]);(H.q[r]??={})[m.id]=l}
 if(m.t===P.t&&m.a&&(fam()?familia:amigos)(m,m.a))c=true;
 const t=P.t;if(mira()===true||P.t!==t)c=true;
 if(c)cambio()}
setInterval(()=>{if(!sec)return;habla();if(host&&P){let c=false;
 /* Si es este móvil el que se queda sin señal, o dejan de llegar todos a la vez, nadie se ha ido: la partida espera */
 const ot=P.pl.filter(p=>!gente.some(g=>g.id===p.id)&&p.on);if(sinRed()||ot.length>1&&ot.every(p=>Date.now()-(H.vis[p.id]||0)>6000)){H.rt=Date.now();for(const p of ot)H.vis[p.id]=Math.max(H.vis[p.id]||0,Date.now()-9000)}
 for(const p of P.pl){const on=gente.some(g=>g.id===p.id)||Date.now()-(H.vis[p.id]||0)<15000;if(p.on!==on){p.on=on;c=true}}if(c){mira();cambio()}else emite()}},2500);
