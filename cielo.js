/* Caminos de los planetas vistos desde la Tierra, y eclipses.
   Planetas: elementos orbitales de JPL (Standish, 1800–2050; para otras fechas, su tabla larga, 3000 a. C.–3000 d. C.). Eclipses: Meeus, Astronomical Algorithms, cap. 54; comprobado con los catálogos de la NASA 2001–2100.
   Círculos antiguos: Sūrya Siddhānta 1.29–37 (vueltas) y 2.36–37 (círculos de la conjunción). */
window.CIELO=(()=>{
const D=Math.PI/180,{sin,cos,sqrt,abs}=Math;
const EL={budha:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],
sukra:[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,.0000039,-.00004107,-.0007889,58517.81538729,.00268329,-.27769418],
tierra:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],
mangala:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],
brhaspati:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
sani:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794]};
// tabla larga, para fechas fuera de 1800–2050. Júpiter y Saturno llevan además b, c, s y f
const EL2={budha:[.38709843,.20563661,7.00559432,252.25166724,77.45771895,48.33961819,0,.00002123,-.00590158,149472.67486623,.15940013,-.12214182],
sukra:[.72332102,.00676399,3.39777545,181.9797085,131.76755713,76.67261496,-.00000026,-.00005107,.00043494,58517.8156026,.05679648,-.27274174],
tierra:[1.00000018,.01673163,-.00054346,100.46691572,102.93005885,-5.11260389,-.00000003,-.00003661,-.01337178,35999.37306329,.3179526,-.24123856],
mangala:[1.52371243,.09336511,1.85181869,-4.56813164,-23.91744784,49.71320984,.00000097,.00009149,-.00724757,19140.29934243,.45223625,-.26852431],
brhaspati:[5.20248019,.0485359,1.29861416,34.33479152,14.27495244,100.29282654,-.00002864,.00018026,-.00322699,3034.90371757,.18199196,.13024619,-.00012452,.0606406,-.35635438,38.35125],
sani:[9.54149883,.05550825,2.49424102,50.07571329,92.86136063,113.63998702,-.00003065,-.00032044,.00451969,1222.11494724,.54179478,-.25015002,.00025899,-.13434469,.87320147,38.35125]};
// Urano, Neptuno y Plutón, solo para la carta (el 3D no los usa). Mismas tablas de JPL; Plutón, de la edición anterior. Comprobado con JPL Horizons: pruebas/exteriores-nasa.js
Object.assign(EL,{urano:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-.00004397,-.00242939,428.48202785,.40805281,.04240589],
neptuno:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,.00026291,.00005105,.00035372,218.45945325,-.32241464,-.00508664],
pluton:[39.48211675,.2488273,17.14001206,238.92903833,224.06891629,110.30393684,-.00031596,.0000517,.00004818,145.20780515,-.04062942,-.01183482]});
Object.assign(EL2,{urano:[19.18797948,.0468574,.77298127,314.20276625,172.43404441,73.96250215,-.00020455,-.0000155,-.00180155,428.49512595,.09266985,.05739699,.00058331,-.97731848,.17689245,7.67025],
neptuno:[30.06952752,.00895439,1.7700552,304.22289287,46.68158724,131.78635853,.00006447,.00000818,.000224,218.46515314,.01009938,-.00606302,-.00041348,.68346318,-.10162547,7.67025],
pluton:[39.48686035,.24885238,17.1410426,238.96535011,224.09702598,110.30167986,.00449751,.00006016,.00000501,145.18042903,-.00968827,-.00809981,-.01262724,0,0,0]});
// tirones entre Júpiter y Saturno, 1800–2050: segundos de arco en longitud y millonésimas en distancia. Ajustado a las efemérides de la NASA (JPL Horizons) con pruebas/ajusta-jupiter.js
const PER={brhaspati:[[-115.8,549.1,-17,39],[2,2,199.3,-1,-2,-541],[1,2,129.6,-17.8,-12,-64],[2,5,-1081.7,-140.2,-17,-42],[2,3,50.3,-67.4,-140,-103],[1,1,-79.1,1.4,3,124],[3,3,17.7,-4.2,-11,-59],[3,5,-20.9,52,125,51],[1,5,13.8,55.9,-136,36],[3,4,-8.5,12.8,38,25],[2,4,7.7,16.1,17,-10],[3,2,11.8,-2.4,-7,-36],[1,0,-24.3,88.6,216,64],[0,1,-10.1,9.3,-8,-15],[2,1,-5.1,3,9,14],[1,3,-4.5,8.8,-4,1],[4,4,3.4,0.9,3,-13]],
sani:[[297.6,-1352.1,704,107],[1,2,-474.9,-331.2,-571,421],[2,5,2747.1,289.3,39,350],[1,1,9.6,29.2,68,850],[0,1,-197.9,-590.6,1448,-484],[2,4,-86.5,-341.4,-802,223],[2,6,-223.8,-177.6,454,-536],[2,2,-33.9,-1.5,-6,153],[2,3,32.7,-31.8,-105,-113],[1,3,-97.1,-441.4,619,-356],[1,5,-0.4,-8.8,11,10],[3,3,-6.9,-0.2,-1,34],[4,8,7.4,-8.9,-19,-25],[3,8,-99.8,-123.1,135,-210],[3,7,-82.2,-123.6,-219,44],[3,4,2.8,-3.7,-18,-13],[2,1,3.1,0.9,9,10]]};
function helio(p,jd){const h=helio0(p,jd),q=PER[p],T=(jd-2451545)/36525;if(!q||T<=-2||T>=.5)return h;const J=(34.351484+3034.9056746*T)*D,S=(50.077471+1222.1137943*T)*D;let l=q[0][0]+q[0][1]*T,r=q[0][2]+q[0][3]*T;for(let n=1;n<q.length;n++){const[i,j,a,b,c,d]=q[n],x=i*J-j*S,s=sin(x),k=cos(x);l+=a*s+b*k;r+=c*s+d*k}l*=D/3600;r=1+r/1e6;const c=cos(l)*r,s=sin(l)*r;return[h[0]*c-h[1]*s,h[0]*s+h[1]*c,h[2]*r]}
function helio0(p,jd){const T=(jd-2451545)/36525,q=(T>-2&&T<.5?EL:EL2)[p],[a,e,I,L,w,O]=[0,1,2,3,4,5].map(i=>q[i]+q[i+6]*T),mas=q[12]?q[12]*T*T+q[13]*cos(q[15]*T*D)+q[14]*sin(q[15]*T*D):0,m=((((L-w+mas+180)%360)+360)%360-180)*D;let E=m;for(let i=0;i<8;i++)E-=(E-e*sin(E)-m)/(1-e*cos(E));
 const x=a*(cos(E)-e),y=a*sqrt(1-e*e)*sin(E),o=(w-O)*D,n=O*D,i=I*D;return[(cos(o)*cos(n)-sin(o)*sin(n)*cos(i))*x+(-sin(o)*cos(n)-cos(o)*sin(n)*cos(i))*y,(cos(o)*sin(n)+sin(o)*cos(n)*cos(i))*x+(-sin(o)*sin(n)+cos(o)*cos(n)*cos(i))*y,sin(o)*sin(i)*x+cos(o)*sin(i)*y]}
// la Luna vista desde la Tierra: longitud, latitud y distancia (Meeus, cap. 47, terminos mayores), en el mismo sistema que los planetas
const LL=[[0,0,1,0,6.288774],[2,0,-1,0,1.274027],[2,0,0,0,.658314],[0,0,2,0,.213618],[0,1,0,0,-.185116],[0,0,0,2,-.114332],[2,0,-2,0,.058793],[2,-1,-1,0,.057066],[2,0,1,0,.053322],[2,-1,0,0,.045758],[0,1,-1,0,-.040923],[1,0,0,0,-.03472],[0,1,1,0,-.030383],[2,0,0,-2,.015327],[0,0,1,2,-.012528],[0,0,1,-2,.01098],[4,0,-1,0,.010675],[0,0,3,0,.010034],[4,0,-2,0,.008548],[2,1,-1,0,-.007888],[2,1,0,0,-.006766],[1,0,-1,0,-.005163],[1,1,0,0,.004987],[2,-1,1,0,.004036],[2,0,2,0,.003994],[4,0,0,0,.003861],[2,0,-3,0,.003665],[2,-1,-2,0,.00239],[1,0,1,0,-.002348],[2,-2,0,0,.002236],[0,1,2,0,-.00212],[0,2,0,0,-.002069],[2,-2,-1,0,.002048],[2,0,1,-2,-.001773],[2,0,0,2,-.001595],[4,-1,-1,0,.001215],[0,0,2,2,-.00111],[3,0,-1,0,-.000892],[2,1,1,0,-.00081],[4,-1,-2,0,.000759],[0,2,-1,0,-.000713],[2,2,-1,0,-.0007],[2,1,-2,0,.000691],[2,-1,0,-2,.000596],[4,0,1,0,.000549],[0,0,4,0,.000537],[4,-1,0,0,.00052]],
LB=[[0,0,0,1,5.128122],[0,0,1,1,.280602],[0,0,1,-1,.277693],[2,0,0,-1,.173237],[2,0,-1,1,.055413],[2,0,-1,-1,.046271],[2,0,0,1,.032573],[0,0,2,1,.017198]],
LR=[[0,0,1,0,-20905.355],[2,0,-1,0,-3699.111],[2,0,0,0,-2955.968],[0,0,2,0,-569.925],[2,0,-2,0,246.158],[2,-1,0,0,-204.586],[2,0,1,0,-170.733],[2,-1,-1,0,-152.138],[0,1,-1,0,-129.62],[1,0,0,0,108.743],[0,1,1,0,104.755]];
const prec=T=>1.396971*T+.000309*T*T;// la equinoccial se corre 1,4 grados por siglo
function luna(jd){const T=(jd-2451545)/36525,a=[297.8501921+445267.1114034*T-.0018819*T*T+T*T*T/545868,357.5291092+35999.0502909*T-.0001536*T*T,134.9633964+477198.8675055*T+.0087414*T*T+T*T*T/69699,93.272095+483202.0175233*T-.0036539*T*T].map(q=>q%360*D),E=1-.002516*T-.0000074*T*T,ex=(.003958*sin((119.75+131.849*T)*D)+.001962*sin((218.3164477+481267.88123421*T)%360*D-a[3])+.000318*sin((53.09+479264.29*T)%360*D)),s=(L,f)=>{let r=0;for(const q of L)r+=q[4]*E**abs(q[1])*f(q[0]*a[0]+q[1]*a[1]+q[2]*a[2]+q[3]*a[3]);return r};
 return{l:(218.3164477+481267.88123421*T-.0015786*T*T+T*T*T/538841+s(LL,sin)+ex-prec(T))%360*D,b:s(LB,sin)*D,r:(385000.56+s(LR,cos))/385000.56}}
const nudo=jd=>{const T=(jd-2451545)/36525;return(125.0445479-1934.1362891*T+.0020754*T*T-prec(T))*D};
const geo=(p,jd)=>{const t=helio('tierra',jd);if(p==='surya')return t.map(c=>-c);const h=helio(p,jd);return h.map((c,i)=>c-t[i])};
function eclipse(k,soloHora){const T=k/1236.85,luna=abs(((k%1)+1)%1-.5)<.01,M=(2.5534+29.1053567*k-.0000014*T*T)*D,A=(201.5643+385.81693528*k+.0107582*T*T)*D,F=(160.7108+390.67050284*k-.0016118*T*T)*D,O=(124.7746-1.56375588*k+.0020672*T*T)*D,E=1-.002516*T-.0000074*T*T;
 let jd=2451550.09766+29.530588861*k+.00015437*T*T;if(!soloHora&&abs(sin(F))>.36)return null;const F1=F-.02665*D*sin(O),A1=(299.77+.107408*k-.009173*T*T)*D;
 jd+=(luna?-.4065:-.4075)*sin(A)+(luna?.1727:.1721)*E*sin(M)+.0161*sin(2*A)-.0097*sin(2*F1)+.0073*E*sin(A-M)-.005*E*sin(A+M)-.0023*sin(A-2*F1)+.0021*E*sin(2*M)+.0012*sin(A+2*F1)+.0006*E*sin(2*A+M)-.0004*sin(3*A)-.0003*E*sin(M+2*F1)+.0003*sin(A1)-.0002*E*sin(M-2*F1)-.0002*E*sin(2*A-M)-.0002*sin(O);if(soloHora)return jd;
 const P=.207*E*sin(M)+.0024*E*sin(2*M)-.0392*sin(A)+.0116*sin(2*A)-.0073*E*sin(A+M)+.0067*E*sin(A-M)+.0118*sin(2*F1),Q=5.2207-.0048*E*cos(M)+.002*E*cos(2*M)-.3299*cos(A)-.006*E*cos(A+M)+.0041*E*cos(A-M),g=(P*cos(F1)+Q*sin(F1))*(1-.0048*abs(cos(F1))),u=.0059+.0046*E*cos(M)-.0182*cos(A)+.0004*cos(2*A)-.0005*cos(M+A),n=.5458+.04*cos(A),a=abs(g);
 const r={k,jd,luna,g,sube:cos(F)>0};
 if(luna){const mu=(1.0128-u-a)/.545,mp=(1.5573+u-a)/.545;if(mp<=0)return null;return Object.assign(r,{tipo:mu>=1?'total':mu>0?'parcial':'de penumbra',mag:mu>0?mu:mp,sombra:(.7403-u)/.2725,penumbra:(1.2848+u)/.2725,lado:abs(g)/.2725*Math.sign(g),vel:n/.2725})}
 if(a>1.5433+u)return null;const w=.00464*sqrt(Math.max(0,1-g*g)),us=u-w,raz=.5461/(.5461+2*us),central=a<.9972;
 return Object.assign(r,{tipo:central?(us<0?(u<0?'total':'híbrido'):'anular'):a>.9972+abs(u)?'parcial':u<0?'total':'anular',mag:central?raz:(1.5433+u-a)/(.5461+2*u),raz,lado:(central?0:a-.9972)/(.5461+us)*(1+raz)*Math.sign(g),vel:(n-.2618*.75*sqrt(Math.max(0,1-g*g)))/(.5461+us)*(1+raz)})}
// El reloj de dentro es uniforme. La Tierra gira cada vez más despacio: para fechas antiguas hay que sumar unas horas (Delta T, en segundos; Morrison y Stephenson)
const DT=[[-500,17190],[0,10580],[500,5710],[1000,1570],[1500,200],[1600,120],[1700,9],[1800,14],[1850,7],[1900,-3],[1950,29],[1970,40],[1990,57],[2005,65],[2030,71],[2100,203],[2500,1460],[3000,4435]];
const desfase=jd=>{const y=2000+(jd-2451545)/365.2425;if(y<=-500)return .199;for(let i=1;i<DT.length;i++)if(y<DT[i][0]){const[a,b]=DT[i-1],[c,d]=DT[i];return(b+(d-b)*(y-a)/(c-a))/86400}return .0513};
const deFecha=ms=>{const j=ms/864e5+2440587.5;return j+desfase(j)},ahora=()=>deFecha(Date.now()),fecha=jd=>new Date((jd-desfase(jd)-2440587.5)*864e5);
// longitud vista desde la Tierra, en radianes, de cualquiera de los nueve
const DE={sol:'surya',mercurio:'budha',venus:'sukra',marte:'mangala',jupiter:'brhaspati',saturno:'sani',urano:'urano',neptuno:'neptuno',pluton:'pluton'},lon=(k,jd)=>{if(k==='luna')return luna(jd).l;if(k==='rahu')return nudo(jd);if(k==='ketu')return nudo(jd)+Math.PI;let g=geo(DE[k],jd);g=geo(DE[k],jd-Math.hypot(...g)*.00577552);return Math.atan2(g[1],g[0])},marcha=(k,jd)=>{const d=lon(k,jd+.25)-lon(k,jd-.25);return Math.atan2(sin(d),cos(d))*2/D};
const PL={budha:{n:'Mercurio',a:7,l:22,c:'#8FD45A',y:328,s:.368,r:.387,t:'Da 22 lazos en 7 años, unos tres por año. Es el más apretado porque nunca se aleja del Sol.'},
sukra:{n:'Venus',a:8,l:5,c:'#FFF3D8',y:358,s:.725,r:.723,t:'En 8 años dibuja una flor de cinco pétalos, y luego vuelve a empezar casi en el mismo sitio. Cada pétalo es una vez que se acerca a la Tierra.'},
mangala:{n:'Marte',a:15,l:7,c:'#FF6A4C',y:388,s:.649,r:.656,t:'Da 7 lazos en 15 años. Cada lazo tiene un tamaño distinto, porque su camino es el más ovalado de los que están fuera.'},
brhaspati:{n:'Júpiter',a:12,l:11,c:'#F6CB5C',y:418,s:.197,r:.192,t:'Da 11 lazos en 12 años, uno por cada signo que cruza.'},
sani:{n:'Saturno',a:29,l:28,c:'#8AA6F2',y:448,s:.11,r:.105,t:'Da 28 lazos en 29 años. Son los más pequeños, porque es el que está más lejos.'}};
const JD0=2461390;// 15 de diciembre de 2026
for(const p in PL){const o=PL[p],n=Math.max(900,o.l*70);o.p=[];o.max=0;for(let i=0;i<=n;i++){const g=geo(p,JD0+i/n*o.a*365.25);o.p.push(g);o.max=Math.max(o.max,Math.hypot(g[0],g[1]))}}
function lista(n){const k0=Math.floor((ahora()-2451550.1)/29.530588861*2)/2,l=[];for(let i=-2;l.length<n&&i<400;i++){const e=eclipse(k0+i/2);if(e&&e.jd>ahora()-.2)l.push(e)}return l}
return{geo,helio,luna,nudo,prec,lon,marcha,eclipse,ahora,fecha,deFecha,PL,JD0,lista}})();
