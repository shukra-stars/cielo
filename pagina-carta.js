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
// «Mi carta»: la carta natal, los yogas y lo que dicen los textos. Va detrás del principio de pagina.js (ciudades, fecha y hora), que arma.py pone delante.
const X=LECTURAS,NOM=Object.fromEntries(AST.map(([k,n])=>[k,n])),COL=Object.fromEntries(AST.map(([k,,c])=>[k,c])),COR={sol:'So',luna:'Lu',mercurio:'Me',venus:'Ve',marte:'Ma',jupiter:'Jú',saturno:'Sa',rahu:'Rā',ketu:'Ke'};
const el=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k in e?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h.filter(x=>x!=null&&x!==''));return e},ref=r=>el('span',{className:'ref'},r),une=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' y '+a[a.length-1];
let norte=true,carta=null,lon0=null;const para=()=>{};
const EST={exaltado:'en exaltación',moolatrikona:'en su mūlatrikoṇa',propio:'en su signo',amigo:'en signo amigo',neutro:'en signo neutro',enemigo:'en signo enemigo',caido:'en caída'};
const GRU=[['mahapurusa','Grandes personas (Mahāpuruṣa)'],['raja','Mando y posición (Rāja)'],['riqueza','Riqueza y fortuna (Dhana)'],['casas','Yogas de las casas'],['saber','Saber'],['devocion','Devoción'],['lunar','Yogas de la Luna'],['solar','Yogas del Sol'],['viparita','Señores de las casas difíciles'],['parivartana','Señores que cambian de casa (Parivartana)'],['nabhasa','La figura de la carta (Nābhasa)']];
const YO=Object.fromEntries(X.yogas.map(y=>[y.id,y]));

function dibujo(c,lon){const W=360,NS='http://www.w3.org/2000/svg',s=(t,a,x)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e},g=s('svg',{viewBox:'0 0 360 360',role:'img','aria-label':'Carta natal. Los mismos datos están en la lista de planetas.'});g.append(s('rect',{x:1,y:1,width:358,height:358,rx:6,class:'cf'}));
 const pone=(x,y,ks,an)=>{const n=ks.length,por=n>4?3:n>2?2:n||1,fi=Math.ceil(n/por);ks.forEach((k,i)=>{const f=floor(i/por),en=min(por,n-f*por),px=x+(i%por-(en-1)/2)*27,py=y+(f-(fi-1)/2)*18+5,t=s('text',{x:px,y:py,class:'cp'},COR[k]+(c.re[k]&&k!=='rahu'&&k!=='ketu'?'←':''));t.append(s('title',{},`${NOM[k]}: ${SIG[c.s[k]]} ${grad(c.g[k])}`));g.append(t)})};
 if(norte&&c.L!=null){for(const d of['M0 0L360 360','M360 0L0 360','M180 0L360 180L180 360L0 180Z'])g.append(s('path',{d,class:'cl'}));
  const P=[[180,88,180,160],[90,38,90,76],[38,90,76,94],[92,180,160,184],[38,270,76,274],[90,325,90,292],[180,272,180,208],[270,325,270,292],[322,270,284,274],[268,180,200,184],[322,90,284,94],[270,38,270,76]];
  P.forEach(([x,y,a,b],i)=>{g.append(s('text',{x:a,y:b,class:'cn'},(c.L+i)%12+1));pone(x,y,c.ocupa(i+1))});g.append(s('text',{x:180,y:34,class:'ca'},'Asc'))}
 else{const Q=[[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1],[0,0]];for(let i=0;i<12;i++){const[a,b]=Q[i];g.append(s('rect',{x:a*90,y:b*90,width:90,height:90,class:'cl'}));g.append(s('text',{x:a*90+45,y:b*90+17,class:'cn'},SIG[i]));if(c.L===i)g.append(s('text',{x:a*90+45,y:b*90+83,class:'ca'},'Asc'));pone(a*90+45,b*90+46,CARTA.P9.filter(k=>c.s[k]===i))}}
 return g}

const donde=(c,k)=>`${NOM[k]} en ${SIG[c.s[k]]}`+(c.L!=null?`, casa ${c.casa(k)}`:'');
function tarjeta(c,y){const o=YO[y.id],[tema,tx,con]=LM.yoga[y.id],h=el('article',{className:'yo'}),
 tit=y.planeta?`${o.nombre}: ${NOM[y.planeta]}`:y.casas?`${o.nombre}: casas ${y.casas[0]} y ${y.casas[1]}`:o.nombre,
 ca=y.casas||(c.L!=null&&y.quien.length<7?[...new Set(y.quien.map(k=>c.casa(k)))].slice(0,3):[]),
 porque=y.quien.length>=7?'por cómo se reparten los siete planetas.':une((y.pares?y.pares.map(p=>p.map(k=>NOM[k]).join(' con ')):y.quien.map(k=>donde(c,k))))+'.';
 h.append(el('h4',{},tit,el('small',{},tema)),el('p',{className:'di'},tx));
 if(y.contrario)h.append(el('p',{},'En tu carta lo forman planetas exigentes: el mismo talento está, pero se gana con más esfuerzo y conviene usarlo con cuidado.'));
 if(y.matiz)h.append(el('p',{},y.quien.filter(k=>LM.yp[k]).map(k=>LM.yp[k]).join(' ')));
 if(ca.length)h.append(el('p',{},el('b',{},'Dónde lo notas: '),`en ${arA(ca)}.`));
 h.append(el('p',{},el('b',{},'Cómo aprovecharlo: '),con),el('p',{className:'po'},el('b',{},'Por qué lo tienes: '),porque),
  ant(el('p',{},o.es,' ',ref(o.ref)),y.matiz?el('p',{},...y.quien.filter(k=>X.yogas_planeta[k]).flatMap(k=>[`Por ${NOM[k]}: `,X.yogas_planeta[k].es,' ',ref(X.yogas_planeta[k].ref),' '])):null,el('p',{},'Regla: ',o.regla_es)));return h}
const lec=(t,e)=>e?.es?el('p',{},el('b',{},t+': '),e.es,' ',ref(e.ref),e.otro?.es?el('span',{className:'ot'},' Otro texto: ',e.otro.es,' ',ref(e.otro.ref)):null):null;

// lectura moderna y unida (lectura.js)
const LM=window.LECTURA;LM.nak.forEach((n,i)=>n.nombre=NAKS[i].n);
// «el Sol», «la Luna» y los demás sin artículo; y las áreas: largas si va una, cortas si van varias
const ar=k=>k==='sol'?'el Sol':k==='luna'?'la Luna':NOM[k],Ar=k=>ar(k).replace(/^./,x=>x.toUpperCase()),arA=a=>a.length===1?LM.casas[a[0]-1].a:une(a.map(n=>LM.corto[n-1])),arO=a=>a.length===1?LM.obj[a[0]]:une(a.map(x=>LM.objc[x]));
const ELN=['fuego','tierra','aire','agua'],tema=n=>LM.casa[n-1].split(':')[0].toLowerCase(),min1=s=>s.charAt(0).toLowerCase()+s.slice(1),fin=s=>s.replace(/[.\s]+$/,'');
const art=(t,...p)=>el('article',{className:'un'},el('h3',{},t),...p.filter(Boolean).map(x=>typeof x==='string'?el('p',{},x):x));
const ant=(...h)=>{h=h.filter(Boolean);return h.length?el('details',{className:'ant'},el('summary',{},'Lo que decían los textos antiguos'),...h):null};
const FUE=['exaltado','moolatrikona','propio'],DEB=['caido','enemigo'];
function unida(c,con){const o=[],P=['sol','luna','marte','mercurio','jupiter','venus','saturno'],cs=k=>c.casa(k),N=k=>LM.nak[c.nak(k)],hay=c.L!=null;
 // elemento que domina (ascendente y siete planetas)
 const cu=[0,0,0,0];for(const k of P)cu[c.s[k]%4]++;if(hay)cu[c.L%4]++;const em=cu.indexOf(Math.max(...cu)),em2=cu.filter(x=>x===cu[em]).length>1;
 const fu=P.filter(k=>FUE.includes(c.estado(k))),de=P.filter(k=>DEB.includes(c.estado(k))),qu=P.filter(k=>c.quema(k)),re=['mercurio','venus','marte','jupiter','saturno'].filter(k=>c.re[k]);
 const cc=hay?[...Array(12)].map((_,i)=>i+1).map(n=>[n,c.ocupa(n)]).filter(x=>x[1].length>=2).sort((a,b)=>b[1].length-a[1].length):[];
 const hoy=Date.now(),da=con?CARTA.dasas(lon0.luna,est.ms).find(d=>hoy>=d.de&&hoy<d.hasta):null,nl=N('luna');
 // en pocas palabras
 const r=[];if(hay)r.push(`Te muestras ${LM.signo[c.L]} (ascendente en ${SIG[c.L]}).`);r.push(`Por dentro sientes ${LM.signo[c.s.luna]}: tu Luna en ${nl.nombre} aporta ${min1(fin(nl.don))}.`);
 r.push(`El Sol, tu propósito, se expresa ${LM.signo[c.s.sol]}${hay?`, en la casa de ${tema(cs('sol'))}`:''}.`);
 if(!em2)r.push(LM.elem[ELN[em]]);if(cc.length)r.push(`Mucha de tu energía va a ${cc.slice(0,2).map(([n])=>tema(n)).join(' y a ')}.`);
 if(fu.length)r.push(`Tu mayor fuerza está en ${une(fu.map(ar))}.`);if(da)r.push(`Ahora vives el período de ${ar(da.k)}.`.replace('de el ','del '));
 o.push(el('article',{className:'un uno'},el('h3',{},'En pocas palabras'),el('p',{className:'di'},r.join(' '))));
 if(hay){const s=c.senor(1),e1=AST.map(([k])=>k).filter(k=>cs(k)===1);
  o.push(art(`Cómo te muestras: ascendente en ${SIG[c.L]}`,LM.asc[c.L],`Su planeta guía, ${ar(s)}, está en la casa ${cs(s)}, la de ${tema(cs(s))}: ${min1(LM.regente_asc[cs(s)-1])}`,e1.length?el('p',{},`En tu casa 1 está${e1.length>1?'n':''} ${une(e1.map(ar))}. `,...e1.map(k=>`${NOM[k]}: ${min1(LM.en_casa[k][0])} `)):null))}
 o.push(art(`Tu mundo emocional: Luna en ${SIG[c.s.luna]}, en ${nl.nombre}`,nl.luna,`${nl.nombre} (${fin(nl.deidad)}): ${nl.esencia}`,hay?`En la casa ${cs('luna')}: ${LM.en_casa.luna[cs('luna')-1]}`:null,LM.paksha[c.tithi.crece?'crece':'mengua']));
 const ns=N('sol');o.push(art(`Lo que te mueve: Sol en ${SIG[c.s.sol]}`,`${LM.planeta.sol.esencia}`,hay?`En la casa ${cs('sol')}: ${LM.en_casa.sol[cs('sol')-1]}`:null,`En ${ns.nombre}: ${ns.esencia}`));
 if(cc.length||!em2)o.push(art('Dónde se concentra tu energía',!em2?LM.elem[ELN[em]]:null,...cc.slice(0,3).map(([n,k])=>`Casa ${n}, ${tema(n)}, con ${une(k.map(ar))}: ${LM.casa[n-1].split(':').slice(1).join(':').trim()}`)));
 const y=c.yogas.filter(y=>YO[y.id]);if(fu.length||y.length)o.push(art('Tus fuerzas',...fu.map(k=>`${Ar(k)} en ${SIG[c.s[k]]}: ${min1(LM.planeta[k].don)} ${LM.dignidad[c.estado(k)]}`),y.length?`Se forman ${y.length} ${y.length===1?'yoga':'yogas'}, entre ellos ${une(y.slice(0,4).map(y=>YO[y.id].nombre))}: los ves más abajo.`:null));
 if(de.length||qu.length)o.push(art('Lo que conviene cuidar',...de.map(k=>`${Ar(k)} en ${SIG[c.s[k]]}: ${min1(LM.planeta[k].reto)} ${LM.dignidad[c.estado(k)]}`),...qu.map(k=>`${Ar(k)} ${LM.combusto}`)));
 if(re.length)o.push(art('Lo que madura con el tiempo: planetas retrógrados',LM.retro.general,...re.map(k=>`${NOM[k]} retrógrado: ${min1(LM.retro[k])}`)));
 if(hay)o.push(art(`El eje del destino: Rāhu en la casa ${cs('rahu')}, Ketu en la ${cs('ketu')}`,LM.nodos,`Rāhu, lo que toca desarrollar (${tema(cs('rahu'))}): ${LM.en_casa.rahu[cs('rahu')-1]}`,`Ketu, lo ya aprendido (${tema(cs('ketu'))}): ${LM.en_casa.ketu[cs('ketu')-1]}`));
 const sa=da&&CARTA.antar(da).find(z=>hoy>=z.de&&hoy<z.hasta);if(da)o.push(art(`La etapa que vives: período de ${ar(da.k)}`.replace('de el ','del '),LM.dasa[da.k],sa?`Dentro de él estás en el subperíodo ${sa.k==='sol'?'del Sol':'de '+ar(sa.k)}, hasta ${new Date(sa.hasta).toLocaleDateString('es',{month:'long',year:'numeric'})}. ${LM.antar[sa.k]}`:null,hay?`${Ar(da.k)} está en tu casa ${cs(da.k)}, la de ${tema(cs(da.k))}: lo de esa casa se vuelve protagonista.`:null,c.re[da.k]&&!['rahu','ketu'].includes(da.k)?LM.retro.dasa:null,LM.dasa.general));
 return o}
const par=(t,x)=>x?el('p',{},el('b',{},t+' '),x):null,K7=CARTA.P7;
// aspectos de un planeta: con quién va, qué mira y quién lo mira
function aspectos(c,k){const r=[],j=CARTA.P9.filter(x=>c.junto(k,x)),q=K7.filter(x=>c.mira(x,k));
 if(j.length)r.push(par('Va junto a',`${une(j.map(ar))}: ${une([k,...j].map(x=>LM.objc[x]))} trabajan a la vez: lo que mueve a una parte mueve a la otra.`));
 if(K7.includes(k)){if(c.L!=null)for(let n=1;n<=12;n++){if(!c.miraS(k,(c.L+n-1)%12))continue;const a=c.ocupa(n);r.push(par(`Mira tu casa ${n}${a.length?`, donde está${a.length>1?'n':''} ${une(a.map(ar))}`:''}:`,`${LM.mira[k]} ${LM.casas[n-1].a}${a.length?`. Alcanza también ${arO(a)}`:''}.`))}
  else{const a=CARTA.P9.filter(x=>c.mira(k,x));if(a.length)r.push(par(`Mira a ${une(a.map(ar))}:`,`${LM.mira[k]} ${arO(a)}.`))}}
 for(const x of q)r.push(par(`${k==='luna'?'La':'Lo'} mira ${ar(x)}:`,`${LM.mira[x]} ${LM.obj[k]}. ${LM.tono[x]}`));
 if(!q.length&&!j.length)r.push(el('p',{},`Ningún otro planeta ${k==='luna'?'la acompaña ni la':'lo acompaña ni lo'} mira: actúa con bastante independencia.`));
 if(!K7.includes(k))r.push(el('p',{className:'po'},'Rāhu y Ketu reciben miradas, pero los textos antiguos que leímos no dicen a quién miran ellos.'));
 return el('div',{className:'asp'},el('h4',{},'Sus aspectos'),...r)}
// nakṣatras: los de la Luna, el ascendente, el Sol y los demás, juntando los que comparten estrella
function naksatras(c,lon,asc){const l={...lon};if(asc!=null)l.asc=asc;const or=['luna','asc','sol','mercurio','venus','marte','jupiter','saturno','rahu','ketu'].filter(k=>l[k]!=null),g=new Map();
 for(const k of or){const n=floor(v(l[k])/(40/3));g.has(n)?g.get(n).push(k):g.set(n,[k])}const nm=k=>k==='asc'?'Ascendente':NOM[k],ob=k=>k==='asc'?LM.casas[0].a:LM.obj[k];
 return[...g].map(([n,ks],i)=>{const a=LM.nak[n],x=el('details',{},el('summary',{},el('b',{},a.nombre),' · '+une(ks.map(nm)),el('small',{},a.lema)),
  ...ks.map(k=>{const p=floor(v(l[k])/(10/3)),s=p%12;return el('p',{className:'di'},`${k==='asc'?'Tu ascendente':k==='luna'?'Tu Luna':'Tu '+NOM[k]} está aquí, en el pada ${p%4+1}: lo propio de esta estrella tiñe ${ob(k)}. Ese cuarto le suma un matiz de ${SIG[s]}: ${LM.signo[s]}.`)}),
  el('p',{className:'pal'},a.palabras.join(' · ')),par('Cómo se nota en ti:',a.persona),ks.includes('luna')?par('En tus emociones:',a.luna):null,par('En tus vínculos:',a.vinculos),par('En lo que haces:',a.trabajo),
  par('Su símbolo:',a.simbolo),par('Su deidad:',a.deidad),par('El relato:',a.relato),par('Qué enseña hoy:',a.ensena),par('Lo que conviene cuidar:',a.cuidar),par('Para cultivarla:',a.practica),
  el('p',{className:'po'},`Regente: ${NAKS[n].r}.`+(a.textos.length?` Textos antiguos que cita el libro para esta estrella: ${a.textos.join('; ')}.`:'')));x.open=i===0;return x})}
// casas: signo, quién la guía, quién está y quién la mira
function casa(c,n){const C=LM.casas[n-1],z=(c.L+n-1)%12,s=c.senor(n),m=c.casa(s),o=c.ocupa(n),q=K7.filter(k=>c.miraS(k,z));
 return el('details',{},el('summary',{},el('b',{},`${n}. ${C.t}`),` en ${SIG[z]}`,el('small',{},o.length?`Con ${une(o.map(ar))}`:C.q)),
  el('p',{className:'di'},C.x),par('Cómo lo vives tú:',`esta casa empieza en ${SIG[z]}, así que te acercas a ${C.a} ${LM.signo[z]}.`),
  par('Quién la guía:',`${ar(s)}, que está en tu casa ${m}, ${m===n?'esta misma. Lo que pase aquí depende sobre todo de ti y de lo que cultives en esta área.':`la de ${LM.casas[m-1].a}. Por eso, lo que ocurre en ${C.a} pasa mucho por ${LM.casas[m-1].v}.`} ${LM.guia[c.estado(s)]||''}`),
  ...o.map(k=>par(`${Ar(k)} vive aquí:`,LM.en_casa[k][n-1])),o.length?null:el('p',{},'No tienes planetas aquí. Es normal, hay más casas que planetas, y no quiere decir que falte nada: esta área se lee por el planeta que la guía.'),
  ...q.map(k=>par(`${Ar(k)} la mira:`,`${LM.mira[k]} ${C.a}. ${LM.tono[k]}`)),el('p',{className:'po'},el('b',{},'Una pregunta para ti: '),C.q))}
// kārakas y ārūḍhas (carta.js): qué papel hace cada astro y qué imagen da cada casa
function karakas(c){return c.karakas().map(([k,g],i)=>{const[sg,nm,t,x,de]=LM.karaka[i],n=c.casa(k),w=el('details',{},el('summary',{},el('b',{},`${nm} (${sg})`),` · ${NOM[k]}`,el('small',{},t)),el('p',{className:'di'},x),
  par('En tu carta:',`${ar(k)}, en ${SIG[c.s[k]]} y en tu casa ${n}. ${Ar(k)} habla de ${LM.obj[k]}, y eso es lo que tiñe ${de}. Se nota sobre todo en ${LM.casas[n-1].a}.`),i===0?el('p',{},LM.ak[k]):null,el('p',{className:'po'},k==='rahu'?`Le faltan ${grad(g)} para el final del signo, contando hacia atrás.`:`Ha avanzado ${grad(g)} en su signo.`));w.open=i===0;return w})}
function arudhas(c){const PQ={exaltado:'porque está en exaltación',acompanado:'porque tiene más planetas a su lado',signo:'porque está en un signo más firme',lejos:'porque está más lejos, contando desde ahí',casa:'porque el otro está en ese mismo signo, y entonces se cuenta hasta el que está fuera'};return[1,12,2,3,4,5,6,7,8,9,10,11].map((n,i)=>{const[nm,t,x]=LM.aru[n-1],z=c.aru(n),h=(z-c.L+12)%12+1,o=CARTA.P9.filter(k=>c.s[k]===z),dr=c.dosReg((c.L+n-1)%12),z2=dr?c.aru(n,dr.otro):z,w=el('details',{},el('summary',{},el('b',{},nm),` en ${SIG[z]}`,el('small',{},t)),
  el('p',{className:'di'},x),par('La imagen que llega:',`tiene el aire de ${SIG[z]}, ${LM.signo[z]}.`),par('Dónde se nota:',`cae en tu casa ${h}, así que se deja ver en ${LM.casas[h-1].a}.`),...o.map(k=>par(`Con ${ar(k)} ahí:`,LM.arup[k]+'.')),
  z2!==z?el('p',{className:'po'},`${SIG[(c.L+n-1)%12]} tiene dos regentes, ${NOM[dr.k]} y ${NOM[dr.otro]}. En tu carta contamos con ${NOM[dr.k]}, ${PQ[dr.por]}. Los programas que cuentan con ${NOM[dr.otro]} lo ponen en ${SIG[z2]}.`):null);w.open=i===0;return w})}
// ¿cambiaría el ascendente de signo o de nakṣatra con muy pocos minutos más o menos?
function limite(){const M=3,de=ms=>{const a=L.lagna(ms,est.c.lat,est.c.lon).asc;return[floor(a/30),floor(a/(40/3))]},[s0,n0]=de(est.ms);for(let m=1;m<=M;m++)for(const d of[1,-1]){const[s,n]=de(est.ms+d*m*6e4);if(s!==s0||n!==n0)return`Tu ascendente está muy cerca de un límite: con ${m} ${m===1?'minuto':'minutos'} ${d>0?'más':'menos'} pasaría de ${s!==s0?SIG[s0]:NAKS[n0].n} a ${s!==s0?SIG[s]:NAKS[n].n}. Comprueba la hora y la ciudad de nacimiento.`}return''}
// antardaśā: qué trae cada subperíodo dentro de su período
function sub(c,d,a){const P=CARTA.P7,t=[LM.antar[a.k]],n=c.casa(a.k),R=c.rige(a.k),x=((c.s[a.k]-c.s[d.k]+12)%12)+1;
 t.push(a.k===d.k?LM.rel.mismo:P.includes(a.k)&&P.includes(d.k)?LM.rel[CARTA.AMI[d.k].includes(a.k)?'amigo':CARTA.ENE[d.k].includes(a.k)?'enemigo':'neutro']:'',a.k===d.k?'':[5,9].includes(x)?LM.dist.ayuda:[6,8,12].includes(x)?LM.dist.ajuste:'');
 const h=[...new Set([n,...R])];return[el('p',{},t.filter(Boolean).join(' ')),el('p',{className:'po'},`En tu carta, ${ar(a.k)} mueve sobre todo ${arA(h)}.`)]}

function pinta(){const jd=CIELO.deFecha(est.ms),lon={},con=!window.Datos?.mio||Datos.mio.sabe_hora;for(const[k]of AST)lon[k]=v(CIELO.lon(k,jd)/D-23.857);const q=L.lagna(est.ms,est.c.lat,est.c.lon);ponFecha();if(document.activeElement!==ciu)ciu.value=est.c.n+', '+pais(est.c.p);
 lon0=lon;const c=carta=CARTA.hace(lon,con?q.asc:null);c.re={};for(const[k]of AST)c.re[k]=CIELO.marcha(k,jd)<0;if(!window.Datos?.mio||document.body.dataset.cielo!=='mio'||!document.body.classList.contains('fijo')){$('#carta').hidden=true;window.__carta=carta=null;for(const i of['dib','lista','unL','yoN','yoL','yoX','luT','plL','caL','peL','peA','naL','kaL','arL','par','lim'])$('#'+i).replaceChildren();return}$('#carta').hidden=false;window.__carta={c,lon,asc:con?q.asc:null};
 // sin hora: ¿cambia la Luna de nakṣatra o de signo ese día?
 const nl=ms=>floor(v(CIELO.lon('luna',CIELO.deFecha(ms))/D-23.857)/(40/3)),n0=con?0:nl(est.ms-432e5),n1=con?0:nl(est.ms+432e5),duda=!con&&n0!==n1,sg=(k,ms)=>floor(v(CIELO.lon(k,CIELO.deFecha(ms))/D-23.857)/30),mud=con?[]:AST.filter(([k])=>k!=='ketu'&&sg(k,est.ms-432e5)!==sg(k,est.ms+432e5)).map(([k])=>NOM[k]);
 $('#dib').replaceChildren(dibujo(c,lon));$('#nor').hidden=$('#sur').hidden=c.L==null;$('#nor').setAttribute('aria-pressed',norte);$('#sur').setAttribute('aria-pressed',!norte);
 $('#lista').replaceChildren(...(con?[['asc']]:[]).concat(AST).map(([k])=>{const l=k==='asc'?q.asc:lon[k],n=floor(l/(40/3));return el('tr',{},el('td',{},k==='asc'?'Ascendente':NOM[k]+(c.re[k]&&k!=='rahu'&&k!=='ketu'?' ←':'')),el('td',{},SIG[floor(l/30)]+' '+grad(l%30)),el('td',{},NAKS[n].n+' '+(floor(l*.3)%4+1)),el('td',{},k==='asc'?'1':c.L==null?'—':String(c.casa(k))))}));
 {const h=huso().min,a=Math.abs(round(h));$('#par').textContent=`Calculada para ${est.c.n}, ${pais(est.c.p)}${con?`, ${Datos.mio.hora}, hora UTC${h<0?'−':'+'}${floor(a/60)}${a%60?':'+dos(a%60):''}`:', sin hora conocida'}.`;const t=con?limite():'';$('#lim').textContent=t;$('#lim').hidden=!t}
 for(const i of['karakas','aKa','arudhas','aAr'])$('#'+i).hidden=!con;$('#kaL').replaceChildren(...con?karakas(c):[]);$('#arL').replaceChildren(...con?arudhas(c):[]);
 $('#unL').replaceChildren(...unida(c,con));
 // yogas
 const G=GRU.map(([g,t])=>[t,c.yogas.filter(y=>YO[y.id]&&YO[y.id].grupo===g)]).filter(x=>x[1].length),n=c.yogas.length;$('#yoN').textContent=`En tu carta se forman ${n} ${n===1?'yoga':'yogas'} de los ${X.yogas.length} que buscamos.`+(con?'':' Sin la hora solo se pueden mirar los que dependen de la Luna y del Sol.')+(mud.length?` Ese día ${mud.length>1?'cambiaron':'cambió'} de signo ${une(mud)}: lo que dependa de ${mud.length>1?'ellos':'ese astro'} puede variar.`:'');
 $('#yoL').replaceChildren(...G.map(([t,a])=>el('section',{},el('h3',{},t),el('div',{className:'rej'},...a.map(y=>tarjeta(c,y))))));const ya=new Set(c.yogas.map(y=>y.id));$('#yoX').textContent=X.yogas.filter(y=>!ya.has(y.id)&&(con||!y.necesita_hora)&&!(y.id==='kesari'&&ya.has('gajakesari'))).map(y=>y.nombre).join(', ')+'.';
 // Luna y tithi
 const nk=c.nak('luna'),T=c.tithi,te=X.tithi.lista.find(t=>t.n===T.clave);$('#luT').replaceChildren(...[
  el('article',{className:'yo'},el('h4',{},`Tu Luna en ${SIG[c.s.luna]}`,el('small',{},'Cómo sientes')),el('p',{className:'di'},LM.luna[c.s.luna]),con?par(`En tu casa ${c.casa('luna')}:`,LM.en_casa.luna[c.casa('luna')-1]):null,aspectos(c,'luna')),
  el('article',{className:'yo'},el('h4',{},`En la estrella ${NAKS[nk].n}`,el('small',{},LM.nak[nk].lema)),duda?el('p',{className:'oj'},`Sin la hora no es seguro: ese día la Luna pasó de ${NAKS[n0].n} a ${NAKS[n1].n}.`):null,el('p',{className:'di'},LM.nak[nk].luna),el('p',{},LM.nak[nk].persona),par('Lo que conviene cuidar:',LM.nak[nk].cuidar),el('p',{className:'po'},`Pada ${c.pada('luna')}. Más abajo, en «Tus nakṣatras», están su símbolo y su relato.`),ant(el('p',{},X.luna_nak[nk].es,' ',ref(X.luna_nak[nk].ref)))),
  el('article',{className:'yo'},el('h4',{},`Tithi: ${te.nombre}`,el('small',{},'La Luna del día en que naciste')),!con?el('p',{className:'oj'},'Sin la hora, el tithi puede ser el de al lado.'):null,el('p',{},`El tithi es el día lunar: mide cuánto se ha separado la Luna del Sol. El tuyo es el ${T.n} de 30. Habla de cómo se entienden lo que quieres y lo que sientes, y de tu manera de relacionarte.`),el('p',{className:'di'},LM.tithi[T.clave]),el('p',{},LM.tithi_l[T.clave][0]),par('En tus vínculos:',LM.tithi_l[T.clave][1]),par('La quincena:',LM.paksha[T.crece?'crece':'mengua']),par('Para aprovecharlo:',LM.tithi_l[T.clave][2]),el('p',{className:'po'},LM.grupo[te.grupo]||''),ant(te.es?el('p',{},te.es,' Deidad: ',te.deidad,'. ',ref(te.ref)):null))]);
 $('#naL').replaceChildren(...naksatras(c,lon,con?q.asc:null));
 // planetas
 const as=con?el('details',{},el('summary',{},el('b',{},'Ascendente'),` en ${SIG[c.L]}`),el('p',{className:'di'},LM.asc[c.L]),ant(lec('En este signo',X.ascendente[c.L]))):null;
 $('#plL').replaceChildren(...[as,...AST.map(([k])=>{const e=c.estado(k),nod=k==='rahu'||k==='ketu',i=el('i');i.style.background=COL[k];return el('details',{},el('summary',{},i,el('b',{},NOM[k]),` en ${SIG[c.s[k]]}`+(c.L!=null?`, casa ${c.casa(k)}`:''),el('small',{},[EST[e],c.re[k]&&!nod?'va hacia atrás':'',c.quema(k)?'muy cerca del Sol, en combustión':''].filter(Boolean).join(' · '))),el('p',{className:'di'},LM.planeta[k].esencia),el('p',{},`En ${SIG[c.s[k]]} se expresa ${LM.signo[c.s[k]]}.`,LM.dignidad[e]?' '+LM.dignidad[e]:''),c.L!=null?el('p',{},el('b',{},`En la casa ${c.casa(k)}, ${tema(c.casa(k))}: `),LM.en_casa[k][c.casa(k)-1]):null,el('p',{},el('b',{},`En la estrella ${LM.nak[c.nak(k)].nombre}: `),LM.nak[c.nak(k)].esencia),aspectos(c,k),c.re[k]&&!nod?el('p',{},el('b',{},'Retrógrado: '),LM.retro[k]):null,c.quema(k)?el('p',{},el('b',{},'Cerca del Sol: '),LM.combusto):null,el('p',{className:'po'},el('b',{},'Su don: '),LM.planeta[k].don,' ',el('b',{},'Lo que conviene cuidar: '),LM.planeta[k].reto),ant(nod?el('p',{className:'no'},`Los libros antiguos que leímos no dicen qué da ${NOM[k]} en cada signo.`):lec('En este signo',X.signo[k][c.s[k]]),c.L!=null?lec('En esta casa',X.casa[k][c.casa(k)-1]):null),c.L!=null&&!nod?el('p',{className:'po'},`Guía tu${c.rige(k).length>1?'s casas':' casa'} ${une(c.rige(k).map(String))}: ${arA(c.rige(k))}.`):null)})].filter(Boolean));
 // casas
 $('#casas').hidden=$('#aCa').hidden=c.L==null;if(c.L!=null)$('#caL').replaceChildren(...Array.from({length:12},(_,i)=>casa(c,i+1)));
 // períodos
 $('#peN').hidden=con;$('#peL').hidden=!con;$('#peA').textContent='';if(con){const hoy=Date.now(),f=ms=>new Date(ms).toLocaleDateString('es',{month:'short',year:'numeric'}),ed=ms=>max(0,floor((ms-est.ms)/(365.2425*864e5)));$('#peL').replaceChildren(...CARTA.dasas(lon.luna,est.ms).filter(d=>ed(d.de)<120).map(d=>{const o=X.dasa.planetas[d.k],a=hoy>=d.de&&hoy<d.hasta,ca=c.casa(d.k),e=c.estado(d.k),b=ca===1||['exaltado','propio','moolatrikona','amigo'].includes(e),m=[6,8,12].includes(ca)||['caido','enemigo'].includes(e),pq=`${Ar(d.k)} está ${e?EST[e]+' y ':''}en la casa ${ca}`;
  const x=el('details',{className:a?'ah':''},el('summary',{},el('b',{},NOM[d.k]),` ${f(d.de)} – ${f(d.hasta)}`,el('small',{},`${a?'Ahora · ':''}de los ${ed(d.de)} a los ${ed(d.hasta)} años`)),el('p',{className:'di'},LM.dasa[d.k]),el('p',{},b&&!m?`${pq}: una etapa que fluye.`:m&&!b?`${pq}: una etapa que pide más cuidado y paciencia.`:b&&m?`${pq}: trae facilidades y también algún reto.`:`${pq}: una etapa de tono mixto.`),ant(el('p',{},ref(X.dasa.general.ref)),m&&!b?null:lec('Lo favorable',o.bueno),b&&!m?null:lec('Lo que pide cuidado',o.dificil)));const su=CARTA.antar(d).filter(z=>z.hasta>est.ms&&ed(z.de)<120),ya=su.find(z=>hoy>=z.de&&hoy<z.hasta);
  x.append(el('h4',{},'Sus subperíodos (antardaśā)'),...su.map(z=>{const w=el('details',{className:'an'+(z===ya?' aq':'')},el('summary',{},el('b',{},`${NOM[d.k]} y ${NOM[z.k]}`),` ${f(max(z.de,est.ms))} – ${f(z.hasta)}`,z===ya?el('small',{},'Ahora'):null),...sub(c,d,z));w.open=z===ya;return w}));
  x.open=a;if(a)$('#peA').textContent=`Ahora estás en el período de ${ar(d.k)}, hasta ${f(d.hasta)}${ya?`, y dentro de él en el subperíodo de ${ar(ya.k)}, hasta ${f(ya.hasta)}`:''}.`.replaceAll('de el ','del ');return x}))}}
$('#nor').onclick=()=>{norte=true;pinta()};$('#sur').onclick=()=>{norte=false;pinta()};addEventListener('cielo-datos',()=>pinta());
$('#fuM').replaceChildren(...LM.fuentes.map(f=>el('li',{},f)));$('#fuL').replaceChildren(...Object.entries(X.fuentes).map(([k,f])=>el('li',{},el('b',{},k),`: ${f.titulo}. Traducción de ${f.traductor}, ${f.anio}. `,el('a',{href:f.url},'Ver el libro'))));
pinta();window.__pag={get est(){return est},C,pon:(n,p,l)=>{const c=C.find(c=>c.n===n&&(!p||c.p===p));if(!c)return null;est.c=c;est.z='auto';if(l!=null)est.ms=L.aUTC(l,c.z,c.lon);pinta();return c}};
}
