const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Prints-wv_jb9fY.js","./Itinerary-CamYQF8z.js","./Waterline-BWUix0OP.js","./flight-BCLXe19K.js","./WingPigment-zA3wo2bp.js","./Grains--aoLLEsj.js"])))=>i.map(i=>d[i]);
import{$ as e,An as t,Ct as n,Fn as r,Gt as i,In as a,Jt as o,_n as s,bn as c,bt as l,qt as u,sn as d,tt as f,xt as p}from"./WingPigment-zA3wo2bp.js";import{k as m,x as h}from"./Itinerary-CamYQF8z.js";import{i as g,r as _,t as v}from"./Waterline-BWUix0OP.js";import{R as y,S as b,b as x,c as S,d as C,l as w,p as T,t as E,u as D,w as O,x as k}from"./flight-BCLXe19K.js";import{o as A,s as j}from"./Grains--aoLLEsj.js";import{t as M}from"./Ripples-BJ85E6LF.js";function N(e,t,n,r,i=e.userData.paintings){let a=new p;a.name=n;let{parts:o,solids:s}=t;e.userData.solids.push(...s);for(let e of o){let t=x(e,r);t.name=n+(e[0]===`s`?` / HD strokes`:` / ground colour`),a.add(t)}return i.add(a),a}var P=`
uniform sampler2D brush, relief;
varying vec3 surfaceUV;
vec3 dragged(vec2 st) {
  // Take gradients before folding a stroke into its atlas cell.
  vec2 x=dFdx(st)*vec2(.5,.125), y=dFdy(st)*vec2(.5,.125);
  st.x+=fract(floor(st.y)*.618+.19);
  vec2 cell=floor(st);
  vec3 w=fract(cell.xyx*vec3(.089,.169,.137));
  w+=dot(w,w.yzx+32.1);
  vec3 q=fract((w.xxy+w.yzz)*w.zyx);
  vec2 t=fract(st);
  t.y+=(q.y-.5)*t.x*(1.-t.x)*.92;
  vec2 edge=min(t,1.-t);
  vec2 dims=vec2(2.,8.);
  vec2 uv=(floor(q.xz*dims)+mix(vec2(.019,.04),vec2(.981,.96),clamp(t,0.,1.)))/dims;
  vec4 stroke=textureGrad(brush,uv,x,y);
  vec2 drag=textureGrad(relief,uv,x,y).xy*2.-1.;
  float pressure=smoothstep(.08,.74,stroke.a)*smoothstep(0.,.084,min(edge.x,edge.y));
  float load=.84*(stroke.r-.49)+dot(drag,vec2(-.37,.54));
  return pressure*vec3(load,q.y-.5,q.z-.5);
}
vec3 loadPaint(vec3 c,vec2 st,float mass) {
  vec2 t=st+vec2(.084*sin(st.y+st.x*.22),.092*sin(st.x*.813+st.y*.47));
  vec3 m=dragged(t*vec2(.48,2.82))+.62*dragged(t*vec2(.82,4.13)+vec2(.43,t.x*.33));
  vec3 l=c*(.81*m.x+.194*m.y)+vec3(.18,.161,.117)*max(0.,m.x);
  l+=vec3(.067,.028,-.061)*m.z;
  return c+mass*l;
}
`;async function F(n,r,i,a,o,d={}){let f=new Set,m=new p;n.add(m),n.userData.paintings=m;let h=!1;n.userData.solids=[];let g=new l,_=new u,v=new e;n.userData.reveal=e=>{g.setFromProjectionMatrix(_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let t of m.children)for(let r of t.children){let t=r.geometry?.boundingBox;!r.frustumCulled||!t||(v.copy(t).translate(n.position),r.visible=g.intersectsBox(v)&&v.distanceToPoint(e.position)<154)}},n.userData.release=()=>{if(!h){h=!0,m.traverse(e=>{e.geometry&&f.add(e.geometry)});for(let e of f)e.dispose();f.clear(),m.removeFromParent(),m.clear(),delete n.userData.paintings,delete n.userData.animate,delete n.userData.reveal}};let y=r.s.uniforms,x={value:0},S=()=>n.position.z-y.bird.value.z,C={...y,...d,here:x};n.userData.animate=()=>{x.value=S()};let w=new t,T=(await Promise.allSettled(a.map(async e=>{let t=await w.loadAsync(`./assets/voyage/arles/`+e+`.webp`);e!==`disk`&&e!==`jacket`&&(t.wrapS=t.wrapT=s),t.anisotropy=4,f.add(t),C[e]={value:t}}))).find(e=>e.status===`rejected`);if(T)throw n.userData.release(),T.reason;let E=(e,t,n,i=r.m)=>{let a=new c({name:e,uniforms:C,side:2,toneMapped:!1,vertexShader:t,fragmentShader:n,defines:{...i.defines},alphaToCoverage:i.alphaToCoverage});return f.add(a),a},D=(e,t,n,i=``)=>{let a=r.s,o=`gl_FragColor=vec4(finish(c),coverage);`;if(!a.fragmentShader.includes(o))return a;let s=`uniform sampler2D `+t+`;
uniform float here;
`+a.fragmentShader.replace(`void main() {`,i+`
void main() {`).replace(o,n+`
gl_FragColor=vec4(finish(c),coverage);`),c=a.vertexShader.replace(`mix(.58,1.,smoothstep(0.,.41,h))`,`mix(.15,1.,smoothstep(0.,.78,h))`);return E(e,c,s,a)},O=k+b+P+o;return{m:E(n.name+` / impasto`,r.m.vertexShader,O),s:r.s,shader:E,reloadBrush:D,uniforms:C,here:S,own:e=>f.add(e)}}var I=g(_),L=`
${I}
uniform sampler2D canal, ripples, limestone, rushes;
uniform float extended;
varying vec2 foldLight;
void main() {
  vec2 uv=surfaceUV.xy;
  float role=floor(surfaceUV.z+.5);
  vec3 c=paint;
  if(role==4.) {
    vec2 v=uv+vec2(.083*foldLight.y,.129*foldLight.x);
    float pace=clock*.52;
    float drift=sin(v.x*.94+v.y*.76+pace)+.48*sin(v.y*3.26-pace*.83);
    float light=sin(.34*v.y-.3*v.x+sin(.55*v.x+.27*v.y)*.74);
    float shade=smoothstep(78.,87.,v.y)*(1.-smoothstep(98.,108.,v.y));
    vec2 t=v+vec2(drift*.143,.185*light+.063*sin(v.x*1.89-pace));
    vec3 a=texture2D(canal,t*vec2(.061,.076)+vec2(.037*light,.002*clock)).rgb;
    vec3 b=texture2D(ripples,t*vec2(.037,.093)-vec2(.007*clock,.028*light)).rgb;
    float streak=smoothstep(.31,.77,a.r)*.41;
    float cool=smoothstep(-1.,1.,light+.48*drift)*.47;
    vec3 bed=mix(a,b,.24+cool*.72);
    c=mix(c,bed,.55-.21*shade)+vec3(.044,.056,.043)*light;
    float lip=smoothstep(.21,.87,foldLight.x+.28*foldLight.y);
    c*=1.+.145*foldLight.x;
    c+=vec3(.077,.112,.093)*lip*(.35+1.23*streak);
    c+=vec3(.28,.151,.02)*streak;
    float reach=smoothstep(.8,18.,min(v.y+37.*extended,208.-v.y));
    c=loadPaint(mix(paint,c,reach),vec2(t.x*.61,t.y*1.36),.87);
    c=receiveShade(c,vec3(.038,.151,.252),t.yx,14.,length(point-cameraPosition)/resolution.y,shade,.74);
    c=reflectedKeel(c,v);
  } else if (role==1.||role==2.) {
    vec2 t=uv+vec2(.138*sin(.84*uv.y),.042*sin(uv.x*.79));
    vec3 stone=texture2D(limestone,t*vec2(.073,.134)).rgb;
    if(role==1.) c=mix(c,stone*vec3(1.092,1.02,.856),.703);
    else c+=vec3(.79,.79,.63)*(stone.g-.671)*.73;
    c=loadPaint(c,t*.79,.74);
  } else if(role==8.||role==0.) {
    vec2 t=uv+.24*sin(uv.yx*vec2(.53,1.3)+uv*.59);
    vec3 dab=texture2D(rushes,t.yx*.113).rgb;
    float green=smoothstep(-.19,.069,c.g-c.r+.096*(dab.r-.53));
    float clay=smoothstep(.094,.41,c.r-c.g+.18*(dab.g-.414));
    vec3 earth=mix(c,dab,.31*clay);
    vec3 turf=c*(.702+.47*dab.r)+vec3(.027,.052,.031);
    c=mix(earth,turf,green);
    c=loadPaint(c,t.yx*.62,.92);
  } else {
    c=loadPaint(c,uv*(role==7.?1.964:1.26),1.24);
  }
  c=draggedOil(c,uv,role==4.?.822:1.);
  gl_FragColor=vec4(finish(c),1.);
}`,R=`
uniform float here;
varying vec3 wetLocal;
vec3 lifted(vec3 p) {
  // Undo the first bridge's yaw to find the local hinge and its depth.
  float dx=p.x-2.5, dz=p.z+92.;
  float x=dx*.895606+dz*.444844, z=dz*.895606-dx*.444844;
  float tide=.27*sin(.142*x)+.17*cos(.163*x);
  float arrival=smoothstep(23.+5.*tide,71.,here);
  float roll=mix(-.86,1.57079633,smoothstep(34.,78.,here));
  float t=clock*.92+x*.636+z*.77;
  float flutter=.041*sin(t)+.028*sin(t*2.5);
  float fold=arrival*(.14*sin(x*.66+clock*1.11)+.069*sin(x*1.28+clock*.71));
  float front=95.+arrival*21.86;
  float crest=9.51+1.21*sin(x*.112)-.26*cos(.26*x)-1.37*smoothstep(14.,24.,abs(x));
  float arm=max(0.,p.y-11.21)*.789;
  // The deck lifts first. The ironwork rolls through a shallow arc,
  // then the two hanging chains break the reflection into the light.
  float h=mix(-.69,crest,arrival) + arm*sin(roll) + .832*min(0.,p.y-11.21);
  h+=flutter+.064*cos(.56*x+.45*z+t*.44)+fold;
  return vec3(2.94+x*.837+z*.137+flutter,h,
    -front+z*.837-x*.137-arm*cos(roll)+.26*sin(.41*x));
}
`;function z(e,t){let n=`point=world.xyz;`;if(!e.includes(n))throw Error(`Changed Lab vertex hand-off`);return e.replace(`void main() {`,R+`
void main() {`).replace(n,t+`
point=world.xyz;`)}function B(e,t,n,r){let i=new p;i.name=r?`The still canal / reflected timbers`:`The folded canal / suspended timbers`,n.userData.paintings.add(i);let a=r?`
    vec3 eyePos=cameraPosition;
    vec3 mirror=world.xyz;
    mirror.y=-abs(mirror.y);
    float t=(eyePos.y-.026)/max(.1,eyePos.y-mirror.y);
    world.xyz=mix(eyePos,mirror,t);
    vec3 level=currentFold(world.xz,0.);
    world.y=.024+.00024*p.y+level.x;
    world.xz+=vec2(.132*level.z,.164*level.y);
    wetLocal=world.xyz;
  `:`
    wetLocal=lifted(p);
    world=modelMatrix*vec4(wetLocal,1.);
  `,s=r?`
    vec3 water=texture2D(canal,wetLocal.xz*vec2(.097,.217)+vec2(0.,.006*clock)).rgb;
    float broken=water.g+.086*sin(4.14*wetLocal.z+clock+wetLocal.x*.58);
    float silver=smoothstep(.185,.466,broken);
    vec3 reflected=gl_FragColor.rgb*vec3(.963,.968,.895);
    vec3 waterline=mix(water,vec3(.115,.39,.455),.42);
    gl_FragColor.rgb=mix(reflected,waterline,.19+.765*silver);
    gl_FragColor.a=1.-smoothstep(.328,.56,broken);
  `:`
    if(wetLocal.y<.025)discard;
    vec2 current=wetLocal.xy+vec2(.15*wetLocal.z,.073*wetLocal.z+.14*sin(wetLocal.x*.86+wetLocal.y+clock*.42));
    vec3 water=texture2D(canal,current*vec2(.086,.239)+vec2(.004*clock,.013*clock)).rgb;
    float under=smoothstep(1.17,9.25,wetLocal.y);
    float crest=sin(wetLocal.y*4.76+wetLocal.x*.88+wetLocal.z*.34+clock*1.12+water.g*3.76);
    vec3 dye=mix(gl_FragColor.rgb,water,.412+.121*under+.064*crest);
    float warm=smoothstep(.161,.588,gl_FragColor.r-gl_FragColor.b);
    float glint=smoothstep(.51,1.13,crest+.73*(water.g-.42));
    vec3 caught=mix(vec3(.63,.941,1.067),vec3(.52,.94,1.22),under);
    gl_FragColor.rgb=dye*caught+vec3(.104,.163,.147)*glint+
      vec3(.61,.36,.047)*warm*(.17+.76*glint);
  `;for(let n of t.children){let t=n.material;if(r&&t===e.s)continue;let c=`varying vec3 wetLocal;
`+(t===e.s?`uniform sampler2D canal;
`:``)+t.fragmentShader.trimEnd().slice(0,-1)+s+`
}`,l=e.shader(i.name,z(t.vertexShader,a),c,t);r&&(l.transparent=!0,l.depthWrite=!1);let u=new o(n.geometry,l);u.frustumCulled=!1,i.add(u)}return i}async function V(e,t,n,r,i){let o=_.map(e=>v(new a,0,0,e)),[s,{bed:c,levees:l,water:u,clayBank:d,boat:f,walls:p,bridge:m,vehicle:h,curl:g}]=await Promise.all([F(e,t,12,[`canal`,`ripples`,`rushes`,`limestone`],L,{extended:{value:0},keels:{value:o}}),i]);s.m.vertexShader=M(s.m.vertexShader,!1,`ground`,`layoutUV.z==4.`);let y=s.reloadBrush(`The current / broken brushwork`,`canal`,`
    vec2 uv=vec2(point.x,bird.z+here-point.z);
    vec2 t=uv+vec2(.144*sin(.79*uv.y+.52*clock), .134*cos(uv.x*.76));
    vec3 wet=texture2D(canal,t*vec2(.067,.091)+vec2(.013,.002*clock)).rgb;
    float reach=smoothstep(.8,16.,min(uv.y,208.-uv.y));
    float cool=smoothstep(-.032,.13,c.g-c.r);
    c+=reach*(wet-vec3(.185,.411,.488))*(.19+.31*cool);
    c=max(.46*paint,mix(c,wet,.16*cool*reach));
    c*=1.+.186*foldLight.x+.071*foldLight.y;
    float skim=smoothstep(.37,.98,foldLight.x+.36*foldLight.y);
    c+=vec3(.146,.156,.096)*skim*max(.22,wet.g+.26*cool);
    c=reflectedKeel(c,uv);
  `,I+`
varying vec2 foldLight;`);y.vertexShader=M(y.vertexShader,!1,`streak`),N(e,c,`Canal d’Arles à Bouc`,{m:s.m,s:y}),await r?.();let b=N(e,u,`Arles / the turquoise brush crossing the cloth`,{m:s.m,s:y}),x=N(e,d,`Arles / rushes gathering from both sides`,s);e.userData.extent=e=>{b.visible=x.visible=e===11,s.uniforms.extended.value=+!!b.visible},e.userData.extent(null),N(e,l,`Red clay and yellow grass`,s),await r?.(),N(e,f,`Washerwomen and the two clinker boats`,s),await r?.(),N(e,p,`Limestone piers`,s),await r?.();let E=N(e,m,`The double drawbridge`,s);await r?.();let O=A();for(let e of h.parts)for(let t of e[6]||[])t[2]=O(t[2]);let k=N(e,h,`The single horse and cart`,s);k.userData.rail=!0,k.rotation.y=w;for(let e of k.children)e.frustumCulled=!1;function P(e){let t=T-S(e),[n,r,i]=j(t,D(t+2.24),C);k.position.set(n,r,-i),k.visible=e>-60&&e<138;for(let e of k.children)e.visible=k.visible}P(0);let R=B(s,E,e,!0);await r?.();let z=N(e,g,`Curling under the arch`,s);z.removeFromParent();let V=B(s,{children:[...E.children,...z.children]},e,!1),H=e.userData.animate;e.userData.animate=e=>{H(e);let t=s.here();_.forEach((n,r)=>v(o[r],e,t,n)),P(t),V.visible=t>22&&t<155,R.visible=t>-19&&t<104}}var H=i.degToRad,U=new u().makeTranslation(-19.59,14.59,-68.63).multiply(new u().makeRotationY(H(-9))).multiply(new u().makeRotationX(H(61))).multiply(new u().makeScale(1,1,-1)).multiply(new u().makeRotationZ(H(-29))).multiply(new u().makeRotationX(H(39))).multiply(new u().makeRotationZ(H(-25))).multiply(new u().makeRotationY(H(-90))).multiply(new u().makeScale(9.6,9.6,9.6)).multiply(new u().makeTranslation(-.063,-.13,-.35)),W=new r(-.13257,.5498,-.49976).applyMatrix4(U),G=[W.x-.05,W.y+.905,-W.z+.1],K=k+`
  varying vec3 ridge, surfaceUV;
  varying vec2 detail;
  void main() {
    detail=uv;
    ridge=mat3(modelMatrix)*normal;
    surfaceUV=position;
    point=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
  }`,q=k+b+P+`
  uniform sampler2D gesture, plough;
  uniform vec3 grainPad;
  varying vec2 detail;
  varying vec3 ridge;
  void main(){
    vec3 n=normalize(ridge);
    float edge=1.-smoothstep(.036,.298,abs(dot(n,normalize(cameraPosition-point))));
    vec3 c=texture2D(gesture,detail).rgb;
    float ochre=smoothstep(-.37,.83,dot(n,vec3(.58,.73,.18)));
    // Across the inside of the palm the striae turn at the wrist and run
    // towards the fingertips. Keep the pigment attached to the model.
    vec2 field=surfaceUV.xy+vec2(-.42,.52)*surfaceUV.z;
    vec2 drag=vec2(field.x,field.y+.53*field.x+.16*sin(1.7*field.x));
    vec3 violet=texture2D(plough,drag*vec2(.112,.187)).rgb;
    float brush=texture2D(wingOil,drag*vec2(.41,.64)).g;
    float cool=smoothstep(-.34,.49,-n.y+.24*n.z+1.83*(violet.b-.476));
    vec3 lake=mix(vec3(.132,.185,.184),vec3(.336,.425,.34),ochre);
    c*=vec3(.838,.818,.73)*(.77+.296*ochre);
    c+=vec3(.176,.132,.038)*ochre*ochre+vec3(.296,.245,.214)*(brush-.52);
    c=mix(c,lake+.48*(violet-vec3(.41,.397,.478)),.46*cool);
    // Reduce the baked amber highlights to the short ochre accents on
    // olive-brown flesh from the field study. Preserve local edge contrast.
    float value=dot(c,vec3(.296,.568,.136));
    vec3 flesh=mix(vec3(.032,.074,.087),vec3(.67,.49,.214),smoothstep(.013,.82,value));
    c=mix(c*.79,flesh,.55);
    c+=vec3(-.19,.043,.109)*smoothstep(.42,.87,cool)*smoothstep(.13,.52,value);
    c=loadPaint(c,drag*1.89,1.25);
    c=mix(c,vec3(.084,.118,.142),.49*edge+.101*(1.-ochre));
    float shadow=1.-smoothstep(.56,1.0,length((surfaceUV-grainPad)*vec3(1.42,1.88,3.)));
    c=receiveShade(c,vec3(.076,.085,.119),drag,.54,length(point-cameraPosition)/resolution.y,shadow,.83);
    gl_FragColor=vec4(finish(c),1.);
  }`;async function J(e,t,n,i=e.userData.paintings){let a=`./assets/voyage/studies/semeur.glb`,o=O(a,n),{scene:s}=await y(n&&o===a?1024:0).loadAsync(o),c=s.getObjectByName(`Semeur`),l=c.material.map;t.own(l),l.colorSpace=``,l.anisotropy=n?2:4,l.addEventListener(`dispose`,()=>l.image?.close?.());let[u,d,f]=G;t.uniforms.grainPad={value:new r(u,d-.34,-f)},t.uniforms.gesture={value:l},c.material.dispose(),c.material=t.shader(`Cast / the open palm`,K,q);let p=c.geometry;p.applyMatrix4(U);let m=p.getIndex();for(let e=0;e<m.count;e+=3){let t=m.getX(e+1);m.setX(e+1,m.getX(e+2)),m.setX(e+2,t)}m.needsUpdate=!0,p.computeBoundingBox(),p.computeBoundingSphere(),i.add(s);let h=p.attributes.position,g=new Map;for(let e=0;e<h.count;e++){let t=h.getX(e),n=h.getY(e),r=-h.getZ(e),i=Math.floor(t/1.5),a=g.get(i);a||g.set(i,a=[r,r,n,n]),a[0]=Math.min(a[0],r),a[1]=Math.max(a[1],r),a[2]=Math.min(a[2],n),a[3]=Math.max(a[3],n)}for(let[t,[n,r,i,a]]of g)e.userData.solids.push([(t+.5)*1.5,(n+r)*.5,.92,(r-n)*.5+.18,i-.17,a+.18])}var Y=`
attribute vec4 seedOrigin;
attribute vec3 earRoot;
uniform float here;
vec3 germinate(vec3 p) {
  vec3 anchor=seedOrigin.xyz;
  float d=-anchor.z, n=seedOrigin.w;
  float f=sin(anchor.x*.71+anchor.y*1.34+anchor.z*.28);
  float age=here-d+26.+f*4.16;
  float open=smoothstep(-6.,9.,age);
  float green=smoothstep(-.5,15.3,age);
  float grain=smoothstep(5.,22.,age);
  vec3 r=p-anchor;
  float swing=clock*(1.03+f*.21)+d*.219;
  float breeze=wind*(.143+.31*climate.x)*sin(swing);
  // The fine grain and chaff catch the same gust as the ear. Each
  // particle has a direction, a fall and a slight roll about its keel.
  if(n==8.) {
    float sweep=smoothstep(-7.,19.,age);
    float turn=f*.58*sin(swing)+sweep;
    float a=cos(turn), b=sin(turn);
    r.xy=mat2(a,b,-b,a)*r.xy;
    r+=earRoot*(sweep-.41+.078*sin(swing*.82));
    r.y+=.17*sin(swing)+.25*sweep-.48*sweep*sweep;
    r.x+=breeze*.83;
    return anchor+r;
  }
  // One grain opens on the palm. Only the two large, nearby grains
  // catch up with it, swelling out of the drifting specks.
  float swell=.089+.911*smoothstep(-16.,3.,age);
  bool rooted=n>=32.;
  bool held=n>=16.;
  if(rooted) {
    n-=32.;
    swell=1.;
    green=smoothstep(-17.,15.,age);
    grain=smoothstep(-4.,21.,age);
  } else if(held) {
    n-=16.;
    swell=1.;
    open=smoothstep(21.,35.,here);
    green=smoothstep(28.,48.,here);
    grain=smoothstep(39.,56.,here);
  }
  if(n==1.||n==2.) {
    if(held) {
      // The lower valve stays on the pad. The upper opens from the heel.
      if(n==2.) r.y+=open*(.167+.179*r.x);
    } else {
      float s=n==1.?-1.:1.;
      r.yz+=open*s*vec2(.068,-.043);
      r.y+=.116*open*s*r.x;
    }
  } else if(n==3.||n==5.) {
    // The ear grows out from the same joint as the end of the culm.
    if(n==5.)r=mix(earRoot,r,.004+.996*grain);
    r*=vec3(.012+.988*green,.008+.992*green,.012+.988*green);
    r.x+=.23*r.y*(1.-green);
  } else if(n==4.) {
    r=mix(earRoot,r,.001+.999*open);
  }
  r*=swell;
  // The final grain settles out of the gust as its roots descend.
  // Keep the opening shell clear of the rising wing at the bend.
  if(!rooted && d>110.)r.y+=2.28*(1.-smoothstep(d-22.,d-4.,here));
  r.x+=max(0.,r.y)*breeze*.54*(held?smoothstep(.5,2.,r.y):1.);
  if(!held) {
    r.y+=.071*sin(swing+1.3);
    r.z+=.101*cos(swing);
  }
  return anchor+r;
}
`;function X(e,t,r,i){let a={};for(let e of[`m`,`s`]){let n=t[e],r=n.vertexShader.replace(`void main() {`,Y+`
void main() {`).replace(`point=world.xyz;`,`world=modelMatrix*vec4(germinate(p),1.);
 point=world.xyz;`);a[e]=t.shader(`Germination / `+e,r,n.fragmentShader,n)}for(let t of r)N(e,t,`The sower’s handful`,a,t===r[0]?i:void 0).children.forEach((e,r)=>{let i=e.geometry,a=i.isInstancedBufferGeometry?n:f,[o,s]=t.joints[r];i.setAttribute(`seedOrigin`,new a(o,4)),i.setAttribute(`earRoot`,new a(s,3)),i.boundingSphere.radius+=4,i.boundingBox.expandByScalar(4)})}var Z=`
uniform sampler2D furrows,plough,jacket,bark;
void main(){
  vec2 uv=surfaceUV.xy;
  float role=floor(surfaceUV.z+.5);
  vec3 c=paint;
  if(role==0.) {
    vec2 t=uv+.37*sin(uv.yx*vec2(.43,.16)+uv*.33);
    t.x-=.126*t.y;
    vec3 a=texture2D(furrows,t*vec2(.058,.081)+.018*sin(.23*t)).rgb;
    vec3 b=texture2D(plough,t*vec2(.071,.093)+.045*cos(.42*t)).rgb;
    float k=smoothstep(-.71,.83,sin(.37*uv.x+.151*uv.y)+.43*sin(.47*uv.y));
    vec3 layer=mix(a,b,k);
    float shadow=smoothstep(.086,.341,paint.r);
    c=mix(c,layer,.47*shadow)+.41*(layer-vec3(.41,.397,.478));
    float reach=smoothstep(.8,18.,min(uv.y,208.-uv.y));
    vec2 rake=vec2(.76*t.y+.32*t.x,.79*t.x-.19*t.y);
    c=loadPaint(mix(paint,c,reach),rake,.93);
    c=earthShade(c,point,-surfaceUV.z/.49,resolution.y);
  } else if(role==1.) {
    vec3 woody=texture2D(bark,uv.yx*.143).rgb;
    c+=.692*(woody-vec3(.16,.14,.124));
    c=loadPaint(c,uv*.58,1.06);
  } else if(role==2.) {
    vec2 k=vec2(.753,.443)+vec2(.128,.38)*sin(vec2(.243,.211)*uv.yx+.19*uv);
    vec3 blue=texture2D(jacket,k).rgb;
    c=mix(c,blue,.243)+.28*(blue-vec3(.107,.157,.154));
    c=loadPaint(c,uv*.84,1.42);
  } else {
    c=loadPaint(c,uv*1.136,1.3);
  }
  c=draggedOil(c,uv,.796);
  gl_FragColor=vec4(finish(c),1.);
}`;function Q(e){return e.reloadBrush(`Violet soil / broken brushwork`,`furrows,plough`,`
    vec2 uv=vec2(point.x,bird.z+here-point.z);
    float reach=smoothstep(.8,18.,min(uv.y,208.-uv.y))*(1.-smoothstep(.59,2.63,point.y));
    vec2 t=uv+.37*sin(uv.yx*vec2(.43,.16)+uv*.33);
    t.x-=.126*t.y;
    vec3 loaded=texture2D(furrows,t*vec2(.058,.081)+.018*sin(.23*t)).rgb;
    vec3 edgeInk=texture2D(plough,t*vec2(.071,.093)+.045*cos(.42*t)).rgb;
    float violet=smoothstep(-.046,.081,c.b-c.g);
    vec3 wet=mix(loaded,edgeInk,.34+.243*sin(.9*t.y+.25*t.x));
    float fill=reach*violet;
    c+=fill*(wet-vec3(.418,.413,.492))*(.67+.42*(raw+ridge));
    c=max(paint*.32,mix(c,wet,.287*fill));
  `)}function $(e,t){let n=t.shader(`Le semeur / soleil`,`
    varying vec2 local;
    void main() {
      local=position.xy;
      vec3 w=cameraPosition+vec3(5.4,21.7,-106.)+position*20.15;
      vec4 clip=projectionMatrix*viewMatrix*vec4(w,1.);
      gl_Position=vec4(clip.xy,.999992*clip.w,clip.w);
    }`,`
    varying vec2 local;
    uniform sampler2D disk;
    uniform float intensity;
    uniform vec2 climate;
    uniform vec3 lightAir;
    void main() {
      vec2 p=local;
      float r=length(p);
      vec2 st=vec2(.506,.507)+p*vec2(.463,.448);
      vec3 c=texture2D(disk,st).rgb;
      vec3 b=texture2D(disk,vec2(.506,.507)+mat2(-.423,.906,-.906,-.423)*p*vec2(.459,.441)).rgb;
      vec3 d=texture2D(disk,vec2(.256,.471)+vec2(p.x*.169,p.y*.173)).rgb;
      float gap=max(1.-smoothstep(.645,.729,c.r),1.-smoothstep(.066,.122,c.r-c.b));
      c=mix(c,mix(b,d,1.-smoothstep(.61,.791,b.r)),gap);
      // The disk is built up in overlapping, slightly eccentric pulls.
      // Drag the scraped radial impasto outside the orange underpainting
      // in a few short arcs, with yellow-green sky still showing through.
      vec2 n=p/max(.1,r);
      vec3 rim=texture2D(disk,vec2(.506,.507)+n*.409+vec2(.57,-.22)*(r-.962)).rgb;
      float bristle=clamp(.87*(d.g-.664)+.72*(rim.r-.837),-.15,.164);
      float bend=.014*sin(17.*p.x+8.*p.y)+.007*cos(9.*p.y-12.*p.x);
      float edge=r-bend*.67-.084*bristle-.006*sin(36.*p.x-29.*p.y);
      float curl=.5+.24*cos(n.x*13.+n.y*4.)+.26*sin(17.*n.y+8.*n.x);
      float scrape=.5+.5*sin(131.*(r-.87-bend)+bristle*5.);
      float cover=1.-smoothstep(.993,1.018,edge);
      cover=max(cover,smoothstep(.4,.68,curl+bristle)*scrape*(1.-smoothstep(1.02,1.084,edge)));
      if(cover<.015)discard;
      c=c*vec3(1.172,1.092,.921)-vec3(.017,.016,.031);
      vec3 amber=mix(vec3(.854,.536,.101),vec3(1.11,.867,.222),scrape);
      float pull=.19+.56*smoothstep(.327,.749,curl+.59*bristle);
      c=mix(c,amber+bristle,pull*smoothstep(.839,1.041,edge));
      c=mix(c,lightAir,clamp(.53*climate.x+.26*climate.y,0.,.72));
      gl_FragColor=vec4(c,intensity*cover);
    }`);n.transparent=!0,n.depthWrite=!1;let r=new o(new d(2.24,2.24),n);return r.frustumCulled=!1,r.renderOrder=-7,r.name=`The low November sun`,e.userData.paintings.add(r),r}async function ee(e,t,n,r,i){let[a,{land:o,man:s,sleeve:c,tree:l,grains:u}]=await Promise.all([F(e,t,16,[`furrows`,`plough`,`bark`,`jacket`,`disk`],Z,{intensity:{value:1}}),i]),d=$(e,a);N(e,o,`Turned violet furrows`,{m:a.m,s:Q(a)}),await r?.();let f=new p;f.name=`Scattering the seed`,f.userData.rail=!0,e.userData.paintings.add(f),await J(e,a,n,f),N(e,c,`Rolled cuff`,a,f),N(e,s,`The single casting figure`,a),await r?.(),N(e,l,`Pollarded trunk and ochre branch`,a),await r?.(),X(e,a,u,f);let m=e.userData.animate;e.userData.animate=e=>{m(e);let t=a.here(),n=h(6,38,t),r=(-.32+.033*Math.sin(e*1.91))*(1-n)+.059*Math.sin(Math.PI*n),i=-20.56,o=23.78,s=Math.cos(r),c=Math.sin(r);f.rotation.z=r,f.position.set(i-i*s+o*c,o-o*s-i*c,0);let l=h(-30,6,t)*h(192,162,t);a.uniforms.intensity.value=l,d.visible=l>.001}}async function te(e,t,n){if(typeof Worker>`u`)return(await E(async()=>{let{prints:e}=await import(`./Prints-wv_jb9fY.js`);return{prints:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).prints(e,t,G,n);let r=new Worker(new URL(``+new URL(`ArlesWorker-CUGAZVLZ.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise((n,i)=>{r.onmessage=({data:e})=>n(e),r.onerror=e=>i(Error(e.message||`Arles worker stopped`)),r.postMessage({id:e,mobile:t,fingertip:G})})}finally{r.terminate()}}async function ne(e,t,n,r){let i=new p;i.name=e===12?`Pont de Langlois`:`Le semeur`,i.userData.solids=[];try{if(e!==12&&e!==16)throw RangeError(`Not an Arles passage`);let a=te(e,n,r);return e===12?await V(i,t,n,r,a):await ee(i,t,n,r,a),i.updateMatrixWorld(!0),i}catch(e){throw i.userData.release?.(),e}}export{ne as passage,m as tracks};