{
const $=s=>document.querySelector(s),{PI,sin,cos,abs,floor,round,max,min,hypot}=Math,D=PI/180,L=LUGAR,v=L.v;
const SIG=['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'];
const AST=[['sol','Sol','#F58A1F'],['luna','Luna','#FFFFFF'],['mercurio','Mercurio','#A08C7A'],['venus','Venus','#F3DFA8'],['marte','Marte','#D9532C'],['jupiter','Júpiter','#DDA873'],['saturno','Saturno','#E9D49A'],['rahu','Rāhu','#2B2A5E'],['ketu','Ketu','#8A5F38']];
const TAM={sol:11.5,luna:13.8,rahu:15,ketu:15,venus:10,jupiter:8.5,marte:7,saturno:7,mercurio:6};// en la rueda: el orden de tamaños de los libros
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ’'ʻ]/g,'').toLowerCase().trim(),dos=n=>String(n).padStart(2,'0');
const grad=g=>{const m=floor(g*60+1e-6);return floor(m/60)+'°'+dos(m%60)+'′'};
let nomP;try{nomP=new Intl.DisplayNames('es',{type:'region'})}catch(e){}
const pais=c=>{try{return nomP?nomP.of(c):c}catch(e){return c}};

// ------------------------------------------------ ciudades
const C=CIUDADES.filas.split('\n').map(l=>{const [n,p,a,o,z,h]=l.split('|');return{n,p,lat:+a,lon:+o,z:CIUDADES.husos[+z],h:+h,q:norm(n)}});
for(const c of C)if(!L.vale(c.z))c.z=c.z==='America/Coyhaique'?'America/Santiago':'sol';
const punto=c=>grad(abs(c.lat))+(c.lat<0?' S':' N')+', '+grad(abs(c.lon))+(c.lon<0?' O':' E');
let vista='fuera',c3=null,tope3=false;const es3=()=>c3&&(vista==='fuera'||vista==='dentro');
let est={c:null,ms:Date.now(),z:'auto'},naks=-1,fijo=false,sigue='luna';// el nakshatra marcado sigue a la Luna, o al astro al que te acercas
try{const g=JSON.parse(localStorage.getItem('cielo-ciudad')||'null');if(g)est.c=C.find(c=>c.n===g[0]&&c.p===g[1])}catch(e){}
if(!est.c){const z=Intl.DateTimeFormat().resolvedOptions().timeZone;est.c=C.filter(c=>c.z===z).sort((a,b)=>b.h-a.h)[0]||C.find(c=>c.n==='Ujjain')||C[0]}
const zona=()=>est.z==='auto'?est.c.z:est.z==='sol'?'sol':+est.z,huso=()=>L.huso(zona(),est.c.lon,est.ms);
const desf=m=>'UTC'+(m<0?'−':'+')+floor(abs(m)/60)+(round(abs(m)%60)?':'+dos(round(abs(m)%60)):'');

// ------------------------------------------------ buscar ciudad
let hall=[],sel=0;const op=$('#op'),ciu=$('#ciu'),porTam=[...C].sort((a,b)=>b.h-a.h);
function busca(todas){const m=todas?'':norm(ciu.value).split(',')[0].trim();hall=!m?porTam.slice(0,12):porTam.filter(c=>c.q.includes(m)||norm(pais(c.p)).startsWith(m)).sort((a,b)=>(b.q===m)-(a.q===m)||b.q.startsWith(m)-a.q.startsWith(m)||b.h-a.h).slice(0,40);sel=0;pintaOp();abre(true)}
function pintaOp(){op.textContent='';hall.forEach((c,i)=>{const l=document.createElement('li'),s=document.createElement('small');l.id='op'+i;l.role='option';l.setAttribute('aria-selected',i===sel);l.append(c.n);s.textContent=pais(c.p)+' · '+punto(c);l.append(s);l.onclick=()=>elige(c);op.append(l)});if(!hall.length){const l=document.createElement('li');l.className='no';l.textContent='No está en la lista. Prueba con la ciudad grande más cercana.';op.append(l)}ciu.setAttribute('aria-activedescendant',hall.length?'op'+sel:'')}
const abre=b=>{op.hidden=!b;ciu.setAttribute('aria-expanded',b)};
// al cambiar de ciudad se conserva la hora escrita, no el instante
function elige(c){const l=local();est.c=c;est.z='auto';est.ms=L.aUTC(l,zona(),c.lon);ciu.value=c.n+', '+pais(c.p);abre(false);try{localStorage.setItem('cielo-ciudad',JSON.stringify([c.n,c.p]))}catch(e){}pinta();if(vista==='mapa')centra();if(c3){c3.haciaCiudad();if(vista==='dentro')c3.todo()}}
op.onpointerdown=e=>e.preventDefault();// que la lista no quite el foco al campo
ciu.onclick=()=>{if(op.hidden){ciu.select();busca(true)}};ciu.oninput=()=>busca();ciu.onblur=()=>{const m=norm(ciu.value).split(',')[0].trim(),ya=ciu.value===est.c.n+', '+pais(est.c.p);let no=document.getElementById('ciuNo');if(!no){no=document.createElement('p');no.id='ciuNo';no.className='er';no.setAttribute('role','alert');ciu.parentNode.append(no)}no.textContent='';if(m&&!ya){busca();const b=hall.find(c=>c.q===m)||hall.find(c=>c.q.startsWith(m));if(b){elige(b);return}no.textContent=`No encontramos «${ciu.value.trim()}». Escríbela otra vez y elígela de la lista; si no sale, pon la ciudad grande más cercana.`}abre(false);ciu.value=est.c.n+', '+pais(est.c.p)};
ciu.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(op.hidden)busca(true);else if(hall.length){sel=(sel+(e.key==='ArrowDown'?1:-1)+hall.length)%hall.length;pintaOp();op.children[sel].scrollIntoView({block:'nearest'})}}else if(e.key==='Enter'&&!op.hidden&&hall[sel]){e.preventDefault();elige(hall[sel])}else if(e.key==='Escape')abre(false)};

// ------------------------------------------------ fecha y hora
const local=()=>est.ms+huso().min*6e4;
function lee(){const f=$('#fec').value.split('-').map(Number),h=$('#hor').value.split(':').map(Number);if(f.length!==3||!f[0]||h.length<2)return;const d=new Date(0);d.setUTCFullYear(f[0],f[1]-1,f[2]);d.setUTCHours(h[0],h[1]);para();est.ms=L.aUTC(+d,zona(),est.c.lon);pinta()}
let gira=null,uT=0;// al girar en 3D, los numeros se escriben unas siete veces por segundo
function ponFecha(){const d=new Date(round(local()/6e4)*6e4),a=document.activeElement;if(a!==$('#fec')||gira)$('#fec').value=String(d.getUTCFullYear()).padStart(4,'0')+'-'+dos(d.getUTCMonth()+1)+'-'+dos(d.getUTCDate());if(a!==$('#hor')||gira)$('#hor').value=dos(d.getUTCHours())+':'+dos(d.getUTCMinutes());return d}
const zs=$('#zon');zs.add(new Option('','auto'));zs.add(new Option('el Sol de la ciudad','sol'));for(let m=-720;m<=840;m+=30)zs.add(new Option(desf(m),m));
zs.onchange=()=>{const l=local();est.z=zs.value;est.ms=L.aUTC(l,zona(),est.c.lon);pinta()};
$('#fec').onchange=$('#hor').onchange=lee;$('#ya').onclick=()=>{para();est.ms=Date.now();fijo=false;pinta()};
for(const b of document.querySelectorAll('[data-d]'))b.onclick=()=>{para();est.ms+=b.dataset.d*6e4;pinta()};
const para=()=>{if(!gira)return;cancelAnimationFrame(gira.id);gira=null;$('#dia').setAttribute('aria-pressed',false);$('#dia').textContent='Girar un día'};
$('#dia').onclick=()=>{if(gira){para();pinta();return}const a=est.ms,T=quieto?1:24e3;let t0=null;gira={id:0};$('#dia').setAttribute('aria-pressed',true);$('#dia').textContent='Parar';const p=n=>{if(t0===null)t0=n;const k=min(1,(n-t0)/T);est.ms=a+k*864e5;if(k>=1)para();if(gira&&es3()&&n-uT<140)pon3();else{uT=n;pinta()}if(gira)gira.id=requestAnimationFrame(p)};gira.id=requestAnimationFrame(p)};

// ------------------------------------------------ la rueda
// lo que va pegado a las estrellas se dibuja una vez, con su longitud como angulo, y luego solo se gira. El ascendente queda siempre a la izquierda
const sv=$('#rueda'),R={s0:296,s1:344,n1:460,e:474},P=(r,g)=>[r*cos(g*D),-r*sin(g*D)],f=n=>n.toFixed(1);
const arco=(r,a,b,abajo)=>{const[x,y]=P(r,a),[u,w]=P(r,b);return abajo?`M${f(x)} ${f(y)}A${r} ${r} 0 0 0 ${f(u)} ${f(w)}`:`M${f(u)} ${f(w)}A${r} ${r} 0 0 1 ${f(x)} ${f(y)}`};
{let a='',n='',e='',s='';const li=(r0,r1,g,w)=>{const[x,y]=P(r0,g),[u,q]=P(r1,g);return`<line x1="${f(x)}" y1="${f(y)}" x2="${f(u)}" y2="${f(q)}" stroke="#35101A" stroke-width="${w}"/>`};
 for(let i=0;i<12;i++)a+=li(R.s0,R.s1,i*30,2);for(let i=0;i<27;i++){const g=i*40/3;a+=li(R.s1,R.n1,g,1.6);for(let p=1;p<4;p++)a+=li(R.s1,R.s1+9,g+p*10/3,1.1)}
 const sec=(r0,r1,x,y)=>{const[a,b]=P(r0,x),[c,d]=P(r1,x),[e,g]=P(r1,y),[h,k]=P(r0,y);return`M${f(a)} ${f(b)}L${f(c)} ${f(d)}A${r1} ${r1} 0 0 0 ${f(e)} ${f(g)}L${f(h)} ${f(k)}A${r0} ${r0} 0 0 1 ${f(a)} ${f(b)}Z`};
 for(let i=0;i<27;i++)n+=`<path class="nk" data-i="${i}" d="${sec(R.s1,R.n1,i*40/3,(i+1)*40/3)}" fill="#A3123A" fill-opacity="0" style="cursor:pointer"/>`;
 NAKS.forEach(o=>{const q=o.s.map(([l,b,m])=>[P(R.e+20+max(-18,min(24,b*.7)),v(l-23.857)),m]);if(q.length>1)e+=`<path d="M${q.map(([p])=>f(p[0])+' '+f(p[1])).join('L')}" fill="none" stroke="var(--ink)" stroke-opacity=".45" stroke-width="1.2"/>`;for(const[p,m]of q)e+=`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${f(max(1.8,5.8-m*.75))}" fill="var(--ink)"/>`});
 for(let i=0;i<60;i++){const q=n=>{const t=sin(n*127.1+9.7)*43758.5;return t-floor(t)},[x,y]=P(R.s0*Math.sqrt(q(i)),q(i+200)*180);s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${1+(i%3)*.6}" fill="#FFF"/>`}
 sv.innerHTML=`<defs><linearGradient id="cal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFBF6"/><stop offset="1" stop-color="#EBD3C6"/></linearGradient><linearGradient id="ci" x1="0" y1="-300" x2="0" y2="0" gradientUnits="userSpaceOnUse"><stop id="c1" offset="0"/><stop id="c2" offset="1"/></linearGradient><clipPath id="ar"><rect x="-300" y="-300" width="600" height="300"/></clipPath></defs>
 <circle cx="7" cy="11" r="${R.n1+2}" fill="#35101A" fill-opacity=".28"/><circle r="${R.n1}" fill="url(#cal)"/><circle r="${R.s1}" fill="#F3C9BA"/>
 <circle r="${R.s0}" fill="#54211F"/><circle r="${R.s0}" fill="url(#ci)" clip-path="url(#ar)"/><g id="lej" clip-path="url(#ar)">${s}</g>
 <g id="gir">${n}${a}${e}</g><g id="let" fill="#35101A" font-family="Commissioner, sans-serif" pointer-events="none"></g>${[R.s0,R.s1,R.n1].map(r=>`<circle r="${r}" fill="none" stroke="#35101A" stroke-width="2.4"/>`).join('')}
 <line x1="${-R.s0}" x2="${R.s0}" stroke="#FFF1E8" stroke-width="3"/><g font-family="Commissioner, sans-serif" font-size="17" fill="#FFF1E8"><text x="${-R.s0+34}" y="24">Este</text><text x="${R.s0-14}" y="24" text-anchor="end">Oeste</text></g><g id="mov" font-family="Commissioner, sans-serif"></g>`;
 sv.querySelectorAll('.nk').forEach(p=>p.onclick=()=>{fijo=true;eligeN(+p.dataset.i)})}
// el cielo toma el color de la altura del Sol
const mez=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return'rgb('+p.map((x,i)=>round(x+(q[i]-x)*t))+')'};
const CIE=[[-18,'#121338','#1E2358'],[-7,'#2A2A66','#8A4A78'],[0,'#5B76B8','#F2A06A'],[10,'#5FA4DC','#CBE3EE'],[90,'#3E93DB','#A9D8F2']];
const cieloCol=h=>{let i=1;h=max(-18,min(90,h));while(h>CIE[i][0])i++;const a=CIE[i-1],b=CIE[i],t=(h-a[0])/(b[0]-a[0]);return[mez(a[1],b[1],t),mez(a[2],b[2],t)]};
function colorCielo(h){const c=cieloCol(h);$('#c1').setAttribute('stop-color',c[0]);$('#c2').setAttribute('stop-color',c[1]);$('#lej').setAttribute('opacity',max(0,min(1,-h/12)))}
function rotulos(asc){let t='',d='';const movil=innerWidth<521;
 for(let i=0;i<12;i++){const a=v(180+i*30-asc),ab=sin((a+15)*D)<0;d+=`<path id="s${i}" d="${arco(ab?327:313,a,a+30,ab)}" fill="none"/>`;t+=`<text font-size="${movil?24:20}" font-weight="600"><textPath href="#s${i}" startOffset="50%" text-anchor="middle">${SIG[i]}</textPath></text>`}
 NAKS.forEach((o,i)=>{const a=v(180+(i+.5)*40/3-asc),[x,y]=P((R.s1+R.n1)/2+4,a);t+=`<text font-size="${movil?f(min(22,185/o.c.length)):15}" text-anchor="middle" dominant-baseline="central" transform="translate(${f(x)} ${f(y)}) rotate(${f(cos(a*D)<0?180-a:-a)})">${o.c}</text>`});$('#let').innerHTML=d+t}
// cada astro entra hacia el centro hasta que su nombre no pisa a otro; su linea marca el punto exacto
function astros(L0,asc,alto){const ang=l=>v(180+l-asc),q=AST.map(([k,n,c])=>({k,n,c,a:ang(L0[k])})).sort((a,b)=>a.a-b.a),ya=[[-240,6,60],[248,6,66]];let h='',g='';
 for(const o of q){const w=max(40,o.n.length*11.5);let p,mejor=1e9;for(const da of[0,10,-10,20,-20,32,-32,45,-45])for(let r=258;r>40&&mejor>0;r-=14){const t=P(r,o.a+da);if(hypot(abs(t[0])+w/2,t[1]>0?t[1]+36:t[1]-12)>R.s0-3)continue;let k=0;for(const u of ya)k+=max(0,(u[2]+w)/2-abs(u[0]-t[0]))*max(0,48-abs(u[1]-t[1]));if(k<mejor){mejor=k;p=t}}ya.push([p[0],p[1],w]);const b=P(R.s0,o.a);
  h+=`<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(b[0])}" y2="${f(b[1])}" stroke="${o.k==='rahu'?'#9C9BEA':o.c}" stroke-width="2.2" stroke-opacity=".8"/><circle cx="${f(b[0])}" cy="${f(b[1])}" r="5.5" fill="${o.c}" stroke="#35101A"/>`;
  g+=`<g transform="translate(${f(p[0])} ${f(p[1])})"><circle r="${TAM[o.k]}" fill="${o.c}" stroke="${o.k==='rahu'?'#C9C8FF':'#35101A'}" stroke-width="2"/><text y="32" text-anchor="middle" font-size="19" font-weight="600" fill="#FFF" stroke="#1B0A1E" stroke-width="4.5" stroke-linejoin="round" paint-order="stroke">${o.n}</text></g>`}
 const m=P(R.s0,ang(alto)),m2=P(R.s1,ang(alto));
 $('#mov').innerHTML=`${h}${g}<path d="M${-R.n1} 0H${-R.s0}" stroke="#A3123A" stroke-width="5"/><path d="M${-R.s0+3} 0l26 -12v24z" fill="#FF5A78" stroke="#35101A" stroke-width="1.5"/><path d="M${f(m[0])} ${f(m[1])}L${f(m2[0])} ${f(m2[1])}" stroke="#A3123A" stroke-width="3" stroke-dasharray="6 4"><title>Punto más alto del camino del Sol</title></path>`}
function eligeN(i){naks=i;if(c3)c3.elige(i);sv.querySelectorAll('.nk').forEach((p,j)=>p.setAttribute('fill-opacity',j===i?.24:0));const o=NAKS[i],a=i*40/3,b=a+40/3,s=floor(a/30+1e-9),t=floor((b-.01)/30);$('#nkT').textContent=o.n;$('#nkP').textContent=`Nakṣatra ${i+1} de 27: de ${grad(a-s*30)} de ${SIG[s]} a ${grad(b-t*30)} de ${SIG[t]}. Deidad: ${o.d}. Regente: ${o.r}. Tiene ${o.num} ${o.num===1?'estrella':'estrellas'} según Varāhamihira; hoy, según Burgess: ${o.e}.`}

// ------------------------------------------------ todo junto
const filas=$('#filas');for(const[k,n,c]of[['asc','Ascendente','#FF5A78'],...AST]){const r=filas.insertRow(),i=document.createElement('i'),re=document.createElement('span'),b=document.createElement('button');r.dataset.k=k;i.style.background=c;re.className='re';{const t=r.insertCell();if(k==='asc')t.append(i,n,re);else{const a=document.createElement('button');a.className='ir';a.title='Ir con '+n;a.append(n);a.onclick=()=>{if(!es3())ve('fuera');if(es3()){c3.ve(k);$('#tabs').scrollIntoView({block:'nearest'})}};t.append(i,a,re)}}r.insertCell();r.insertCell().append(b);r.insertCell();b.onclick=()=>{fijo=true;eligeN(+b.dataset.n);if(vista==='mapa')ve('cielo')}}
let ult={};
function pon3(q,hs){q=q||L.lagna(est.ms,est.c.lat,est.c.lon);if(hs===undefined)hs=L.altura(L.encima('sol',est.ms),est.c.lat,est.c.lon);c3.pon({ms:est.ms,lat:est.c.lat,lon:est.c.lon,s:est.c.s,n:est.c.n,p:est.c.p,asc:q.asc,cielo:cieloCol(hs),oscuro:max(0,min(1,-hs/12))})}
function pinta(){const jd=CIELO.deFecha(est.ms),q=L.lagna(est.ms,est.c.lat,est.c.lon),L0={};for(const[k]of AST)L0[k]=v(CIELO.lon(k,jd)/D-23.857);const so=L.encima('sol',est.ms),hs=L.altura(so,est.c.lat,est.c.lon);ult={so,lu:L.encima('luna',est.ms)};
 const sA=floor(q.asc/30);for(const r of filas.rows){const k=r.dataset.k,l=k==='asc'?q.asc:L0[k],s=floor(l/30),n=floor(l*.075),b=r.cells[2].firstChild,at=k!=='asc'&&CIELO.marcha(k,jd)<0;r.cells[1].dataset.s=s;r.cells[1].textContent=SIG[s]+' '+grad(l-s*30);const re=r.cells[0].lastChild;re.textContent=at?'←':'';re.title=at?'Va hacia atrás':'';b.textContent=NAKS[n][innerWidth<431?'c':'n']+' '+(floor(l*.3)%4+1);b.dataset.n=n;r.cells[3].textContent=(s-sA+12)%12+1;if(k===sigue&&!fijo&&naks!==n)eligeN(n)}
 const d=ponFecha(),z=huso();zs.options[0].textContent=est.c.n+(est.z==='auto'?z.sol?' · la de su Sol':' · '+desf(z.min):'');zs.value=est.z;if(document.activeElement!==ciu)ciu.value=est.c.n+', '+pais(est.c.p);
 const dif=v(L0.luna-L0.sol),fase=['luna nueva','luna creciente','cuarto creciente','luna gibosa que crece','luna llena','luna gibosa que mengua','cuarto menguante','luna menguante'][floor((dif+22.5)/45)%8];
 const t=d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const tx=t[0].toUpperCase()+t.slice(1)+'. '+(hs>-.8?'Es de día':hs>-18?'Es el crepúsculo':'Es de noche')+', con '+fase+'. ← es que va hacia atrás.'+(d.getUTCFullYear()<1583?' Antes de 1583, la fecha va en el calendario de hoy.':'');if($('#res').textContent!==tx)$('#res').textContent=tx;
 if(es3()){pon3(q,hs)}else if(vista==='cielo'){$('#gir').setAttribute('transform',`rotate(${f(q.asc-180)})`);rotulos(q.asc);astros(L0,q.asc,q.alto);colorCielo(hs)}else if(vista==='mapa')mapa();textoMapa()}

// ------------------------------------------------ el mapa
const cv=$('#disco'),x=cv.getContext('2d');let z=1,cx=0,cy=0;const BORDE=L.BORDE;for(const c of C)c.s=L.sitio(c.lat,c.lon);
const T4=[['Laṅkā',0,-50],['Yamakoṭi',50,0],['Siddhapura',0,50],['Romaka',-50,0]];
const FR=[['#8FB35A',-50,-40],['#C79A58',-40,-29],['#D9BE55',-29,-18],['#A9C06A',18,29],['#CDA94A',29,40],['#E9CF78',40,50]];
const esca=()=>cv.width/2/(BORDE+2)*z,aP=([a,b])=>[cv.width/2+(a-cx)*esca(),cv.height/2-(b-cy)*esca()];
function terreno(x,ox,oy,k,u,de){const aP=([a,b])=>[ox+a*k,oy-b*k],cir=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};cir(ox,oy,BORDE*k,'#1F6F8F');cir(ox,oy,53*k,'#4A9DB0');x.save();x.beginPath();x.arc(ox,oy,50*k,0,7);x.clip();
 const caja=(c,x0,y0,x1,y1)=>{const[a,b]=aP([x0,y1]),[d,e]=aP([x1,y0]);x.fillStyle=c;x.fillRect(a,b,d-a+1,e-b+1)};for(const[c,a,b]of FR)caja(c,-50,a,50,b);caja('#5C8F63',-50,-18,-18,18);caja('#7FA968',18,-18,50,18);caja('#DCC27A',-18,-18,18,18);
 x.fillStyle='rgba(52,132,160,.5)';x.fillRect(ox-50*k,oy-50*k,100*k,100*k);x.restore();MUNDO.pinta(x,ox,oy,k,u,de);
 // encima del mundo de hoy, fina: la orilla de Jambudvipa
 x.strokeStyle='#35101A';x.lineWidth=2*u;x.setLineDash([9*u,6*u]);x.beginPath();x.arc(ox,oy,50*k,0,7);x.stroke();x.setLineDash([])}
function mapa(){const W=cv.clientWidth*min(2,devicePixelRatio||1);if(W<10)return;if(abs(cv.width-W)>1)cv.width=cv.height=round(W);const k=esca(),u=min(1.9,cv.width/cv.clientWidth)*(cv.clientWidth<520?.84:1),[ox,oy]=aP([0,0]);x.clearRect(0,0,cv.width,cv.height);
 const cir=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};terreno(x,ox,oy,k,u,est.c.p);cir(ox,oy,7.6*k,'#B87A18');cir(ox,oy,6.6*k,'#F4C430');
 // ciudades: de dia oscuras, de noche encendidas
 const noche=[];for(const c of C){const[a,b]=aP(c.s);if(a<-5||b<-5||a>cv.width+5||b>cv.height+5)continue;const r=(c.h>1500?2.5:c.h>400?1.9:1.3)*u*(.8+.2*z**.7);if(L.altura(ult.so,c.lat,c.lon)>-.8)cir(a,b,r*.7,'rgba(53,16,26,.5)');else noche.push([a,b,r])}for(const[a,b,r]of noche)cir(a,b,r*1.25,'rgba(53,16,26,.6)');for(const[a,b,r]of noche)cir(a,b,r*.8,'#FFF3A8');
 const oc=[],letra=(s,a,b,o={})=>{const t=(o.t||14)*u;x.font=`${o.g||400} ${t}px ${o.se?'"Cormorant Garamond",serif':'"Commissioner",sans-serif'}`;const w=x.measureText(s).width,c=[a-w/2-3*u,b-t*.85,a+w/2+3*u,b+t*.3];if(!o.si&&oc.some(q=>c[0]<q[2]&&c[2]>q[0]&&c[1]<q[3]&&c[3]>q[1]))return false;oc.push(c);x.textAlign='center';x.lineJoin='round';x.lineWidth=(o.b||3.5)*u;x.strokeStyle=o.f||'rgba(255,248,242,.85)';x.strokeText(s,a,b);x.fillStyle=o.c||'#35101A';x.fillText(s,a,b);return true};
 for(const[n,a,b]of T4){const[p,q]=aP([a,b]);x.fillStyle='#FFF8F2';x.strokeStyle='#35101A';x.lineWidth=1.6*u;x.beginPath();x.rect(p-5*u,q-5*u,10*u,10*u);x.fill();x.stroke();letra(n,p,q+(b>0?-12:22)*u,{t:16,se:1})}
 const[mx,my]=aP(est.c.s),choca=['so','lu'].some(k=>{const[a,b]=aP(L.sitio(ult[k].lat,ult[k].lon));return abs(a-mx)<(est.c.n.length*5.5+18)*u&&b-my<14*u&&my-b<50*u});
 cir(mx,my,9*u,'#FFF');cir(mx,my,6.5*u,'#A3123A');letra(est.c.n,mx,my+(choca?29:-15)*u,{t:18,g:600,si:1,c:'#FFF',f:'#A3123A',b:6});
 {const p=(k,c,n,t)=>{const[a,b]=aP(L.sitio(ult[k].lat,ult[k].lon));cir(a,b,(t+2)*u,'#35101A');cir(a,b,t*u,c);letra(n,a,b+(t+17)*u,{t:15,g:600})};p('lu','#FFF','Luna',13.2);p('so','#F58A1F','Sol',11)}
 0&&letra('Meru',ox,oy+5*u,{t:16,se:1,si:1,f:'rgba(0,0,0,0)'});for(const[n,a,b]of L.VAR){const[p,q]=aP([a,b]);letra(n,p,q+6*u,{t:19,se:1,f:'rgba(255,248,242,.65)'})}
 {const[p,q]=aP([0,-64]);letra('Mar de sal',p,q,{t:19,se:1,c:'#FFF8F2',f:'#1F6F8F'})}
 for(const o of MUNDO.nombres){const[p,q]=aP(o.s);for(const d of[0,26,-26,52,-52])if(letra(o.n,p,q+d*u,{t:17,g:600,c:'#FFF8F2',f:'#35101A',b:4}))break}
 let n=0;const tope=(z<1.6?24:z<3?40:64)*(cv.clientWidth<520?.6:1);for(const c of porTam){if(n>=tope)break;if(c===est.c)continue;const[a,b]=aP(c.s);if(a<24*u||b<18*u||a>cv.width-24*u||b>cv.height-8*u||hypot(a-cv.width/2,b-cv.height/2)>cv.width/2-20*u)continue;if(letra(c.n,a,b-6*u,{t:13}))n++}}
function textoMapa(){const c=est.c,r=L.region(...c.s),di=hypot(...c.s),m=n=>String(round(n)*8000).replace(/\B(?=(\d{3})+$)/g,' ');$('#lgT').textContent=c.n+' en Jambūdvīpa';
 $('#lgP').textContent=(r.mar?`Queda al sur del ecuador, fuera de la isla, donde los libros ponen el mar de sal.`:r.monte?`Queda en la cordillera ${r.n}, a ${m(di)} km del centro de Jambūdvīpa con las medidas de los libros.`:`Queda en ${r.n}, a ${m(di)} km del centro de Jambūdvīpa con las medidas de los libros.`)+` Coordenadas de hoy: ${punto(c)}. Los puntos encendidos son ciudades donde es de noche. El Sol y la Luna están dibujados sobre el lugar que tienen justo debajo. Toca una ciudad para elegirla.`}
const lim=()=>{const m=(BORDE+2)*(1-1/z),d=hypot(cx,cy);if(d>m){cx*=m/d;cy*=m/d}},centra=()=>{if(z>1){cx=est.c.s[0];cy=est.c.s[1]}lim();mapa()};
const acerca=(q,p)=>{const k0=esca(),[a,b]=p||[cv.width/2,cv.height/2],wx=cx+(a-cv.width/2)/k0,wy=cy-(b-cv.height/2)/k0;z=max(1,min(14,z*q));cv.style.touchAction=z>1?'none':'pan-y';const k1=esca();cx=wx-(a-cv.width/2)/k1;cy=wy+(b-cv.height/2)/k1;lim();mapa()};
$('#mas').onclick=()=>{if(z===1){z=2;cv.style.touchAction='none';centra()}else acerca(1.6)};$('#men').onclick=()=>acerca(1/1.6);
const ded=new Map();let mov=0,pin=0;const pq=e=>{const r=cv.getBoundingClientRect(),q=cv.width/r.width;return[(e.clientX-r.left)*q,(e.clientY-r.top)*q]};
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);ded.set(e.pointerId,pq(e));mov=0;pin=0};
cv.onpointermove=e=>{const a=ded.get(e.pointerId);if(!a)return;const b=pq(e);ded.set(e.pointerId,b);mov+=abs(b[0]-a[0])+abs(b[1]-a[1]);if(ded.size===2){const[p,q]=[...ded.values()],n=hypot(p[0]-q[0],p[1]-q[1]);if(pin)acerca(n/pin,[(p[0]+q[0])/2,(p[1]+q[1])/2]);pin=n}else if(z>1){cx-=(b[0]-a[0])/esca();cy+=(b[1]-a[1])/esca();lim();mapa()}};
cv.onpointerup=cv.onpointercancel=e=>{const a=ded.get(e.pointerId);ded.delete(e.pointerId);pin=0;if(e.type==='pointerup'&&a&&mov<8){let m=24*cv.width/cv.clientWidth,g;for(const c of C){const[p,q]=aP(c.s),d=hypot(p-a[0],q-a[1])-(c.h>1500?5:c.h>400?2:0);if(d<m){m=d;g=c}}if(g&&!document.body.classList.contains('fijo'))elige(g)}};
cv.addEventListener('wheel',e=>{if(z===1&&e.deltaY>0)return;e.preventDefault();acerca(Math.exp(-max(-120,min(120,e.deltaY))*.002),pq(e))},{passive:false});

// ------------------------------------------------ las cuatro vistas
const AYUDA={fuera:'Arrastra para dar la vuelta; con la rueda del ratón o dos dedos te acercas hacia donde señalas, y entonces arrastrar mueve la vista. Toca un astro para ir con él, o una estrella para saber su nakṣatra.',real:'Así está de verdad: el camino del Sol va inclinado unos 24° sobre el ecuador. El aro verde es el horizonte de tu ciudad.',dentro:'Estás de pie en la ciudad. Arrastra para mirar alrededor. El suelo tapa lo que aún no ha salido.'};
const suelta=b=>{if(!b)modoG(false);$('#gN').hidden=!b},modoG=b=>{if(c3)c3.gira(b);$('#gi').setAttribute('aria-pressed',b);$('#mo').setAttribute('aria-pressed',!b)};$('#gi').onclick=()=>modoG(true);$('#mo').onclick=()=>modoG(false);
// mientras la rueda del raton actua sobre el cielo, la pagina no se mueve
const raiz=document.documentElement;let qT=0;$('#caja').addEventListener('wheel',()=>{raiz.classList.add('quieta');clearTimeout(qT);qT=setTimeout(()=>raiz.classList.remove('quieta'),500)},{passive:true,capture:true});$('#caja').addEventListener('pointerleave',()=>{clearTimeout(qT);raiz.classList.remove('quieta')});
const ayuda=()=>{$('#ay').textContent=AYUDA[vista==='fuera'&&$('#i3').getAttribute('aria-pressed')==='true'?'real':vista]};
function abre3(){if(c3||tope3)return;try{c3=montaCielo3D({lienzo:$('#l3'),rotulos:$('#r3'),ciudades:C,terreno,quieto,pais,alTocar:o=>{if(o.suelto!==undefined){if(vista==='fuera')$('#v3').hidden=!o.suelto;suelta(o.suelto)}else if(o.nak!==undefined){fijo=true;eligeN(o.nak)}else{$('#v3').hidden=!o.foco&&!o.mundo&&!o.suelta;$('#w3').setAttribute('aria-pressed',!!o.mundo);if(o.foco){fijo=false;sigue=o.foco;eligeN(+$(`tr[data-k=${o.foco}]`).cells[2].firstChild.dataset.n)}}}});if(naks>=0)c3.elige(naks);window.__c3=c3;}catch(e){console.warn(e);tope3=true;$('#no3').hidden=false}}
function ve(k){const nuevo=!c3;if(k==='fuera'||k==='dentro'){abre3();if(tope3)k='cielo';}vista=k;const t3=k==='fuera'||k==='dentro';$('#tres').hidden=!t3;$('#cielo').hidden=k!=='cielo';$('#mapa').hidden=k!=='mapa';$('#nk').hidden=k==='mapa';for(const[b,q]of[['#tF','fuera'],['#tD','dentro'],['#tC','cielo'],['#tM','mapa']])$(b).setAttribute('aria-selected',q===k);$('#ay').hidden=!t3;$('#i3').hidden=$('#w3').hidden=k!=='fuera';if(t3){ayuda();$('#tres').setAttribute('aria-labelledby',k==='fuera'?'tF':'tD');c3.mira(k)}pinta();if(t3&&nuevo)c3.v.fuera.y=c3.lado()}
$('#tF').onclick=()=>ve('fuera');$('#tD').onclick=()=>ve('dentro');$('#tC').onclick=()=>ve('cielo');$('#tM').onclick=()=>ve('mapa');
$('#m3').onclick=()=>c3.zoom(1.3);$('#n3').onclick=()=>c3.zoom(1/1.3);$('#v3').onclick=()=>c3.todo();$('#w3').onclick=()=>c3.mundo();$('#i3').onclick=()=>{const b=$('#i3').getAttribute('aria-pressed')!=='true';$('#i3').setAttribute('aria-pressed',b);c3.inclina(b);ayuda()};
const obs=new ResizeObserver(()=>{if(vista==='mapa')mapa()});obs.observe(cv);document.fonts?.ready.then(()=>pinta());
const hot=window.claude?.hot;hot?.snapshot?.(()=>({c:[est.c.n,est.c.p],ms:est.ms,z:est.z,m:vista}));
const arranca=d=>{if(d?.c){const c=C.find(c=>c.n===d.c[0]&&c.p===d.c[1]);if(c)est={c,ms:d.ms,z:d.z}}ve(['fuera','dentro','cielo','mapa'].includes(d?.m)?d.m:'fuera')};
hot?.ready?hot.ready(arranca):arranca(hot?.data);
window.__cielo={get est(){return est},C,pon:(n,p,l)=>{const c=C.find(c=>c.n===n&&(!p||c.p===p));if(!c)return null;est.c=c;est.z='auto';if(l!=null)est.ms=L.aUTC(l,c.z,c.lon);pinta();return c},ve};
}
