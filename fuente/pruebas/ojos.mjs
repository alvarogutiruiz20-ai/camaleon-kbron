import {b,mk,anda} from './util.mjs';const p=await mk(undefined,390,780,{dpr:2});await p.evaluate(()=>document.querySelector('#h-kb').style.zoom=1);
const v=[[-.16,-.7,.2,-.05,0],[-.6,-.6,-.14,-.5,0],[.55,-.5,.36,.45,0],[0,0,.1,.1,0],[.5,.45,.36,-.5,0],[-.6,.45,-.14,.45,0],[.4,.1,.1,0,.4],[0,-.3,.1,0,.8],[0,0,0,0,1]];
for(const[i,g]of v.entries()){await p.evaluate(([g,i])=>{for(let k=0;k<30;k++){prueba.Kbron.ojos.splice(0,4,...g.slice(0,4));prueba.Kbron.par=g[4];prueba.fotograma(5000+i*3000+k*2)}prueba.Kbron.ojos.splice(0,4,...g.slice(0,4));prueba.fotograma(5000+i*3000+61)},[g,i]);await p.screenshot({path:`/tmp/kb/o${i}.jpg`,type:'jpeg',quality:92,clip:{x:130,y:90,width:200,height:180}})}
await b.close()
