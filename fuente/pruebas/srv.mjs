import {Aedes} from 'aedes';import {WebSocketServer,createWebSocketStream} from 'ws';import http from 'http';import fs from 'fs';import zlib from 'zlib';
for(const p of [9101,9102]){const a=await Aedes.createBroker();const s=new WebSocketServer({port:p,handleProtocols:x=>[...x][0]});s.on('connection',w=>{const t=createWebSocketStream(w);t.on('error',()=>{});a.handle(t)})}
// 9100: la versión web, con las imágenes aparte. 9103: la de un solo archivo, como en la app
const D=process.env.JUEGO||'../..',T={png:'image/png',webp:'image/webp',woff2:'font/woff2',html:'text/html; charset=utf-8',json:'application/json',js:'text/javascript'};
const sirve=(raiz,puerto)=>http.createServer((q,r)=>{let f=q.url.split(/[?#]/)[0];if(!/^\/(arte\/[\w.-]+|icono\.png|manifest\.json)$/.test(f))f='/index.html';try{const b=fs.readFileSync((/icono|manifest/.test(f)?D:raiz)+f);r.setHeader('content-type',T[f.split('.').pop()]);if(f==='/index.html'){r.setHeader('content-encoding','gzip');r.end(zlib.gzipSync(b))}else{r.setHeader('cache-control','max-age=600');r.end(b)}}catch{r.statusCode=404;r.end()}}).listen(puerto);
sirve(D+'/web',9100);sirve(D,9103);
