import {ruleta,b,mk,tap,er,D} from './util.mjs';
const H=await mk();await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await tap(H,'crea');const ps=[H];for(let i=1;i<3;i++){const p=await mk(H.url());await p.fill('#nombre','B'+i);await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=3 personas');await tap(H,'empieza');await Promise.all(ps.map(async p=>{for(let k=0;k<2;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿P'+k+'?');await tap(p,'apunta')}}));await ruleta(H,ps);
await H.waitForTimeout(2700);const a=await H.evaluate(()=>prueba.P().a);let A;for(const p of ps)if(await p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)===a)A=p;const o=ps.filter(p=>p!==A);await A.click('.hj');await tap(A,'canta');
for(const p of o){await p.waitForSelector('#boton');await p.evaluate(()=>document.querySelector('#boton').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})))}
await o[0].waitForSelector('#rep');for(let k=0;k<9;k++){await o[0].waitForTimeout(1000);console.log(k,await o[0].evaluate(()=>[document.querySelectorAll('#h-zona').length,prueba.P().otra,prueba.P().esc]));if(k===2)await o[0].fill('#rep','hola')}
await o[0].screenshot({path:D+'/o1.png'});console.log(er);await b.close()
