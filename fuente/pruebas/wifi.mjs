import {b,er,elige} from './util.mjs';import jsQR from 'jsqr';import {PNG} from 'pngjs';import fs from 'fs';
const mk=async(u,ini)=>{const c=await b.newContext({viewport:{width:390,height:780}});if(ini)await c.addInitScript(ini);const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push(e.message));await p.goto(u);return p},tap=(p,a)=>p.locator(`[data-a="${a}"]`).first().click();
const f64='data:image/jpeg;base64,'+fs.readFileSync('/tmp/cara0.jpg').toString('base64');
const H=await mk('http://127.0.0.1:8765/',`window.KbronApp={ip:()=>"192.168.77.1:8765",wifi(){},ajustes(){},comparte(){},selfie(){setTimeout(()=>fotoApp("${f64}"),50)}}`);
await tap(H,'nueva:amigos');await H.fill('#nombre','Álvaro');await tap(H,'selfie');await tap(H,'guardafoto');await tap(H,'ex:wifi');await tap(H,'crea');await H.waitForSelector('.qr');await H.waitForTimeout(2200);
const im=PNG.sync.read(await H.screenshot({path:'/tmp/kb/w1.png'})),u=jsQR(new Uint8ClampedArray(im.data),im.width,im.height)?.data;console.log('QR',u?.replace(/#.*/,'#…'));
const ps=[H];for(const n of['Ana','Luis']){const p=await mk(u);await p.fill('#nombre',n);await elige(p,'input[data-foto]:not([capture])',`/tmp/cara${ps.length}.jpg`);await tap(p,'guardafoto');await tap(p,'entra');ps.push(p)}
await H.waitForSelector('text=3 personas');console.log('seguro',await ps[1].evaluate(()=>isSecureContext));await tap(H,'empieza');
for(const p of ps)for(let k=0;k<2;k++){await p.waitForSelector('#preg');await p.fill('#preg','¿Pregunta '+k+'?');await tap(p,'apunta')}
await H.waitForTimeout(3500);console.log(await Promise.all(ps.map(async p=>[(await p.locator('h2').first().innerText()),await p.evaluate(()=>document.querySelectorAll('style[id^=e_]').length)])));console.log('errores',er);await b.close()
