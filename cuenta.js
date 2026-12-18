/* Entrar con Google (Supabase) y contar visitas. Sin datos en clave.js no hace nada. La biblioteca de Supabase solo se carga si alguien entra o ya entró. */
(()=>{const K=window.CIELO_CLAVE||{};const nada={listo:Promise.resolve(null),activo:false};window.Cuenta=nada;if(!K.url||!K.clave)return;
const ALM='cielo-cuenta',NO='cielo-no-cuenta',lee=(a,k)=>{try{return a().getItem(k)}catch(e){return null}},pon=(a,k,v)=>{try{a().setItem(k,v)}catch(e){}},L=()=>localStorage,S=()=>sessionStorage;
const pag=document.body.dataset.pagina; // 'inicio', 'carta', 'niveles' o 'fecha'; las demás no se cuentan
/* 1. Conteo sin nombre */
if(pag&&!lee(L,NO)){const q=new URLSearchParams(location.search);if(!q.has('code')&&!q.has('error')){let o=q.get('utm_source')||'';if(!o)try{const r=new URL(document.referrer);o=r.host===location.host?'':r.host.replace(/^www\./,'')}catch(e){}
 const nueva=!lee(S,'cielo-vino');pon(S,'cielo-vino','1');let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
 const tacto=matchMedia('(pointer:coarse)').matches,m=Math.min(screen.width,screen.height);
 fetch(K.url+'/rest/v1/rpc/cielo_visita',{method:'POST',keepalive:true,headers:{apikey:K.clave,'Content-Type':'application/json'},body:JSON.stringify({pagina:pag,origen:o||'directo',aparato:tacto?m<600?'celular':'tableta':'ordenador',zona:z,nueva})}).catch(()=>{})}}
/* 2. Cuenta */
let lib,cli,ses=null,due=false;
const carga=()=>lib||(lib=new Promise((ok,mal)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/dist/umd/supabase.js';s.integrity='sha256-zWssIBVNVpoGsY8+c0k9sOLVmyrkTdgxegRqhhPKUkY=';s.crossOrigin='anonymous';s.onload=()=>ok();s.onerror=()=>{lib=null;s.remove();mal(new Error('sin biblioteca'))};document.head.append(s)}));
const cliente=async()=>{await carga();return cli||(cli=supabase.createClient(K.url,K.clave,{auth:{flowType:'pkce',storageKey:ALM,detectSessionInUrl:true,persistSession:true}}))};
const el=(t,a={},...h)=>{const e=document.createElement(t);for(const k in a)k in e&&k!=='autofocus'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...h);return e};
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.9-6.9C35.9 2.4 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M47 24.6c0-1.6-.2-3.1-.4-4.6H24v9h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6C44.4 38 47 32 47 24.6z"/><path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 0 1 0-9.2l-8-6.2a24 24 0 0 0 0 21.6l8-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-8 6.2C6.5 42.6 14.6 48 24 48z"/></svg>';
const bt=el('button',{type:'button'},'Entrar'),cta=el('div',{id:'cta'},bt),dl=el('dialog',{id:'vc'});dl.setAttribute('aria-labelledby','vcT');document.querySelector('#ir').append(cta);document.body.append(dl);
const nom=()=>{const m=ses?.user?.user_metadata||{};return String(m.full_name||m.name||ses?.user?.email||'').trim()};
const pinta=()=>{bt.textContent=ses?nom().split(/[\s@]/)[0].slice(0,14)||'Tu cuenta':'Entrar';bt.title=ses?'Tu cuenta':''};
const panel=()=>{const n=document.querySelector('#ir'),v=n.querySelector('a[href="monitoreo.html"]');if(due&&!v)n.insertBefore(el('a',{href:'monitoreo.html',id:'irM'},'Monitoreo'),cta);else if(!due&&v?.id==='irM')v.remove()};
const cab=t=>[el('button',{type:'button',className:'x','aria-label':'Cerrar',onclick:()=>dl.close()},'×'),el('h2',{id:'vcT'},t)];
const priv=()=>el('a',{href:'privacidad.html'},'Privacidad');
/* Google no deja entrar desde el navegador que llevan dentro Facebook, Instagram, etc.: se avisa y se ofrece copiar el enlace. */
const UA=navigator.userAgent,dentro=/FBAN|FBAV|FB_IAB|Instagram|TikTok|musical_ly|Bytedance|LinkedInApp|Twitter for|\bLine\/|; wv\)/.test(UA)||/iPhone|iPad|iPod/.test(UA)&&!/Safari\//.test(UA);
function avisoDentro(){const d=location.origin+location.pathname,b=el('button',{type:'button',className:'bt'},'Copiar el enlace'),i=el('input',{readOnly:true,value:d,hidden:true});i.setAttribute('aria-label','Enlace de la página');
 b.onclick=async()=>{try{await navigator.clipboard.writeText(d);b.textContent='Enlace copiado'}catch(e){i.hidden=false;i.focus();i.select()}};
 return el('div',{className:'de'},el('p',{},'Has abierto la página dentro de otra aplicación y Google no suele dejar entrar desde ahí. Copia el enlace y ábrelo en Chrome o en Safari.'),b,i)}
function entrar(av=''){const er=el('p',{className:'er',role:'alert'},av),g=el('button',{type:'button',className:'g',autofocus:''});g.innerHTML=G;g.append('Continuar con Google');
 g.onclick=async()=>{g.disabled=true;er.textContent='';try{const c=await cliente(),{error}=await c.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname}});if(error)throw error}catch(e){er.textContent='No se pudo abrir Google. Inténtalo de nuevo.';g.disabled=false}};
 let co='';if(K.correo){const i=el('input',{type:'email',autocomplete:'email',required:true,id:'vcC'}),b=el('button',{type:'submit',className:'bt'},'Enviarme un código');co=el('form',{className:'co',noValidate:true},el('label',{htmlFor:'vcC'},'O con tu correo'),i,b);
  co.onsubmit=async e=>{e.preventDefault();const m=i.value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)){er.textContent='Revisa el correo.';i.focus();return}b.disabled=true;er.textContent='';try{const c=await cliente(),{error}=await c.auth.signInWithOtp({email:m,options:{shouldCreateUser:true}});if(error)throw error;codigo(m)}catch(x){er.textContent=x?.status===429?'Se han pedido demasiados códigos. Espera un momento.':'No se pudo enviar el código. Inténtalo de nuevo.';b.disabled=false}}}
 dl.replaceChildren(...cab('Entra o regístrate'),el('p',{},'Es gratis. Pones tus datos de nacimiento una vez y ves tu propio cielo siempre que entres.'),...(dentro?[avisoDentro()]:[]),er,g,co,el('p',{className:'ch'},'Al entrar guardamos tu nombre, tu correo y cuándo vienes, para saber quién usa la página, y los datos de nacimiento que pongas. Puedes borrarlo todo cuando quieras. ',priv()));if(!dl.open)dl.showModal()}
function codigo(m){const er=el('p',{className:'er',role:'alert'}),i=el('input',{inputMode:'numeric',autocomplete:'one-time-code',maxLength:10,id:'vcK'}),b=el('button',{type:'submit',className:'bt'},'Entrar'),f=el('form',{className:'co',noValidate:true},el('label',{htmlFor:'vcK'},'Código'),i,b);
 f.onsubmit=async e=>{e.preventDefault();const t=i.value.replace(/\D/g,'');if(t.length<6){er.textContent='Escribe el código completo.';return}b.disabled=true;er.textContent='';try{const c=await cliente(),{error}=await c.auth.verifyOtp({email:m,token:t,type:'email'});if(error)throw error;location.reload()}catch(x){er.textContent='Ese código no vale o ha caducado.';b.disabled=false}};
 dl.replaceChildren(...cab('Mira tu correo'),el('p',{},'Enviamos un código a ',el('b',{},m),'. Si no llega, mira en el correo no deseado.'),er,f,el('button',{type:'button',className:'bo',onclick:()=>entrar()},'Usar otro correo'));i.focus()}
function mia(){const er=el('p',{className:'er',role:'alert'}),f=el('div',{className:'fil'}),sal=el('button',{type:'button'},'Salir'),bo=el('button',{type:'button',className:'bo'},'Borrar mi cuenta');
 sal.onclick=async()=>{const c=await cliente();await c.auth.signOut({scope:'local'});fuera()};
 bo.onclick=()=>{const si=el('button',{type:'button'},'Sí, borrar'),no=el('button',{type:'button'},'No, dejarla');no.onclick=mia;si.onclick=async()=>{si.disabled=true;const c=await cliente(),{error}=await c.rpc('cielo_borra_mi_cuenta');if(error){er.textContent='No se pudo borrar. Inténtalo de nuevo.';si.disabled=false;return}await c.auth.signOut({scope:'local'});fuera();dl.replaceChildren(...cab('Cuenta borrada'),el('p',{},'Ya no guardamos tu nombre, tu correo, tus datos ni tus visitas con nombre.'));dl.showModal()};
  dl.replaceChildren(...cab('¿Borrar tu cuenta?'),el('p',{},'Se borran tu nombre, tu correo, los datos que guardaste y tus visitas con nombre. No se puede deshacer.'),er,el('div',{className:'fil'},no,si));no.focus()};
 if(due)f.append(el('a',{className:'bt',href:'monitoreo.html'},'Ver el monitoreo'));f.append(sal,bo);
 dl.replaceChildren(...cab('Tu cuenta'),el('p',{},el('b',{},nom()),el('br'),el('span',{},ses.user.email||'')),er,f,el('p',{className:'ch'},priv()));if(!dl.open)dl.showModal()}
function fuera(){ses=null;due=false;panel();pinta();dl.close();dispatchEvent(new Event('cielo-cuenta'))}
bt.onclick=()=>ses?mia():entrar();dl.onclick=e=>{if(e.target===dl)dl.close()};
const q=new URLSearchParams(location.search),h=new URLSearchParams(location.hash.slice(1)),err=q.get('error')||h.get('error');
const listo=(async()=>{if(err){history.replaceState(null,'',location.pathname);entrar(err==='access_denied'?'No llegaste a entrar. Puedes intentarlo otra vez.':'No se pudo entrar. Inténtalo de nuevo.')}
 if(!q.has('code')&&!lee(L,ALM))return null;
 try{const c=await cliente(),{data,error}=await c.auth.getSession();if(q.has('code'))history.replaceState(null,'',location.pathname);ses=data?.session||null;if(q.has('code')&&!ses)entrar('No se pudo entrar. Inténtalo de nuevo.');
  if(ses){pinta();const r=await c.rpc('cielo_mi_visita');due=r.data===true;panel();if(due)pon(L,NO,'1')}}catch(e){if(q.has('code'))entrar('No se pudo entrar. Inténtalo de nuevo.')}return ses})();
window.Cuenta={activo:true,listo,cliente,entrar,get sesion(){return ses},get dueno(){return due}}})();
