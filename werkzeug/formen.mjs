// Kleine Helfer fuer die Motive. a ist der Zeichenstift, i/j/m sind Farbindizes (ab 0) aus pal.
export const S=(x,y,r,n=5,k=.45,t=0)=>{let d='';for(let i=0;i<n*2;i++){const a=Math.PI*(i/n)-Math.PI/2+t,q=i%2?r*k:r;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return d+'Z'}; // Stern
export const R=(x,y,w,h,r=0)=>r?`M${x+r} ${y}H${x+w-r}Q${x+w} ${y} ${x+w} ${y+r}V${y+h-r}Q${x+w} ${y+h} ${x+w-r} ${y+h}H${x+r}Q${x} ${y+h} ${x} ${y+h-r}V${y+r}Q${x} ${y} ${x+r} ${y}Z`:`M${x} ${y}H${x+w}V${y+h}H${x}Z`; // Rechteck
export const ring=(a,x,y,n,off,f)=>{for(let k=0;k<n;k++)a.at(x,y,k*360/n+off,1,()=>f(k))}; // n-mal im Kreis
export const blume=(a,x,y,s,i,j,m,n=5)=>a.at(x,y,0,s,()=>{for(let k=0;k<n;k++)a.at(0,0,k*360/n,1,()=>a.p(k%2?i:j,'M0 0C-30 -18 -28 -58 0 -66C28 -58 30 -18 0 0Z'));a.c(m,0,0,17)});
export const blatt=(a,x,y,t,s,i,j)=>a.at(x,y,t,s,()=>{a.p(i,'M0 0C-34 -26 -32 -82 0 -110C32 -82 34 -26 0 0Z');a.p(j,'M0 0C0 -40 3 -76 0 -110C32 -82 34 -26 0 0Z')});
export const HERZ='M0 38C-52 2 -48 -40 -22 -40C-8 -40 0 -28 0 -20C0 -28 8 -40 22 -40C48 -40 52 2 0 38Z';
