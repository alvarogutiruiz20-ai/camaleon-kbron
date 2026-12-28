// Fotos de las animaciones a mitad de camino
import {b,er,mk,sh,tap,anda,D} from './util.mjs';
const p=await mk();const tira=async(p,n,ts)=>{let t=0;for(const x of ts){await p.waitForTimeout(Math.max(0,x-t));t=x;await p.screenshot({path:`${D}/${n}-${x}.jpg`,type:'jpeg',quality:75})}};
await anda(p,1);await p.reload();await p.evaluate(()=>{prueba.para()});for(let i=0;i<4;i++)await p.screenshot({path:`${D}/v-ini-${i}.jpg`,type:'jpeg',quality:75});
await p.waitForTimeout(1500);await anda(p,1);await p.evaluate(()=>prueba.Mosca.sale());for(let i=0;i<4;i++){await p.waitForTimeout(500);await anda(p,.1,20);await p.screenshot({path:`${D}/v-mos-${i}.jpg`,type:'jpeg',quality:75})}
await p.evaluate(()=>{let f=performance.now;const e=document.querySelector('.mosca');const r=e.getBoundingClientRect();document.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x,clientY:r.y,bubbles:true}));window.__t=1});
for(let i=0;i<3;i++)await p.screenshot({path:`${D}/v-len-${i}.jpg`,type:'jpeg',quality:75});
await p.evaluate(()=>prueba.rodadora());await p.waitForTimeout(1900);await p.screenshot({path:`${D}/v-mato.jpg`,type:'jpeg',quality:75});
await p.evaluate(()=>prueba.lluvia());await p.waitForTimeout(1700);await p.screenshot({path:`${D}/v-lluvia.jpg`,type:'jpeg',quality:75});
await p.evaluate(()=>prueba.ve('reglas'));await p.waitForTimeout(700);await sh(p,'v-reglas',0);await p.evaluate(()=>prueba.ve('ajustes'));await p.waitForTimeout(900);await p.evaluate(()=>scrollTo(0,9999));await sh(p,'v-ajustes',0);
await p.evaluate(()=>prueba.ve('inicio'));await tap(p,'nueva:amigos');await p.fill('#nombre','Álvaro');await sh(p,'v-crear',0);await tap(p,'crea');await p.waitForSelector('.qr');await p.waitForTimeout(2600);await sh(p,'v-sala',0);
await tap(p,'mudo');await p.waitForTimeout(500);await sh(p,'v-aviso',0);await tap(p,'atras');await p.waitForTimeout(1100);await sh(p,'v-menu',0);
await tap(p,'cancela');await p.waitForTimeout(500);await p.screenshot({path:`${D}/v-can-0.jpg`,type:'jpeg',quality:75});await p.waitForTimeout(700);await anda(p,.5);await p.screenshot({path:`${D}/v-can-1.jpg`,type:'jpeg',quality:75});
console.log(er);await b.close()
