/* Portada: los nueve astros de hoy en texto (signo y nakṣatra). También sirve de alternativa al plano 3D para quien no lo ve. */
(()=>{const ul=document.getElementById('hoy');if(!ul||!window.CIELO||!window.NAKS)return;
const A=[['sol','Sol','#F58A1F'],['luna','Luna','#FFFFFF'],['mercurio','Mercurio','#A08C7A'],['venus','Venus','#F3DFA8'],['marte','Marte','#D9532C'],['jupiter','Júpiter','#DDA873'],['saturno','Saturno','#E9D49A'],['rahu','Rāhu','#2B2A5E'],['ketu','Ketu','#8A5F38']];
const SIG=['Aries','Tauro','Géminis','Cáncer','Leo','Virgo','Libra','Escorpio','Sagitario','Capricornio','Acuario','Piscis'],v=x=>((x%360)+360)%360;
function pinta(){const jd=CIELO.deFecha(Date.now());ul.replaceChildren(...A.map(([k,n,c])=>{const l=v(CIELO.lon(k,jd)*180/Math.PI-23.857),li=document.createElement('li'),i=document.createElement('i'),b=document.createElement('b');i.style.background=c;b.textContent=n;li.append(i,b,` en ${SIG[Math.floor(l/30)]}`,document.createElement('br'),Object.assign(document.createElement('span'),{textContent:NAKS[Math.floor(l/(40/3))].n}));return li}))}
pinta();setInterval(()=>{if(!document.hidden)pinta()},6e5)})();
