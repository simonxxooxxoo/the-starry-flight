import{An as e,Jn as t,Tt as n,et as r,qt as i,st as a,tn as o,tt as s,un as c,ut as l}from"./WingPigment-BbSavh1c.js";import{N as u,O as d,l as f,w as p}from"./Brushwork-3kEMNqvW.js";import{A as m,M as h,O as g,d as _,f as v,h as y,j as b,k as x,m as S,v as C}from"./flight-Ctg_vEyr.js";var w={wood:{ink:2571596,width:2.26,shadow:7235642,sun:15452487},rush:{ink:3616293,width:.66,shadow:6509612,sun:13149748},stalk:{ink:6831398,width:.81,shadow:8732962,sun:16763464}},T=S+C+`
attribute vec3 fiber; // dry pigment value, edge occlusion, freedom to sway
varying vec3 vNormal;
varying vec2 at;
varying vec2 colorKey;
uniform float width;
uniform vec3 distanceAnchor;
void main(){
  vec3 n = normalize(mat3(modelMatrix)*normal);
  vec4 p = modelMatrix*vec4(position,1.);
  if(fiber.z>0.){
    float drift=sin(.037*p.z+clock*1.54+p.x*.073)+.32*sin(.53*p.x+clock*2.16);
    p.xyz+=vec3(.75,.36,.47)*drift*fiber.z*wind;
  }
  vNormal = n;
  at=uv;
  colorKey=fiber.xy;
  #ifdef KEYLINE
    float depth=-(viewMatrix*p).z;
    float px=2.*depth/(projectionMatrix[1][1]*resolution.y);
    float edge=1.+.261*sin(p.y*1.327+p.x*.594)+.216*sin(p.z*.962+p.y*2.933);
    p.xyz+=n*min(.176,px*width*edge)*(1.-.61*smoothstep(64.,137.,depth));
  #endif
  // The back is as tall as the entire village. A coherent entrance
  // through the haze keeps its top from appearing after the lower legs.
  vec3 anchor=(modelMatrix*vec4(distanceAnchor,1.)).xyz;
  p.xyz=growPlant(p.xyz,vec3(anchor.x,0.,anchor.z));
  vec3 ray=p.xyz-cameraPosition;
  float veil=smoothstep(68.,122.,length(anchor-cameraPosition));
  float reach=length(anchor-cameraPosition)+5.;
  point=cameraPosition+mix(ray,normalize(ray)*reach,veil);
  gl_Position=projectionMatrix*viewMatrix*p;
}`,E=S+y+`
uniform sampler2D brush, relief, ochre;
#ifdef WOOD
uniform sampler2D timber;
#endif
uniform float width;
uniform vec3 ink, sun, shade;
varying vec3 vNormal;
varying vec2 at;
varying vec2 colorKey;

// Two overlapping daubs, long grain in the y direction. Address the actual
// bristle alpha, luminance and normal at the same point in the HD atlas.
vec3 daub(vec2 st){
  vec2 cell=floor(st);
  float k=mod(cell.x*3.+cell.y*7.+floor(mod(cell.y,3.))*cell.x,16.);
  vec2 tile=vec2(mod(k,2.),7.-floor(k*.5));
  vec2 cellSize=vec2(.5,.125);
  vec2 loc=(tile+mix(vec2(.015,.052),vec2(.985,.948),fract(st.yx)))*cellSize;
  vec2 dx=dFdx(st.yx)*cellSize, dy=dFdy(st.yx)*cellSize;
  vec4 raw=textureGrad(brush,loc,dx,dy);
  vec2 rake=textureGrad(relief,loc,dx,dy).xy*2.-1.;
  float paint=raw.r-.5+.5*dot(rake,vec2(-.38,.61));
  return vec3(paint,(k-7.5)*.014,raw.a);
}
void main(){
  vec3 n=normalize(vNormal);
  vec2 st=at;
  vec2 uv=vec2(st.y*.11,st.x*.265);
  vec3 tile=texture2D(ochre,uv).rgb;
  float raw=dot(tile,vec3(.42,.45,.13))-.59;
  #ifdef KEYLINE
    vec3 seam=mix(ink,vec3(.266,.301,.232),smoothstep(-.04,.18,raw));
    gl_FragColor=vec4(finish(draggedOil(seam*(1.+raw*.74),st,1.024)),1.);
  #else
    vec3 mark=daub(st*vec2(1.12,.16));
    vec3 hi=daub(st*vec2(2.46,.381)+vec2(.42,.69));
    float bristle=mix(raw*.58,mark.x+mark.y*1.51,mark.z);
    bristle=mix(bristle,hi.x+hi.y*1.32,.46*hi.z);
    float key=dot(n,normalize(vec3(-.59,.73,.55)));
    float light=.27+key*.69+.22*n.z;
    float face=smoothstep(-.18,.56,light+bristle*.86);
    vec3 c=mix(shade,sun,face);
    #ifdef WOOD
      // Broken bands of sap green and blue-grey pigment give the
      // front faces their cool side light even at the foot of a post.
      vec2 knot=st*vec2(1./12.,1./31.8)+vec2(raw*.021,.143);
      vec3 wood=texture2D(timber,knot).rgb;
      float cool=smoothstep(.12,.84,n.x+bristle*.79);
      c=mix(c,wood*vec3(1.154,.996,.913),.763);
      c=mix(c,c*vec3(.63,.71,.785)+vec3(.0,.027,.119),cool*.78*(1.-face));
      c+=vec3(.115,.097,.073)*smoothstep(.58,1.14,light+bristle*.81);
      c*=.86+.19*face;
    #else
      c+=vec3(.078,.094,.137)*smoothstep(.65,.98,light+bristle*.96);
    #endif
    c*=colorKey.x*(1.+.192*raw+.544*bristle);
    #ifdef WOOD
      vec3 streak=daub(st*vec2(1.67,.116)+vec2(.68,.11));
      float scrape=smoothstep(.07,.2,streak.x+streak.y)*streak.z;
      c=mix(c,mix(vec3(.231,.373,.377),vec3(.991,.916,.517),face),scrape*.471);
    #endif
    float edge=1.-abs(dot(n,normalize(cameraPosition-point)));
    // In the weave a solid outline around every strand would turn the
    // underside black. A soft rim also works at subpixel strand widths.
    float rim=width>0.?smoothstep(.96-.55*min(width,1.),.96,edge):0.;
    #ifdef WOOD
      float vein=smoothstep(.618,.963,edge+.375*raw+.51*bristle);
      float joint=clamp(colorKey.y*1.21-.066,0.,1.);
      float buried=smoothstep(.075,.93,joint+.71*bristle);
      vec3 seam=mix(vec3(.19,.203,.145),vec3(.185,.338,.392),clamp(.77*n.z+.56,.0,1.));
      c=mix(c,seam,.49*buried+.156*rim);
      c=mix(c,mix(ink,vec3(.191,.395,.441),face),.188*joint+.27*rim+.527*vein);
    #else
      c=mix(c,ink,.22*colorKey.y+.23*rim);
    #endif
    c=draggedOil(c,st.yx*vec2(.59,.714),1.071);
    gl_FragColor=vec4(finish(c),1.);
  #endif
}`,D=e=>new a().setHex(e,i);function O(n,r,i){let a=w[r],o={};return i&&(o.KEYLINE=1),r===`wood`&&(o.WOOD=1),new e({name:`Vincent / `+r+(i?` / outline`:``),uniforms:{...n.s.uniforms,timber:n.s.uniforms.ochre,ink:{value:D(a.ink)},sun:{value:D(a.sun)},distanceAnchor:{value:new t(_.x,4,-_.d)},shade:{value:D(a.shadow)},width:{value:a.width}},vertexShader:T,fragmentShader:E,defines:o,side:i?1:2,toneMapped:!1})}var k=class extends b{bands=[];joints=[];lathe(e,t,n,r={}){let i=e.distanceTo(t),a=Math.abs(t.y-e.y)>.085,o=e.z<-.1&&e.y<.13&&Math.abs(t.x-e.x)>.26,s=a?48:e.y>.4?16:33,c=Math.max(r.rings||1,Math.round(i*s)),l=a?12:r.segments;if(!a&&i>.21)for(let[n,r]of[[e,t],[t,e]]){let e=n.clone().lerp(r,.022/i);this.joints.push({at:e,raised:o})}let u=this.count;super.lathe(e,t,n,{...r,rings:c,segments:l});let d=(e.x<0?-.18:.167)+(e.z<0?-.273:.357);for(let e=0;e<=c;e++)for(let t=0;t<=l;t++){let n=u+e*(l+1)+t;this.bands[n]={vertical:a,raised:o,phase:d,wrap:t/l,along:e/c*i*81}}}};function A(e){let t=new k(`wood|solid`,{paint:`wood`,collision:`solid`,uvScale:.5}),n=new m({rush:.35});n.map.set(t.key,t),x(n,e);let r=n.layers();return h(r,{amount:e.wobble*.012,frequency:2.6,seed:e.seed}),h([r.find(e=>e.paint===`wood`)],{amount:.00144,frequency:19,seed:e.seed+1888}),{layers:r,bands:t.bands,joints:t.joints}}var j=(e,n,r)=>new t(e,n,r);function M(e){let t=new s;return t.setAttribute(`position`,new r(e.positions,3)),t.setAttribute(`normal`,new r(e.normals,3)),t.setAttribute(`uv`,new r(e.uvs,2)),t.setAttribute(`fiber`,new r(e.colors,3)),t.setIndex(new r(e.index,1)),t.computeBoundingBox(),t.boundingBox.expandByScalar(.74),t.computeBoundingSphere(),t.boundingSphere.radius+=.74,t}function N(e,t,n){let[r,i]=v(e*_.breadth,n*_.depth),a=t*_.height;return t<.078?a+=d(p(1,r,i)-.55,10.85,t/.078):t<=.266?a+=d(10.85,4.43,Math.max(0,(t-.15)/.116)):t<.414&&(a+=4.43*Math.min(1,(.414-t)/.084)),a+=.55*u(.26,.68,t)*e,j(r,a,-i)}function P(e,n,r){let{positions:i,normals:a,colors:o,uvs:s}=e,l=new t;for(let t=0,d=0;d<e.count;d++,t+=3){let f=i[t],p=i[t+1],m=i[t+2],h=N(f,p,m),g=e.paint===`wood`&&n[d];g?.raised&&(h.y+=6.05),h.toArray(i,t),l.fromArray(a,t).setY(a[t+1]*1.22).applyAxisAngle(c.DEFAULT_UP,_.yaw).normalize().toArray(a,t);let v=s[2*d],y=s[2*d+1];if(e.paint===`wood`){let e=g?g.vertical?h.y:g.along:v*43,n=g?12*(g.wrap+g.phase):y*39;s[2*d]=n+.156*Math.sin(e*.47+m)+.085*Math.sin(e*.946+f*3),s[2*d+1]=e+(g?g.phase*13:2);let i=u(28,13,h.y)*u(0,3,h.y),a=g?.041:.129;if(g)for(let e of r)a=Math.max(a,u(3.04,.84,h.distanceTo(e)));o.set([.981-.059*i-.31*u(4.4,-.38,h.y),a,0],t)}else s[2*d]=y*9,s[2*d+1]=v*5.1,o.set([.7,.8,0],t)}return M(e)}function F(e){let t=new b(`bindings`),n=f(441024),r=(e.seatWidth-e.legThickness)/2,i=(e.seatBackWidth-e.legThickness)/2,a=(e.seatDepth-e.legThickness)/2,o=e.seatHeight,s=[j(-r,0,a),j(r,0,a),j(i,0,-a),j(-i,0,-a)];for(let e=0;e<4;e++){let r=s[e],i=s[(e+1)%4],a=r.clone().add(i).multiplyScalar(.5).normalize(),c=.0146/r.distanceTo(i),l=Math.round(r.distanceTo(i)*72),f=Array.from({length:l+1},(t,r)=>!r||r===l?r:r+.51*(n()-.5)+.342*Math.sin(r*.714+e));for(let s=0;s<l;s++){let p=.92+.219*n(),m=7e-4+.0012*n(),h=.414+.056*Math.sin(s*.43+e)+.041*n(),g=n()**3,_=.11*Math.sin(.57*s+e)+.135*Math.cos(s*.34);t.surface(3,19,(t,n)=>{let p=(d(f[s],f[s+1],.011+.981*t)+Math.sin(6.28*n+e)*_+.271*Math.sin(3.19*n+.871*e))/l,v=r.clone().lerp(i,d(c,1-c,p)),y=n*2-1,b=Math.min(1,Math.abs(y)/h)*Math.PI/2,x=Math.max(0,(Math.abs(y)-h)/(1-h)),S=Math.sin(Math.PI*t**(.927+.29*g)),C=(.0015+.0027*g+.0028*S+m*Math.sin(n*6.3+s*2.1))*(1-x),w=u(-.017,.055,Math.min(p,1-p)),T=d(.0136,.0185+C,w),E=v.multiplyScalar(1-.986*x).addScaledVector(a,T*Math.cos(b)),D=Math.sin(b)*(y>0?1:-1),O=d(o-.003,o+.003,x)+D*(.0196*(1-x)+C),k=N(E.x,O,E.z);return k.shade=.78+.26*S,k},{color:[p,.119+g*.25,0],uv:(e,t)=>[e+s*1.3,t*31+s*.86+.54*Math.sin(3.14*e)]})}}return M(t.result())}var I=j(.55,.11,.78).normalize();function L(e){let t=new b(`loose-rush`),n=f(188813),r=(e.seatDepth-e.legThickness)/2;function i(i,a,o,s,c,d,f){let m=N(i/_.breadth,e.seatHeight+.016,r-.021),h=j(m.x-a,0,m.z+o);h.y=p(1,h.x,-h.z)-.74;let g=new l(m,m.clone().add(j(-.85,s,5.86)),h.clone().add(j(.852*a,.054*s,-o*.29)),h),v=e=>c*(.58+.78*u(.09,.53,e))*(1-.81*u(.68,1,e)),y=.745+.34*n()+c*.129,b=7*n(),x=e=>{let t=g.getPoint(e),n=g.getTangent(e),r=I.clone().cross(n).normalize(),i=n.clone().cross(r),a=d+e*13.8,o=u(.09,.32,e)*u(1,.78,e);return t.addScaledVector(r,f*Math.cos(a)*o),t.addScaledVector(i,.68*f*Math.sin(a*2)*o),t},S=Array.from({length:53},(e,t)=>x(t/52)),C=S.map((e,t)=>{let n=t/52,r=S[Math.min(52,t+1)].clone().sub(S[Math.max(0,t-1)]).normalize(),i=I.clone().cross(r).normalize();return i.applyAxisAngle(r,.71*Math.sin(d+9*n)),{across:i,up:r.clone().cross(i)}}),w=(e,t)=>{let n=Math.round(t*52),{across:r,up:i}=C[n],a=v(t),o=e*Math.PI*2;return S[n].clone().addScaledVector(r,a*Math.cos(o)).addScaledVector(i,a*.283*Math.sin(o))},T=t.count;t.surface(8,52,w,{closedU:!0,color:[y,.13,0],uv:(e,t)=>[e*5.86*c+b,t*51+b]});for(let e=T;e<t.count;e++){let n=Math.floor((e-T)/9)/52;t.colors[3*e+2]=.9*Math.sin(Math.PI*n)*u(.91,.73,n)*u(.07,.21,n)}}for(let e=0;e<3;e++)for(let t=0;t<3;t++){let r=t*Math.PI*2/3+e;i(-14.6+e*5.6+(t-1)*1.16,27.6+e*2.13+2*n(),29.4+3.44*e,-7.7+3.16*e,.585+n()*.38,r,2.13)}for(let e=0;e<8;e++)i(-14.8+e*2.29,19.7+n()*16,21.9+15*n(),-5+6*n(),e%2?.227:.49,e*1.84,1.57+2.16*n());return M(t.result())}async function R(e){let t=g.normalize({...g.presetParams(`vincent-chair`),seatStyle:`rush-blender`,wobble:.22,legThickness:.046}),r=e.joinery?.(),i=A(t),a=new n,s=new Map;a.name=`The Harvest / Vincent’s Chair`,a.userData.generator=`vincent-chair`;function c(t,n,r=!0){for(let i of r?[!1,!0]:[!1]){let r=n+i;s.has(r)||s.set(r,O(e,n,i));let c=new o(t,s.get(r));c.name=c.material.name,c.renderOrder=i?-1:0,a.add(c)}}let l=i.joints.map(({at:e,raised:t})=>{let n=N(e.x,e.y,e.z);return t&&(n.y+=6.05),n});for(let e of i.layers)c(P(e,i.bands,l),e.paint,e.paint===`wood`);c(F(t),`rush`,!1),c(L(t),`stalk`);let u=await r;if(u)for(let e of s.values())e.defines.WOOD&&(e.uniforms.timber={value:u});return a.userData.release=()=>{for(let e of s.values())e.dispose();s.clear()},a}export{R as harvestChair};