// El detalle del ¡MIENTE! en persona: nadie escribe nada. node detalle.mjs [escr]
import {ruleta,b,mk,tap,foto,sh,er} from './util.mjs';import assert from 'assert';const escr=!!process.argv[2];
const H=await mk(undefined,360,640);await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await foto(H,0);await tap(H,'crea');const ps=[H];
for(let i=1;i<4;i++){const p=await mk(H.url(),360,640);await p.fill('#nombre','B'+i);await foto(p,i);await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=4 personas');await tap(H,'ve:ajustes');if(escr)await tap(H,'ex:escr');await tap(H,'op:det:voz');await H.locator('[data-a="op:det:voz"]').scrollIntoViewIfNeeded();await H.evaluate(()=>scrollBy(0,250));await sh(H,'v0',.4);
await tap(H,'guardaaj');assert.equal(await H.evaluate(()=>{for(const k in localStorage)if(String(localStorage[k]).includes('"det":"voz"'))return 1}),1);await tap(H,'empieza');
await Promise.all(ps.map(async p=>{for(let k=0;k<3;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Cuál es la mentira más gorda que has soltado? '+k);await tap(p,'apunta')}}));await ruleta(H,ps);
await H.waitForTimeout(2700);const a=await H.evaluate(()=>prueba.P().a);let A;for(const p of ps)if(await p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)===a)A=p;const o=ps.filter(p=>p!==A);await A.waitForSelector('.hj');await A.waitForTimeout(1500);await A.locator('.hj').first().click();
if(escr){await A.waitForSelector('#resp');await A.fill('#resp','Que tenía fiebre');await tap(A,'escrita')}
for(const p of o){await p.waitForSelector('#boton');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#boton').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})))}
await o[0].waitForSelector('text=Preguntadle un detalle');await sh(o[0],'v1',2.6);await sh(A,'v2',0);await o[0].waitForTimeout(5000);await sh(o[0],'v3',0);
for(const p of o)assert.equal(await p.locator('#rep').count(),0);if(escr){await A.fill('#resp','Vale, estaba en la feria');await tap(A,'escrita');await o[0].waitForSelector('text=Vale, estaba')}
await A.waitForSelector('[data-a=sig]');const t=await A.locator('body').innerText();assert(!/repregunta/i.test(t),t);await sh(A,'v4',0);await tap(A,'sig');await A.waitForSelector('text=Tu pared');assert.deepEqual(await H.evaluate(()=>[prueba.P().f,prueba.P().est.filter(x=>x===2).length,prueba.P().poli]),['adivina',1,1]);console.log('detalle bien',er);await b.close()
