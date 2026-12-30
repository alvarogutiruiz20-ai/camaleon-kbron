import {createRequire} from 'module';import fs from 'fs';
const {chromium}=createRequire('/opt/node22/lib/node_modules/x.js')('playwright');
export const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--autoplay-policy=no-user-gesture-required']});
export const er=[];export const U='http://localhost:9100/';
export const mk=async(u=U,w=390,h=780,o={})=>{const c=await b.newContext({deviceScaleFactor:o.dpr||1,viewport:{width:w,height:h},hasTouch:true,...o});const p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>er.push(e.message));p.on('console',m=>m.type()==='error'&&!/GL|404/.test(m.text())&&er.push(m.text()));await p.goto(u);await p.evaluate(()=>prueba.para());return p};
export const D='/tmp/kb';fs.mkdirSync(D,{recursive:true});
let T=1e4;export const anda=(p,s=1,f=20)=>p.evaluate(([T,n,f])=>{for(let i=0;i<n;i++)prueba.fotograma(T+i*1000/f)},[T+=s*1000,Math.round(s*f),f]);
export const avisos={};
/* Repasa cada pantalla fotografiada: botones pequeños, textos cortados y cosas que se pisan */
export const revisa=async(p,n)=>{const l=await p.evaluate(()=>{const o=[],V=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&!e.closest('[hidden],#garaje')&&r.bottom>0&&r.top<innerHeight?r:null},t=e=>(e.dataset?.a||e.id||e.className)+' «'+(e.innerText||e.ariaLabel||'').slice(0,24)+'»';
 for(const e of document.querySelectorAll('button,label,input,textarea')){const r=V(e);if(!r)continue;if(r.height<40||r.width<40)o.push('pequeño '+t(e)+' '+Math.round(r.width)+'x'+Math.round(r.height));if(r.right>innerWidth+1&&!e.closest('.fila')||r.left<-1&&!e.closest('.fila'))o.push('fuera '+t(e))}
 for(const e of document.querySelectorAll('h1,h2,h3,p,b,span,small,button')){const r=V(e);if(!r||e.children.length&&!['BUTTON'].includes(e.tagName))continue;if(e.scrollWidth>e.clientWidth+2&&e.clientWidth)o.push('cortado '+t(e))}
 const m=document.querySelector('#mudo').getBoundingClientRect(),a=V(document.querySelector('#atras'));for(const e of document.querySelectorAll('header h2,header span')){const g=document.createRange();g.selectNodeContents(e);for(const r of g.getClientRects())for(const q of[m,a])if(q&&r.right>q.left+6&&r.left<q.right-6&&r.bottom>q.top+6&&r.top<q.bottom-6)o.push('pisado '+t(e))}
 if(document.querySelector('#menu').hidden&&document.querySelector('#encuadre').hidden)for(const e of document.querySelectorAll('button')){const r=V(e);if(!r||r.top<0||r.bottom>innerHeight||e.closest('.fila,[inert]'))continue;const x=document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2);if(x&&!e.contains(x)&&!x.closest('.end')&&e.id!=='boton')o.push('TAPADO '+t(e)+' por '+(x.id||x.className||x.tagName))}
 return o});for(const x of l)(avisos[x]??=[]).push(n)};
process.on('exit',()=>{for(const k in avisos)console.log('REVISAR',k,'→',avisos[k].slice(0,6).join(' '))});
export const sh=async(p,n,s=.6)=>{await p.waitForTimeout(300);await revisa(p,n);if(s)await anda(p,s,12);await p.screenshot({path:`${D}/${n}.jpg`,type:'jpeg',quality:80})};
export const tap=(p,a)=>p.locator(`[data-a="${a}"]`).first().click();
export const elige=async(p,sel,f)=>{const[c]=await Promise.all([p.waitForEvent('filechooser'),p.waitForSelector(sel,{state:'attached'}).then(()=>p.evaluate(s=>document.querySelector(s).click(),sel))]);await c.setFiles(f)};
export const foto=async(p,i,sel='input[data-foto]:not([capture])')=>{await elige(p,sel,`/tmp/cara${i%4}.jpg`);await p.waitForSelector('#encuadre:not([hidden])');await tap(p,'guardafoto')};

/* Pasa la ruleta: dispara en el móvil de quien tenga el revólver hasta que le toque a alguien */
export const ruleta=async(H,ps)=>{const ids=await Promise.all(ps.map(p=>p.evaluate(()=>JSON.parse(localStorage.kb_gente)[0].id)));await H.waitForFunction(()=>['ruleta','adivina'].includes(prueba.P().f));
 for(let z=0;z<400;z++){const s=await H.evaluate(()=>{const P=prueba.P();return P.f==='ruleta'?[P.ru.l[P.ru.i],P.ru.e]:0});if(!s)return;if(!s[1])await ps[ids.indexOf(s[0])].evaluate(()=>document.querySelector('[data-a=tiro]')?.click());await H.waitForTimeout(250)}throw Error('la ruleta no acaba')};
