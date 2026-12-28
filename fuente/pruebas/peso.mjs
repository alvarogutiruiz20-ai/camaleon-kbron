import {b,er,mk} from './util.mjs';
const p=await mk();const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:4});
console.log(await p.evaluate(async()=>{prueba.Son.abre();await new Promise(r=>setTimeout(r,300));const o={};for(const n of Object.keys(prueba.Mus.PZ)){let mx=0,su=0;for(let i=0;i<60;i++){const t=performance.now();prueba.Mus.pon(n);const d=performance.now()-t;mx=Math.max(mx,d);su+=d;await new Promise(r=>setTimeout(r,90))}o[n]='tirón máximo '+mx.toFixed(0)+' ms, media '+(su/60).toFixed(1)}return o}),er);await b.close()
