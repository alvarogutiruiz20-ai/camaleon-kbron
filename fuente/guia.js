/* ══ Cómo se juega: láminas con ejemplos que se pasan tocando la pantalla ══
 Cada lámina: [dibujo de ejemplo, título, explicación]. Los dibujos usan las mismas piezas que el juego. */
const GN=["Lola","Paco","Curro","Reme","Nani"],gf=(i,c="",x="")=>`<span class="ft ${c}"><i class="cara" style="--h:${i*82}deg"></i>${nom(GN[i])}${x}</span>`;
const gq=(t,i,c="")=>hoja(`<div class="q ${largo(t)}">${t}</div>${i==null?"":`<div class="firma">${gf(i,"tor")}<p>Firma ${GN[i]}. <br><span>¿Te lo crees?</span></p></div>`}`,"preg corta "+c);
const gn=(i,g,c,x="")=>`<div class="hj ${x?"":"gcer"}" style="--p:${i};--g:${g}deg;--x:0rem;--y:0rem;--i:${i}"><span class="tx">${x?`<em>${x}</em>`:garabato(i)}</span>${clavo(c)}</div>`;
const gaj=l=>`<div class="caj gaj">${l.map(([a,b])=>`<p><b>${a}</b>${b}</p>`).join("")}</div>`;
const Q1="¿A quién le has mirado el móvil sin permiso?";
const GUIA={amigos:[
[()=>hoja(`<h3>Para Paco</h3><p class="gesc">${Q1}</p>`,"escr"),"Pregunta sin dar la cara","Cada ronda le escribes una pregunta a cada persona. Va anónima, y la firmas con la cara de quien quieras para despistar."],
[()=>`<div id="arma" class="gar_"><img src="${ARTE.revolver}" alt=""><img id="martillo" src="${ARTE.martillo}" alt=""><img id="gatillo" src="${ARTE.gatillo}" alt=""></div>`,"El revólver elige quién empieza","Va de móvil en móvil con una sola bala. Toca la pantalla para disparar: a quien le toque, responde."],
[()=>`<div class="pared c3">${gn(0,-3,0)}${gn(1,2.5,3,"¿Con quién te irías de viaje mañana mismo?")}${gn(3,-1.5,5)}</div>`,"Responde en voz alta","Tus preguntas salen clavadas en la pared. Toca una para leerla y contéstala."],
[()=>`${gq(Q1,2)}<div class="fila c">${gf(0,"si")}${gf(2)}${gf(3)}</div>`,"¿Quién la ha escrito?","Puedes acusar antes de contestar. Si aciertas, te libras de esa pregunta. Si fallas, contestas esa y las que queden."],
[()=>`<div id="h-zona"></div>`,"¿No te lo crees?<br>¡MIENTE!","Dale a la seta mientras otro contesta. Si le dais casi todos, tiene que decir la verdad y dar un detalle.",()=>{Maq.apaga(false);Maq.limpia();[700,1500,2300,3100].forEach((ms,i)=>tras(ms,()=>Maq.votos(i+1)));tras(4300,()=>Maq.estalla())}]],
familia:[
[()=>`${gq("¿Qué harías si te tocara la lotería?")}<div class="gres"><p>Comprarme un burro</p><p>No decírselo a nadie</p></div>`,"¿Quién ha dicho eso?","El primer juego. Sale una pregunta y cada uno escribe su respuesta, con la cara que quiera para despistar."],
[()=>`${gq("Comprarme un burro y llamarlo Paco",1)}<div class="fila c gan">${gf(0,"si","<em>+1</em>")}${gf(1)}${gf(3)}</div>`,"¿De quién es?","Las respuestas salen de una en una y se vota quién la ha escrito. Ganas puntos si aciertas y si engañas."],
[()=>`<div class="gsec"><div class="secr ve"><small>Tu palabra es</small><b>Croqueta</b></div><div class="secr ve"><small>Eres</small><b>El camaleón</b></div></div>`,"El infiltrado","El segundo juego. Todos tenéis la misma palabra menos el camaleón, que no sabe cuál es."],
[()=>`<div class="gpis">${[[0,"Bechamel"],[1,"Crujiente"],[2,"Eh… rica"]].map(([i,t])=>`<div>${gf(i)}<p>«${t}»</p></div>`).join("")}</div>`,"Una pista y a votar","Cada uno dice una palabra que pegue con la suya. Luego votáis quién es el camaleón."]]};
/* Lo demás, en desplegables al final: [título, explicación, dibujo si lo lleva] */
const MAS={amigos:[
["Entrar en la partida","Alguien la crea y los demás escanean el QR con su móvil. Entras con tu nombre y tu cara."],
["Firmar con otra cara","Escribe como hablaría esa persona, que ahí está la gracia. También vale tu propia cara, que es doble farol, o no firmar.",()=>`<div class="gdis">${gf(0,"gr")}<i>→</i>${gf(2,"gr tor")}</div>`],
["Acusar","Tienes tres intentos por ronda, dos si sois cuatro y uno si sois tres. Solo vale antes de contestar la primera nota. Si aciertas, se destapa quien la escribió y sigues o te plantas. Si fallas, no se dice quién ha sido."],
["El botón ¡MIENTE!","Estalla si lo pulsa el 80 % o más, y nadie sabe quién le ha dado. El detalle lo pide alguien en una repregunta anónima. Pasa dos veces por ronda como mucho."],
["El revólver","Tiene un hueco por persona. Si alguien tarda mucho, se dispara solo."],
["La ronda siguiente","Mientras uno contesta, los demás podéis ir escribiendo ya las preguntas de la próxima ronda."],
["Ajuste: beber para pasar","Viene apagado. Si lo activas, quien no quiera contestar bebe y se salta la pregunta."],
["Ajuste: contestar por escrito","Viene apagado. Se contesta en el móvil y lo leen todos, en vez de decirlo en voz alta."],
["Los demás ajustes","Puedes cambiar cuántas preguntas se hacen, los intentos para acusar y cuánta gente hace falta para el ¡MIENTE!. También puedes quitar los disfraces, el revólver o la seta."]],
familia:[
["Entrar en la partida","Alguien la crea y los demás escanean el QR. Quien no tenga móvil puede jugar en el de otra persona."],
["Puntos de ¿Quién ha dicho eso?","Un punto si aciertas de quién es, y otro por cada persona a la que engañas con la tuya."],
["Imita a…","Cada tres preguntas te toca contestar como si fueras otra persona. Por cada uno que pique, dos puntos. Se puede quitar en los ajustes.",()=>`<div class="imita">${gf(3,"tor")}<p>Contesta como si fueras <b>Reme</b>.</p></div>`],
["Puntos de El infiltrado","Un punto si votas bien. Si el camaleón se escapa, se lleva tres. Si lo pilláis, todavía puede ganar dos acertando la palabra."],
["Dar buenas pistas","Que se note que sabes la palabra, pero sin regalársela al camaleón. En los ajustes podéis dar dos o tres vueltas."],
["Poner vuestras preguntas","En la sala podéis escribir preguntas para ¿Quién ha dicho eso? y saldrán mezcladas con las demás."]]};
MAS.amigos.push(["Guardar los ajustes","Los cambia quien crea la partida, en la sala. Si pulsa «Guardar cambios», sus próximas partidas empiezan igual aunque cierre el juego."]);MAS.familia.push(MAS.amigos.at(-1));
let gT_=[];const tras=(ms,f)=>gT_.push(setTimeout(()=>{if(v==="reglas")f()},ms));
/* Al cambiar de lámina se para lo que estuviera haciendo la anterior */
function mueveGuia(){if(gT_.length){gT_.forEach(clearTimeout);gT_=[];Maq.limpia()}if(v==="reglas"&&S.rg?.[0])GUIA[S.rg[0]][S.rg[1]]?.[3]?.()}
function lamina(){const[m,i]=S.rg,l=GUIA[m];
 if(i>=l.length)return["",cab(m==="familia"?"Modo familia":"Modo amigos",""),`<h2 class="ti">Con eso ya podéis jugar</h2><p class="c">Aquí está lo demás, por si os hace falta.</p>`,
  `<div class="masg">${MAS[m].map(([t,x,d])=>`<details name="mas"><summary data-a="desp">${t}</summary><div>${d?d():""}<p>${x}</p></div></details>`).join("")}</div>`,pie(tabla(P?"Volver a la sala":"Entendido","finguia"))];
 const[d,t,x]=l[i];return["guia",cab(m==="familia"?"Modo familia":"Modo amigos",""),`<div class="lam">${d()}</div>`,hoja(`<h3>${t}</h3><p>${x}</p>`,"expl"),
 `<div class="gpie"><div class="tiros" role="img" aria-label="${i+1} de ${l.length}">${l.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div><button class="toca" data-a="pasa">Toca para seguir</button>${txt("Más reglas y ajustes","masguia")}</div>`]}
