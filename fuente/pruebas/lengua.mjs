import {b,er,mk,anda,D} from './util.mjs';
const p=await mk();await anda(p,1);await p.waitForTimeout(1500);
await p.evaluate(()=>{const q=requestAnimationFrame.bind(window);window.PASO=performance.now();performance.now=()=>PASO;window.requestAnimationFrame=f=>q(()=>f(PASO));prueba.Mosca.sale()});
for(let i=0;i<14;i++){await p.evaluate(()=>{PASO+=100});await p.waitForTimeout(40)}
await anda(p,.3);await p.screenshot({path:`${D}/l-0.jpg`,type:'jpeg'});
await p.evaluate(()=>{const r=document.querySelector('.mosca').getBoundingClientRect();document.dispatchEvent(new PointerEvent('pointerdown',{clientX:r.x,clientY:r.y,bubbles:true}))});
for(let i=1;i<5;i++){await p.evaluate(i=>{PASO+=[0,55,60,80,80][i]},i);await p.waitForTimeout(150);await p.screenshot({path:`${D}/l-${i}.jpg`,type:'jpeg'})}
console.log(er);await b.close()
