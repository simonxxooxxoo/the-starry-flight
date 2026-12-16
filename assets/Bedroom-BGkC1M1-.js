import{$t as e,An as t,Gn as n,Hn as r,Jn as i,Ln as a,Lt as o,M as s,Q as c,Qt as l,S as u,St as d,Tt as f,Vn as p,W as m,Wt as h,an as g,bn as _,en as v,et as y,i as b,it as x,jt as S,qn as C,r as w,st as T,tn as E,tt as D,un as O,yt as ee}from"./WingPigment-BbSavh1c.js";import{t as te}from"./RoomWarmup-Dv7drwln.js";var k=(e,t,n,r)=>l.clamp(Number.isFinite(Number(e))?Number(e):t,n,r);function A(e,t,n=1){let r=e.getAttribute(`position`),i=new T(t),a=[],o=[];for(let e=0;e<r.count;e++){let t=.84+.18*Math.sin(r.getX(e)*53+Math.sin(r.getY(e)*18+n)*1.8+r.getZ(e)*24);a.push(i.r*t,i.g*t,i.b*t),o.push(t)}return e.setAttribute(`color`,new d(a,3)),e.userData.pigmentShade=o,e}function j(e,t,{rings:n=32,sides:r=40,folds:i=7,depth:a=.08,seed:o=1,twist:s=0}={}){let c=[],l=[],u=[];for(let u=0;u<=n;u++){let d=u/n,f=e(d),[p,m]=t(d);for(let e=0;e<r;e++){let t=e/r*Math.PI*2+s*d,n=1+a*Math.cos(t*i+Math.sin(d*4+o)*.65)*(Math.sin(Math.PI*d)*.6+.4);c.push(f.x+Math.cos(t)*p*n,f.y,f.z+Math.sin(t)*m*n),l.push(e/r,d)}}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=n+r,o=i+r;u.push(n,i,a,i,o,a)}for(let[t,i]of[[0,!1],[n,!0]]){let a=e(t/n),o=c.length/3;c.push(a.x,a.y,a.z),l.push(.5,t/n);for(let e=0;e<r;e++){let n=t*r+e,a=t*r+(e+1)%r;u.push(...i?[o,n,a]:[o,a,n])}}let f=new D;return f.setAttribute(`position`,new d(c,3)),f.setAttribute(`uv`,new d(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function M(e={}){let t=k(e.length,.62,.16,2.5),n=k(e.shoulderWidth,.3,.12,1.1),r=Math.round(k(e.folds,8,3,18)),a=k(e.drape,.64,0,1),o=k(e.seed,1,0,9999),s=k(e.foldDepth,.2,0,.5),c=k(e.gravity,.75,0,1),u=k(e.sidePull,0,-1,1),d=k(e.forwardDrape,0,-.4,.6),f=k(e.asymmetry,0,0,1),p=k(e.twist,0,-2,2),h=k(e.gather,0,0,1),g=k(e.sleeveLength,1,.3,1.25),_=e.sleeves!==!1,v=[],y=e=>Math.sin(e*2.5+o)*n*.1*a*e,b=e=>new i(y(e)+u*e**1.35,-e*t,Math.sin(e*3.1)*.018*a+d*e**1.7);v.push(j(b,e=>{let t=l.smoothstep(e,0,.13),r=.76+.11*Math.sin(e*4.1);return[n*(.13+.37*t)*r*(1-.45*h*e),.02+.019*Math.sin(Math.PI*e)]},{folds:r,depth:s,seed:o,twist:p}));for(let e of _?[-1,1]:[]){let t=(.65+c*.2)*g*(1-e*f*.18),r=(t,r,a=0)=>b(t).add(new i(e*n*r,0,a)),l=new x([r(.13,.31),r(t*.4,.6-a*.06,.012),r(t*.72,.68-c*.13,.025),r(t,.57-c*.1,.045)]);v.push(j(e=>l.getPoint(e),e=>[n*(.18-.08*e),.033-.016*e],{rings:26,sides:24,folds:5,depth:s,seed:o+e,twist:p*.6}))}let S=m(v);return v.forEach(e=>e.dispose()),A(S,e.color||`#456bbb`,o),S.computeBoundingBox(),S.computeBoundingSphere(),S.userData.clothParameters={length:t,shoulderWidth:n,folds:r,drape:a,foldDepth:s,gravity:c,seed:o,sidePull:u,forwardDrape:d,asymmetry:f,twist:p,gather:h,sleeveLength:g,sleeves:_},S}function ne(e={}){let t=k(e.radius,.17,.06,.6),r=k(e.crownHeight,.075,.02,.3),a=new o([[0,r],[t*.38,r],[t*.54,r*.85],[t*.58,.012],[t*.85,0],[t,-.007],[t,-.016],[t*.56,-.02],[0,-.02]].reverse().map(e=>new C(...e)),56);a.rotateX(Math.PI/2);let s=a.getAttribute(`position`);for(let e=0;e<s.count;e++){let n=s.getX(e),r=s.getY(e),i=s.getZ(e),a=Math.hypot(n,r)/t;s.setXYZ(e,n*.92,r,i+Math.sin(Math.atan2(r,n)*3+.7)*t*.1*a*a)}let c=new n(new x([new i(-.02,t*.65,0),new i(-.012,t*1.18,0),new i(.016,t*1.16,0),new i(.027,t*.65,0)]),16,.005,8,!1),l=m([a,c]);return a.dispose(),c.dispose(),l.computeVertexNormals(),A(l,e.color||`#c2a24b`,4),l.computeBoundingBox(),l.computeBoundingSphere(),l}var re=`vObjectPosition = transformedPosition;`,ie=`vObjectNormal = normalize(transformedNormal);`,ae=`return (vObjectPosition - uBoundsMin) / size;`;function oe(e){let t=e.getMaterials();if(t.some(e=>!e.vertexShader.includes(re)||!e.vertexShader.includes(ie)||!e.fragmentShader.includes(ae)))return!1;for(let e of t){let t=e.customProgramCacheKey();e.customProgramCacheKey=()=>t+`:room-furniture`,e.vertexShader=`
      attribute vec3 woodPoint, woodNormal;
      attribute vec4 woodBox;
      varying vec4 vRoomBox;
    `+e.vertexShader.replace(re,`vObjectPosition = woodPoint; vRoomBox = woodBox;`).replace(ie,`vObjectNormal = normalize(woodNormal);`),e.fragmentShader=`varying vec4 vRoomBox;
`+e.fragmentShader.replace(ae,`return vRoomBox.w < .5 ? vRoomBox.xyz : (vObjectPosition - uBoundsMin) / size;`)}return e.traverse(e=>{if(!e.userData.nprMaterialInstance)return;let t=e.geometry;t.setAttribute(`woodPoint`,t.attributes.position),t.setAttribute(`woodNormal`,t.attributes.normal),t.setAttribute(`woodBox`,t.attributes.position)}),!0}async function se(t,n){let r=t.reduce((e,t)=>e+t.geometry.drawRange.count,0),o=t.reduce((e,{geometry:t})=>e+Math.min(t.attributes.position.count,t.drawRange.count),0),s=new(o>65535?Uint32Array:Uint16Array)(r),l={position:new Float32Array(o*3),normal:new Float32Array(o*3),uv:new Float32Array(o*2),woodPoint:new Float32Array(o*3),woodNormal:new Float32Array(o*3),woodBox:new Float32Array(o*4)};t.some(e=>e.geometry.hasAttribute(`stillLife`))&&(l.stillLife=new Uint16Array(o*4));let u=new c,d=new i,f=new i,p=new e,m=0,h=0;for(let e of t){n&&await n();let t=e.parent.matrix,r=t.determinant()<0;p.getNormalMatrix(t);let{attributes:a,boundingBox:o,index:c,drawRange:g}=e.geometry;o.getSize(f).max(new i(1e-4,1e-4,1e-4));let _=new Uint32Array(a.position.count);for(let e=0;e<g.count;++e){let n=c.getX(g.start+e);if(!_[n]){let e=m*3;if(d.fromBufferAttribute(a.position,n).toArray(l.woodPoint,e),d.applyMatrix4(t).toArray(l.position,e),u.expandByPoint(d),d.fromArray(l.woodPoint,e).sub(o.min).divide(f).toArray(l.woodBox,m*4),d.fromBufferAttribute(a.normal,n).toArray(l.woodNormal,e),d.applyNormalMatrix(p).toArray(l.normal,e),l.uv[2*m]=a.uv.getX(n),l.uv[2*m+1]=a.uv.getY(n),a.stillLife){let e=a.stillLife.array;for(let t=0;t<4;t++)l.stillLife[4*m+t]=e[4*n+t]}_[n]=++m}let i=r&&e%3?e%3==1?1:-1:0;s[h+++i]=_[n]-1}}n&&await n();let g=new D;for(let[e,t]of Object.entries(l)){let n=e===`uv`?2:e===`woodBox`||e===`stillLife`?4:3;g.setAttribute(e,new y(t.subarray(0,n*m),n,e===`stillLife`))}return g.setIndex(new y(s,1)),g.boundingBox=u,g.boundingSphere=u.getBoundingSphere(new a),t[0].userData.nprMaterialInstance.prepareGeometry(g),g}async function ce(e,t,n,r=[e]){if(!oe(e))return;let i=new Map;for(let e of r)for(let t of e.children)if(!(!t.isGroup||!t.visible||t.matrixAutoUpdate))for(let n of t.children){if(!n.visible||!n.isMesh||!n.userData.nprMaterialInstance||n.material.transparent||!n.material.depthWrite)continue;let t=n.geometry;if(!t.index||!t.attributes.uv||t.drawRange.count>9e3||!t.drawRange.count)continue;let r=[e.id,n.material.id].join(`/`);i.has(r)||i.set(r,[]),i.get(r).push(n)}for(let e of i.values()){if(e.length<3)continue;let r=await se(e,n);t.add(r);let i=e[0].material,a=new E(r,i);a.name=`Arles / `+i.name,a.userData.slots=e.map(e=>e.name),e[0].parent.parent.add(a);for(let t of e){let e=t.parent;t.removeFromParent(),e.children.length||e.removeFromParent()}}}var le=(e,t,n)=>e+(t-e)*n,ue=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function N(e,t=(e,t,n)=>[e,t,n]){let n=[],r=[],a=[],o=[],s=()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296;function c(e,i,o,s,c,l,u,d){n.push(...t(e,i,o)),r.push(s[0]*d,s[1]*d,s[2]*d),a.push(c,l,u)}function l(e,t){o.push(e,e+t,e+1,e+1,e+t,e+t+1)}function u(e,t,r,a=.2,u=t*.68,d=1,f=1){let p=new x(e.map(([e,t])=>new i(e,t,0))),m=0,h=p.getPoints(Math.max(3,(e.length-1)*3,Math.ceil(e.slice(1).reduce((t,[n,r],i)=>t+Math.hypot(n-e[i][0],r-e[i][1]),0)/.67))),[g,_,v,y]=r.map(ue),b=t>.225&&u>.095,S=b?8:5,C=n.length/3,w=s()*7.17,T=s()*23;for(let e=0;e<h.length;e++){let n=h[Math.max(0,e-1)],r=h[Math.min(h.length-1,e+1)],i=h[e].x,p=h[e].y,x=e/(h.length-1);m+=n.distanceTo(h[e]);let E=w+m,D=t*le(d,f,x)*(.5+.037*Math.sin(E*1.51)+.043*(s()-.5)),O=D/Math.max(1e-4,Math.hypot(r.x-n.x,r.y-n.y)),ee=(n.y-r.y)*O,te=(r.x-n.x)*O,k=.073*Math.sin(E*1.34)+.039*(s()-.5),A=a+D*(.036*Math.sin(1.6*E)+.03*(s()-.5)),j=1+.046*Math.sin(E*.97)+.054*(s()-.5),M=(e,t,n,r=1,a=e)=>c(i+(e+k)*ee,p+(e+k)*te,A-u*t,n,T+m,w+a*D,0,r*j);if(M(-1,1,y,.84,-2),M(-1,.08,g,1,-1.1),b?(M(-.82+.09*Math.sin(E*2.1),.02,g),M(-.7+.1*Math.sin(E*2.1),0,_),M(.42+.15*Math.cos(E*1.47),0,_,1.09),M(.65+.08*Math.cos(E*1.77),.014,v,.94+.12*Math.sin(2.26*E))):M(-.21,0,_),M(1,.11,b?_:v),M(1,1,y,.92,2),e){let t=C+(e-1)*S;for(let e=0;e<S-1;e++)l(t+e,S);o.push(t,t+S-1,t+S,t+S,t+S-1,t+2*S-1)}}for(let e of[C,C+S*(h.length-1)])for(let t=1;t<S-1;t++)o.push(e,e+t,e+t+1)}function f(e,t,n,r,i=n){u(e,t,[n,n,i,n],r,Math.min(.074,t*.29),.23,.1)}function p(e,t,r=6,i=9){let[a,o,u]=e.map(ue),d=n.length/3,f=s()*13.6;for(let e=0;e<=r;e++){let n=e/r,p=.52+.46*Math.sin(10.31*n+f),m=.92+.15*s();for(let h=0;h<=i;h++){let g=h/i,[_,v,y]=t(n,g);c(_,v,y,a.map((e,t)=>le(le(e,o[t],.14+.57*g+.15*p),u[t],.36*p*p)),v+f+_*.056,_-.041*v,1,m*(.965+.073*s())),e<r&&h<i&&l(d+e*(i+1)+h,i+1)}}}function m(e,t,i){let s=new D;s.setAttribute(`position`,new d(n,3)),s.setAttribute(`color`,new d(r,3)),s.setAttribute(`grain`,new d(a,3)),s.setIndex(o),s.computeBoundingBox(),s.computeBoundingSphere(),i.add(s);let c=new E(s,t);return c.name=`Arles / `+e,c}return{bar:u,dab:f,pane:p,mesh:m}}function de(e,n){return new t({name:`Arles / enamels`,side:2,vertexColors:!0,uniforms:e,toneMapped:!1,vertexShader:`
      attribute vec3 grain;
      varying vec3 mark, hue;
      void main(){
        mark=grain;
        hue=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:n+`
      varying vec3 mark, hue;
      void main(){
        vec2 uv=mark.xy;
        float glass=mark.z;
        uv.y+=.049*sin(uv.x*1.13+uv.y*2.43)+.024*sin(uv.y*5.38-1.87*uv.x);
        vec2 wood=uv.yx*vec2(.247,.082);
        vec3 load=texture2D(roomWood,wood).rgb-vec3(.66,.52,.147);
        vec3 fleck=texture2D(roomWall,uv.yx*vec2(.44,.107)).rgb-vec3(.61,.67,.79);
        vec2 a=oil(uv*vec2(.263,1.18));
        vec2 b=oil(uv*vec2(.458,3.21)+vec2(.54,.318));
        float ridge=a.x+.75*b.x;
        float pick=.12*a.y+.09*b.y;
        vec3 c=hue+(.55*load+.48*fleck)*(.65+.32*hue);
        c+=ridge*(.12+.26*hue)+vec3(.62,.48,-.46)*pick;
        c+=vec3(.2,.16,.09)*smoothstep(.24,.68,ridge+.73*fleck.b);
        c+=glass*(.29*fleck+.24*load);
        gl_FragColor=vec4(roomAir(c,ridge+pick),1.);
      }`})}var fe=[1120051,2434625,4350329,2303805],P=[1579579,3160426,5993380,2107209],pe=[5780508,13997878,16768883,9986343],F=[7758140,15124069,16777135,13012026],I=[1057057,1593662,7971665,1520187],L=[4342116,14204092,16772818,9863060],R=[2501193,9672861,15065022,6316407],z=[3292262,7578254,13294256,5330042],B=[499e4,11814692,15898695,7550772],me=[1253435,2701673,2444907],he=[593448,1382227,2377057],V=(e,t,n,r,i=0,a=Math.PI,o=12)=>Array.from({length:o+1},(s,c)=>{let l=i+(a-i)*c/o;return[e+n*Math.cos(l),t+r*Math.sin(l)]}),ge=(e,t,n)=>[e+.051*t+.072*Math.sin(e+t*.84),t-.064*e+.093*Math.cos(e*.77-t*.21),n+.13*Math.sin(e*.81+t*.26)];function _e(){let e=N(731,(e,t,n)=>[e-.059*t-.112*Math.cos(t),t+.044*e+.08*Math.sin(t+e),n+.027*t*e]),{pane:t,bar:n,dab:r}=e;t(he,(e,t)=>[(e-.5)*6.44,-5.6+t*(7.52+3.51*Math.sin(Math.acos(2*e-1))),-.26],22,10);for(let[e,t,r,i]of[[.09,.91,pe,.11],[0,.62,F,.29],[-.42,.46,I,.43]]){let a=3.52+e;n(V(0,1.86,a,3.91+e),t,r,i);for(let e of[-1,1])n([[a*e,1.89],[e*a,-1],[e*(a+.14),-5.9]],t,r,i+.024)}for(let[e,t]of[[.72,.21],[1.52,.29],[2.56,.23]])n([[.08,1.91],[3.08*Math.cos(e),1.9+3.53*Math.sin(e)]],t,I,.35);for(let e of[1.88,-.67,-3.1])n([[-3.13,e],[.2,e+.04],[3.09,e-.04]],e>0?.45:.24,I,.49);n([[-.05,-5.69],[-.14,-2],[.08,1.86]],.32,I,.49),n([[-3.8,-5.55],[3.8,-5.64]],.59,pe,.37,.7),n([[-4.32,-6.02],[-1.3,-5.92],[4.25,-6.11]],.52,F,.8,1.42);for(let e of[-1,1]){for(let t of[-5.1,-2.28,.4,1.85])n([[3.18*e,t],[4.03*e,t-.07]],t>1?.47:.23,F,.42);r([[e*3.59,-4.4],[e*3.55,-2.1],[e*3.5,-.85]],.13,16770959,.46),r([[e*2.84,2.27],[e*2.16,2.74]],.11,6070920,.08)}return n([[-.53,5.64],[-.59,6.39],[.29,6.46],[.5,5.64]],.39,F,.58),e}function ve(){let e=N(835,(e,t,n)=>[e+.84*Math.sin(.32*t+.18)-.082*t,t+.18*Math.cos(.77*e+.65)+.015*t*e,n-.21*Math.cos(e*.73+.5*t)]),{bar:t,pane:n,dab:r}=e;n([1645649,2501243,2375323],(e,t)=>{let n=7.2*(e-.5);return[n,-7.24+(10.62+4.77*(1-Math.abs(n/3.6)**1.62))*t,-.275]},18,11);for(let e of[-1,1]){for(let[n,r,i,a,o]of[[3.91,8.83,1.02,P,.05],[3.71,8.42,.77,R,.26],[3.36,7.82,.24,fe,.49]])t([[e*n,-7.28],[e*n,-2.55],[e*n,2.99],[e*n*.9,4.46],[e*n*.58,6.36],[0,r]],i,a,o,.86);t([[e*3.46,1.3],[e*1.81,4.13],[e*.23,1.32]],.36,R,.51),t([[e*1.81,-7.08],[e*1.72,-1],[e*1.76,4.01]],.205,R,.41);for(let n of[-6,-3.51,-1.14,1.54])t([[3.52*e,n],[1.12*e,n-.13],[0,n-.06]],.151,fe,.115);for(let n of[-.52,1.57,3.67])t(V(1.4*e+.52*Math.cos(n),4.93+.63*Math.sin(n),.51,.61,n-1.83,n+1.83,7),.235,R,.5);for(let t of[-6.86,-2.74,.72,3.55])r([[e*4.08,t],[e*3.47,t+.08]],.17,4408414,.49);r([[e*3.81,-5.88],[e*3.72,-3.16],[e*3.64,-1.14]],.2,15392439,.5)}return t([[0,-7.24],[-.06,-1.23],[0,3.62],[.15,5.72]],.38,R,.39),t(V(.05,6.59,.68,.78,0,Math.PI*2),.24,R,.52),t([[-4.26,-7.04],[0,-7.29],[4.24,-6.92]],.73,R,.62,1.11),t([[-4.56,-7.71],[.31,-7.91],[4.46,-7.57]],.72,P,.73,1.31),e}function ye(){let e=N(416,ge),{pane:t,bar:n,dab:r}=e;t(me,(e,t)=>[5.82*(e-.5),-4.1+8.16*t,-.28]);for(let e of[-1,1]){n([[e*3,-4.42],[e*2.99,.6],[e*3.17,4.48]],.76,L,.15);let t=e===1?2.26:3.41;for(let r=0;r<13;r++){let i=-3.87+r*.634;n([[e*3.28,i],[e*(3.38+t*.52),i-.12],[e*(3.28+t),i-.25*e]],.68,r%3==0?[4473705,7900821,12041146,6053239]:z,r*.014+.14,.46)}for(let r of[3.32,3.3+t])n([[e*r,-4.31],[e*(r+.11),4.22]],.43,z,.42);for(let r of[-4.19,4.11])n([[3.2*e,r],[(3.54+t)*e,r-.25*e]],.4,z,.51);r([[e*2.49,2.8],[e*2.45,1.96]],.095,8623553,.04)}for(let e of[-4.17,4.26])n([[-3.51,e],[-.61,e+.11],[3.71,e]],.86,L,.45);for(let e of[-1.38,1.36])n([[-2.93,e],[3,e+.05]],.39,L,.21);n([[-.07,-4.11],[.1,-.15],[0,4.14]],.42,L,.27),n([[-3.88,-4.21],[.4,-4.34],[3.64,-4.16]],.39,R,.94,1.62),n([[-3.13,-3.31],[-1.31,-3.55],[.68,-3.46]],1.45,B,1.25),n([[-3.48,-2.66],[.97,-2.84]],.38,B,1.5);let i=[2510902,6584368,1523265,9411382,9541457,13290081];for(let e=0;e<31;e++){let t=-3.23+4.21*(e*.382%1),n=-2.81+.87*Math.sin(2.31*e),a=.62*Math.cos(e*4),o=.63*Math.sin(e*4),s=1.53+e*.013;r([[t-a,n-.41],[t+.19,n+.06],[t+a,n+o]],.85,i[e%4],s),r([[t-.54*a,n-.34],[t+.18,n+.12],[t+a,n+o]],.31,i[3+e%3],s+.024)}for(let[e,t,n,i]of[[-3.1,-1.55,.54,1],[-2.23,-1.01,.57,0],[-1.21,-2.14,.49,1],[-.66,-1.26,.68,1],[.37,-1.61,.46,0],[1.27,-2.71,.53,1],[-3.17,-3.34,.43,0],[-2.43,-2.51,.33,1],[-.26,-3.07,.34,0]]){let a=i?[10760476,14434337,14773040,16749396]:[9732954,16768669,16773053,16775908];r([[e*.81,-2.98],[e-.22,t-.41],[e,t]],.17,8557120,1.97);for(let i=0;i<9;i++){let o=2.41*i,s=n*Math.cos(o),c=n*Math.sin(o);r([[e,t],[e+.51*s-.24*c,t+.54*c],[e+s,t+c]],n*(.85+.19*Math.cos(i)),a[c<-.17?0:1+i%3],2.02+.016*i)}r([[e-.22,t-.06],[e-.08,t+.12],[e+.24,t+.17]],.23,16764483,2.19)}return e}function be(){let e=N(142,ge),{pane:t,bar:n,dab:r}=e;t([14186289,16174426,13200195],(e,t)=>[(e-.5)*6,-3.05+t*6.36,-.11]),t([8694461,14276031,8754606],(e,t)=>[(e-.5)*7,2.7+(3.5-.34*e)*t*(1-Math.abs(e*2-1)),-.08]);for(let e of[-1,1]){n([[e*3.26,-3.62],[e*3.09,1.11],[e*3.11,3.21]],.72,P,.36),n([[e*5.12,1.7],[e*2.64,4.28],[.13,6.56]],1.6,B,.36,1.49),n([[e*5.63,1.53],[e*2.74,4.36],[-.22*e,6.91]],.67,B,.85,1.33),n([[e*4.81,1.07],[.08,5.8]],.43,P,.58);for(let t=1;t<=5;t++){let n=t*.93;r([[e*(n+.6),6.75-n],[e*(n-.49),6.26-n]],.32,7550007,.92)}r([[e*2.47,-2.28],[e*2.46,-.92]],.21,16771232,.31)}return n([[-3.48,2.79],[.29,2.89],[3.57,2.66]],.72,P,.31),n([[-.2,-3.29],[.06,1.25],[.02,2.78]],.51,P,.46),n([[-3,-.35],[3.2,-.29]],.45,P,.35),n([[-3.69,-3.45],[0,-3.24],[3.89,-3.31]],.92,P,.61,1.32),n([[-4.02,-3.09],[-.55,-2.87],[3.78,-2.94]],.31,L,.8),e}var H=[[_e,`Yellow house`,-21.7,31.4,144,1.13,.39,-.23,-.101],[ye,`Auvers shutters`,17.42,27.86,151,1.29,-.37,.16,.077],[ve,`Auvers lancet`,-28.2,13.65,174,1.37,.61,.23,.063],[be,`Saintes dormer`,17.55,12.38,184,1.23,-.58,-.25,-.091]],U=[858923,1198126,7510099,1649719],W=[464421,930344,2975043,1122094],G=[1582917,6453936,12244698,3425899],K=[3360084,13949875,16772256,8627363],q=[4533024,12617512,16768878,7950373];function xe(e,t,n){let r=e/12.3,i=t/14.45;return[e+.47*i-.37*Math.sin(3.71*i+.12)+.32*r*Math.sin(4.2*i-.8),t+.76*Math.sin(2.96*r-.84*i)+r*(.94*i-.62)+.41*i*Math.cos(3.9*r),n+.82*r*i-.53*Math.cos(3.43*r)+.16*i*i]}function Se(){let e=N(839,xe),{bar:t,dab:n}=e;for(let e of[-1,1]){let r=12.28*e,i=e*14.49;t([[r*1.06,-15.22],[r*1.06,15.3]],2.15,G,.29,2.47),t([[r,-14.48],[r,14.52]],1.04,W,.65,2.18),t([[-13.7,i],[13.67,i]],1.76,G,.52,2.11),t([[-12.53,i*.972],[12.47,i*.972]],.85,U,.81,1.75),t([[r*1.101,-15.36],[r*1.104,.17],[r*1.09,15.29]],.48,K,.65,.68);for(let n of[-10.84,9.28])t([[r-e*.24,n],[r*1.05,n+.054]],.63,W,1.58,2.65),t([[r,n-.92],[r,n+.95]],.462,q,1.69,1.29);n([[r*1.034,14],[r*1.049,9.2],[r*1.031,3.7]],.22,9944508,.83),n([[r*1.091,-2],[r*1.083,-6.75],[r*1.106,-14.15]],.23,16770211,.91)}return t([[-14.41,15.37],[-.3,15.47],[13.77,15.14]],.56,K,.74,.95),t([[-14.22,-15.37],[-2.23,-15.31],[14.41,-15.21]],1.04,G,2.17,4.07),t([[-14.67,-14.52],[1.03,-14.63],[14.69,-14.48]],1.26,K,2.67,4.74),t([[-14.62,-14.89],[.36,-14.79],[14.58,-14.88]],.19,W,2.77,.13),n([[-11.72,-14.21],[-2.61,-14.36],[4.59,-14.29]],.24,16773810,2.88),n([[6.17,-14.41],[11.81,-14.42]],.17,16177537,2.84),e}function Ce(e){let t=N(e>0?733:318,(t,n,r)=>{let i=t/11.57,a=n/13.8,[o,s]=xe(12.28*e,n,0);return[-e*t+o-12.28*e+i*(.43*Math.sin(a*3.7+e)+.49*e*a),s+i*(.73*e+.79*a+.47*Math.sin(.62+t*.38)),r+.62*i*Math.sin(a*2.92+.29*e)+e*.69*a+.22*Math.sin(i*4.66)]}),{bar:n,dab:r,pane:i}=t,a=[[-13.46,-13.54],[-4.62,-5.27+.44*e],[4.57,5.31-.51*e],[13.38,13.51]],o=e>0?[[9017171,14081684,14924105],[8491867,15067297,16773034],[6915166,13228936,15911774]]:[[9547112,15067283,16768896],[11713890,14213784,16370777],[10466655,14606993,15398327]];for(let t=0;t<3;t++){let[n,s]=a[t],[c,l]=a[t+1];i(o[t],(e,t)=>[e*11.56,(n+(s-n)*e)*(1-t)+(c+(l-c)*e)*t,-.078],18,13);for(let i=0;i<16;i++){let a=.69+(i*3.732+t*2.37+10+e*1.31)%10.11,o=n+.95+(i*4.809+8.64+e*1.35+t*1.13)%3.71,s=.13*Math.cos(i)+.073*e,c=[15724980,15190373,9741915,16772502,7573080,15261573][(i+t)%6];r([[a,o],[a+s,o+1.71],[a-.083+s,o+3.71+.79*Math.sin(i)]],i%5==0?.47:.213,c,-.01+i*.004)}r([[1.43,n+.53],[5.87,n+.54],[9.77,s+.5]],.28,16770969,.132)}for(let[e,[t,i]]of a.entries())n([[-.19,t],[5.7,(t+i)*.5+.036],[11.83,i]],e%3==0?1.19:.78,U,.38,.81),r([[.67,t-.12],[4.43,(t+i)*.5-.21],[8.73,i-.1]],.181,4555354,.49);n([[0,-13.89],[.18,-2.86],[-.07,13.74]],1.05,U,.53,.87),n([[11.68,-14.12],[11.52,-2.7],[11.66,13.95]],1.16,W,.63,1.25),n([[11.37,-13.94],[11.28,.48],[11.37,13.85]],.49,U,.722,.41);for(let e of[-12.1,-2.71,6.29])r([[11.61,e],[11.55,e+2.68],[11.69,e+6.83]],.21,3232854,.82),r([[.091,e-.16],[.083,e+4.54]],.14,8100419,.65);if(n([[11.54,-1.61],[11.62,.73]],.58,q,.98,.54),e<0)n([[11.57,-.43],[10.94,-.36],[10.22,.04],[9.94,-.41],[10.13,-1.06]],.34,q,1.31,.52),r([[10.12,.1],[10.73,-.16],[11.3,-.31]],.12,16768886,1.41);else for(let e of[-.85,.16])n([[11.37,e],[12.26,e+.12]],.36,W,1.2);return t}function we(e,t,n,r){let i=de(t,n),a=new f,o=Se().mesh(`Window`,i,r);r.add(i),a.name=`Arles / Open air`,a.rotation.y=-Math.PI/2,o.position.set(-4.2,24.2,-164);let s=[-1,1].map(e=>{let t=Ce(e).mesh(e<0?`West casement`:`East casement`,i,r);return t.position.set(12.28*e,0,1.03),o.add(t),t});a.add(o);let c=H.map(([e,t])=>e().mesh(t,i,r));a.add(...c),e.add(a);function u(e,t){if(a.visible=t>-14&&t<202,!a.visible)return;let n=l.smoothstep(t,77,141);o.rotation.z=.123*Math.sin(e*.19)*(1-n),o.updateMatrix(),s[0].rotation.y=-.59-.554*n+.019*Math.sin(e*.53),s[1].rotation.y=.45+.744*l.smoothstep(t,87,146)+.019*Math.cos(e*.47);for(let e of s)e.updateMatrix();for(let t=0;t<H.length;t++){let[,,n,r,i,a,o,s,l]=H[t],u=e*l+t*1.41,d=c[t];d.position.set(n+.49*Math.sin(u),r+.87*Math.sin(1.88*u),-i),d.rotation.set(.123*Math.cos(u),o+.173*Math.sin(u),s+e*l,`YXZ`),d.scale.setScalar(a),d.updateMatrix()}}return u(0,95),u}var Te=e=>e.name===`LiveTexture`,Ee=(e,t)=>Te(t)?e.replace(/blender-scenes\/bedroom\/$/,`painting-references/vg-yellow-house-arles.webp`):e+t.file;function De(e){let t=e.get(`平面.039`),n=t.children[0].geometry;n.boundingBox||n.computeBoundingBox();let{min:r,max:i}=n.boundingBox,a=4512/3500*(i.x-r.x)/(i.y-r.y);for(let n of[e.get(`平面.038`),t])for(let e=4;e<=6;e++)n.matrix.elements[e]*=a}function Oe(e){e.roomMapping.value.set(0,-1,0,1,-1,0,0,1,0,0,1,0,0,0,0,1),e.uSourceHsv.value.set(0,1,1),e.uUploadedTextureStrength.value=1}var ke=[13,10,32,14,13,9.2],Ae=[.39,-.235];function je(e){let t=new i;for(let n=0;n<ke.length;n++){let{pivot:r}=e[n],i=ke[n];for(let e of r.children){if(!e.isGroup)continue;let a=new Map;for(let o of e.children){if(!o.userData.nprMaterialInstance)continue;let s=o.geometry,c=s.attributes.position;if(!a.has(c)){let o=new y(new Uint16Array(c.count*4),4,!0),s=e.name.startsWith(`球体.`)?Number(e.name.slice(3)):0,l=e.name.startsWith(`水杯`)||s===3||s===4||e.name===`玻璃花瓶`||/^立方体\.08[12]$/.test(e.name),u=/^平面\.(03[67]|040)$/.test(e.name),d=(1+n)*32+(l?26:u?27:s>=6&&s<=25?s:0);for(let n=0;n<c.count;n++)t.fromBufferAttribute(c,n).applyMatrix4(e.matrix).add(r.position),o.setXYZW(n,.5+t.x/i,.5+t.y/i,.5+t.z/32,d/255);a.set(c,o)}s.setAttribute(`stillLife`,a.get(c))}}}}var Me=`
varying vec4 vRest;
uniform sampler2D restPlate;
uniform bool redApple;

// Interpolate coverage instead of interpolating a glass rim's height
// with that of the table below it. Fractional stamps travel with the wood.
vec2 contact(vec2 st, int c) {
  vec2 h=vec2(textureSize(restPlate,0));
  vec2 texel=st*h-.5;
  vec2 t=fract(texel);
  vec2 uv=(floor(texel)+.5)/h;
  vec4 z=32.*(vec4(textureLod(restPlate,uv,0.)[c],
    textureLodOffset(restPlate,uv,0.,ivec2(1,0))[c],
    textureLodOffset(restPlate,uv,0.,ivec2(0,1))[c],
    textureLodOffset(restPlate,uv,0.,ivec2(1,1))[c])-vRest.z);
  vec4 k=smoothstep(vec4(.074),vec4(.229),z);
  vec4 bary=vec4((1.-t.x)*(1.-t.y),t.x*(1.-t.y),(1.-t.x)*t.y,t.x*t.y);
  return vec2(dot(k,bary),dot(k*max(z,vec4(0.)),bary));
}
vec3 atRest(vec3 colour) {
  if(vRest.w<.02) return colour;
  float label=floor(vRest.w*255.+.5);
  int i=int(label)/32-1;
  const float spans[6]=float[6](${ke.map(e=>Number.isInteger(e)?e+`.`:e).join(`,`)});
  float span=spans[i];
  vec3 p=(vRest.xyz-.5)*vec3(span,span,32.);
  vec2 corner=vec2(i%3,i/3);
  vec2 block=vec2(1./3.,.5);
  vec2 south=vRest.xy;
  vec2 north=south+vec2(${Ae})*p.z/span;
  float px=max(length(dFdx(p)),length(dFdy(p)));
  vec2 edge=min(north,1.-north);
  vec2 weight=contact((corner+south)*block,0);
  float sweep=contact((corner+clamp(north,.005,.995))*block,1).x;
  float ink=weight.x*(1.-.74*smoothstep(1.15,4.8,weight.y));
  float mass=max(ink,.83*sweep*smoothstep(.002,.036,min(edge.x,edge.y)));
  float bottom=i==3 ? smoothstep(1.2,2.,p.z) : i==5 ? smoothstep(-1.6,-.43,p.z) :
               i==1 ? smoothstep(-1.,-.26,p.z) : smoothstep(-1.,-.09,p.z);
  if(mod(label,32.)==26.) {
    // A few cooler blue passages along the glass instead of a black rim.
    float china=oil(vObjectPosition.xz*vec2(1.83,.86)+vObjectPosition.y*.734).x;
    colour=mix(colour,vec3(.53,.681,.796)+.35*china,.255);
  }
  if(redApple) {
    // Paris still lifes, 1887. Golden skin interleaved with madder
    // red, broken pale flecks near the stem and a plum reflected edge.
    float id=mod(label,32.);
    vec3 a=normalize(vObjectPosition);
    float variant=mod(id+floor(id*.38),4.);
    vec2 patchID=vec2(mod(variant,2.),floor(.5*variant));
    // The round direction field wraps a small, inward-facing patch of
    // paint around the existing model. No silhouette or background pixels.
    vec2 uv=mat2(.893,.45,-.45,.893)*vec2(a.x,.707*(a.z-a.y));
    vec2 pulse=oil(vec2(uv.x*2.+.79*uv.y,uv.y*5.5-1.46*uv.x)+id*.27);
    vec3 peel=texture2D(roomWall,(patchID+.5+.383*vec2(uv.x,-uv.y))*.5).rgb;
    float light=clamp(.98+.18*a.z-.21*a.x+.16*pulse.x,.46,1.33);
    colour=mix(colour*vec3(.95,.84,.74),peel*light+.057*vec3(1.,.42,.21),.86);
    colour+=vec3(.103,.087,.026)*pulse.y;
    float gleam=smoothstep(.596,.819,dot(a,vec3(-.43,-.35,.453))+.45*pulse.x);
    colour=mix(colour,vec3(.908,.791,.54),gleam*.57);
  }
  vec2 ground=p.xy+p.z*vec2(.16,.41);
  return receiveShade(colour,vec3(.11,.109,.23),ground,2.75,px,mass*bottom,.95);
}
`,Ne=`
  attribute vec4 stillLife;
  varying vec4 vRest;
  varying vec3 vObjectPosition, vObjectNormal, vWorldPosition, vWorldNormal;
  varying vec2 vPaintUV;
  void main() {
    vec3 transformedPosition = position, transformedNormal = normal;
    vObjectPosition = transformedPosition;
    vObjectNormal = normalize(transformedNormal);
    vWorldPosition = (modelMatrix*vec4(position,1.)).xyz;
    vWorldNormal = (vec4(normalMatrix*normal,0.)*viewMatrix).xyz;
    vPaintUV=uv;
    vRest=stillLife;
    gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,Pe=`
  varying vec3 vObjectPosition, vObjectNormal, vWorldPosition, vWorldNormal;
  varying vec2 vPaintUV;
  uniform vec3 uBaseColor, uBoundsMin, uBoundsMax, uSourceHsv;
  uniform vec3 uSourceOutlineLow, uSourceOutlineHigh;
  uniform float uOpacity, uUploadedTextureStrength, uUploadedTextureAlphaCutoff;
  uniform bool uUploadedTextureEnabled, uUploadedTextureAlphaClipEnabled, hull;
  uniform int uBaseCoordinateSource, uUploadedTextureProjection;
  uniform mat4 roomMapping;
  uniform sampler2D uUploadedTexture;
  uniform int uSourcePaletteCount;
  uniform vec4 uSourcePalette[8];
  uniform float uSourcePalettePosition[8];
  uniform bool uSourcePaletteConstant;
  ${Me}
  vec3 timberPoint() {
    if(uBaseCoordinateSource==1) return normalize(vObjectNormal);
    if(uBaseCoordinateSource==2) return vec3(vPaintUV,0.);
    if(uBaseCoordinateSource==3) return vObjectPosition;
    vec3 size=max(uBoundsMax-uBoundsMin,vec3(.0001));
    return (vObjectPosition - uBoundsMin) / size;
  }
  vec4 mapped(vec3 p) {
    vec4 face=texture2D(uUploadedTexture,p.xy);
    if(uUploadedTextureProjection==0) return face;
    vec3 w=abs(cross(dFdx(p),dFdy(p)));
    w/=max(1.e-20,max(w.x,max(w.y,w.z)));
    w=w*w*w; w*=w;
    return (w.z*face+w.x*texture2D(uUploadedTexture,p.zy)+w.y*texture2D(uUploadedTexture,p.xz))/max(.0001,w.x+w.y+w.z);
  }
  void main() {
    vec3 col=uBaseColor;
    if(hull) {
      // These are the inner faces of an actual expanded shell. A clipped
      // fragment would cut right through the silhouette. Vary the ink only,
      // sampling the same wood scan on both short and long edges.
      vec2 timber=vObjectPosition.xz+vObjectPosition.y*vec2(.43,-.31);
      vec2 mark=oil(vec2(.923,2.7)*timber);
      float amount=clamp(.09+.63*texture2D(roomWood,timber*.275).g+.19*vObjectNormal.z+.76*mark.x,.02,.96);
      col=mix(uSourceOutlineLow,uSourceOutlineHigh,amount);
      float kind=mod(floor(vRest.w*255.+.5),32.);
      if(kind==26.) col=mix(vec3(.013,.017,.063),vec3(.112,.239,.421),amount*amount);
      else if(kind==27.) col=mix(vec3(.038,.035,.076),vec3(.282,.244,.119),amount*amount);
      else if(kind>5.) col=mix(vec3(.018,.006,.025),vec3(.217,.038,.009),amount*amount);
      else col*=max(.28,.79+.95*mark.x+.31*mark.y);
    } else if(uUploadedTextureEnabled) {
      vec4 tex=mapped((roomMapping*vec4(timberPoint(),1.)).xyz);
      if(uUploadedTextureAlphaClipEnabled && tex.a<uUploadedTextureAlphaCutoff) discard;
      vec3 dye=sourcePigment(tex.rgb,dot(tex.rgb,vec3(.2126,.7152,.0722)));
      col=mix(col,dye,clamp(tex.a*uUploadedTextureStrength,0.,1.));
    }
    gl_FragColor=vec4(max(col,vec3(0.)),uOpacity);
    // The original furniture dye is linear, the neighbouring painters
    // read display values, including when resolving painted edges.
    gl_FragColor=sRGBTransferOETF(gl_FragColor);
    vec3 n=normalize(vWorldNormal)*(gl_FrontFacing?1.:-1.);
    gl_FragColor.rgb=hull?roomAir(gl_FragColor.rgb,0.):
      roomOil(atRest(gl_FragColor.rgb),vWorldPosition,n,vObjectPosition,vObjectNormal);
  }`;function Fe(e,t){let n=e.fragmentShader,r=n.indexOf(`vec3 sourceRgbToHsv(`),i=n.indexOf(`float sourceUserChannel(`,r);if(r<0||i<0)throw Error(`Missing Lab surface palette`);let a=n.slice(r,i);e.defaultAttributeValues.stillLife=[0,0,0,0],e.vertexShader=Ne,e.fragmentShader=t+Pe.replace(`  vec3 timberPoint()`,()=>a+`  vec3 timberPoint()`),e.customProgramCacheKey=()=>`arles-impasto`}var Ie={"Flower chair":[-11.85,11.8,38,1.37,8.25,8,9.05,9],Planter:[16.5,5.57,26,1.61,9.6,9.32,5.44,9.9],Bed:[26.88,13.4,74,1.44,20.55,20.44,11.56,12.65],Dresser:[-15.34,13.4,65,1.38,9.56,9.34,10.4,9.56],"Pipe chair":[10.48,19.1,105,1.37,9.42,9.23,8.94,10],Apples:[-20.15,13.25,129,1.69,7.86,7.55,6.85,8.46],Coats:[-27.32,24.6,92.8,1.48,16.42,16.29,11.04,4.94],Portrait:[13.38,22.3,47,1.56,5.88,2.93,6.35,6.35],Landscape:[-13.68,31.14,71,1.41,7.36,3.68,7.72,7.72],One:[-25.65,19.5,46,1.58,5.6,3.42,6.12,6.12],Two:[19.3,19.6,127,1.83,6.84,3.78,7.28,7.28],Self:[-18,24.96,115,1.35,5.89,2.96,6.18,6.18],Sunflowers:[17.78,33.34,81,1.92,7.17,7,8.28,8.01],Canvas:[11.6,7.1,141,1.19,9.28,4.58,9.76,9.76]},J=(e,t,n=t)=>Array.from({length:n-t+1},(n,r)=>e+`.`+String(t+r).padStart(3,`0`)),Y=(e,t)=>J(`立方体`,e,t),X=(e,t)=>J(`平面`,e,t),Z=(e,t)=>J(`贝塞尔曲线`,e,t),Q=(e,t)=>J(`球体`,e,t),$=Math.PI/2,Le=[.115,-.092,-.064,.079,-.128,.108,-.073,.069,-.081,-.106,.084,.094,-.071,-.061],Re=[[`Flower chair`,[3,6.2,5.1],[-.48,-.2,.12],[...Y(22,36),`chair`,...X(8),`玻璃花瓶`,...Q(1),...Z(1),...Z(3),`Arles / Hyacinths`]],[`Planter`,[-23.5,21.6,1.5],[.63,.26,.155],[...Y(62),...X(26),...Z(4,10),`Arles / blue flower.001`]],[`Bed`,[-7.7,-4.06,5.3],[-.18,.163,.048],[...Y(37,48),...X(21,23)]],[`Dresser`,[3,16.9,6.1],[.386,-.118,-.08],[...Y(6),...Y(60),`desk`,...X(36,37),`水杯`,`水杯.001`,...Q(2,11),...Y(81,82)]],[`Pipe chair`,[-14.2,18,5.3],[1.03,.301,-.22],[...Y(7,17),...Y(19,21),...Y(50),`chair.001`,...X(3),...X(35),`烟丝`,...Q(26),`贝塞尔曲线`,...Z(11)]],[`Apples`,[-29.7,21.4,1.3],[-.88,.544,.08],[...Y(64),...X(40),...Q(12,25)]],[`Coats`,[10,-4,13],[.52,.08,-.08],[...Y(3,4),...Y(52,54),`bedroom-blue-coat`,`bedroom-blue-jacket`,`bedroom-ultramarine-cloth`,`bedroom-ochre-hat`]],[`Portrait`,[10,21,17],[-.36,.227,.06],X(9,10)],[`Landscape`,[10,-3,19],[.27,-.21,-.014],X(11,12)],[`One`,[-5,-11,14],[$+.46,.24,.01],X(13,14)],[`Two`,[-14,-11,14],[$-.36,-.19,-.11],X(15,16)],[`Self`,[-5,-11,20.4],[$+.29,.16,.24],X(17,18)],[`Sunflowers`,[-14,-11,20.4],[$-.76,-.165,-.12],X(19,20)],[`Canvas`,[-25,24,16.21],[-$-.36,-.25,.12],X(38,39)]];function ze(e,t){let n=e.attributes.position,r=e.index.array,i=e.drawRange.start+e.drawRange.count,a=[],o=new Map,s=new Uint32Array(n.count),c=e=>{if(s[e])return s[e]-1;let r=Math.round(t*n.getX(e))+Math.round(t*n.getY(e))*256+Math.round(t*n.getZ(e))*65536;return o.has(r)||o.set(r,e),s[e]=o.get(r)+1,s[e]-1};for(let t=e.drawRange.start;t<i;t+=3){let e=c(r[t]),n=c(r[t+1]),i=c(r[t+2]);e!==n&&n!==i&&i!==e&&a.push(e,n,i)}e.setIndex(a),e.setDrawRange(0,a.length)}var Be=new Map([[X(36)[0],[0,0,-.025]],[X(37)[0],[0,0,-.051]],[`水杯`,[0,0,-.211]],[Q(2)[0],[0,0,-.211]],[`水杯.001`,[0,0,-.065]],[Q(5)[0],[0,0,-.065]],[Q(4)[0],[0,0,-.04]],[Q(6)[0],[0,0,-.209]],[Q(7)[0],[0,0,-.144]],[Q(8)[0],[0,0,-.151]],[Q(9)[0],[0,0,-.11]],[Q(10)[0],[4.576,.913,.673]],[Q(11)[0],[0,0,-.324]],[Y(81)[0],[0,0,-.226]],[Y(82)[0],[0,0,-.118]],[`烟丝`,[0,0,-.064]],[Z(11)[0],[-.021,.016,-.012]],[Q(12)[0],[0,0,.075]],[Q(15)[0],[0,0,.202]],[Q(19)[0],[0,0,.24]],[Q(14)[0],[0,0,.396]],[X(40)[0],[.1,.024,-.016]],[Q(16)[0],[0,0,-.046]],[Q(22)[0],[0,0,-.046]],[Q(24)[0],[4.609,3.26,2.325]],[Q(25)[0],[1.008,3.016,2.567]]]);function Ve(t){let n=new Map(t.children.map(e=>[e.name,e])),r=[];t.clear();for(let[a,o,s,c]of Re){let[l,u,d,p]=Ie[a],m=new f,h=new f;m.name=`Arles / `+a,h.position.fromArray(o).negate(),h.name=`Furniture / `+a;for(let e of c){let t=n.get(e);if(!t)throw Error(`Missing bedroom object `+e);let r=Be.get(e);if(r){let e=t.matrix.elements;e[12]+=r[0],e[13]+=r[1],e[14]+=r[2]}if(a===`Pipe chair`&&/^立方体\.(013|014|019|050)$/.test(e)){let n=e.endsWith(`019`)||e.endsWith(`050`)?1.074:1.038;for(let e=0;e<3;e++)t.matrix.elements[e]*=n}h.add(t)}m.add(h),t.add(m),m.scale.setScalar(p);let g=r.length>=7?h.children.at(-1):null,_=g&&new i().fromBufferAttribute(g.children[0].geometry.attributes.normal,0).applyNormalMatrix(new e().getNormalMatrix(g.matrix));r.push({mount:m,pivot:h,scale:p,point:[d,-l,u],angles:s,normal:_})}function a(e){for(let t=0;t<r.length;t++){let{mount:n,point:[i,a,o],angles:[s,c,l],normal:u}=r[t],d=t===2?.28:t===3?.53:t===1?.78:1,f=e*(.34+t%5*.026)*(.51+.49*d)+t*2.45,p=Math.sin(f)*d,m=Math.cos(.87*f)*d;n.position.set(i,a+.286*m,o+.615*p);let h=Le[t]*e;n.rotation.set(c+.042*p,l+.052*m,s+.059*m+(u?0:h),u?`ZYX`:`ZXY`),u&&n.rotateOnAxis(u,h),n.updateMatrix()}}return a(0),{poses:r,drift:a}}var He=`
uniform vec3 distantAir;
uniform vec2 airSize;
uniform sampler2D distantPaint;
uniform float roomStation;
uniform vec3 sprout;
vec3 roomAir(vec3 pigment, float mark) {
  float depth=1./gl_FragCoord.w;
  // Air cools the recesses first. Colour follows the dry edges of each
  // local brushload as the mist clears over the already moving furniture.
  float stepIn=min((roomStation+51.)*.022,(sprout.x-.27)*.62);
  float mist=1.-smoothstep(.03,1.15,stepIn-depth*.003+.24*mark);
  if(mist>0.) {
    vec3 chalk=mix(distantAir,vec3(.72,.804,.885),.41)+.04*mark;
    pigment=mix(pigment,chalk,.887*mist);
  }
  if(depth<=26. || airSize.y<1.) return pigment;
  float haze=smoothstep(26.,120.,depth);
  pigment=mix(pigment,distantAir,.49*haze);
  if(depth>74.) {
    vec3 sky=texture2D(distantPaint,gl_FragCoord.xy/airSize).rgb;
    pigment=mix(pigment,sky,smoothstep(74.,135.,depth));
  }
  return pigment;
}
${w}
uniform sampler2D roomBrush, roomRelief, roomWood, roomWall, inkMap;
uniform vec3 roomBird;
uniform mat4 inkMatrix;
uniform vec2 coat;
// Stamp the Lab's 16 real bristled brush scans, in the timber / plaster plane.
// Derivatives in continuous coordinates keep the raised edges calm in flight.
vec2 oil(vec2 t) {
  // Stagger the tips along each run. Never let a whole row of endpoints
  // coincide across a door, a pane of glass or the width of a floorboard.
  t.x+=fract(floor(t.y)*.618034+.31);
  vec3 z=fract(floor(t).xyx*vec3(.097,.139,.173));
  z+=dot(z,z.zxy+37.9);
  vec3 v=fract((z.xyx+z.yzz)*z.yzx);
  vec2 p=fract(t);
  p.y+=(v.y-.5)*p.x*(1.-p.x)*.82;
  vec2 cells=vec2(2.,8.);
  vec2 uv=(floor(v.xz*cells)+mix(vec2(.018,.038),vec2(.982,.962),clamp(p,0.,1.)))/cells;
  vec2 x=dFdx(t)/cells, y=dFdy(t)/cells;
  vec4 brush=textureGrad(roomBrush,uv,x,y);
  vec2 ridge=2.*textureGrad(roomRelief,uv,x,y).xy-1.;
  vec2 feather=min(p,1.-p);
  float mask=smoothstep(.05,.74,brush.a)*smoothstep(0.,.063,min(feather.x,feather.y));
  return vec2(dot(ridge,vec2(-.29,.43))+.70*(brush.r-.48)+.27*(v.y-.5),v.z-.5)*mask;
}
`,Ue=He+`
vec3 roomOil(vec3 col,vec3 pos,vec3 n,vec3 p,vec3 normalInWood) {
  // The pigment travels rigidly with each piece. Reprojecting world space
  // onto a moving chair makes every bristle slide off the wood.
  vec3 a=abs(normalInWood);
  vec2 st=a.z>max(a.x,a.y)?p.xy:vec2(p.z,a.y>a.x?p.x:p.y);
  bool timber=coat.x==2.;
  float breadth=timber?.92:.72;
  vec2 uv=st/breadth;
  vec2 bend=uv+vec2(.113*sin(1.3*uv.y+uv.x*.67),.121*sin(1.42*uv.x+.41*uv.y));
  // The long panels turn with the steps of the bed and chair. Vary the
  // stroke angle within one face without moving the pigment in world space.
  bend+=.035*sin(mat2(2.5,4.1,4.9,-2.3)*uv);
  vec2 marks=oil(bend*vec2(.34,1.79)+.75);
  marks+=.72*oil(vec2(.48*bend.x+.067*bend.y,2.85*bend.y+.29*bend.x)+.235);
  float lift=marks.x;
  if(timber) {
    vec3 wood=texture2D(roomWood,bend.yx*vec2(.302,.19)).rgb;
    vec3 grain=texture2D(roomWood,mat2(.56,.21,-.17,.54)*bend).rgb;
    vec3 wash=wood-vec3(.663,.522,.146);
    col=mix(col,wood,.31)+.46*wash+.58*(grain-vec3(.663,.522,.146));
  } else if(coat.x==1.) {
    vec3 wall=texture2D(roomWall,bend.yx*vec2(.36,.093)).rgb;
    col+=.46*(wall-vec3(.61,.67,.79));
  }
  vec3 eye=normalize(cameraPosition-pos);
  float face=abs(dot(n,eye));
  float direct=dot(n,normalize(vec3(-.55,.82,.19)));
  float soft=.928+.186*direct+.058*max(0.,dot(n,normalize(vec3(.2,.38,.88))));
  float sun=smoothstep(.31,1.,direct+.42*lift);
  float shade=1.-smoothstep(-.54,.4,direct);
  float ink=coat.y;
  col*=soft+ink*(.399*lift+.098*marks.y);
  col+=ink*(vec3(.116,.11,.078)*max(lift,0.)+vec3(.067,.012,-.088)*marks.y);
  col+=vec3(.096,.081,.042)*sun;
  // Separate indigo and violet hatching across the shaded grain. The
  // stems of these marks follow the boards even when a chair overturns.
  vec2 hatch=oil(mat2(.61,1.19,-.33,3.24)*bend);
  float dark=smoothstep(.075,.369,-hatch.x-.31*hatch.y-.24*lift);
  vec3 blue=mix(vec3(.121,.135,.259),vec3(.064,.194,.321),smoothstep(-.34,.21,hatch.y));
  col=mix(col,blue,shade*(.112+.39*dark)+.105*(1.-smoothstep(.04,.35,face)));
  float h=roomBird.y-pos.y;
  if(h>0. && h<13. && abs(pos.z-roomBird.z)<6.){
    vec2 ray=(inkMatrix*vec4(pos,1.)).xy;
    if(max(abs(ray.x),abs(ray.y))<.995){
      float wing=textureLod(inkMap,ray*.5+.5,1.6+3.2*smoothstep(1.,9.,h)).a;
      col=wingShade(col,vec3(.12,.132,.252),pos,length(pos-cameraPosition),airSize.y,wing,.67*(1.-smoothstep(1.,12.,h)));
    }
  }
  return roomAir(col,lift+marks.y);
}`;function We(e,t,n){let r=e.s.uniforms;return{roomBrush:r.brush,roomRelief:r.relief,roomStation:{value:0},sprout:r.sprout||{value:new i(10,0,0)},distantAir:r.lightAir||{value:new T},airSize:r.resolution||{value:new C},distantPaint:r.horizonMap||{value:null},roomWood:{value:t},roomWall:{value:n},strokePlate:r.strokePlate||{value:null},inkMap:r.wingInk||{value:null},inkMatrix:r.wingProjection||{value:new v},roomBird:r.bird||{value:new i(0,-200,0)}}}function Ge(e,t,n){let r={bed:[`#be8f21`,.15],desk:[`#ba7534`,.18],"brush 01":[`#ceb459`,.15],"brush 01.001":[`#c7ac47`,.21],"WINDOWS.001":[`#a8b7dc`,.115],door:[`#758ec1`,.17],"wall.001":[`#bdc9d9`,.13],"wall.002":[`#f0e8b9`,.15],wall:[`#174736`,.22],窗户玻璃:[`#cad476`,.16],"窗户玻璃.001":[`#c4d578`,.18],"材质.004":[`#d3d9b5`,.07],被子:[`#b74223`,.21],"绳子.001":[`#415282`,0],油画玻璃:[`#577ba4`,0],"油画玻璃.002":[`#adbecb`,0],"油画玻璃.003":[`#6685a3`,0],"油画玻璃.004":[`#7187b4`,0],floor:[`#b99988`,.66],apple:[`#ac4226`,.47]};for(let i of e.getMaterialInstances()){let e=i.surfaceMaterial,{name:a,outline:o}=e.userData.sourceRecipe,s=e.uniforms;s.uBrushStrokeEnabled.value=!1;let c=new ee().setFromVector3(s.uBaseMappingRotation.value,`ZYX`);s.roomMapping={value:new v().compose(s.uBaseMappingLocation.value,new _().setFromEuler(c),s.uBaseMappingScale.value)},s.redApple={value:a===`apple`},s.hull={value:!!o},r[a]&&(s.uBaseColor.value.set(r[a][0]),s.uUploadedTextureStrength.value=r[a][1]);let l=a===`WINDOWS.001`||a===`door`?1:a===`bed`||a===`desk`?2:0,u=l===1?.69:l===2?.89:e.userData.paintStudy?.83:.71;Object.assign(s,t,{coat:{value:new C(l,u)}}),a===`apple`&&(s.roomWall={value:n}),e.userData.sourceRecipe.image===`LiveTexture`&&Oe(s),Fe(e,Ue)}}function Ke(e,n){let r=new Map;return(i,a=0,o=!1)=>{let s=i+`/`+a+`/`+o;if(r.has(s))return r.get(s);let c=new t({name:`Arles / `+i,vertexColors:o,side:2,toneMapped:!1,uniforms:{...e,pigment:{value:new T(i).convertLinearToSRGB()},coat:{value:new C(a,.9)}},vertexShader:`
        varying vec3 fragmentPoint, fragmentNormal, dye, rawPoint, rawNormal;
        uniform vec3 pigment;
        void main(){
          vec4 p=vec4(position,1.);
          vec3 n=normal;
          #ifdef USE_INSTANCING
            p=instanceMatrix*p;
            n=mat3(instanceMatrix)*n;
          #endif
          rawPoint=p.xyz;
          rawNormal=normalize(n);
          fragmentPoint=(modelMatrix*p).xyz;
          fragmentNormal=(vec4(normalMatrix*n,0.)*viewMatrix).xyz;
          dye=pigment;
          #ifdef USE_INSTANCING_COLOR
            dye*=instanceColor;
          #endif
          #ifdef USE_COLOR
            dye=pow(max(color,vec3(0.)),vec3(.4545455));
          #endif
          gl_Position=projectionMatrix*modelViewMatrix*p;
        }`,fragmentShader:Ue+`
        varying vec3 fragmentPoint, fragmentNormal, dye, rawPoint, rawNormal;
        void main(){
          vec3 n=normalize(fragmentNormal)*(gl_FrontFacing?1.:-1.);
          gl_FragColor=vec4(roomOil(dye,fragmentPoint,n,rawPoint,rawNormal),1.);
        }`});return n.add(c),r.set(s,c),c}}function qe(e){let t=e.getSourceObjects();De(t);for(let e of[`玻璃花瓶`,`球体.001`,`贝塞尔曲线.001`,`贝塞尔曲线.003`])t.get(e).matrix.elements[14]-=.08}function Je(e){e.get(`玻璃花瓶`).children.forEach(e=>ze(e.geometry,10));let t=[],n=new i;for(let r of[`贝塞尔曲线.001`,`贝塞尔曲线.003`]){let a=e.get(r),o=a.children[0].geometry.attributes.position;for(let e=0;e<6;e++){let r=new i;for(let t=0;t<32;t++)r.add(n.fromBufferAttribute(o,o.count-32*(e+1)+t));r.multiplyScalar(1/32).applyMatrix4(a.matrix);for(let n=0;n<3;n++){let i=new O;i.position.copy(r),i.rotation.set(-.36-e*.163,0,n*2.094+e*2.4,`ZXY`),i.scale.setScalar(.79+.036*e),i.updateMatrix(),t.push(i.matrix)}}}return t}function Ye(e,t,n){let r=e.getSourceObjects(),a=r.get(`blue flower.001`).children[0].geometry;ze(a,25);let o=e=>r.get(`贝塞尔曲线.`+String(e).padStart(3,`0`)),s=o(5).children[0].geometry.attributes.position.count,c=[],l=new i;for(let e=4;e<=10;e++){let t=o(e),n=t.children[0].geometry.attributes.position,r=t.matrix.clone().invert();for(let e=0;e<n.count;e+=s){let i=Math.min(e+s,n.count),a=1/0,o=-1/0;for(let r=e;r<i;r++){let e=l.fromBufferAttribute(n,r).applyMatrix4(t.matrix).z;a=Math.min(a,e),o=Math.max(o,e)}let c=Math.max(.001,o-a);for(let o=e;o<i;o++)l.fromBufferAttribute(n,o).applyMatrix4(t.matrix),l.z-=Math.max(0,a-.694)*(1-(l.z-a)/c)**2,l.applyMatrix4(r),n.setXYZ(o,l.x,l.y,l.z)}for(let e of t.children)e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();for(let e=0;e<n.count;e+=s){let r=new i(0,0,-1/0);for(let i=e;i<Math.min(e+s,n.count);i++)l.fromBufferAttribute(n,i).applyMatrix4(t.matrix),l.z>r.z&&r.copy(l);let a=c.length,o=new O;o.position.copy(r),o.position.z-=.094,o.rotation.set(.38*Math.sin(a*5),-.41+.23*Math.cos(a*1.7),a*2.4),o.scale.setScalar(1.46+.29*Math.cos(a*8.3)),o.updateMatrix(),c.push(o.matrix)}}for(let[i,o]of[[`blue flower.001`,c],[`Hyacinths`,Je(r)]]){let r=new S(a,t(`#9295ee`),o.length);r.name=`Arles / `+i,o.forEach((e,t)=>{r.setMatrixAt(t,e),r.setColorAt(t,new T(.8+.16*Math.sin(t*1.42),.735+.15*Math.cos(t),.85+.11*Math.sin(t)))}),n.add(r),e.add(r)}}function Xe(e,t,n){let r=1.8/e.sourceCamera.position[1],{paintedAccessories:a}=s(r),o=new _().setFromAxisAngle(new i(1,0,0),Math.PI/2),c=[1.25,-1.9,-5.09,-8.23],l=0;for(let s of a){let a=s.kind===`hanging-straw-hat`;if(!a&&s.kind!==`hanging-cloth`)continue;let u={...s.params,color:s.color},d=a?ne(u):M(u);n.add(d);let f=new E(d,t(`#ffffff`,0,!0));f.name=s.id,f.quaternion.copy(o).multiply(new _().fromArray(s.quaternion)),f.scale.setScalar(.93/r),f.position.set(9.42,c[l++],14.55),a&&f.position.sub(new i(0,u.radius*1.17*f.scale.x,0).applyQuaternion(f.quaternion)),e.add(f)}}function Ze(e,t){return typeof createImageBitmap==`function`?{async loadAsync(n){let r=t?.get(n);if(!r)try{let e=await fetch(n);if(!e.ok)throw Error(`Room pigment unavailable`);r=await createImageBitmap(await e.blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{return e.loadAsync(n)}let i=new p(r);return i.flipY=!1,i.needsUpdate=!0,i.addEventListener(`dispose`,()=>r.close()),i}}:e}async function Qe(e,t,n){let r,i;if(typeof Worker==`function`&&typeof createImageBitmap==`function`)try{let e=new URL(`./assets/blender-scenes/bedroom/`,document.baseURI).href;i=new Worker(new URL(``+new URL(`BedroomWorker-CciRxhmg.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r=await new Promise(t=>{i.onerror=e=>{e.preventDefault(),t(null)},i.onmessageerror=()=>t(null),i.onmessage=e=>t(e.data),i.postMessage({baseUrl:e,mobile:n})})}catch{}finally{i?.terminate()}let a=r?.payload??await u(`bedroom`),o=a.manifest.textures.find(Te),s=Ze(e,r?.tiles);return b(`bedroom`,{payload:a,textureLoader:{loadAsync:e=>s.loadAsync(o&&e===a.base+o.file?Ee(a.base,o):e)},yieldFrame:t})}async function $e(e,t=!1,n,i=!0){let a=new f,o=new f,s=new Set;a.name=`La chambre à Arles`;let c=new r,l=async e=>{let t=await c.loadAsync(`./assets/original-paint-0910/vg-bedroom-arles-${e}.webp`);return t.wrapS=t.wrapT=g,t.anisotropy=4,s.add(t),t},u=typeof requestAnimationFrame==`function`?()=>new Promise(e=>requestAnimationFrame(()=>e())):void 0,d=Qe(c,u,t),p=c.loadAsync(`./assets/voyage/studies/furniture.webp`).then(e=>(s.add(e),e.flipY=!1,e.generateMipmaps=!1,e.minFilter=h,e)),m=c.loadAsync(`./assets/voyage/studies/pommes.webp`).then(e=>(s.add(e),e.flipY=!1,e.anisotropy=4,e)),[_,v,y,b,x]=await Promise.allSettled([d,l(`wood`),l(`wall`),p,m]),S=_.value,C=!1;a.userData.release=()=>{if(!C){C=!0,o.removeFromParent(),delete a.userData.suspended,delete a.userData.warm,delete a.userData.reveal,S?.dispose(),o.clear(),S=null;for(let e of s)e.dispose();s.clear()}};try{for(let e of[_,v,y,b,x])if(e.status===`rejected`)throw e.reason;qe(S),u&&await u();let t=We(e,v.value,y.value);t.restPlate={value:b.value};let r=Ke(t,s);Ge(S,t,x.value);let c=we(o,t,He,s);u&&await u(),Ye(S,r,s),u&&await u(),Xe(S,r,s);let{poses:l,drift:d}=Ve(S);je(l),a.userData.suspended=l,i&&await ce(S,s,n,l.map(e=>e.pivot)),o.rotation.y=Math.PI/2,o.add(S),a.add(o);let f=te(o);return a.userData.warm=async(e,t,n)=>{u&&(o.visible=!1,await n(()=>C||t.getContext().isContextLost()||f(e,t)),delete a.userData.warm)},a.userData.reveal=n=>{let r=a.position.z-n.position.z,i=a.position.z-(e.s.uniforms.bird?.value.z??n.position.z);if(o.visible=i>-122&&r<189,t.roomStation.value=i,o.visible){let t=e.s.uniforms.clock?.value||0;d(t),c(t,i)}},a.userData.sourceSha256=S.userData.sourceSha256,a.updateMatrixWorld(!0),a}catch(e){throw a.userData.release(),e}}export{$e as bedroom};