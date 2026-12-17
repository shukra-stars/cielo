/* El mundo de hoy sobre el mapa de Jambūdvīpa: pasa las costas de costas.js por la regla de lugar.js y las dibuja.
   Diseño nuestro: los libros no hablan de los países de hoy. Los colores de los continentes son dibujo. */
window.MUNDO=(()=>{const Q=COSTAS.q,{abs,ceil,min}=Math,L=LUGAR;
const COL=['#F0B64C','#F2803F','#B9DB6E','#F6D873','#F0A0A8','#C3A8F2'],NOM=[['Norteamérica',48,-101],['Latinoamérica',-21,-24],['Europa',50,17],['África',6,21],['Asia',47,92],['Oceanía',-25,134]];
const front=[],A=COSTAS.arcos.split(',').map((s,i)=>{front[i]=s[0]==='f';const n=(front[i]?s.slice(1):s).split(' ');let x=0,y=0;const o=[];for(let j=0;j<n.length;j+=2){const a=x,b=y;x+=+n[j];y+=+n[j+1];if(j){const m=abs(x-a)>180*Q?1:ceil(abs(x-a)/Q/1.5);for(let q=1;q<m;q++)o.push([a+(x-a)*q/m,b+(y-b)*q/m])}o.push([x,y])}return o});
const sit=p=>L.sitio(p[1]/Q,p[0]/Q),borde=p=>abs(p[0])>=180*Q-1;
const P=A.map(a=>a.map(sit)),anillo=r=>{const o=[];for(const i of r){const a=i<0?[...P[~i]].reverse():P[i];for(let j=o.length?1:0;j<a.length;j++)o.push(a[j])}return o};
const camino=(p,r)=>{r.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]))};
const paises=COSTAS.paises.map(([c,k,lo,la,a,t])=>{const z=t.map(p=>p.map(anillo)),d=new Path2D();for(const p of z)for(const r of p){camino(d,r);d.closePath()}return{c,k,a,s:L.sitio(la,lo),z,d}});
const costa=new Path2D(),raya=new Path2D();A.forEach((a,i)=>{let on=false;const d=front[i]?raya:costa;a.forEach((p,j)=>{const s=j&&(borde(p)&&borde(a[j-1])||abs(p[0]-a[j-1][0])>180*Q);if(!j||s){d.moveTo(...P[i][j])}else d.lineTo(...P[i][j])})});
const rusia=paises.find(p=>p.c==='RU');
function pinta(x,ox,oy,k,u,de){x.save();x.translate(ox,oy);x.scale(k,-k);x.lineJoin='round';for(const p of paises){x.fillStyle=x.strokeStyle=COL[p.k];x.lineWidth=.7/k;x.fill(p.d,'evenodd');x.stroke(p.d)}
 // Rusia: hasta los Urales, Europa; despues, Asia
 x.save();x.beginPath();x.moveTo(0,0);for(let l=60;l<=191;l+=3)x.lineTo(...L.sitio(-20,l));x.closePath();x.clip();x.fillStyle=COL[4];x.fill(rusia.d,'evenodd');x.restore();
 if(de){x.fillStyle='#FF4F7B';for(const p of paises)if(p.c===de)x.fill(p.d,'evenodd')}
 x.strokeStyle='rgba(53,16,26,.45)';x.lineWidth=.9*u/k;x.stroke(raya);x.strokeStyle='#35101A';x.lineWidth=1.5*u/k;x.stroke(costa);x.restore()}
return{paises,pinta,COL,nombres:NOM.map(([n,la,lo],k)=>({n,k,s:L.sitio(la,lo)}))}})();
