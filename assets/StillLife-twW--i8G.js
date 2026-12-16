import{$ as e,An as t,Et as n,Fn as r,Gt as i,Jt as a,Nn as o,Rn as s,Rt as c,Yt as l,_n as u,bn as d,fn as f,hn as p,kn as m,nt as h,qt as g,sn as _,tt as v,vt as y,xt as b}from"./WingPigment-zA3wo2bp.js";import{c as x,j as S,p as C}from"./Itinerary-CamYQF8z.js";import{C as w,E as T,M as E,N as D,P as O,R as k,S as A,T as j,Y as M,r as ee,w as N,x as P}from"./flight-BCLXe19K.js";function F(e,t,n){e.updateMatrixWorld(!0);let r=2.5,i=[],a=1/0;e.traverse(e=>{if(!e.isMesh)return;let t=e.matrixWorld.elements,n=e.geometry.attributes.position;for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=o*t[0]+s*t[4]+c*t[8]+t[12],u=o*t[1]+s*t[5]+c*t[9]+t[13],d=-o*t[2]-s*t[6]-c*t[10]-t[14],f=Math.floor(d/r),p=i[f];p||(i[f]=p={left:l,right:l,high:u}),p.left=Math.min(p.left,l),p.right=Math.max(p.right,l),p.high=Math.max(p.high,u),a=Math.min(a,u)}});let o=-a-n;e.position.y+=o,e.updateMatrix(),i.forEach(({left:e,right:n,high:i},a)=>{let s=(a+.5)*r,c=x(11,s);e>c+13||n<c-13||t.push([.5*(e+n),s,.5*(n-e)+.1,1.6099999999999999,0,i+o+.25])})}var I=[[0,-15.8,18.64,13.2,56,21.799,42.851],[1,21.8,27.68,15.84,-61,16.866,28.578],[0,-44.5,43.96,26.13,22,31.459,132.439],[1,-30,60,14,34,172.143,177.11],[0,10,66.96,15.14,-29,31.459,132.439],[1,-13.62,95.45,13.2,78,16.866,28.578],[0,17.4,101.9,18.2,-49,21.799,42.851],[1,47.4,115,23.7,-12,16.866,28.578],[0,28.68,137.02,21.07,-38,29.226,128.525],[0,-17.25,149.14,21.73,18,21.799,42.851],[1,-52,159,17.5,33,172.143,177.11],[1,-25.74,183.9,22.7,96,16.866,28.578]];async function te(e,t,n,r,o,s){let c=[];t.traverse(e=>{e.isMesh&&(c[+!e.name.startsWith(`Citron`)]=e)});let l=c.map(e=>n(e.material.map));for(let[t,n,u,d,...f]of I){await s();let p=c[t],m=new a(p.geometry,l[t]);m.name=p.name+` / `+u,m.userData.coupe=!0,m.scale.setScalar(d),m.position.set(n,0,-u);let[h,g,_]=f.map(i.degToRad);m.rotation.set(g,h,0,`YXZ`),m.rotateY(_),F(m,o,d*.0048),m.userData.still=!0,m.updateMatrix(),e.add(m),r.push(m)}}function L(){let e=[],t=[],n=[],r=M(188711),i=[];for(let[a,o,s,c,l,u]of[[-7.8,17.8,.38,4.7,4,6],[10.2,22.9,2.9,6.5,5,11],[-9.1,47.4,.75,8.7,3,13],[3.5,66.4,-2.84,8.2,6,9],[-7.4,94.4,.82,8.1,4,17],[10.5,98.3,2.65,7.1,4,12],[14.1,136.2,2.96,8.7,6,15],[-6.4,148.6,.68,8.9,7,9],[-15.8,177.7,.45,9.8,3,11]])for(let d=0;d<l+u;d++){let u=d<l,f=u?.9+r()*2.21:.23+r()*.38,p=f*(u?.09+r()*.114:.19),m=(r()-.5)*.475,h=r(),g=c*h,_=Math.sin(3.17*h)*c*.185+(r()-.5)*4.68,v=a+g*Math.cos(s)-_*Math.sin(s),y=o+g*Math.sin(s)+_*Math.cos(s);if(i.some(([e,t,n])=>Math.hypot(e-v,t-y)<n+.45*f))continue;i.push([v,y,.45*f]);let b=s+(r()-.5)*3.07,x=Math.cos(b),S=Math.sin(b),C=(u?.04+r()*.113:.28)*f,w=e.length/3,T=u?9:5,E=r(),D=r()-.5;for(let r=0;r<=T;r++){let i=r/T,a=Math.sin(i*Math.PI),o=f*(i-.5),s=p*(.006+a)**.74;for(let c=0;c<5;c++){let l=c*.5-1,d=s*l+m*a*f,p=.009+C*((u?i*i*.74:0)+a*(1-l*l)*.82+Math.abs(D+l)*.17*a);e.push(v+x*o-S*d,p,-y-S*o-x*d);let h=.157+i*.22+.094*E,g=.38-.21*i+.014*l;if(u?c===0?(h=.49+.17*i,g=.29-.044*i):E>.5&&(h=.63+.18*i+.022*l,g=.81-.14*i+.021*l):(h=.27+.132*i+.023*E,g=1.37+.117*i+.099*l),t.push(h,1-.35*g),c&&r){let e=w+r*5+c;n.push(e-6,e-1,e,e-6,e,e-5)}}}}let a=new h;return a.setAttribute(`position`,new y(e,3)),a.setAttribute(`uv`,new y(t,2)),a.setIndex(n),a.computeVertexNormals(),a}function ne(){let e=[[0,0],[.24,-.065],[.43,-.21],[.53,-.4],[.53,-.54],[.45,-.643],[.36,-.749],[.37,-.94],[.31,-2.77],[.29,-3.12],[.15,-3.36],[-.16,-3.56],[-1.61,-3.56]],t=new _(408,208,132,180+e.length),n=t.getAttribute(`position`);for(let t=0;t<=132;t++){let r=n.getX(t),i=14.4+6.2*Math.tanh(.031*r)+2.62*Math.sin(.074*r+.39)+.85*Math.cos(.32*r);for(let e=0;e<=180;e++)n.setXYZ(e*133+t,r,0,208*(e/180-1));for(let a=0;a<e.length;a++){let[o,s]=e[a];n.setXYZ((181+a)*133+t,r,s*(.65+.185*Math.sin(.241*r)+.14*Math.cos(.083*r)),i+o+.43*Math.cos(.42*r+s*.3))}}return t.userData.flatCount=23760*6,t.computeVertexNormals(),t}var R={lemon:[[175,151],[306,166],[332,190],[189,184]],mustard:[[81,189],[178,219],[130,248],[36,213]],grass:[[263,34],[383,35],[384,65],[266,68]],russet:[[371,185],[430,165],[444,207],[366,225]],dull:[[328,109],[387,105],[373,146],[281,147]],mint:[[268,132],[280,131],[265,148],[253,145]],paper:[[270,304],[318,319],[330,389],[276,367]],verso:[[348,332],[392,322],[424,399],[345,402]],edges:[[46,95],[132,92],[136,110],[52,108]],brown:[[136,237],[166,232],[146,252],[102,258]]};function*z(){let e=[],t=[],n=[],r=[],i=[],a=[],o=[],s=[],c=M(1887),l=[];function u(s,c,u,d){let f=Math.cos(u),p=Math.sin(u),m=(e,t,n)=>[s+f*e-p*n,t,-c+f*n+p*e];return function(s,c,u,h,g,_,v=0){let y=R[u],b=e.length/3;for(let u=0;u<=c;u++)for(let x=0;x<=s;x++){let S=x/s,C=u/c,w=_(S,C);e.push(...m(...w));for(let e=0;e<2;e++){let n=y[0][e]+(y[1][e]-y[0][e])*S,r=(n+(y[3][e]+(y[2][e]-y[3][e])*S-n)*C)/(e?435:594);t.push(e?1-r:r)}if(n.push(S,C),r.push(v?Math.sign(v)*S:0,d,Math.abs(v),h),i.push(f,p,0,0),a.push(...g),x&&u){let e=b+u*(s+1)+x;o.push(e-s-2,e-s-1,e,e-s-2,e,e-1),(h===0||h===3&&!v)&&l.push(e-s-2,e-s-1,e,e-s-2,e,e-1)}}}}function*d(e,t,n,r,i,a,o=0){let l=(e,t,n)=>e===0?-.012:o&&e===a.length?0:.094*Math.cos(n*.27+.54*e)+.048*Math.sin(t*.41+n*.24)+.014*t,d=0,f=.6+c()*.4,p=o?a.map(()=>.72+c()*.53):[],m=o?o/p.reduce((e,t)=>e+t,0):0;for(let[h,g]of a.entries()){let _=o?.291:1,v=n+(o&&[1,3,4,7,9].includes(h)?Math.PI*.5:0)+(o?.36:.45)*(c()-.5),y=e+_*1.72*(c()-.5),b=t+_*(c()-.5)*1.51,x=o?1-.121*h/a.length:1,S=r*(.965+.084*c())*x,C=i*(.88+.168*c())*x,w=o?m*p[h]+(h+1<a.length?.012:0):(1.01+.92*c())*f,T=u(y,b,v,h),E=Math.cos(v),D=Math.sin(v),O=(n,r,i)=>{let a=(n-.5)*S+.32*r+.153*i+.19*Math.sin(r*5-.3*h),o=(r-.5)*C-.219*n+.132*Math.cos(n*6.17+1.7*h),s=y-e+E*a-D*o,c=t-b+D*a+E*o,u=(1-i)*l(h,s,c)+i*l(h+1,s,c);return[a,d+w*i+u,o]};for(let e of[0,1]){T(11,7,g,0,e?[1.05,1.03,.955]:[.67,.64,.61],(t,n)=>O(t,n,e));for(let t of[0,1]){let n=e?1:.11;T(10,2,g,2,[.831,.792,.714],(e,r)=>O(e,t,n-.11*r)),T(10,2,g,2,[.91,.843,.779],(e,r)=>O(t,e,n-.11*r))}}for(let t of[0,1]){T(10,5,`edges`,1,[.979,.937,.886],(e,n)=>O(e,.021+t*.958,n));let n=t===Number(e>0);T(11,6,n?g:`paper`,n?2:1,n?[.802,.764,.736]:[.913,.935,.95],(r,i)=>{let a=t*.96+.02+(n?.033*Math.sin(i*Math.PI)*Math.sign(e):0);return O(a,r,i)})}s.push([y,b,S*.65,C*.65,0,d+w+.26]),d+=w-.012,yield}}function*f(e,t,n,r,i){for(let a of[-1,1]){let o=u(e,t,n,a*1.21+3*c()),s=(e,t,n)=>{let o=1-Math.exp(-e*13),s=.063*Math.sin(6.61*e+t*1.2)+.089*Math.sin(4.27*t+a*e),c=(n+.54)*o,l=.29*(1-o)+.053*Math.min(1,e)**5+.045;return[a*(e*r+.208*o+t*.43*e),l+c*(1+s-.13*e),(t-.5)*i+.37*e+.25*Math.sin(e*5.6)+.215*t*e*a]},l=a===1?`verso`:`paper`,d=(e,t,n)=>{let r=s(1.045*e,1.032*t,-.54);return r[1]-=.142*(1-n),r};o(19,9,`russet`,2,[.67,.55,.62],(e,t)=>d(e,t,1));for(let e of[0,1])o(19,1,`russet`,2,[.49,.39,.46],(t,n)=>d(t,e,n));o(9,1,`russet`,2,[.53,.43,.48],(e,t)=>d(1,e,t)),o(20,12,l,3,[.891,.86,.733],(e,t)=>s(e,t,.22));for(let e of[0,1])o(20,4,`edges`,1,[.93,.86,.73],(t,n)=>s(t,e,-.54+.76*n));o(14,5,`edges`,1,[.765,.722,.712],(e,t)=>s(1,e,-.54+.76*t));for(let e=0;e<4;e++)o(22,13,e===3?`paper`:l,3,[.982+.031*e,1,1.023],(t,n)=>s(t*(1-e*.023),n*(1-.006*e),.235+.066*e+t*t*(.12+.37*e)),a*(.31+.122*e)*r);yield}}yield*f(.22,1.4,-.096,9.45,21.7),yield*d(-22.45,3.1,.27,13.87,16.73,[`grass`,`lemon`,`mustard`,`paper`,`lemon`]),yield*d(22.84,6.26,-.28,12.87,17.03,[`mustard`,`russet`,`lemon`,`russet`]),yield*d(-43.91,17.6,-.64,14,21,[`grass`,`dull`,`mustard`]),yield*d(45.51,24,.44,15.7,19.7,[`mint`,`lemon`,`dull`,`grass`,`mustard`]),yield*d(-14.26,61,.27,8.5,10.2,[`dull`,`mint`,`grass`]),yield*d(-29.5,161,-.51,12.7,18.2,[`grass`,`dull`]),yield*d(25.77,117,.51,12.16,16.3,[`mint`,`dull`,`mustard`]);let p=C(11);yield*d(p.x-.47,p.d+.482,-.021,4.59,4.37,[`grass`,`lemon`,`mint`,`russet`,`mustard`,`lemon`,`dull`,`grass`,`mint`,`lemon`,`russet`,`grass`],p.y+S);let m=new h;for(let[o,s,c]of[[`position`,e,3],[`paintUV`,t,2],[`color`,a,3],[`uv`,n,2],[`leaf`,r,4],[`hinge`,i,4]])m.setAttribute(o,new y(s,c)),yield;return m.setIndex(o),{books:D(m),contacts:new m.index.array.constructor(l),stacks:s}}async function re(e){e&&await e();let t=ne(),n=D(t),r=z(),i;do e&&await e(),i=r.next();while(!i.done);e&&await e();let a=D(L());return{top:n,flatCount:t.userData.flatCount,...i.value,petals:a}}var ie=P+`
  attribute vec4 leaf, hinge;
  varying vec3 boundPage;
  attribute vec2 paintUV;
  varying vec2 st, scan;
  varying float role;
  void main(){
    // Keep every dab attached to its leaf before the paper flexes.
    boundPage=position;
    vec3 p=position;
    vec3 base=(modelMatrix*vec4(p,1.)).xyz;
    float sheet=leaf.x;
    if(sheet!=0.) {
      // The draught trails the bird. The paper can flex from the sewn
      // edge, but never translates through the bird's flight corridor.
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
  }`,ae=P+A+w+T+`
  varying vec3 boundPage;
  uniform sampler2D pages, plate;
  varying vec2 st, scan;
  varying float role;
  void main(){
    atWindow(point);
    vec3 ground=texture2D(pages,point.xz*.073+.05*point.y).rgb;
    vec3 canvas=texture2D(plate,scan,-.36).rgb;
    vec2 d=min(st,1.-st);
    vec3 col=canvas*paint+vec3(.73,.68,.48)*(ground-vec3(.76,.64,.49));
    if(role>2.5) {
      // Each of the open folds leaves a dark, off-centre spine.
      float spine=smoothstep(.0,.043+.039*ground.g,st.x);
      col*=.7+.3*spine;
      float curl=pow(st.x,4.);
      col+=vec3(.097,.068,.046)*curl+vec3(.062,.049,.034)*sin(6.*st.x+st.y);
      // Scraped, faint lines inside the paper. Let flakes of the warm
      // ground break through both the block of print and the deckle.
      vec3 fleck=texture2D(pages,st*vec2(2.42,5.41)+.1*scan.yx,-.32).rgb;
      float h=st.y+.013*sin(st.x*4.8+st.y*3.)+.005*(ground.g-.4);
      float lint=abs(fract(h*19.+.57+.61*(fleck.g-.5))-.5);
      float type=(1.-smoothstep(.065,.16+min(.3,fwidth(h)*19.),lint))*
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
    col=pileColour(col,rakeLoad(st*vec2(1.724,1.818)),.88);
    if(sprout.x<3.5) col=traceSetColour(col,boundPage,boundPage);
    gl_FragColor=vec4(finish(col),1.);
  }`;function oe(e,t,n,r,i){if(!i){let e=z(),t;do t=e.next();while(!t.done);i=t.value}let{books:o,contacts:s,stacks:c}=i,l=r(O(o)),u=new a(l,r(new d({uniforms:{...e,pages:t,plate:n},vertexColors:!0,toneMapped:!1,side:2,vertexShader:ie,fragmentShader:ae})));u.name=`Paris / Romans français`;let f=r(new h);return f.setAttribute(`position`,l.getAttribute(`position`)),f.setIndex(new v(s,1)),{mesh:u,geometry:f,stacks:c}}var B=`
  const vec2 sizeOfTable=vec2(128.,256.);
  vec2 tablePrintUv(vec2 p){return (p+vec2(64.,232.))/sizeOfTable;}`;function se(e){let t=e?768:1536,n=new s(t,2*t,{format:p,generateMipmaps:!0,minFilter:c,depthBuffer:!1});return n.texture.name=`Atelier / contact and cast`,n}function ce(e,t,n,r){let i=new d({uniforms:{direct:{value:!1}},toneMapped:!1,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendEquation:104,transparent:!0,forceSinglePass:!0,vertexShader:B+`
      uniform bool direct;
      varying float height;
      void main(){
        vec3 p=(modelMatrix*vec4(position,1.)).xyz;
        height=max(0.,p.y);
        // The lit side reverses at the curled claws (the lamp there is
        // on the right). Carry their cool cast back onto the green cloth.
        float crab=smoothstep(90.,104.,-p.z)*(1.-smoothstep(144.,157.,-p.z));
        if(!direct) p.xz+=height*vec2(.48-.94*crab,-.24);
        gl_Position=vec4(2.*tablePrintUv(p.xz)-1.,0.,1.);
      }`,fragmentShader:`
      uniform bool direct;
      varying float height;
      void main(){
        float seat=.72*(1.-smoothstep(.04,1.47,height))+.28*(1.-smoothstep(.12,4.6,height));
        gl_FragColor=direct ? vec4(0.,seat,0.,1.) : vec4(1.,0.,0.,1.);
      }`}),o=i.clone();o.uniforms.direct.value=!0;let s=new b;function c(e,t){for(let n of[i,o]){let r=new a(e,n);r.frustumCulled=!1,r.matrixAutoUpdate=!1,t&&r.matrix.copy(t),s.add(r)}}c(n);for(let e of r)c(e.geometry,e.matrixWorld);try{E(e,t,s)}finally{i.dispose(),o.dispose()}}var le=B+`
  uniform sampler2D tableCast;
  vec3 tableShade(vec3 dye,vec2 p,float depth){
    vec2 st=tablePrintUv(p);
    float scale=float(textureSize(tableCast,0).x)/sizeOfTable.x;
    // The larger impression turns the brush around the toe of a boot.
    float broad=log2(scale*2.65);
    vec2 cloud=textureLod(tableCast,st,broad).rg;
    if(max(cloud.r,cloud.g)<.002) return dye;
    vec2 form=textureLod(tableCast,st,log2(scale*.67)).rg;
    float join=textureLod(tableCast,st,log2(scale*.222)).g;
    float pitch=10.25;
    vec2 axis=vec2(.731,.682);
    // At the foot of the two piles the page changes direction.
    // Vary this shear along the length of the table, never with the lens.
    vec2 turn=p+vec2(.64,.24)*cloud.r+vec2(.38,.116)*cloud.g;
    turn.x+=2.9*sin(.113*p.y)+1.61*cos(.119*p.x);
    vec4 mark=castStroke(turn,pitch,depth/max(1.,resolution.y),axis);
    vec2 reach=vec2(mark.z-.5,mark.w-.5)*pitch/3.;
    vec2 delta=mat2(axis,vec2(-axis.y,axis.x))*reach;
    vec2 root=textureLod(tableCast,st+delta/sizeOfTable,log2(scale*.51)).rg;
    // Pick up a full charge inside the cast. Draw the tip beyond its
    // measured edge instead of clipping a tile to a polygon.
    float ink=smoothstep(.07,.82,.74*root.r+.22*form.r+.21*cloud.r);
    // Broader strokes in periwinkle turn around the object. They are
    // laid down first, then cut into by the sharper, darker dashes.
    vec4 base=castStroke(turn.yx+5.78,14.6,depth/max(1.,resolution.y),vec2(.925,.38));
    float close=smoothstep(.28,.965,form.r);
    float stain=.14*cloud.r+.28*form.r+.23*join;
    ink*=.39+.61*smoothstep(.04,.54,form.r+.27*cloud.r+.12*base.r);
    float reflected=smoothstep(.09,.71,.53*cloud.r+.26*form.r+.34*base.r);
    vec3 grey=mix(vec3(.224,.308,.414),vec3(.425,.507,.633),base.g);
    dye=mix(dye,grey*(.5+.79*dye)+.13*dye,reflected*base.r*(.63+.26*join));
    float rivet=min(1.,join*.67+.26*close+.24*cloud.g);
    ink=max(ink,.53*form.g+.32*join);
    dye=mix(dye,dye*vec3(.55,.57,.625)+vec3(.023,.051,.139),rivet);
    vec3 indigo=mix(vec3(.065,.103,.226),vec3(.073,.064,.125),root.g);
    dye=brokenShade(dye,indigo,mark,stain,ink,1.);
    float seam=smoothstep(.11,.92,join)*(.57+.36*mark.r+.07*base.g);
    return mix(dye,.21*dye+mix(vec3(.045,.043,.098),vec3(.088,.148,.241),mark.g),seam);
  }
`;function V(e,t){let{itemSize:n,normalized:r,array:i,count:a}=e,o=new i.constructor((a+t)*n);if(e.isInterleavedBufferAttribute){let t=e.data.stride;for(let r=0;r<a;r++)for(let a=0;a<n;a++)o[n*r+a]=i[t*r+e.offset+a]}else o.set(i);return new v(o,n,r)}function H(e){let t=e.geometry;if(t.attributes.pollen||!/^(Citron|Bronze)/.test(e.name))return;let n=e.name.startsWith(`Citron`),{position:i,normal:a}=t.attributes,s=M(n?188703:188709),c=(e,t)=>Math.floor(e*50)+128*Math.floor(t*50),l=new Map,u=n?-.011:-.052,d=n?.014:-.068,f=n?.839:.945,p=n?.544:.327,m=n?.314:.303,h=n?.221:.263;for(let e=0;e<i.count;e++){let t=i.getX(e),r=i.getZ(e),o=i.getY(e);if(a.getY(e)<.46||o<(n?-.025:.026)||n&&o>.051)continue;let s=c(t,r);l.has(s)||l.set(s,[]),l.get(s).push(e)}let g=[],_=n?637:374,v=Math.floor((64992-t.index.count/3)/6);for(let e=0;e<_&&g.length<v;e++){let t=Math.sqrt((e+.53)/_),r=e*2.3999632+.049*(s()-.5);if(n&&s()<.084+.43*Math.max(0,Math.sin(4.12*r+2*t)))continue;let a=Math.cos(r)*t*m,o=Math.sin(r)*t*h,v=u+a*f+o*p,y=d-a*p+o*f,b=-1,x=.013**2,S=c(v,y);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=l.get(S+e*128+t);if(n)for(let e of n){let t=v-i.getX(e),n=y-i.getZ(e),r=t*t+n*n;r<x&&(x=r,b=e)}}if(b<0)continue;let C=s(),w=r+(C<(n?.46:.22)?-.92:1.03)-.45+.64*(s()-.5)+.34*t;g.push([b,w,C])}let y=5*g.length,b=V(i,y),x=V(a,y),S=V(t.attributes.uv,y),C=V(t.index,18*g.length),w=new o(new Uint8Array((i.count+y)*3),3,!0),T=new r,E=new r,D=new r,O=new r,k=new r,A=i.count,j=t.index.count;for(let[e,t,r]of g){T.fromBufferAttribute(i,e),E.fromBufferAttribute(a,e).normalize(),D.set(Math.cos(t),0,Math.sin(t)).projectOnPlane(E).normalize(),O.crossVectors(E,D);let o=(n?.0157:.0122)*(.82+.85*s()),c=.0019+.0026*s(),l=.0028+.0023*s(),u=(s()-.5)*.74*o,d=.12+.88*r;function f(t,r,i,a,o,s,c){let l=A+t;k.copy(T).addScaledVector(D,r).addScaledVector(O,i).addScaledVector(E,a),b.setXYZ(l,k.x,k.y,k.z),k.copy(E).addScaledVector(D,o).addScaledVector(O,s).normalize(),x.setXYZ(l,k.x,k.y,k.z),S.setXY(l,S.getX(e),S.getY(e)),w.setXYZ(l,d,c,+!n)}f(0,o,0,-9e-4,.4,0,.35),f(1,u,c,-.0016,0,.73,.14),f(2,-o,-.001,-8e-4,-.51,0,.32),f(3,u*.46,-c,-.0014,0,-.66,.61),f(4,u*.73,0,l,0,-.2,1);for(let e=0;e<4;e++)C.setX(j++,A+e),C.setX(j++,A+(e+1)%4),C.setX(j++,A+4);C.setX(j++,A),C.setX(j++,A+2),C.setX(j++,A+1),C.setX(j++,A),C.setX(j++,A+3),C.setX(j++,A+2),A+=5}t.setIndex(C),t.setAttribute(`position`,b),t.setAttribute(`normal`,x),t.setAttribute(`uv`,S),t.setAttribute(`pollen`,w),t.computeBoundingBox(),t.computeBoundingSphere()}var U=[[.252314,.259598,.07265,.252314,.259598,.07265],[.244343,.233872,.082006,.244343,.233872,.082006],[.249671,.210171,.091853,.246913,.208183,.084977],[.261497,.202218,.092097,.249375,.194023,.086539],[.275809,.192435,.090365,.253886,.177314,.08553],[.298799,.176958,.089139,.259831,.150303,.081281],[.317155,.158753,.081903,.264727,.124078,.075954],[.334809,.132286,.078868,.270328,.093462,.069626],[.349138,.109552,.07645,.274261,.067179,.065487],[.358172,.09565,.078763,.27686,.050791,.063289],[.370291,.094436,.089373,.27938,.032936,.061843],[.381952,.099828,.10245,.285823,.015598,.062466],[.391673,.101309,.110742,.295387,.007324,.065965],[.405507,.09645,.11842,.308821,.00362,.074902],[.424996,.088882,.127395,.324411,.002566,.091223]],W=U.map(e=>new r().fromArray(e)),G=U.map(e=>new r().fromArray(e,3));function K(e,t){return e[Math.min(e.length-1,t+1)].clone().sub(e[Math.max(0,t-1)]).normalize()}var q=W.map((e,t)=>new f().setFromUnitVectors(K(W,t),K(G,t))),J=W.slice(1).map((e,t)=>e.clone().sub(W[t]));function ue(e){let{position:t,normal:n}=e.attributes,i=new r,a=new r,o=new r,s=new r,c=new f;for(let e=0;e<t.count;e++){if(i.fromBufferAttribute(t,e),i.x<W[0].x-.018||i.y>W[0].y+.018)continue;let r=.018**2,l=-1,u;for(let e=0;e<J.length;e++){let t=J[e],n=Math.min(1,Math.max(0,o.subVectors(i,W[e]).dot(t)/t.lengthSq())),a=o.addScaledVector(t,-n).lengthSq();a<r&&(r=a,l=e,u=n)}l<0||(a.lerpVectors(W[l],W[l+1],u),c.slerpQuaternions(q[l],q[l+1],u),s.lerpVectors(G[l],G[l+1],u),i.sub(a).applyQuaternion(c).add(s),t.setXYZ(e,i.x,i.y,i.z),i.fromBufferAttribute(n,e).applyQuaternion(c),n.setXYZ(e,i.x,i.y,i.z))}e.computeBoundingBox(),e.computeBoundingSphere()}var Y=[[`05-brown-boot-left`,-18.5,38,27,31.989,-1.642,.795],[`06-brown-boot-right`,19.7,50,29,-18,0,0],[`03-gray-shoe-rear`,-30.5,79,32,32,0,.83],[`04-gray-shoe-front`,18.72,84,34,-16.003,-.544,.544],[`01-crab`,-21.18,123,39,6.074,-26.716,19.839],[`02-smoking-skeleton`,16.5,169,35.5,-116.5,0,0]],de=[`original-paint-1017-shoes/vg-shoes-tiles`,`original-paint-1017-clogs/vg-leather-clogs-floor`,`original-paint-1016/vg-crab-on-its-back-cloth`,`original-paint-1017-skull/vg-skull-cigarette-ground`,`voyage/studies/pages`,`painting-references/vg-french-novels`],fe=P+j+`
  uniform bool riverAhead;
  void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    if(riverAhead) point.y-=.61*smoothstep(196.,204.,-position.z);
    if(sprout.x<3.5) point=plough(point);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,pe=P+A+w+le+`
  uniform sampler2D tiles,straw,cloth,nightCloth,pages;
  uniform bool riverAhead;
  void main() {
    atWindow(point);
    vec2 xy=vec2(point.x,-point.z-stillStart);
    vec2 loom=xy+vec2(.67*sin(.22*xy.y+.03*xy.x),.53*sin(.26*xy.x-.07*xy.y));
    vec3 fabric=texture2D(cloth,loom/vec2(38.,32.)).rgb;
    float k=sin(.106*xy.x+.073*xy.y)+.48*cos(.27*xy.x);
    float d=xy.y+5.*k+6.2*(fabric.g-.35);
    vec3 ochre=texture2D(tiles,loom*.041+vec2(.36,.21),-.25).rgb;
    vec3 flax=texture2D(straw,loom*.028+vec2(.22,.05),-.23).rgb;
    vec3 brown=texture2D(nightCloth,loom*.028+vec2(.04,.26)).rgb;
    // Pull the deeper diagonal bristles of the straw through the pale
    // tile, still visible at the shallow angle through the shutters.
    vec3 board=ochre*.939+vec3(.71,.78,.72)*(flax.g-.552);
    vec3 dye=mix(board,flax,smoothstep(46.,72.,d));
    dye=mix(dye,fabric,smoothstep(77.,106.,d));
    dye=mix(dye,brown,smoothstep(131.,168.,d));
    // In the Paris cut flowers cobalt lies beside the chrome yellow. Turn
    // the edge of the green crab cloth into blue drapery at the far fold.
    float fold=d+4.38*sin(.13*xy.x-.11*d)+9.5*(flax.g-.61);
    float silk=smoothstep(94.,123.,fold)*(1.-smoothstep(156.,181.,fold));
    vec3 cobalt=vec3(.423,.563,.739)+.637*(flax.g-.527)+.39*(fabric.b-.375)
      +.12*(brown-brown.g)+.14*vec3(.054,.14,.303)*k;
    dye=mix(dye,cobalt,silk*.89);
    // Cool reflected sky on the high fold between crab and flower.
    float turn=xy.x-5.1-6.*sin(.119*xy.y+flax.g*.673);
    float blue=smoothstep(84.,104.,d)*(1.-smoothstep(134.,157.,d));
    float glint=1.-smoothstep(4.,26.,abs(turn+6.*(fabric.g-.37)));
    dye+=blue*glint*(vec3(.087,.13,.125)+.29*(flax.g-.49));
    vec3 rose=texture2D(pages,loom*.034-.12).rgb;
    dye=mix(rose*vec3(1.059,1.04,1.018),dye,smoothstep(10.,32.,d));
    if(riverAhead){
      // Indigo threads spread in the direction of the incoming water.
      // Keep the cloth coherent beneath the dry flower and smoking skull.
      vec2 bias=xy.yx*vec2(.24,.086)+.092*flax.rg;
      vec3 ink=texture2D(wingOil,bias).rgb;
      vec3 water=vec3(.146,.378,.449)+.34*(flax-flax.g)+.63*(fabric.g-.337);
      water+=.56*(ink.g-.67)+vec3(.07,.104,.095)*smoothstep(.37,.72,flax.g);
      dye=mix(dye,water,smoothstep(148.,187.,d));
    }
    dye*=.89+.14*fabric.g+.072*k;

    // No floor adjoins the floating bedroom. Keep the wood all the
    // way to the lip, including the shoes' projected shadows. Other
    // approaches still need the common glaze at their terrain seam.
    vec3 colour=openLip && xy.y<40. ? dye : crossField(dye,point);
    // The sightline through the window exposes the rounded front of the
    // board. Carry the grain around the bevel and tuck an umber shadow
    // under the golden lip, outside the terrain's colour transition.
    if (point.y<-.001 && xy.y<1.) {
      float depth=-point.y;
      vec2 uv=vec2(.031*point.x,.136*depth+.023*sin(.39*point.x));
      vec3 grain=texture2D(straw,uv).rgb;
      // The desk is a roll of paper here. A raised, broken cream edge
      // turns into the same pink ground as the open volume.
      float ridge=depth+.55*rose.r+.11*sin(1.96*point.x+3.*grain.g);
      vec3 wood=.76*rose+vec3(.24,.236,.177)*grain.r;
      wood+=vec3(.216,.176,.098)*(1.-smoothstep(.23,1.75,ridge));
      wood+=.075*sin(ridge*17.+4.*grain.g);
      wood=mix(wood,vec3(.32,.27,.272)+.48*rose,.59*smoothstep(.6,2.49,depth));
      colour=mix(colour,wood,smoothstep(.0,.18,depth));
    }
    if(point.y>=-.001) colour=tableShade(colour,vec2(xy.x,-xy.y),length(point-cameraPosition));
    gl_FragColor=vec4(finish(colour),1.);
  }`,X=`
  varying vec3 stillRest;
  #ifdef COUPE
    varying vec3 calyx, grains;
  #endif
`,me=P+X+`
  #ifdef COUPE
    attribute vec3 pollen;
  #endif
  varying vec2 detailUV;
  varying vec3 shadeNormal;
  void main() {
    point=(modelMatrix*vec4(position,1.)).xyz;
    shadeNormal=(vec4(normalMatrix*normal,0.)*viewMatrix).xyz;
    detailUV=uv;
    // The loose petals use table metres. The imported objects are unit scans.
    #ifdef LITTER
      stillRest=position;
    #else
      stillRest=position*27.;
    #endif
    #ifdef COUPE
      calyx=position;
      grains=pollen;
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,he=P+A+w+X+T+`
  uniform sampler2D study;
  uniform vec3 lamp;
  varying vec2 detailUV;
  varying vec3 shadeNormal;
  void main(){
    atWindow(point);
    vec3 pigment=texture2D(study,detailUV).rgb;
    #ifdef LITTER
      // Seed hulls and tips left on the cloth take the local ochres.
      vec3 wash=texture2D(wingOil,detailUV*1.4).rgb;
      float b=detailUV.y;
      pigment=mix(vec3(.238,.151,.125),vec3(.962,.689,.131),smoothstep(.59,.78,b))
        + .85*(wash-.51) + vec3(.12,.112,.041)*(pigment.g-.52);
    #endif
    vec3 n=normalize(shadeNormal);
    float beam=dot(n,lamp);
    float light=smoothstep(-.42,.86,beam);
    float edge=1.-smoothstep(.02,.32,abs(dot(n,normalize(cameraPosition-point))));
    vec3 c=pigment*(.778+.274*light);
    c+=vec3(.083,.067,.028)*light*light;
    c=mix(c,vec3(.064,.097,.187),.21*edge+.089*(1.-light));
    #ifdef COUPE
      // Strokes curl around the seed head. The grooves run lengthwise
      // on the stalk. Both projections belong to the object in Blender.
      vec2 st=calyx.xz;
      float a=atan(st.y,st.x);
      float r=length(st);
      float belly=smoothstep(.42,.63,r);
      vec2 curl=vec2(2.22817*a+.51*sin(r*8.+a),4.28*r-.22*cos(a*5.));
      vec2 stalk=vec2(st.x*1.68,3.73*calyx.y+1.48*st.y+.16*sin(8.*st.x));
      float h=texture2D(wingOil,curl,-.31).g;
      float fiber=texture2D(wingOil,stalk,-.31).g;
      float oil=mix(h,fiber,belly);
      vec3 lampYellow=vec3(.99,.79,.284);
      float metal=smoothstep(.36,.87,pigment.r);
      vec3 yolk=mix(vec3(.484,.265,.072),lampYellow,metal);
      float rush=smoothstep(.45,.78,oil);
      float gold=metal*(.083+.28*rush+.12*belly);
      c=mix(c,yolk,gold*.81);
      c*=vec3(1.065,1.008,.884);
      c+=vec3(.32,.309,.282)*(oil-.49)*(.46+.64*metal);
      // Touch the pale curls with a broken dark red line, cooling the
      // shadows nearest the board with the blue of the Paris study.
      vec3 lake=mix(vec3(.093,.144,.238),vec3(.427,.135,.082),metal);
      c=mix(c,lake,edge*(.15+.39*(1.-rush)));
      c=mix(c,vec3(.057,.128,.226),.22*(1.-smoothstep(.03,2.48,point.y)));
    #endif
    c*=.65+.35*smoothstep(-.15,.98,point.y);
    #ifdef COUPE
      // Touch the inner disk more coolly than the spent petals. The
      // projected bases of the surviving florets cross in two directions.
      // Their own paint, not a highlight from the camera, breaks up the rows.
      vec3 furrow=rakeLoad(calyx.xz*vec2(1.96,1.89)+calyx.y*1.71);
      vec3 crest=rakeLoad((calyx.xy+calyx.zy*.47)*3.22);
      float seed=smoothstep(.1,.39,.48-r+.057*furrow.r);
      float leafGreen=smoothstep(.52,.72,pigment.g-.46*pigment.r+.33);
      float darkBloom=1.-smoothstep(.19,.54,pigment.g);
      float bistre=min(.946,seed*.88+.134);
      vec3 husk=mix(pigment,vec3(.391,.187,.147)+pigment*.29,
        .073+seed*.173+.333*(1.-leafGreen));
      husk=mix(husk,vec3(.32,.465,.478)+.454*pigment,.48*leafGreen*seed);
      husk*=vec3(1.097,1.052,.95)*(.795+.293*light);
      c=mix(c,husk,bistre);
      c+=vec3(.179,.17,.116)*darkBloom*(.284+.716*light);
      c=pileColour(c,furrow*.74+crest*.641,.82);
      float fold=abs(dot(n,normalize(cameraPosition-point)));
      float drawn=1.-smoothstep(.027,.198,fold+.048*furrow.g);
      c=mix(c,lake,drawn*(.43+edge*.24));
      float barb=dot(furrow+crest,vec3(.63,.48,.72));
      float tips=smoothstep(.21,.43,r)*(1.-smoothstep(.49,.72,r));
      c=mix(c,c*vec3(.747,.446,.396),.74*tips*smoothstep(.12,.49,-barb));
      if(grains.x>.0) {
        float chip=grains.x;
        float top=grains.y;
        vec3 brick=mix(vec3(.276,.111,.102),vec3(.633,.246,.112),chip);
        vec3 worn=mix(vec3(.174,.219,.182),vec3(.577,.674,.629),chip);
        vec3 hull=mix(brick,worn,grains.z);
        float fleck=smoothstep(.782,.92,chip);
        vec3 centre=mix(hull,.19*c+vec3(.787,.653,.284),fleck);
        vec3 daub=mix(c,centre,.583);
        daub*=.646+.521*top+.111*barb;
        daub+=vec3(.423,.421,.364)*smoothstep(.73,.989,top+.139*barb);
        c=mix(c,daub,.84);
      }
    #endif
    if(sprout.x<3.5) c=traceSetColour(c,point-vec3(0.,0.,sprout.y),stillRest);
    gl_FragColor=vec4(finish(c),1.);
  }`;function Z(e,t){let r=M(1886),i=new n(new _(1,1,8,1),new d({uniforms:e,side:2,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:P+`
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
      }`,fragmentShader:P+w+`
      uniform sampler2D brush;
      varying vec2 st;
      varying float alpha;
      void main(){
        atWindow(point);
        vec4 oil=texture2D(brush,st);
        float fade=1.-smoothstep(65.,112.,length(cameraPosition-point));
        // The crow parts the smoke as it skims the tip. Thin the wisps
        // along the line of sight until they pass behind the camera.
        vec3 toBird=bird-cameraPosition;
        float f=clamp(dot(point-cameraPosition,toBird)/max(.1,dot(toBird,toBird)),.0,1.);
        float gap=distance(point,mix(cameraPosition,bird,f));
        fade*=smoothstep(2.57,4.83,gap);
        gl_FragColor=vec4(vec3(.51,.54,.603)+.48*oil.r,oil.a*alpha*fade);
      }`}),84),a=new g;i.name=`Antwerp / smoke`;for(let e=0;e<i.count;e++)i.setMatrixAt(e,a.makeTranslation(e/i.count,r(),r()));return i.position.copy(t),i.frustumCulled=!1,i.userData.still=!0,i}async function ge(e){if(typeof Worker!=`function`||typeof createImageBitmap!=`function`)return null;let t;try{return t=new Worker(new URL(``+new URL(`StillWorker-B9EcmYER.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),await new Promise(n=>{t.onerror=e=>{e.preventDefault(),n(null)},t.onmessageerror=()=>n(null),t.onmessage=e=>n(e.data),t.postMessage(e.map(e=>({...e,file:new URL(e.file,document.baseURI).href})))})}catch{return null}finally{t?.terminate()}}function _e({surfaces:e,tiles:t}){let n=new b,r=t.map(({image:e,...t})=>{let n=new m(e);return Object.assign(n,t),n.flipY=!1,n.needsUpdate=!0,new l({map:n})});for(let t of e){let e=new a(O(t.geometry),r[t.map]);e.name=t.name,e.matrix.fromArray(t.matrix),e.matrixAutoUpdate=!1,n.add(e)}return n}function Q(e,t){if(e.startsWith(`cut-`)||e===`02-smoking-skeleton`){let n=e===`02-smoking-skeleton`,r=`./assets/voyage/studies/`+(n?`anvers`:`tournesols`)+`.glb`,i=N(r,t);return{file:i,mobile:t,width:t&&i===r?n?1280:1536:0}}let n=`./assets/still-life-1016/`+e+`.glb`,r=N(n,t);return{file:r,mobile:t,width:t?r===n?1024:0:2048}}function $(e,t,n,i=!1){let a=new r(n?.68:-.75,.85,.42).normalize();return new d({uniforms:{openLip:{value:!1},...e,study:t,lamp:{value:a}},defines:i?{COUPE:1}:{},vertexShader:me,fragmentShader:he,toneMapped:!1,side:2})}async function ve(n,o,s){let c=new b,l=new b;c.name=`Atelier / Among Still Lifes`,c.add(l);let f={value:!1},p={value:!1},m={...n.s.uniforms,openLip:f},h=new Set,g=new Set;function _(e){return h.add(e),e}function v(e){if(!e)throw Error(`Missing pigment in still life`);return _(e),e.image?.close&&g.add(e.image),e.colorSpace=``,e.anisotropy=o?2:4,{value:e}}c.userData.release=()=>{l.removeFromParent();for(let e of h)e.dispose();for(let e of g)e.close();h.clear(),g.clear()};let y=new t,x=de.map(async e=>{let t=await y.loadAsync(N(`./assets/`+e+`.webp`,o));t.wrapT=t.wrapS=u;let n=v(t);return t.anisotropy=4,n}),S=Y.map(([e])=>Q(e,o));S.push(Q(`cut-citron`,o));let C=ge(S),w=S.map(async({file:e,width:t},n)=>{let r=(await C)?.models,i=r?_e(r[n]):(await k(t).loadAsync(e)).scene;return i.traverse(e=>{e.isMesh&&(!r&&n===Y.length&&H(e),_(e.material),_(e.geometry),v(e.material.map))}),i});try{let t=C.then(e=>e?.forms).then(e=>e??re(s)),n=await Promise.allSettled([t,...x,...w]);for(let e of n)if(e.status===`rejected`)throw e.reason;let[u,h,g,y,S,T,E,...D]=n.map(e=>e.value),k=[],A=_(se(o)),j=_(new d({uniforms:{...m,tiles:h,straw:g,cloth:y,nightCloth:S,pages:T,riverAhead:p,tableCast:{value:A.texture}},toneMapped:!1,side:2,vertexShader:fe,fragmentShader:pe})),M=_(O(u.top));M.userData.flatCount=u.flatCount,c.userData.extent=(e,t)=>{p.value=t===12,f.value=e===10,M.setDrawRange(0,f.value?M.index.count:M.userData.flatCount)};let N=new a(M,j);N.name=`Paris / the cloth`,l.add(N);let P=oe(m,T,E,_,u);l.add(P.mesh),c.userData.solids=P.stacks;for(let[t,[n,a,o,u,d,f,p]]of Y.entries()){await s();let h=D[t],g=new b;g.name=`Atelier / `+n,g.userData.still=!0,h.scale.setScalar(u),h.rotation.set(...[f,d,p].map(i.degToRad),`YXZ`),h.updateMatrixWorld(!0);let y=new e().setFromObject(h,!0).getCenter(new r);h.position.set(-y.x,0,-y.z),n===`05-brown-boot-left`&&h.traverse(e=>{e.isMesh&&ue(e.geometry)}),g.position.set(a,0,-o),g.add(h),F(g,c.userData.solids,t===4?.18:.058),l.add(g);let x=[];h.traverse(e=>{e.isMesh&&x.push(e)});for(let e of x)e.material=_($(m,v(e.material.map),t===4)),k.push(e);if(t===5){g.updateMatrixWorld(!0);let e=Z(m,new r(.283,.451,-.276).applyMatrix4(h.matrixWorld));_(e),_(e.material),_(e.geometry),l.add(e)}}await te(l,D[Y.length],e=>_($(m,v(e),!1,!0)),k,c.userData.solids,s);let I=new a(_(O(u.petals)),_($(m,h,!1)));I.material.defines.LITTER=1,I.name=`Paris / corollas and loose seed`,l.add(I),k.push(I),l.updateMatrixWorld(!0);let L=ee(l,2);return c.userData.warm=async(e,t,n)=>{ce(t,A,P.geometry,k),l.visible=!1,await n(()=>!l.parent||t.getContext().isContextLost()||L(e,t)),l.visible=!0,delete c.userData.warm},c.userData.table=l,c}catch(e){throw c.userData.release(),e}}export{ve as stillLife};