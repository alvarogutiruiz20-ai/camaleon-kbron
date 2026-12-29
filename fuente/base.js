/* ══ Utilidades y conexión ══ */
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,"0")).join(""),azar=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const caja=s=>({lee(k,d){try{return JSON.parse(s().getItem("kb_"+k))??d}catch{return d}},pon(k,v){try{v==null?s().removeItem("kb_"+k):s().setItem("kb_"+k,JSON.stringify(v))}catch{}}}),disco=caja(()=>localStorage),rato=caja(()=>sessionStorage);
const mezcla=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a},uno=a=>a[Math.random()*a.length|0];
const lista=l=>l.length<2?l.join(""):l.slice(0,-1).join(", ")+" y "+l.at(-1);
/* Mensajes cifrados por dos servidores públicos a la vez. La clave va en el enlace, detrás de la almohadilla, y no sale de los móviles.
   En la app de Android, el móvil que crea la partida puede hacer de servidor por wifi, sin internet: los demás abren la página que sirve, en /w. */
const APP=window.KbronApp,LOCAL=!APP&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const SERV=LOCAL?["ws://127.0.0.1:9101","ws://127.0.0.1:9102"]:["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"];
const WEB="https://alvarogutiruiz20-ai.github.io/camaleon-kbron/",porWifi=()=>APP?!!P?.wifi:location.pathname==="/w";
/* Sin internet: en el modo wifi eso da igual */
const sinRed=()=>!!net&&(!net.on()||!porWifi()&&navigator.onLine===false);
function redWifi(sec,host,llega,listo){let w,vivo=true,t=0;
 const abre=()=>{w=new WebSocket(`ws://${location.host}/ws/${sec}/${host?"h":"c"}`);w.onopen=listo;w.onmessage=e=>{try{llega(JSON.parse(e.data))}catch(x){console.error(x)}};w.onclose=()=>{if(vivo)t=setTimeout(abre,1200)}};abre();
 return{on:()=>w.readyState===1,otra(){},fin(){vivo=false;clearTimeout(t);w.close();APP?.wifi(false)},di(o){if(w.readyState===1)w.send(JSON.stringify(o))}}}
async function red(sec,host,llega,listo){
 if(APP)APP.wifi(porWifi());
 if(porWifi())return redWifi(sec,host,llega,listo);
 /* En la web, la pieza de los mensajes llega aparte. Si se atasca, se vuelve a pedir */
 for(let i=1;!window.mqtt;i++){await new Promise(r=>setTimeout(r,50));if(i%160===0){const s=document.createElement("script");s.src=document.querySelector("script[async]").src+"?"+i;document.head.append(s)}}
 const te=new TextEncoder,h=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",te.encode(s+sec)));
 const sala="kbron/"+hex(await h("sala:")).slice(0,32),key=await crypto.subtle.importKey("raw",await h("clave:"),"AES-GCM",false,["encrypt","decrypt"]),oye=sala+(host?"/c":"/h"),dice=sala+(host?"/h":"/c");
 const cs=SERV.map(u=>{const c=mqtt.connect(u,{clientId:"kb"+azar(9),reconnectPeriod:2500,connectTimeout:9000,keepalive:30,clean:true,queueQoSZero:false});
  c.on("connect",()=>{c.subscribe(oye,{qos:0});setTimeout(listo,150)});c.on("error",()=>{});
  c.on("message",async(_,d)=>{let o;try{d=new Uint8Array(d);o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:d.slice(0,12)},key,d.slice(12))))}catch{return}llega(o)});return c});
 return{on:()=>cs.some(c=>c.connected),otra(){cs.forEach(c=>c.reconnect())},fin(){cs.forEach(c=>c.end(true))},
  async di(o){const iv=crypto.getRandomValues(new Uint8Array(12)),e=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,te.encode(JSON.stringify(o)))),m=new Uint8Array(12+e.length);m.set(iv);m.set(e,12);for(const c of cs)if(c.connected)c.publish(dice,m,{qos:0})}}}
