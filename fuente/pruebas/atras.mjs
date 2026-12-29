// Volver atrás, salirse y cancelar, en los dos modos
import {ruleta,b,er,mk,sh,tap,U} from './util.mjs';import assert from 'assert';
const at=p=>p.goBack({waitUntil:'commit',timeout:1500}).catch(()=>{}),f=p=>p.evaluate(()=>prueba.P()?.f),ver=(p,t)=>p.waitForSelector('text='+t),oculto=p=>p.evaluate(()=>document.querySelector('#menu').hidden);
const entra=async(H,n)=>{const p=await mk(H.url(),360,640);await p.fill('#nombre',n);await tap(p,'entra');await ver(p,'Ya estás dentro');return p};
const parte=process.argv[2];
if(parte==='1'){ // pantallas sueltas, sala, cancelar y salirse
 let H=await mk(undefined,360,640);assert(await H.locator('#atras').isHidden());
 await tap(H,'ve:reglas');await at(H);await ver(H,'Modo familia');await tap(H,'nueva:familia');await ver(H,'¿Quién entra?');await sh(H,'z0',0);await at(H);await ver(H,'Modo amigos');
 await tap(H,'nueva:amigos');await tap(H,'atras');await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await tap(H,'crea');await H.waitForSelector('.qr');const url=H.url();
 await tap(H,'ve:ajustes');await at(H);await H.waitForSelector('.qr');assert.equal(H.url(),url);
 const X=await mk(url,360,640);await ver(X,'¿Quién entra?');await tap(X,'atras');await ver(X,'Modo amigos');
 const B=await entra(H,'Luis'),C=await entra(H,'Eva');await ver(H,'3 personas');
 await at(H);await ver(H,'¿Cancelar la partida?');await sh(H,'z1',0);await at(H);assert(await oculto(H));await at(H);await ver(H,'¿Cancelar la partida?');await tap(H,'cierramenu');
 await at(B);await ver(B,'¿Te vas del saloon?');await sh(B,'z2',0);const av=ver(C,'Luis se ha ido');await tap(B,'mevoy');await ver(H,'2 personas');await ver(B,'Modo amigos');await av;await C.waitForTimeout(3500);assert.equal(await H.evaluate(()=>prueba.P().pl.length),2);
 await B.goto('about:blank');await B.goto(url);await B.fill('#nombre','Luis');await tap(B,'entra');await ver(H,'3 personas');
 await tap(H,'atras');await tap(H,'cancela');await ver(B,'Ana ha cancelado la partida');await ver(C,'Ana ha cancelado la partida');await sh(C,'z3',.3);await ver(H,'Modo amigos');
 assert.equal(await H.evaluate(()=>localStorage.kb_mesa),undefined);assert(!H.url().includes('#'));await H.waitForTimeout(1200);assert.equal(await C.locator('#net').innerText(),'');
 await at(C);await ver(C,'Modo amigos');console.log('sala bien')}
if(parte==='2'){ // a mitad de partida
 const H=await mk(undefined,360,640);await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await tap(H,'crea');await H.waitForSelector('.qr');const ps=[H];for(const n of['Luis','Eva','Paco'])ps.push(await entra(H,n));await ver(H,'4 personas');await tap(H,'empieza');
 const escribe=()=>Promise.all(ps.map(async p=>{for(let k=0;k<3;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Pregunta '+k+'?');await tap(p,'apunta')}}));
 await escribe();await ruleta(H,ps);await H.waitForFunction(()=>prueba.P().f==='adivina');await H.waitForTimeout(3600);
 const ids=await Promise.all(ps.map(p=>p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)));let a=await H.evaluate(()=>prueba.P().a);
 let A=ps[ids.indexOf(a)];await A.click('button.hj');await A.waitForSelector('[data-a=sig]');await sh(A,'z4',.2);await at(A);await A.waitForSelector('#menu:not([hidden])');await tap(A,'cierramenu');await A.waitForTimeout(700);await tap(A,'sig');await ver(A,'Tu pared');
 const O=ps.find(p=>p!==A&&p!==H);await tap(O,'adel');await O.waitForSelector('#preg');await at(O);await O.waitForSelector('.pared');
 if(A===H){await H.evaluate(()=>{const x=document.createElement('button');x.dataset.a='salta';document.body.append(x);x.click();x.remove()});await H.waitForFunction(x=>prueba.P().a!==x,a);a=await H.evaluate(()=>prueba.P().a);A=ps[ids.indexOf(a)];await A.waitForTimeout(2600)}
 await tap(A,'atras');await tap(A,'mevoy');await H.waitForFunction(x=>prueba.P().a!==x,a);assert(['adivina','finronda'].includes(await f(H)));console.log('se va quien contesta: pasa al siguiente');
 await H.waitForTimeout(2600);await tap(H,'atras');if(await oculto(H))await tap(H,'atras');await ver(H,'¿Paramos la partida?');await sh(H,'z5',0);await tap(H,'parar');await ver(H,'3 personas');const q=ps.filter(p=>p!==A);await Promise.all(q.map(p=>p.waitForFunction(()=>prueba.P().f==='sala')));
 for(const p of q)assert(!/Pregunta/.test(await p.evaluate(()=>JSON.stringify(sessionStorage))));
 await tap(H,'empieza');for(const p of q)await p.waitForFunction(()=>document.querySelector('#preg')?.value==='');console.log('vuelta a la sala limpia');
 await H.goto('about:blank');await H.goto(U);await ver(H,'Seguir la partida');await sh(H,'z6',.3);await tap(H,'borra');await ver(q[1],'Ana ha cancelado la partida');await ver(H,'Modo amigos');assert.equal(await H.locator('[data-a=sigue]').count(),0);console.log('cancelar la guardada')}
if(parte==='3'){ // familia: se va el que tiene que hablar
 const H=await mk();await tap(H,'nueva:familia');await H.fill('#nombre','Ana');await tap(H,'crea');await H.waitForSelector('.qr');const ps=[H];for(const n of['Luis','Eva','Paco'])ps.push(await entra(H,n));await ver(H,'4 personas');await tap(H,'inf');
 for(const p of ps){await p.waitForFunction(()=>prueba.P().f==='iver');await p.locator('.secr').click();await p.locator('.secr').click()}await H.waitForFunction(()=>prueba.P().f==='ipista');
 const ids=await Promise.all(ps.map(p=>p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)));let s=await H.evaluate(()=>{const P=prueba.P();return[P.ord[P.i],P.t]}),A=ps[ids.indexOf(s[0])];
 if(A===H){await tap(H,'dicho1');await H.waitForFunction(t=>prueba.P().t>t,s[1]);s=await H.evaluate(()=>{const P=prueba.P();return[P.ord[P.i],P.t]});A=ps[ids.indexOf(s[0])];await A.waitForTimeout(500)}
 await tap(A,'atras');await sh(A,'z7',0);await tap(A,'mevoy');await H.waitForFunction(t=>prueba.P().t>t,s[1]);await tap(H,'atras');await tap(H,'parar');await ver(H,'3 personas');await tap(H,'dicho');await ps.find(p=>p!==H&&p!==A).waitForSelector('#resp');
 await tap(H,'atras');await tap(H,'cancela');await ver(ps.find(p=>p!==H&&p!==A),'Ana ha cancelado');console.log('familia bien')}
console.log(parte,'errores',er);await b.close()
