// Qué suena en cada momento, y que al cancelar no suene nada
import {ruleta,b,er,mk,tap} from './util.mjs';import assert from 'assert';
const s=p=>p.evaluate(()=>prueba.Mus.suena),H=await mk();await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await H.waitForTimeout(300);assert.equal(await s(H),'portada');await tap(H,'crea');await H.waitForSelector('.qr');await H.waitForTimeout(400);assert.equal(await s(H),'sala');
const ps=[];for(const n of['Bea','Ciro']){const x=await mk(H.url());await x.fill('#nombre',n);await tap(x,'entra');ps.push(x)}await H.waitForSelector('text=3 personas');await tap(H,'empieza');await H.waitForTimeout(400);assert.equal(await s(H),'escribe');
for(const p of[H,...ps])for(let k=0;k<2;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Qué?');await tap(p,'apunta')}
await H.waitForFunction(()=>prueba.P().f==='ruleta');await H.waitForTimeout(400);assert.equal(await s(H),'pared');await ruleta(H,[H,...ps]);await H.waitForFunction(()=>prueba.P().f==='adivina');await H.waitForTimeout(400);assert.equal(await s(H),'pared');assert.equal(await s(ps[0]),'');
await tap(H,'mudo');await H.waitForTimeout(300);assert.equal(await s(H),'');await tap(H,'mudo');await tap(H,'mudo');await H.waitForTimeout(300);assert.equal(await s(H),'pared');
await H.evaluate(()=>{window.L=[];const t=prueba.Son.toca;prueba.Son.toca=(n,...a)=>{L.push(n);t(n,...a)}});await ps[0].evaluate(()=>{window.L=[];const t=prueba.Son.toca;prueba.Son.toca=(n,...a)=>{L.push(n);t(n,...a)}});
await tap(H,'atras');await tap(H,'cancela');await H.waitForTimeout(600);assert.equal(await s(H),'');console.log('al cancelar suena:',await H.evaluate(()=>L));await ps[0].waitForSelector('text=ha cancelado');await ps[0].waitForTimeout(300);assert.equal(await s(ps[0]),'');console.log('en los demás:',await ps[0].evaluate(()=>L));
await H.waitForSelector('text=Modo familia');console.log('música bien',er);await b.close()
