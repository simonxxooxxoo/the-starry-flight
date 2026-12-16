var e=[[-13.49,56.6,-.586,1.026],[2.46,148,-.513,1.14]],t=[[-1.62,40.6,-.171,1.08,9.64,6116151],[-6.74,46.5,-.35,.816,7.54,4540473],[3.52,82.6,-.49,1.14,6.53,6444345,-1],[-16.12,124,.5,1.09,8.38,6575670,1]];function n(e,t,n,r){let i=n*.67+r*.31,a=e*(1.5+.22*Math.sin(i))+i,o=e=>{let n=Math.max(0,Math.min(1,(t-r+e)/12));return n*n*(3-2*n)},s=o(32)-o(12),c=+(r>100),l=(.028+.068*c)*Math.sin(a*.729)-.178*s*c,u=.076*Math.cos(a*.6)-.342*s*c,d=.118*Math.sin(a*.386)+.521*s*c;return{cos:Math.cos(l),sin:Math.sin(l),dx:u,dd:d}}function r(e,t,r,[i,a,o,s]){let c=n(t,r,i,a),l=Math.cos(o)/s,u=Math.sin(o)/s;return e.set(l*c.cos-u*c.sin,l*c.sin+u*c.cos,i+c.dx,a+c.dd)}function i(e){let n=e===t,r=n?`vec3(.029,.066,.095)`:`vec3(.053,.134,.169)`,i=n?`vec3(.38,.323,.167)`:`vec3(.731,.391,.143)`,a=n?5.8:4.13,o=n?1.15:.87,s=e.map(([e,t,r,i],s)=>{if(!n)return`{
      vec4 boat=keels[${s}];
      vec2 q=p-boat.zw;
      if(abs(q.y)<13.) {
        vec2 v=mat2(boat.x,-boat.y,boat.y,boat.x)*q;
        float t=v.y/${a};
        float w=${o}*max(0.,1.-t*t);
        edge=min(edge,max(abs(v.x)-w,abs(v.y)-${a}));
        // An oblique, broken glint trails from the near end of the
        // clinker boat. Let it reach out to the opposite bank.
        float back=-v.y-3.69;
        float curl=v.x+.43*back+.175*sin(.81*back+.77*clock);
        float arc=abs(curl)-.13*back+.082*sin(back*2.7-clock);
        float ends=smoothstep(-.27,1.83,back)*(1.-smoothstep(4.52,8.4,back));
        washOut=max(washOut,ends*(1.-smoothstep(.03,.34,abs(arc))));
      }
    }`;let c=(Math.cos(r)/i).toFixed(6),l=(Math.sin(r)/i).toFixed(6),u=(-Math.sin(r)/i).toFixed(6);return`{
      vec2 q=p-vec2(${e.toFixed(3)},${t.toFixed(3)});
      if(abs(q.y)<${(i*(a+1.9)).toFixed(3)}){
        vec2 v=mat2(${c},${u},${l},${c})*q;
        float t=v.y/${a};
        float w=${o}*max(0.,1.-t*t);
        float outer=max(abs(v.x)-w,abs(v.y)-${a});
        edge=min(edge,outer);
      }
    }`}).join(`
`);return`
  ${n?``:`uniform vec4 keels[`+e.length+`];`}
  vec3 reflectedKeel(vec3 c, vec2 p){
    float washOut=0.;
    float edge=3.;
    ${s}
    if(edge>1.68 && washOut==0.)return c;
    float stroke=sin(p.y*9.15-p.x*1.49+.83*sin(p.x*1.6+.59*p.y)+.77*clock);
    float chop=sin(p.y*23.75-2.17*p.x+1.91*stroke-.68*clock);
    float gap=edge+.185*stroke+.11*chop;
    float aft=1.-smoothstep(-.22,1.29,gap);
    float line=1.-smoothstep(.0,.37,abs(gap-.13));
    vec3 dark=${r};
    vec2 wash=vec2(p.y*1.4,p.x-.17*p.y);
    vec4 ridge=castStroke(wash,2.73,length(cameraPosition-point)/resolution.y,vec2(.12,.993));
    c=brokenShade(c,dark,ridge,aft,aft,.93);
    c=mix(c,dark,.38*line);
    float gleam=smoothstep(.61,.93,stroke)*smoothstep(.32,.83,chop);
    ${n?``:`float foam=.5+.27*stroke+.215*chop;
    c=mix(c,vec3(.804,.851,.674),washOut*smoothstep(.12,.873,foam)*.837);`}
    return mix(c,${i},(aft*.23+line*.64)*gleam);
  }`}export{t as a,i,n,e as r,r as t};