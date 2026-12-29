// Partida entera en modo amigos con 5 móviles
import {ruleta,b,er,mk,sh,tap,foto,anda,D} from './util.mjs';import assert from 'assert';
const NN=['Álvaro','Marta','Javi','Carmen','Dani'],H=await mk();await tap(H,'nueva:amigos');await H.fill('#nombre',NN[0]);await foto(H,0);await tap(H,'crea');await H.waitForSelector('.qr');
const ps=[H];for(const[i,n]of NN.slice(1).entries()){const p=await mk(H.url(),i%2?360:390,i%2?640:844);await p.fill('#nombre',n);if(i<3)await foto(p,i+1);await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=5 personas');await H.waitForFunction(()=>prueba.P().pl.filter(p=>p.h).length===4);await tap(H,'empieza');
const id=await Promise.all(ps.map(p=>p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)));const st=p=>p.evaluate(()=>{const{f,a,q,t,est,max,ac,poli,mi,fa,no,bum,rp,nrp,r}=prueba.P();return{f,a,q,t,est,max,ac,poli,mi,fa,no,bum,rp,nrp,r}});
const escribe=async(p,yo,r,pre)=>{for(let k=0;k<4;k++){await p.waitForSelector('#preg');const para=await p.locator('.escr h3').innerText();await p.fill('#preg',`${pre} ${para} de ${NN[yo]}: ¿a quién le has cotilleado el móvil?`.slice(0,140));const d=p.locator('[data-a^="dis:"]');await d.nth((yo+k)%await d.count()).click();await tap(p,'apunta')}};
await Promise.all(ps.slice(0,4).map((p,i)=>escribe(p,i,1,'R1')));await H.waitForSelector('text=Todo escrito');await sh(H,'10',0);await escribe(ps[4],4,1,'R1');await ruleta(H,ps);
await H.waitForFunction(()=>prueba.P().f==='adivina');console.log('empieza turno');
let shots=new Set;const una=async(p,n,s)=>{if(!shots.has(n)){shots.add(n);await sh(p,n,s??.5)}};
const autor=()=>H.evaluate(()=>{const P=prueba.P();return prueba.H().l.map(x=>x.au)});
const fuga=async()=>{for(const p of ps.slice(1)){const s=await p.evaluate(()=>JSON.stringify(prueba.P()));assert(!/"au"/.test(s))}};
let turnos=0,ant='';for(let z=0;z<200;z++){let s=await st(H);if(s.f==='finronda')break;const ai=id.indexOf(s.a),A=ps[ai],O=ps.filter(p=>p!==A);await A.waitForFunction(t=>prueba.P().t>=t,s.t);
 if(s.f==='adivina'){if(s.a!==ant){ant=s.a;turnos++;await A.waitForTimeout(1500);assert.equal(s.q,-1);assert.equal(await A.locator('.hj').count(),4);assert.equal(await O[0].locator('button.hj').count(),0);await A.waitForTimeout(700);await una(A,'11a',0);await A.waitForTimeout(1500)}
  await una(A,'11',.2);if(s.est.includes(2))await una(A,'11b',.2);if(s.est.includes(1)){await una(A,'11c',.2);await una(O[1],'11d',.2)}await una(O[0],'12',.2);await fuga();const libres=s.est.map((x,i)=>i).filter(i=>s.est[i]===0),i=libres[z%libres.length];
  for(const p of[A,O[0]]){await p.waitForSelector('.pared');const v=await p.evaluate(()=>[prueba.P().ql.map(q=>q.t),document.querySelector('.pared').innerText]);s.est.forEach((e,k)=>assert.equal(!!v[0][k],e!==0,'nota tapada'));if(s.est.every(e=>!e))assert(!/R1/.test(v[1]))}
  await A.click(`[data-a="abre:${i}"]`);await H.waitForFunction(t=>prueba.P().t>t,s.t);assert.equal((await st(H)).f,'responde');await A.waitForSelector('[data-a=sig]');await O[0].waitForSelector('#h-zona #boton');assert.equal(await O[0].locator('[data-a^="sos:"]').count(),0)}
 else if(s.f==='pillada'){await A.waitForTimeout(1700);await una(A,'14a',.2);await A.waitForTimeout(2500);await una(A,'14');await una(O[0],'15');if(await A.locator('[data-a=sigo]').count()&&turnos===1)await tap(A,'sigo');else await tap(A,'planto');await H.waitForFunction(t=>prueba.P().t>t,s.t)}
 else if(s.f==='fallo'){const q0=s.q;await una(A,'16',1);await una(O[0],'17',1);await tap(A,'planto');await H.waitForFunction(t=>prueba.P().t>t,s.t);const y=await st(H);assert.equal(y.f+y.q,'responde'+q0);assert.equal(y.est[q0],0)}
 else if(s.f==='responde'){const ca=await H.evaluate(()=>prueba.P().ca),i=s.q;await una(A,ca?'18':'12a');await una(O[0],'19',1);
  if(ca)assert.equal(await A.locator('[data-a^="sos:"]').count(),0);
  else if(turnos!==2){const au=await autor(),bien=turnos===1||turnos===4;let x=au[i];if(!bien){const d=await A.evaluate(()=>prueba.P().ql[prueba.P().q].d);x=d&&d!==au[i]?d:id.find(k=>k!==au[i]&&k!==s.a)}
   await A.click(`[data-a="sos:${x}"]`);await una(A,'13');await tap(A,'acusa');await H.waitForFunction(t=>prueba.P().t>t,s.t);continue}
  assert.equal(await O[0].locator('#rep').count(),0);
  if(s.poli<2&&turnos>=2&&!s.rp){for(const[k,p]of O.entries()){await p.waitForSelector('#h-zona #boton');await p.evaluate(()=>document.querySelector('#boton').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})));await p.waitForTimeout(150);if(k===2){assert.equal(await O[0].locator('#rep').count(),0);await sh(O[3],'23-'+s.poli,2);await una(O[0],'24',1)}}
   await H.waitForFunction(x=>prueba.P().poli>x,s.poli);await A.waitForTimeout(300);await anda(A,1.6);await A.screenshot({path:D+'/25.jpg',type:'jpeg'});await anda(O[0],1.7);await O[0].screenshot({path:D+'/26.jpg',type:'jpeg'});console.log('revienta',(await st(H)).poli);
   await O[0].waitForSelector('#rep');if(s.poli===0){await O[0].fill('#rep','¿Y con quién más?');await A.waitForSelector('text=te está escribiendo')}
   await Promise.all(ps.map(async p=>{const t=Date.now();while(Date.now()-t<6900){await anda(p,.5,20);await p.waitForTimeout(400)}}));await O[0].waitForFunction(()=>!document.querySelector('#h-zona'));await una(A,'27',0);
   if(s.poli===0){assert.equal(await O[0].inputValue('#rep'),'¿Y con quién más?');await una(O[0],'20',0);await O[0].press('#rep','Enter');await A.waitForSelector('text=Te espera una repregunta');await una(A,'21');await una(O[0],'22');const t=(await st(H)).t;await tap(A,'sig');await H.waitForFunction(t=>prueba.P().t>t,t);await O[1].waitForSelector('text=¿Y con quién más?');await una(O[1],'28',0);await una(A,'28a',0);assert.equal(await O[1].locator('#h-zona,#rep').count(),0);assert(!(await A.evaluate(()=>JSON.stringify(prueba.P()))).includes('"rps"'))}
   else assert(await A.locator('text=Seguir sin repregunta').count())}
  else if(s.poli===2&&!s.rp)await una(O[0],'28b',.5);
  if(turnos===3&&!shots.has('ade')){shots.add('ade');await tap(O[0],'adel');await una(O[0],'29',0);await escribe(O[0],ps.indexOf(O[0]),2,'R2');await una(O[0],'30',0)}
  if(turnos===4&&!shots.has('rl')){shots.add('rl');await H.reload();await H.waitForTimeout(900);await H.waitForFunction(()=>prueba.P());await H.evaluate(()=>prueba.para());await ps[1].reload();await ps[1].waitForFunction(()=>prueba.P());await ps[1].evaluate(()=>prueba.para());console.log('recarga',(await st(H)).f,(await st(ps[1])).f);await H.waitForFunction(()=>prueba.P().pl.filter(p=>p.h).length===4);continue}
  const s3=await st(H);await A.waitForSelector('[data-a=sig]');await A.waitForTimeout(650);await tap(A,'sig');await H.waitForFunction(t=>prueba.P().t>t,s3.t)}}
console.log('turnos',turnos,await st(H));assert.equal(turnos,5);await sh(H,'31',1);await tap(H,'otraronda');await H.waitForSelector('text=Ronda 2');await H.waitForTimeout(500);console.log('listos ronda 2',await H.evaluate(()=>prueba.P().pl.filter(p=>p.ok).length));
console.log('ancho',await Promise.all(ps.map(p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth))));
await H.evaluate(()=>{const x=document.createElement('button');x.dataset.a='cierra';document.body.append(x);x.click()});await ps[1].waitForSelector('text=El saloon ha cerrado');await sh(ps[1],'32',1);console.log('queda guardado',await H.evaluate(()=>[localStorage.kb_mesa?.length,JSON.stringify(prueba.H().q)]),await ps[1].evaluate(()=>sessionStorage['kb_mio_'+JSON.parse(localStorage.kb_gente)[0].id].slice(0,30)));
console.log('errores',er);await b.close()
