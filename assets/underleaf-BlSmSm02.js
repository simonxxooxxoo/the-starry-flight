const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./Cuttings-Dvd8k8lf.js","./Itinerary-CamYQF8z.js","./flight-CxD10_Le.js","./paletteSnap-qFW8KAVv.js","./Waterline-BWUix0OP.js","./Layers-ByyRApH0.js"])))=>i.map(i=>d[i]);
import{B as e,Mt as t,Nt as n,R as r,Sn as i,Tt as a,V as o,an as s,at as c,hn as l,ot as u,q as d,un as f,xn as p}from"./paletteSnap-qFW8KAVv.js";import{O as m,g as h,x as g}from"./Itinerary-CamYQF8z.js";import{C as _,I as v,S as y,T as b}from"./flight-CxD10_Le.js";import{a as x}from"./Layers-ByyRApH0.js";var S=y+`
attribute vec4 imprint;
attribute vec4 gesture;
attribute vec2 run;
uniform float station;
uniform float motion;
varying vec3 swatch;
varying vec2 across;
varying vec2 registration;
void main(){
  vec3 p = position;
  swatch = imprint.xyz;
  across = run;
  registration = gesture.xy;
  paint = unpackDye(imprint.w);
  // Each strip and the leaf or root beneath it carry the same deformation.
  float stretch = gesture.w;
  if(motion==1.) {
    float t = clock*.63 + position.z*.106 + position.x*.09;
    p += stretch * (.5 + wind) * vec3(.68*sin(t),.29*cos(1.6*t),.24*sin(.6*t));
    float pass = 1.-smoothstep(0.,18.,abs(position.z+station-2.));
    p.xy += gesture.xy*pass;
    registration=gesture.zw;
  }
  if(motion==2.) {
    // The last loose branches settle along the slope in the same wind as
    // the straw. A negative trigger distinguishes them from hanging roots.
    float release = stretch<0. ? smoothstep(-stretch-17.,-stretch-3.,station)
      : smoothstep(stretch-24.,stretch-.8,station);
    p += gesture.xyz * release;
  }
  if(motion==3.) {
    // Ochre crumbs fall upward, accelerating until they meet the bank.
    float release = smoothstep(stretch-14.,stretch+1.,station);
    float angle = release*(2.33+gesture.x*1.25+gesture.z);
    float a=cos(angle), b=sin(angle);
    p.xy+=mat2(a,b,-b,a)*run-run;
    p += vec3(gesture.x*release,gesture.y*release*release,gesture.z*release);
  }
  if(motion==4.) {
    float tip = smoothstep(4.,34.,abs(p.x));
    p.y+=tip*(.61*sin(clock*1.38+p.x*.091+p.z*.16)+.27*sin(.9*clock+p.x*.2));
  }
  if(motion==5.) {
    if(stretch<0.) p+=gesture.xyz*smoothstep(-stretch-17.,-stretch-3.,station);
    else p.y+=gesture.y*(1.-smoothstep(159.,187.,station));
  }
  point=(modelMatrix*vec4(p,1.)).xyz;
  // At this point on the route the world Z is about -2000. Projecting
  // from there can round neighbouring paint ridges onto the same depth.
  // Keep the world point for the glaze, but project from eye space.
  vec4 eye=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*eye;
}`,C=y+_+`
uniform sampler2D brush, relief, source;
uniform vec3 ink, veil;
uniform float pitch, veilDensity;
uniform float station;
uniform float field, motion;
uniform vec4 pool;
varying vec3 swatch;
varying vec2 across;
varying vec2 registration;
// A second, finer layer follows the live midrib, wood grain or scales.
// textureGrad uses the continuous parametrisation through cell boundaries.
// Wrapping the scans in a one-pixel transparent guard keeps the edges dry.
vec2 scumble(vec2 p) {
  vec2 cell=floor(p);
  vec2 base=mod(vec2(cell.y+cell.x,cell.x*5.+cell.y*3.),vec2(2.,8.));
  vec2 f=fract(p), h=vec2(.47,.119);
  vec2 coord=(base+.5)/vec2(2.,8.)+(f-.5)*h;
  vec2 dx=dFdx(p)*h, dy=dFdy(p)*h;
  vec4 mark=textureGrad(brush,coord,dx,dy);
  vec2 n=textureGrad(relief,coord,dx,dy).rg*2.-1.;
  vec2 rim=smoothstep(vec2(.0),vec2(.081),min(f,1.-f));
  float weight=mark.a*rim.x*rim.y;
  float k=dot(n,vec2(-.51,.68));
  return vec2(mark.r-.5,k)*weight;
}
void main(){
  vec3 colour;
  vec2 uv=swatch.xy;
  float mode=swatch.z;
  float coverage=1.;
  if(mode>2.5){
    vec4 dab=texture2D(brush,uv,-.22);
    float edge=clamp(.5*fwidth(dab.a),.015,.28);
    coverage=smoothstep(.32-edge,.32+edge,dab.a);
    if(coverage<=0.) discard;
    vec3 n=texture2D(relief,uv).rgb*2.-1.;
    float ridge=dot(n.xy,vec2(-.36,.54)), raw=dab.r-.5;
    vec3 pigment=paint;
    if(mode>3.5) pigment=mix(paint,texture2D(source,registration).rgb,.81);
    if(motion==1.){
      // Softer contrast within the blade. The indigo edge, not a dotted
      // highlight on each bristle, draws the contour against the light.
      pigment=mix(pigment,pigment*vec3(.81,.87,.805)+vec3(.041,.058,.057),.68);
      ridge*=.62;
      raw*=.73;
    }
    colour=pigment*(.992+.64*raw+.41*ridge)+
      vec3(1.,.94,.75)*(.124*max(0.,ridge+.24*raw)+.019*raw);
  }else{
    vec3 plate=texture2D(source,uv,-.28).rgb;
    // At the joints take only the ridges, leaving the local pigment in charge.
    float mass=dot(plate,vec3(.28,.57,.15));
    vec2 pigmentUV=motion==1. && mode>1.5 ? across*vec2(.106,.038)
      : uv*(mode<.5 ? 2.84 : 10.4);
    vec3 grain=texture2D(wingOil,pigmentUV,-.31).rgb;
    colour=mode<.5 ? paint*(.73+.62*grain.g)
      : mode<1.5 ? paint*plate : paint*(.39+1.38*mass);
    if(mode>.5) colour*=.738+.49*grain.g;
    // The leaf and wing margins follow the painter's contour in their own
    // coordinates. Screen derivatives of a flat triangle used to turn the
    // thin dark line into a row of polygonal steps at grazing incidence.
    if(motion==1. && mode>1.5){
      float tip=smoothstep(.18,.54,registration.y);
      float edge=abs(registration.x);
      float dry=grain.g-.5;
      colour=mix(colour,plate*(.625+.62*paint),.71);
      // As the folded tip converges, the transverse stitch and vermilion
      // flecks on the blade stay broad instead of running to a needle.
      colour=mix(colour,paint*(.78+.43*dry),.47*tip);
      colour+=vec3(.031,.025,.016)*smoothstep(.046,.23,dry);
      float line=smoothstep(.842,.973,edge+.17*dry+.019*sin(across.x*4.1));
      colour=mix(colour,ink,.81*line);
    }else if(motion==4.){
      colour=mix(colour,ink,.77*smoothstep(.966,1.,registration.x));
    }else{
      vec3 surface=cross(dFdx(point),dFdy(point));
      vec3 N=surface*inversesqrt(max(1.e-16,dot(surface,surface)));
      float incident=abs(dot(N,normalize(cameraPosition-point)));
      colour=mix(colour,ink,(1.-smoothstep(.0,pitch,incident))*.72);
    }
  }
  float distanceToLayer=distance(point,cameraPosition);
  if(motion==1. && distanceToLayer<43.){
    // The diagonal warp in the pale spathe beside the left wing. Follow
    // the actual length and breadth of a folded blade, including strokes
    // on its underside. Preserve its small flecks where the tip rolls.
    vec2 cloth=mat2(.695,.61,-.294,.237)*across;
    vec2 foldedPatch=abs(1.-mod(cloth,2.));
    vec2 place=vec2(129.,768.-206.)+vec2(41.,-50.)*foldedPatch;
    vec3 tooth=texture2D(source,place/vec2(556.,768.),-.16).rgb;
    vec3 comb=tooth-vec3(.565,.61,.405);
    float temper=1.-smoothstep(11.,43.,distanceToLayer);
    colour+=comb*(mode>2.5?.29:.44)*temper;
  }
  if(distanceToLayer<62.) {
    float amount=1.-smoothstep(20.,62.,distanceToLayer);
    vec2 fibre=scumble(across) + .74*scumble(across*vec2(.69,1.21)+vec2(.37,.52));
    float value=.61*fibre.x+.78*fibre.y;
    float glaze=amount*(motion==1. ? (mode>2.5?.36:.72) : (mode>2.5?.51:1.));
    colour+=glaze*(colour*value+vec3(.09,.082,.059)*max(0.,fibre.y));
  }
  if(field>0.){
    vec2 p=vec2(point.x,station+bird.z-point.z);
    float fleck=texture2D(wingOil,p*.063).g;
    // Broad painted shadow masses, torn by the ridges in the underpainting.
    float shade=0.;
    if(field<1.5){
      float wing=smoothstep(28.,82.,station);
      vec2 q=(p-vec2(5.,102.))/pool.w;
      q.y-=.48*q.x;
      q.x/=mix(15.,35.,wing);
      q.y/=mix(12.,9.6,wing);
      shade=1.-smoothstep(.59,1.1,length(q)+.34*(fleck-.5));
      float deep=smoothstep(.26,.98,sin(.17*p.y+.31*p.x)+.38*(fleck-.5));
      shade=max(shade,.47*deep*smoothstep(0.,8.,abs(p.x)));
      // A break in the spathes casts a sweep of yellow-green across the
      // shaded floor. It stays put in the landscape as the camera banks.
      float bend=p.x-1.+10.5*smoothstep(78.,108.,p.y);
      bend+=1.21*sin(.24*p.y+.13*p.x);
      float beam=smoothstep(41.,68.,p.y)*(1.-smoothstep(125.,152.,p.y))
        *(1.-smoothstep(2.,13.,abs(bend)+2.6*(fleck-.5)));
      shade*=1.-.74*beam;
      colour+=beam*vec3(.164,.148,.092)*(.41+.94*fleck);
    }else if(field<2.5){
      shade=.62*smoothstep(.44,1.,cos(p.x*.33+p.y*.27)+.61*(fleck-.5));
    }
    colour=mix(colour,colour*.33+pool.rgb,.28*shade);
    colour=receiveShade(colour,pool.rgb,p*vec2(1.,-1.),field<1.5?19.:12.,
      distanceToLayer/resolution.y,shade,.78);
    vec3 ground=crossField(colour,point);
    // Retain the alternating blue and ochre in the lifted straw until
    // the last few metres meet the field's common ground colour.
    colour=motion==5. ? mix(colour,ground,.29+.71*smoothstep(201.,208.,p.y)) : ground;
  }
  float air=veilDensity*smoothstep(24.,108.,length(point-cameraPosition));
  vec2 furrow=mode>2.5?uv*vec2(.32,.47):uv*2.76;
  colour=pileColour(colour,rakeLoad(furrow),.94);
  colour=mix(colour,veil,air);
  gl_FragColor=vec4(finish(colour),coverage);
}`,w=e=>new d().setHex(e,a);function T(e,n,a,o){let l=new u,d=new u;l.add(d);let f=e===13,p=new Map,m=new Set([o]),h=n.s.uniforms,g={value:-208},_=l.userData.solids=[],v=[],y=f?x.leafShadow:x.rootShadow,b=w(y.pigment).multiplyScalar(y.strength),T=new i(b.r,b.g,b.b,y.scale),E=(e,t,n)=>{let r=[e.ink,e.width,t,n].join(`/`);if(p.has(r))return p.get(r);let i=new s({uniforms:{...h,source:{value:o},station:g,ink:{value:w(e.ink)},pitch:{value:e.width*.68},motion:{value:t},field:{value:n},pool:{value:T},veil:{value:w(f?12504996:11978460)},veilDensity:{value:f?.27:.56}},side:2,toneMapped:!1,vertexShader:S,fragmentShader:C,alphaToCoverage:!0});return m.add(i),p.set(r,i),i};l.userData.animate=e=>{let t=g.value=l.position.z-h.bird.value.z;for(let n of v)n(e,t)};let D=new t,O=new c,k=new r;return l.userData.reveal=e=>{O.setFromProjectionMatrix(D.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let t of d.children)t.isMesh&&(k.copy(t.geometry.boundingBox).translate(l.position),t.visible=O.intersectsBox(k)&&k.distanceToPoint(e.position)<e.far)},l.userData.release=()=>{d.removeFromParent(),v.length=0;for(let e of m)e.dispose();m.clear()},{root:l,group:d,material:E,resources:m,solids:_,actions:v}}async function E(e,t){let n=`./assets/voyage/underleaf/`+(e===13?`arum`:`bank`)+`.webp`,r=await new l().loadAsync(b(n,t));return r.anisotropy=t?3:6,r}async function D(e,t){if(typeof Worker>`u`)return(await v(async()=>{let{cuttings:e}=await import(`./Cuttings-Dvd8k8lf.js`);return{cuttings:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).cuttings(e,t);let n=new Worker(new URL(``+new URL(`CanopyWorker--Pvrcnvl.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise((r,i)=>{n.onmessage=({data:e})=>e.error?i(Error(e.error)):r(e),n.onerror=e=>i(Error(e.message||`Canopy worker stopped`)),n.postMessage({id:e,mobile:t})})}finally{n.terminate()}}function O(e,t,{side:n,front:r}){e.actions.push((e,i)=>{let a=(n===1?5:0)+(r?0:6),o=g(29+a,71+a,i),s=.021*Math.sin(.82*e+n*.33)+.012*Math.sin(2.13*e+a),c=n===1?.164:.067;t.rotation.set(.038*Math.sin(.52*e+n),n*h(-.32,0,o),n*(h(r?-.358:-.316,c,o)+s),`YXZ`),t.updateMatrix()})}function k(e,t){let n=new u;return n.name=t,e.group.add(n),e.actions.push((e,t)=>{let r=g(29,85,t),i=g(80,106,t)*g(144,126,t);n.position.set(5.74,14.12+2.21*r+2.51*i+.17*Math.sin(e*.71),-102.1),n.rotation.set(-.58+.036*i+.042*Math.sin(.54*e),.31+.12*r,-.034,`YXZ`),n.updateMatrix()}),n}function A(t,i,a){let s=new o;t.resources.add(s);for(let[t,n]of[[`position`,3],[`imprint`,4],[`run`,2],[`gesture`,4]])s.setAttribute(t,new e(i.arrays[t],n));s.setIndex(new e(i.arrays.index,1)),s.boundingBox=new r(new p(...i.lo),new p(...i.hi)).expandByScalar(i.pad),s.boundingSphere=s.boundingBox.getBoundingSphere(new f);let c=new n(s,t.material(i.outline,i.motion,i.field));c.name=i.name,a.add(c),i.hinge&&O(t,c,i.hinge)}function j(e,t){e.root.userData.grafts=t,e.root.userData.fit=n=>{n.children.forEach((n,r)=>{let{x:i,y:a,d:o,gesture:[s,c,l,u]}=t[r],d=n.userData.box.setFromObject(n,!0).expandByScalar(.42);d.expandByVector(new p(0,Math.abs(l),Math.abs(u)));let{min:f,max:m}=d;e.solids.push([.5*(f.x+m.x+c),-.5*(f.z+m.z),(m.x-f.x+Math.abs(c))*.5,(m.z-f.z)*.5,f.y,m.y]),n.userData.rail=e=>{let t=g(s-24,s-.8,e);return n.position.set(i+c*t,a+l*t,-o-u*t),n.updateMatrix(),c*t}})}}async function M(e,t,n,r=async()=>{}){let[i,a]=await Promise.allSettled([D(e,n),E(e,n)]);if(a.status===`rejected`)throw a.reason;if(i.status===`rejected`)throw a.value.dispose(),i.reason;let o=T(e,t,n,a.value);try{o.solids.push(...i.value.solids),i.value.grafts&&j(o,i.value.grafts);let e;for(let t of i.value.parts)await r(),t.parent&&!e&&(e=k(o,t.parent)),A(o,t,t.parent?e:o.group);return o.root.userData.animate(0),o.root}catch(e){throw o.root.userData.release(),e}}export{M as passage,m as tracks};