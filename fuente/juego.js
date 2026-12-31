/* ══ Pintar, tocar y sonar ══ */
/* Todo se mide en rem: 39 de ancho, y se encoge un poco en móviles bajitos. Con el teclado abierto no cambia. */
let RM=10;function mide(){const w=Math.min(innerWidth,760),h=innerHeight,e=document.activeElement;if(mide.w===w&&e&&/INPUT|TEXTAREA/.test(e.tagName))return;mide.w=w;RM=Math.max(7.6,Math.min(w/39,h/72));document.documentElement.style.fontSize=RM+"px";coloca()}
const suelto=["#kb","#risa","#zona","#rul"];
function coloca(){for(const s of suelto){const e=$(s),h=$("#h-"+s.slice(1));if(h){if(e.parentNode!==h){h.append(e);if(s==="#risa")Risa.empieza()}}else if(!e.closest("#garaje")&&!e.closest("#estalla"))$("#garaje").append(e)}
 const h=$("#h-zona");if(h){traeFotos();const y=h.getBoundingClientRect().top+scrollY,b=v==="reglas"?[...$("#app").children].slice(2).reduce((s,e)=>s+e.offsetHeight+RM*2.2,0):$(".bajo")?.offsetHeight||0,al=Math.max((innerHeight<600?23:27)*RM,innerHeight-y-b-RM*1.4),an=al<592*RM/10*.7;h.style.height=al+"px";$("#zona").classList.toggle("ancha",an);$("#zona").style.setProperty("--z",Math.min(RM/10,al/(an?305:592)))}}
let tNace=0,trozos=[],clave="",clase="";
function pinta(){if(v==="reglas"&&P&&P.f!=="sala")v="sala";efectos();const[c,...b]=V[v](),a=$("#app"),k=v+(v==="sala"&&P?P.f+(adelanto?"A":"")+(P.f==="escribe"||adelanto?"":P.t+"")+yo:v==="reglas"?S.rg:""),nueva=k!==clave;
 document.body.className=((v==="reglas"?S.rg?.[0]==="familia":P?fam():modo==="familia"&&v!=="inicio")?"fam":"")+(P?.can?" can":"");
 if(c!==clase){clase=c;a.className=c+(bajado?" bajado":"")}
 for(const s of suelto)if(nueva||!b.some(x=>x.includes(`id="h-${s.slice(1)}"`)))if(!$(s).closest("#estalla"))$("#garaje").append($(s));
 if(nueva){a.textContent="";trozos=[];clave=k;scrollTo(0,v==="sala"&&P?.f==="adivina"&&toca()?S.sy||0:0);a.classList.remove("nace");void a.offsetWidth;a.classList.add("nace");clearTimeout(tNace);tNace=setTimeout(()=>a.classList.remove("nace"),2200)}
 b.forEach((h,i)=>{if(trozos[i]===h)return;let d=a.children[i];if(!d){d=document.createElement("div");d.className="t";a.append(d)}
  const pf=()=>{const f=d.querySelector(".fila");return f?f.children.length+(f.firstElementChild?.dataset.a?.split(":")[0]||""):""},x0=pf(),x=d.querySelector(".fila")?.scrollLeft,foco=document.activeElement?.id,mismo=trozos[i]!=null;d.innerHTML=h;trozos[i]=h;const g=d.querySelector(".fila");if(g){if(x&&pf()===x0)g.scrollLeft=x;const s=g.querySelector(".si");if(s&&g.classList.contains("cab"))g.scrollLeft=s.offsetLeft-g.clientWidth/2+s.clientWidth/2}
  llena(d);if(mismo&&foco&&d.querySelector("#"+foco))$("#"+foco).focus()});
 while(a.children.length>b.length)a.lastChild.remove();trozos.length=b.length;
 $("#atras").hidden=v==="inicio";if(!$("#menu").hidden&&!saleSolo())$("#menu").hidden=true;coloca();if(nueva)mueveGuia();if(P?.f==="ruleta"&&v==="sala")verRuleta();if(nueva&&$(".pts"))cuentaPuntos();const q=$("#quema");if(q&&q.dataset.ya!=="1"){q.dataset.ya="1";Quema.pon(q,srcFoto(q.dataset.d),srcFoto(q.dataset.b),!q.dataset.d&&P.f==="ires")}}
function llena(d){for(const e of d.querySelectorAll("textarea,input[type=text]")){if(e.id==="nombre")e.value=gente[0].n;if(e.id==="preg"){const[r,b,k]=e.dataset.k.split(":");e.value=borr(r,[b,k])?.t||"";cuenta(e)}if(e.id==="resp"&&S.resp?.[0]===P.t+yo)e.value=S.resp[1];if(e.id==="rep"&&S.rep?.[0]===P.t)e.value=S.rep[1]}}
const cuenta=e=>{const c=$("#cuenta");if(c)c.textContent=140-e.value.length};

/* ── Lo que suena y salta cuando la partida cambia ── */
let ya=null,tCartel=0,desde=Date.now();
function cartel(h,ms=2300){const c=$("#cartel");c.innerHTML=h;c.hidden=false;c.classList.remove("va");void c.offsetWidth;c.style.setProperty("--d",ms+"ms");c.classList.add("va");clearTimeout(tCartel);tCartel=setTimeout(()=>{c.hidden=true},ms)}
function portazo(){const c=$("#portazo");c.hidden=false;c.classList.remove("va");void c.offsetWidth;c.classList.add("va");Son.toca("puertas");setTimeout(()=>{c.hidden=true},1900)}
function efectos(){const a=ya;Kbron.sano=P?fam():modo==="familia"&&v!=="inicio";if(!P){ya=null;return}
 ya={f:P.f,t:P.t,n:P.pl.length,bum:P.bum||0,mi:P.mi||0,rp:P.rp,nrp:P.nrp,beb:P.beb?.[1],ok:P.pl.filter(p=>p.ok).length,re:P.f==="ruleta"?P.ru.e:"",i:P.i,a:P.a,q:P.q,ido:P.ido?.[1]};if(a&&ya.ido>(a.ido||0)){aviso(`${P.ido[0]} se ha ido del saloon.`);Son.toca("puertas")}
 if(a&&P.f==="sala"&&a.f!=="sala"){for(const g of gente){const m=mio(g.id);m.qs={};guardaMio(g.id)}S.r=0;S.w=null;S.pa="";adelanto=false}
 if(a&&a.t!==P.t)desde=Date.now();if(!a||v!=="sala")return;
 const nueva=a.t!==P.t;
 if(P.f==="ruleta"&&ya.re&&(nueva||ya.re!==a.re)&&P.ru.l[P.ru.i]!==yo)setTimeout(()=>Son.toca(ya?.re==="bala"?"tiro1":"clicseco"),240);if(P.f==="ruleta"&&nueva&&P.ru.l[P.ru.i]===yo)vibra([90,60,90]);
 if(!nueva&&ya.ok>a.ok&&ya.f===a.f)Son.toca(ya.ok>=P.pl.filter(p=>p.on).length?"todos":"listo");
 if(P.f==="sala"&&P.pl.length>a.n){Son.toca("puertas");const p=$(".pu");if(p){p.classList.remove("va");void p.offsetWidth;p.classList.add("va")}}
 if(P.f==="responde"){if(nueva&&P.otra)setTimeout(()=>{if(vivo()&&P.f==="responde"&&P.otra)pinta()},6500);if(!quedaVer())Maq.apaga(true);else Maq.apaga(false);
  if(ya.bum>a.bum){if(toca())estalla();else{Maq.apaga(false);Maq.estalla()}}
  else if(nueva)Maq.limpia();else if(!toca())Maq.votos(5*(P.mi||0)/Math.max(1,P.fa||1));
  if(P.rp&&P.rp!==a.rp)Son.toca("repregunta");if(P.nrp>(a.nrp||0)&&toca())Son.toca("papel")}
 if(!nueva)return;$("#cartel").hidden=true;S.sos="";S.pal=false;Quema.fin();
 if(P.beb&&P.beb[1]!==a.beb){cartel(`${ficha(P.beb[0],1,"gr")}<h2 class="ti">¡Bebe y pasa!</h2>`);Son.toca("bebe");return}
 if(P.f==="adivina"&&a.a!==P.a){adelanto=false;Risa.prepara();S.sy=0;P.ql.forEach((_,i)=>setTimeout(()=>{if(vivo()&&P.f==="adivina")Son.toca("clava",i)},2100+i*230));cartel(`${ficha(P.a,1,"gr")}<h2 class="ti">${toca()?"Te toca":"Le toca"}</h2>`);Son.toca(["escribe","ruleta"].includes(a.f)?"duelo":"espuelas");if(toca())vibra([120,80,120])}
 else if(P.f==="responde"&&a.f==="adivina")Son.toca("arranca");
 else if(P.f==="adivina"||P.f==="responde"&&a.f!=="responde")Son.toca("papel");
 else if(P.f==="responde"&&ya.bum===a.bum&&!P.rp)Son.toca("papel");
 if(P.f==="pillada"){adelanto=false;setTimeout(()=>Son.toca("cerilla"),700);setTimeout(()=>Son.toca("pillada"),2100);if(P.re.id===yo)vibra([300,100,300])}
 if(P.f==="fallo"){adelanto=false;Son.toca("fallo")}
 if(P.f==="escribe"){adelanto=false;cartel(`<div class="balas"><h2 class="ti">Ronda ${P.r}</h2><i></i><i></i></div><p class="c">Escribid lo que no diríais a la cara.</p>`,1700);Son.toca("balazos");vibra([0,120,60,180,60])}if(P.f==="finronda"){Son.toca("espuelas");setTimeout(rodadora,1500)}if(P.f==="fin"){if(P.can)Son.toca("candil");else if(fam()&&P.pl.some(p=>p.pts)){Son.toca("gana");lluvia()}else Son.toca("puertas");olvidaTodo()}
 if(P.f==="fpreg"){Son.toca("campanilla")}if(P.f==="fvota")Son.toca("papel");if(P.f==="iver")Son.toca("silbido");if(P.f==="ipista")Son.toca("espuelas");if(P.f==="ivota")Son.toca("redoble");if(P.f==="iadiv")Son.toca("duelo");
 if(P.f==="fdest"){setTimeout(()=>Son.toca("cerilla"),700);setTimeout(()=>Son.toca("acierto"),2100)}if(P.f==="ires")Son.toca(P.re.caz&&!P.re.ok?"pillada":"carcajada");if(P.f==="fmarca")Son.toca("moneda");if(P.f==="sala"){antes_={};Son.toca("puertas")}}
const verRuleta=()=>{const{l,i,e}=P.ru;if(l[i]!==yo)return;Ruleta.va(P.t,l.length,i);if(e)Ruleta.pasa(e)};
const quedaVer=()=>P.poli<P.x.poli||P.otra&&Date.now()-desde<6500;
function estalla(){const e=$("#estalla");e.hidden=false;e.append($("#zona"));$("#zona").classList.remove("ancha");$("#zona").classList.add("sola");$("#zona").style.setProperty("--z",Math.min(RM/10,innerHeight/860));Maq.apaga(false);Maq.limpia();Maq.estalla();
 setTimeout(()=>{e.hidden=true;$("#zona").classList.remove("sola");$("#garaje").append($("#zona"));Maq.limpia();coloca()},6300)}
function olvidaTodo(){for(const g of gente){const m=mio(g.id);m.qs={};m.mias=[];m.a={};guardaMio(g.id)}if(host){H={...H,q:{},l:[],re:{},fl:[],v:{},rps:{}};guardaMesa()}S.r=0}
setInterval(()=>{const s=(Date.now()-desde)/1000|0;if(vivo()&&toca()&&P.f==="responde"&&s&&s%25===0)Son.toca("grillos");if(vivo()&&(P.f==="responde"&&!P.res&&s&&s%25===2||P.f==="sala"&&P.pl.length===1&&s%40===20))rodadora();
 const p=!host&&P&&!echado&&v==="sala"&&Date.now()-visto>10000,t=!sec||v!=="sala"||P?.f==="fin"||!P&&!sinRed()?"":sinRed()?host?"Te has quedado sin internet. La partida espera a que vuelva.":"Te has quedado sin internet. Buscando señal…":p?`No llega el móvil de ${quien()}. Que mire si tiene internet y el juego abierto.`:"";if($("#net").textContent!==t)$("#net").textContent=t;
 if(APP&&host&&P?.wifi&&P.f==="sala"&&v==="sala"&&ipV!==APP.ip())pinta()},1000);

/* ── La foto: se elige, se encuadra con el dedo y se encoge a 240x240 antes de salir del móvil ── */
let enc=null,paraQuien="";
function abreFoto(src){const i=new Image();i.onload=()=>{enc={i,z:1,x:0,y:-.12};$("#zoom").value=1;$("#encuadre").hidden=false;dibujaFoto()};i.onerror=()=>aviso("Esa foto no se puede abrir. Prueba con otra.");i.src=src}
function dibujaFoto(cv=$("#recorte"),n=480){const c=cv.getContext("2d"),{i,z}=enc,w=i.naturalWidth,h=i.naturalHeight,l=Math.min(w,h)/z,mx=(w-l)/2,my=(h-l)/2;enc.x=pinza(enc.x,-1,1);enc.y=pinza(enc.y,-1,1);cv.width=cv.height=n;c.drawImage(i,mx+enc.x*mx,my+enc.y*my,l,l,0,0,n,n)}
{const cv=$("#recorte");let p=null;cv.addEventListener("pointerdown",e=>{p=[e.clientX,e.clientY,enc.x,enc.y];cv.setPointerCapture(e.pointerId)});cv.addEventListener("pointermove",e=>{if(!p)return;const{i,z}=enc,l=Math.min(i.naturalWidth,i.naturalHeight)/z,k=l/cv.clientWidth,mx=(i.naturalWidth-l)/2,my=(i.naturalHeight-l)/2;if(mx)enc.x=p[2]-(e.clientX-p[0])*k/mx;if(my)enc.y=p[3]-(e.clientY-p[1])*k/my;dibujaFoto()});for(const n of["pointerup","pointercancel"])cv.addEventListener(n,()=>p=null)}
function guardaFoto(){const c=document.createElement("canvas");dibujaFoto(c,240);let q=.72,d;do{d=c.toDataURL("image/jpeg",q);q-=.1}while(d.length>26000&&q>.2);const w=paraQuien||gente[0].id,m=mio(w);paraQuien="";m.foto=d;m.fh=azar(4);m.env=0;guardaMio(w);miCara();$("#encuadre").hidden=true;enc=null;Son.toca("fogonazo");fogonazo();pinta();habla()}
function miCara(){const m=mio(gente[0].id);$("#micara").textContent=m.foto?`.f_mia{background-image:url(${m.foto})!important;filter:sepia(.42) contrast(1.05) saturate(.9)!important}`:""}
window.fotoApp=d=>{paraQuien="";if(/^data:image\/jpeg;base64,/.test(d))abreFoto(d)};
const fogonazo=()=>{if(!calma)mueve(pon("fogo",0,0),[{opacity:1},{opacity:0}],{duration:650,easing:"ease-out"})};
let tA=0;function aviso(t){const e=$("#aviso");e.textContent=t;e.hidden=true;void e.offsetWidth;e.hidden=false;clearTimeout(tA);tA=setTimeout(()=>e.hidden=true,3600)}

/* ── Entradas ── */
const apunte=(o)=>{const r=S.r,[b,k]=S.w,q=mio().qs[r]??={};(q[b]??=[])[k]={t:"",d:"",ok:false,...q[b][k],...o};guardaMio()};
let tE=0,tE2=0;document.addEventListener("input",e=>{const t=e.target;if(t.matches("textarea,input[type=text]")&&Date.now()-tE2>65){tE2=Date.now();Son.toca("pluma")}if(t.id==="nombre"){gente[0].n=limpia(t.value,14)}if(t.id==="zoom"){enc.z=+t.value;dibujaFoto()}
 if(t.id==="preg"){t.value=t.value.replace(/\n/g," ");cuenta(t);const era=borr(S.r,S.w)?.ok;apunte({t:t.value,ok:false});if(era)habla()}if(t.id==="resp")S.resp=[P.t+yo,t.value];
 if(t.id==="rep"){S.rep=[P.t,t.value];const x=!!t.value.trim();if(!!hecho().esc!==x)quiero({esc:x?1:0});clearTimeout(tE);tE=setTimeout(()=>{if(vivo()&&P.f==="responde"&&hecho().esc)quiero({esc:0})},7000)}});
/* El manejador va en la propia entrada: si la pantalla se repinta con la galería abierta, la foto no se pierde */
let elige=null; /* se guarda la entrada para que no se pierda si la pantalla se repinta con la galería abierta */
document.addEventListener("click",e=>{const t=e.target;if(t.matches?.("[data-foto]"))(elige=t).onchange=()=>{if(!t.files[0])return;paraQuien=t.dataset.foto;abreFoto(URL.createObjectURL(t.files[0]));t.value=""}},true);
document.addEventListener("submit",e=>{e.preventDefault();const f=e.target.dataset.f,i=e.target.querySelector("input"),t=i.value.trim();if(!t)return i.focus();i.value="";
 if(f==="rep"){S.rep=null;quiero({rp:t,esc:0});Son.toca("papel")}if(f==="mias"){if(P&&!host){const m=mio();if(m.mias.length>=15)return aviso("Con quince por persona ya vais bien.");m.mias=[...m.mias,limpia(t,140)];guardaMio();habla();aviso("Apuntada. Se queda guardada para otras partidas.")}else{const lleno=pre.length>=TOPE;if(apuntaPre(t)){S.quit=null;Son.toca("papel");if(host)emite();pinta();aviso("Guardada.")}else aviso(lleno?`Caben ${TOPE}. Quita alguna para meter más.`:"Esa ya la tenías.")}}
 if(f==="otra"){if(gente.length>=4)return aviso("En un móvil caben cuatro.");if(P.pl.length>=CABEN)return aviso(`El saloon está lleno: caben ${CABEN} personas.`);gente.push({id:azar(6),n:limpia(t,14)});guardaGente();habla();pinta()}});
/* «Listo» en el teclado lo cierra, y al bajar la cabecera se queda arriba */
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.isComposing&&/^(nombre|preg|resp)$/.test(e.target.id)){e.preventDefault();e.target.blur()}});
let bajado=false;addEventListener("scroll",()=>{const b=scrollY>8;if(b!==bajado)$("#app").classList.toggle("bajado",bajado=b)},{passive:true});
const guardaGente=()=>{disco.pon("gente",gente.slice(0,1));rato.pon("gente",gente)};
const nombre=()=>{gente[0].n=limpia(gente[0].n,14);if(!gente[0].n){$("#nombre").focus();aviso("Pon tu nombre para entrar.");return false}guardaGente();return true};
async function conecta(){net?.fin();net=await red(sec,host,host?recibe:oye,()=>host?emite():habla());history.replaceState(null,"","#"+sec);despierta();habla();pinta()}
const A={
ve(x){if(x==="propias"){S.de=v;S.quit=null}v=x;if(x==="reglas")S.rg=P?[P.modo,0]:null;if(x==="inicio")modo="amigos";pinta();scrollTo(0,0)},
guia(m){S.rg=[m,0];Son.toca("papel");pinta()},pasa(){S.rg[1]++;Son.toca("papel");pinta()},
nueva(m){modo=m;if(!P){Kbron.sano=m==="familia";if(m==="familia")Son.toca("suelta")}v="crear";setTimeout(pinta,m==="familia"&&!calma?750:60)},
op(k,x){O[k]=typeof SERIE[k]==="string"?x:+x;if(host){ajustes();guardaMesa()}pinta()},ex(k){O[k]=!O[k];if(k==="wifi")guardaO({...guardados(),wifi:O.wifi});if(host){ajustes();guardaMesa()}pinta()},
guardaaj(){guardaO(O);v=P?"sala":"inicio";pinta();scrollTo(0,0);aviso("Guardados. Tus próximas partidas empezarán así.")},desp(){Son.toca("papel")},quitapre(i){S.quit=[+i,pre[i]];pre.splice(+i,1);guardaPre();Son.toca("papel");if(host)emite();pinta()},repon(){if(!S.quit)return;pre.splice(...[S.quit[0],0,S.quit[1]]);S.quit=null;guardaPre();if(host)emite();pinta()},masguia(){S.rg=[S.rg[0],GUIA[S.rg[0]].length];Son.toca("papel");pinta()},finguia(){v=P?"sala":"inicio";pinta();scrollTo(0,0)},
crea(){if(!nombre())return;sec=azar(8);host=true;mesaNueva(modo);ajustes();v="sala";rato.pon("en",sec);portazo();history.replaceState(null,"","#"+sec);setTimeout(conecta,90)},
sigue(){const g=disco.lee("mesa");if(!g)return pinta();sec=g.sec;P=g.P;H=g.H;host=true;O={...O,...P.x};for(const p of P.pl){H.vis[p.id]=Date.now();p.h=""}const s=rato.lee("gente");if(s)gente=s;else{const m=P.pl[0];if(m&&!gente.some(x=>P.pl.some(p=>p.id===x.id)))gente=[{id:m.id,n:m.n}]}yo=gente[0].id;miCara();v="sala";portazo();conecta()},
entra(){if(!nombre())return;v="sala";rato.pon("en",sec);portazo();habla();pinta()},
selfie(){APP.selfie()},cierrafoto(){$("#encuadre").hidden=true;enc=null},guardafoto(){guardaFoto()},ajuswifi(){APP.ajustes()},
async comparte(){const t="Entra al Camaleón Kbron: ";if(APP)return APP.comparte(t+enlace());try{if(navigator.share)await navigator.share({title:"Camaleón Kbron",text:"Entra a la partida",url:enlace()});else{await navigator.clipboard.writeText(enlace());aviso("Enlace copiado.")}}catch{}},
fuera(i){P.pl=P.pl.filter(p=>p.id!==i);P.fuera.push(i);cambio()},soy(id,...k){yo=id;abierto=k.join(":");Son.toca("espuelas");pinta()},
mudo(){A.son((Son.nivel+2)%3);aviso(["Sin sonido.","Solo efectos, sin música.",P&&!host?"Con todo. La música sale del móvil de "+pj(P.pl[0].id).n+".":"Con música y efectos."][Son.nivel])},son(n){Son.nivel=+n;disco.pon("son",+n);altavoz();if(v==="ajustes")pinta()},
/* amigos */
empieza(){P.r=0;H.q={};P.pl=P.pl.filter(p=>p.on);ronda();cambio()},otraronda(){ronda();cambio()},
para(x){const[b,k]=x.split(",");S.w=[b,+k];pinta()},dis(id=""){apunte({d:id});const q=borr(S.r,S.w);Son.toca("camufla");if(q.ok)habla();pinta()},
apunta(){const q=borr(S.r,S.w);if(!q?.t.trim()){$("#preg").focus();return aviso(`Escríbele algo a ${pj(S.w[0]).n}.`)}apunte({ok:true,t:q.t.trim()});vuela(q.t);const l=trabajos(S.r),i=l.findIndex(x=>x+""===S.w+"");S.w=[...l.slice(i+1),...l.slice(0,i)].find(x=>!borr(S.r,x)?.ok)||null;if(!S.w&&S.r>P.r){adelanto=false;aviso("Lista. Ya tienes la ronda siguiente.")}habla();pinta();scrollTo(0,0)},
adel(){adelanto=!adelanto;S.w=null;S.r=0;pinta()},sinesperar(){if(P.f==="escribe")turno();else if(P.f==="fpreg"){if(Object.keys(H.re).length)aVotar();else return aviso("Todavía no ha contestado nadie.")}else if(P.f==="fvota")destapa();else if(P.f==="iver")pistas();else if(P.f==="ivota")cuentaInf();cambio()},
salta(){turno();cambio()},abre(i){S.sos="";S.sy=scrollY;quiero({canta:[+i]})},escrita(){const t=$("#resp").value.trim();if(!t){$("#resp").focus();return aviso("Escribe algo, lo que sea.")}Son.toca("sello");S.resp=null;quiero({res:t})},
tiro(){if(S.tiro===P.t)return;if(!Ruleta.aprieta(dedo))return;S.tiro=P.t;const t=P.t;setTimeout(()=>{if(P?.t===t)quiero({tiro:1})},520)},pasarul(){pasaArma();cambio()},
sos(id){S.sos=id;Son.toca("clic");Son.toca("tambor");pinta()},acusa(){Son.toca("amartilla");quiero({acusa:[P.q,S.sos]})},planto(){Son.toca("enfunda");quiero({canta:1})},sigo(){Son.toca("amartilla");quiero({sigo:1})},sig(){if(Date.now()-desde>600)quiero({sig:1})},bebe(){quiero({bebe:1})},
cierra(){escena("fin",{a:"",ql:[],pv:{}});cambio()},revancha(){P.pl.forEach(p=>p.pts=0);P.pl=P.pl.filter(p=>p.on);P.r=0;P.nm=propias().length;escena("sala",{});cambio()},
/* volver atrás */
atras(){atras()},cierramenu(){$("#menu").hidden=true},parar(){$("#menu").hidden=true;aLaSala()},
async cancela(){$("#menu").hidden=true;escena("fin",{a:"",ql:[],pv:{},re:null,rp:"",res:"",can:true});cambio();for(let i=0,n=0;i<12&&n<4;i++){await pausa(350);if(net?.on()){emite();n++}}A.salir()},
async borra(){A.sigue();for(let i=0;i<14&&!net?.on();i++)await pausa(300);A.cancela()},
async mevoy(){$("#menu").hidden=true;const s=sec,k=kU=Math.max(Date.now(),kU+1);sec="";for(let i=0;i<2&&s;i++){for(const g of gente)net?.di({id:g.id,k,adios:1});await pausa(250)}A.salir()},
salir(){net?.fin();net=null;if(host)disco.pon("mesa",null);for(const g of gente)rato.pon("mio_"+g.id,null);rato.pon("en",null);rato.pon("gente",null);sec="";location.replace(location.pathname)},
/* familia */
dicho(){pregunta();cambio()},inf(){infiltrado();cambio()},disf(id=""){S.dis.f=id;Son.toca("camufla");pinta()},
responde(){const t=$("#resp").value.trim();if(!t){$("#resp").focus();return aviso("Escribe algo, lo que sea.")}Son.toca("sello");const d=S.dis.f||"";S.dis.f="";S.resp=null;S.pal=false;vuela(t);quiero({r:[t,d]})},
vota(){Son.toca("sello");const x=S.sos;S.sos="";quiero({v:x})},sigdicho(){sigueDicho();cambio()},visto(){S.pal=false;quiero({visto:1})},pal(){S.pal=!S.pal;Son.toca("papel");if(!S.pal&&P.f==="iver"&&!hecho().visto)return A.visto();pinta()},dicho1(){quiero({dicho:1})},sigpista(){sigPista();cambio()},adiv(w){quiero({g:w})},noadiv(){resInf(false);cambio()},marca(){escena("fmarca");cambio()}};
const altavoz=()=>{const b=$("#mudo");b.classList.toggle("no",Son.mudo);b.classList.toggle("sm",Son.nivel===1);b.setAttribute("aria-label",["Sin sonido. Poner música y efectos","Solo efectos. Quitar el sonido","Con música. Dejar solo los efectos"][Son.nivel])};
let dedo=0;document.addEventListener("pointerdown",()=>{dedo=performance.now();Son.abre()},true);document.addEventListener("touchend",()=>Son.abre(),true);
document.addEventListener("click",e=>{Son.abre();if(!e.detail)dedo=performance.now();const b=e.target.closest("[data-a]")||tuArma()&&!e.target.closest("#menu,#encuadre")&&$("#arma")||v==="reglas"&&S.rg&&$(".toca");if(!b||b.disabled)return;const[f,...x]=b.dataset.a.split(":");if(b.classList.contains("tb")){Son.toca("madera");const[X,Y]=e.clientX||e.clientY?[e.clientX,e.clientY]:centro(b);astillas(X,Y)}else if(f==="ex")Son.toca("palanca",!O[x[0]]);else if(f==="op"||f==="son")Son.toca("tambor");else if(!["dis","disf","sos","pal","abre","atras","soy","tiro","pasa","guia","desp","masguia"].includes(f))Son.toca("clic");A[f](...x)});
{const b=$("#boton");const dale=()=>{if(!vivo()||P.f!=="responde"||toca()||hecho().mi||P.otra||P.rp||P.poli>=P.x.poli||Maq.estado().roto)return;b.classList.add("p");quiero({mi:1})};
 b.addEventListener("pointerdown",()=>{b.classList.add("p");dale()});for(const e of["pointerup","pointerleave","pointercancel"])b.addEventListener(e,()=>b.classList.remove("p"));b.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();dale()}})}
/* Con el revólver en la mano, la pantalla entera es el gatillo */
function tuArma(){return vivo()&&P.f==="ruleta"&&!P.ru.e&&P.ru.l[P.ru.i]===yo}
document.addEventListener("keydown",e=>{if(v==="reglas"&&S.rg&&/^Arrow(Lef|Righ)t$/.test(e.key)){e.key==="ArrowRight"?$(".toca")&&A.pasa():atras();return}if((e.key==="Enter"||e.key===" ")&&!e.repeat&&e.target.id==="arma"){e.preventDefault();e.target.click()}});
$("#kb").addEventListener("click",()=>Kbron.calada());
addEventListener("resize",mide);addEventListener("online",()=>net?.otra());Son.nivel=disco.lee("son",disco.lee("mudo",false)?0:2);altavoz();miCara();
{const h=location.hash.slice(1);if(/^[0-9a-f]{16}$/.test(h)){if(disco.lee("mesa")?.sec===h)A.sigue();else{sec=h;const s=rato.lee("gente");if(s&&rato.lee("en")===h){gente=s;yo=gente[0].id;miCara()}v=rato.lee("en")===h&&gente[0].n?"sala":"entrar";conecta()}}}
mide();pinta();requestAnimationFrame(function g(n){if(auto)reloj(n);if(suelto.every(s=>$(s).closest("#garaje")))setTimeout(()=>requestAnimationFrame(g),120);else requestAnimationFrame(g)});
/* ── Volver atrás: la flecha, el gesto del móvil y el botón del navegador hacen lo mismo. Devuelve false si ya no hay más atrás ── */
const pausa=ms=>new Promise(r=>setTimeout(r,ms)),saleSolo=()=>vivo()&&P.f!=="fin";
function atras(){if(!$("#menu").hidden){$("#menu").hidden=true;return true}if(!$("#encuadre").hidden){A.cierrafoto();return true}
 if(v==="inicio")return false;Son.toca("madera");
 if(v==="reglas"&&S.rg){if(S.rg[1]>0)S.rg=[S.rg[0],S.rg[1]-1];else if(P)v="sala";else S.rg=null;pinta();return true}
 if(v==="propias"){v=S.de==="ajustes"&&P?"ajustes":P?"sala":"crear";pinta();scrollTo(0,0);return true}
 if(v==="reglas"||v==="ajustes"){v=P?"sala":"inicio";pinta();return true}if(v==="crear"){A.ve("inicio");return true}
 if(v==="sala"&&!P&&!host){A.mevoy();return true}
 if(v==="entrar"||!saleSolo()){if(!P?.can||!host)A.salir();return true}
 if(adelanto&&!toca()){A.adel();return true}
 const j=P.f!=="sala",m=$("#menu");m.innerHTML=host?hoja(`<h3>${j?"¿Paramos la partida?":"¿Cancelar la partida?"}</h3><p>${j?"Puedes volver a la sala con la misma gente o cancelarla. Lo que esté a medias se pierde.":"Se cierra para todo el mundo y el QR deja de valer."}</p>`,"alta")+pie(tabla(j?"Seguir jugando":"Seguir aquí","cierramenu"),j?tabla("Volver a la sala","parar"):"",tabla("Cancelar la partida","cancela"))
  :hoja(`<h3>¿Te vas del saloon?</h3><p>${gente.length>1?"Os vais todos los que jugáis en este móvil. ":""}La partida sigue sin ti. Puedes volver a entrar con el mismo QR.</p>`,"alta")+pie(tabla("Me quedo","cierramenu"),tabla("Salir de la partida","mevoy"));
 m.hidden=false;Son.toca("cadena");m.querySelector("button").focus({preventScroll:true});return true}
window.atrasApp=atras;
/* En el navegador se deja una parada en el historial para que «atrás» no se lleve la partida por delante */
let tope=false;const ponTope=()=>{if(!APP&&!tope){tope=true;history.pushState(null,"",location.href)}};
addEventListener("click",ponTope);addEventListener("popstate",()=>{if(!tope||location.hash.length>1&&location.hash.slice(1)!==sec)return;tope=false;
 if(atras()){tope=true;history.pushState(null,"",sec?"#"+sec:location.pathname)}else history.back()});
addEventListener("hashchange",()=>{if(location.hash.slice(1)!==sec)location.reload()});
/* A los móviles justos se les empieza ya con menos nitidez, sin esperar a que den tirones */
if((navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4)afina(.75);
/* En la web las imágenes van aparte: la portada sale enseguida y las demás se van trayendo mientras tanto */
function traeFotos(){for(const i of document.querySelectorAll("img[data-src]")){i.src=i.dataset.src;i.removeAttribute("data-src")}}
if(LUEGO.length)addEventListener("load",()=>{let n=0;const k=setInterval(()=>{if(!$("#gl.ya")&&++n<30)return;clearInterval(k);traeFotos();window.kbImg=LUEGO.map(s=>{const i=new Image();i.src=s;return i});(async()=>{for(const i of kbImg)await i.decode().catch(()=>{})})()},200)});
if(LOCAL)window.prueba={Mus,Mosca,rodadora,lluvia,astillas,P:()=>P,H:()=>H,para:()=>auto=false,fotograma,Kbron,Maq,Son,abreFoto,ve:x=>{v=x;pinta()}};
