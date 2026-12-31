// Pasa las láminas de «Cómo se juega» y abre los desplegables en un tamaño. node guia.mjs 360 640
import {b,er,tap,U,D,revisa} from './util.mjs';import assert from 'assert';const w=+process.argv[2]||360,h=+process.argv[3]||640,c=await b.newContext({viewport:{width:w,height:h},hasTouch:true,deviceScaleFactor:1}),p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&!/GL/.test(m.text())&&er.push(m.text()));await p.goto(U);
const alto=async n=>{const x=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);if(x>1)console.log('no cabe',n,x)},foto=(n,f)=>p.screenshot({path:`${D}/g${w}-${n}.jpg`,type:'jpeg',fullPage:!!f});
for(const[m,q,z]of[['amigos',5,10],['familia',4,6]]){await tap(p,'ve:reglas');await p.waitForSelector(`[data-a="guia:${m}"]`);await p.waitForTimeout(500);await tap(p,'guia:'+m);
 for(let i=1;i<=q;i++){await p.waitForTimeout(m==='amigos'&&i===5?6200:750);await foto(m[0]+i);await revisa(p,m[0]+i);await alto(m[0]+i);if(i===3){await tap(p,'atras');await p.waitForTimeout(150);await p.mouse.click(w/2,h*.4);await p.waitForTimeout(150)}await p.mouse.click(w/2,h*.4)}
 await p.waitForSelector('.masg');await p.waitForTimeout(600);await foto(m[0]+'m');await revisa(p,m[0]+'m');assert.equal(await p.locator('.masg details').count(),z);
 for(let i=0;i<z;i++){await p.locator('.masg summary').nth(i).click();await p.waitForTimeout(60);assert.equal(await p.locator('.masg details[open]').count(),1)}
 await p.locator('.masg summary').nth(m==='amigos'?1:2).click();await p.waitForTimeout(400);await p.evaluate(()=>scrollTo(0,0));await foto(m[0]+'d');await revisa(p,m[0]+'d');
 await tap(p,'atras');await p.waitForSelector('.toca');await tap(p,'masguia');await tap(p,'finguia');await p.waitForSelector('[data-a="ve:reglas"]')}
console.log(w,'guía bien',er);await b.close()
