/* El lugar: ascendente, hora de cada ciudad y su sitio en Jambūdvīpa.
   Ascendente (lagna): punto del camino del Sol que sale por el este, Sūrya Siddhānta 3.46–48; aquí con la fórmula de hoy.
   Mapa: Sūrya Siddhānta 12.34–44 (Meru en el polo; Laṅkā, Yamakoṭi, Romaka y Siddhapura en el ecuador, a un cuarto de vuelta) y 1.62 (la línea de Laṅkā pasa por Ujjain);
   Siddhānta Śiromaṇi, Golādhyāya 3.17–31 (Jambūdvīpa es todo el hemisferio norte; al sur del ecuador, el mar de sal; el Himālaya, primera cordillera).
   Diseño: dónde cae cada latitud entre esos puntos, y la medida del mar hacia el sur (0,65 por grado), elegida para que Sudamérica, África y Australia se reconozcan. */
window.LUGAR=(()=>{const D=Math.PI/180,{sin,cos,tan,atan2,asin,abs,floor}=Math,v=x=>((x%360)+360)%360,UJ=75.77,AYA=23.857;
const ut=ms=>ms/864e5+2440587.5;
// hora de las estrellas en el lugar, en grados
const sid=(ms,lon)=>{const d=ut(ms)-2451545,T=d/36525;return v(280.46061837+360.98564736629*d+.000387933*T*T+lon)};
const obl=T=>(23.4392911-.0130042*T)*D;
function lagna(ms,lat,lon){const T=(CIELO.deFecha(ms)-2451545)/36525,h=sid(ms,lon)*D,e=obl(T),f=Math.max(-89.9,Math.min(89.9,lat))*D,p=CIELO.prec(T)+AYA;let a=atan2(cos(h),-(sin(h)*cos(e)+tan(f)*sin(e)));
 // por encima del círculo polar la fórmula puede dar el punto del oeste: se comprueba
 const ra=atan2(sin(a)*cos(e),cos(a));if(sin(h-ra)>0)a+=Math.PI;
 return{asc:v(a/D-p),alto:v(atan2(sin(h),cos(h)*cos(e))/D-p)}}
// altura de un astro y punto de la Tierra donde está justo encima
function encima(k,ms){const jd=CIELO.deFecha(ms),T=(jd-2451545)/36525,l=CIELO.lon(k,jd)+CIELO.prec(T)*D,b=k==='luna'?CIELO.luna(jd).b:0,e=obl(T),de=asin(sin(b)*cos(e)+cos(b)*sin(e)*sin(l)),ra=atan2(sin(l)*cos(e)-tan(b)*sin(e),cos(l))/D;return{lat:de/D,lon:v(ra-sid(ms,0)+180)-180}}
const altura=(p,lat,lon)=>asin(sin(lat*D)*sin(p.lat*D)+cos(lat*D)*cos(p.lat*D)*cos((lon-p.lon)*D))/D;
// mapa: miles de yojanas; x hacia el este, y hacia el norte, Meru en 0,0
const SUR=.65,BORDE=88,radio=lat=>lat>31?40*(90-lat)/59:lat>0?50-lat*10/31:Math.min(BORDE-1,50-lat*SUR);
const sitio=(lat,lon)=>{const r=radio(lat),a=(lon-UJ)*D;return[r*sin(a),-r*cos(a)]};
const RAN=[['Himavat',-40,'#F4F1EC'],['Hemakūṭa',-29,'#D9A62C'],['Niṣadha',-18,'#A34A2C'],['Nīla',18,'#2E4FA8'],['Śveta',29,'#FBF6E6'],['Śṛṅgavān',40,'#1F8F86']];
const VAR=[['Bhārata',0,-44.6],['Kimpuruṣa',0,-34.5],['Harivarṣa',0,-23.5],['Ilāvṛta',0,-11],['Ramyaka',0,23.5],['Hiraṇmaya',0,34.5],['Uttarakuru',0,44.6],['Ketumāla',-32,0],['Bhadrāśva',32,0]];
function region(x,y){const r=Math.hypot(x,y);if(r>50)return{mar:true,n:'el mar de sal'};const a=abs(y),n=y>0;for(const [q,z] of RAN)if(abs(y-z)<.7)return{monte:true,n:q};if(a<18){if(abs(abs(x)-18)<.7)return{monte:true,n:x>0?'Gandhamādana':'Mālyavān'};return{n:abs(x)<18?'Ilāvṛta':x>0?'Bhadrāśva':'Ketumāla'}}return{n:a<29?n?'Ramyaka':'Harivarṣa':a<40?n?'Hiraṇmaya':'Kimpuruṣa':n?'Uttarakuru':'Bhārata'}}
// hora civil de un lugar. Cuando el pais aun no tenia huso de horas redondas, se usa la hora del Sol de la propia ciudad (eleccion nuestra)
const FM={},fm=z=>FM[z]||(FM[z]=new Intl.DateTimeFormat('en-US',{timeZone:z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}));
const crudo=(z,ms)=>{const q={};for(const p of fm(z).formatToParts(new Date(ms)))q[p.type]=+p.value;const d=new Date(0);d.setUTCFullYear(q.year,q.month-1,q.day);d.setUTCHours(q.hour,q.minute,q.second);return(d-floor(ms/1e3)*1e3)/6e4};
const vale=z=>{try{fm(z);return true}catch(e){return false}};
function huso(z,lon,ms){if(typeof z==='number')return{min:z};if(z==='sol')return{min:lon*4,sol:true};const o=crudo(z,ms);return ms<Date.UTC(1972,0,1)&&o%15?{min:lon*4,sol:true}:{min:o}}
const aUTC=(local,z,lon)=>{let u=local-huso(z,lon,local).min*6e4;u=local-huso(z,lon,u).min*6e4;return u};
return{SUR,BORDE,lagna,encima,altura,sitio,region,radio,huso,aUTC,vale,v,RAN,VAR,UJ,sid}})();
