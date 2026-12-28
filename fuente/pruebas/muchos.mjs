import {b,mk,tap,sh,er} from './util.mjs';
for(const[n,w,h]of[[9,390,780],[14,360,640],[1,390,780]]){const H=await mk(undefined,w,h);await tap(H,'nueva:amigos');await H.fill('#nombre','Ana');await tap(H,'crea');await H.waitForSelector('.qr');
await H.evaluate(n=>{const P=prueba.P(),q=['¿Cuál ha sido la vez que más vergüenza has pasado por culpa de alguien de los que estamos aquí?','¿Con quién te irías de feria?','¿Qué es lo peor que has hecho borracho y todavía no has contado a nadie?'];Object.assign(P,{f:'adivina',r:1,t:9,a:P.pl[0].id,ql:Array.from({length:n},(_,i)=>({t:q[i%3],d:i%2?P.pl[0].id:''})),est:Array(n).fill(0).map((_,i)=>i===1?2:0),pi:{},q:-1,ca:true,max:3,ac:0});prueba.ve('sala')},n);
await H.waitForTimeout(2500+n*240);await sh(H,'n'+n,0);console.log(n,await H.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.documentElement.scrollHeight]))}
console.log(er);await b.close()
