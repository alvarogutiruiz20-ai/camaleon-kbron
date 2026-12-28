// La ruleta: cada uno dispara en su móvil. node ruleta.mjs 5 [solo]   («solo»: nadie dispara y uno se va)
import {b,er,mk,tap,foto,D,revisa} from './util.mjs';import assert from 'assert';
const n=+process.argv[2]||4,solo=process.argv[3],NN=['Álvaro','Marta','Javi','Carmen','Dani','Lucía'],H=await mk(undefined,390,780,{dpr:2});await tap(H,'nueva:amigos');await H.fill('#nombre',NN[0]);await foto(H,0);await tap(H,'crea');await H.waitForSelector('.qr');
const ps=[H];for(let i=1;i<n;i++){const p=await mk(H.url(),i%2?360:390,i%2?640:844,{dpr:2});await p.fill('#nombre',NN[i]);await foto(p,i);await tap(p,'entra');ps.push(p)}await H.waitForSelector(`text=${n} personas`);await tap(H,'empieza');
await Promise.all(ps.map(async p=>{for(let k=0;k<n-1;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Pregunta '+k+'?');await tap(p,'apunta')}}));await H.waitForFunction(()=>prueba.P().f==='ruleta');
const ids=await Promise.all(ps.map(p=>p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id))),R=()=>H.evaluate(()=>({...prueba.P().ru,t:prueba.P().t,f:prueba.P().f,b:prueba.H().bala}));
const vive=(p,ms)=>p.evaluate(async ms=>{const t=performance.now();while(performance.now()-t<ms){prueba.fotograma(performance.now());await new Promise(r=>setTimeout(r,16))}},ms);
for(const p of ps)assert(!(await p.evaluate(()=>JSON.stringify(prueba.P()))).includes('bala'));let v=0,fue=false;
for(;;){const r=await R();if(r.f!=='ruleta')break;const A=ps[ids.indexOf(r.l[r.i])],O=ps.find(p=>p!==A);await A.waitForSelector('#arma');assert.equal(await O.locator('#arma').count(),0);await O.waitForSelector('text=Eligiendo turno');
 if(!v){await vive(A,700);await A.screenshot({path:D+'/r-0.jpg',type:'jpeg'});await vive(A,900);await A.screenshot({path:D+'/r-1.jpg',type:'jpeg'})}await vive(A,v?700:2100);if(v<2){await A.screenshot({path:`${D}/r-2${v}.jpg`,type:'jpeg'});await revisa(A,'r2');await vive(O,300);await O.screenshot({path:`${D}/r-3${v}.jpg`,type:'jpeg'})}
 if(solo&&!fue&&A!==H){fue=true;await tap(A,'atras');await tap(A,'mevoy');await H.waitForFunction(t=>prueba.P().t>t,r.t);console.log('se va con el revólver: pasa al siguiente');v++;continue}
 if(solo&&v===(fue?1:0)){console.log('nadie dispara');}else{await tap(A,'tiro');await vive(A,450);if(!v)await A.screenshot({path:D+'/r-4.jpg',type:'jpeg'})}
 await H.waitForFunction(t=>prueba.P().ru.e||prueba.P().t>t,r.t,{timeout:29000});const e=(await R()).e;assert.equal(e,r.b===r.i?'bala':'clic');await A.waitForFunction(()=>prueba.P().ru.e);
 if(e==='bala'){await vive(A,340);await A.screenshot({path:D+'/r-5.jpg',type:'jpeg'});await vive(A,500);await A.screenshot({path:D+'/r-6.jpg',type:'jpeg'});await vive(O,200);await O.screenshot({path:D+'/r-7.jpg',type:'jpeg'});await H.waitForFunction(()=>prueba.P().f==='adivina');assert.equal(await H.evaluate(()=>prueba.P().a),r.l[r.i]);break}
 v++;await H.waitForFunction(t=>prueba.P().t>t,r.t)}
console.log(n,'ruleta bien, vacíos:',v,er);await b.close()
