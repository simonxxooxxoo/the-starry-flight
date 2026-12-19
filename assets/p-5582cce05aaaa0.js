import{Dt as e,En as t,Et as n,an as r,et as i,ln as a,ut as o,yn as s}from"./p-8c5bff9b4fb7d0.js";import{D as c,N as l}from"./p-0ae9b4f1b3930e.js";import{a as u,i as d}from"./p-5cc5527c54383d.js";import{D as f,E as p,O as m}from"./flight-7b3865717110dc.js";import{t as h}from"./p-8b936a0a16b915.js";var g=f+`
attribute float dye;
attribute float bankFoot;
attribute vec3 layoutUV;
varying vec3 scan;
void main(){
  scan=layoutUV;
  vec4 p=modelMatrix*vec4(position,1.);
  paint=qoF(dye);
  #if !defined(NOCTURNE_SKY) && !defined(NOCTURNE_TOWN)
    if(chartHaze>0.){
      float wet;
      p.y=islandLevel(position,p.y,bankPair(bankFoot),wet);
      paint=glazeBank(paint,p.xyz,wet);
    }
  #endif
  if(layoutUV.z<.5) paint=qbZ(paint,p.xyz);
  point=p.xyz;
  #ifdef NOCTURNE_FORUM
    
    
    
    vec4 eye=viewMatrix*p;
    gl_Position=projectionMatrix*eye;
  #else
    gl_Position=projectionMatrix*viewMatrix*p;
  #endif
}`,_=`
uniform sampler2D plaster,rock;


float featherWake(){
  vec2 drift=normalize(cameraPosition.xz-bird.xz+vec2(0.,.001));
  vec2 gap=point.xz-bird.xz;
  float behind=dot(gap,drift);
  float side=abs(dot(gap,vec2(drift.y,-drift.x)));
  float lip=abs(side-.63-.42*max(0.,behind)+.086*sin(4.1*behind+2.*clock));
  return (1.-smoothstep(2.51,4.65,bird.y))*smoothstep(-1.2,.16,behind)
    *(1.-smoothstep(.5,5.2,behind))*(1.-smoothstep(.076,.69,lip));
}
vec3 pigmentRidges(vec3 color,vec2 qbe){
  qbe+=.071*sin(qbe.yx*1.31)+.026*sin(qbe*2.8);
  vec2 t=qbe.yx*vec2(.211,.176);
  vec3 ground=texture2D(plaster,t).rgb;
  vec3 glint=texture2D(plaster,t+vec2(.0021,-.0027)).rgb;
  float k=dot(glint-ground,vec3(.259,.457,.14));
  vec2 grain=texture2D(rock,qbe.yx*vec2(.314,.194)).rg;
  float s=.49*(grain.g-grain.r-.042);
  return color*(1.018+k+s)+vec3(.95,.81,.56)*(.24*max(0.,k)+.034*s);
}`,v=`
  uniform sampler2D forumCast;
  uniform float forumZ,riverX;
  uniform vec4 forumBounds;
  vec3 pavingShade(vec3 c) {
    vec2 p=vec2(point.x-riverX,forumZ-point.z);
    vec2 uv=(p-forumBounds.xy)*forumBounds.zw;
    float mask=texture2D(forumCast,uv).r;
    float span=length(cameraPosition-point)/max(resolution.y,1.);
    float climb=smoothstep(66.,93.,p.y);
    vec3 ink=mix(vec3(.235,.094,.117),vec3(.105,.113,.251),climb);
    return qjQ(c,ink,p*vec2(1.,-1.),2.3,span,mask,.97);
  }`,y=`uniform float riverZ,riverX;
`+d(u),b=f+m+_+`
#ifdef NOCTURNE_RIVER
${y}
#endif
#ifdef NOCTURNE_PAVING
${v}
#endif

#if defined(NOCTURNE_RIVER) || defined(NOCTURNE_GLINT)
  varying vec2 foldLight;
#endif
varying vec3 scan;
uniform sampler2D study, ochre;
uniform float presence;
void main(){
  vec2 uv=scan.xy;
  float part=scan.z;
  vec3 c=paint;
  float alpha=1.;
  if(part<5.5) {
    vec2 st=uv + .15*sin(.61*uv.yx)+.084*cos(.81*uv);
    vec3 t=texture2D(plaster,st*.33).rgb;
    vec3 v=texture2D(ochre,st*vec2(.186,.253)).rgb;
    vec3 indigo=texture2D(rock,st*vec2(.32,.23)).rgb;
    if(part<.5) {
      c*=.38+.86*dot(v,vec3(.26,.56,.18))+.21*t.g;
    } else if(part<1.5) c*=.093+1.25*t.g+.335*v.r;
    else if(part<2.5) c*=.27+1.14*v.g+.375*indigo.b;
    else if(part<3.5) c*=.54+1.24*indigo.g+.11*v.g;
    else if(part<4.5) c*=.57+1.06*indigo.g+.12*v.g;
    else c*=.433+.713*t.g+.229*v.r;
    if(part>5.29 && part<5.33) {
      vec2 aa=max(fwidth(uv),vec2(.004));
      vec2 inner=min(uv,1.-uv)-vec2(.092,.068);
      vec2 pane=smoothstep(-aa*.5,aa*.5,inner);
      vec2 bar=smoothstep(vec2(.042,.026)-aa*.5,vec2(.042,.026)+aa*.5,abs(uv-vec2(.475,.657)));
      c=mix(vec3(.072,.094,.169),c*1.14,pane.x*pane.y*bar.x*bar.y);
    }
  } else {
    float chop=0.;
    float crest=0.;
    if(part>11.5 && part<12.5){
      // Water interrupts the disk with broken lateral ripples. The slow
      // phase rolls the bright point up through the blue underpainting.
      float band=point.z-.16*point.x;
      float wave=band*11.1+1.35*sin(1.33*point.x+.63*point.z+clock*.69)-clock*1.93;
      crest=featherWake();
      chop=sin(wave)+.47*sin(1.79*wave+2.14*point.x+clock*.71);
      float fade=1.-smoothstep(.6,3.3,fwidth(wave));
      chop*=fade;
      #ifdef NOCTURNE_GLINT
        chop+=.45*foldLight.x+.3*foldLight.y;
      #endif
      uv+=vec2(chop*(.00138+.004*crest),.00193*sin(wave*.64)*fade);
    }
    vec3 s=texture2D(study,uv,-.31).rgb;
    if(part<6.5) {
      // An individual paver, its old paint catching the new yellow lamp.
      float l=dot(s,vec3(.29,.59,.12));
      c=paint*(.418+1.29*l)+.48*(s-vec3(l));
    } else if(part<7.5) {
      // At the closest pass the canopy spans a dozen metres. Wrap
      // a smaller patch of the same ridge paint beneath the broad folds.
      vec2 span=point.xz*vec2(.329,.149)+point.zx*vec2(.032,.076);
      span+=.126*sin(span.yx*1.82)+.034*sin(span.yx*8.4);
      vec2 fine=abs(fract(span)*2.-1.);
      vec2 crop=vec2(732.+295.*fine.x,280.+79.*fine.y+22.*fine.x);
      vec3 edge=texture2D(study,vec2(crop.x/1120.,1.-crop.y/885.)).rgb;
      float lift=dot(edge-vec3(.712,.551,.21),vec3(.59,.826,.24));
      c=(s*vec3(1.24,1.13,.748)+paint*.085)*(.94+.51*lift);
      c+=.17*(edge-vec3(edge.g)-vec3(.168,0.,-.326));
    } else if(part<8.5) {
      vec3 v=texture2D(rock,point.xz*vec2(.056,.087)).rgb;
      c=paint*(.735+.78*v.g)+.64*(s-vec3(.118,.149,.169));
      float glints=smoothstep(.29,.55,s.r+v.g*.42);
      c+=vec3(.085,.142,.184)*glints*featherWake();
    } else if(part<9.5) {
      // The impasto crown of the town is fitted to a curved 3-D embankment.
      c=s*vec3(1.19,1.29,1.48)+vec3(.0,.004,.012);
      alpha=smoothstep(.013,.427,paint.g)*smoothstep(.016,.136,paint.r)*presence;
    } else if(part<13.5) {
      vec2 q=2.*paint.rg-1.;
      float l=length(q);
      float a=1.-smoothstep(.64,1.03,l);
      float warm=s.r-.51*s.b-.16*s.g;
      float sun=smoothstep(.029,.194,warm);
      float lamp=paint.b;
      if(part<10.5 || part>=12.5) {
        // Yellow, pink and white facets selected from the Forum's own stars.
        float ink=smoothstep(.245,.537,s.r+.08*s.g);
        c=mix(s*vec3(1.03,1.07,1.12),s*vec3(1.39,1.28,1.09)+vec3(.083,.073,.02),ink);
        alpha=(.39+.61*ink)*a;
      } else {
        c=mix(s*vec3(.99,1.08,1.22),s*vec3(1.22,1.15,.96)+vec3(.046,.035,.0),sun);
        alpha=(.27+.73*sun)*a;
      }
      if(part>11.5) {
        float dd=length((point-bird)*vec3(.95,.4,.68));
        float near=1.-smoothstep(.5,8.3,dd);
        float wake=(1.-smoothstep(.0,11.,dd))*smoothstep(-.08,1.2,point.z-bird.z);
        float ripple=.5+.5*sin(dd*5.-clock*2.3);
        c*=.86+.19*near+.18*ripple*wake;
        if(part<12.5) {
          float breaks=smoothstep(-.81,.43,chop+.12-.41*crest);
          float rising=.5+.5*sin(1.36*clock+point.x*.74+.48*point.z);
          c=mix(c,c*vec3(1.13,1.01,.84),sun)*(.93+.13*rising);
          alpha*=(.35+.65*breaks)*(.69+.18*sun+.28*near+.22*crest);
        }
      }
      c*=lamp;
      alpha*=presence;
    } else if(part<14.5){
      // Narrow vertical marks from the shadow wall above the Forum. Their
      // cool blue streaks cut through the varying wash on each gable.
      float grain=dot(s,vec3(.29,.54,.17));
      c=paint*(.477+1.44*grain)+.182*(s-vec3(grain));
    } else if(part<15.5){
      float grain=dot(s,vec3(.35,.61,.04));
      c=paint*(.354+1.656*grain)+.116*(s-vec3(grain));
    } else if(part<16.5){
      c=s*vec3(1.19,1.18,1.16)*paint+vec3(.008,.012,.022);
    } else {
      float grain=dot(s,vec3(.299,.587,.114));
      c=paint*(.718+.827*grain)+.422*(s-vec3(grain));
    }
  }
  #if defined(NOCTURNE_SKY) || defined(NOCTURNE_TOWN)
    if(part<8.5)alpha*=presence;
    if(alpha<=.002)discard;
    gl_FragColor=vec4(c,alpha);
  #elif defined(NOCTURNE_GLINT)
    if(alpha<=.002)discard;
    gl_FragColor=vec4(c,alpha);
  #else
    c=draggedOil(c,uv,.86);
    c=pigmentRidges(c,part<5.5?uv:vec2(point.x+.63*point.z+.088*point.y,point.y-.342*point.z));
    #ifdef NOCTURNE_PAVING
      c=pavingShade(c);
    #endif
    #ifdef NOCTURNE_RIVER
      // A cobalt-blue return on the back and a broken green lip.
      c*=1.+.154*foldLight.x;
      c+=vec3(.028,.055,.071)*smoothstep(.33,.94,foldLight.x+.33*foldLight.y);
      // Keep the water blue-green even in cold weather.
      c=reflectedKeel(c,vec2(point.x-riverX,riverZ-point.z));
      vec3 river=finish(c);
      gl_FragColor=vec4(mix(river,c,climate.y*.78),1.);
    #else
      gl_FragColor=vec4(finish(c),1.);
    #endif
  #endif
}`;function x(o,s,c,l){let u={...o.s.uniforms,study:{value:s},presence:c,stars:{value:1}};u.riverZ={value:0},u.riverX={value:0};let d={},f=new Set;function p(s,c){if(d[s])return d[s];if(c){let{width:a,height:o,data:s,minX:l,minD:d,spanX:p,spanD:m}=c,h=new i(s,a,o,r);h.magFilter=n,h.minFilter=e,h.generateMipmaps=!0,h.needsUpdate=!0,f.add(h),u.forumCast={value:h},u.forumBounds={value:new t(l,d,1/p,1/m)},u.forumZ={value:0}}let p={paving:`NOCTURNE_PAVING`,sky:`NOCTURNE_SKY`,lights:`NOCTURNE_GLINT`,town:`NOCTURNE_TOWN`,water:`NOCTURNE_RIVER`},m=p[s]?{[p[s]]:1}:{};l===15&&(s===`fixed`||s===`paving`)&&(m.NOCTURNE_FORUM=1);let _=[`sky`,`lights`,`town`].includes(s),v=new a({uniforms:s===`sky`?{...u,presence:u.stars}:u,defines:m,vertexShader:s===`water`?h(g,!0,`ground`):s===`lights`?h(g,!0,`lights`,`layoutUV.z==12.`):g,fragmentShader:b,side:2,transparent:_,depthWrite:!_,toneMapped:!1});v.forceSinglePass=!0,f.add(v);let y=[`town`,`water`,`fixed`,`paving`].includes(s)?S(o.s,s,u):o.s;return y!==o.s&&f.add(y),d[s]={s:y,m:v}}return{get:p,owned:f,uniforms:u}}function S(e,t,n){let r=t===`water`,i=t===`town`,o=r||i,s=r?`
    float qjE=1.-smoothstep(0.,6.,length((point-bird)*vec3(1.,.36,.83)));
    float qjH=.5+.5*sin(.56*point.z+.41*point.x+clock*.94);
    c=pigmentRidges(c,atlas*vec2(4.6,6.2))*(.93+.08*qjH+qjE*(.09+.13*qjH));
    float wake=featherWake();
    float cut=.5+.5*sin(point.z*13.7-point.x*3.71+clock*1.81+3.12*atlas.y);
    vec3 qlX=mix(vec3(.174,.268,.291),vec3(.77,.62,.28),smoothstep(.18,.41,paint.r));
    c+=qlX*wake*(.14+.86*cut*cut);
    float crest=smoothstep(.17,.96,foldLight.x+.32*foldLight.y);
    c*=1.+.153*foldLight.x+.067*foldLight.y;
    c+=mix(vec3(.043,.085,.103),qlX*.29,.37)*crest*(.35+.67*cut);
    c=reflectedKeel(c,vec2(point.x-riverX,riverZ-point.z));
    gl_FragColor=vec4(mix(finish(c),c,.79*climate.y),coverage);
  `:i?`
    float qjH=sin(dot(point.xz-cameraPosition.xz,vec2(.32,.57))+clock*1.12);
    float drift=sin(dot(point.xz-cameraPosition.xz,vec2(1.11,-3.21))-clock*1.65);
    float wet=1.-smoothstep(.1,.28,point.y);
    float dip=wet*smoothstep(.21,.92,-foldLight.x+.31*foldLight.y);
    float light=1.01+.057*qjH+.094*wet*drift+.19*wet*foldLight.x;
    gl_FragColor=vec4(c*light,coverage*presence*(1.-.73*dip));
  `:`
    c=pigmentRidges(c,atlas*vec2(4.6,6.2));
    ${t===`paving`?`c=pavingShade(c);`:``}
    gl_FragColor=vec4(finish(c),coverage);
  `,c=(o?`varying vec2 foldLight;
`:``)+`uniform float presence;
`+e.fragmentShader.replace(`varying vec2 atlas;`,()=>`varying vec2 atlas;
`+_+(t===`paving`?v:r?y:``)).replace(`gl_FragColor=vec4(finish(c),coverage);`,()=>s),l=new a({uniforms:n,vertexShader:o?h(e.vertexShader,!0,i?`lights`:`streak`,i?`anchor.y>.073 && anchor.y<.094`:`true`):e.vertexShader,fragmentShader:c,defines:{...e.defines,...i?{DISTANT_TOWN:1}:{}},side:2,toneMapped:!1,transparent:i,depthWrite:!i,alphaToCoverage:!i&&e.alphaToCoverage});return l.forceSinglePass=!0,l}async function C(e,t){let n=new Worker(new URL(``+new URL(`p-be046d13508303.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise((r,i)=>{n.onmessage=({data:e})=>r(e),n.onerror=e=>i(Error(e.message||`Nocturne worker stopped`)),n.postMessage({id:e,mobile:t})})}finally{n.terminate()}}async function w(e,t,n,r){let i=new o;i.name=e===15?`Place du Forum`:`Le Rhône`,i.userData.solids=[];let a=e===15?`forum`:`quai`,[l,u]=await Promise.allSettled([C(e,n),new s().loadAsync(`./assets/voyage/nocturne/`+a+`.webp`)]);if(u.status===`rejected`)throw u.reason;let d=u.value;if(l.status===`rejected`)throw d.dispose(),l.reason;d.anisotropy=8;let f={value:1},{get:m,owned:h,uniforms:g}=x(t,d,f,e),_=[],v=!1;i.userData.release=()=>{if(!v){v=!0,delete i.userData.reveal;for(let e of _){e.removeFromParent();for(let t of e.children)t.geometry.dispose();e.clear()}for(let e of h)e.dispose();h.clear(),_.length=0,d.dispose()}};try{let n=t.s.uniforms.bird,a,s;for(let{type:e,parts:t,solids:n,cast:c}of l.value){let l=new o;_.push(l),i.add(l),l.name=e,e===`sky`&&(s=l),e===`town`&&(a=l);let u=m(e,c);for(let n of t){let t=p(n,u);e===`sky`&&(t.renderOrder=-3),e===`town`&&(t.renderOrder=n[0]===`m`?-2:-1),l.add(t)}i.userData.solids.push(...n),r&&await r()}let u=!1,d=!1;return i.userData.extent=(t,n,r=!1)=>{d=r,u=!r&&(e===17?t===15:n===17)},i.userData.reveal=t=>{g.riverZ.value=i.position.z,g.riverX.value=i.position.x,g.forumZ&&(g.forumZ.value=i.position.z);let r=i.position.z-n.value.z,o=u&&e===17?c(-94,-48,r):c(-17,8,r);if(f.value=d?c(80,37,Math.abs(n.value.x-i.position.x))*c(0,32,Math.min(r,208-r)):o*c(208,u&&e===15?191:170,r),g.stars.value=u&&e===15?f.value*c(173,123,r):f.value,s.visible=g.stars.value>.001,s.position.copy(t.position).sub(i.position),s.updateMatrix(),a){a.visible=s.visible;let e=t.position.z-i.position.z,n=e-52*c(0,75,e);a.position.set((t.position.x-i.position.x)*.79,0,n),a.updateMatrix()}},i.updateMatrixWorld(!0),i}catch(e){throw i.userData.release(),e}}export{w as passage,l as tracks};