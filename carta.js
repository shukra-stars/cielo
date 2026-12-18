/* Cálculo de la carta natal: dignidades, aspectos, yogas, tithi y Vimśottarī mahādaśā. No dibuja nada.
   Las reglas y sus versos están en lecturas.js (recogidas de los textos). Casas por signo entero desde el ascendente.
   Elecciones nuestras, porque el verso no lo precisa: «fuerte» = en signo propio o exaltado; casas malas que anulan el rāja yoga de kendra y trikoṇa = 3, 6 y 11 (BPHS 34.2–7);
   quemado = a menos grados del Sol que los de la tabla del traductor de BPHS 7. */
window.CARTA=(()=>{const P7=['sol','luna','marte','mercurio','jupiter','venus','saturno'],P5=['marte','mercurio','jupiter','venus','saturno'],P9=[...P7,'rahu','ketu'];
const SR=['marte','venus','mercurio','luna','sol','mercurio','venus','marte','jupiter','saturno','saturno','jupiter'];// regente de cada signo, de Aries a Piscis
const EX={sol:0,luna:1,marte:9,mercurio:5,jupiter:3,venus:11,saturno:6};// signo de exaltación; el de caída es el opuesto
const MT={sol:[4,0,20],luna:[1,3,30],marte:[0,0,12],mercurio:[5,15,20],jupiter:[8,0,10],venus:[6,0,15],saturno:[10,0,20]};
const ASP={marte:[4,7,8],jupiter:[5,7,9],saturno:[3,7,10]};
const AMI={sol:['luna','marte','jupiter'],luna:['sol','mercurio'],marte:['sol','luna','jupiter'],mercurio:['sol','venus'],jupiter:['sol','luna','marte'],venus:['mercurio','saturno'],saturno:['mercurio','venus']};
const ENE={sol:['venus','saturno'],luna:[],marte:['mercurio'],mercurio:['luna'],jupiter:['mercurio','venus'],venus:['sol','luna'],saturno:['sol','luna','marte']};
const DAS=[['ketu',7],['venus',20],['sol',6],['luna',10],['marte',7],['rahu',18],['jupiter',16],['saturno',19],['mercurio',17]];// desde Aśvinī
const QUE={luna:12,marte:17,mercurio:14,jupiter:11,venus:10,saturno:16},KEN=[1,4,7,10],TRI=[5,9],KT=[1,4,5,7,9,10],mod=(a,n)=>((a%n)+n)%n;
// lon: grados siderales de los nueve; asc: grados del ascendente, o null si no se sabe la hora
function hace(lon,asc){const s={},g={};for(const k of P9){s[k]=Math.floor(mod(lon[k],360)/30);g[k]=mod(lon[k],30)}const L=asc==null?null:Math.floor(mod(asc,360)/30);
 const de=(k,ref)=>mod(s[k]-ref,12)+1,casa=k=>de(k,L),senor=n=>SR[mod(L+n-1,12)],rige=k=>L==null?[]:[1,2,3,4,5,6,7,8,9,10,11,12].filter(n=>senor(n)===k);
 const exal=k=>EX[k]===s[k],cae=k=>k in EX&&mod(EX[k]+6,12)===s[k],propio=k=>SR[s[k]]===k,digno=k=>exal(k)||propio(k),moola=k=>k in MT&&MT[k][0]===s[k]&&g[k]>=MT[k][1]&&g[k]<MT[k][2];
 const crece=mod(lon.luna-lon.sol,360)<180,sep=k=>{const d=mod(lon[k]-lon.sol,360);return Math.min(d,360-d)},quema=k=>k in QUE&&sep(k)<QUE[k];
 const junto=(a,b)=>a!==b&&s[a]===s[b],mira=(a,b)=>a!==b&&(ASP[a]||(a==='rahu'||a==='ketu'?[]:[7])).includes(mod(s[b]-s[a],12)+1),miraS=(a,x)=>(ASP[a]||(a==='rahu'||a==='ketu'?[]:[7])).includes(mod(x-s[a],12)+1);
 // benéficos según BPHS 3.11: Júpiter, Venus, la Luna que crece y Mercurio si no va con un maléfico
 const malF=['sol','marte','saturno','rahu','ketu',...(crece?[]:['luna'])],merB=!malF.some(k=>junto(k,'mercurio')),ben=k=>k==='jupiter'||k==='venus'||(k==='luna'&&crece)||(k==='mercurio'&&merB),mal=k=>!ben(k);
 const amigo=(k,x)=>SR[x]===k||AMI[k].includes(SR[x]),enem=(k,x)=>ENE[k].includes(SR[x]),muyAmigo=(a,b)=>AMI[a]?.includes(b)&&[2,3,4,10,11,12].includes(mod(s[b]-s[a],12)+1),bien=k=>digno(k)||amigo(k,s[k]);
 const enK=(a,b)=>KEN.includes(mod(s[b]-s[a],12)+1),fuerte=digno,en=x=>P9.filter(k=>s[k]===mod(x,12)),enC=n=>en(L+n-1);
 const R=[];const y=(id,quien=[],mas={})=>R.push({id,quien:[...new Set(quien)],...mas});const lu=P5.filter(k=>de(k,s.luna)===2),lu12=P5.filter(k=>de(k,s.luna)===12),so=P5.filter(k=>de(k,s.sol)===2),so12=P5.filter(k=>de(k,s.sol)===12);
 // Luna y Sol: no piden la hora
 if(lu.length&&lu12.length)y('durudhara',[...lu,...lu12],{matiz:1});else if(lu.length)y('sunapha',lu,{matiz:1});else if(lu12.length)y('anapha',lu12,{matiz:1});
 const dis=(id,q)=>y(id,q,q.every(mal)?{contrario:1}:{});if(so.length&&so12.length)dis('ubhayacari',[...so,...so12]);else if(so.length)dis('vesi',so);else if(so12.length)dis('vosi',so12);
 const dSL=de('luna',s.sol);y(KEN.includes(dSL)?'adhama':[2,5,8,11].includes(dSL)?'sama':'varistha',['sol','luna']);
 if(['mercurio','jupiter','venus'].every(k=>[6,7,8].includes(de(k,s.luna))))y('adhi',['mercurio','jupiter','venus']);if(junto('luna','marte'))y('luna_marte',['luna','marte']);if(junto('sol','mercurio'))y('sol_mercurio',['sol','mercurio']);
 const kes=enK('jupiter','luna'),B3=['mercurio','jupiter','venus'],UPA=[3,6,10,11];let gaja=false;
 if(L!=null){
  for(const[k,id]of[['marte','rucaka'],['mercurio','bhadra'],['jupiter','hamsa'],['venus','malavya'],['saturno','sasa']])if(digno(k)&&KEN.includes(casa(k)))y(id,[k]);
  if(!lu.length&&!lu12.length&&!P5.some(k=>junto(k,'luna'))&&!P5.some(k=>KEN.includes(casa(k))))y('kemadruma',['luna']);
  const acom=['mercurio','venus','luna'].filter(k=>ben(k)&&(junto(k,'jupiter')||mira(k,'jupiter')));gaja=(KEN.includes(casa('jupiter'))||kes)&&acom.length&&!cae('jupiter')&&!quema('jupiter')&&!enem('jupiter',s.jupiter);if(gaja)y('gajakesari',['jupiter',...acom]);
  if([6,8,12].includes(de('luna',s.jupiter))&&!KEN.includes(casa('luna')))y('sakata_lunar',['luna','jupiter']);
  if(B3.every(k=>UPA.includes(casa(k)))||B3.every(k=>UPA.includes(de(k,s.luna))))y('vasumat',B3);
  const a1=enC(10),a2=en(s.luna+9),am=[a1,a2].filter(q=>q.length&&q.every(ben));if(am.length)y('amala',am.flat());
  const bK=P7.filter(k=>ben(k)&&KEN.includes(casa(k)));if(bK.length&&enC(7).every(ben)&&enC(8).every(ben))y('parvata',bK);
  const l1=senor(1),l2=senor(2),l4=senor(4),l5=senor(5),l6=senor(6),l9=senor(9),l10=senor(10);
  if((l4!=='jupiter'&&enK(l4,'jupiter')&&fuerte(l1))||(digno(l4)&&junto(l4,l10)))y('kahala',[l4,digno(l4)&&junto(l4,l10)?l10:'jupiter']);
  const dosB=[1,9,10,7].map(enC).find(q=>q.filter(ben).length>=2);if((exal(l1)&&KEN.includes(casa(l1))&&mira('jupiter',l1))||dosB)y('camara',dosB?dosB.filter(ben):[l1,'jupiter']);
  if((fuerte(l1)&&l5!==l6&&enK(l5,l6))||(junto(l1,l10)&&s[l1]%3===0&&fuerte(l9)))y('sankha',fuerte(l1)&&l5!==l6&&enK(l5,l6)?[l1,l5,l6]:[l1,l10,l9]);
  if(KEN.includes(casa(l9))&&(digno(l9)||moola(l9))&&fuerte(l1))y('laksmi',[l9,l1]);
  if([1,3].includes(s.luna)&&KT.includes(casa('luna'))&&mira('jupiter','luna'))y('gauri',['luna','jupiter']);
  if(B3.every(k=>[...KT,2].includes(casa(k)))&&digno('jupiter'))y('sarasvati',B3);
  if([2,5].includes(casa('jupiter'))&&mira('mercurio','jupiter')&&mira('venus','jupiter'))y('kalanidhi',B3);
  if(l2!==l9&&casa(l2)===9&&casa(l9)===2&&KT.includes(casa(l1)))y('khadga',[l2,l9,l1]);
  const dl=SR[s.luna];if(junto(dl,l1)&&(KEN.includes(casa(l1))||muyAmigo(dl,SR[s[dl]]))){const q=P7.filter(k=>ben(k)&&fuerte(k)&&miraS(k,L));if(q.length)y('puskala',[dl,l1,...q])}
  const c7=enC(7),c8=enC(8);if(c7.length&&c8.length&&[...c7,...c8].every(ben)&&!P7.some(k=>mal(k)&&(miraS(k,L+6)||miraS(k,mod(L+6,12))||miraS(k,mod(L+7,12)))))y('lagnadhi',[...c7,...c8]);
  const c2=enC(2),c12=enC(12);if(c2.length&&c12.length&&[...c2,...c12].every(ben))y('subhakartari',[...c2,...c12]);else if(c2.some(mal)&&c12.some(mal))y('papakartari',[...c2,...c12].filter(mal));
  for(const[id,q]of[['srikantha',[l1,'sol','luna']],['srinatha',['venus',l9,'mercurio']],['virinci',['jupiter',l5,'saturno']]])if(q.every(k=>KT.includes(casa(k))&&bien(k)))y(id,q);
  {const par=[];for(const K of new Set([1,4,7,10].map(senor)))for(const T of new Set([5,9].map(senor))){if(K===T||[K,T].some(k=>rige(k).some(n=>[3,6,11].includes(n))))continue;const x=SR[s[K]]===T&&SR[s[T]]===K,j=junto(K,T)&&KT.includes(casa(K)),m=mira(K,T)&&mira(T,K);if((x||j||m)&&!par.some(p=>p.includes(K)&&p.includes(T)))par.push([K,T])}if(par.length)y('raja_kendra_trikona',par.flat(),{pares:par})}
  const yk=P5.find(k=>rige(k).some(n=>[4,7,10].includes(n))&&rige(k).some(n=>TRI.includes(n)));if(yk)y('yogakaraka',[yk]);if(junto(l9,l10)&&![6,8,12].includes(casa(l9)))y('raja_9_10',[l9,l10]);
  const dg=P7.filter(k=>digno(k)&&KEN.includes(casa(k)));if(dg.length>=3)y('raja_planetas_dignos',dg);
  for(const p of P7)if(cae(p)){const D=SR[s[p]],E=SR[EX[p]],k2=k=>KEN.includes(casa(k))||KEN.includes(de(k,s.luna));if(k2(D)||k2(E)||(D!==E&&enK(D,E))||mira(D,p))y('nicabhanga',[p],{planeta:p})}
  for(const[n,id]of[[6,'harsa'],[8,'sarala'],[12,'vimala']])if([6,8,12].includes(casa(senor(n))))y(id,[senor(n)]);
  for(let a=1;a<12;a++)for(let b=a+1;b<=12;b++){const A=senor(a),B=senor(b);if(A!==B&&casa(A)===b&&casa(B)===a)y([a,b].some(n=>[6,8,12].includes(n))?'parivartana_dainya':[a,b].includes(3)?'parivartana_khala':'parivartana_maha',[A,B],{casas:[a,b]})}
  const D5={venus:['marte'],mercurio:['luna','marte','jupiter'],sol:['saturno','luna','jupiter'],saturno:['sol','luna'],jupiter:['mercurio'],marte:['venus'],luna:['saturno']},D1={sol:['marte','jupiter'],luna:['mercurio','jupiter'],marte:['mercurio','venus','saturno'],mercurio:['saturno','jupiter'],jupiter:['mercurio','marte'],venus:['saturno','mercurio'],saturno:['marte','jupiter']};
  if(casa(l5)===5&&D5[l5].every(k=>casa(k)===11))y('dhana_5_11',[l5,...D5[l5]]);if(casa(l1)===1&&D1[l1].every(k=>junto(k,l1)||mira(k,l1)))y('dhana_lagna',[l1,...D1[l1]]);
  // Nābhasa: solo los siete. Si hay figura, no cuentan los de signo ni los de número (BJ 12.10 y 12.12)
  const c=P7.map(casa),oc=[...new Set(c)].sort((a,b)=>a-b),son=(...q)=>oc.length===q.length&&q.every(n=>oc.includes(n)),sig=(a,n)=>Array.from({length:n},(_,i)=>mod(a+i-1,12)+1),BF=['mercurio','jupiter','venus'],MF=['sol','marte','saturno'],dM=BF.map(casa),sM=MF.map(casa);let fig=0;const f=id=>{fig++;y(id,P7)};
  const tresK=q=>q.every(n=>KEN.includes(n))&&new Set(q).size===3;let dala=0;if(tresK(dM)&&!sM.some(n=>KEN.includes(n))){dala++;y('mala',BF)}if(tresK(sM)&&!dM.some(n=>KEN.includes(n))){dala++;y('sarpa',MF)}
  if(son(1,4)||son(4,7)||son(7,10)||son(1,10))f('gada');if(son(1,7))f('sakata_nabhasa');if(son(4,10))f('vihaga');if(son(1,5,9))f('srngataka');if(son(2,6,10)||son(3,7,11)||son(4,8,12))f('hala');
  if(son(1,4,7,10))f([...BF].every(k=>[1,7].includes(casa(k)))&&MF.every(k=>[4,10].includes(casa(k)))?'vajra':BF.every(k=>[4,10].includes(casa(k)))&&MF.every(k=>[1,7].includes(casa(k)))?'yava':'kamala');if(son(2,5,8,11)||son(3,6,9,12))f('vapi');
  for(const[id,a]of[['yupa',1],['sara',4],['sakti',7],['danda',10]])if(son(...sig(a,4)))f(id);if(oc.length===7){const a=oc.find(n=>son(...sig(n,7)));if(a)f({1:'nau',4:'kuta',7:'chatra',10:'capa'}[a]||'ardhacandra')}if(son(2,4,6,8,10,12))f('samudra');if(son(1,3,5,7,9,11))f('cakra');
  const m=s.sol%3;let asr=0;if(!fig&&P7.every(k=>s[k]%3===m)){asr=1;y(['rajju','musala','nala'][m],P7)}if(!fig&&!dala&&!asr)y([,'gola','yuga','sula','kedara','pasa','damini','vallaki'][new Set(P7.map(k=>s[k])).size],P7)}
 if(kes&&!gaja)y('kesari',['jupiter','luna']);
 const estado=k=>exal(k)?'exaltado':cae(k)?'caido':moola(k)?'moolatrikona':propio(k)?'propio':k==='rahu'||k==='ketu'?'':amigo(k,s[k])?'amigo':enem(k,s[k])?'enemigo':'neutro';
 // Acuario y Escorpio tienen dos regentes: cuál pesa más (BPHS 46.157-166; el texto lo da para el Chara daśā). Devuelve el elegido, el otro y por qué
 const dosReg=x=>{const q={10:['saturno','rahu'],7:['marte','ketu']}[x];if(!q)return null;const[a,b]=q,A=s[a],B=s[b],usa=(k,por)=>({k,otro:k===a?b:a,por});if(A===B)return usa(a,'igual');if(A===x)return usa(b,'casa');if(B===x)return usa(a,'casa');
  const ex=k=>k==='rahu'?s[k]===1:k==='ketu'?s[k]===7:exal(k);if(ex(a)!==ex(b))return usa(ex(a)?a:b,'exaltado');
  const cu=z=>P9.filter(k=>s[k]===z).length;if(cu(A)!==cu(B))return usa(cu(A)>cu(B)?a:b,'acompanado');
  if(A%3!==B%3)return usa(A%3>B%3?a:b,'signo');const le=z=>x===10?mod(x-z,12):mod(z-x,12);return usa(le(A)>le(B)?a:b,'lejos')};
 const t=mod(lon.luna-lon.sol,360)/12,n=Math.floor(t)+1;
 return{s,g,L,dosReg,mira,miraS,junto,navamsa:k=>Math.floor(mod(lon[k],360)/(10/3))%12,casa:k=>L==null?null:casa(k),senor,rige,estado,quema,ben,ocupa:n=>enC(n),yogas:R,tithi:{n,clave:n===30?30:n>15?n-15:n,crece:n<=15,hecho:t%1},// los ocho kārakas, por grados andados en su signo, de más a menos; Rāhu se cuenta desde el final (BPHS 32.1-17)
  karakas:()=>[...P7,'rahu'].map(k=>[k,k==='rahu'?30-g[k]:g[k]]).sort((a,b)=>b[1]-a[1]),
  // ārūḍha de la casa n: tantos signos desde su regente como hay de la casa a él; si cae en la misma casa, la 10.ª; si cae en la 7.ª, la 4.ª (BPHS 29.1-5)
  aru:(n,reg)=>{const x=mod(L+n-1,12),r=mod(2*s[reg||dosReg(x)?.k||senor(n)]-x,12);return r===x?mod(x+9,12):r===mod(x+6,12)?mod(x+3,12):r},
  nak:k=>Math.floor(mod(lon[k],360)/(40/3)),pada:k=>Math.floor(mod(lon[k],360)/(10/3))%4+1}}
// los nueve períodos desde el nacimiento. Año solar (PD 19.4)
function dasas(lonLuna,ms){const x=mod(lonLuna,360)/(40/3),n=Math.floor(x),A=365.2425*864e5;let i=n%9,t=ms-(x-n)*DAS[i][1]*A;const r=[];for(let j=0;j<10;j++){const[k,a]=DAS[(i+j)%9];r.push({k,a,de:Math.max(t,ms),a0:t,hasta:t+a*A});t+=a*A}return r}
// los nueve subperíodos (antardaśā) de un período: mismo orden, empezando por el suyo, y cada uno dura a*b/120 años
function antar(d){const A=365.2425*864e5,i=DAS.findIndex(x=>x[0]===d.k);let t=d.a0;return Array.from({length:9},(_,j)=>{const[k,b]=DAS[(i+j)%9],h=t+d.a*b/120*A,r={k,de:t,hasta:h};t=h;return r})}
return{hace,dasas,antar,P7,P9,SR,DAS,AMI,ENE}})();
