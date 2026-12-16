import{A as e,At as t,B as n,Ht as r,Lt as i,Mt as a,Nt as o,O as s,R as c,Sn as l,St as u,V as d,W as f,Zt as p,_n as m,_t as h,an as g,bn as _,dt as v,et as y,f as b,hn as x,jt as S,mn as C,nn as w,ot as T,q as E,rn as D,rt as O,s as ee,un as te,xn as k}from"./paletteSnap-qFW8KAVv.js";import{F as A,P as ne,i as j,n as re,r as ie,t as ae}from"./flight-CxD10_Le.js";function oe(e){let t=new Float32Array,r=new Float32Array,i=new Map;function a(e){if(i.has(e))return i.get(e);if(t.length<e*4){let n=Math.max(128,2**Math.ceil(Math.log2(e*4)));t=new Float32Array(n),r=new Float32Array(n),r.set([1,1,0,1]);for(let e=4;e<n;e*=2)r.copyWithin(e,0,e)}let a=new n(t.subarray(0,e*4),4),o=new n(t.subarray(0,e),1),s={painterlyTexture:new n(r.subarray(0,e*4),4),painterlyBrush:a,painterlyStroke:a,paintEmission:o,oceanCoupling:o};return i.set(e,s),s}return function(t,n){e?.[n]&&ae(t,e[n]);let{uv:r,position:i,painterlyUv:o}=t.attributes;r&&!o&&t.setAttribute(`painterlyUv`,r);for(let[e,n]of Object.entries(a(i.count)))t.hasAttribute(e)||t.setAttribute(e,n)}}async function se(e,t){let n=0,r=[],i=[],a=new Map;function o(e){let t=e.array;return a.has(t)||(a.set(t,r.length),i.push(n),r.push(t),n+=Math.ceil(t.byteLength/4)*4),a.get(t)}let s=[];for(let n of e){t&&await t();let e=[];for(let{matrix:t,attributes:r,boundingBox:i,index:a,drawRange:s}of n){if([r.position,r.normal,r.uv,a].some(e=>e.isInterleavedBufferAttribute||e.normalized||e.isFloat16BufferAttribute))return;e.push({matrix:t.toArray(),min:i.min.toArray(),max:i.max.toArray(),position:o(r.position),normal:o(r.normal),uv:o(r.uv),stillLife:r.stillLife?o(r.stillLife):null,index:o(a),drawRange:s})}s.push(e)}let c=new ArrayBuffer(n);for(let e=0;e<r.length;e++){t&&e%16==0&&await t();let n=r[e],a=new n.constructor(c,i[e],n.length);a.set(n),r[e]=a}return{packed:c,views:r,batches:s}}async function ce(e,t){let n=e.reduce((e,t)=>e+t.drawRange.count,0),r=e.reduce((e,t)=>e+Math.min(t.attributes.position.count,t.drawRange.count),0),i=new(r>65535?Uint32Array:Uint16Array)(n),a=new Uint32Array(r),o=[],s=0,l=0;for(let{matrix:n,attributes:r,index:c,drawRange:u}of e){t&&await t();let e=n.determinant()<0,d=new Uint32Array(r.position.count);for(let n=0;n<u.count;++n){t&&n&&!(n&2047)&&await t();let r=c.getX(u.start+n);d[r]||(a[s]=r,d[r]=++s);let o=e&&n%3?n%3==1?1:-1:0;i[l+++o]=d[r]-1}o.push(s)}let u={position:new Float32Array(s*3),normal:new Float32Array(s*3),uv:new Float32Array(s*2),woodPoint:new Float32Array(s*3),woodNormal:new Float32Array(s*3),woodBox:new Float32Array(s*4)};e.some(e=>e.attributes.stillLife)&&(u.stillLife=new Uint16Array(s*4));let d=new c,f=new k,p=new k(1e-4,1e-4,1e-4),m=new k,h=new S,g=0;for(let n=0;n<e.length;n++){t&&await t();let{matrix:r,attributes:i,boundingBox:s}=e[n];for(h.getNormalMatrix(r),s.getSize(m).max(p);g<o[n];++g){t&&(g&1023)==1023&&await t();let e=a[g],n=g*3;if(f.fromBufferAttribute(i.position,e).toArray(u.woodPoint,n),f.applyMatrix4(r).toArray(u.position,n),d.expandByPoint(f),f.fromArray(u.woodPoint,n).sub(s.min).divide(m).toArray(u.woodBox,g*4),f.fromBufferAttribute(i.normal,e).toArray(u.woodNormal,n),f.applyNormalMatrix(h).toArray(u.normal,n),u.uv[2*g]=i.uv.getX(e),u.uv[2*g+1]=i.uv.getY(e),i.stillLife){let t=i.stillLife.array;for(let n=0;n<4;n++)u.stillLife[4*g+n]=t[4*e+n]}}}return{data:u,indices:i,min:d.min.toArray(),max:d.max.toArray()}}var le=`vObjectPosition = transformedPosition;`,ue=`vObjectNormal = normalize(transformedNormal);`,de=`return (vObjectPosition - uBoundsMin) / size;`;async function fe(e,t){let n=e.getMaterials();for(let e=0;e<n.length;++e){t&&e%8==0&&await t();let r=n[e];if(!r.vertexShader.includes(le)||!r.vertexShader.includes(ue)||!r.fragmentShader.includes(de))return!1}for(let e=0;e<n.length;++e){t&&e%4==0&&await t();let r=n[e],i=r.customProgramCacheKey();r.customProgramCacheKey=()=>i+`:room-furniture`,r.vertexShader=`
      attribute vec3 woodPoint, woodNormal;
      attribute vec4 woodBox;
      varying vec4 vRoomBox;
    `+r.vertexShader.replace(le,`vObjectPosition = woodPoint; vRoomBox = woodBox;`).replace(ue,`vObjectNormal = normalize(woodNormal);`),r.fragmentShader=`varying vec4 vRoomBox;
`+r.fragmentShader.replace(de,`return vRoomBox.w < .5 ? vRoomBox.xyz : (vObjectPosition - uBoundsMin) / size;`)}let r=[];e.traverse(e=>{e.userData.nprMaterialInstance&&r.push(e.geometry)});for(let e=0;e<r.length;++e){t&&e%32==0&&await t();let n=r[e];n.setAttribute(`woodPoint`,n.attributes.position),n.setAttribute(`woodNormal`,n.attributes.normal),n.setAttribute(`woodBox`,n.attributes.position)}return!0}async function pe(e,t){if(typeof Worker!=`function`)return;let n=await se(e,t);if(!n)return;let r=new Worker(new URL(``+new URL(`RoomBatchWorker-jaducU8O.js`,import.meta.url).href,``+import.meta.url),{type:`module`});try{return await new Promise(e=>{r.onerror=t=>{t.preventDefault(),e(null)},r.onmessageerror=()=>e(null),r.onmessage=({data:t})=>e(t),r.postMessage(n,[n.packed])})}finally{r.terminate()}}function me({data:e,indices:t,min:r,max:i},a,o){let s=new d;for(let[t,r]of Object.entries(e)){let e=t===`uv`?2:t===`woodBox`||t===`stillLife`?4:3;s.setAttribute(t,new n(r,e,t===`stillLife`))}return s.setIndex(new n(t,1)),s.boundingBox=new c(new k().fromArray(r),new k().fromArray(i)),s.boundingSphere=s.boundingBox.getBoundingSphere(new te),a(s),o.prepareGeometry(s),s}async function he(e,t,n,r=[e]){if(!await fe(e,n))return;let i=oe(),a=new Map,s=0;for(let e of r)for(let t of e.children)if(n&&s++%16==0&&await n(),!(!t.isGroup||!t.visible||t.matrixAutoUpdate))for(let n of t.children){if(!n.visible||!n.isMesh||!n.userData.nprMaterialInstance||n.material.transparent||!n.material.depthWrite)continue;let t=n.geometry;if(!t.index||!t.attributes.uv||t.drawRange.count>9e3||!t.drawRange.count)continue;let r=[e.id,n.material.id].join(`/`);a.has(r)||a.set(r,[]),a.get(r).push(n)}n&&await n();let c=[...a.values()].filter(e=>e.length>=3);if(!c.length)return;let l=c.map(e=>e.map(({geometry:e,parent:t})=>({matrix:t.matrix,attributes:e.attributes,index:e.index,boundingBox:e.boundingBox,drawRange:e.drawRange}))),u=await pe(l,n).catch(()=>null);for(let[e,r]of c.entries()){let a=u?.[e]??await ce(l[e],n);n&&await n();let s=me(a,i,r[0].userData.nprMaterialInstance);t.add(s);let c=r[0].material,d=new o(s,c);d.name=`Arles / `+c.name,d.userData.slots=r.map(e=>e.name),r[0].parent.parent.add(d);for(let e of r){let t=e.parent;e.removeFromParent(),t.children.length||t.removeFromParent()}}}async function ge(e,t=fetch,n){let r=await t(`${e}manifest.json`,{signal:n});if(!r.ok)throw Error(`Source manifest failed: ${r.status}`);return r.json()}async function _e(e,t={}){if(![`bedroom`,`harvest`].includes(e))throw RangeError(`Unknown Blender source scene`);let n=t.baseUrl??`./assets/blender-scenes/${e}/`,r=t.fetchImpl??fetch,i=t.manifest??await ge(n,r,t.signal),a=await r(`${n}${i.binary}`,{signal:t.signal});if(!a.ok)throw Error(`Source geometry failed: ${a.status}`);let o=await a.arrayBuffer(),s=new Uint8Array(o,0,Math.min(2,o.byteLength)),c=s[0]===31&&s[1]===139?await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():o;if(c.byteLength!==i.uncompressedBytes)throw Error(`Source geometry size mismatch`);return{manifest:i,binary:c,base:n}}var ve={bed:{color:`#b58d25`,texture:.12,angle:0,length:24},desk:{color:`#c69d56`,texture:.24,angle:90,length:15},"brush 01":{color:`#c4b454`,texture:.22,angle:0,length:17},"brush 01.001":{color:`#bdaa42`,texture:.18,angle:0,length:20},"wall.001":{color:`#c6c9dc`,texture:.025,angle:90,length:30},"wall.002":{color:`#e4e0b9`,texture:.15,angle:8,length:18},door:{color:`#768ec0`,texture:.25,angle:0,length:26},"WINDOWS.001":{color:`#91a0db`,texture:.18,angle:0,length:28},wall:{color:`#304a32`,texture:.45,angle:0,length:25},被子:{color:`#975c35`,texture:.24,angle:0,length:18},tower:{color:`#e3dec0`,texture:.32,angle:0,length:24},窗户玻璃:{color:`#bbc773`,texture:.22,angle:0,length:26},"窗户玻璃.001":{color:`#bbc773`,texture:.22,angle:0,length:26},floor:{color:`#a7a398`,texture:.48,angle:0,length:20},"floor.001":{color:`#a7a398`,texture:.48,angle:0,length:20}};function ye(e,t){let n=ve[t.name];return!n||t.outline?null:(e.base.color=n.color,e.imageTexture.strength=n.texture,e.imageTexture.reliefStrength=Math.min(.14,e.imageTexture.reliefStrength),Object.assign(e.surface,{brushStrokeEnabled:!0,brushStrokeStrength:.48,brushStrokeScale:110,brushStrokeLength:n.length,brushStrokeAngle:n.angle,brushStrokeFlow:.08,colorVariation:.018,fiberStrength:0,rimEnabled:!1}),e.coordinates.surface.rotation.x=-90,Object.assign(e.coordinates.surface.scale,{x:2.6,y:2.6,z:2.6}),n)}var be={"field bg":[`#6d6646`,`#8b845d`,`#a29456`,`#b8a477`],"field bg.001":[`#4f613c`,`#758450`,`#909663`,`#aeae7f`]},xe=e=>e===`harvest-painting-v1`?e:null;function Se(e){let t=be[e.name];return t?{...e,hsv:{hue:.5,saturation:1,value:1},palette:{interpolation:`LINEAR`,elements:t.map((e,n)=>({position:n/(t.length-1),color:[...new E(e).toArray(),1]}))}}:e}var M=e=>new k(...e),N=e=>new E().fromArray(e??[.5,.5,.5,1]);function Ce(){return`
uniform int uSourcePaletteCount;
uniform vec4 uSourcePalette[8];
uniform float uSourcePalettePosition[8];
uniform bool uSourcePaletteConstant;
uniform vec3 uSourceHsv;
uniform vec3 uSourceOutlineLow;
uniform vec3 uSourceOutlineHigh;
uniform bool uSourceMixEnabled;
uniform vec3 uSourceMixConstant;
uniform float uSourceFacingBlend;
uniform vec2 uSourceFacingRange;
uniform int uSourceFacingInterpolation;
uniform vec2 uSourceNoiseRange;
uniform vec4 uSourceMixNoise;
uniform float uSourceNoiseLacunarity;
uniform mat4 uSourceNoiseMapping;
float noise3(vec3 p);
// Only recipes with a Blender surface mix compile it (SOURCE_SURFACE_MIX).
// Inside the full NPR shader, three unrolled nine-octave fbm channels crashed
// Apple's Metal shader compiler, so every source surface failed to draw.
#ifdef SOURCE_SURFACE_MIX
float sourceMixFbm(vec3 p) {
  float sum=0.0,weight=0.0,amplitude=1.0;
  // Octaves past six are finer than a painted dab at any viewing distance.
  for(int octave=0;octave<6;octave++) {
    float octaveWeight=clamp(uSourceMixNoise.y+1.0-float(octave),0.0,1.0);
    if(octaveWeight<=0.0)break;
    sum+=noise3(p)*amplitude*octaveWeight;weight+=amplitude*octaveWeight;
    p*=uSourceNoiseLacunarity;amplitude*=uSourceMixNoise.z;
  }
  return sum/max(weight,.00001);
}
float sourceSurfaceMix(vec3 objectPosition,float normalViewDot) {
  if(!uSourceMixEnabled)return 0.0;
  float blend=clamp(uSourceFacingBlend,0.0,.99999);
  float exponent=blend<.5?2.0*blend:.5/(1.0-blend);
  float facing=1.0-pow(clamp(abs(normalViewDot),0.0,1.0),exponent);
  float edge=clamp((facing-uSourceFacingRange.x)/max(.00001,uSourceFacingRange.y-uSourceFacingRange.x),0.0,1.0);
  if(uSourceFacingInterpolation==1)edge=step(uSourceFacingRange.y,facing);
  else if(uSourceFacingInterpolation==2)edge=edge*edge*(3.0-2.0*edge);
  vec3 p=(uSourceNoiseMapping*vec4(objectPosition,1.0)).xyz*uSourceMixNoise.x;
  p+=(vec3(noise3(p+vec3(13.7,2.3,5.1)),noise3(p+vec3(7.9,17.2,1.3)),noise3(p+vec3(3.4,8.6,19.1)))*2.0-1.0)*uSourceMixNoise.w;
  // The source converts an RGB Noise to a scalar by luminance. Three
  // independent channels weighted .2126/.7152/.0722 keep one channel's mean
  // and .7496 of its spread: one channel narrowed about .5 keeps both, so the
  // source factor/thresholds still cut the same share of dabs.
  float value=.5+(sourceMixFbm(p)-.5)*.7496;
  float noiseMask=clamp((value-uSourceNoiseRange.x)/max(.00001,uSourceNoiseRange.y-uSourceNoiseRange.x),0.0,1.0);
  return edge*(1.0-noiseMask);
}
#else
float sourceSurfaceMix(vec3 objectPosition,float normalViewDot) { return 0.0; }
#endif
vec3 sourceRgbToHsv(vec3 c) {
  vec4 K = vec4(0.0,-1.0/3.0,2.0/3.0,-1.0);
  vec4 p = mix(vec4(c.bg,K.wz),vec4(c.gb,K.xy),step(c.b,c.g));
  vec4 q = mix(vec4(p.xyw,c.r),vec4(c.r,p.yzx),step(p.x,c.r));
  float d=q.x-min(q.w,q.y),e=1e-10;
  return vec3(abs(q.z+(q.w-q.y)/(6.0*d+e)),d/(q.x+e),q.x);
}
vec3 sourceHsvToRgb(vec3 c) {
  vec3 p=abs(fract(c.xxx+vec3(0.0,2.0/3.0,1.0/3.0))*6.0-3.0);
  return c.z*mix(vec3(1.0),clamp(p-1.0,0.0,1.0),c.y);
}
vec3 sourcePigment(vec3 pigment,float luma) {
  vec3 value= uSourcePaletteCount > 0 ? uSourcePalette[0].rgb : pigment;
  for(int i=1;i<8;i++) {
    if(i>=uSourcePaletteCount) break;
    float start=uSourcePalettePosition[i-1], end=uSourcePalettePosition[i];
    float t=uSourcePaletteConstant?step(end,luma):clamp((luma-start)/max(.00001,end-start),0.0,1.0);
    value=mix(value,uSourcePalette[i].rgb,t);
  }
  vec3 hsv=sourceRgbToHsv(max(value,vec3(0.0)));
  hsv.x+=uSourceHsv.x;hsv.y=clamp(hsv.y*uSourceHsv.y,0.0,1.0);hsv.z*=uSourceHsv.z;
  return sourceHsvToRgb(hsv);
}
float sourceUserChannel(float pigment,float luminance,float saturation,float contrast,float brightness) {
  return ((mix(luminance,pigment,saturation)-0.5)*contrast+0.5)*brightness;
}
vec3 sourceUserGrade(vec3 pigment,float saturation,float contrast,float brightness) {
  float luminance=dot(pigment,vec3(.2126,.7152,.0722));
  return vec3(sourceUserChannel(pigment.r,luminance,saturation,contrast,brightness),
    sourceUserChannel(pigment.g,luminance,saturation,contrast,brightness),
    sourceUserChannel(pigment.b,luminance,saturation,contrast,brightness));
}
`}function we(t,n){let r=t.surfaceMaterial,i=r.userData.sourceRecipe;if(!i)return;let a=xe(n),o=a?Se(i):i,s=o.palette?.elements||[],c=o.hsv;if(s.length>8)throw RangeError(`Source pigment ramp exceeds eight supported stops`);Object.assign(r.uniforms,{uSourcePaletteCount:{value:s.length},uSourcePalette:{value:e(8,4,Array.from({length:8},(e,t)=>new l(...s[t]?.color||[0,0,0,1])))},uSourcePalettePosition:{value:new Float32Array(Array.from({length:8},(e,t)=>s[t]?.position||0))},uSourcePaletteConstant:{value:o.palette?.interpolation===`CONSTANT`},uSourceHsv:{value:new k(c?c.hue-.5:0,c?.saturation??1,c?.value??1)}}),r.userData.sourcePaintStudy=a,r.userData.harvestPaintStudy=o!==i}function Te(e,t,n,r={}){let i=ie(`source-${e.name}`,e.name),o=i.material;o.base.color=`#${N(e.color).getHexString()}`,o.base.useVertexColors=!1,o.base.opacity=e.opacity??1,o.base.doubleSided=!e.outline,o.outline.enabled=!1,o.toon.paletteEnabled=!1,o.toon.paletteStrength=0,o.toon.shadowStrength=0,o.toon.worldShadowStrength=r.sceneKind===`bedroom`?.3:1,o.toon.softness=.2,o.toon.ambientContribution=0,o.toon.indirectTint=`#000000`,o.toon.litMultiplier=1,o.surface.grainEnabled=!1,o.surface.paperEnabled=!1,o.surface.rimEnabled=!1,o.surface.matcapEnabled=!1,o.surface.fiberEnabled=!1,o.surface.fiberStrength=0;let s=[`window`,`camera`].includes(e.coordinate),c=s?`object`:[`uv`,`object`,`normal`,`generated`].includes(e.coordinate)?e.coordinate:`uv`,u=e.mapping??{scale:[1,1,1],rotation:[0,0,0],location:[0,0,0]},d=o.coordinates.base,f=s?[.16,.16,.16]:u.scale;d.scale={x:f[0],y:f[1],z:f[2]},d.location={x:u.location[0],y:u.location[1],z:u.location[2]},d.rotation={x:u.rotation[0]*180/Math.PI,y:u.rotation[1]*180/Math.PI,z:u.rotation[2]*180/Math.PI},Object.assign(o.imageTexture,{enabled:!!n,projection:s||e.projection===`box`?`box`:`flat`,strength:1,contrast:1,saturation:1,brightness:1,reliefStrength:Math.min(1,e.relief??0),reliefBlackPoint:e.reliefRange?.[0]??0,reliefWhitePoint:e.reliefRange?.[1]??1,alphaClipEnabled:!!e.alphaClip,alphaCutoff:.18});let m=r.sceneKind===`bedroom`?ye(o,e):null,h=new j({preset:i,geometry:t});h.setNodeGraph({coordinateSources:{base:c,coat:`uv`,surface:m?`generated`:c,hatching:`object`}}),n&&h.setUploadedTexture(n);let g=h.surfaceMaterial,v=e.outlinePalette?.elements||[{color:[.025,.07,.22,1]},{color:[.05,.15,.38,1]}],b=e.surfaceMix,x=b?.noise,S=x?.mapping,C=new a;if(S&&C.compose(M(S.location),new p().setFromEuler(new y(...S.rotation,`XYZ`)),M(S.scale)),Object.assign(g.uniforms,{uSourceOutlineLow:{value:N(v[0].color)},uSourceOutlineHigh:{value:N(v.at(-1).color)},uSourceMixEnabled:{value:!!b},uSourceMixConstant:{value:N(b?.constantColor)},uSourceFacingBlend:{value:b?.facingBlend??.5},uSourceFacingRange:{value:new _(...b?.facingRamp.elements.map(e=>e.position)??[0,1])},uSourceFacingInterpolation:{value:b?.facingRamp.interpolation===`CONSTANT`?1:b?.facingRamp.interpolation===`EASE`?2:0},uSourceNoiseRange:{value:new _(...b?.noiseRamp.elements.map(e=>e.position)??[0,1])},uSourceMixNoise:{value:new l(x?.scale??1,x?.detail??2,x?.roughness??.5,x?.distortion??0)},uSourceNoiseLacunarity:{value:x?.lacunarity??2},uSourceNoiseMapping:{value:C}}),r.sceneKind===`bedroom`&&e.outline){let t=e.name===`OH_Outline_Material`;g.uniforms.uSourceOutlineLow.value.set(t?`#3e421f`:`#283958`),g.uniforms.uSourceOutlineHigh.value.set(t?`#69602f`:`#4d5b80`)}g.name=`BlenderPaint:${e.name}`;let w=/vec3 gradedTexture = mix\(\s*vec3\(uploadedLuma\),\s*uploaded\.rgb,\s*uUploadedTextureSaturation\s*\);\s*gradedTexture = \(gradedTexture - 0\.5\) \* uUploadedTextureContrast \+ 0\.5;\s*gradedTexture \*= uUploadedTextureBrightness;/;if(!w.test(g.fragmentShader))throw Error(`NPR uploaded pigment grading block is missing`);if(g.fragmentShader=g.fragmentShader.replace(`uniform sampler2D uUploadedTexture;`,`uniform sampler2D uUploadedTexture;\n${Ce(e)}`).replace(w,`vec3 gradedTexture = uploaded.rgb;
      gradedTexture = sourcePigment(gradedTexture,uploadedLuma);
      float sourceMixAmount=sourceSurfaceMix(vObjectPosition,dot(normal,viewDirection));
      gradedTexture=mix(gradedTexture,uSourceMixConstant,sourceMixAmount);
      gradedTexture=sourceUserGrade(gradedTexture,uUploadedTextureSaturation,uUploadedTextureContrast,uUploadedTextureBrightness);`).replace(`textureRelief = (clamp((uploadedLuma - uUploadedTextureReliefBlackPoint) / safeReliefRange, 0.0, 1.0) - 0.5) * 2.0;`,`textureRelief = (clamp((uploadedLuma - uUploadedTextureReliefBlackPoint) / safeReliefRange, 0.0, 1.0) - 0.5) * 2.0 * (1.0-sourceMixAmount);`),e.outline){let e=`// SOURCE_BASE_PIGMENT_HOOK`;if(!g.fragmentShader.includes(e))throw Error(`NPR source base pigment hook is missing`);g.fragmentShader=g.fragmentShader.replace(e,`
      float sourceEdgeNoise=.5+.25*sin(vObjectPosition.x*10.0+sin(vObjectPosition.y*8.0))+.25*sin(vObjectPosition.z*13.0+vObjectNormal.x*3.0);
      if(sourceEdgeNoise>.94) discard;
      base=mix(uSourceOutlineLow,uSourceOutlineHigh,sourceEdgeNoise);
    `),g.side=0}return b&&(g.defines={...g.defines,SOURCE_SURFACE_MIX:1}),g.customProgramCacheKey=()=>`blender-source-paint-v7:${e.outline?`hull`:`surface`}${b?`:mix`:``}`,g.userData.sourceRecipe=e,g.userData.sceneKind=r.sceneKind,g.userData.paintStudy=m,we(h,r.paintStudy),h}function Ee(e,t,n={}){let r=Oe(e,t,n),i;do i=r.next();while(!i.done);return i.value}async function De(e,t,n,r){let i=Oe(e,t,n),a=performance.now();for(;;){let e=i.next();if(e.done)return e.value;performance.now()-a>3.5&&(await r(),a=performance.now())}}function*Oe(e,t,r){let i=new T;i.name=`Blender source ${e.kind}`,i.rotation.x=-Math.PI/2;let a=[];for(let i of e.geometries){let e=new d;for(let[r,a]of Object.entries(i.attributes)){let i=a.type===`Uint32`?Uint32Array:Float32Array;if(a.byteOffset<0||a.byteOffset+a.length*4>t.byteLength)throw RangeError(`Invalid Blender geometry buffer range`);let o=new n(new i(t,a.byteOffset,a.length),r===`uv`?2:r===`index`?1:3);r===`index`?e.setIndex(o):e.setAttribute(r,o)}r.prepareGeometry?.(e,a.length),e.boundingBox||e.computeBoundingBox(),e.boundingSphere||e.computeBoundingSphere(),a.push(e),yield}let s=new Map,l=new Set(a),u=[],f=new Map(e.materials.map(e=>[e.name,e])),p=r.textures??new Map,m=new Map;for(let t of e.objects){let n=new T;n.name=t.name,n.userData.sourceObject=t.name,n.userData.sourceScene=e.kind,n.matrixAutoUpdate=!1,n.matrix.set(...t.matrix.flat());let c=a[t.geometry];for(let i of t.groups){let a=t.materials[i.materialIndex]??`Source neutral`,m=f.get(a)??{name:a,color:[.36,.4,.32,1]};s.has(a)||s.set(a,Te(m,c,p.get(m.image),{sceneKind:e.kind,paintStudy:r.paintStudy}));let h=s.get(a),g=new d;for(let[e,t]of Object.entries(c.attributes))g.setAttribute(e,t);g.setIndex(c.index),g.setDrawRange(i.start,i.count),g.boundingBox=c.boundingBox,g.boundingSphere=c.boundingSphere,l.add(g);let _=new o(g,h.surfaceMaterial);_.name=`${t.name} / ${a}`,_.userData.sourceObject=t.name,_.userData.sourceMaterial=a,_.userData.sourceScene=e.kind,_.userData.nprMaterialInstance=h,m.surfaceEnabled===!1&&(_.visible=!1,_.userData.sourceVolume=m.volume,_.userData.volumeOnly=!!m.volumeOnly),h.bindMesh(_),n.add(_),u.push(_),yield}i.add(n),m.set(t.name,n)}i.updateMatrixWorld(!0);let h=!1,g=()=>{h||(h=!0,u.forEach(e=>s.get(e.userData.sourceMaterial)?.releaseMesh(e)),s.forEach(e=>e.dispose()),l.forEach(e=>e.dispose()),r.ownsTextures&&new Set(p.values()).forEach(e=>e.dispose()))},_=new c(M(e.bounds.min),M(e.bounds.max));return i.sourceCamera=structuredClone(e.sourceCamera),i.sourceBounds=_,i.getMaterials=()=>[...s.values()].map(e=>e.surfaceMaterial),i.getMaterialInstances=()=>[...s.values()],i.getSourceObjects=()=>m,i.dispose=g,Object.assign(i.userData,{sourceScene:e.kind,sourceSha256:e.sourceSha256,sourceCamera:i.sourceCamera,sourceBounds:_,sourceManifest:e,materialInstances:[...s.values()],disposeGeneratorResources:g,translation:`Authored full mesh structures, UV/color ramps/image relief and broken source hulls; camera-mapped images use object coordinates, Blender bevel/glass nodes are approximate.`}),i}async function ke(e,t={}){let{manifest:n,binary:r,base:i}=t.payload??await _e(e,t),a=new Map,o=t.textureLoader??new x;try{if(t.loadTextures!==!1){let e=new Map,t=(await Promise.allSettled(n.textures.map(async t=>{e.has(t.file)||e.set(t.file,o.loadAsync(`${i}${t.file}`));let n=await e.get(t.file);n.colorSpace=D,n.wrapS=n.wrapT=w,n.anisotropy=4,n.name=t.sourceImage,a.set(t.name,n)}))).find(e=>e.status===`rejected`);if(t)throw t.reason}if(t.signal?.aborted)throw new DOMException(`Source loading aborted`,`AbortError`);let e={textures:a,ownsTextures:!0,paintStudy:t.paintStudy,prepareGeometry:t.prepareGeometry};return t.yieldFrame?await De(n,r,e,t.yieldFrame):Ee(n,r,e)}catch(e){throw new Set(a.values()).forEach(e=>e.dispose()),e}}var P=(e,n,r,i)=>t.clamp(Number.isFinite(Number(e))?Number(e):n,r,i);function Ae(e,t,n=1){let r=e.getAttribute(`position`),i=new E(t),a=[],o=[];for(let e=0;e<r.count;e++){let t=.84+.18*Math.sin(r.getX(e)*53+Math.sin(r.getY(e)*18+n)*1.8+r.getZ(e)*24);a.push(i.r*t,i.g*t,i.b*t),o.push(t)}return e.setAttribute(`color`,new O(a,3)),e.userData.pigmentShade=o,e}function je(e,t,{rings:n=32,sides:r=40,folds:i=7,depth:a=.08,seed:o=1,twist:s=0}={}){let c=[],l=[],u=[];for(let u=0;u<=n;u++){let d=u/n,f=e(d),[p,m]=t(d);for(let e=0;e<r;e++){let t=e/r*Math.PI*2+s*d,n=1+a*Math.cos(t*i+Math.sin(d*4+o)*.65)*(Math.sin(Math.PI*d)*.6+.4);c.push(f.x+Math.cos(t)*p*n,f.y,f.z+Math.sin(t)*m*n),l.push(e/r,d)}}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=n+r,o=i+r;u.push(n,i,a,i,o,a)}for(let[t,i]of[[0,!1],[n,!0]]){let a=e(t/n),o=c.length/3;c.push(a.x,a.y,a.z),l.push(.5,t/n);for(let e=0;e<r;e++){let n=t*r+e,a=t*r+(e+1)%r;u.push(...i?[o,n,a]:[o,a,n])}}let f=new d;return f.setAttribute(`position`,new O(c,3)),f.setAttribute(`uv`,new O(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function Me(e={}){let n=P(e.length,.62,.16,2.5),r=P(e.shoulderWidth,.3,.12,1.1),i=Math.round(P(e.folds,8,3,18)),a=P(e.drape,.64,0,1),o=P(e.seed,1,0,9999),c=P(e.foldDepth,.2,0,.5),l=P(e.gravity,.75,0,1),u=P(e.sidePull,0,-1,1),d=P(e.forwardDrape,0,-.4,.6),p=P(e.asymmetry,0,0,1),m=P(e.twist,0,-2,2),h=P(e.gather,0,0,1),g=P(e.sleeveLength,1,.3,1.25),_=e.sleeves!==!1,v=[],y=e=>Math.sin(e*2.5+o)*r*.1*a*e,b=e=>new k(y(e)+u*e**1.35,-e*n,Math.sin(e*3.1)*.018*a+d*e**1.7);v.push(je(b,e=>{let n=t.smoothstep(e,0,.13),i=.76+.11*Math.sin(e*4.1);return[r*(.13+.37*n)*i*(1-.45*h*e),.02+.019*Math.sin(Math.PI*e)]},{folds:i,depth:c,seed:o,twist:m}));for(let e of _?[-1,1]:[]){let t=(.65+l*.2)*g*(1-e*p*.18),n=(t,n,i=0)=>b(t).add(new k(e*r*n,0,i)),i=new f([n(.13,.31),n(t*.4,.6-a*.06,.012),n(t*.72,.68-l*.13,.025),n(t,.57-l*.1,.045)]);v.push(je(e=>i.getPoint(e),e=>[r*(.18-.08*e),.033-.016*e],{rings:26,sides:24,folds:5,depth:c,seed:o+e,twist:m*.6}))}let x=s(v);return v.forEach(e=>e.dispose()),Ae(x,e.color||`#456bbb`,o),x.computeBoundingBox(),x.computeBoundingSphere(),x.userData.clothParameters={length:n,shoulderWidth:r,folds:i,drape:a,foldDepth:c,gravity:l,seed:o,sidePull:u,forwardDrape:d,asymmetry:p,twist:m,gather:h,sleeveLength:g,sleeves:_},x}function Ne(e={}){let t=P(e.radius,.17,.06,.6),n=P(e.crownHeight,.075,.02,.3),r=new h([[0,n],[t*.38,n],[t*.54,n*.85],[t*.58,.012],[t*.85,0],[t,-.007],[t,-.016],[t*.56,-.02],[0,-.02]].reverse().map(e=>new _(...e)),56);r.rotateX(Math.PI/2);let i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let n=i.getX(e),r=i.getY(e),a=i.getZ(e),o=Math.hypot(n,r)/t;i.setXYZ(e,n*.92,r,a+Math.sin(Math.atan2(r,n)*3+.7)*t*.1*o*o)}let a=new m(new f([new k(-.02,t*.65,0),new k(-.012,t*1.18,0),new k(.016,t*1.16,0),new k(.027,t*.65,0)]),16,.005,8,!1),o=s([r,a]);return r.dispose(),a.dispose(),o.computeVertexNormals(),Ae(o,e.color||`#c2a24b`,4),o.computeBoundingBox(),o.computeBoundingSphere(),o}var Pe=(e,t,n)=>e+(t-e)*n,Fe=e=>[(e>>16)/255,(e>>8&255)/255,(e&255)/255];function F(e,t=(e,t,n)=>[e,t,n]){let n=[],r=[],i=[],a=[],o=()=>((e=Math.imul(e,1664525)+1013904223)>>>0)/4294967296;function s(e,a,o,s,c,l,u,d){n.push(...t(e,a,o)),r.push(s[0]*d,s[1]*d,s[2]*d),i.push(c,l,u)}function c(e,t){a.push(e,e+t,e+1,e+1,e+t,e+t+1)}function l(e,t,r,i=.2,l=t*.68,u=1,d=1){let p=new f(e.map(([e,t])=>new k(e,t,0))),m=0,h=p.getPoints(Math.max(3,(e.length-1)*3,Math.ceil(e.slice(1).reduce((t,[n,r],i)=>t+Math.hypot(n-e[i][0],r-e[i][1]),0)/.67))),[g,_,v,y]=r.map(Fe),b=t>.225&&l>.095,x=b?8:5,S=n.length/3,C=o()*7.17,w=o()*23;for(let e=0;e<h.length;e++){let n=h[Math.max(0,e-1)],r=h[Math.min(h.length-1,e+1)],f=h[e].x,p=h[e].y,T=e/(h.length-1);m+=n.distanceTo(h[e]);let E=C+m,D=t*Pe(u,d,T)*(.5+.037*Math.sin(E*1.51)+.043*(o()-.5)),O=D/Math.max(1e-4,Math.hypot(r.x-n.x,r.y-n.y)),ee=(n.y-r.y)*O,te=(r.x-n.x)*O,k=.073*Math.sin(E*1.34)+.039*(o()-.5),A=i+D*(.036*Math.sin(1.6*E)+.03*(o()-.5)),ne=1+.046*Math.sin(E*.97)+.054*(o()-.5),j=(e,t,n,r=1,i=e)=>s(f+(e+k)*ee,p+(e+k)*te,A-l*t,n,w+m,C+i*D,0,r*ne);if(j(-1,1,y,.84,-2),j(-1,.08,g,1,-1.1),b?(j(-.82+.09*Math.sin(E*2.1),.02,g),j(-.7+.1*Math.sin(E*2.1),0,_),j(.42+.15*Math.cos(E*1.47),0,_,1.09),j(.65+.08*Math.cos(E*1.77),.014,v,.94+.12*Math.sin(2.26*E))):j(-.21,0,_),j(1,.11,b?_:v),j(1,1,y,.92,2),e){let t=S+(e-1)*x;for(let e=0;e<x-1;e++)c(t+e,x);a.push(t,t+x-1,t+x,t+x,t+x-1,t+2*x-1)}}for(let e of[S,S+x*(h.length-1)])for(let t=1;t<x-1;t++)a.push(e,e+t,e+t+1)}function u(e,t,n,r,i=n){l(e,t,[n,n,i,n],r,Math.min(.074,t*.29),.23,.1)}function p(e,t,r=6,i=9){let[a,l,u]=e.map(Fe),d=n.length/3,f=o()*13.6;for(let e=0;e<=r;e++){let n=e/r,p=.52+.46*Math.sin(10.31*n+f),m=.92+.15*o();for(let h=0;h<=i;h++){let g=h/i,[_,v,y]=t(n,g);s(_,v,y,a.map((e,t)=>Pe(Pe(e,l[t],.14+.57*g+.15*p),u[t],.36*p*p)),v+f+_*.056,_-.041*v,1,m*(.965+.073*o())),e<r&&h<i&&c(d+e*(i+1)+h,i+1)}}}let m=[],h=e=>(...t)=>m.push(()=>e(...t));async function g(e){for(let t=0;t<m.length;t++)e&&t%4==0&&await e(),m[t]();e&&await e();let t=new d;return t.setAttribute(`position`,new O(n,3)),t.setAttribute(`color`,new O(r,3)),t.setAttribute(`grain`,new O(i,3)),t.setIndex(a),t.computeBoundingBox(),t.computeBoundingSphere(),t}return{bar:h(l),dab:h(u),pane:h(p),geometry:g}}function Ie(e,t){return new g({name:`Arles / enamels`,side:2,vertexColors:!0,uniforms:e,toneMapped:!1,vertexShader:`
      attribute vec3 grain;
      varying vec3 mark, hue;
      void main(){
        mark=grain;
        hue=color;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:t+`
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
      }`})}var Le=[1120051,2434625,4350329,2303805],I=[1579579,3160426,5993380,2107209],Re=[5780508,13997878,16768883,9986343],L=[7758140,15124069,16777135,13012026],R=[1057057,1593662,7971665,1520187],z=[4342116,14204092,16772818,9863060],B=[2501193,9672861,15065022,6316407],V=[3292262,7578254,13294256,5330042],H=[499e4,11814692,15898695,7550772],ze=[1253435,2701673,2444907],Be=[593448,1382227,2377057],U=(e,t,n,r,i=0,a=Math.PI,o=12)=>Array.from({length:o+1},(s,c)=>{let l=i+(a-i)*c/o;return[e+n*Math.cos(l),t+r*Math.sin(l)]}),Ve=(e,t,n)=>[e+.051*t+.072*Math.sin(e+t*.84),t-.064*e+.093*Math.cos(e*.77-t*.21),n+.13*Math.sin(e*.81+t*.26)];function He(){let e=F(731,(e,t,n)=>[e-.059*t-.112*Math.cos(t),t+.044*e+.08*Math.sin(t+e),n+.027*t*e]),{pane:t,bar:n,dab:r}=e;t(Be,(e,t)=>[(e-.5)*6.44,-5.6+t*(7.52+3.51*Math.sin(Math.acos(2*e-1))),-.26],22,10);for(let[e,t,r,i]of[[.09,.91,Re,.11],[0,.62,L,.29],[-.42,.46,R,.43]]){let a=3.52+e;n(U(0,1.86,a,3.91+e),t,r,i);for(let e of[-1,1])n([[a*e,1.89],[e*a,-1],[e*(a+.14),-5.9]],t,r,i+.024)}for(let[e,t]of[[.72,.21],[1.52,.29],[2.56,.23]])n([[.08,1.91],[3.08*Math.cos(e),1.9+3.53*Math.sin(e)]],t,R,.35);for(let e of[1.88,-.67,-3.1])n([[-3.13,e],[.2,e+.04],[3.09,e-.04]],e>0?.45:.24,R,.49);n([[-.05,-5.69],[-.14,-2],[.08,1.86]],.32,R,.49),n([[-3.8,-5.55],[3.8,-5.64]],.59,Re,.37,.7),n([[-4.32,-6.02],[-1.3,-5.92],[4.25,-6.11]],.52,L,.8,1.42);for(let e of[-1,1]){for(let t of[-5.1,-2.28,.4,1.85])n([[3.18*e,t],[4.03*e,t-.07]],t>1?.47:.23,L,.42);r([[e*3.59,-4.4],[e*3.55,-2.1],[e*3.5,-.85]],.13,16770959,.46),r([[e*2.84,2.27],[e*2.16,2.74]],.11,6070920,.08)}return n([[-.53,5.64],[-.59,6.39],[.29,6.46],[.5,5.64]],.39,L,.58),e}function Ue(){let e=F(835,(e,t,n)=>[e+.84*Math.sin(.32*t+.18)-.082*t,t+.18*Math.cos(.77*e+.65)+.015*t*e,n-.21*Math.cos(e*.73+.5*t)]),{bar:t,pane:n,dab:r}=e;n([1645649,2501243,2375323],(e,t)=>{let n=7.2*(e-.5);return[n,-7.24+(10.62+4.77*(1-Math.abs(n/3.6)**1.62))*t,-.275]},18,11);for(let e of[-1,1]){for(let[n,r,i,a,o]of[[3.91,8.83,1.02,I,.05],[3.71,8.42,.77,B,.26],[3.36,7.82,.24,Le,.49]])t([[e*n,-7.28],[e*n,-2.55],[e*n,2.99],[e*n*.9,4.46],[e*n*.58,6.36],[0,r]],i,a,o,.86);t([[e*3.46,1.3],[e*1.81,4.13],[e*.23,1.32]],.36,B,.51),t([[e*1.81,-7.08],[e*1.72,-1],[e*1.76,4.01]],.205,B,.41);for(let n of[-6,-3.51,-1.14,1.54])t([[3.52*e,n],[1.12*e,n-.13],[0,n-.06]],.151,Le,.115);for(let n of[-.52,1.57,3.67])t(U(1.4*e+.52*Math.cos(n),4.93+.63*Math.sin(n),.51,.61,n-1.83,n+1.83,7),.235,B,.5);for(let t of[-6.86,-2.74,.72,3.55])r([[e*4.08,t],[e*3.47,t+.08]],.17,4408414,.49);r([[e*3.81,-5.88],[e*3.72,-3.16],[e*3.64,-1.14]],.2,15392439,.5)}return t([[0,-7.24],[-.06,-1.23],[0,3.62],[.15,5.72]],.38,B,.39),t(U(.05,6.59,.68,.78,0,Math.PI*2),.24,B,.52),t([[-4.26,-7.04],[0,-7.29],[4.24,-6.92]],.73,B,.62,1.11),t([[-4.56,-7.71],[.31,-7.91],[4.46,-7.57]],.72,I,.73,1.31),e}function We(){let e=F(416,Ve),{pane:t,bar:n,dab:r}=e;t(ze,(e,t)=>[5.82*(e-.5),-4.1+8.16*t,-.28]);for(let e of[-1,1]){n([[e*3,-4.42],[e*2.99,.6],[e*3.17,4.48]],.76,z,.15);let t=e===1?2.26:3.41;for(let r=0;r<13;r++){let i=-3.87+r*.634;n([[e*3.28,i],[e*(3.38+t*.52),i-.12],[e*(3.28+t),i-.25*e]],.68,r%3==0?[4473705,7900821,12041146,6053239]:V,r*.014+.14,.46)}for(let r of[3.32,3.3+t])n([[e*r,-4.31],[e*(r+.11),4.22]],.43,V,.42);for(let r of[-4.19,4.11])n([[3.2*e,r],[(3.54+t)*e,r-.25*e]],.4,V,.51);r([[e*2.49,2.8],[e*2.45,1.96]],.095,8623553,.04)}for(let e of[-4.17,4.26])n([[-3.51,e],[-.61,e+.11],[3.71,e]],.86,z,.45);for(let e of[-1.38,1.36])n([[-2.93,e],[3,e+.05]],.39,z,.21);n([[-.07,-4.11],[.1,-.15],[0,4.14]],.42,z,.27),n([[-3.88,-4.21],[.4,-4.34],[3.64,-4.16]],.39,B,.94,1.62),n([[-3.13,-3.31],[-1.31,-3.55],[.68,-3.46]],1.45,H,1.25),n([[-3.48,-2.66],[.97,-2.84]],.38,H,1.5);let i=[2510902,6584368,1523265,9411382,9541457,13290081];for(let e=0;e<31;e++){let t=-3.23+4.21*(e*.382%1),n=-2.81+.87*Math.sin(2.31*e),a=.62*Math.cos(e*4),o=.63*Math.sin(e*4),s=1.53+e*.013;r([[t-a,n-.41],[t+.19,n+.06],[t+a,n+o]],.85,i[e%4],s),r([[t-.54*a,n-.34],[t+.18,n+.12],[t+a,n+o]],.31,i[3+e%3],s+.024)}for(let[e,t,n,i]of[[-3.1,-1.55,.54,1],[-2.23,-1.01,.57,0],[-1.21,-2.14,.49,1],[-.66,-1.26,.68,1],[.37,-1.61,.46,0],[1.27,-2.71,.53,1],[-3.17,-3.34,.43,0],[-2.43,-2.51,.33,1],[-.26,-3.07,.34,0]]){let a=i?[10760476,14434337,14773040,16749396]:[9732954,16768669,16773053,16775908];r([[e*.81,-2.98],[e-.22,t-.41],[e,t]],.17,8557120,1.97);for(let i=0;i<9;i++){let o=2.41*i,s=n*Math.cos(o),c=n*Math.sin(o);r([[e,t],[e+.51*s-.24*c,t+.54*c],[e+s,t+c]],n*(.85+.19*Math.cos(i)),a[c<-.17?0:1+i%3],2.02+.016*i)}r([[e-.22,t-.06],[e-.08,t+.12],[e+.24,t+.17]],.23,16764483,2.19)}return e}function Ge(){let e=F(142,Ve),{pane:t,bar:n,dab:r}=e;t([14186289,16174426,13200195],(e,t)=>[(e-.5)*6,-3.05+t*6.36,-.11]),t([8694461,14276031,8754606],(e,t)=>[(e-.5)*7,2.7+(3.5-.34*e)*t*(1-Math.abs(e*2-1)),-.08]);for(let e of[-1,1]){n([[e*3.26,-3.62],[e*3.09,1.11],[e*3.11,3.21]],.72,I,.36),n([[e*5.12,1.7],[e*2.64,4.28],[.13,6.56]],1.6,H,.36,1.49),n([[e*5.63,1.53],[e*2.74,4.36],[-.22*e,6.91]],.67,H,.85,1.33),n([[e*4.81,1.07],[.08,5.8]],.43,I,.58);for(let t=1;t<=5;t++){let n=t*.93;r([[e*(n+.6),6.75-n],[e*(n-.49),6.26-n]],.32,7550007,.92)}r([[e*2.47,-2.28],[e*2.46,-.92]],.21,16771232,.31)}return n([[-3.48,2.79],[.29,2.89],[3.57,2.66]],.72,I,.31),n([[-.2,-3.29],[.06,1.25],[.02,2.78]],.51,I,.46),n([[-3,-.35],[3.2,-.29]],.45,I,.35),n([[-3.69,-3.45],[0,-3.24],[3.89,-3.31]],.92,I,.61,1.32),n([[-4.02,-3.09],[-.55,-2.87],[3.78,-2.94]],.31,z,.8),e}var W=[[He,`Yellow house`,-21.7,31.4,144,1.13,.39,-.23,-.101],[We,`Auvers shutters`,17.42,27.86,151,1.29,-.37,.16,.077],[Ue,`Auvers lancet`,-28.2,13.65,174,1.37,.61,.23,.063],[Ge,`Saintes dormer`,17.55,12.38,184,1.23,-.58,-.25,-.091]],G=[858923,1198126,7510099,1649719],K=[464421,930344,2975043,1122094],Ke=[1582917,6453936,12244698,3425899],q=[3360084,13949875,16772256,8627363],qe=[4533024,12617512,16768878,7950373];function Je(e,t,n){let r=e/12.3,i=t/14.45;return[e+.47*i-.37*Math.sin(3.71*i+.12)+.32*r*Math.sin(4.2*i-.8),t+.76*Math.sin(2.96*r-.84*i)+r*(.94*i-.62)+.41*i*Math.cos(3.9*r),n+.82*r*i-.53*Math.cos(3.43*r)+.16*i*i]}function Ye(){let e=F(839,Je),{bar:t,dab:n}=e;for(let e of[-1,1]){let r=12.28*e,i=e*14.49;t([[r*1.06,-15.22],[r*1.06,15.3]],2.15,Ke,.29,2.47),t([[r,-14.48],[r,14.52]],1.04,K,.65,2.18),t([[-13.7,i],[13.67,i]],1.76,Ke,.52,2.11),t([[-12.53,i*.972],[12.47,i*.972]],.85,G,.81,1.75),t([[r*1.101,-15.36],[r*1.104,.17],[r*1.09,15.29]],.48,q,.65,.68);for(let n of[-10.84,9.28])t([[r-e*.24,n],[r*1.05,n+.054]],.63,K,1.58,2.65),t([[r,n-.92],[r,n+.95]],.462,qe,1.69,1.29);n([[r*1.034,14],[r*1.049,9.2],[r*1.031,3.7]],.22,9944508,.83),n([[r*1.091,-2],[r*1.083,-6.75],[r*1.106,-14.15]],.23,16770211,.91)}return t([[-14.41,15.37],[-.3,15.47],[13.77,15.14]],.56,q,.74,.95),t([[-14.22,-15.37],[-2.23,-15.31],[14.41,-15.21]],1.04,Ke,2.17,4.07),t([[-14.67,-14.52],[1.03,-14.63],[14.69,-14.48]],1.26,q,2.67,4.74),t([[-14.62,-14.89],[.36,-14.79],[14.58,-14.88]],.19,K,2.77,.13),n([[-11.72,-14.21],[-2.61,-14.36],[4.59,-14.29]],.24,16773810,2.88),n([[6.17,-14.41],[11.81,-14.42]],.17,16177537,2.84),e}function Xe(e){let t=F(e>0?733:318,(t,n,r)=>{let i=t/11.57,a=n/13.8,[o,s]=Je(12.28*e,n,0);return[-e*t+o-12.28*e+i*(.43*Math.sin(a*3.7+e)+.49*e*a),s+i*(.73*e+.79*a+.47*Math.sin(.62+t*.38)),r+.62*i*Math.sin(a*2.92+.29*e)+e*.69*a+.22*Math.sin(i*4.66)]}),{bar:n,dab:r,pane:i}=t,a=[[-13.46,-13.54],[-4.62,-5.27+.44*e],[4.57,5.31-.51*e],[13.38,13.51]],o=e>0?[[9017171,14081684,14924105],[8491867,15067297,16773034],[6915166,13228936,15911774]]:[[9547112,15067283,16768896],[11713890,14213784,16370777],[10466655,14606993,15398327]];for(let t=0;t<3;t++){let[n,s]=a[t],[c,l]=a[t+1];i(o[t],(e,t)=>[e*11.56,(n+(s-n)*e)*(1-t)+(c+(l-c)*e)*t,-.078],18,13);for(let i=0;i<16;i++){let a=.69+(i*3.732+t*2.37+10+e*1.31)%10.11,o=n+.95+(i*4.809+8.64+e*1.35+t*1.13)%3.71,s=.13*Math.cos(i)+.073*e,c=[15724980,15190373,9741915,16772502,7573080,15261573][(i+t)%6];r([[a,o],[a+s,o+1.71],[a-.083+s,o+3.71+.79*Math.sin(i)]],i%5==0?.47:.213,c,-.01+i*.004)}r([[1.43,n+.53],[5.87,n+.54],[9.77,s+.5]],.28,16770969,.132)}for(let[e,[t,i]]of a.entries())n([[-.19,t],[5.7,(t+i)*.5+.036],[11.83,i]],e%3==0?1.19:.78,G,.38,.81),r([[.67,t-.12],[4.43,(t+i)*.5-.21],[8.73,i-.1]],.181,4555354,.49);n([[0,-13.89],[.18,-2.86],[-.07,13.74]],1.05,G,.53,.87),n([[11.68,-14.12],[11.52,-2.7],[11.66,13.95]],1.16,K,.63,1.25),n([[11.37,-13.94],[11.28,.48],[11.37,13.85]],.49,G,.722,.41);for(let e of[-12.1,-2.71,6.29])r([[11.61,e],[11.55,e+2.68],[11.69,e+6.83]],.21,3232854,.82),r([[.091,e-.16],[.083,e+4.54]],.14,8100419,.65);if(n([[11.54,-1.61],[11.62,.73]],.58,qe,.98,.54),e<0)n([[11.57,-.43],[10.94,-.36],[10.22,.04],[9.94,-.41],[10.13,-1.06]],.34,qe,1.31,.52),r([[10.12,.1],[10.73,-.16],[11.3,-.31]],.12,16768886,1.41);else for(let e of[-.85,.16])n([[11.37,e],[12.26,e+.12]],.36,K,1.2);return t}async function Ze(e){let t=[];for(let n of[Ye,()=>Xe(-1),()=>Xe(1),...W.map(e=>e[0])])e&&await e(),t.push(ne(await n().geometry(e)));return t}function Qe(e,n,r,i,a){let s=Ie(n,r),c=0;function l(e){let t=A(a[c++]);i.add(t);let n=new o(t,s);return n.name=`Arles / `+e,n}let u=new T,d=l(`Window`);i.add(s),u.name=`Arles / Open air`,u.rotation.y=-Math.PI/2,d.position.set(-4.2,24.2,-164);let f=[-1,1].map(e=>{let t=l(e<0?`West casement`:`East casement`);return t.position.set(12.28*e,0,1.03),d.add(t),t});u.add(d);let p=W.map(([,e])=>l(e));u.add(...p),e.add(u);function m(e,n){if(u.visible=n>-14&&n<202,!u.visible)return;let r=t.smoothstep(n,77,141);d.rotation.z=.123*Math.sin(e*.19)*(1-r),d.updateMatrix(),f[0].rotation.y=-.59-.554*r+.019*Math.sin(e*.53),f[1].rotation.y=.45+.744*t.smoothstep(n,87,146)+.019*Math.cos(e*.47);for(let e of f)e.updateMatrix();for(let t=0;t<W.length;t++){let[,,n,r,i,a,o,s,c]=W[t],l=e*c+t*1.41,u=p[t];u.position.set(n+.49*Math.sin(l),r+.87*Math.sin(1.88*l),-i),u.rotation.set(.123*Math.cos(l),o+.173*Math.sin(l),s+e*c,`YXZ`),u.scale.setScalar(a),u.updateMatrix()}}return m(0,95),m}async function $e(e,t){let n=await Ze(t),{paintedAccessories:r}=ee(1.8/e.position[1]),i=[];for(let e of r){let n=e.kind===`hanging-straw-hat`;if(!n&&e.kind!==`hanging-cloth`)continue;t&&await t();let r={...e.params,color:e.color},a=n?Ne(r):Me(r);i.push({item:e,surface:ne(a),userData:a.userData})}return{panels:n,coats:i}}var et=e=>e.name===`LiveTexture`,tt=(e,t)=>et(t)?e.replace(/blender-scenes\/bedroom\/$/,`painting-references/vg-yellow-house-arles.webp`):e+t.file;function nt(e){let t=e.get(`平面.039`),n=t.children[0].geometry;n.boundingBox||n.computeBoundingBox();let{min:r,max:i}=n.boundingBox,a=4512/3500*(i.x-r.x)/(i.y-r.y);for(let n of[e.get(`平面.038`),t])for(let e=4;e<=6;e++)n.matrix.elements[e]*=a}function rt(e){e.roomMapping.value.set(0,-1,0,1,-1,0,0,1,0,0,1,0,0,0,0,1),e.uSourceHsv.value.set(0,1,1),e.uUploadedTextureStrength.value=1}var it=[13,10,32,14,13,9.2],at=[.39,-.235];async function ot(e,t){let r=new k;for(let i=0;i<it.length;i++){let{pivot:a}=e[i],o=it[i];for(let e of a.children){if(!e.isGroup)continue;let s=new Map;for(let c of e.children){if(!c.userData.nprMaterialInstance)continue;let l=c.geometry,u=l.attributes.position;if(!s.has(u)){let c=new n(new Uint16Array(u.count*4),4,!0),l=e.name.startsWith(`球体.`)?Number(e.name.slice(3)):0,d=e.name.startsWith(`水杯`)||l===3||l===4||e.name===`玻璃花瓶`||/^立方体\.08[12]$/.test(e.name),f=/^平面\.(03[67]|040)$/.test(e.name),p=(1+i)*32+(d?26:f?27:l>=6&&l<=25?l:0),m=c.array,h=p*257;for(let n=0;n<u.count;n+=2048){t&&await t();let i=Math.min(n+2048,u.count);for(let t=n;t<i;t++)r.fromBufferAttribute(u,t).applyMatrix4(e.matrix).add(a.position),m[t*4]=Math.round((.5+r.x/o)*65535),m[t*4+1]=Math.round((.5+r.y/o)*65535),m[t*4+2]=Math.round((.5+r.z/32)*65535),m[t*4+3]=h}s.set(u,c)}l.setAttribute(`stillLife`,s.get(u))}}}}var st=`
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
  const float spans[6]=float[6](${it.map(e=>Number.isInteger(e)?e+`.`:e).join(`,`)});
  float span=spans[i];
  vec3 p=(vRest.xyz-.5)*vec3(span,span,32.);
  vec2 corner=vec2(i%3,i/3);
  vec2 block=vec2(1./3.,.5);
  vec2 south=vRest.xy;
  vec2 north=south+vec2(${at})*p.z/span;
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
`,ct=`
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
  }`,lt=`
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
  ${st}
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
  }`;function ut(e,t){let n=e.fragmentShader,r=n.indexOf(`vec3 sourceRgbToHsv(`),i=n.indexOf(`float sourceUserChannel(`,r);if(r<0||i<0)throw Error(`Missing Lab surface palette`);let a=n.slice(r,i);e.defaultAttributeValues.stillLife=[0,0,0,0],e.vertexShader=ct,e.fragmentShader=t+lt.replace(`  vec3 timberPoint()`,()=>a+`  vec3 timberPoint()`),e.customProgramCacheKey=()=>`arles-impasto`}var dt={"Flower chair":[-11.85,11.8,38,1.37,8.25,8,9.05,9],Planter:[16.5,5.57,26,1.61,9.6,9.32,5.44,9.9],Bed:[26.88,13.4,74,1.44,20.55,20.44,11.56,12.65],Dresser:[-15.34,13.4,65,1.38,9.56,9.34,10.4,9.56],"Pipe chair":[10.48,19.1,105,1.37,9.42,9.23,8.94,10],Apples:[-20.15,13.25,129,1.69,7.86,7.55,6.85,8.46],Coats:[-27.32,24.6,92.8,1.48,16.42,16.29,11.04,4.94],Portrait:[13.38,22.3,47,1.56,5.88,2.93,6.35,6.35],Landscape:[-13.68,31.14,71,1.41,7.36,3.68,7.72,7.72],One:[-25.65,19.5,46,1.58,5.6,3.42,6.12,6.12],Two:[19.3,19.6,127,1.83,6.84,3.78,7.28,7.28],Self:[-18,24.96,115,1.35,5.89,2.96,6.18,6.18],Sunflowers:[17.78,33.34,81,1.92,7.17,7,8.28,8.01],Canvas:[11.6,7.1,141,1.19,9.28,4.58,9.76,9.76]},J=(e,t,n=t)=>Array.from({length:n-t+1},(n,r)=>e+`.`+String(t+r).padStart(3,`0`)),Y=(e,t)=>J(`立方体`,e,t),X=(e,t)=>J(`平面`,e,t),Z=(e,t)=>J(`贝塞尔曲线`,e,t),Q=(e,t)=>J(`球体`,e,t),$=Math.PI/2,ft=[.115,-.092,-.064,.079,-.128,.108,-.073,.069,-.081,-.106,.084,.094,-.071,-.061],pt=[[`Flower chair`,[3,6.2,5.1],[-.48,-.2,.12],[...Y(22,36),`chair`,...X(8),`玻璃花瓶`,...Q(1),...Z(1),...Z(3),`Arles / Hyacinths`]],[`Planter`,[-23.5,21.6,1.5],[.63,.26,.155],[...Y(62),...X(26),...Z(4,10),`Arles / blue flower.001`]],[`Bed`,[-7.7,-4.06,5.3],[-.18,.163,.048],[...Y(37,48),...X(21,23)]],[`Dresser`,[3,16.9,6.1],[.386,-.118,-.08],[...Y(6),...Y(60),`desk`,...X(36,37),`水杯`,`水杯.001`,...Q(2,11),...Y(81,82)]],[`Pipe chair`,[-14.2,18,5.3],[1.03,.301,-.22],[...Y(7,17),...Y(19,21),...Y(50),`chair.001`,...X(3),...X(35),`烟丝`,...Q(26),`贝塞尔曲线`,...Z(11)]],[`Apples`,[-29.7,21.4,1.3],[-.88,.544,.08],[...Y(64),...X(40),...Q(12,25)]],[`Coats`,[10,-4,13],[.52,.08,-.08],[...Y(3,4),...Y(52,54),`bedroom-blue-coat`,`bedroom-blue-jacket`,`bedroom-ultramarine-cloth`,`bedroom-ochre-hat`]],[`Portrait`,[10,21,17],[-.36,.227,.06],X(9,10)],[`Landscape`,[10,-3,19],[.27,-.21,-.014],X(11,12)],[`One`,[-5,-11,14],[$+.46,.24,.01],X(13,14)],[`Two`,[-14,-11,14],[$-.36,-.19,-.11],X(15,16)],[`Self`,[-5,-11,20.4],[$+.29,.16,.24],X(17,18)],[`Sunflowers`,[-14,-11,20.4],[$-.76,-.165,-.12],X(19,20)],[`Canvas`,[-25,24,16.21],[-$-.36,-.25,.12],X(38,39)]];function mt(e,t,n){let r=e.attributes.position,i=e.index.array,a=e.drawRange.start+e.drawRange.count,o=[],s=new Map,c=new Uint32Array(r.count),l=e=>{if(c[e])return c[e]-1;let n=Math.round(t*r.getX(e))+Math.round(t*r.getY(e))*256+Math.round(t*r.getZ(e))*65536;return s.has(n)||s.set(n,e),c[e]=s.get(n)+1,c[e]-1},u=e.drawRange.start;function d(){let t=n?Math.min(u+6144,a):a;for(;u<t;u+=3){let e=l(i[u]),t=l(i[u+1]),n=l(i[u+2]);e!==t&&t!==n&&n!==e&&o.push(e,t,n)}if(u<a)return Promise.resolve(n()).then(d);e.setIndex(o),e.setDrawRange(0,o.length)}return d()}var ht=new Map([[X(36)[0],[0,0,-.025]],[X(37)[0],[0,0,-.051]],[`水杯`,[0,0,-.211]],[Q(2)[0],[0,0,-.211]],[`水杯.001`,[0,0,-.065]],[Q(5)[0],[0,0,-.065]],[Q(4)[0],[0,0,-.04]],[Q(6)[0],[0,0,-.209]],[Q(7)[0],[0,0,-.144]],[Q(8)[0],[0,0,-.151]],[Q(9)[0],[0,0,-.11]],[Q(10)[0],[4.576,.913,.673]],[Q(11)[0],[0,0,-.324]],[Y(81)[0],[0,0,-.226]],[Y(82)[0],[0,0,-.118]],[`烟丝`,[0,0,-.064]],[Z(11)[0],[-.021,.016,-.012]],[Q(12)[0],[0,0,.075]],[Q(15)[0],[0,0,.202]],[Q(19)[0],[0,0,.24]],[Q(14)[0],[0,0,.396]],[X(40)[0],[.1,.024,-.016]],[Q(16)[0],[0,0,-.046]],[Q(22)[0],[0,0,-.046]],[Q(24)[0],[4.609,3.26,2.325]],[Q(25)[0],[1.008,3.016,2.567]]]);function gt(e){let t=new Map(e.children.map(e=>[e.name,e])),n=[];e.clear();for(let[r,i,a,o]of pt){let[s,c,l,u]=dt[r],d=new T,f=new T;d.name=`Arles / `+r,f.position.fromArray(i).negate(),f.name=`Furniture / `+r;for(let e of o){let n=t.get(e);if(!n)throw Error(`Missing bedroom object `+e);let i=ht.get(e);if(i){let e=n.matrix.elements;e[12]+=i[0],e[13]+=i[1],e[14]+=i[2]}if(r===`Pipe chair`&&/^立方体\.(013|014|019|050)$/.test(e)){let t=e.endsWith(`019`)||e.endsWith(`050`)?1.074:1.038;for(let e=0;e<3;e++)n.matrix.elements[e]*=t}f.add(n)}d.add(f),e.add(d),d.scale.setScalar(u);let p=n.length>=7?f.children.at(-1):null,m=p&&new k().fromBufferAttribute(p.children[0].geometry.attributes.normal,0).applyNormalMatrix(new S().getNormalMatrix(p.matrix));n.push({mount:d,pivot:f,scale:u,point:[l,-s,c],angles:a,normal:m})}function r(e){for(let t=0;t<n.length;t++){let{mount:r,point:[i,a,o],angles:[s,c,l],normal:u}=n[t],d=t===2?.28:t===3?.53:t===1?.78:1,f=e*(.34+t%5*.026)*(.51+.49*d)+t*2.45,p=Math.sin(f)*d,m=Math.cos(.87*f)*d;r.position.set(i,a+.286*m,o+.615*p);let h=ft[t]*e;r.rotation.set(c+.042*p,l+.052*m,s+.059*m+(u?0:h),u?`ZYX`:`ZXY`),u&&r.rotateOnAxis(u,h),r.updateMatrix()}}return r(0),{poses:n,drift:r}}var _t=`
uniform vec3 distantAir;
uniform vec2 airSize;
uniform sampler2D distantPaint;
uniform float roomStation, roomFromField;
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
  if(depth<=26. && roomFromField<.5 || airSize.y<1.) return pigment;
  float haze=smoothstep(26.,120.,depth);
  pigment=mix(pigment,distantAir,.49*haze);
  if(depth>74.) {
    vec3 sky=texture2D(distantPaint,gl_FragCoord.xy/airSize).rgb;
    pigment=mix(pigment,sky,smoothstep(74.,135.,depth));
  }
  // Only after the flower valley: lose each object into the actual sky
  // until the crow passes through the first arch. The pigment relief
  // breaks up the emerging contours while the furniture keeps turning.
  if(roomFromField>.5 && roomStation < -3.){
    float reach=roomStation+24.+clamp(13.*mark,-4.,4.);
    vec3 sky=texture2D(distantPaint,gl_FragCoord.xy/airSize).rgb;
    pigment=mix(sky,pigment,smoothstep(.0,17.,reach));
  }
  return pigment;
}
${b}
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
`,vt=_t+`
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
}`;function yt(e,t,n){let r=e.s.uniforms;return{roomBrush:r.brush,roomRelief:r.relief,roomFromField:r.roomFromField||{value:0},roomStation:{value:0},sprout:r.sprout||{value:new k(10,0,0)},distantAir:r.lightAir||{value:new E},airSize:r.resolution||{value:new _},distantPaint:r.horizonMap||{value:null},roomWood:{value:t},roomWall:{value:n},strokePlate:r.strokePlate||{value:null},inkMap:r.wingInk||{value:null},inkMatrix:r.wingProjection||{value:new a},roomBird:r.bird||{value:new k(0,-200,0)}}}async function bt(e,t,n,r){let i={bed:[`#be8f21`,.15],desk:[`#ba7534`,.18],"brush 01":[`#ceb459`,.15],"brush 01.001":[`#c7ac47`,.21],"WINDOWS.001":[`#a8b7dc`,.115],door:[`#758ec1`,.17],"wall.001":[`#bdc9d9`,.13],"wall.002":[`#f0e8b9`,.15],wall:[`#174736`,.22],窗户玻璃:[`#cad476`,.16],"窗户玻璃.001":[`#c4d578`,.18],"材质.004":[`#d3d9b5`,.07],被子:[`#b74223`,.21],"绳子.001":[`#415282`,0],油画玻璃:[`#577ba4`,0],"油画玻璃.002":[`#adbecb`,0],"油画玻璃.003":[`#6685a3`,0],"油画玻璃.004":[`#7187b4`,0],floor:[`#b99988`,.66],apple:[`#ac4226`,.47]};for(let o of e.getMaterialInstances()){r&&await r();let e=o.surfaceMaterial,{name:s,outline:c}=e.userData.sourceRecipe,l=e.uniforms;l.uBrushStrokeEnabled.value=!1;let u=new y().setFromVector3(l.uBaseMappingRotation.value,`ZYX`);l.roomMapping={value:new a().compose(l.uBaseMappingLocation.value,new p().setFromEuler(u),l.uBaseMappingScale.value)},l.redApple={value:s===`apple`},l.hull={value:!!c},i[s]&&(l.uBaseColor.value.set(i[s][0]),l.uUploadedTextureStrength.value=i[s][1]);let d=s===`WINDOWS.001`||s===`door`?1:s===`bed`||s===`desk`?2:0,f=d===1?.69:d===2?.89:e.userData.paintStudy?.83:.71;Object.assign(l,t,{coat:{value:new _(d,f)}}),s===`apple`&&(l.roomWall={value:n}),e.userData.sourceRecipe.image===`LiveTexture`&&rt(l),ut(e,vt)}}function xt(e,t){let n=new Map;return(r,i=0,a=!1)=>{let o=r+`/`+i+`/`+a;if(n.has(o))return n.get(o);let s=new g({name:`Arles / `+r,vertexColors:a,side:2,toneMapped:!1,uniforms:{...e,pigment:{value:new E(r).convertLinearToSRGB()},coat:{value:new _(i,.9)}},vertexShader:`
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
        }`,fragmentShader:vt+`
        varying vec3 fragmentPoint, fragmentNormal, dye, rawPoint, rawNormal;
        void main(){
          vec3 n=normalize(fragmentNormal)*(gl_FrontFacing?1.:-1.);
          gl_FragColor=vec4(roomOil(dye,fragmentPoint,n,rawPoint,rawNormal),1.);
        }`});return t.add(s),n.set(o,s),s}}function St(e){let t=e.getSourceObjects();nt(t);for(let e of[`玻璃花瓶`,`球体.001`,`贝塞尔曲线.001`,`贝塞尔曲线.003`])t.get(e).matrix.elements[14]-=.08}async function Ct(e,t){for(let n of e.get(`玻璃花瓶`).children)await mt(n.geometry,10,t);let n=[],i=new k;for(let t of[`贝塞尔曲线.001`,`贝塞尔曲线.003`]){let a=e.get(t),o=a.children[0].geometry.attributes.position;for(let e=0;e<6;e++){let t=new k;for(let n=0;n<32;n++)t.add(i.fromBufferAttribute(o,o.count-32*(e+1)+n));t.multiplyScalar(1/32).applyMatrix4(a.matrix);for(let i=0;i<3;i++){let a=new r;a.position.copy(t),a.rotation.set(-.36-e*.163,0,i*2.094+e*2.4,`ZXY`),a.scale.setScalar(.79+.036*e),a.updateMatrix(),n.push(a.matrix)}}}return n}async function wt(e,t,n,i){let a=e.getSourceObjects(),o=a.get(`blue flower.001`).children[0].geometry;await mt(o,25,i);let s=e=>a.get(`贝塞尔曲线.`+String(e).padStart(3,`0`)),c=s(5).children[0].geometry.attributes.position.count,l=[],u=new k;for(let e=4;e<=10;e++){i&&await i();let t=s(e),n=t.children[0].geometry.attributes.position,a=t.matrix.clone().invert();for(let e=0;e<n.count;e+=c){let r=Math.min(e+c,n.count),i=1/0,o=-1/0;for(let a=e;a<r;a++){let e=u.fromBufferAttribute(n,a).applyMatrix4(t.matrix).z;i=Math.min(i,e),o=Math.max(o,e)}let s=Math.max(.001,o-i);for(let o=e;o<r;o++)u.fromBufferAttribute(n,o).applyMatrix4(t.matrix),u.z-=Math.max(0,i-.694)*(1-(u.z-i)/s)**2,u.applyMatrix4(a),n.setXYZ(o,u.x,u.y,u.z)}for(let e of t.children)e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere();for(let e=0;e<n.count;e+=c){let i=new k(0,0,-1/0);for(let r=e;r<Math.min(e+c,n.count);r++)u.fromBufferAttribute(n,r).applyMatrix4(t.matrix),u.z>i.z&&i.copy(u);let a=l.length,o=new r;o.position.copy(i),o.position.z-=.094,o.rotation.set(.38*Math.sin(a*5),-.41+.23*Math.cos(a*1.7),a*2.4),o.scale.setScalar(1.46+.29*Math.cos(a*8.3)),o.updateMatrix(),l.push(o.matrix)}}for(let[r,s]of[[`blue flower.001`,l],[`Hyacinths`,await Ct(a,i)]]){let i=new v(o,t(`#9295ee`),s.length);i.name=`Arles / `+r,s.forEach((e,t)=>{i.setMatrixAt(t,e),i.setColorAt(t,new E(.8+.16*Math.sin(t*1.42),.735+.15*Math.cos(t),.85+.11*Math.sin(t)))}),n.add(i),e.add(i)}}function Tt(e,t,n,r){let i=1.8/e.sourceCamera.position[1],a=new p().setFromAxisAngle(new k(1,0,0),Math.PI/2),s=[1.25,-1.9,-5.09,-8.23],c=0;for(let{item:l,surface:u,userData:d}of r){let r=A(u);r.userData=d,n.add(r);let f=new o(r,t(`#ffffff`,0,!0));f.name=l.id,f.quaternion.copy(a).multiply(new p().fromArray(l.quaternion)),f.scale.setScalar(.93/i),f.position.set(9.42,s[c++],14.55),l.kind===`hanging-straw-hat`&&f.position.sub(new k(0,l.params.radius*1.17*f.scale.x,0).applyQuaternion(f.quaternion)),e.add(f)}}function Et(e,t){return typeof createImageBitmap==`function`?{async loadAsync(n){let r=t?.get(n);if(!r)try{let e=await fetch(n);if(!e.ok)throw Error(`Room pigment unavailable`);r=await createImageBitmap(await e.blob(),{imageOrientation:`flipY`,premultiplyAlpha:`none`,colorSpaceConversion:`none`})}catch{return e.loadAsync(n)}let i=new C(r);return i.flipY=!1,i.needsUpdate=!0,i.addEventListener(`dispose`,()=>r.close()),i}}:e}async function Dt(e,t,n){let r,i;if(typeof Worker==`function`&&typeof createImageBitmap==`function`)try{let e=new URL(`./assets/blender-scenes/bedroom/`,document.baseURI).href;i=new Worker(new URL(``+new URL(`BedroomWorker-YIcdnogE.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r=await new Promise(t=>{i.onerror=e=>{e.preventDefault(),t(null)},i.onmessageerror=()=>t(null),i.onmessage=e=>t(e.data),i.postMessage({baseUrl:e,mobile:n})})}catch{}finally{i?.terminate()}let a=r?.payload??await _e(`bedroom`),o=a.manifest.textures.find(et),s=Et(e,r?.tiles);return{source:await ke(`bedroom`,{payload:a,textureLoader:{loadAsync:e=>s.loadAsync(o&&e===a.base+o.file?tt(a.base,o):e)},yieldFrame:t,prepareGeometry:oe(r?.bounds)}),models:r?.models}}async function Ot(e,t=!1,n,r=!0){let a=new T,o=new T,s=new Set;a.name=`La chambre à Arles`;let c=new x,l=async e=>{let t=await c.loadAsync(`./assets/original-paint-0910/vg-bedroom-arles-${e}.webp`);return t.wrapS=t.wrapT=i,t.anisotropy=4,s.add(t),t},d=typeof requestAnimationFrame==`function`?()=>new Promise(e=>requestAnimationFrame(()=>e())):void 0,f=Dt(c,d,t),p=c.loadAsync(`./assets/voyage/studies/furniture.webp`).then(e=>(s.add(e),e.flipY=!1,e.generateMipmaps=!1,e.minFilter=u,e)),m=c.loadAsync(`./assets/voyage/studies/pommes.webp`).then(e=>(s.add(e),e.flipY=!1,e.anisotropy=4,e)),[h,g,_,v,y]=await Promise.allSettled([f,l(`wood`),l(`wall`),p,m]),b=h.value?.source,S=!1;a.userData.release=()=>{if(!S){S=!0,o.removeFromParent(),delete a.userData.suspended,delete a.userData.warm,delete a.userData.reveal,b?.dispose(),o.clear(),b=null;for(let e of s)e.dispose();s.clear()}};try{for(let e of[h,g,_,v,y])if(e.status===`rejected`)throw e.reason;St(b),d&&await d();let t=yt(e,g.value,_.value);t.restPlate={value:v.value};let i=xt(t,s);await bt(b,t,y.value,n);let c=h.value.models??await $e(b.sourceCamera,n),l=Qe(o,t,_t,s,c.panels);n&&await n(),await wt(b,i,s,n),n&&await n(),Tt(b,i,s,c.coats);let{poses:u,drift:f}=gt(b);await ot(u,n),a.userData.suspended=u,r&&await he(b,s,n,u.map(e=>e.pivot)),o.rotation.y=Math.PI/2,o.add(b),a.add(o);let p=re(o);return a.userData.warm=async(e,t,n)=>{d&&(o.visible=!1,await n(()=>S||t.getContext().isContextLost()||p(e,t)),delete a.userData.warm)},a.userData.reveal=n=>{let r=a.position.z-n.position.z,i=a.position.z-(e.s.uniforms.bird?.value.z??n.position.z);if(o.visible=i>(t.roomFromField.value?-34:-122)&&r<189,t.roomStation.value=i,o.visible){let t=e.s.uniforms.clock?.value||0;f(t),l(t,i)}},a.userData.sourceSha256=b.userData.sourceSha256,a.updateMatrixWorld(!0),a}catch(e){throw a.userData.release(),e}}export{Ot as bedroom};