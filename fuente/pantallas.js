/* ══ Este móvil: quién juega en él, lo que quiere hacer y lo que se ve ══ */
let gente=disco.lee("gente",null);if(!Array.isArray(gente)||!gente[0]?.id)gente=[{id:azar(6),n:""}];gente=gente.slice(0,1);
let yo=gente[0].id,v="inicio",modo="amigos",visto=0,echado=false,adelanto=false,abierto="",kU=0;
const FOTOS={},MIO={};
const mio=(id=yo)=>MIO[id]??=Object.assign({qs:{},a:{},t:-1,foto:"",fh:"",mias:[]},rato.lee("mio_"+id,{}));
const guardaMio=(id=yo)=>{const m=mio(id);rato.pon("mio_"+id,{qs:m.qs,foto:m.foto,fh:m.fh,mias:m.mias})};
const toca=()=>P.a===yo,vivo=()=>v==="sala"&&P&&!echado;
/* Fotos: cada una es una clase de estilo, y así el fondo no se repite en cada pantalla */
function ponFoto(id,h,d){if(FOTOS[id]?.h===h)return;FOTOS[id]={h,d};let e=document.getElementById("e_"+id);if(!e){e=document.createElement("style");e.id="e_"+id;document.head.append(e)}e.textContent=`.f_${id}{background-image:url(${d})!important;filter:sepia(.42) contrast(1.05) saturate(.9)!important}`}
const olvida=()=>{for(const id in FOTOS){delete FOTOS[id];document.getElementById("e_"+id)?.remove()}};
const cara=id=>`<i class="cara ${id?"f_"+id:"f0"}" ${id?`style="--h:${pj(id).c*47}deg"`:""}></i>`,srcFoto=id=>!id?ARTE.silueta:FOTOS[id]?.d||ARTE.sinfoto;
const N=id=>esc(pj(id).n),ficha=(id,n=1,c="")=>`<span class="ft ${c}">${cara(id)}${n?`<b>${id?N(id):"Nadie"}</b>`:""}</span>`;
function habla(){if(!sec)return;for(const g of gente){if(!g.n)continue;const m=mio(g.id),pl=P?.pl.find(p=>p.id===g.id),k=kU=Math.max(Date.now(),kU+1),pide=!host&&P?P.pl.filter(p=>p.h&&FOTOS[p.id]?.h!==p.h).map(p=>p.id):[];
  const qs={};if(P&&!fam())for(const r of[P.r,P.r+1])if(m.qs[r]&&P.f!=="sala"){qs[r]={};for(const b in m.qs[r])qs[r][b]=(m.qs[r][b]||[]).filter(x=>x?.ok&&x.t).map(x=>[x.t,x.d])}
  const o={id:g.id,n:g.n,k,t:m.t,a:m.a,qs,fh:m.fh,pide,mias:m.mias};host?recibe(o):net?.di(o);
  if(pl&&m.foto&&pl.h!==m.fh&&Date.now()-(m.env||0)>1800){m.env=Date.now();const f={id:g.id,foto:m.foto,h:m.fh};host?recibe(f):net?.di(f)}}}
function oye(p){if(p.ft){const q=P?.pl.find(x=>x.id===p.ft);if(q&&q.h===p.h&&/^data:image\/(jpeg|webp);base64,[\w+/=]+$/.test(p.d))ponFoto(p.ft,p.h,p.d);return}
 if(!Array.isArray(p.pl)||P&&p.k<=P.k)return;visto=Date.now();
 if(gente.every(g=>p.fuera?.includes(g.id))){echado=true;P=p;return pinta()}
 const nueva=!P||P.t!==p.t;P=p;pinta();if(nueva)habla()}
function quiero(o,id=yo){const m=mio(id);if(m.t!==P.t){m.t=P.t;m.a={}}Object.assign(m.a,o);habla();pinta()}
const hecho=(id=yo)=>{const m=mio(id);return m.t===P?.t?m.a:{}};
let wl;async function despierta(){try{if(P&&!document.hidden&&(!wl||wl.released))wl=await navigator.wakeLock.request("screen")}catch{}}
document.addEventListener("visibilitychange",()=>{if(document.hidden)return;if(host&&H)for(const p of P.pl)H.vis[p.id]=Date.now();despierta();habla()});

/* ── Piezas ── */
const tabla=(t,a,o="")=>`<button class="tb" data-a="${a}" ${o}><span>${t}</span></button>`,txt=(t,a)=>`<button class="txt" data-a="${a}">${t}</button>`;
const hoja=(t,c="")=>`<div class="pp ${c}">${t}</div>`,cab=(a,b="")=>`<header><h2>${a}</h2><span>${b}</span></header>`;
const pie=(...x)=>`<div class="end">${x.join("")}</div>`,largo=t=>t.length>95?"l":t.length>55?"m":"";
const firma=d=>!P.x.disf&&!fam()?"":`<div class="firma">${ficha(d,1,"tor")}<p>${d?`Firma ${N(d)}. <br>¿Te lo crees?`:"Sin firmar. <br>Ni pistas."}</p></div>`;
const eligeCara=(l,sel,a)=>`<div class="fila">${l.map(id=>`<button data-a="${a}:${id}" class="ft ${sel===id?"si":""}" aria-pressed="${sel===id}">${cara(id)}<b>${id?N(id):"Nadie"}</b></button>`).join("")}</div>`;
const nombreIn=()=>`<input type="text" id="nombre" maxlength="14" autocomplete="off" autocapitalize="words" placeholder="Tu nombre" aria-label="Tu nombre">`;
const retrato=()=>{const m=mio();return`<div class="foto">${m.foto?`<span class="ft gr"><i class="cara f_mia"></i></span>`:`<span class="ft gr"><i class="cara"></i></span>`}<div><p>${m.foto?"Con esta cara te buscan.":"Pon tu cara. Los demás podrán usarla de disfraz."}</p>${APP?.selfie?`<button class="mini" data-a="selfie">Hacerme un selfie</button>`:`<label class="mini">Hacerme un selfie<input type="file" accept="image/*" capture="user" data-foto></label>`}<label class="mini">Desde la galería<input type="file" accept="image/*" data-foto></label></div></div>`};
const sw=(k,n,d)=>`<button class="sw" role="switch" aria-checked="${!!O[k]}" data-a="ex:${k}"><span>${n}<small>${d}</small></span><i></i></button>`;
const seg=(k,n,l,f=x=>x)=>`<div class="aj"><b>${n}</b><div class="seg">${l.map(x=>`<button data-a="op:${k}:${x}" aria-pressed="${O[k]===x}">${f(x)}</button>`).join("")}</div></div>`;
const enlace=()=>(!APP?location.origin+location.pathname:P.wifi?`http://${APP.ip()}/w`:WEB)+"#"+sec;
let ipV="";const qr=()=>{const q=qrcode(0,"M");q.addData(enlace());q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})};
const llevo=r=>{const l=trabajos(r);return[l.filter(x=>borr(r,x)?.ok).length,l.length]};
const trabajos=r=>vivos().filter(p=>p.id!==yo).flatMap(p=>[...Array(r===P.r?P.x.np:P.x.np||1).keys()].map(k=>[p.id,k])),borr=(r,[b,k])=>mio().qs[r]?.[b]?.[k];
const S={r:0,w:null,sos:"",dis:{},pal:false};
const puertas=c=>`<div class="pu ${c}"><i></i><i></i></div>`;

/* ── Pantallas: cada una devuelve [clase, trozos…]. Solo se cambia el trozo que es distinto ── */
const V={
inicio(){if(location.pathname==="/w")return["cover",`<div id="h-kb"></div>`,`<h1><span>Camaleón</span><b>Kbron</b></h1>`,`<p class="c">Ya estás fuera. Si quieres volver a entrar, escanea otra vez el QR.</p>`];
 const g=disco.lee("mesa"),s=g&&Date.now()-g.k<216e5;return["cover",`<div id="h-kb"></div>`,`<h1><span>Camaleón</span><b>Kbron</b></h1>`,
 pie(s?tabla("Seguir la partida","sigue"):"",s?txt("Cancelar esa partida","borra"):"",tabla("Modo amigos","nueva:amigos"),tabla("Modo familia","nueva:familia"),txt("Cómo se juega","ve:reglas"))]},
crear(){const f=modo==="familia";return["",cab(f?"Modo familia":"Modo amigos",""),`<p>${f?"Preguntas graciosas, puntos y ni una palabrota. El camaleón ha apagado el puro.":"Preguntas anónimas, caras prestadas y un polígrafo. Lo que salga aquí se queda aquí."}</p>`,
 hoja(`<h3>¿Quién entra?</h3>${nombreIn()}${retrato()}`,"alta"),APP?`<div class="caj">${sw("wifi","Jugar sin internet","Este móvil conecta a los demás por wifi. Tenéis que estar todos en la misma, o en la zona wifi de este móvil.")}</div>`:"",
 pie(tabla("Abrir el saloon","crea"),txt("Volver","ve:inicio"))]},
entrar(){return["",cab(P?fam()?"Modo familia":"Modo amigos":"Camaleón Kbron",""),`<p>${P?`Dentro: ${lista(P.pl.map(p=>esc(p.n)))}.`:"Buscando la partida…"}</p>`,hoja(`<h3>¿Quién entra?</h3>${nombreIn()}${retrato()}`,"alta"),pie(tabla("Entrar","entra"))]},
ajustes(){const f=fam();return["",cab("Ajustes",""),f?`<div class="caj"><h3>¿Quién ha dicho eso?</h3>${sw("imita","Rondas «Imita a…»","Cada tres preguntas, la app te dice en secreto a quién tienes que imitar.")}</div>`
 :`<div class="caj">${seg("np","Preguntas para cada persona",[1,2,3])}${seg("int","Intentos para adivinar",[0,1,2,3],x=>x||"Auto")}<p>Auto son 3, con cuatro personas 2 y con tres personas 1.</p></div>`,
 f?`<div class="caj"><h3>El infiltrado</h3>${seg("vueltas","Vueltas de pistas",[1,2,3])}</div>`
 :`<div class="caj">${sw("miente","Botón ¡MIENTE!","Si lo pulsa bastante gente, estalla el polígrafo y hay que contestar otra vez.")}${O.miente?seg("pct","Hace falta que lo pulse",[50,60,80,100],x=>x+" %")+seg("poli","Polígrafos por ronda",[1,2,3,99],x=>x>9?"Sin tope":x):""}</div>`,
 f?"":`<div class="caj">${sw("disf","Disfraces","Firmas cada pregunta con la cara de quien quieras.")}${sw("rep","Repregunta anónima","Mientras alguien responde, los demás le pueden preguntar algo más.")}${sw("beber","Beber para pasar","Quien responde puede beber y saltarse la pregunta.")}${sw("escr","Contestar por escrito","En vez de decirlo en voz alta, quien responde lo escribe y sale en todos los móviles.")}</div>`,
 `<div class="caj"><div class="aj"><b>Sonido de este móvil</b><div class="seg">${["Nada","Efectos","Con música"].map((t,i)=>`<button data-a="son:${i}" aria-pressed="${Son.nivel===i}">${t}</button>`).join("")}</div></div><p>La música solo suena en el móvil que crea la partida. Cada uno puede cambiar el suyo con el altavoz de arriba.</p></div>`,
 pie(tabla("Guardar","ve:sala"))]},
reglas(){return["",cab("Cómo se juega",""),hoja(`<h3>Modo amigos</h3><ol><li>Cada uno entra con su nombre y su cara. Alguien crea la partida y los demás escanean el QR.</li><li>Cada ronda le escribes una pregunta a cada persona y la firmas con la cara de quien quieras.</li><li>Cuando te toca, tus preguntas salen clavadas en la pared. Toca un papel para leerlo, dale a Responder y contesta en voz alta. Así hasta vaciar la pared.</li><li>Antes de responder la primera puedes acusar a quien creas que ha escrito alguna. Si aciertas, sale su cara de verdad, no la contestas y sigues o te plantas, hasta tres. Si fallas, contestas todas las que queden y su autor sigue en secreto.</li><li>Mientras alguien contesta, los demás pueden mandarle una repregunta o darle a la seta. Si el 80 % cree que miente, estalla el polígrafo y contesta otra vez. Hay dos por ronda.</li></ol>`,"alta"),
 hoja(`<h3>Modo familia</h3><ol><li><b>¿Quién ha dicho eso?</b> Sale una pregunta, todos contestan con disfraz y se vota de quién es cada respuesta. Punto si aciertas y punto por cada persona a la que engañas.</li><li><b>Imita a…</b> De vez en cuando te toca contestar como si fueras otra persona. Si alguien pica, dos puntos.</li><li><b>El infiltrado.</b> A todos les sale la misma palabra menos al camaleón. Cada uno da una pista y se vota quién es.</li></ol><p>Quien no tenga móvil puede jugar en el de otra persona.</p>`,"alta"),
 hoja(`<h3>Tus secretos</h3><p>Todo va cifrado y no se guarda en ningún sitio. Las fotos y las preguntas se borran al cerrar la partida. Nadie puede mirar quién ha escrito qué, tampoco quien la crea.</p>`,"alta"),pie(tabla("Entendido","ve:"+(P?"sala":"inicio")))]},
sala(){if(echado)return["",cab("Te han echado del saloon",""),pie(tabla("Volver al principio","salir"))];
 if(!P)return["cover",`<div id="h-kb"></div>`,`<h2 class="ti">Empujando la puerta…</h2><p class="c">Si tarda, mira que el móvil que ha creado la partida esté encendido y con el juego abierto.</p>`];
 if(gente.length>1){const g=gente.find(g=>g.id===yo&&pend(g.id))||gente.find(g=>pend(g.id));if(g){const k=P.t+":"+(P.i??0)+":"+g.id;if(abierto!==k)return["cover",`<div id="h-kb"></div>`,`<h2 class="ti">Pásale el móvil a ${esc(g.n)}</h2><p class="c">Y los demás, sin mirar.</p>`,pie(tabla("Soy "+esc(g.n),`soy:${g.id}:${k}`))];yo=g.id}}
 if(adelanto&&!fam()&&["adivina","pillada","fallo","responde"].includes(P.f)&&!toca())return escribe(P.r+1);
 return F[P.f]()}};
const pend=id=>{const p=pj(id);return P.f==="ipista"?P.ord[P.i]===id:P.f==="iadiv"?P.re.id===id:["fpreg","fvota","iver","ivota"].includes(P.f)&&!p.ok&&p.on!==false};
const esperan=()=>{const l=P.pl.filter(p=>p.on&&!p.ok);return`<div class="esp"><h3>${l.length?"Falta gente por acabar":"Ya está todo el mundo"}</h3><div class="fila c">${l.map(p=>ficha(p.id)).join("")}</div></div>`};
const jefe=(t,a)=>host?txt(t,a):"";
const quien=()=>esc(P.pl[0]?.n);

/* Escribir: vale para la ronda que toca y para ir adelantando la siguiente */
function escribe(r){const l=trabajos(r);if(!l.length)return["",cab("Falta gente","")];const ade=r>P.r;
 if(S.r!==r){S.r=r;S.w=null}if(!S.w||!l.some(x=>x+""===S.w+""))S.w=l.find(x=>!borr(r,x)?.ok)||(ade?l[0]:null);
 const[he,de]=llevo(r),h=ade?`<button class="cinta" data-a="adel">${esc(pj(P.a).n)} sigue contestando. Volver a mirar</button>`:"";
 if(!S.w)return["",cab("Ronda "+P.r,""),hoja(`<h3>Todo escrito</h3><p>Ahora, cara de no haber roto un plato.</p>`,"alta"),esperan(),`<div class="fila">${l.map(x=>`<button class="ft" data-a="para:${x}">${cara(x[0])}<b>${N(x[0])}</b></button>`).join("")}</div><p class="c">Toca una cara si quieres cambiar su pregunta.</p>`,pie(jefe("Empezar sin esperar a nadie","sinesperar"))];
 const[b,k]=S.w,q=borr(r,S.w)||{},f=P.x.disf!==false;
 return["",h+cab("Ronda "+r,`${he} de ${de}`),`<div class="fila cab">${l.map(x=>`<button class="ft ch ${x+""===S.w+""?"si":""} ${borr(r,x)?.ok?"ok":""}" data-a="para:${x}" aria-label="Para ${N(x[0])}">${cara(x[0])}</button>`).join("")}</div>`,
 hoja(`<h3>Para ${N(b)}${P.x.np>1?`, la ${k+1}ª`:""}</h3><textarea id="preg" data-k="${r}:${b}:${k}" maxlength="140" rows="4" placeholder="Pregúntale lo que no te atreves a decirle a la cara" aria-label="Pregunta para ${N(b)}"></textarea><div class="cu" id="cuenta"></div>`,"escr"),
 f?`<h3>¿Con qué cara la firmas?</h3>`+eligeCara(["",...P.pl.filter(p=>p.id!==b).map(p=>p.id)],q.d||"","dis"):"",
 pie(tabla(he>=de-(q.ok?0:1)?"Lista":"Siguiente","apunta"),ade?"":`<p class="c">${f?"Si te pones la tuya, doble farol. Escribe como hablaría esa persona.":"Nadie sabrá que es tuya."}</p>`)]}

const pregunta1=(c="")=>{const q=P.ql[P.q];return hoja(`<div class="q ${largo(q.t)}">${esc(q.t)}</div>${firma(q.d)}`,"preg "+c)};
/* La pared: cada papel sale siempre con la misma forma, el mismo giro y la misma cosa clavándolo, en todos los móviles */
const PINES=8,dado=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822519);h=Math.imul(h^h>>>13,3266489917);return((h^=h>>>16)>>>0)/4294967296}};
const baraja=(n,d)=>{const l=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=d()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
function clavos(){const d=dado(P.a+P.r),a=baraja(PINES,d),b=baraja(5,d);return P.ql.map((_,i)=>({c:a[i%PINES],p:b[i%5],g:(d()*9-4.5).toFixed(1),x:(d()*1.4-.7).toFixed(2),y:(d()*1.6-.8).toFixed(2)}))}
const clavo=c=>`<i class="cl" style="--c:${c}"></i>`;
function pared(){const n=P.ql.length,k=clavos(),m=toca();if(S.pa!==P.a+P.r){S.pa=P.a+P.r;S.pt=Date.now()}const va=Date.now()-S.pt<2300+n*230;
 return`<div class="pared c${n<2?1:n<5?2:3} ${va?"va":""}">${P.ql.map((q,i)=>{const e=P.est[i],o=k[i],id=P.pi?.[i],t=m&&!e?"button":"div";
  return`<${t} class="hj e${e}" ${m&&!e?`data-a="abre:${i}" aria-label="Leer la pregunta ${i+1}"`:""} style="--p:${o.p};--g:${o.g}deg;--x:${o.x}rem;--y:${o.y}rem;--i:${i}"><span class="tx">${e===1?ficha(id,0):P.x.disf?ficha(q.d,0):""}<em>${esc(q.t)}</em></span>${e?`<u>${e===1?"Pillado":"Contestada"}</u>`:""}${clavo(o.c)}</${t}>`}).join("")}</div>`}
const clavada=()=>`<div class="cla">${clavo(clavos()[P.q].c)}${pregunta1()}</div>`;
const adel=()=>{const[a,b]=llevo(P.r+1);return txt(a>=b&&b?`Ya tienes escrita la ronda ${P.r+1}`:`Escribir ya la ronda ${P.r+1} (${a} de ${b})`,"adel")};
const F={
sala(){const b=[],n=vivos().length,f=fam();
 if(host){if(P.wifi&&!(ipV=APP.ip()))b.push(cab("Falta la wifi",""),hoja(`<p>Enciende la zona wifi de este móvil, o conéctalo a una wifi. El QR sale solo en cuanto la encuentre.</p>`,"alta"),tabla("Abrir los ajustes de wifi","ajuswifi"));
  else b.push(cab("Escanead esto",f?"Familia":"Amigos"),`<div class="qrs">${puertas("")}<div class="qr">${qr()}</div></div>`,P.wifi?`<p class="c">Primero, todos a la misma wifi que este móvil, o a su zona wifi. Si a alguien no le abre, que apague los datos.</p>`:txt("Mandar el enlace","comparte"))}
 else b.push(cab("Ya estás dentro",f?"Familia":"Amigos"),`<div class="qrs">${puertas("")}<div class="yo">${ficha(yo,1)}</div></div>`,`<p class="c">Empezáis cuando ${quien()} diga.</p>`);
 b.push(`<h3>${n} ${n===1?"persona":"personas"} en el saloon</h3><div class="gente">${P.pl.map(p=>`<span class="ft ${p.on?"":"off"}">${cara(p.id)}<b>${esc(p.n)}</b>${host&&p.id!==yo?`<button data-a="fuera:${p.id}" aria-label="Sacar a ${esc(p.n)}">×</button>`:""}</span>`).join("")}</div>`);
 if(f)b.push(`<div class="caj"><h3>En este móvil</h3><p>¿Alguien no tiene móvil? Que juegue en este.</p><form class="f" data-f="otra"><input type="text" id="otra" maxlength="14" autocomplete="off" placeholder="Su nombre" aria-label="Nombre de quien juega en este móvil"><button class="mini">Añadir</button></form>${gente.slice(1).map(g=>`<div class="lin2">${ficha(g.id,0)}<span>${esc(g.n)}</span><label class="mini">${mio(g.id).foto?"Cambiar la foto":"Ponerle cara"}<input type="file" accept="image/*" data-foto="${g.id}"></label></div>`).join("")}</div>`,
  `<div class="caj"><h3>Vuestras preguntas</h3><p>Escribe alguna para ¿Quién ha dicho eso? y saldrá mezclada con las demás.</p><form class="f" data-f="mias"><input type="text" id="mias" maxlength="140" autocomplete="off" placeholder="¿Qué harías si…?" aria-label="Escribe una pregunta"><button class="mini">Añadir</button></form>${P.nm?`<p>${P.nm===1?"Hay una escrita":`Hay ${P.nm} escritas`} entre todos.</p>`:""}</div>`);
 b.push(host?pie(...(f?[tabla("¿Quién ha dicho eso?","dicho",n<3?"disabled":""),tabla("El infiltrado","inf",n<3?"disabled":"")]:[tabla(n<3?`Faltan ${3-n} para empezar`.replace("Faltan 1","Falta 1"):"Empezar","empieza",n<3?"disabled":"")]),txt("Ajustes","ve:ajustes")):"");return["",...b]},
escribe:()=>escribe(P.r),
adivina(){const n=P.est.filter(x=>x===0).length,k=P.max-P.ac,q=P.ql[P.q],yo1=toca();
 if(!q)return["",cab(yo1?"Tu pared":`La pared de ${N(P.a)}`,n===1?"Queda 1":`Quedan ${n}`),pared(),
  `<p class="c">${yo1?P.ca?"Toca un papel y contéstalo.":`Toca un papel para leerlo.<br>Puedes acusar ${k===1?"una vez":`hasta ${k} veces`}, pero solo antes de contestar.`:`${N(P.a)} está eligiendo papel.`}</p>`,yo1?"":pie(adel(),jefe("No está, pasar al siguiente","salta"))];
 if(!yo1)return["",cab(`Le toca a ${N(P.a)}`,n===1?"Queda 1":`Quedan ${n}`),clavada(),`<p class="c">${P.ca?`${N(P.a)} la está leyendo.`:`${N(P.a)} está oliendo a ver quién ha sido.<br>Puede acusar ${k===1?"una vez":`hasta ${k} veces`}${P.ac?" más":""}.`}</p>`,pie(adel(),jefe("No está, pasar al siguiente","salta"))];
 return["",cab("Para ti",n===1?"Queda 1":`Quedan ${n}`),clavada(),
 P.ca?"":`<h3>¿Quién la ha escrito? <small>${k===1?"Un intento":`${k} intentos`}</small></h3>`+eligeCara(P.pl.filter(p=>p.id!==yo).map(p=>p.id),S.sos,"sos"),
 pie(S.sos&&!P.ca?tabla(`Acusar a ${N(S.sos)}`,"acusa"):"",tabla("Responder","canta"))]},
pillada(){const{id,d}=P.re,q=P.ql[P.q],mas=P.ac<P.max&&P.est.includes(0),qd=P.est.includes(0);
 return["",hoja(`<div class="sb">SE BUSCA</div><div class="mu"><canvas id="quema" data-d="${d}" data-b="${id}"></canvas></div><div class="nom">${d&&d!==id?`<s>${N(d)}</s> `:""}<span>${N(id)}</span></div><p class="q l">${esc(q.t)}</p><div class="sello">TE PILLÉ</div>`,"busca"),`<img class="pie" src="${ARTE.pie}" alt="">`,
 `<p class="c">${d===id?"Había firmado con su propia cara. Doble farol, y ni por esas.":`${N(P.a)} ha pillado a ${N(id)} y se libra de contestarla.`}</p>`,
 pie(...(toca()?[mas?tabla("Sigo adivinando","sigo"):"",tabla(qd?mas?"Me planto":"A contestar el resto":"He pillado todas","planto")]:[adel(),jefe("No está, pasar al siguiente","salta")]))]},
fallo(){const{id,cam}=P.re;return["cover",`<div id="h-risa"></div>`,`<h2 class="ti k">¡Ni de coña!</h2>`,`<p class="c">${cam?`${toca()?"Te has":`${N(P.a)} se ha`} comido el camuflaje.<br>Alguien se ha hecho pasar por ${N(id)}.`:`No ha sido ${N(id)}.`}<br>${toca()?"Ahora contestas todo lo que queda.":`Ahora ${N(P.a)} contesta todo lo que queda.`}</p>`,pie(toca()?tabla("A contestar","planto"):adel(),toca()?"":jefe("No está, pasar al siguiente","salta"))]},
responde(){const q=P.ql[P.q],A=hecho(),hechas=P.est.filter(x=>x===2).length,tot=P.est.filter(x=>x!==1).length,ho=P.rp?hoja(`<h3>Repregunta</h3><div class="q ${largo(P.rp)}">${esc(P.rp)}</div>`,"preg rep"):pregunta1(toca()?"":"corta");
 const dice=P.res?`<div class="caj dice"><h3>${toca()?"Has contestado":`${N(P.a)} contesta`}</h3><p>${esc(P.res)}</p></div>`:"";
 if(toca()&&P.x.escr&&!P.res)return["",cab("Por escrito",`${hechas+1} de ${tot}`),ho,P.otra?`<p class="c av">Contéstala otra vez, y ahora de verdad.</p>`:"",`<div class="caj"><textarea id="resp" maxlength="200" rows="3" placeholder="Tu respuesta" aria-label="Tu respuesta"></textarea></div>`,pie(tabla("Mandar","escrita"),P.x.beber?txt("Beber y pasar de esta","bebe"):"")];
 if(toca())return["",cab(P.x.escr?"Ya lo han leído":"En voz alta",`${hechas+1} de ${tot}`),ho,dice,P.otra&&!P.res?`<p class="c av">Contéstala otra vez, y ahora de verdad.</p>`:"",`<p class="c" id="te">${P.nrp?"Te espera una repregunta.":P.esc?"Alguien te está escribiendo una repregunta…":""}</p>`,pie(tabla(P.nrp&&!P.rp?"Ver la repregunta":hechas+1<tot?"Contestada, a por otra":"Ya están todas","sig"),P.x.beber?txt("Beber y pasar de esta","bebe"):"")];
 const rep=P.x.rep&&!P.rp;
 return["juicio",cab(`Contesta ${N(P.a)}`,`${hechas+1} de ${tot}`),ho,P.x.escr?dice||`<p class="c hue">${N(P.a)} está escribiendo la respuesta…</p>`:"",rep?A.rp?`<p class="c hue">Repregunta mandada. Saldrá una al azar.</p>`:`<form class="f hue" data-f="rep"><input type="text" id="rep" maxlength="140" autocomplete="off" placeholder="Algo más…" aria-label="Repregunta anónima"><button class="mini">Mandar</button></form>`:"",
 P.x.miente?`<div id="h-zona"></div>`:`<p class="c">Escucha bien.</p>`,`<div class="bajo">${P.x.miente?`<p class="c">${P.poli>=P.x.poli?"Ya no quedan polígrafos esta ronda.":A.mi?"Le has dado. Nadie sabe que has sido tú.":`Si lo pulsan ${P.fa} de ${P.no}, estalla.`}</p>`:""}${adel()}${jefe("No está, pasar al siguiente","salta")}</div>`]},
finronda(){return["cover",`<div id="h-kb"></div>`,`<h2 class="ti">Se acabó la ronda ${P.r}</h2><p class="c">¿Os quedan ganas?</p>`,pie(...(host?[tabla("Otra ronda","otraronda"),tabla("Cerrar el saloon","cierra"),txt("Ajustes","ve:ajustes")]:[`<p class="c">Lo decide ${quien()}.</p>`,adel()]))]},
fin(){if(P.can)return["cover",`<div id="h-kb"></div><div class="cerrado"><span>Cerrado</span></div>`,`<h2 class="ti">${host?"Cancelando la partida…":`${quien()} ha cancelado la partida`}</h2><p class="c">Las fotos y todo lo que habéis escrito se han borrado.</p>`,host?"":pie(tabla("Volver al principio","salir"))];
 const f=fam(),o=[...P.pl].sort((a,b)=>b.pts-a.pts),g=o.filter(p=>p.pts===o[0]?.pts&&p.pts);
 return["cover",`<div id="h-kb"></div>`,`<h2 class="ti">${f&&g.length?(g.length>1?"Empate entre ":"Gana ")+lista(g.map(p=>esc(p.n))):"El saloon ha cerrado"}</h2>`,f?puntos():"",`<p class="c">Las fotos y ${f?"las respuestas":"las preguntas"} se han borrado.${f?"":"<br>Lo que habéis contestado, ya es cosa vuestra."}</p>`,pie(host?tabla("Otra partida, misma gente","revancha"):`<p class="c">Si hay otra partida, sigues dentro.</p>`,txt("Salir","salir"))]},
/* familia */
fpreg(){const im=P.pv[yo]?.im,c=[cab(P.im?"Imita a…":"¿Quién ha dicho eso?",""),hoja(`<div class="q ${largo(P.fq)}">${esc(P.fq)}</div>`,"preg")];
 if(pj(yo).ok||hecho().r)return["",...c,esperan(),pie(jefe("Seguir sin esperar","sinesperar"))];
 return["",...c,im?`<div class="imita">${ficha(im,1,"tor")}<p>Contesta como si fueras <b>${N(im)}</b>. Por cada persona que pique, dos puntos.</p></div>`:"",
 `<div class="caj"><textarea id="resp" data-k="resp" maxlength="140" rows="3" placeholder="Tu respuesta" aria-label="Tu respuesta"></textarea></div>`,P.im?"":`<h3>¿Con qué cara la firmas?</h3>`+eligeCara(["",...P.pl.map(p=>p.id)],S.dis.f||"","disf"),pie(tabla("Mandar","responde"))]},
fvota(){const q=P.fl[P.i],A=hecho();return["",cab("¿De quién es?",`${P.i+1} de ${P.fl.length}`),`<p>${esc(P.fq)}</p>`,hoja(`<div class="q ${largo(q.t)}">${esc(q.t)}</div>${P.im?`<p>Aquí todos imitan a alguien.</p>`:firma(q.d)}`,"preg"),
 ...(pj(yo).ok||A.v?[esperan(),pie(jefe("Seguir sin esperar","sinesperar"))]:[eligeCara(P.pl.map(p=>p.id),S.sos,"sos"),`<p class="c">Si es tuya, vota a alguien y disimula. Tu voto no cuenta.</p>`,pie(S.sos?tabla(`Es de ${N(S.sos)}`,"vota"):"")])]},
fdest(){const{id,d,v,g,im}=P.re,b=Object.keys(v).filter(i=>v[i]===id),pi=Object.keys(v).filter(i=>v[i]!==id);
 return["",hoja(`<div class="mu"><canvas id="quema" data-d="${d}" data-b="${id}"></canvas></div><div class="nom">${d&&d!==id?`<s>${N(d)}</s> `:""}<span>${N(id)}</span></div><p class="q l">${esc(P.fl[P.i].t)}</p>`,"busca"),
 `<div class="caj lin">${im?`<p>${N(id)} estaba imitando a <b>${N(im)}</b>.</p>`:""}${b.length?`<p>${lista(b.map(N))} ${b.length>1?"lo han acertado":"lo ha acertado"}.</p>`:`<p>No lo ha acertado nadie.</p>`}${pi.length?`<p>${lista(pi.map(N))} ${pi.length>1?"han picado":"ha picado"}.</p>`:""}<div class="gan">${Object.keys(g).map((i,k)=>`<span style="--i:${k}">${ficha(i,1)}<em>+${g[i]}</em></span>`).join("")}</div></div>`,pie(host?tabla(P.i+1<P.fl.length?"Siguiente respuesta":"Ver los puntos","sigdicho"):`<p class="c">${quien()} pasa a la siguiente.</p>`)]},
fmarca(){return["",cab("Puntos",""),puntos(),pie(...(host?P.juego==="inf"?[tabla("Otra palabra","inf"),tabla("¿Quién ha dicho eso?","dicho"),txt("Terminar","cierra")]:[tabla("Otra pregunta","dicho"),tabla("El infiltrado","inf"),txt("Terminar","cierra")]:[`<p class="c">${quien()} elige lo siguiente.</p>`]))]},
iver(){const s=P.pv[yo];return["",cab("El infiltrado",""),`<p>Va de: <b>${esc(P.cat)}</b>. Todos tenéis la misma palabra menos el camaleón, que no sabe cuál es.</p>`,secreto(s),pj(yo).ok||hecho().visto?esperan():"",pie(pj(yo).ok||hecho().visto?"":tabla("Ya la he visto","visto"),jefe("Seguir sin esperar","sinesperar"))]},
ipista(){const id=P.ord[P.i];return["",cab("El infiltrado",P.x.vueltas>1?`Vuelta ${P.vu} de ${P.x.vueltas}`:""),`<p>Va de: <b>${esc(P.cat)}</b></p>`,`<div class="yo">${ficha(id,1)}</div><h2 class="ti">${id===yo?"Di una pista":`Habla ${N(id)}`}</h2><p class="c">Una sola palabra, en voz alta. Que se note que la sabes, pero sin regalársela al camaleón.</p>`,P.pv[yo]?secreto(P.pv[yo]):"",pie(id===yo?tabla("Ya la he dicho","dicho1"):jefe("Pasar al siguiente","sigpista"))]},
ivota(){const A=hecho();return["",cab("¿Quién es el camaleón?",""),`<p>Alguien no sabía la palabra. Va de: <b>${esc(P.cat)}</b>.</p>`,...(pj(yo).ok||A.v?[esperan(),pie(jefe("Seguir sin esperar","sinesperar"))]:[`<div class="gente g3">${P.pl.filter(p=>p.id!==yo).map(p=>`<button class="ft ${S.sos===p.id?"si":""}" data-a="sos:${p.id}" aria-pressed="${S.sos===p.id}">${cara(p.id)}<b>${esc(p.n)}</b></button>`).join("")}</div>`,pie(S.sos?tabla(`Es ${N(S.sos)}`,"vota"):"")])]},
iadiv(){const id=P.re.id;return["",cab("¡Te han pillado!".replace("Te",id===yo?"Te":"Lo"),""),`<div class="yo">${ficha(id,1)}</div>`,id===yo?`<p class="c">Te queda una bala: si aciertas la palabra, te llevas dos puntos.</p><div class="ops">${P.op.map(w=>`<button class="mini" data-a="adiv:${esc(w)}">${esc(w)}</button>`).join("")}</div>`:`<p class="c">${N(id)} era el camaleón. Tiene una oportunidad para acertar la palabra.</p>`,pie(id===yo?"":jefe("No está, seguir","noadiv"))]},
ires(){const{id,w,caz,ok,v,g}=P.re,l=Object.keys(v);return["",hoja(`<div class="sb">SE BUSCA</div><div class="mu"><canvas id="quema" data-d="" data-b="${id}"></canvas></div><div class="nom"><span>${N(id)}</span></div>${caz?`<div class="sello">TE PILLÉ</div>`:""}`,"busca"),
 `<div class="caj lin"><p>La palabra era <b>${esc(w)}</b>.</p><p>${caz?ok?`${N(id)} se ha salvado acertándola.`:`${N(id)} no la ha acertado.`:`${N(id)} se ha escapado delante de vuestras narices.`}</p><div class="gan">${Object.keys(g).map((i,k)=>`<span style="--i:${k}">${ficha(i,1)}<em>+${g[i]}</em></span>`).join("")||"<p>Nadie se lleva puntos.</p>"}</div></div>`,pie(host?tabla("Ver los puntos","marca"):`<p class="c">${quien()} pasa a los puntos.</p>`)]}};
const secreto=s=>s?`<button class="secr ${S.pal?"ve":""}" data-a="pal"><small>${S.pal?s.inf?"Eres":"Tu palabra es":"Que no te vea nadie"}</small><b>${S.pal?s.inf?"El camaleón":esc(s.w):"Toca para verla"}</b><small>${S.pal?s.inf?"No sabes la palabra. Disimula y cópiate de los demás.":"Toca otra vez para esconderla":""}</small></button>`:`<p class="c">Has entrado con la ronda empezada. En la siguiente juegas.</p>`;
const puntos=()=>{const o=[...P.pl].sort((a,b)=>(b.pts||0)-(a.pts||0)),m=Math.max(1,o[0]?.pts||0);return`<ul class="pts">${o.map((p,i)=>`<li data-p="${p.id}" class="${!i&&p.pts?"oro":""}" style="--i:${i}">${ficha(p.id,0)}<div><span>${esc(p.n)}</span><u style="width:${Math.round((p.pts||0)/m*100)}%"></u></div><b>${p.pts||0}</b></li>`).join("")}</ul>`};
