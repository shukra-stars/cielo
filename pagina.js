/* La página «Cielo por niveles»: ciudad, fecha y hora, la tabla y las dos vistas. Buena parte viene de pagina.js de «Cielo de una fecha». */
{
const $=s=>document.querySelector(s),{PI,sin,cos,abs,floor,round,max,min,hypot}=Math,D=PI/180,L=LUGAR,v=L.v;
const SIG=['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'];
const AST=[['sol','Sol','#F58A1F'],['luna','Luna','#FFFFFF'],['mercurio','Mercurio','#A08C7A'],['venus','Venus','#F3DFA8'],['marte','Marte','#D9532C'],['jupiter','Júpiter','#DDA873'],['saturno','Saturno','#E9D49A'],['rahu','Rāhu','#2B2A5E'],['ketu','Ketu','#8A5F38']];
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ’'ʻ]/g,'').toLowerCase().trim(),dos=n=>String(n).padStart(2,'0');
const grad=g=>{const m=floor(g*60+1e-6);return floor(m/60)+'°'+dos(m%60)+'′'};
let nomP;try{nomP=new Intl.DisplayNames('es',{type:'region'})}catch(e){}
const pais=c=>{try{return nomP?nomP.of(c):c}catch(e){return c}};


// ------------------------------------------------ ciudades
const C=CIUDADES.filas.split('\n').map(l=>{const [n,p,a,o,z,h]=l.split('|');return{n,p,lat:+a,lon:+o,z:CIUDADES.husos[+z],h:+h,q:norm(n)}});
for(const c of C)if(!L.vale(c.z))c.z=c.z==='America/Coyhaique'?'America/Santiago':'sol';
const punto=c=>grad(abs(c.lat))+(c.lat<0?' S':' N')+', '+grad(abs(c.lon))+(c.lon<0?' O':' E');
let vista='niveles',c3=null,cN=null,tope3=false;for(const c of C)c.s=L.sitio(c.lat,c.lon);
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
function elige(c){const l=local();est.c=c;est.z='auto';est.ms=L.aUTC(l,zona(),c.lon);ciu.value=c.n+', '+pais(c.p);abre(false);try{localStorage.setItem('cielo-ciudad',JSON.stringify([c.n,c.p]))}catch(e){}pinta();if(c3)c3.haciaCiudad();if(cN)cN.haciaCiudad()}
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
// que el tiempo corra: por niveles, sin la vuelta de cada dia; en el plano, un dia entero
const bD=$('#dia'),vel=$('#vel'),rotD=()=>{bD.textContent=gira?'Parar':vista==='plano'?'Girar un día':'Mover el tiempo';bD.setAttribute('aria-pressed',!!gira);$('#velo').hidden=vista==='plano'};
const para=()=>{if(!gira)return;cancelAnimationFrame(gira.id);gira=null;rotD()};
bD.onclick=()=>{if(gira){para();pinta();return}const a=est.ms,pl=vista==='plano',T=quieto?1:24e3;let t0=null,tA;gira={id:0};rotD();const p=n=>{if(t0===null)t0=tA=n;if(pl){const k=min(1,(n-t0)/T);est.ms=a+k*864e5;if(k>=1)para()}else{est.ms+=min(60,n-tA)/1e3*vel.value*864e5;tA=n;if(est.ms>Date.UTC(2999,0,1))para()}if(gira&&n-uT<140)ponVista();else{uT=n;pinta()}if(gira)gira.id=requestAnimationFrame(p)};gira.id=requestAnimationFrame(p)};

// ------------------------------------------------ fichas
function eligeN(i){naks=i;if(c3)c3.elige(i);if(cN)cN.elige(i);const o=NAKS[i],a=i*40/3,b=a+40/3,s=floor(a/30+1e-9),t=floor((b-.01)/30);$('#nkT').textContent=o.n;$('#nkP').textContent=`Nakṣatra ${i+1} de 27: de ${grad(a-s*30)} de ${SIG[s]} a ${grad(b-t*30)} de ${SIG[t]}. Deidad: ${o.d}. Regente: ${o.r}. Tiene ${o.num} ${o.num===1?'estrella':'estrellas'} según Varāhamihira; hoy, según Burgess: ${o.e}.`}

const miles=n=>((n*=YOJANA)>=1000?floor(n/1000)+' '+String(n%1000).padStart(3,'0'):n)+' 000';
const botN=k=>{$('#arN').disabled=k==='dhruva';$('#abN').disabled=k==='mundo'};
function ficha(k){if(k==='mundo'){const e=est.c,r=L.region(...e.s);$('#nv').hidden=vista!=='niveles';$('#nvT').textContent=e.n+' en Jambūdvīpa';$('#nvP').textContent=(r.mar?'Queda al sur del ecuador, fuera de la isla, donde los libros ponen el mar de sal.':r.monte?`Queda en la cordillera ${r.n}.`:`Queda en ${r.n}.`)+` Coordenadas de hoy: ${punto(e)}.`;$('#nvF').textContent='Jambūdvīpa en el hemisferio norte: Sūrya Siddhānta 12.34–44; Siddhānta Śiromaṇi, Golādhyāya 3.17–31. Los países de hoy son diseño nuestro.';return}if(k==='dhruva'){$('#nv').hidden=vista!=='niveles';$('#nvT').textContent='Dhruva: a '+miles(1500)+' km';$('#nvP').textContent='Es la estrella polar. Está arriba del todo, sobre el eje del cielo, 800 000 km por encima de los Siete Sabios, que están a su vez 800 000 km sobre Saturno. No gira: es el poste alrededor del cual da vueltas todo el cielo.';$('#nvF').textContent='Viṣṇu Purāṇa 2.7.9–10. El Bhāgavata 5.23.1 lo pone mucho más alto: 10 400 000 km sobre los Siete Sabios.';return}const o=NIVELES.find(o=>o.k===k);$('#nv').hidden=!o||vista!=='niveles';if(!o)return;$('#nvT').textContent=o.n+': a '+miles(o.m)+' km';const at=o.as.filter(a=>a!=='rahu'&&a!=='ketu'&&CIELO.marcha(a,CIELO.deFecha(est.ms))<0);$('#nvP').textContent=`${o.as.length===1?'Está':'Están'} ${k==='rahu'?'':'a '}${o.de}. ${o.t}${at.length?' Ahora va hacia atrás: es uno de sus lazos.':''}`;$('#nvF').textContent=o.f+'.'}

// ------------------------------------------------ todo junto
const filas=$('#filas');for(const[k,n,c]of[['asc','Ascendente','#FF5A78'],...AST]){const r=filas.insertRow(),i=document.createElement('i'),re=document.createElement('span'),b=document.createElement('button');r.dataset.k=k;i.style.background=c;re.className='re';{const t=r.insertCell();if(k==='asc')t.append(i,n,re);else{const a=document.createElement('button');a.className='ir';a.title='Ir con '+n;a.append(n);a.onclick=()=>{const g=vista==='plano'?c3:cN;if(g){g.ve(k);$('#tabs').scrollIntoView({block:'nearest'})}};t.append(i,a,re)}}r.insertCell();r.insertCell().append(b);r.insertCell();b.onclick=()=>{fijo=true;eligeN(+b.dataset.n)}}

const mez=(a,b,t)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return'rgb('+p.map((x,i)=>round(x+(q[i]-x)*t))+')'};
const CIE=[[-18,'#121338','#1E2358'],[-7,'#2A2A66','#8A4A78'],[0,'#5B76B8','#F2A06A'],[10,'#5FA4DC','#CBE3EE'],[90,'#3E93DB','#A9D8F2']];
const cieloCol=h=>{let i=1;h=max(-18,min(90,h));while(h>CIE[i][0])i++;const a=CIE[i-1],b=CIE[i],t=(h-a[0])/(b[0]-a[0]);return[mez(a[1],b[1],t),mez(a[2],b[2],t)]};

function ponVista(q){q=q||L.lagna(est.ms,est.c.lat,est.c.lon);const b={ms:est.ms,lat:est.c.lat,lon:est.c.lon,s:est.c.s,n:est.c.n,p:est.c.p,asc:q.asc};if(vista==='plano'&&c3){const hs=L.altura(L.encima('sol',est.ms),est.c.lat,est.c.lon);c3.pon({...b,cielo:cieloCol(hs),oscuro:max(0,min(1,-hs/12))})}else if(vista==='niveles'&&cN)cN.pon({...b,corre:!!gira,sinLuna:!!gira&&+vel.value>40})}
function pinta(){const jd=CIELO.deFecha(est.ms),q=L.lagna(est.ms,est.c.lat,est.c.lon),L0={};for(const[k]of AST)L0[k]=v(CIELO.lon(k,jd)/D-23.857);const hs=L.altura(L.encima('sol',est.ms),est.c.lat,est.c.lon);
 const sA=floor(q.asc/30);for(const r of filas.rows){const k=r.dataset.k,l=k==='asc'?q.asc:L0[k],s=floor(l/30),n=floor(l*.075),b=r.cells[2].firstChild,at=k!=='asc'&&CIELO.marcha(k,jd)<0;r.cells[1].dataset.s=s;r.cells[1].textContent=SIG[s]+' '+grad(l-s*30);const re=r.cells[0].lastChild;re.textContent=at?'←':'';re.title=at?'Va hacia atrás':'';b.textContent=NAKS[n][innerWidth<431?'c':'n']+' '+(floor(l*.3)%4+1);b.dataset.n=n;r.cells[3].textContent=(s-sA+12)%12+1;if(k===sigue&&!fijo&&naks!==n)eligeN(n)}
 const d=ponFecha(),z=huso();zs.options[0].textContent=est.c.n+(est.z==='auto'?z.sol?' · la de su Sol':' · '+desf(z.min):'');zs.value=est.z;if(document.activeElement!==ciu)ciu.value=est.c.n+', '+pais(est.c.p);
 const dif=v(L0.luna-L0.sol),fase=['luna nueva','luna creciente','cuarto creciente','luna gibosa que crece','luna llena','luna gibosa que mengua','cuarto menguante','luna menguante'][floor((dif+22.5)/45)%8];
 const t=d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
 const tx=gira&&vista==='niveles'?t[0].toUpperCase()+t.slice(1)+'.'+(+vel.value>40?' A esta velocidad la Luna no se dibuja: da una vuelta cada tercio de segundo.':' El tiempo corre. ← es que va hacia atrás.'):t[0].toUpperCase()+t.slice(1)+'. '+(hs>-.8?'Es de día':hs>-18?'Es el crepúsculo':'Es de noche')+', con '+fase+(document.body.matches('.sin[data-pagina=inicio]')?'.':'. ← es que va hacia atrás.')+(d.getUTCFullYear()<1583?' Antes de 1583, la fecha va en el calendario de hoy.':'');if($('#res').textContent!==tx)$('#res').textContent=tx;
 ponVista(q);if(vista==='niveles'&&cN&&cN.foco)ficha(cN.foco)}
const BORDE=L.BORDE;const FR=[['#8FB35A',-50,-40],['#C79A58',-40,-29],['#D9BE55',-29,-18],['#A9C06A',18,29],['#CDA94A',29,40],['#E9CF78',40,50]];
function terreno(x,ox,oy,k,u,de){const aP=([a,b])=>[ox+a*k,oy-b*k],cir=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};cir(ox,oy,BORDE*k,'#1F6F8F');cir(ox,oy,53*k,'#4A9DB0');x.save();x.beginPath();x.arc(ox,oy,50*k,0,7);x.clip();
 const caja=(c,x0,y0,x1,y1)=>{const[a,b]=aP([x0,y1]),[d,e]=aP([x1,y0]);x.fillStyle=c;x.fillRect(a,b,d-a+1,e-b+1)};for(const[c,a,b]of FR)caja(c,-50,a,50,b);caja('#5C8F63',-50,-18,-18,18);caja('#7FA968',18,-18,50,18);caja('#DCC27A',-18,-18,18,18);
 x.fillStyle='rgba(52,132,160,.5)';x.fillRect(ox-50*k,oy-50*k,100*k,100*k);x.restore();MUNDO.pinta(x,ox,oy,k,u,de);
 // encima del mundo de hoy, fina: la orilla de Jambudvipa
 x.strokeStyle='#35101A';x.lineWidth=2*u;x.setLineDash([9*u,6*u]);x.beginPath();x.arc(ox,oy,50*k,0,7);x.stroke();x.setLineDash([])}

// ------------------------------------------------ las dos vistas
// mientras la rueda actua sobre el cielo, la pagina no se mueve
let qT=0;$('#caja').addEventListener('wheel',()=>{document.documentElement.classList.add('quieta');clearTimeout(qT);qT=setTimeout(()=>document.documentElement.classList.remove('quieta'),500)},{passive:true,capture:true});$('#caja').addEventListener('pointerleave',()=>{clearTimeout(qT);document.documentElement.classList.remove('quieta')});
const AYUDA={niveles:'Cada astro en su nivel, uno encima de otro; el número es su altura. Toca un nivel o un astro para verlo de cerca, con su camino. Lo brillante es lo que acaba de recorrer; lo blanco del camino, cuando va hacia atrás. Arrastra para dar la vuelta. La rueda del ratón o dos dedos acercan hacia donde señalas; ▲ y ▼ suben y bajan.',viaje:'Arrastra para mover la vista adonde quieras: arriba, abajo y a los lados. Con «Girar», o con el botón derecho del ratón, das la vuelta. «Ver todos» te devuelve al principio.',mundo:'El aro blanco marca tu ciudad, y tu país va en rosa. Acércate y salen más ciudades. Arrastra para mover el mapa.',cerca:'Su camino visto desde la Tierra, con los signos alrededor. La flecha dice hacia dónde va: blanca si avanza, naranja si va hacia atrás. Acércate y arrastra para recorrerlo.',escala:'Así quedan con sus alturas a escala. Rāhu casi toca al Sol: solo hay 80 000 km entre ellos. El ancho de los caminos no va a escala.',plano:'Arrastra para dar la vuelta; con la rueda del ratón o dos dedos te acercas hacia donde señalas, y entonces arrastrar mueve la vista. Toca un astro para ir con él, o una estrella para saber su nakṣatra.',real:'Así está de verdad: el camino del Sol va inclinado unos 24° sobre el ecuador. El aro verde es el horizonte de tu ciudad.'};
const puls=s=>$(s).getAttribute('aria-pressed')==='true',ayuda=()=>{$('#ay').textContent=AYUDA[vista==='plano'?puls('#i3')?'real':'plano':cN&&cN.foco==='mundo'?'mundo':cN&&cN.foco&&cN.foco!=='naks'?'cerca':!$('#tN').hidden&&!(cN&&cN.foco)?'viaje':puls('#eN')?'escala':'niveles']};
const falla=e=>{console.warn(e);tope3=true;$('#no3').hidden=false;$('#caja').hidden=true;$('#ay').hidden=true};
const sigo=k=>{if(k){fijo=false;sigue=k;eligeN(+$(`tr[data-k=${k}]`).cells[2].firstChild.dataset.n)}};
// de cerca, arrastrar mueve la vista; con «Girar», da la vuelta
const sueltas={},ponG=(k,b)=>{sueltas[k]=b;if(!b)modoG(false,k);$('#gN').hidden=!sueltas[vista]},modoG=(b,k=vista)=>{const g=k==='plano'?c3:cN;if(g)g.gira(b);if(k===vista){$('#gi').setAttribute('aria-pressed',b);$('#mo').setAttribute('aria-pressed',!b)}};$('#gi').onclick=()=>modoG(true);$('#mo').onclick=()=>modoG(false);
function abreN(){if(cN||tope3)return;try{cN=montaNiveles({lienzo:$('#lN'),rotulos:$('#rN'),terreno,quieto,ciudades:C,pais,alTocar:o=>{if(o.nak!==undefined){fijo=true;eligeN(o.nak);return}if(o.suelto!==undefined){$('#tN').hidden=!o.suelto;ponG('niveles',o.mueve);if(!o.suelto)$('#nv').hidden=true;ayuda();return}if(o.paso){botN(o.paso);ficha(o.paso);ayuda();return}$('#tN').hidden=!o.nivel;$('#eN').hidden=!!o.nivel;$('#mN').hidden=o.nivel==='mundo';botN(o.nivel);ficha(o.nivel);sigo(o.astro&&o.astro!=='rahu'&&o.astro!=='ketu'?o.astro:o.nivel==='naks'||o.nivel==='mundo'||!o.nivel?null:o.astro||NIVELES.find(q=>q.k===o.nivel).as[0]);ayuda()}});if(naks>=0)cN.elige(naks);window.__cN=cN}catch(e){falla(e)}}
function abreP(){if(c3||tope3)return;try{c3=montaCielo3D({lienzo:$('#l3'),rotulos:$('#r3'),ciudades:C,terreno,quieto,pais,alTocar:o=>{if(o.suelto!==undefined){$('#v3').hidden=!o.suelto;ponG('plano',o.suelto)}else if(o.nak!==undefined){fijo=true;eligeN(o.nak)}else{$('#v3').hidden=!o.foco&&!o.mundo&&!o.suelta;if($('#w3'))$('#w3').setAttribute('aria-pressed',!!o.mundo);sigo(o.foco)}}});if(naks>=0)c3.elige(naks);window.__c3=c3}catch(e){falla(e)}}
function ve(k){para();vista=k;const n=k==='niveles',nuevo=!c3;for(const[b,q]of[['#tV','niveles'],['#tP','plano']])$(b).setAttribute('aria-selected',q===k);$('#cN').hidden=!n;$('#cP').hidden=n;n?abreN():abreP();$('#caja').setAttribute('aria-labelledby',n?'tV':'tP');$('#nv').hidden=!n||!cN||!cN.foco;modoG(false);$('#gN').hidden=!sueltas[k];rotD();ayuda();pinta();if(!n&&nuevo&&c3)c3.v.fuera.y=c3.lado()}
$('#tV').onclick=()=>ve('niveles');$('#tP').onclick=()=>ve('plano');
$('#m3').onclick=()=>(vista==='plano'?c3:cN).zoom(1.3);$('#n3').onclick=()=>(vista==='plano'?c3:cN).zoom(1/1.3);$('#v3').onclick=()=>c3.todo();$('#w3').onclick=()=>c3.mundo();$('#i3').onclick=()=>{const b=!puls('#i3');$('#i3').setAttribute('aria-pressed',b);c3.inclina(b);ayuda()};
$('#tN').onclick=()=>cN.ve(null);$('#mN').onclick=()=>cN.ve('mundo');$('#arN').onclick=()=>cN.sube(1);$('#abN').onclick=()=>cN.sube(-1);$('#eN').onclick=()=>{const b=!puls('#eN');$('#eN').setAttribute('aria-pressed',b);cN.escala(b);ayuda()};
$('#tabs').onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const k=vista==='plano'?'niveles':'plano';ve(k);$(k==='plano'?'#tP':'#tV').focus()}};
document.fonts?.ready.then(()=>pinta());
const hot=window.claude?.hot;hot?.snapshot?.(()=>({c:[est.c.n,est.c.p],ms:est.ms,z:est.z,m:vista}));
const arranca=d=>{if(d?.c){const c=C.find(c=>c.n===d.c[0]&&c.p===d.c[1]);if(c)est={c,ms:d.ms,z:d.z}}ve(d?.m==='plano'||document.body.dataset.pagina==='inicio'?'plano':'niveles')};
hot?.ready?hot.ready(arranca):arranca(hot?.data);
window.__pag={get est(){return est},C,pon:(n,p,l)=>{const c=C.find(c=>c.n===n&&(!p||c.p===p));if(!c)return null;est.c=c;est.z='auto';if(l!=null)est.ms=L.aUTC(l,c.z,c.lon);pinta();return c},ve,get gira(){return!!gira}};
}
