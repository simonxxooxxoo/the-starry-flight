function e(e,t,n,r=`true`){let i=e.indexOf(`void main()`),a=e.includes(`point=p.xyz;`),o=a?`point=p.xyz;`:`point=world.xyz;`,s=a?`p`:`world`;if(i<0||!e.includes(o))throw Error(`Changed Lab stroke position`);let c=n===`lights`;return e.slice(0,i)+`
  // x = level, y = lit flank, z = short return wave
  vec3 currentFold(vec2 plane, float night) {
    vec2 q=plane*vec2(1.,-1.);
    // Bring the surface back to the linen at both ends of a chapter.
    float d=mod(q.y,208.);
    float bank=smoothstep(.0,8.,min(d,208.-d));
    float t=clock*mix(1.22,.94,night);
    float turn=sin(.327*q.x-.161*q.y+.55*t);
    float f=q.y*mix(.851,.67,night)+q.x*mix(.301,-.169,night)+1.52*t+.63*turn;
    float g=.449*q.x-.61*q.y+1.77*t+.27*sin(.77*q.y-.31*t);
    float h=1.57*q.y-.31*q.x+2.41*t+.69*turn;
    float a=sin(f), b=sin(g), c=sin(h);
    float height=(.062*a+.028*b+.014*c)*bank*mix(.87,1.,night);
    float slope=.62*cos(f)-.28*cos(g)+.23*cos(h);
    return vec3(height,slope*bank,(c+.31*b)*bank);
  }
varying vec2 foldLight;
`+e.slice(i).replace(o,`
      foldLight=vec2(0.);
      if(${r}){
      vec3 wave=currentFold(${s}.xz,${t?`1.`:`0.`});
      foldLight=wave.yz;
      ${s}.y+=wave.x;
      ${n===`ground`?``:`
      ${s}.x+=${c?`.109`:`.046`}*wave.z;
      ${s}.z+=.065*wave.y;
      ${s}.y+=${c?`.019`:`.009`}*wave.z;`}
      }
      ${o}`)}export{e as t};