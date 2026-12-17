/* «Mis datos»: fecha, hora y lugar de nacimiento. Se piden una vez al entrar, se guardan en la cuenta (cielo.datos) y solo se cambian con «Editar». Sin entrar se ve el cielo de hoy. */
(()=>{const $=s=>document.querySelector(s),C=window.Cuenta,P=window.__pag||window.__cielo,pan=$('#eleg'),cam=$('#campos'),inv=$('#invita'),body=document.body,h1=$('h1'),TIT=h1.textContent;if(!P||!pan)return;
const el=(t,a={},...h)=>{const e=Object.assign(document.createElement(t),a);e.append(...h);return e},pais=p=>{try{return new Intl.DisplayNames('es',{type:'region'}).of(p)}catch(e){return p}};
const bMio=el('button',{type:'button'},'Mi cielo'),bHoy=el('button',{type:'button'},'El cielo de hoy'),cual=el('div',{className:'fila'},bMio,bHoy),txt=el('p'),edi=el('button',{type:'button'},'Editar mis datos'),ir=el('a',{className:'bt gu',href:'carta.html'},'Ver mi carta y mis yogas'),fic=el('div',{id:'mios'},cual,txt,ir,edi);
const tit=el('h2',{},'Tus datos de nacimiento'),intro=el('p',{className:'no'}),nose=el('input',{type:'checkbox',id:'nose'}),lnose=el('label',{className:'nose'},nose,'No sé la hora'),gu=el('button',{type:'button',className:'gu'},'Guardar mis datos'),can=el('button',{type:'button'},'Cancelar'),er=el('p',{className:'er'});er.setAttribute('role','alert');
cam.prepend(tit,intro);cam.append(lnose,er,el('div',{className:'fila'},gu,can),el('p',{className:'no pie'},'Tus datos se revisan para comprobar el cálculo de tu carta natal védica. Más en «',el('a',{href:'privacidad.html'},'Qué se guarda'),'».'));pan.prepend(fic);let mio=null,tocF=false,tocH=false;
$('label[for=ciu]').textContent='Ciudad de nacimiento';$('label[for=fec]').firstChild.data='Fecha de nacimiento';$('label[for=hor]').firstChild.data='Hora de nacimiento';
$('#fec').addEventListener('change',()=>tocF=true);$('#hor').addEventListener('change',()=>tocH=true);nose.onchange=()=>{$('#hor').disabled=nose.checked;if(nose.checked){$('#hor').value='12:00';$('#hor').onchange()}};
const gira=()=>{window.__c3?.haciaCiudad();window.__cN?.haciaCiudad()},avisa=()=>dispatchEvent(new Event('cielo-datos'));
const deAqui=()=>{const z=Intl.DateTimeFormat().resolvedOptions().timeZone;return P.C.filter(c=>c.z===z).sort((a,b)=>b.h-a.h)[0]||P.C.find(c=>c.n==='Ujjain')};
function hoy(){$('#ya').click();const c=mio?{n:mio.ciudad,p:mio.pais}:deAqui();P.pon(c.n,c.p);gira();marca('hoy')}
function miCielo(){$('#ya').click();if(!P.pon(mio.ciudad,mio.pais))return;$('#fec').value=mio.fecha;$('#hor').value=mio.hora;$('#fec').onchange();gira();marca('mio')}
if(body.dataset.pagina==='carta')cual.hidden=ir.hidden=true;
function marca(m){body.dataset.cielo=m;bMio.setAttribute('aria-pressed',m==='mio');bHoy.setAttribute('aria-pressed',m==='hoy');if(body.dataset.pagina!=='carta')h1.textContent=m==='mio'?'Mi cielo':TIT;avisa()}
function enseña(){cam.hidden=true;fic.hidden=false;body.classList.add('fijo');txt.textContent=`Naciste el ${new Date(mio.fecha+'T12:00:00Z').toLocaleDateString('es',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})}, ${mio.sabe_hora?'a las '+mio.hora:'sin hora conocida'}, en ${mio.ciudad}, ${pais(mio.pais)}.${mio.sabe_hora?'':' Sin la hora, el ascendente y las casas no son fiables.'}`}
function pide(){cam.hidden=false;fic.hidden=true;body.classList.remove('fijo');avisa();er.textContent='';can.hidden=!mio;tocF=tocH=!!mio;nose.checked=!!mio&&!mio.sabe_hora;$('#hor').disabled=nose.checked;intro.textContent=mio?'Corrige lo que haga falta. La ciudad, si no sale, pon la grande más cercana.':'Ponlos una vez y verás tu cielo siempre que entres. Cada cuenta guarda los datos de una sola persona.'}
edi.onclick=()=>{miCielo();pide();$('#ciu').focus()};can.onclick=()=>{enseña();miCielo()};bMio.onclick=miCielo;bHoy.onclick=hoy;
const llama=async(f,b)=>{const c=await C.cliente(),{data,error}=await c.rpc(f,b);if(error)throw error;return data};
gu.onclick=async()=>{const f=$('#fec').value,h=$('#hor').value.slice(0,5);er.textContent=!tocF||!f?'Pon tu fecha de nacimiento.':!nose.checked&&(!tocH||!h)?'Pon tu hora de nacimiento, o marca «No sé la hora».':'';if(er.textContent)return;if(P.est.ms>Date.now()){er.textContent='Esa fecha todavía no ha llegado.';return}
 gu.disabled=true;const d={ciudad:P.est.c.n,pais:P.est.c.p,fecha:f,hora:h,sabe_hora:!nose.checked};try{await llama('cielo_guarda_datos',d);mio=d;enseña();miCielo()}catch(e){er.textContent='No se pudo guardar. Inténtalo de nuevo.'}gu.disabled=false};
// al salir no queda nada de la persona en este aparato
function fuera(){mio=null;txt.textContent='';try{localStorage.removeItem('cielo-ciudad')}catch(e){}body.classList.add('sin','fijo');pan.hidden=true;inv.hidden=false;hoy()}
$('#invita button').onclick=()=>C.entrar();addEventListener('cielo-cuenta',()=>{if(!C.sesion)fuera()});window.Datos={get mio(){return mio}};
if(!C.activo){inv.hidden=true;return}
C.listo.then(async s=>{if(!s){inv.hidden=false;return}try{mio=await llama('cielo_mis_datos')}catch(e){inv.hidden=false;$('#invita p').textContent='No se pudieron traer tus datos. Prueba a abrir la página otra vez.';$('#invita button').hidden=true;return}
 body.classList.remove('sin');pan.hidden=false;if(mio){enseña();miCielo()}else pide();avisa()})})();
