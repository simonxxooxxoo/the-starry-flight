import{Dt as e,G as t,H as n,It as r,Lt as i,On as a,Pt as o,Rt as s,Sn as c,Tn as l,W as u,Xt as d,ht as f,in as p,ln as m,on as h,st as g,tn as _,ut as v,vn as y,yn as b}from"./p-8c5bff9b4fb7d0.js";import{R as x,_ as S,u as C}from"./p-0ae9b4f1b3930e.js";import{C as w,D as T,F as E,H as D,I as O,N as k,O as A,P as j,S as M,Z as N,n as ee,x as P}from"./flight-7b3865717110dc.js";function F(e,t,n,r=11,i=0){e.updateMatrixWorld(!0);let a=2.5,o=[],s=1/0;e.traverse(e=>{if(!e.isMesh)return;let t=e.matrixWorld.elements,n=e.geometry.attributes.position;for(let e=0;e<n.count;e++){let r=n.getX(e),i=n.getY(e),c=n.getZ(e),l=r*t[0]+i*t[4]+c*t[8]+t[12],u=r*t[1]+i*t[5]+c*t[9]+t[13],d=-r*t[2]-i*t[6]-c*t[10]-t[14],f=Math.floor(d/a),p=o[f];p||(o[f]=p={left:l,right:l,high:u}),p.left=Math.min(p.left,l),p.right=Math.max(p.right,l),p.high=Math.max(p.high,u),s=Math.min(s,u)}});let c=i-s-n;e.position.y+=c,e.updateMatrix(),o.forEach(({left:e,right:n,high:o},s)=>{let l=(s+.5)*a,u=C(r,l);e>u+13||n<u-13||t.push([.5*(e+n),l,.5*(n-e)+.1,1.6099999999999999,i,o+c+.25])})}var I=[[0,-15.8,18.64,13.2,56,21.799,42.851],[1,21.8,27.68,15.84,-61,16.866,28.578],[0,-44.5,43.96,26.13,22,31.459,132.439],[1,-30,60,14,34,172.143,177.11],[0,10,66.96,15.14,-29,31.459,132.439],[1,-13.62,95.45,13.2,78,16.866,28.578],[0,17.4,101.9,18.2,-49,21.799,42.851],[1,47.4,115,23.7,-12,16.866,28.578],[0,28.68,137.02,21.07,-38,29.226,128.525],[0,-17.25,149.14,21.73,18,21.799,42.851],[1,-52,159,17.5,33,172.143,177.11],[1,-25.74,183.9,22.7,96,16.866,28.578]];async function te(e,t,n,r,a,s){let c=[];t.traverse(e=>{e.isMesh&&(c[+!e.name.startsWith(`Citron`)]=e)});let l=c.map(e=>n(e.material.map));for(let[t,n,u,d,...f]of I){await s();let p=c[t],m=new i(p.geometry,l[t]);m.name=p.name+` / `+u,m.userData.coupe=!0,m.scale.setScalar(d),m.position.set(n,0,-u);let[h,g,_]=f.map(o.degToRad);m.rotation.set(g,h,0,`YXZ`),m.rotateY(_),F(m,a,d*.0048),m.userData.still=!0,m.updateMatrix(),e.add(m),r.push(m)}}function L(){let e=[],n=[],r=[],i=N(188711),a=[];for(let[t,o,s,c,l,u]of[[-7.8,17.8,.38,4.7,4,6],[10.2,22.9,2.9,6.5,5,11],[-9.1,47.4,.75,8.7,3,13],[3.5,66.4,-2.84,8.2,6,9],[-7.4,94.4,.82,8.1,4,17],[10.5,98.3,2.65,7.1,4,12],[14.1,136.2,2.96,8.7,6,15],[-6.4,148.6,.68,8.9,7,9],[-15.8,177.7,.45,9.8,3,11]])for(let d=0;d<l+u;d++){let u=d<l,f=u?.9+i()*2.21:.23+i()*.38,p=f*(u?.09+i()*.114:.19),m=(i()-.5)*.475,h=i(),g=c*h,_=Math.sin(3.17*h)*c*.185+(i()-.5)*4.68,v=t+g*Math.cos(s)-_*Math.sin(s),y=o+g*Math.sin(s)+_*Math.cos(s);if(a.some(([e,t,n])=>Math.hypot(e-v,t-y)<n+.45*f))continue;a.push([v,y,.45*f]);let b=s+(i()-.5)*3.07,x=Math.cos(b),S=Math.sin(b),C=(u?.04+i()*.113:.28)*f,w=e.length/3,T=u?9:5,E=i(),D=i()-.5;for(let t=0;t<=T;t++){let i=t/T,a=Math.sin(i*Math.PI),o=f*(i-.5),s=p*(.006+a)**.74;for(let c=0;c<5;c++){let l=c*.5-1,d=s*l+m*a*f,p=.009+C*((u?i*i*.74:0)+a*(1-l*l)*.82+Math.abs(D+l)*.17*a);e.push(v+x*o-S*d,p,-y-S*o-x*d);let h=.157+i*.22+.094*E,g=.38-.21*i+.014*l;if(u?c===0?(h=.49+.17*i,g=.29-.044*i):E>.5&&(h=.63+.18*i+.022*l,g=.81-.14*i+.021*l):(h=.27+.132*i+.023*E,g=1.37+.117*i+.099*l),n.push(h,1-.35*g),c&&t){let e=w+t*5+c;r.push(e-6,e-1,e,e-6,e,e-5)}}}}let o=new t;return o.setAttribute(`position`,new g(e,3)),o.setAttribute(`uv`,new g(n,2)),o.setIndex(r),o.computeVertexNormals(),o}function ne(){let e=[[0,0],[.24,-.065],[.43,-.21],[.53,-.4],[.53,-.54],[.45,-.643],[.36,-.749],[.37,-.94],[.31,-2.77],[.29,-3.12],[.15,-3.36],[-.16,-3.56],[-1.61,-3.56]],t=new d(408,208,132,180+e.length),n=t.getAttribute(`position`);for(let t=0;t<=132;t++){let r=n.getX(t),i=14.4+6.2*Math.tanh(.031*r)+2.62*Math.sin(.074*r+.39)+.85*Math.cos(.32*r);for(let e=0;e<=180;e++)n.setXYZ(e*133+t,r,0,208*(e/180-1));for(let a=0;a<e.length;a++){let[o,s]=e[a];n.setXYZ((181+a)*133+t,r,s*(.65+.185*Math.sin(.241*r)+.14*Math.cos(.083*r)),i+o+.43*Math.cos(.42*r+s*.3))}}return t.userData.flatCount=23760*6,t.computeVertexNormals(),t}var re={lemon:[[175,151],[306,166],[332,190],[189,184]],mustard:[[81,189],[178,219],[130,248],[36,213]],grass:[[263,34],[383,35],[384,65],[266,68]],russet:[[371,185],[430,165],[444,207],[366,225]],dull:[[328,109],[387,105],[373,146],[281,147]],mint:[[268,132],[280,131],[265,148],[253,145]],paper:[[270,304],[318,319],[330,389],[276,367]],verso:[[348,332],[392,322],[424,399],[345,402]],edges:[[46,95],[132,92],[136,110],[52,108]],brown:[[136,237],[166,232],[146,252],[102,258]]};function*R(){let e=[],n=[],r=[],i=[],a=[],o=[],s=[],c=[],l=N(1887),u=[];function d(t,c,l,d){let f=Math.cos(l),p=Math.sin(l),m=(e,n,r)=>[t+f*e-p*r,n,-c+f*r+p*e];return function(t,c,l,h,g,_,v=0){let y=re[l],b=e.length/3;for(let l=0;l<=c;l++)for(let x=0;x<=t;x++){let S=x/t,C=l/c,w=_(S,C);e.push(...m(...w));for(let e=0;e<2;e++){let t=y[0][e]+(y[1][e]-y[0][e])*S,r=(t+(y[3][e]+(y[2][e]-y[3][e])*S-t)*C)/(e?435:594);n.push(e?1-r:r)}if(r.push(S,C),i.push(v?Math.sign(v)*S:0,d,Math.abs(v),h),a.push(f,p,0,0),o.push(...g),x&&l){let e=b+l*(t+1)+x;s.push(e-t-2,e-t-1,e,e-t-2,e,e-1),(h===0||h===3&&!v)&&u.push(e-t-2,e-t-1,e,e-t-2,e,e-1)}}}}function*f(e,t,n,r,i,a,o=0){let s=(e,t,n)=>e===0?-.012:o&&e===a.length?0:.094*Math.cos(n*.27+.54*e)+.048*Math.sin(t*.41+n*.24)+.014*t,u=0,f=.6+l()*.4,p=o?a.map(()=>.72+l()*.53):[],m=o?o/p.reduce((e,t)=>e+t,0):0;for(let[h,g]of a.entries()){let _=o?.291:1,v=n+(o&&[1,3,4,7,9].includes(h)?Math.PI*.5:0)+(o?.36:.45)*(l()-.5),y=e+_*1.72*(l()-.5),b=t+_*(l()-.5)*1.51,x=o?1-.121*h/a.length:1,S=r*(.965+.084*l())*x,C=i*(.88+.168*l())*x,w=o?m*p[h]+(h+1<a.length?.012:0):(1.01+.92*l())*f,T=d(y,b,v,h),E=Math.cos(v),D=Math.sin(v),O=(n,r,i)=>{let a=(n-.5)*S+.32*r+.153*i+.19*Math.sin(r*5-.3*h),o=(r-.5)*C-.219*n+.132*Math.cos(n*6.17+1.7*h),c=y-e+E*a-D*o,l=t-b+D*a+E*o,d=(1-i)*s(h,c,l)+i*s(h+1,c,l);return[a,u+w*i+d,o]};for(let e of[0,1]){T(11,7,g,0,e?[1.05,1.03,.955]:[.67,.64,.61],(t,n)=>O(t,n,e));for(let t of[0,1]){let n=e?1:.11;T(10,2,g,2,[.831,.792,.714],(e,r)=>O(e,t,n-.11*r)),T(10,2,g,2,[.91,.843,.779],(e,r)=>O(t,e,n-.11*r))}}for(let t of[0,1]){T(10,5,`edges`,1,[.979,.937,.886],(e,n)=>O(e,.021+t*.958,n));let n=t===Number(e>0);T(11,6,n?g:`paper`,n?2:1,n?[.802,.764,.736]:[.913,.935,.95],(r,i)=>{let a=t*.96+.02+(n?.033*Math.sin(i*Math.PI)*Math.sign(e):0);return O(a,r,i)})}c.push([y,b,S*.65,C*.65,0,u+w+.26]),u+=w-.012,yield}}function*p(e,t,n,r,i){for(let a of[-1,1]){let o=d(e,t,n,a*1.21+3*l()),s=(e,t,n)=>{let o=1-Math.exp(-e*13),s=.063*Math.sin(6.61*e+t*1.2)+.089*Math.sin(4.27*t+a*e),c=(n+.54)*o,l=.29*(1-o)+.053*Math.min(1,e)**5+.045;return[a*(e*r+.208*o+t*.43*e),l+c*(1+s-.13*e),(t-.5)*i+.37*e+.25*Math.sin(e*5.6)+.215*t*e*a]},c=a===1?`verso`:`paper`,u=(e,t,n)=>{let r=s(1.045*e,1.032*t,-.54);return r[1]-=.142*(1-n),r};o(19,9,`russet`,2,[.67,.55,.62],(e,t)=>u(e,t,1));for(let e of[0,1])o(19,1,`russet`,2,[.49,.39,.46],(t,n)=>u(t,e,n));o(9,1,`russet`,2,[.53,.43,.48],(e,t)=>u(1,e,t)),o(20,12,c,3,[.891,.86,.733],(e,t)=>s(e,t,.22));for(let e of[0,1])o(20,4,`edges`,1,[.93,.86,.73],(t,n)=>s(t,e,-.54+.76*n));o(14,5,`edges`,1,[.765,.722,.712],(e,t)=>s(1,e,-.54+.76*t));for(let e=0;e<4;e++)o(22,13,e===3?`paper`:c,3,[.982+.031*e,1,1.023],(t,n)=>s(t*(1-e*.023),n*(1-.006*e),.235+.066*e+t*t*(.12+.37*e)),a*(.31+.122*e)*r);yield}}yield*p(.22,1.4,-.096,9.45,21.7),yield*f(-22.45,3.1,.27,13.87,16.73,[`grass`,`lemon`,`mustard`,`paper`,`lemon`]),yield*f(22.84,6.26,-.28,12.87,17.03,[`mustard`,`russet`,`lemon`,`russet`]),yield*f(-43.91,17.6,-.64,14,21,[`grass`,`dull`,`mustard`]),yield*f(45.51,24,.44,15.7,19.7,[`mint`,`lemon`,`dull`,`grass`,`mustard`]),yield*f(-14.26,61,.27,8.5,10.2,[`dull`,`mint`,`grass`]),yield*f(-29.5,161,-.51,12.7,18.2,[`grass`,`dull`]),yield*f(25.77,117,.51,12.16,16.3,[`mint`,`dull`,`mustard`]);let m=S(11);yield*f(m.x-.47,m.d+.482,-.021,4.59,4.37,[`grass`,`lemon`,`mint`,`russet`,`mustard`,`lemon`,`dull`,`grass`,`mint`,`lemon`,`russet`,`grass`],m.y+x);let h=new t;for(let[t,s,c]of[[`position`,e,3],[`paintUV`,n,2],[`color`,o,3],[`uv`,r,2],[`leaf`,i,4],[`hinge`,a,4]])h.setAttribute(t,new g(s,c)),yield;return h.setIndex(s),{books:P(h),contacts:new h.index.array.constructor(u),stacks:c}}async function ie(e){e&&await e();let t=ne(),n=P(t),r=R(),i;do e&&await e(),i=r.next();while(!i.done);e&&await e();let a=P(L());return{top:n,flatCount:t.userData.flatCount,...i.value,petals:a}}var ae=T+`
  attribute vec4 leaf, hinge;
  varying vec3 qaD;
  attribute vec2 paintUV;
  varying vec2 st, scan;
  varying float role;
  void main(){
    
    qaD=position;
    vec3 p=position;
    vec3 base=(modelMatrix*vec4(p,1.)).xyz;
    float sheet=leaf.x;
    if(sheet!=0.) {
      
      
      float phase=leaf.y+clock*.86;
      float raised=smoothstep(-27.,-5.,bird.z-base.z)*(1.-smoothstep(3.,17.,bird.z-base.z));
      float t=abs(sheet);
      float turn=(.118+.096*sin(phase)+raised*(.47+.112*sin(phase+uv.y*3.5)))*t;
      float fold=turn*turn*(.42+uv.y*.21);
      p.y+=turn*leaf.z*t;
      p.xz-=sign(sheet)*hinge.xy*fold*leaf.z;
    }
    point=(modelMatrix*vec4(p,1.)).xyz;
    role=leaf.w;
    scan=paintUV; st=uv;
    paint=color;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,oe=T+A+k+O+`
  varying vec3 qaD;
  uniform sampler2D pages, plate;
  varying vec2 st, scan;
  varying float role;
  void main(){
    qY(point);
    vec3 ground=texture2D(pages,point.xz*.073+.05*point.y).rgb;
    vec3 canvas=texture2D(plate,scan,-.36).rgb;
    vec2 d=min(st,1.-st);
    vec3 col=canvas*paint+vec3(.73,.68,.48)*(ground-vec3(.76,.64,.49));
    if(role>2.5) {
      
      float spine=smoothstep(.0,.043+.039*ground.g,st.x);
      col*=.7+.3*spine;
      float curl=pow(st.x,4.);
      col+=vec3(.097,.068,.046)*curl+vec3(.062,.049,.034)*sin(6.*st.x+st.y);
      
      
      vec3 fleck=texture2D(pages,st*vec2(2.42,5.41)+.1*scan.yx,-.32).rgb;
      float h=st.y+.013*sin(st.x*4.8+st.y*3.)+.005*(ground.g-.4);
      float qgy=abs(fract(h*19.+.57+.61*(fleck.g-.5))-.5);
      float type=(1.-smoothstep(.065,.16+min(.3,fwidth(h)*19.),qgy))*
        smoothstep(.14,.22,d.y)*smoothstep(.14,.175,d.x+.12*(ground.r-.76))*
        smoothstep(.53,.69,1.19-fleck.g);
      col-=type*vec3(.206,.195,.124);
      col+=vec3(.56,.67,.68)*(fleck.g-.62);
    } else if(role>1.5) {
      col*=.921+.139*st.y;
    } else if(role>.5) {
      float t=st.y+.038*sin(5.*st.x)+.07*(ground.g-.6)+.025*(canvas.g-.56);
      float edge=smoothstep(0.,.245,d.y);
      col*=.806+.147*edge+.046*sin(42.*t+sin(23.*t));
    }
    float rim=min(d.x,d.y*1.46);
    float stroke=.014+.019*(.8-ground.g)+.007*sin(14.*dot(st,vec2(1.3,.97)));
    float ink=1.-smoothstep(.001,stroke+fwidth(rim)*.67,rim);
    col=mix(col,vec3(.17,.125,.115)+col*vec3(.23,.246,.25),ink*.82);
    col=qjf(col,qjL(st*vec2(1.724,1.818)),.88);
    if(sprout.x<3.5) col=qon(col,qaD,qaD);
    gl_FragColor=vec4(finish(col),1.);
  }`;function se(e,n,r,a,o){if(!o){let e=R(),t;do t=e.next();while(!t.done);o=t.value}let{books:s,contacts:c,stacks:l}=o,d=a(M(s)),f=new i(d,a(new m({uniforms:{...e,pages:n,plate:r},vertexColors:!0,toneMapped:!1,side:2,vertexShader:ae,fragmentShader:oe})));f.name=`Paris / Romans français`;let p=a(new t);return p.setAttribute(`position`,d.getAttribute(`position`)),p.setIndex(new u(c,1)),{mesh:f,geometry:p,stacks:l}}var z=`
  const vec2 qmh=vec2(128.,256.);
  vec2 qnL(vec2 p){return (p+vec2(64.,232.))/qmh;}`;function ce(t){let n=t?768:1536,r=new a(n,2*n,{format:p,generateMipmaps:!0,minFilter:e,depthBuffer:!1});return r.texture.name=`Atelier / contact and cast`,r}function le(e,t,n,r){let a=new m({uniforms:{direct:{value:!1}},toneMapped:!1,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendEquation:104,transparent:!0,forceSinglePass:!0,vertexShader:z+`
      uniform bool direct;
      varying float height;
      void main(){
        vec3 p=(modelMatrix*vec4(position,1.)).xyz;
        height=max(0.,p.y);
        
        
        float crab=smoothstep(90.,104.,-p.z)*(1.-smoothstep(144.,157.,-p.z));
        if(!direct) p.xz+=height*vec2(.48-.94*crab,-.24);
        gl_Position=vec4(2.*qnL(p.xz)-1.,0.,1.);
      }`,fragmentShader:`
      uniform bool direct;
      varying float height;
      void main(){
        float seat=.72*(1.-smoothstep(.04,1.47,height))+.28*(1.-smoothstep(.12,4.6,height));
        gl_FragColor=direct ? vec4(0.,seat,0.,1.) : vec4(1.,0.,0.,1.);
      }`}),o=a.clone();o.uniforms.direct.value=!0;let s=new v;function c(e,t){for(let n of[a,o]){let r=new i(e,n);r.frustumCulled=!1,r.matrixAutoUpdate=!1,t&&r.matrix.copy(t),s.add(r)}}c(n);for(let e of r)c(e.geometry,e.matrixWorld);try{D(e,t,s)}finally{a.dispose(),o.dispose()}}var ue=z+`
  uniform sampler2D tableCast;
  vec3 qnM(vec3 dye,vec2 p,float depth){
    vec2 st=qnL(p);
    float scale=float(textureSize(tableCast,0).x)/qmh.x;
    
    float broad=log2(scale*2.65);
    vec2 cloud=textureLod(tableCast,st,broad).rg;
    if(max(cloud.r,cloud.g)<.002) return dye;
    vec2 form=textureLod(tableCast,st,log2(scale*.67)).rg;
    float join=textureLod(tableCast,st,log2(scale*.222)).g;
    float pitch=10.25;
    vec2 axis=vec2(.731,.682);
    
    
    vec2 turn=p+vec2(.64,.24)*cloud.r+vec2(.38,.116)*cloud.g;
    turn.x+=2.9*sin(.113*p.y)+1.61*cos(.119*p.x);
    vec4 mark=qbr(turn,pitch,depth/max(1.,resolution.y),axis);
    vec2 reach=vec2(mark.z-.5,mark.w-.5)*pitch/3.;
    vec2 delta=mat2(axis,vec2(-axis.y,axis.x))*reach;
    vec2 root=textureLod(tableCast,st+delta/qmh,log2(scale*.51)).rg;
    
    
    float ink=smoothstep(.07,.82,.74*root.r+.22*form.r+.21*cloud.r);
    
    
    vec4 base=qbr(turn.yx+5.78,14.6,depth/max(1.,resolution.y),vec2(.925,.38));
    float close=smoothstep(.28,.965,form.r);
    float qmX=.14*cloud.r+.28*form.r+.23*join;
    ink*=.39+.61*smoothstep(.04,.54,form.r+.27*cloud.r+.12*base.r);
    float reflected=smoothstep(.09,.71,.53*cloud.r+.26*form.r+.34*base.r);
    vec3 grey=mix(vec3(.224,.308,.414),vec3(.425,.507,.633),base.g);
    dye=mix(dye,grey*(.5+.79*dye)+.13*dye,reflected*base.r*(.63+.26*join));
    float qkw=min(1.,join*.67+.26*close+.24*cloud.g);
    ink=max(ink,.53*form.g+.32*join);
    dye=mix(dye,dye*vec3(.55,.57,.625)+vec3(.023,.051,.139),qkw);
    vec3 indigo=mix(vec3(.065,.103,.226),vec3(.073,.064,.125),root.g);
    dye=qaU(dye,indigo,mark,qmX,ink,1.);
    float seam=smoothstep(.11,.92,join)*(.57+.36*mark.r+.07*base.g);
    return mix(dye,.21*dye+mix(vec3(.045,.043,.098),vec3(.088,.148,.241),mark.g),seam);
  }
`;function B(e,t){let{itemSize:n,normalized:r,array:i,count:a}=e,o=new i.constructor((a+t)*n);if(e.isInterleavedBufferAttribute){let t=e.data.stride;for(let r=0;r<a;r++)for(let a=0;a<n;a++)o[n*r+a]=i[t*r+e.offset+a]}else o.set(i);return new u(o,n,r)}function V(e){let t=e.geometry;if(t.attributes.pollen||!/^(Citron|Bronze)/.test(e.name))return;let n=e.name.startsWith(`Citron`),{position:r,normal:i}=t.attributes,a=N(n?188703:188709),o=(e,t)=>Math.floor(e*50)+128*Math.floor(t*50),s=new Map,u=n?-.011:-.052,d=n?.014:-.068,f=n?.839:.945,p=n?.544:.327,m=n?.314:.303,h=n?.221:.263;for(let e=0;e<r.count;e++){let t=r.getX(e),a=r.getZ(e),c=r.getY(e);if(i.getY(e)<.46||c<(n?-.025:.026)||n&&c>.051)continue;let l=o(t,a);s.has(l)||s.set(l,[]),s.get(l).push(e)}let g=[],_=n?637:374,v=Math.floor((64992-t.index.count/3)/6);for(let e=0;e<_&&g.length<v;e++){let t=Math.sqrt((e+.53)/_),i=e*2.3999632+.049*(a()-.5);if(n&&a()<.084+.43*Math.max(0,Math.sin(4.12*i+2*t)))continue;let c=Math.cos(i)*t*m,l=Math.sin(i)*t*h,v=u+c*f+l*p,y=d-c*p+l*f,b=-1,x=.013**2,S=o(v,y);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=s.get(S+e*128+t);if(n)for(let e of n){let t=v-r.getX(e),n=y-r.getZ(e),i=t*t+n*n;i<x&&(x=i,b=e)}}if(b<0)continue;let C=a(),w=i+(C<(n?.46:.22)?-.92:1.03)-.45+.64*(a()-.5)+.34*t;g.push([b,w,C])}let y=5*g.length,b=B(r,y),x=B(i,y),S=B(t.attributes.uv,y),C=B(t.index,18*g.length),w=new c(new Uint8Array((r.count+y)*3),3,!0),T=new l,E=new l,D=new l,O=new l,k=new l,A=r.count,j=t.index.count;for(let[e,t,o]of g){T.fromBufferAttribute(r,e),E.fromBufferAttribute(i,e).normalize(),D.set(Math.cos(t),0,Math.sin(t)).projectOnPlane(E).normalize(),O.crossVectors(E,D);let s=(n?.0157:.0122)*(.82+.85*a()),c=.0019+.0026*a(),l=.0028+.0023*a(),u=(a()-.5)*.74*s,d=.12+.88*o;function f(t,r,i,a,o,s,c){let l=A+t;k.copy(T).addScaledVector(D,r).addScaledVector(O,i).addScaledVector(E,a),b.setXYZ(l,k.x,k.y,k.z),k.copy(E).addScaledVector(D,o).addScaledVector(O,s).normalize(),x.setXYZ(l,k.x,k.y,k.z),S.setXY(l,S.getX(e),S.getY(e)),w.setXYZ(l,d,c,+!n)}f(0,s,0,-9e-4,.4,0,.35),f(1,u,c,-.0016,0,.73,.14),f(2,-s,-.001,-8e-4,-.51,0,.32),f(3,u*.46,-c,-.0014,0,-.66,.61),f(4,u*.73,0,l,0,-.2,1);for(let e=0;e<4;e++)C.setX(j++,A+e),C.setX(j++,A+(e+1)%4),C.setX(j++,A+4);C.setX(j++,A),C.setX(j++,A+2),C.setX(j++,A+1),C.setX(j++,A),C.setX(j++,A+3),C.setX(j++,A+2),A+=5}t.setIndex(C),t.setAttribute(`position`,b),t.setAttribute(`normal`,x),t.setAttribute(`uv`,S),t.setAttribute(`pollen`,w),t.computeBoundingBox(),t.computeBoundingSphere()}var H=[[.252314,.259598,.07265,.252314,.259598,.07265],[.244343,.233872,.082006,.244343,.233872,.082006],[.249671,.210171,.091853,.246913,.208183,.084977],[.261497,.202218,.092097,.249375,.194023,.086539],[.275809,.192435,.090365,.253886,.177314,.08553],[.298799,.176958,.089139,.259831,.150303,.081281],[.317155,.158753,.081903,.264727,.124078,.075954],[.334809,.132286,.078868,.270328,.093462,.069626],[.349138,.109552,.07645,.274261,.067179,.065487],[.358172,.09565,.078763,.27686,.050791,.063289],[.370291,.094436,.089373,.27938,.032936,.061843],[.381952,.099828,.10245,.285823,.015598,.062466],[.391673,.101309,.110742,.295387,.007324,.065965],[.405507,.09645,.11842,.308821,.00362,.074902],[.424996,.088882,.127395,.324411,.002566,.091223]],U=H.map(e=>new l().fromArray(e)),W=H.map(e=>new l().fromArray(e,3));function G(e,t){return e[Math.min(e.length-1,t+1)].clone().sub(e[Math.max(0,t-1)]).normalize()}var K=U.map((e,t)=>new _().setFromUnitVectors(G(U,t),G(W,t))),q=U.slice(1).map((e,t)=>e.clone().sub(U[t]));function J(e){let{position:t,normal:n}=e.attributes,r=new l,i=new l,a=new l,o=new l,s=new _;for(let e=0;e<t.count;e++){if(r.fromBufferAttribute(t,e),r.x<U[0].x-.018||r.y>U[0].y+.018)continue;let c=.018**2,l=-1,u;for(let e=0;e<q.length;e++){let t=q[e],n=Math.min(1,Math.max(0,a.subVectors(r,U[e]).dot(t)/t.lengthSq())),i=a.addScaledVector(t,-n).lengthSq();i<c&&(c=i,l=e,u=n)}l<0||(i.lerpVectors(U[l],U[l+1],u),s.slerpQuaternions(K[l],K[l+1],u),o.lerpVectors(W[l],W[l+1],u),r.sub(i).applyQuaternion(s).add(o),t.setXYZ(e,r.x,r.y,r.z),r.fromBufferAttribute(n,e).applyQuaternion(s),n.setXYZ(e,r.x,r.y,r.z))}e.computeBoundingBox(),e.computeBoundingSphere()}var Y=[[`05-brown-boot-left`,-18.5,38,27,31.989,-1.642,.795],[`06-brown-boot-right`,19.7,50,29,-18,0,0],[`03-gray-shoe-rear`,-30.5,79,32,32,0,.83],[`04-gray-shoe-front`,18.72,84,34,-16.003,-.544,.544],[`01-crab`,-21.18,123,39,6.074,-26.716,19.839],[`02-smoking-skeleton`,16.5,169,35.5,-116.5,0,0]],de=[`original-paint-1017-shoes/vg-shoes-tiles`,`original-paint-1017-clogs/vg-leather-clogs-floor`,`original-paint-1016/vg-crab-on-its-back-cloth`,`original-paint-1017-skull/vg-skull-cigarette-ground`,`voyage/studies/pages`,`painting-references/vg-french-novels`],fe=T+E+`
  uniform bool riverAhead;
  varying vec3 qoL;
  void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    
    
    qoL=vec3(position.x,-position.z,0.);
    if(chartHaze>0.) point.y=bankLevel(position,point.y,qoL.z);
    else if(riverAhead) point.y-=.61*smoothstep(196.,204.,-position.z);
    if(sprout.x<3.5) point=plough(point);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,pe=T+A+k+ue+`
  uniform sampler2D tiles,straw,cloth,nightCloth,pages;
  uniform bool riverAhead;
  varying vec3 qoL;
  void main() {
    qY(point);
    vec2 xy=chartHaze>0. ? qoL.xy : vec2(point.x,-point.z-stillStart);
    vec2 loom=xy+vec2(.67*sin(.22*xy.y+.03*xy.x),.53*sin(.26*xy.x-.07*xy.y));
    vec3 qdv=texture2D(cloth,loom/vec2(38.,32.)).rgb;
    float k=sin(.106*xy.x+.073*xy.y)+.48*cos(.27*xy.x);
    float d=xy.y+5.*k+6.2*(qdv.g-.35);
    vec3 ochre=texture2D(tiles,loom*.041+vec2(.36,.21),-.25).rgb;
    vec3 qdZ=texture2D(straw,loom*.028+vec2(.22,.05),-.23).rgb;
    vec3 brown=texture2D(nightCloth,loom*.028+vec2(.04,.26)).rgb;
    
    
    vec3 board=ochre*.939+vec3(.71,.78,.72)*(qdZ.g-.552);
    vec3 dye=mix(board,qdZ,smoothstep(46.,72.,d));
    dye=mix(dye,qdv,smoothstep(77.,106.,d));
    dye=mix(dye,brown,smoothstep(131.,168.,d));
    
    
    float fold=d+4.38*sin(.13*xy.x-.11*d)+9.5*(qdZ.g-.61);
    float silk=smoothstep(94.,123.,fold)*(1.-smoothstep(156.,181.,fold));
    vec3 cobalt=vec3(.423,.563,.739)+.637*(qdZ.g-.527)+.39*(qdv.b-.375)
      +.12*(brown-brown.g)+.14*vec3(.054,.14,.303)*k;
    dye=mix(dye,cobalt,silk*.89);
    
    float turn=xy.x-5.1-6.*sin(.119*xy.y+qdZ.g*.673);
    float blue=smoothstep(84.,104.,d)*(1.-smoothstep(134.,157.,d));
    float glint=1.-smoothstep(4.,26.,abs(turn+6.*(qdv.g-.37)));
    dye+=blue*glint*(vec3(.087,.13,.125)+.29*(qdZ.g-.49));
    vec3 rose=texture2D(pages,loom*.034-.12).rgb;
    dye=mix(rose*vec3(1.059,1.04,1.018),dye,smoothstep(10.,32.,d));
    if(riverAhead){
      
      
      vec2 bias=xy.yx*vec2(.24,.086)+.092*qdZ.rg;
      vec3 ink=texture2D(wingOil,bias).rgb;
      vec3 water=vec3(.146,.378,.449)+.34*(qdZ-qdZ.g)+.63*(qdv.g-.337);
      water+=.56*(ink.g-.67)+vec3(.07,.104,.095)*smoothstep(.37,.72,qdZ.g);
      dye=mix(dye,water,smoothstep(148.,187.,d));
    }
    dye*=.89+.14*qdv.g+.072*k;

    
    
    
    vec3 colour=openLip && xy.y<40. ? dye : qbZ(dye,point);
    
    
    
    if(chartHaze>0.) colour=glazeBank(colour,point,qoL.z);
    else if (point.y<-.001 && xy.y<1.) {
      float depth=-point.y;
      vec2 uv=vec2(.031*point.x,.136*depth+.023*sin(.39*point.x));
      vec3 grain=texture2D(straw,uv).rgb;
      
      
      float ridge=depth+.55*rose.r+.11*sin(1.96*point.x+3.*grain.g);
      vec3 wood=.76*rose+vec3(.24,.236,.177)*grain.r;
      wood+=vec3(.216,.176,.098)*(1.-smoothstep(.23,1.75,ridge));
      wood+=.075*sin(ridge*17.+4.*grain.g);
      wood=mix(wood,vec3(.32,.27,.272)+.48*rose,.59*smoothstep(.6,2.49,depth));
      colour=mix(colour,wood,smoothstep(.0,.18,depth));
    }
    if(point.y>=-.001) colour=qnM(colour,vec2(xy.x,-xy.y),length(point-cameraPosition));
    gl_FragColor=vec4(finish(colour),1.);
  }`,X=`
  varying vec3 qnc;
  #ifdef COUPE
    varying vec3 calyx, grains;
  #endif
`,me=T+X+`
  #ifdef COUPE
    attribute vec3 pollen;
  #endif
  varying vec2 qcG;
  varying vec3 qlO;
  void main() {
    point=(modelMatrix*vec4(position,1.)).xyz;
    qlO=(vec4(normalMatrix*normal,0.)*viewMatrix).xyz;
    qcG=uv;
    
    #ifdef LITTER
      qnc=position;
    #else
      qnc=position*27.;
    #endif
    #ifdef COUPE
      calyx=position;
      grains=pollen;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,he=T+A+k+X+O+`
  uniform sampler2D study;
  uniform vec3 lamp;
  varying vec2 qcG;
  varying vec3 qlO;
  void main(){
    qY(point);
    vec3 pigment=texture2D(study,qcG).rgb;
    #ifdef LITTER
      
      vec3 wash=texture2D(wingOil,qcG*1.4).rgb;
      float b=qcG.y;
      pigment=mix(vec3(.238,.151,.125),vec3(.962,.689,.131),smoothstep(.59,.78,b))
        + .85*(wash-.51) + vec3(.12,.112,.041)*(pigment.g-.52);
    #endif
    vec3 n=normalize(qlO);
    float beam=dot(n,lamp);
    float light=smoothstep(-.42,.86,beam);
    float edge=1.-smoothstep(.02,.32,abs(dot(n,normalize(cameraPosition-point))));
    vec3 c=pigment*(.778+.274*light);
    c+=vec3(.083,.067,.028)*light*light;
    c=mix(c,vec3(.064,.097,.187),.21*edge+.089*(1.-light));
    #ifdef COUPE
      
      
      vec2 st=calyx.xz;
      float a=atan(st.y,st.x);
      float r=length(st);
      float belly=smoothstep(.42,.63,r);
      vec2 curl=vec2(2.22817*a+.51*sin(r*8.+a),4.28*r-.22*cos(a*5.));
      vec2 stalk=vec2(st.x*1.68,3.73*calyx.y+1.48*st.y+.16*sin(8.*st.x));
      float h=texture2D(wingOil,curl,-.31).g;
      float fiber=texture2D(wingOil,stalk,-.31).g;
      float oil=mix(h,fiber,belly);
      vec3 qfW=vec3(.99,.79,.284);
      float qhc=smoothstep(.36,.87,pigment.r);
      vec3 qqx=mix(vec3(.484,.265,.072),qfW,qhc);
      float rush=smoothstep(.45,.78,oil);
      float gold=qhc*(.083+.28*rush+.12*belly);
      c=mix(c,qqx,gold*.81);
      c*=vec3(1.065,1.008,.884);
      c+=vec3(.32,.309,.282)*(oil-.49)*(.46+.64*qhc);
      
      
      vec3 qfV=mix(vec3(.093,.144,.238),vec3(.427,.135,.082),qhc);
      c=mix(c,qfV,edge*(.15+.39*(1.-rush)));
      c=mix(c,vec3(.057,.128,.226),.22*(1.-smoothstep(.03,2.48,point.y)));
    #endif
    c*=.65+.35*smoothstep(-.15,.98,point.y);
    #ifdef COUPE
      
      
      
      vec3 qez=qjL(calyx.xz*vec2(1.96,1.89)+calyx.y*1.71);
      vec3 crest=qjL((calyx.xy+calyx.zy*.47)*3.22);
      float seed=smoothstep(.1,.39,.48-r+.057*qez.r);
      float qgl=smoothstep(.52,.72,pigment.g-.46*pigment.r+.33);
      float qcp=1.-smoothstep(.19,.54,pigment.g);
      float qaw=min(.946,seed*.88+.134);
      vec3 qfD=mix(pigment,vec3(.391,.187,.147)+pigment*.29,
        .073+seed*.173+.333*(1.-qgl));
      qfD=mix(qfD,vec3(.32,.465,.478)+.454*pigment,.48*qgl*seed);
      qfD*=vec3(1.097,1.052,.95)*(.795+.293*light);
      c=mix(c,qfD,qaw);
      c+=vec3(.179,.17,.116)*qcp*(.284+.716*light);
      c=qjf(c,qez*.74+crest*.641,.82);
      float fold=abs(dot(n,normalize(cameraPosition-point)));
      float drawn=1.-smoothstep(.027,.198,fold+.048*qez.g);
      c=mix(c,qfV,drawn*(.43+edge*.24));
      float qam=dot(qez+crest,vec3(.63,.48,.72));
      float tips=smoothstep(.21,.43,r)*(1.-smoothstep(.49,.72,r));
      c=mix(c,c*vec3(.747,.446,.396),.74*tips*smoothstep(.12,.49,-qam));
      if(grains.x>.0) {
        float qby=grains.x;
        float top=grains.y;
        vec3 brick=mix(vec3(.276,.111,.102),vec3(.633,.246,.112),qby);
        vec3 worn=mix(vec3(.174,.219,.182),vec3(.577,.674,.629),qby);
        vec3 hull=mix(brick,worn,grains.z);
        float fleck=smoothstep(.782,.92,qby);
        vec3 centre=mix(hull,.19*c+vec3(.787,.653,.284),fleck);
        vec3 qcw=mix(c,centre,.583);
        qcw*=.646+.521*top+.111*qam;
        qcw+=vec3(.423,.421,.364)*smoothstep(.73,.989,top+.139*qam);
        c=mix(c,qcw,.84);
      }
    #endif
    if(sprout.x<3.5) c=qon(c,point-vec3(0.,0.,sprout.y),qnc);
    gl_FragColor=vec4(finish(c),1.);
  }`;function Z(e,t){let n=N(1886),i=new f(new d(1,1,8,1),new m({uniforms:e,side:2,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:T+`
      varying vec2 st;
      varying float alpha;
      uniform vec3 sprout;
      vec3 curl(float t,float seed) {
        float age=.68*clock+seed*6.;
        float w=.018+1.13*t;
        return vec3(6.7*t+sin(10.91*t+clock*.47)*t*4.1+w*cos(14.*t+age),
          23.4*t+1.51*t*sin(15.*t+age),t*5.8+w*1.41*sin(7.*t+age));
      }
      void main() {
        vec3 seed=instanceMatrix[3].xyz;
        float age=fract(.089*clock+seed.x);
        float t=age+uv.x*(.071+.061*age);
        if(sprout.x<3.5) t*=smoothstep(2.78,3.48,sprout.x);
        vec3 delta=curl(t,seed.y);
        delta.x+=(uv.y-.5)*(.088+.81*t)*(.72+.45*seed.z);
        point=(modelMatrix*vec4(delta,1.)).xyz;
        st=(vec2(floor(seed.y*2.),floor(seed.z*8.))+mix(vec2(.013,.03),vec2(.987,.97),uv))/vec2(2.,8.);
        alpha=(1.-smoothstep(.35,1.,t))*(.18+.19*seed.z);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:T+k+`
      uniform sampler2D brush;
      varying vec2 st;
      varying float alpha;
      void main(){
        qY(point);
        vec4 oil=texture2D(brush,st);
        float fade=1.-smoothstep(65.,112.,length(cameraPosition-point));
        
        
        vec3 qoh=bird-cameraPosition;
        float f=clamp(dot(point-cameraPosition,qoh)/max(.1,dot(qoh,qoh)),.0,1.);
        float gap=distance(point,mix(cameraPosition,bird,f));
        fade*=smoothstep(2.57,4.83,gap);
        gl_FragColor=vec4(vec3(.51,.54,.603)+.48*oil.r,oil.a*alpha*fade);
      }`}),84),a=new r;i.name=`Antwerp / smoke`;for(let e=0;e<i.count;e++)i.setMatrixAt(e,a.makeTranslation(e/i.count,n(),n()));return i.position.copy(t),i.frustumCulled=!1,i.userData.still=!0,i}async function ge(e){if(typeof Worker!=`function`||typeof createImageBitmap!=`function`)return null;let t;try{return t=new Worker(new URL(``+new URL(`p-e4d6ebb0cd1065.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),await new Promise(n=>{t.onerror=e=>{e.preventDefault(),n(null)},t.onmessageerror=()=>n(null),t.onmessage=e=>n(e.data),t.postMessage(e.map(e=>({...e,file:new URL(e.file,document.baseURI).href})))})}catch{return null}finally{t?.terminate()}}function _e({surfaces:e,tiles:t}){let n=new v,r=t.map(({image:e,...t})=>{let n=new y(e);return Object.assign(n,t),n.flipY=!1,n.needsUpdate=!0,new s({map:n})});for(let t of e){let e=new i(M(t.geometry),r[t.map]);e.name=t.name,e.matrix.fromArray(t.matrix),e.matrixAutoUpdate=!1,n.add(e)}return n}function Q(e,t){if(e.startsWith(`cut-`)||e===`02-smoking-skeleton`){let n=e===`02-smoking-skeleton`,r=`./assets/voyage/studies/`+(n?`anvers`:`tournesols`)+`.sf.bin`,i=j(r,t);return{file:i,mobile:t,width:t&&i===r?n?1280:1536:0}}let n=`./assets/still-life-1016/`+e+`.sf.bin`,r=j(n,t);return{file:r,mobile:t,width:t?r===n?1024:0:2048}}function $(e,t,n,r=!1){let i=new l(n?.68:-.75,.85,.42).normalize();return new m({uniforms:{openLip:{value:!1},...e,study:t,lamp:{value:i}},defines:r?{COUPE:1}:{},vertexShader:me,fragmentShader:he,toneMapped:!1,side:2})}async function ve(e,t,r){let i=e===`cut-citron`||e===`cut-bronze`,a=i?[e,0,0,0,0,39,0]:e===`07-plaster-torso`?[e,0,0,0,0,0,0]:Y.find(t=>t[0]===e);if(!a)throw Error(`Unknown still life: `+e);let{file:s,width:c}=Q(e,r),l=(await w(c).loadAsync(s)).scene;if(i){let t=e===`cut-citron`?`Citron`:`Bronze`;for(let e of l.children.slice())e.name.startsWith(t)||(e.geometry.dispose(),e.material.map.image?.close?.(),e.material.map.dispose(),e.material.dispose(),e.removeFromParent())}e===`05-brown-boot-left`&&l.traverse(e=>{e.isMesh&&J(e.geometry)});let[,,,,u,d,f]=a;l.rotation.set(...[d,u,f].map(o.degToRad),`YXZ`),l.scale.setScalar(7);let p=new n().setFromObject(l,!0);return l.position.y=-p.min.y,l.traverse(n=>{if(!n.isMesh)return;let a=n.material.map;a.colorSpace=``,a.anisotropy=r?2:4,i&&V(n),n.material.dispose(),n.material=$(t.s.uniforms,{value:a},e===`01-crab`,i)}),l}async function ye(e,t,r){let a=new v,s=new v;a.name=`Atelier / Among Still Lifes`,a.add(s);let c={value:!1},u={value:!1},d={...e.s.uniforms,openLip:c},f=new Set,p=new Set;function g(e){return f.add(e),e}function _(e){if(!e)throw Error(`Missing pigment in still life`);return g(e),e.image?.close&&p.add(e.image),e.colorSpace=``,e.anisotropy=t?2:4,{value:e}}a.userData.release=()=>{s.removeFromParent();for(let e of f)e.dispose();for(let e of p)e.close();f.clear(),p.clear()};let y=new b,x=de.map(async e=>{let n=await y.loadAsync(j(`./assets/`+e+`.webp`,t));n.wrapT=n.wrapS=h;let r=_(n);return n.anisotropy=4,r}),S=Y.map(([e])=>Q(e,t));S.push(Q(`cut-citron`,t));let C=ge(S),T=S.map(async({file:e,width:t},n)=>{let r=(await C)?.models,i=r?_e(r[n]):(await w(t).loadAsync(e)).scene;return i.traverse(e=>{e.isMesh&&(!r&&n===Y.length&&V(e),g(e.material),g(e.geometry),_(e.material.map))}),i});try{let e=C.then(e=>e?.forms).then(e=>e??ie(r)),f=await Promise.allSettled([e,...x,...T]);for(let e of f)if(e.status===`rejected`)throw e.reason;let[p,h,y,b,S,w,E,...D]=f.map(e=>e.value),O=[],k=g(ce(t)),A=g(new m({uniforms:{...d,tiles:h,straw:y,cloth:b,nightCloth:S,pages:w,riverAhead:u,tableCast:{value:k.texture}},toneMapped:!1,side:2,vertexShader:fe,fragmentShader:pe})),j=g(M(p.top));j.userData.flatCount=p.flatCount,a.userData.extent=(e,t,n=!1)=>{u.value=!n&&t===12,c.value=!n&&e===10,j.setDrawRange(0,c.value?j.index.count:j.userData.flatCount)};let N=new i(j,A);N.name=`Paris / the cloth`,s.add(N);let P=se(d,w,E,g,p);s.add(P.mesh),a.userData.solids=P.stacks;for(let[e,[t,i,c,u,f,p,m]]of Y.entries()){await r();let h=D[e],y=new v;y.name=`Atelier / `+t,y.userData.still=!0,h.scale.setScalar(u),h.rotation.set(...[p,f,m].map(o.degToRad),`YXZ`),h.updateMatrixWorld(!0);let b=new n().setFromObject(h,!0).getCenter(new l);h.position.set(-b.x,0,-b.z),t===`05-brown-boot-left`&&h.traverse(e=>{e.isMesh&&J(e.geometry)}),y.position.set(i,0,-c),y.add(h),F(y,a.userData.solids,e===4?.18:.058),s.add(y);let x=[];h.traverse(e=>{e.isMesh&&x.push(e)});for(let t of x)t.material=g($(d,_(t.material.map),e===4)),O.push(t);if(e===5){y.updateMatrixWorld(!0);let e=Z(d,new l(.283,.451,-.276).applyMatrix4(h.matrixWorld));g(e),g(e.material),g(e.geometry),s.add(e)}}await te(s,D[Y.length],e=>g($(d,_(e),!1,!0)),O,a.userData.solids,r);let I=new i(g(M(p.petals)),g($(d,h,!1)));I.material.defines.LITTER=1,I.name=`Paris / corollas and loose seed`,s.add(I),O.push(I),s.updateMatrixWorld(!0);let L=ee(s,2);return a.userData.warm=async(e,t,n)=>{le(t,k,P.geometry,O),s.visible=!1,await n(()=>!s.parent||t.getContext().isContextLost()||L(e,t)),s.visible=!0,delete a.userData.warm},a.userData.table=s,a}catch(e){throw a.userData.release(),e}}export{ve as stillExhibit,ye as stillLife,F as t};