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
const el=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k in e?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h.filter(x=>x!=null&&x!=='').map(x=>typeof x==='string'?x.replace(/(^|\s)(de|a) el (?=\S)/g,(m,p,q)=>`${p}${q==='de'?'del':'al'} `):x));return e},ref=r=>el('span',{className:'ref'},r),une=a=>a.length<2?a[0]||'':a.slice(0,-1).join(', ')+' y '+a[a.length-1];
let norte=true,sigl=true,carta=null,lon0=null;const para=()=>{};
const EST={exaltado:'en exaltación',moolatrikona:'en su mūlatrikoṇa',propio:'en su signo',amigo:'en signo amigo',neutro:'en signo neutro',enemigo:'en signo enemigo',caido:'en caída'};
const GRU=[['mahapurusa','Grandes personas (Mahāpuruṣa)'],['raja','Mando y posición (Rāja)'],['riqueza','Riqueza y fortuna (Dhana)'],['casas','Yogas de las casas'],['saber','Saber'],['devocion','Devoción'],['lunar','Yogas de la Luna'],['solar','Yogas del Sol'],['viparita','Señores de las casas difíciles'],['parivartana','Señores que cambian de casa (Parivartana)'],['nabhasa','La figura de la carta (Nābhasa)']];
const YO=Object.fromEntries(X.yogas.map(y=>[y.id,y]));

const s=(t,a,x)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',t);for(const k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;return e},CUA=[[1,0],[2,0],[3,0],[3,1],[3,2],[3,3],[2,3],[1,3],[0,3],[0,2],[0,1],[0,0]];
const sarU=n=>n===1?'AL':n===12?'UL':'A'+n,esR=(c,k)=>c.re[k]&&k!=='rahu'&&k!=='ketu',marR=()=>{const e=el('span',{className:'rt',title:'Retrógrado: va hacia atrás'},'R');e.setAttribute('role','img');e.setAttribute('aria-label','retrógrado');return e};
// las doce casas del estilo del norte (esquinas) y dónde va el número del signo; el dibujo mide 360 x 440
const NOR=[[[180,0],[270,110],[180,220],[90,110]],[[0,0],[180,0],[90,110]],[[0,0],[90,110],[0,220]],[[0,220],[90,110],[180,220],[90,330]],[[0,220],[90,330],[0,440]],[[0,440],[90,330],[180,440]],[[180,220],[270,330],[180,440],[90,330]],[[180,440],[270,330],[360,440]],[[360,440],[270,330],[360,220]],[[180,220],[270,110],[360,220],[270,330]],[[360,220],[270,110],[360,0]],[[180,0],[360,0],[270,110]]],NUM=[[180,204],[90,92],[72,114],[162,224],[72,334],[90,354],[180,244],[270,354],[288,334],[198,224],[288,114],[270,92]];
const ANC={sol:20,luna:19,marte:25,mercurio:25,jupiter:15,venus:20,saturno:19,rahu:20,ketu:19};
// qué va en un signo: ascendente, planetas (con R y kāraka) y siglas; w es el ancho que ocupa
function fichas(c,i){const K=sigl&&c.L!=null?Object.fromEntries(c.karakas().map(([k],j)=>[k,LM.karaka[j]])):{},r=[];if(c.L===i)r.push({t:'a',x:'Asc',w:27,d:`Ascendente: ${SIG[i]}`});
 for(const k of CARTA.P9)if(c.s[k]===i){const q=K[k],R=esR(c,k);r.push({t:'p',x:COR[k],R,k:q?.[0],a:ANC[k],w:ANC[k]+(R?15:0)+(q?3+q[0].length*7.4:0),d:`${NOM[k]}${R?', retrógrado':''}${q?', '+q[1]:''}: ${SIG[i]} ${grad(c.g[k])}`})}
 if(sigl&&c.L!=null){for(const[a,l]of c.esp)if(floor(l/30)===i)r.push({t:'s',x:a,w:a.length*8.2,d:`${LM.lag.find(q=>q[0]===a)[1]}: ${SIG[i]} ${grad(l%30)}`});for(const n of[1,12,2,3,4,5,6,7,8,9,10,11])if(c.aru(n)===i)r.push({t:'s',x:sarU(n),w:sarU(n).length*8.2,d:LM.aru[n-1][1]})}return r}
// coloca las fichas en filas dentro de una figura, sin pisar el número; si no caben, las encoge
function coloca(g,F,pol,y0,y1,num){if(!F.length)return;const ext=y=>{const x=[];for(let a=0;a<pol.length;a++){const[p,q]=[pol[a],pol[(a+1)%pol.length]];if((p[1]<=y&&q[1]>=y)||(q[1]<=y&&p[1]>=y))p[1]===q[1]?x.push(p[0],q[0]):x.push(p[0]+(q[0]-p[0])*(y-p[1])/(q[1]-p[1]))}return x.length?[min(...x),max(...x)]:[0,0]},cy=pol.reduce((a,p)=>a+p[1],0)/pol.length,G=9,ord=[F,[...F.filter(f=>f.t==='s'),...F.filter(f=>f.t!=='s')]];
 for(let z=1;z>.45;z-=.06){let me=null;const h=17*z;for(const[io,O]of ord.entries())for(let y=y0;y+h<=y1;y+=2){const fi=[];let i=0,Y=y;while(i<O.length&&Y+h<=y1){const A=ext(Y+1),B=ext(Y+h-1);let l=max(A[0],B[0])+5,r=min(A[1],B[1])-5;if(num&&Y<num[1]+3&&Y+h>num[1]-11){const a=num[0]-10,b=num[0]+10;a-l>r-b?r=min(r,a):l=max(l,b)}let w=0,n=0;while(i+n<O.length&&w+(n?G*z:0)+O[i+n].w*z<=r-l){w+=(n?G*z:0)+O[i+n].w*z;n++}if(n){fi.push({Y,l,r,w,f:O.slice(i,i+n)});i+=n}else if(fi.length)break;Y+=h}
   if(i<O.length||!fi.length)continue;const no=abs((fi[0].Y+fi.at(-1).Y+h)/2-cy)+fi.length*6+io*8;if(!me||no<me.no)me={no,fi}}
  if(!me)continue;for(const{Y,l,r,w,f}of me.fi){let x=(l+r-w)/2;const by=Y+h*.76;for(const q of f){const t=s('g',{class:'fi'});t.append(s('title',{},q.d),s('text',{x,y:by,class:{a:'ca',p:'cp',s:'cs'}[q.t],style:`font-size:${({a:13,p:15,s:12})[q.t]*z}px`},q.x));let X=x+(q.a||0)*z;if(q.R){t.append(s('circle',{cx:X+6*z,cy:by-5*z,r:5.6*z,class:'cr'}),s('text',{x:X+6*z,y:by-2*z,class:'cR',style:`font-size:${8.5*z}px`},'R'));X+=15*z}if(q.k)t.append(s('text',{x:X+2*z,y:by,class:'ck',style:`font-size:${11*z}px`},q.k));g.append(t);x+=(q.w+G)*z}}return}}
function dibujo(c){const g=s('svg',{viewBox:'0 0 360 440',role:'img','aria-label':'Carta natal. Los mismos datos están en la lista de planetas'+(sigl&&c.L!=null?' y en «Qué quiere decir cada sigla».':'.')});g.append(s('rect',{x:1,y:1,width:358,height:438,rx:6,class:'cf'}));
 if(norte&&c.L!=null){for(const d of['M0 0L360 440','M360 0L0 440','M180 0L360 220L180 440L0 220Z'])g.append(s('path',{d,class:'cl'}));NOR.forEach((p,i)=>{const z=(c.L+i)%12,q=NUM[i],ys=p.map(v=>v[1]);g.append(s('text',{x:q[0],y:q[1],class:'cn'},z+1));coloca(g,fichas(c,z),p,min(...ys)+3,max(...ys)-3,q)})}
 else for(let i=0;i<12;i++){const X=CUA[i][0]*90,Y=CUA[i][1]*110;g.append(s('rect',{x:X,y:Y,width:90,height:110,class:'cl'}),s('text',{x:X+45,y:Y+16,class:'cn'},(c.L==null?'':(i-c.L+12)%12+1+' ')+SIG[i]));coloca(g,fichas(c,i),[[X,Y+20],[X+90,Y+20],[X+90,Y+108],[X,Y+108]],Y+22,Y+107)}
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
// aspectos de un planeta: con quién va, qué casas mira y quién lo mira. Textos: textos_regentes.txt (@M) y textos_miran.txt
function aspectos(c,k){const r=[],j=P9O.filter(x=>c.junto(k,x)),q=K7O.filter(x=>c.mira(x,k)),I=P9O.indexOf(k);
 if(j.length)r.push(par('Con quién va:',`${une(j.map(ar))}, en el mismo signo. Se explica en «Planetas unidos».`));
 if(K7.includes(k)){if(c.L!=null){const h=[...Array(12)].map((_,i)=>i+1).filter(n=>c.miraS(k,(c.L+n-1)%12));r.push(par('Adónde mira.',h.map(n=>`Casa ${n}: ${LM.ca['M'+n][K7O.indexOf(k)].replace(/^(El|La) /,x=>x.toLowerCase())}`).join(' ')))}const a=P9O.filter(x=>c.mira(k,x)&&LM.mi[k][P9O.indexOf(x)]!=='–');if(a.length&&c.L==null)r.push(par('A quién mira:',une(a.map(ar))+'.'))}
 for(const x of q)r.push(par(`${k==='luna'?'La':'Lo'} mira ${ar(x)}.`,LM.mi[x][I]));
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
// casas: en qué signo empieza, dónde está su guía, quién vive en ella y quién la mira. Textos: textos_casas.txt, textos_regentes.txt y textos_planetas_casa.txt
function casa(c,n){const C=LM.casas[n-1],z=(c.L+n-1)%12,g=c.senor(n),o=c.ocupa(n),q=K7O.filter(k=>c.miraS(k,z));
 return el('details',{},el('summary',{},el('b',{},`${n}. ${C.t}`),` en ${SIG[z]}`,el('small',{},o.length?`Con ${une(o.map(ar))}`:C.q)),
  el('p',{},C.x),el('p',{className:'di'},el('b',{},`Empieza en ${SIG[z]}. `),LM.ca['C'+n][z]),
  par(`La guía ${ar(g)}.`,`${LM.ca['R'+n][c.casa(g)-1]} ${LM.guia[c.estado(g)]||''}`),
  ...o.map(k=>par(`${Ar(k)} vive aquí.`,LM.pl['H'+k][n-1])),
  o.length>1?el('p',{className:'po'},`Hay ${o.length} planetas juntos: cómo se mezclan está en «Planetas unidos».`):o.length?null:el('p',{},'No tienes planetas aquí. Es normal, hay más casas que planetas, y no quiere decir que falte nada: esta área se lee por su guía y por quien la mira.'),
  q.length?par('Quién la mira.',q.map(k=>LM.ca['M'+n][K7O.indexOf(k)]).join(' ')):null,el('p',{className:'po'},el('b',{},'Una pregunta para ti: '),C.q))}
// planetas en el mismo signo: cada pareja y, si son tres o más, el conjunto (BJ 14.5: con más de dos, se combinan las parejas)
const NUMS=['','','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
function unidos(c,lon){const gr=[...Array(12)].map((_,z)=>[z,P9O.filter(k=>c.s[k]===z)]).filter(x=>x[1].length>1).sort((a,b)=>b[1].length-a[1].length);
 return gr.map(([z,ks],gi)=>{const n=c.L==null?null:(z-c.L+12)%12+1,es=ks.length>2,li=ks.find(k=>FUE.includes(c.estado(k))),g=CARTA.SR[z],pa=ks.flatMap((a,i)=>ks.slice(i+1).map(b=>[a,b])).filter(([a,b])=>LM.un[a+'-'+b]),BJ=pa.filter(([a,b])=>LM.un[a+'-'+b][2]);
  const w=el('details',{},el('summary',{},el('b',{},une(ks.map(k=>NOM[k]))),` en ${SIG[z]}`+(n?`, casa ${n}`:''),el('small',{},es?`Estelio: ${NUMS[ks.length]} planetas juntos`:LM.un[pa[0].join('-')][0])),
   ...(es?[n?el('p',{className:'di'},el('b',{},`Tanta fuerza en tu casa ${n}. `),LM.es.casa[n-1]):null,par(`El tono lo pone ${SIG[z]}.`,LM.es.signo[z]),
    par('Quién lleva la voz:',li?`${ar(li)}, que está ${EST[c.estado(li)]}. Cuando no sepas por dónde empezar, empieza por ${LM.obj[li]}.`:ks.includes(g)?`${ar(g)}, que guía este signo.`:`${ar(g)}, que guía este signo${n?` desde tu casa ${c.casa(g)}`:` desde ${SIG[c.s[g]]}`}. Los planetas juntos dependen de cómo cuides ${LM.obj[g]}.`)]:[]),
   ...pa.flatMap(([a,b])=>{const[t,x]=LM.un[a+'-'+b],d=abs(c.g[a]-c.g[b]),gu=d<1&&[a,b].every(k=>['mercurio','venus','marte','jupiter','saturno'].includes(k)),nod=[a,b].some(k=>k==='rahu'||k==='ketu');return[es?el('h4',{},`${NOM[a]} y ${NOM[b]}: ${min1(t)}`):null,el('p',{className:es?'':'di'},x),
    el('p',{className:'po'},`Los separan ${grad(d)}. `+(gu?'Es menos de un grado: los textos lo llaman guerra de planetas. Compiten por el mismo sitio, y uno puede tapar al otro por temporadas.':d<5?'Están muy cerca: se nota mucho.':d>15?'Están en el mismo signo pero lejos: se nota más suave.':'Se nota con claridad.'))]}),
   ks.filter(k=>K7.includes(k)).length>3?par('Cuatro o más juntos:','los textos hablan aquí de personas que en algún momento dejan lo mundano para buscar algo más hondo. Hoy puede ser un retiro, una vocación o una etapa de vida más sencilla.'):null,
   BJ.length?ant(...BJ.map(([a,b])=>el('p',{},el('b',{},`${NOM[a]} y ${NOM[b]}: `),LM.un[a+'-'+b][2],' ',ref('BJ 14.1–5'))),es?el('p',{},'Con más de dos, el texto pide combinar lo que dice cada pareja. ',ref('BJ 14.5')):null):null);w.open=gi===0;return w})}
// retrógrados: qué es, qué trae cada uno, en qué casa y qué casas guía. Textos: textos_retro.txt
function retros(c){return['mercurio','venus','marte','jupiter','saturno'].filter(k=>c.re[k]).map((k,i)=>{const Q=LM.re[k],n=c.casa(k),e=c.estado(k),w=el('details',{},el('summary',{},el('b',{},NOM[k]),' ',marR(),` en ${SIG[c.s[k]]}`+(n?`, casa ${n}`:''),el('small',{},`Vuelve sobre ${LM.obj[k]}`)),
  el('p',{className:'di'},Q[0]),n?par(`En tu casa ${n}.`,Q[n]):null,n?par('Lo que se revisa más:',`guía tu${c.rige(k).length>1?'s casas':' casa'} ${une(c.rige(k).map(String))}, así que ${arA(c.rige(k))} también piden una segunda mirada antes de quedar a tu gusto.`):null,
  DEB.includes(e)?el('p',{},`Está ${EST[e]}, donde le cuesta más, y aun así los textos dicen que ir hacia atrás le da fuerza: lo difícil se vuelve oficio.`):FUE.includes(e)?el('p',{},`Además está ${EST[e]}: tiene fuerza por partida doble.`):null,
  ant(el('p',{},'Un planeta que va hacia atrás da efectos parecidos a los de su exaltación, aunque esté en un signo enemigo o en caída. ',ref('PD 9.20')),el('p',{},'Mercurio, Venus, Marte, Júpiter y Saturno son fuertes cuando van hacia atrás. ',ref('PD 4.2–4'))));w.open=i===0;return w})}
// kārakas y ārūḍhas (carta.js): qué papel hace cada astro y qué imagen da cada casa
const K7O=['sol','luna','marte','mercurio','jupiter','venus','saturno'],P8=['sol','luna','marte','mercurio','jupiter','venus','saturno','rahu'],P9O=[...P8,'ketu'];
// cada kāraka: el astro en ese papel, su casa, su signo y fuerza, con qué otros papeles se junta y quién lo mira. Textos en textos_karakas.txt
function karakas(c){const T8=c.karakas(),de8=Object.fromEntries(T8.map(([k],i)=>[k,i]));return T8.map(([k,g],i)=>{const[sg,nm,t,x]=LM.karaka[i],n=c.casa(k),Q=LM.kk[sg],e=c.estado(k),j=T8.filter(([q])=>q!==k&&c.s[q]===c.s[k]).map(([q])=>q),m=K7.filter(q=>q!==k&&c.mira(q,k)),
  w=el('details',{},el('summary',{},el('b',{},`${nm} (${sg})`),` · ${NOM[k]}`,el('small',{},t)),el('p',{},x),
  el('p',{className:'di'},el('b',{},`Con ${ar(k)} en este papel. `),Q[P8.indexOf(k)]),par(`En tu casa ${n}.`,Q[7+n]),
  par(`En ${SIG[c.s[k]]}`,`lo vives ${LM.signo[c.s[k]]}.${FUE.includes(e)?' '+Q[20]:DEB.includes(e)?' '+Q[21]:''}`),
  ...j.map(q=>{const sq=LM.karaka[de8[q]][0];return par(`Va junto ${q==='sol'?'al Sol':'a '+ar(q)} (${sq}).`,LM.cru[`${sg}-${sq}`]||LM.cru[`${sq}-${sg}`])}),
  m.length?el('p',{},el('b',{},'Quién lo mira. '),m.map(q=>LM.mk[sg][K7O.indexOf(q)]).join(' ')):null,
  i===0?par('Con los años:',`en la carta navāṃśa, que muestra cómo madura cada cosa, cae en ${SIG[c.navamsa(k)]}. A ese signo lo llaman Kārakāṃśa: esta lección madura ${LM.signo[c.navamsa(k)]}.`):null,
  i===7&&k==='rahu'?el('p',{},el('b',{},`Si se cuentan solo siete, sin Rāhu, la pareja la señala ${ar(T8[6][0])}`),`, el planeta con menos grados (${grad(T8[6][1])} de ${SIG[c.s[T8[6][0]]]}, casa ${c.casa(T8[6][0])}). `,Q[P8.indexOf(T8[6][0])]):null,
  el('p',{className:'po'},k==='rahu'?`Está en el grado ${grad(c.g.rahu)}, pero va hacia atrás: contado desde el final del signo, ha avanzado ${grad(g)}.`:`Ha avanzado ${grad(g)} en su signo.`));w.open=i===0||i===7;return w})}
// reglas propias del AL y del UL: ganancias y gastos desde el AL, AL con A7, y lo que sostiene el compromiso
function reglas(c,n){const A=(z,s)=>(z+s)%12,hay=z=>CARTA.P9.filter(k=>c.s[k]===z),ven=z=>K7.filter(k=>c.miraS(k,z)&&c.s[k]!==z),al=c.aru(1),r=[];
 const modo=ks=>{const b=ks.some(k=>c.ben(k)),m=ks.some(k=>!c.ben(k));return b&&m?'mezcla de buen trato y esfuerzo, con algo de competencia':b?'buen trato, conocimiento y apoyo de otros':'esfuerzo, carácter y competencia'},GAS={sol:'cuidar tu posición',luna:'atender a otros',marte:'prisas y discusiones',mercurio:'trámites, cursos y pequeñas compras',jupiter:'ayudar, dar y pagar lo que toca',venus:'gustos y apariencia',saturno:'deberes y cargas que no siempre son tuyas',rahu:'cosas que deslumbran',ketu:'dar sin llevar la cuenta'},SUS={sol:'el respeto mutuo',luna:'la ternura',marte:'la franqueza',mercurio:'la conversación',jupiter:'los valores compartidos y la buena fe',venus:'el cariño y el disfrute',saturno:'la lealtad',rahu:'la curiosidad',ketu:'el espacio propio'},PRU={sol:'el orgullo',luna:'los cambios de ánimo',marte:'las discusiones en caliente',mercurio:'los malentendidos',saturno:'la frialdad o el exceso de deberes',rahu:'las expectativas desmedidas y lo que deslumbra fuera',ketu:'la distancia'},sitio=(z,q,h,v)=>h.length?`en ${SIG[z]}, ${q}, ${li(h,v)}`:`a ${SIG[z]}, ${q}, ${li(h,v)}`,li=(h,v)=>[h.length?`está${h.length>1?'n':''} ${une(h.map(ar))}`:'',v.length?`lo mira${v.length>1?'n':''} ${une(v.map(ar))}`:''].filter(Boolean).join(' y ');
 if(n===1){const g=A(al,10),u=A(al,11),h=hay(g),v=ven(g),h2=hay(u),v2=ven(u),a7=c.aru(7),d=A(a7-al+12,0)+1;
  r.push(el('p',{},el('b',{},'Lo que tu imagen te trae: '),h.length+v.length?`${sitio(g,'el signo 11 desde tu AL',h,v)}. Tu fama puede traerte ingresos, sobre todo por ${modo([...h,...v])}.`:`en ${SIG[g]}, el signo 11 desde tu AL, no hay astros ni miradas. Tu imagen por sí sola no trae ingresos: llegan por lo que haces y pides.`,' ',ref('BPHS 29.8–15')));
  r.push(el('p',{},el('b',{},'Lo que cuesta mantenerla: '),h2.length+v2.length?`${sitio(u,'el signo 12',h2,v2)}. Sostener esa imagen tiene un gasto: se te va en ${une([...h2,...v2].map(k=>GAS[k]))}. Ponle un tope.`:`en ${SIG[u]}, el signo 12, no hay astros ni miradas: te sale barato ser como te ven.`,' ',ref('BPHS 29.12–21')));
  r.push(el('p',{},el('b',{},'Tu imagen y tu pareja: '),`tu A7 está en ${SIG[a7]}, `,d===1?'en el mismo signo que tu AL. A ti y a tu pareja los ven casi como una sola cosa.':[3,4,5,7,9,10,11].includes(d)?`a ${d} signos de tu AL, contando los dos. Es una distancia de acuerdo: la pareja y los socios favorecen cómo te ven, y al revés.`:d===2?'en el signo siguiente a tu AL. De esa distancia el texto no dice nada: la pareja y tu imagen son vecinas, cada una con su ritmo.':`a ${d} signos de tu AL, contando los dos. Es una distancia de roce: lo que la gente espera de ti y lo que pide la pareja no siempre coinciden, y conviene hablarlo.`,' ',ref('BPHS 29.30–37')))}
 if(n===12){const z=c.aru(12),h=hay(z),v=ven(z),t=[...h,...v],s=A(z,1),h2=hay(s),v2=ven(s),t2=[...h2,...v2],b=t2.filter(k=>c.ben(k)),m=t2.filter(k=>!c.ben(k));
  r.push(el('p',{},el('b',{},'Quién lo toca: '),!t.length?'ningún astro está ahí ni lo mira: este compromiso depende casi por entero de lo que decidan ustedes.':`${li(h,v)}. `+(t.some(k=>c.ben(k))?`El apoyo de ${une(t.filter(k=>c.ben(k)).map(ar))} favorece un vínculo con cariño y buena voluntad.${t.some(k=>!c.ben(k))?` Pide cuidado con ${une(t.filter(k=>!c.ben(k)).map(k=>PRU[k]))}.`:''}`:`El compromiso se trabaja: la dificultad es ${une(t.map(k=>PRU[k]))}, y la fuerza, ${une(t.map(k=>SUS[k]))}. Gana mucho con acuerdos claros.`),' ',ref('BPHS 30.1–6')));
  r.push(el('p',{},el('b',{},'Lo que lo sostiene en el tiempo: '),`se mira el signo siguiente, ${SIG[s]}. `,!t2.length?`No hay astros ahí ni miradas, así que cuenta su guía, ${ar(c.senor(A(s-c.L+12,0)+1))}: ${LM.guia[c.estado(c.senor(A(s-c.L+12,0)+1))]}`:(b.length?`${li(h2,v2).replace(/^./,x=>x.toUpperCase())}. Lo que más ayuda a que dure: ${une(b.map(k=>SUS[k]))}.`:`${li(h2,v2).replace(/^./,x=>x.toUpperCase())}.`)+(m.length?` Lo que pone a prueba la relación: ${une(m.map(k=>PRU[k]))}.`:''),' ',ref('BPHS 30.7–15')))}
 return r}
function arudhas(c){const PQ={exaltado:'porque está en exaltación',acompanado:'porque tiene más planetas a su lado',signo:'porque está en un signo más firme',lejos:'porque está más lejos, contando desde ahí',casa:'porque el otro está en ese mismo signo, y entonces se cuenta hasta el que está fuera'};return[1,12,2,3,4,5,6,7,8,9,10,11].map((n,i)=>{const[nm,t,x]=LM.aru[n-1],Q=LM.ap[n],z=c.aru(n),h=(z-c.L+12)%12+1,d=(h-n+12)%12+1,o=P9O.filter(k=>c.s[k]===z),r=c.senor(h),dr=c.dosReg((c.L+n-1)%12),z2=dr?c.aru(n,dr.otro):z,w=el('details',{},el('summary',{},el('b',{},nm),` en ${SIG[z]}`,el('small',{},t)),
  el('p',{},x),el('p',{className:'di'},el('b',{},`En ${SIG[z]}. `),Q[z]),...o.map(k=>el('p',{},Q[12+P9O.indexOf(k)])),
  o.length?null:par('Quién sostiene esta imagen:',`no hay astros ahí, así que la lleva su guía, ${ar(r)}, desde tu casa ${c.casa(r)}. Crece cuando cuidas ${LM.casas[c.casa(r)-1].a}.`),
  par('¿Se parece a la realidad?',`Va de tu casa ${n} a tu casa ${h}: lo que la gente sabe de ${LM.corto[n-1]} lo ve en ${LM.corto[h-1]}. ${LM.di[d]}`),...reglas(c,n),
  z2!==z?el('p',{className:'po'},`${SIG[(c.L+n-1)%12]} tiene dos regentes, ${NOM[dr.k]} y ${NOM[dr.otro]}. En tu carta contamos con ${NOM[dr.k]}, ${PQ[dr.por]}. Los programas que cuentan con ${NOM[dr.otro]} lo ponen en ${SIG[z2]}.`):null);w.open=i===0;return w})}
// ascendentes especiales. HL: el Sol al amanecer más medio grado por minuto (BPHS 5.4-5). SL: el ascendente más la parte del nakṣatra que la Luna ya anduvo, sobre 360°
function amanece(ms,la,lo){const h=t=>L.altura(L.encima('sol',t),la,lo)+.833,P=6e5;for(let t=ms;t>ms-936e5;t-=P)if(h(t)>=0&&h(t-P)<0){let a=t-P,b=t;while(b-a>500){const m=(a+b)/2;h(m)>=0?b=m:a=m}return b}return null}
function especiales(lon,asc){const t=amanece(est.ms,est.c.lat,est.c.lon),r=[];if(t!=null)r.push(['HL',v(CIELO.lon('sol',CIELO.deFecha(t))/D-23.857+(est.ms-t)/12e4)]);r.push(['SL',v(asc+lon.luna%(40/3)*27)]);return r}
function lagnas(c){return c.esp.map(([sg,l],i)=>{const[,nm,t,x,rf]=LM.lag.find(q=>q[0]===sg),z=floor(l/30),h=(z-c.L+12)%12+1,o=CARTA.P9.filter(k=>c.s[k]===z),r=c.senor(h),w=el('details',{},el('summary',{},el('b',{},`${nm} (${sg})`),` en ${SIG[z]}`,el('small',{},t)),el('p',{className:'di'},x,rf?' ':'',rf?ref(rf):null),
  par('En tu carta:',`${grad(l%30)} de ${SIG[z]}, casa ${h}. ${LM.hl[sg][h-1]} ${sg==='HL'?'Te sale mejor':'La actitud que ayuda: actuar'} ${LM.signo[z]}.`),par('Quién lo guía:',`${ar(r)}, desde tu casa ${c.casa(r)}. ${LM.guia[c.estado(r)]}`),o.length?par('Quién está ahí:',`${une(o.map(ar))}. ${sg==='HL'?'Para ganarte la vida cuentas con':'Para prosperar te apoyas en'} ${une(o.map(k=>LM.objc[k]))}.`):null,
  rf?null:el('p',{className:'po'},'No aparece en los libros antiguos que leímos. Lo usan astrólogos de la línea de Jaimini y muchos programas.'));w.open=i===0;return w})}
// qué quiere decir cada sigla, con dónde cae en esta carta
function glosario(c){const fila=(a,b,d)=>el('tr',{},el('td',{},el('b',{},a)),el('td',{},b),el('td',{},d)),gr=(t,f)=>[el('h4',{},t),el('table',{},el('tbody',{},...f))];return[
 ...gr('Kārakas: el papel de cada astro',c.karakas().map(([k],i)=>{const q=LM.karaka[i],ot={AmK:'Am',PK:'PuK'}[q[0]];return fila(q[0],`${q[1]}. ${q[2]}.${ot?` En otros programas, ${ot}.`:''}`,`${NOM[k]}, ${SIG[c.s[k]]}`)})),
 ...gr('Ārūḍhas: la imagen de cada casa',[1,12,2,3,4,5,6,7,8,9,10,11].map(n=>fila(sarU(n),`${n===1?'Ārūḍha Lagna. ':n===12?'Upapada. ':''}${LM.aru[n-1][1]} (casa ${n}).`,SIG[c.aru(n)]))),
 ...gr('Ascendentes especiales',c.esp.map(([a,l])=>{const q=LM.lag.find(x=>x[0]===a);return fila(a,`${q[1]}. ${q[2]}.`,`${SIG[floor(l/30)]} ${grad(l%30)}`)}))]}
// ¿cambiaría el ascendente de signo o de nakṣatra con muy pocos minutos más o menos?
function limite(){const M=3,de=ms=>{const a=L.lagna(ms,est.c.lat,est.c.lon).asc;return[floor(a/30),floor(a/(40/3))]},[s0,n0]=de(est.ms);for(let m=1;m<=M;m++)for(const d of[1,-1]){const[s,n]=de(est.ms+d*m*6e4);if(s!==s0||n!==n0)return`Tu ascendente está muy cerca de un límite: con ${m} ${m===1?'minuto':'minutos'} ${d>0?'más':'menos'} pasaría de ${s!==s0?SIG[s0]:NAKS[n0].n} a ${s!==s0?SIG[s]:NAKS[n].n}. Comprueba la hora y la ciudad de nacimiento.`}return''}
// antardaśā: qué trae cada subperíodo dentro de su período
function sub(c,d,a){const P=CARTA.P7,t=[LM.antar[a.k]],n=c.casa(a.k),R=c.rige(a.k),x=((c.s[a.k]-c.s[d.k]+12)%12)+1;
 t.push(a.k===d.k?LM.rel.mismo:P.includes(a.k)&&P.includes(d.k)?LM.rel[CARTA.AMI[d.k].includes(a.k)?'amigo':CARTA.ENE[d.k].includes(a.k)?'enemigo':'neutro']:'',a.k===d.k?'':[5,9].includes(x)?LM.dist.ayuda:[6,8,12].includes(x)?LM.dist.ajuste:'');
 const h=[...new Set([n,...R])];return[el('p',{},t.filter(Boolean).join(' ')),el('p',{className:'po'},`En tu carta, ${ar(a.k)} mueve sobre todo ${arA(h)}.`)]}

function pinta(){const jd=CIELO.deFecha(est.ms),lon={},con=!window.Datos?.mio||Datos.mio.sabe_hora;for(const[k]of AST)lon[k]=v(CIELO.lon(k,jd)/D-23.857);const q=L.lagna(est.ms,est.c.lat,est.c.lon);ponFecha();if(document.activeElement!==ciu)ciu.value=est.c.n+', '+pais(est.c.p);
 lon0=lon;const c=carta=CARTA.hace(lon,con?q.asc:null);c.re={};for(const[k]of AST)c.re[k]=CIELO.marcha(k,jd)<0;if(!window.Datos?.mio||document.body.dataset.cielo!=='mio'||!document.body.classList.contains('fijo')){$('#carta').hidden=true;window.__carta=carta=null;for(const i of['dib','lista','unL','yoN','yoL','yoX','luT','plL','caL','peL','peA','naL','kaL','arL','laL','siL','uoL','rtL','par','lim'])$('#'+i).replaceChildren();return}$('#carta').hidden=false;c.esp=[];window.__carta={c,lon,asc:con?q.asc:null};
 // sin hora: ¿cambia la Luna de nakṣatra o de signo ese día?
 const nl=ms=>floor(v(CIELO.lon('luna',CIELO.deFecha(ms))/D-23.857)/(40/3)),n0=con?0:nl(est.ms-432e5),n1=con?0:nl(est.ms+432e5),duda=!con&&n0!==n1,sg=(k,ms)=>floor(v(CIELO.lon(k,CIELO.deFecha(ms))/D-23.857)/30),mud=con?[]:AST.filter(([k])=>k!=='ketu'&&sg(k,est.ms-432e5)!==sg(k,est.ms+432e5)).map(([k])=>NOM[k]);
 if(con)c.esp=especiales(lon,q.asc);$('#dib').replaceChildren(dibujo(c));$('#nor').hidden=$('#sur').hidden=$('#sgL').hidden=$('#leS').hidden=c.L==null;if(!sigl)$('#leS').hidden=true;$('#nor').setAttribute('aria-pressed',norte);$('#sur').setAttribute('aria-pressed',!norte);$('#sgl').checked=sigl;
 $('#lista').replaceChildren(...(con?[['asc']]:[]).concat(AST).map(([k])=>{const l=k==='asc'?q.asc:lon[k],n=floor(l/(40/3));return el('tr',{},el('td',{},k==='asc'?'Ascendente':NOM[k],...(k!=='asc'&&esR(c,k)?[' ',marR()]:[])),el('td',{},SIG[floor(l/30)]+' '+grad(l%30)),el('td',{},NAKS[n].n+' '+(floor(l*.3)%4+1)),el('td',{},k==='asc'?'1':c.L==null?'—':String(c.casa(k))))}));
 {const h=huso().min,a=Math.abs(round(h));$('#par').textContent=`Calculada para ${est.c.n}, ${pais(est.c.p)}${con?`, ${Datos.mio.hora}, hora UTC${h<0?'−':'+'}${floor(a/60)}${a%60?':'+dos(a%60):''}`:', sin hora conocida'}.`;const t=con?limite():'';$('#lim').textContent=t;$('#lim').hidden=!t}
 for(const i of['karakas','aKa','arudhas','aAr','lagnas','aLa','sig'])$('#'+i).hidden=!con;$('#kaL').replaceChildren(...con?karakas(c):[]);$('#arL').replaceChildren(...con?arudhas(c):[]);$('#laL').replaceChildren(...con?lagnas(c):[]);$('#siL').replaceChildren(...con?glosario(c):[]);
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
 $('#plL').replaceChildren(...[as,...AST.map(([k])=>{const e=c.estado(k),nod=k==='rahu'||k==='ketu',i=el('i');i.style.background=COL[k];return el('details',{},el('summary',{},i,el('b',{},NOM[k]),...(esR(c,k)?[' ',marR()]:[]),` en ${SIG[c.s[k]]}`+(c.L!=null?`, casa ${c.casa(k)}`:''),el('small',{},[EST[e],c.re[k]&&!nod?'retrógrado':'',c.quema(k)?'muy cerca del Sol, en combustión':''].filter(Boolean).join(' · '))),el('p',{},LM.planeta[k].esencia),el('p',{className:'di'},el('b',{},`En ${SIG[c.s[k]]}. `),k==='luna'?LM.luna[c.s.luna]:LM.pl['S'+k][c.s[k]]),['amigo','enemigo'].includes(e)?el('p',{},LM.dignidad[e]):null,c.L!=null?el('p',{},el('b',{},`En tu casa ${c.casa(k)}, ${tema(c.casa(k))}. `),LM.pl['H'+k][c.casa(k)-1]):null,el('p',{},el('b',{},`En la estrella ${LM.nak[c.nak(k)].nombre}: `),LM.nak[c.nak(k)].esencia),aspectos(c,k),c.re[k]&&!nod?el('p',{},el('b',{},'Retrógrado: '),LM.retro[k],' Lo explicamos en «Planetas retrógrados».'):null,c.quema(k)?el('p',{},el('b',{},'Cerca del Sol: '),LM.combusto):null,el('p',{className:'po'},el('b',{},'Su don: '),LM.planeta[k].don,' ',el('b',{},'Lo que conviene cuidar: '),LM.planeta[k].reto),ant(nod?el('p',{className:'no'},`Los libros antiguos que leímos no dicen qué da ${NOM[k]} en cada signo.`):lec('En este signo',X.signo[k][c.s[k]]),c.L!=null?lec('En esta casa',X.casa[k][c.casa(k)-1]):null),c.L!=null&&!nod?el('p',{className:'po'},`Guía tu${c.rige(k).length>1?'s casas':' casa'} ${une(c.rige(k).map(String))}: ${arA(c.rige(k))}.`):null)})].filter(Boolean));
 {const u=unidos(c,lon),t=retros(c);$('#uoL').replaceChildren(...u);$('#uoN').hidden=u.length>0;$('#rtL').replaceChildren(...t);$('#rtN').hidden=t.length>0}
 // casas
 $('#casas').hidden=$('#aCa').hidden=c.L==null;if(c.L!=null)$('#caL').replaceChildren(...Array.from({length:12},(_,i)=>casa(c,i+1)));
 // períodos
 $('#peN').hidden=con;$('#peL').hidden=!con;$('#peA').textContent='';if(con){const hoy=Date.now(),f=ms=>new Date(ms).toLocaleDateString('es',{month:'short',year:'numeric'}),ed=ms=>max(0,floor((ms-est.ms)/(365.2425*864e5)));$('#peL').replaceChildren(...CARTA.dasas(lon.luna,est.ms).filter(d=>ed(d.de)<120).map(d=>{const o=X.dasa.planetas[d.k],a=hoy>=d.de&&hoy<d.hasta,ca=c.casa(d.k),e=c.estado(d.k),b=ca===1||['exaltado','propio','moolatrikona','amigo'].includes(e),m=[6,8,12].includes(ca)||['caido','enemigo'].includes(e),pq=`${Ar(d.k)} está ${e?EST[e]+' y ':''}en la casa ${ca}`;
  const x=el('details',{className:a?'ah':''},el('summary',{},el('b',{},NOM[d.k]),` ${f(d.de)} – ${f(d.hasta)}`,el('small',{},`${a?'Ahora · ':''}de los ${ed(d.de)} a los ${ed(d.hasta)} años`)),el('p',{className:'di'},LM.dasa[d.k]),el('p',{},b&&!m?`${pq}: una etapa que fluye.`:m&&!b?`${pq}: una etapa que pide más cuidado y paciencia.`:b&&m?`${pq}: trae facilidades y también algún reto.`:`${pq}: una etapa de tono mixto.`),ant(el('p',{},ref(X.dasa.general.ref)),m&&!b?null:lec('Lo favorable',o.bueno),b&&!m?null:lec('Lo que pide cuidado',o.dificil)));const su=CARTA.antar(d).filter(z=>z.hasta>est.ms&&ed(z.de)<120),ya=su.find(z=>hoy>=z.de&&hoy<z.hasta);
  x.append(el('h4',{},'Sus subperíodos (antardaśā)'),...su.map(z=>{const w=el('details',{className:'an'+(z===ya?' aq':'')},el('summary',{},el('b',{},`${NOM[d.k]} y ${NOM[z.k]}`),` ${f(max(z.de,est.ms))} – ${f(z.hasta)}`,z===ya?el('small',{},'Ahora'):null),...sub(c,d,z));w.open=z===ya;return w}));
  x.open=a;if(a)$('#peA').textContent=`Ahora estás en el período de ${ar(d.k)}, hasta ${f(d.hasta)}${ya?`, y dentro de él en el subperíodo de ${ar(ya.k)}, hasta ${f(ya.hasta)}`:''}.`.replaceAll('de el ','del ');return x}))}}
const redib=()=>{$('#dib').replaceChildren(dibujo(carta));$('#nor').setAttribute('aria-pressed',norte);$('#sur').setAttribute('aria-pressed',!norte);$('#leS').hidden=!sigl};$('#nor').onclick=()=>{norte=true;redib()};$('#sur').onclick=()=>{norte=false;redib()};$('#sgl').onchange=e=>{sigl=e.target.checked;redib()};addEventListener('cielo-datos',()=>pinta());
$('#fuM').replaceChildren(...LM.fuentes.map(f=>el('li',{},f)));$('#fuL').replaceChildren(...Object.entries(X.fuentes).map(([k,f])=>el('li',{},el('b',{},k),`: ${f.titulo}. Traducción de ${f.traductor}, ${f.anio}. `,el('a',{href:f.url},'Ver el libro'))));
pinta();window.__pag={get est(){return est},C,pon:(n,p,l)=>{const c=C.find(c=>c.n===n&&(!p||c.p===p));if(!c)return null;est.c=c;est.z='auto';if(l!=null)est.ms=L.aUTC(l,c.z,c.lon);pinta();return c}};
}
