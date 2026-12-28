import {b,mk,tap,foto,sh,er} from './util.mjs';
const H=await mk(undefined,320,568);await tap(H,'nueva:amigos');await H.fill('#nombre','Alejandro José');await foto(H,0);await tap(H,'crea');const ps=[H];
for(let i=1;i<3;i++){const p=await mk(H.url(),320,568);await p.fill('#nombre','Ana'+i);await foto(p,i);await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=3 personas');await tap(H,'empieza');
await Promise.all(ps.map(async p=>{for(let k=0;k<2;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Cuál ha sido la vez que más vergüenza has pasado en tu vida por culpa de alguien de los que estamos aquí sentados esta noche, cabrón?');await tap(p,'apunta')}}));
await H.waitForTimeout(3500);const a=await H.evaluate(()=>prueba.P().a);let A;for(const p of ps)if(await p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)===a)A=p;
await A.click('.hj');await A.waitForTimeout(1200);await sh(A,'s1',0);console.log(await A.evaluate(()=>{const t=document.querySelector('#app>.t:last-child');const c=getComputedStyle(t);return[c.position,c.bottom,t.outerHTML.slice(0,200),t.getBoundingClientRect().toJSON(),scrollY,innerHeight,document.documentElement.scrollHeight]}));await b.close()
