import {b,mk,tap,foto,sh,er} from './util.mjs';
const H=await mk(undefined,360,640);await H.click('text=Cómo se juega');await sh(H,'r1',.5);await H.goto('http://127.0.0.1:9100/').catch(()=>{});
await tap(H,'nueva:amigos');await H.fill('#nombre','Álvaro');await foto(H,0);await tap(H,'crea');const ps=[H];
for(let i=1;i<3;i++){const p=await mk(H.url(),360,i==1?640:560);await p.fill('#nombre','Ana'+i);await foto(p,i);await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=3 personas');await H.click('text=Ajustes');await sh(H,'r2',.5);console.log('ajustes alto',await H.evaluate(()=>document.documentElement.scrollHeight));await H.evaluate(()=>scrollTo(0,9999));await sh(H,'r3',.3);
await tap(H,'ex:escr');await H.locator('#app button').last().click();await tap(H,'empieza');
await Promise.all(ps.map(async p=>{for(let k=0;k<2;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Pregunta '+k+'?');await tap(p,'apunta')}}));
await H.waitForTimeout(2700);const a=await H.evaluate(()=>prueba.P().a);let A;for(const p of ps)if(await p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)===a)A=p;
const o=ps.filter(p=>p!==A);await A.waitForTimeout(2600);await sh(A,'e0',0);await A.click('.hj');await tap(A,'canta');await A.waitForSelector('#resp');await o[0].waitForSelector('text=está escribiendo la respuesta');await A.fill('#resp','Pues fue en la feria, y no pienso decir con quién estaba porque está aquí sentado');await sh(A,'e1',0);await tap(A,'escrita');await o[0].waitForSelector('text=Pues fue en la feria');await sh(A,'e2',0);
await o[0].locator('#boton').click({force:true});await o[0].waitForTimeout(500);await sh(o[0],'p1',0);await o[1].locator('#boton').click({force:true});
await o[0].waitForTimeout(900);await sh(o[0],'p2',0);await sh(o[1],'p3',0);await o[0].waitForTimeout(1800);await sh(o[0],'p4',0);await sh(A,'p5',0);await A.waitForTimeout(6500);await A.waitForSelector('#resp');await A.fill('#resp','Vale, con él');await tap(A,'escrita');await o[1].waitForSelector('text=Vale, con él');await tap(A,'sig');await A.waitForSelector('text=Tu pared');await sh(A,'e3',0);console.log(await H.evaluate(()=>{const p=prueba.P();return[p.f,p.a,p.q,p.est,p.res]}));
const N=await mk(H.url(),360,330);await sh(N,'k1',.5);console.log('errores',er);await b.close()
