import{An as e,Cn as t,Dn as n,Gt as r,Hn as i,Jn as a,Kn as o,Q as s,Qt as c,St as l,Tt as u,Vn as d,Zn as f,bn as p,en as m,et as h,hn as g,jt as _,nn as v,tn as y,tt as b}from"./WingPigment-BbSavh1c.js";import{T as x,U as S,b as C,l as w}from"./Brushwork-3kEMNqvW.js";import{t as T}from"./RoomWarmup-Dv7drwln.js";import{D as E,P as D,T as O,_ as k,g as A,h as j,m as M,v as N,y as P}from"./flight-Ctg_vEyr.js";function F(e,t,n){e.updateMatrixWorld(!0);let r=2.5,i=[],a=1/0;e.traverse(e=>{if(!e.isMesh)return;let t=e.matrixWorld.elements,n=e.geometry.attributes.position;for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=o*t[0]+s*t[4]+c*t[8]+t[12],u=o*t[1]+s*t[5]+c*t[9]+t[13],d=-o*t[2]-s*t[6]-c*t[10]-t[14],f=Math.floor(d/r),p=i[f];p||(i[f]=p={left:l,right:l,high:u}),p.left=Math.min(p.left,l),p.right=Math.max(p.right,l),p.high=Math.max(p.high,u),a=Math.min(a,u)}});let o=-a-n;e.position.y+=o,e.updateMatrix(),i.forEach(({left:e,right:n,high:i},a)=>{let s=(a+.5)*r,c=C(11,s);e>c+13||n<c-13||t.push([.5*(e+n),s,.5*(n-e)+.1,1.6099999999999999,0,i+o+.25])})}var ee=[[0,-15.8,18.64,13.2,56,21.799,42.851],[1,21.8,27.68,15.84,-61,16.866,28.578],[0,-44.5,43.96,26.13,22,31.459,132.439],[1,-30,60,14,34,172.143,177.11],[0,10,66.96,15.14,-29,31.459,132.439],[1,-13.62,95.45,13.2,78,16.866,28.578],[0,17.4,101.9,18.2,-49,21.799,42.851],[1,47.4,115,23.7,-12,16.866,28.578],[0,28.68,137.02,21.07,-38,29.226,128.525],[0,-17.25,149.14,21.73,18,21.799,42.851],[1,-52,159,17.5,33,172.143,177.11],[1,-25.74,183.9,22.7,96,16.866,28.578]];async function te(e,t,n,r,i,a){let o=[];t.traverse(e=>{e.isMesh&&(o[+!e.name.startsWith(`Citron`)]=e)});let s=o.map(e=>n(e.material.map));for(let[t,n,l,u,...d]of ee){await a();let f=o[t],p=new y(f.geometry,s[t]);p.name=f.name+` / `+l,p.userData.coupe=!0,p.scale.setScalar(u),p.position.set(n,0,-l);let[m,h,g]=d.map(c.degToRad);p.rotation.set(h,m,0,`YXZ`),p.rotateY(g),F(p,i,u*.0048),p.userData.still=!0,p.updateMatrix(),e.add(p),r.push(p)}}function I(){let e=[],t=[],n=[],r=w(188711),i=[];for(let[a,o,s,c,l,u]of[[-7.8,17.8,.38,4.7,4,6],[10.2,22.9,2.9,6.5,5,11],[-9.1,47.4,.75,8.7,3,13],[3.5,66.4,-2.84,8.2,6,9],[-7.4,94.4,.82,8.1,4,17],[10.5,98.3,2.65,7.1,4,12],[14.1,136.2,2.96,8.7,6,15],[-6.4,148.6,.68,8.9,7,9],[-15.8,177.7,.45,9.8,3,11]])for(let d=0;d<l+u;d++){let u=d<l,f=u?.9+r()*2.21:.23+r()*.38,p=f*(u?.09+r()*.114:.19),m=(r()-.5)*.475,h=r(),g=c*h,_=Math.sin(3.17*h)*c*.185+(r()-.5)*4.68,v=a+g*Math.cos(s)-_*Math.sin(s),y=o+g*Math.sin(s)+_*Math.cos(s);if(i.some(([e,t,n])=>Math.hypot(e-v,t-y)<n+.45*f))continue;i.push([v,y,.45*f]);let b=s+(r()-.5)*3.07,x=Math.cos(b),S=Math.sin(b),C=(u?.04+r()*.113:.28)*f,w=e.length/3,T=u?9:5,E=r(),D=r()-.5;for(let r=0;r<=T;r++){let i=r/T,a=Math.sin(i*Math.PI),o=f*(i-.5),s=p*(.006+a)**.74;for(let c=0;c<5;c++){let l=c*.5-1,d=s*l+m*a*f,p=.009+C*((u?i*i*.74:0)+a*(1-l*l)*.82+Math.abs(D+l)*.17*a);e.push(v+x*o-S*d,p,-y-S*o-x*d);let h=.157+i*.22+.094*E,g=.38-.21*i+.014*l;if(u?c===0?(h=.49+.17*i,g=.29-.044*i):E>.5&&(h=.63+.18*i+.022*l,g=.81-.14*i+.021*l):(h=.27+.132*i+.023*E,g=1.37+.117*i+.099*l),t.push(h,1-.35*g),c&&r){let e=w+r*5+c;n.push(e-6,e-1,e,e-6,e,e-5)}}}}let a=new b;return a.setAttribute(`position`,new l(e,3)),a.setAttribute(`uv`,new l(t,2)),a.setIndex(n),a.computeVertexNormals(),a}var L={lemon:[[175,151],[306,166],[332,190],[189,184]],mustard:[[81,189],[178,219],[130,248],[36,213]],grass:[[263,34],[383,35],[384,65],[266,68]],russet:[[371,185],[430,165],[444,207],[366,225]],dull:[[328,109],[387,105],[373,146],[281,147]],mint:[[268,132],[280,131],[265,148],[253,145]],paper:[[270,304],[318,319],[330,389],[276,367]],verso:[[348,332],[392,322],[424,399],[345,402]],edges:[[46,95],[132,92],[136,110],[52,108]],brown:[[136,237],[166,232],[146,252],[102,258]]},R=M+`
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
  }`,z=M+j+A+P+`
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
  }`;function B(t,n,r,i){let a=[],o=[],s=[],c=[],u=[],d=[],f=[],p=[],m=w(1887),h=[];function g(e,t,n,r){let i=Math.cos(n),l=Math.sin(n),p=(n,r,a)=>[e+i*n-l*a,r,-t+i*a+l*n];return function(e,t,n,m,g,_,v=0){let y=L[n],b=a.length/3;for(let n=0;n<=t;n++)for(let x=0;x<=e;x++){let S=x/e,C=n/t,w=_(S,C);a.push(...p(...w));for(let e=0;e<2;e++){let t=y[0][e]+(y[1][e]-y[0][e])*S,n=(t+(y[3][e]+(y[2][e]-y[3][e])*S-t)*C)/(e?435:594);o.push(e?1-n:n)}if(s.push(S,C),c.push(v?Math.sign(v)*S:0,r,Math.abs(v),m),u.push(i,l,0,0),d.push(...g),x&&n){let t=b+n*(e+1)+x;f.push(t-e-2,t-e-1,t,t-e-2,t,t-1),(m===0||m===3&&!v)&&h.push(t-e-2,t-e-1,t,t-e-2,t,t-1)}}}}function _(e,t,n,r,i,a,o=0){let s=(e,t,n)=>e===0?-.012:o&&e===a.length?0:.094*Math.cos(n*.27+.54*e)+.048*Math.sin(t*.41+n*.24)+.014*t,c=0,l=.6+m()*.4,u=o?a.map(()=>.72+m()*.53):[],d=o?o/u.reduce((e,t)=>e+t,0):0;for(let[f,h]of a.entries()){let _=o?.291:1,v=n+(o&&[1,3,4,7,9].includes(f)?Math.PI*.5:0)+(o?.36:.45)*(m()-.5),y=e+_*1.72*(m()-.5),b=t+_*(m()-.5)*1.51,x=o?1-.121*f/a.length:1,S=r*(.965+.084*m())*x,C=i*(.88+.168*m())*x,w=o?d*u[f]+(f+1<a.length?.012:0):(1.01+.92*m())*l,T=g(y,b,v,f),E=Math.cos(v),D=Math.sin(v),O=(n,r,i)=>{let a=(n-.5)*S+.32*r+.153*i+.19*Math.sin(r*5-.3*f),o=(r-.5)*C-.219*n+.132*Math.cos(n*6.17+1.7*f),l=y-e+E*a-D*o,u=t-b+D*a+E*o,d=(1-i)*s(f,l,u)+i*s(f+1,l,u);return[a,c+w*i+d,o]};for(let e of[0,1]){T(11,7,h,0,e?[1.05,1.03,.955]:[.67,.64,.61],(t,n)=>O(t,n,e));for(let t of[0,1]){let n=e?1:.11;T(10,2,h,2,[.831,.792,.714],(e,r)=>O(e,t,n-.11*r)),T(10,2,h,2,[.91,.843,.779],(e,r)=>O(t,e,n-.11*r))}}for(let t of[0,1]){T(10,5,`edges`,1,[.979,.937,.886],(e,n)=>O(e,.021+t*.958,n));let n=t===Number(e>0);T(11,6,n?h:`paper`,n?2:1,n?[.802,.764,.736]:[.913,.935,.95],(r,i)=>{let a=t*.96+.02+(n?.033*Math.sin(i*Math.PI)*Math.sign(e):0);return O(a,r,i)})}p.push([y,b,S*.65,C*.65,0,c+w+.26]),c+=w-.012}}function v(e,t,n,r,i){for(let a of[-1,1]){let o=g(e,t,n,a*1.21+3*m()),s=(e,t,n)=>{let o=1-Math.exp(-e*13),s=.063*Math.sin(6.61*e+t*1.2)+.089*Math.sin(4.27*t+a*e),c=(n+.54)*o,l=.29*(1-o)+.053*Math.min(1,e)**5+.045;return[a*(e*r+.208*o+t*.43*e),l+c*(1+s-.13*e),(t-.5)*i+.37*e+.25*Math.sin(e*5.6)+.215*t*e*a]},c=a===1?`verso`:`paper`,l=(e,t,n)=>{let r=s(1.045*e,1.032*t,-.54);return r[1]-=.142*(1-n),r};o(19,9,`russet`,2,[.67,.55,.62],(e,t)=>l(e,t,1));for(let e of[0,1])o(19,1,`russet`,2,[.49,.39,.46],(t,n)=>l(t,e,n));o(9,1,`russet`,2,[.53,.43,.48],(e,t)=>l(1,e,t)),o(20,12,c,3,[.891,.86,.733],(e,t)=>s(e,t,.22));for(let e of[0,1])o(20,4,`edges`,1,[.93,.86,.73],(t,n)=>s(t,e,-.54+.76*n));o(14,5,`edges`,1,[.765,.722,.712],(e,t)=>s(1,e,-.54+.76*t));for(let e=0;e<4;e++)o(22,13,e===3?`paper`:c,3,[.982+.031*e,1,1.023],(t,n)=>s(t*(1-e*.023),n*(1-.006*e),.235+.066*e+t*t*(.12+.37*e)),a*(.31+.122*e)*r)}}v(.22,1.4,-.096,9.45,21.7),_(-22.45,3.1,.27,13.87,16.73,[`grass`,`lemon`,`mustard`,`paper`,`lemon`]),_(22.84,6.26,-.28,12.87,17.03,[`mustard`,`russet`,`lemon`,`russet`]),_(-43.91,17.6,-.64,14,21,[`grass`,`dull`,`mustard`]),_(45.51,24,.44,15.7,19.7,[`mint`,`lemon`,`dull`,`grass`,`mustard`]),_(-14.26,61,.27,8.5,10.2,[`dull`,`mint`,`grass`]),_(-29.5,161,-.51,12.7,18.2,[`grass`,`dull`]),_(25.77,117,.51,12.16,16.3,[`mint`,`dull`,`mustard`]);let C=x(11);_(C.x-.47,C.d+.482,-.021,4.59,4.37,[`grass`,`lemon`,`mint`,`russet`,`mustard`,`lemon`,`dull`,`grass`,`mint`,`lemon`,`russet`,`grass`],C.y+S);let T=i(new b);for(let[e,t,n]of[[`position`,a,3],[`paintUV`,o,2],[`color`,d,3],[`uv`,s,2],[`leaf`,c,4],[`hinge`,u,4]])T.setAttribute(e,new l(t,n));T.setIndex(f);let E=new y(T,i(new e({uniforms:{...t,pages:n,plate:r},vertexColors:!0,toneMapped:!1,side:2,vertexShader:R,fragmentShader:z})));E.name=`Paris / Romans français`;let D=i(new b);return D.setAttribute(`position`,T.getAttribute(`position`)),D.setIndex(h),{mesh:E,geometry:D,stacks:p}}var V=`
  const vec2 sizeOfTable=vec2(128.,256.);
  vec2 tablePrintUv(vec2 p){return (p+vec2(64.,232.))/sizeOfTable;}`;function ne(e){let n=e?768:1536,i=new f(n,2*n,{format:t,generateMipmaps:!0,minFilter:r,depthBuffer:!1});return i.texture.name=`Atelier / contact and cast`,i}function re(t,n,r,i){let a=new e({uniforms:{direct:{value:!1}},toneMapped:!1,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:201,blendEquation:104,transparent:!0,forceSinglePass:!0,vertexShader:V+`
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
      }`}),o=a.clone();o.uniforms.direct.value=!0;let s=new u;function c(e,t){for(let n of[a,o]){let r=new y(e,n);r.frustumCulled=!1,r.matrixAutoUpdate=!1,t&&r.matrix.copy(t),s.add(r)}}c(r);for(let e of i)c(e.geometry,e.matrixWorld);try{O(t,n,s)}finally{a.dispose(),o.dispose()}}var ie=V+`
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
`;function H(e,t){let{itemSize:n,normalized:r,array:i,count:a}=e,o=new i.constructor((a+t)*n);if(e.isInterleavedBufferAttribute){let t=e.data.stride;for(let r=0;r<a;r++)for(let a=0;a<n;a++)o[n*r+a]=i[t*r+e.offset+a]}else o.set(i);return new h(o,n,r)}function ae(e){let t=e.geometry;if(t.attributes.pollen||!/^(Citron|Bronze)/.test(e.name))return;let n=e.name.startsWith(`Citron`),{position:r,normal:i}=t.attributes,s=w(n?188703:188709),c=(e,t)=>Math.floor(e*50)+128*Math.floor(t*50),l=new Map,u=n?-.011:-.052,d=n?.014:-.068,f=n?.839:.945,p=n?.544:.327,m=n?.314:.303,h=n?.221:.263;for(let e=0;e<r.count;e++){let t=r.getX(e),a=r.getZ(e),o=r.getY(e);if(i.getY(e)<.46||o<(n?-.025:.026)||n&&o>.051)continue;let s=c(t,a);l.has(s)||l.set(s,[]),l.get(s).push(e)}let g=[],_=n?637:374,v=Math.floor((64992-t.index.count/3)/6);for(let e=0;e<_&&g.length<v;e++){let t=Math.sqrt((e+.53)/_),i=e*2.3999632+.049*(s()-.5);if(n&&s()<.084+.43*Math.max(0,Math.sin(4.12*i+2*t)))continue;let a=Math.cos(i)*t*m,o=Math.sin(i)*t*h,v=u+a*f+o*p,y=d-a*p+o*f,b=-1,x=.013**2,S=c(v,y);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=l.get(S+e*128+t);if(n)for(let e of n){let t=v-r.getX(e),n=y-r.getZ(e),i=t*t+n*n;i<x&&(x=i,b=e)}}if(b<0)continue;let C=s(),w=i+(C<(n?.46:.22)?-.92:1.03)-.45+.64*(s()-.5)+.34*t;g.push([b,w,C])}let y=5*g.length,b=H(r,y),x=H(i,y),S=H(t.attributes.uv,y),C=H(t.index,18*g.length),T=new o(new Uint8Array((r.count+y)*3),3,!0),E=new a,D=new a,O=new a,k=new a,A=new a,j=r.count,M=t.index.count;for(let[e,t,a]of g){E.fromBufferAttribute(r,e),D.fromBufferAttribute(i,e).normalize(),O.set(Math.cos(t),0,Math.sin(t)).projectOnPlane(D).normalize(),k.crossVectors(D,O);let o=(n?.0157:.0122)*(.82+.85*s()),c=.0019+.0026*s(),l=.0028+.0023*s(),u=(s()-.5)*.74*o,d=.12+.88*a;function f(t,r,i,a,o,s,c){let l=j+t;A.copy(E).addScaledVector(O,r).addScaledVector(k,i).addScaledVector(D,a),b.setXYZ(l,A.x,A.y,A.z),A.copy(D).addScaledVector(O,o).addScaledVector(k,s).normalize(),x.setXYZ(l,A.x,A.y,A.z),S.setXY(l,S.getX(e),S.getY(e)),T.setXYZ(l,d,c,+!n)}f(0,o,0,-9e-4,.4,0,.35),f(1,u,c,-.0016,0,.73,.14),f(2,-o,-.001,-8e-4,-.51,0,.32),f(3,u*.46,-c,-.0014,0,-.66,.61),f(4,u*.73,0,l,0,-.2,1);for(let e=0;e<4;e++)C.setX(M++,j+e),C.setX(M++,j+(e+1)%4),C.setX(M++,j+4);C.setX(M++,j),C.setX(M++,j+2),C.setX(M++,j+1),C.setX(M++,j),C.setX(M++,j+3),C.setX(M++,j+2),j+=5}t.setIndex(C),t.setAttribute(`position`,b),t.setAttribute(`normal`,x),t.setAttribute(`uv`,S),t.setAttribute(`pollen`,T),t.computeBoundingBox(),t.computeBoundingSphere()}var U=[[.252314,.259598,.07265,.252314,.259598,.07265],[.244343,.233872,.082006,.244343,.233872,.082006],[.249671,.210171,.091853,.246913,.208183,.084977],[.261497,.202218,.092097,.249375,.194023,.086539],[.275809,.192435,.090365,.253886,.177314,.08553],[.298799,.176958,.089139,.259831,.150303,.081281],[.317155,.158753,.081903,.264727,.124078,.075954],[.334809,.132286,.078868,.270328,.093462,.069626],[.349138,.109552,.07645,.274261,.067179,.065487],[.358172,.09565,.078763,.27686,.050791,.063289],[.370291,.094436,.089373,.27938,.032936,.061843],[.381952,.099828,.10245,.285823,.015598,.062466],[.391673,.101309,.110742,.295387,.007324,.065965],[.405507,.09645,.11842,.308821,.00362,.074902],[.424996,.088882,.127395,.324411,.002566,.091223]],W=U.map(e=>new a().fromArray(e)),G=U.map(e=>new a().fromArray(e,3));function K(e,t){return e[Math.min(e.length-1,t+1)].clone().sub(e[Math.max(0,t-1)]).normalize()}var q=W.map((e,t)=>new p().setFromUnitVectors(K(W,t),K(G,t))),J=W.slice(1).map((e,t)=>e.clone().sub(W[t]));function oe(e){let{position:t,normal:n}=e.attributes,r=new a,i=new a,o=new a,s=new a,c=new p;for(let e=0;e<t.count;e++){if(r.fromBufferAttribute(t,e),r.x<W[0].x-.018||r.y>W[0].y+.018)continue;let a=.018**2,l=-1,u;for(let e=0;e<J.length;e++){let t=J[e],n=Math.min(1,Math.max(0,o.subVectors(r,W[e]).dot(t)/t.lengthSq())),i=o.addScaledVector(t,-n).lengthSq();i<a&&(a=i,l=e,u=n)}l<0||(i.lerpVectors(W[l],W[l+1],u),c.slerpQuaternions(q[l],q[l+1],u),s.lerpVectors(G[l],G[l+1],u),r.sub(i).applyQuaternion(c).add(s),t.setXYZ(e,r.x,r.y,r.z),r.fromBufferAttribute(n,e).applyQuaternion(c),n.setXYZ(e,r.x,r.y,r.z))}e.computeBoundingBox(),e.computeBoundingSphere()}function se(){let e=[[0,0],[.24,-.065],[.43,-.21],[.53,-.4],[.53,-.54],[.45,-.643],[.36,-.749],[.37,-.94],[.31,-2.77],[.29,-3.12],[.15,-3.36],[-.16,-3.56],[-1.61,-3.56]],t=new g(408,208,132,180+e.length),n=t.getAttribute(`position`);for(let t=0;t<=132;t++){let r=n.getX(t),i=14.4+6.2*Math.tanh(.031*r)+2.62*Math.sin(.074*r+.39)+.85*Math.cos(.32*r);for(let e=0;e<=180;e++)n.setXYZ(e*133+t,r,0,208*(e/180-1));for(let a=0;a<e.length;a++){let[o,s]=e[a];n.setXYZ((181+a)*133+t,r,s*(.65+.185*Math.sin(.241*r)+.14*Math.cos(.083*r)),i+o+.43*Math.cos(.42*r+s*.3))}}return t.userData.flatCount=23760*6,t.computeVertexNormals(),t}var Y=[[`05-brown-boot-left`,-18.5,38,27,31.989,-1.642,.795],[`06-brown-boot-right`,19.7,50,29,-18,0,0],[`03-gray-shoe-rear`,-30.5,79,32,32,0,.83],[`04-gray-shoe-front`,18.72,84,34,-16.003,-.544,.544],[`01-crab`,-21.18,123,39,6.074,-26.716,19.839],[`02-smoking-skeleton`,16.5,169,35.5,-116.5,0,0]],ce=[`original-paint-1017-shoes/vg-shoes-tiles`,`original-paint-1017-clogs/vg-leather-clogs-floor`,`original-paint-1016/vg-crab-on-its-back-cloth`,`original-paint-1017-skull/vg-skull-cigarette-ground`,`voyage/studies/pages`,`painting-references/vg-french-novels`],le=M+N+`
  uniform bool riverAhead;
  void main(){
    point=(modelMatrix*vec4(position,1.)).xyz;
    if(riverAhead) point.y-=.61*smoothstep(196.,204.,-position.z);
    if(sprout.x<3.5) point=plough(point);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,X=M+j+A+ie+`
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
  }`,Z=`
  varying vec3 stillRest;
  #ifdef COUPE
    varying vec3 calyx, grains;
  #endif
`,ue=M+Z+`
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
  }`,de=M+j+A+Z+P+`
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
  }`;function fe(t,n){let r=w(1886),i=new _(new g(1,1,8,1),new e({uniforms:t,side:2,transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:M+`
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
      }`,fragmentShader:M+A+`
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
      }`}),84),a=new m;i.name=`Antwerp / smoke`;for(let e=0;e<i.count;e++)i.setMatrixAt(e,a.makeTranslation(e/i.count,r(),r()));return i.position.copy(n),i.frustumCulled=!1,i.userData.still=!0,i}async function pe(e){if(typeof Worker!=`function`||typeof createImageBitmap!=`function`)return null;let t;try{return t=new Worker(new URL(``+new URL(`StillWorker-DTlWuzWL.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),await new Promise(n=>{t.onerror=e=>{e.preventDefault(),n(null)},t.onmessageerror=()=>n(null),t.onmessage=e=>n(e.data),t.postMessage(e.map(e=>({...e,file:new URL(e.file,document.baseURI).href})))})}catch{return null}finally{t?.terminate()}}function me({surfaces:e,tiles:t}){let n=new u,r=t.map(({image:e,...t})=>{let n=new d(e);return Object.assign(n,t),n.flipY=!1,n.needsUpdate=!0,new v({map:n})});for(let t of e){let e=new y(E(t.geometry),r[t.map]);e.name=t.name,e.matrix.fromArray(t.matrix),e.matrixAutoUpdate=!1,n.add(e)}return n}function Q(e,t){if(e.startsWith(`cut-`)||e===`02-smoking-skeleton`){let n=e===`02-smoking-skeleton`,r=`./assets/voyage/studies/`+(n?`anvers`:`tournesols`)+`.glb`,i=k(r,t);return{file:i,mobile:t,width:t&&i===r?n?1280:1536:0}}let n=`./assets/still-life-1016/`+e+`.glb`,r=k(n,t);return{file:r,mobile:t,width:t?r===n?1024:0:2048}}function $(t,n,r,i=!1){let o=new a(r?.68:-.75,.85,.42).normalize();return new e({uniforms:{openLip:{value:!1},...t,study:n,lamp:{value:o}},defines:i?{COUPE:1}:{},vertexShader:ue,fragmentShader:de,toneMapped:!1,side:2})}async function he(t,r,o){let l=new u,d=new u;l.name=`Atelier / Among Still Lifes`,l.add(d);let f={value:!1},p={value:!1},m={...t.s.uniforms,openLip:f},h=new Set,g=new Set;function _(e){return h.add(e),e}function v(e){if(!e)throw Error(`Missing pigment in still life`);return _(e),e.image?.close&&g.add(e.image),e.colorSpace=``,e.anisotropy=r?2:4,{value:e}}l.userData.release=()=>{d.removeFromParent();for(let e of h)e.dispose();for(let e of g)e.close();h.clear(),g.clear()};let b=new i,x=ce.map(async e=>{let t=await b.loadAsync(k(`./assets/`+e+`.webp`,r));t.wrapT=t.wrapS=n;let i=v(t);return t.anisotropy=4,i}),S=Y.map(([e])=>Q(e,r));S.push(Q(`cut-citron`,r));let C=pe(S),w=S.map(async({file:e,width:t},n)=>{let r=await C,i=r?me(r[n]):(await D(t).loadAsync(e)).scene;return i.traverse(e=>{e.isMesh&&(!r&&n===Y.length&&ae(e),_(e.material),_(e.geometry),v(e.material.map))}),i});try{let t=await Promise.allSettled([...x,...w]);for(let e of t)if(e.status===`rejected`)throw e.reason;let[n,i,h,g,b,S,...C]=t.map(e=>e.value),E=[],D=_(ne(r)),O=_(new e({uniforms:{...m,tiles:n,straw:i,cloth:h,nightCloth:g,pages:b,riverAhead:p,tableCast:{value:D.texture}},toneMapped:!1,side:2,vertexShader:le,fragmentShader:X})),k=_(se());l.userData.extent=(e,t)=>{p.value=t===12,f.value=e===10,k.setDrawRange(0,f.value?k.index.count:k.userData.flatCount)};let A=new y(k,O);A.name=`Paris / the cloth`,d.add(A);let j=B(m,b,S,_);d.add(j.mesh),l.userData.solids=j.stacks;for(let[e,[t,n,r,i,f,p,h]]of Y.entries()){await o();let g=C[e],y=new u;y.name=`Atelier / `+t,y.userData.still=!0,g.scale.setScalar(i),g.rotation.set(...[p,f,h].map(c.degToRad),`YXZ`),g.updateMatrixWorld(!0);let b=new s().setFromObject(g,!0).getCenter(new a);g.position.set(-b.x,0,-b.z),t===`05-brown-boot-left`&&g.traverse(e=>{e.isMesh&&oe(e.geometry)}),y.position.set(n,0,-r),y.add(g),F(y,l.userData.solids,e===4?.18:.058),d.add(y);let x=[];g.traverse(e=>{e.isMesh&&x.push(e)});for(let t of x)t.material=_($(m,v(t.material.map),e===4)),E.push(t);if(e===5){y.updateMatrixWorld(!0);let e=fe(m,new a(.283,.451,-.276).applyMatrix4(g.matrixWorld));_(e),_(e.material),_(e.geometry),d.add(e)}}await te(d,C[Y.length],e=>_($(m,v(e),!1,!0)),E,l.userData.solids,o);let M=new y(_(I()),_($(m,n,!1)));M.material.defines.LITTER=1,M.name=`Paris / corollas and loose seed`,d.add(M),E.push(M),d.updateMatrixWorld(!0);let N=T(d,2);return l.userData.warm=async(e,t,n)=>{re(t,D,j.geometry,E),d.visible=!1,await n(()=>!d.parent||t.getContext().isContextLost()||N(e,t)),d.visible=!0,delete l.userData.warm},l.userData.table=d,l}catch(e){throw l.userData.release(),e}}export{he as stillLife};