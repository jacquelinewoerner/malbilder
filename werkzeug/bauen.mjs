// Liest motive/JJJJ-MM-TT.js (morgens) und JJJJ-MM-TT-abend.js, prueft die Motive und schreibt bilder.json (nur Zeichendaten, kein Code).
import{readdirSync,writeFileSync}from'node:fs';import{fileURLToPath,pathToFileURL}from'node:url';import{dirname,join}from'node:path';
const W=join(dirname(fileURLToPath(import.meta.url)),'..'),TAGE=14,CATS=['mode','essen','tiere','orte','muster'];
const n=v=>{if(!Number.isFinite(v))throw Error('Zahl fehlt: '+v);return Math.round(v*100)/100},kurz=d=>{if(/NaN|undefined|Infinity/.test(d))throw Error('Pfad kaputt: '+d.slice(0,60));return d.replace(/-?\d+\.\d+/g,z=>String(Math.round(z*10)/10))};
function aufnahme(x){let o=[];const used=new Set,f=i=>{if(!Number.isInteger(i)||i<0||i>=x.pal.length)throw Error(`${x.id}: Farbindex ${i}`);used.add(i);return i};
  const unter=g=>{const v=o;o=[];g();const k=o;o=v;return k};
  const a={p:(i,d)=>o.push(['p',f(i),kurz(d)]),l:(i,d,w)=>o.push(['l',f(i),kurz(d),n(w)]),e:(i,X,Y,p,q,t=0)=>o.push(['e',f(i),n(X),n(Y),n(p),n(q),n(t)]),c:(i,X,Y,r)=>a.e(i,X,Y,r,r),
    at:(X,Y,t,s,g)=>{const[u,v]=Array.isArray(s)?s:[s,s];o.push(['at',n(X),n(Y),n(t),n(u),n(v),unter(g)])},clip:(d,g)=>o.push(['clip',kurz(d),unter(g)])};
  x.draw(a);const leer=x.pal.map((_,i)=>i).filter(i=>!used.has(i));if(leer.length)console.log(`Hinweis ${x.id}: ungenutzte Farben ${leer}`);return o}
const seit=t=>{const d=new Date(t+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-19);return d.toISOString().slice(0,10)}; // Die App zeigt 21 Tage lang "Neu", so sind es 2.
const ids=new Set,alle=[];for(const f of readdirSync(join(W,'motive')).filter(f=>/^\d{4}-\d\d-\d\d(-abend)?\.js$/.test(f)).sort((a,b)=>a.replace('.js','')<b.replace('.js','')?-1:1)){const tag=f.slice(0,10);
  for(const x of(await import(pathToFileURL(join(W,'motive',f)))).default){
    if(!/^[a-z0-9-]{3,40}$/.test(x.id)||ids.has(x.id))throw Error('Kennung ungueltig oder doppelt: '+x.id);ids.add(x.id);
    if(!x.name||x.name.length>40||![1,2,3].includes(x.lv)||!CATS.includes(x.cat)||x.pal.length<2||x.pal.length>40||!x.pal.every(c=>/^#[0-9a-f]{6}$/i.test(c)))throw Error('Angaben ungueltig: '+x.id);
    alle.push({tag,b:{id:x.id,name:x.name,lv:x.lv,cat:x.cat,w:x.w,h:x.h,seit:seit(tag),pal:x.pal,ops:aufnahme(x)}})}}
const letzte=alle.length?new Date(alle.at(-1).tag):0,b=alle.filter(x=>(letzte-new Date(x.tag))/864e5<TAGE).map(x=>x.b),t=JSON.stringify({bilder:b});
writeFileSync(join(W,'bilder.json'),t);console.log(`${alle.length} Motive insgesamt, ${b.length} in bilder.json, ${Math.round(t.length/1024)} KB`);
