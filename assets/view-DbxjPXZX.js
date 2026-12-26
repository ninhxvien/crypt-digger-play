import{L as D,S as Oe,O as E,I as Re,C as T,R as j,c as z,a as _,b as zt,d as At,P as X,M as q,h as Rt,e as N,m as P,s as k,f as W,F as lt,i as Ht,D as Yt,G as qt,E as Kt,g as De,j as mt,H as ct,W as et,k as R,l as Ee,w as Ne,n as gt}from"./game-Di4DnkFJ.js";import{B as ye,a as dt,V as O,b as we,C as Fe,c as Ue,d as jt,S as J,U as We,e as Vt,f as je,I as ft,D as ut,g as Dt,h as be,i as Me,R as ke,L as Se,j as ze,k as Pt,l as Be,m as Xt,M as Z,n as L,P as ot,O as Ge,o as $e,p as He,Q as Et,q as Ye,A as Ke,W as Ve,r as Xe,s as Ze,t as Qe,u as Je,v as ts,w as es,x as ss,T as is,y as as}from"./three-core-DMERDTGK.js";const os={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rs={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},ns={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function hs(d){const t=new DataView(d);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(d,20,e))),o=20+e+8,n=r=>{const i=s.accessors[r],a=s.bufferViews[i.bufferView],l=os[i.componentType],c=a.byteStride?a.byteStride/l.BYTES_PER_ELEMENT:rs[i.type];return{array:new l(d,o+(a.byteOffset??0)+(i.byteOffset??0),i.count*c),size:c,normalized:!!i.normalized}},h={};for(const r of s.nodes){const i=s.meshes[r.mesh],{attributes:a,indices:l}=i.primitives[0],c=new ye,f=n(a.POSITION),p=r.scale?.[0]??1,u=new Float32Array(f.array.length/f.size*3);for(let m=0,g=0;m<f.array.length;m+=f.size,g+=3)u[g]=f.array[m]*p,u[g+1]=f.array[m+1]*p,u[g+2]=f.array[m+2]*p;c.setAttribute("position",new dt(u,3));for(const[m,g]of Object.entries(ns)){const v=n(a[m]);c.setAttribute(g,new dt(v.array,v.size,v.normalized))}c.setIndex(new dt(n(l).array,1)),c.userData=i.extras??{},c.computeBoundingSphere(),h[i.name]=c}return h}class ls extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}Vt.tonemapping_pars_fragment=Vt.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
    color = max(vec3(0.0), mix(vec3(l), color, 0.98));
    color *= mix(vec3(1.0, 0.98, 1.03), vec3(1.0), smoothstep(0.02, 0.45, l));
    float p = max(color.r, max(color.g, color.b));
    if (p > 0.7) {
      float n = 0.7 + 0.3 * (1.0 - exp(-(p - 0.7) / 0.3));
      color *= n / p;
      color = mix(color, vec3(n), 1.0 - 1.0 / (0.25 * (p - n) + 1.0));
    }
    return color;
  }`);const Q=E.touch?4:8,st=d=>new jt(d),A={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new O(...Oe).normalize()},uSunColor:{value:st(D.sun).multiplyScalar(D.sunPower)},uSky:{value:st(D.sky).multiplyScalar(D.skyPower)},uBounce:{value:st(D.bounce).multiplyScalar(D.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:st(3818070)},uMirrorMid:{value:st(15986922)},uMirrorHigh:{value:st(6262736)},uPoolPos:{value:Array.from({length:Q},()=>new we(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:Q},()=>new O)}};function cs({sun:d=D.sun,sunPower:t=D.sunPower,sky:e=D.sky,skyPower:s=D.skyPower,bounce:o=D.bounce,bouncePower:n=D.bouncePower,dir:h,mirror:r}={}){h&&A.uSunDir.value.set(...h).normalize(),r&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((i,a)=>A[i].value.set(r[a])),A.uSunColor.value.set(d).multiplyScalar(t),A.uSky.value.set(e).multiplyScalar(s),A.uBounce.value.set(o).multiplyScalar(n)}function ds(d,t){A.uInkWidth.value=d*t}function fs(d){d.toneMapping=Fe,d.toneMappingExposure=1,d.shadowMap.enabled=E.shadows,d.shadowMap.type=Ue,d.info.autoReset=!1}const Ct=`
  uniform float uTime;
  uniform sampler2D uNoise;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uSky;
  uniform vec3 uBounce;
  uniform float uCloud;
  uniform vec3 uMirrorLow;
  uniform vec3 uMirrorMid;
  uniform vec3 uMirrorHigh;
  uniform vec4 uPoolPos[${Q}];
  uniform vec3 uPoolCol[${Q}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${Q}; i++) {
      vec3 d = uPoolPos[i].xyz - p;
      float q = dot(d, d);
      float fall = max(0.0, 1.0 - q * uPoolPos[i].w);
      sum += uPoolCol[i] * fall * fall * (0.3 + 0.7 * max(0.0, dot(n, d) * inversesqrt(q + 1.0)));
    }
    return sum;
  }

  float cloudShade(vec2 xz) {
    float c = texture2D(uNoise, xz / 2600.0 + vec2(uTime * 0.006, uTime * 0.004)).r;
    return 1.0 - uCloud * smoothstep(0.50, 0.70, c);
  }

  vec3 ambient(vec3 n) {
    return mix(uBounce, uSky, n.y * 0.5 + 0.5);
  }

  /** What polished metal sees: floor, bright horizon, sky (setLight mirror). */
  vec3 skyMirror(vec3 r) {
    vec3 c = mix(uMirrorLow, uMirrorMid, smoothstep(-0.30, 0.10, r.y));
    return mix(c, uMirrorHigh, smoothstep(0.10, 0.80, r.y));
  }
`,Ae=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,Pe=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  /** 1 in the sun, 0 in shadow. Bilinear 2x2 compare, 4 reads; desktop adds a second ring. */
  float sunShadow() {
    #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
      vec3 c = vDirectionalShadowCoord[0].xyz / vDirectionalShadowCoord[0].w;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
      c.z += directionalLightShadows[0].shadowBias;
      vec2 size = directionalLightShadows[0].shadowMapSize;
      vec2 t = c.xy * size - 0.5;
      vec2 f = fract(t);
      vec2 o = (floor(t) + 0.5) / size;
      vec2 e = 1.0 / size;
      #define S(x, y) step(c.z, unpackRGBAToDepth(texture2D(directionalShadowMap[0], o + e * vec2(x, y))))
      ${E.touch?`
      return mix(mix(S(0.0, 0.0), S(1.0, 0.0), f.x), mix(S(0.0, 1.0), S(1.0, 1.0), f.x), f.y);`:`
      vec4 wx = vec4(1.0 - f.x, 1.0, 1.0, f.x);
      vec4 wy = vec4(1.0 - f.y, 1.0, 1.0, f.y);
      float sum = 0.0;
      sum += wy.x * dot(wx, vec4(S(-1.0, -1.0), S(0.0, -1.0), S(1.0, -1.0), S(2.0, -1.0)));
      sum += wy.y * dot(wx, vec4(S(-1.0, 0.0), S(0.0, 0.0), S(1.0, 0.0), S(2.0, 0.0)));
      sum += wy.z * dot(wx, vec4(S(-1.0, 1.0), S(0.0, 1.0), S(1.0, 1.0), S(2.0, 1.0)));
      sum += wy.w * dot(wx, vec4(S(-1.0, 2.0), S(0.0, 2.0), S(1.0, 2.0), S(2.0, 2.0)));
      return sum / 9.0;`}
      #undef S
    #else
      return 1.0;
    #endif
  }
`;function Ce({uniforms:d={},...t}){return new J({lights:!0,uniforms:{...We.clone(je.lights),...A,...d},...t})}class us{constructor(t=8){this.nearby=t,this.flashes=[],this.held=[],this.now=0}flash(t,e,s,o,{power:n=2,radius:h=4,life:r=.25,delay:i=0,rise:a=.02,flicker:l=0}={}){this.flashes.push({x:t,y:e,z:s,color:o,power:n,radius:h,life:r,born:this.now+i,rise:a,flicker:l}),this.flashes.length>64&&this.flashes.shift()}hold(t,e,s,o,n,h){this.held.push({x:t,y:e,z:s,color:o,level:n,radius:h})}frame(t,e){this.now=t,this.flashes=this.flashes.filter(n=>t-n.born<n.life);const s=this.held;for(const n of this.flashes){const h=t-n.born;if(h<0)continue;const r=h/n.life,i=n.flicker?1-n.flicker*(.5+.5*Math.sin(h*71+n.x)):1;s.push({x:n.x,y:n.y,z:n.z,color:n.color,radius:n.radius,level:n.power*Math.min(1,h/n.rise+.35)*(1-r)*(1-r)*i})}const o=n=>n.level*n.radius/(this.nearby+Math.hypot(n.x-e.x,n.z-e.z));s.length>Q&&s.sort((n,h)=>o(h)-o(n));for(let n=0;n<Q;n++){const h=s[n],r=A.uPoolPos.value[n],i=A.uPoolCol.value[n];h?(r.set(h.x,h.y,h.z,1/(h.radius*h.radius)),i.set(h.color[0]*h.level,h.color[1]*h.level,h.color[2]*h.level)):i.set(0,0,0)}this.held=[]}clear(){this.flashes=[],this.held=[]}}const ps=6.5,Bt=`
  attribute vec4 aMat;
  attribute vec4 aPivot;
  #ifdef USE_INSTANCING
    attribute vec4 iAnim; // phase, stride 0..1, recoil -1..1, flash 0..1 (heat of the cracks when char > 0)
    attribute vec4 iMore; // spin, steer, char 0..1, open 0..1
    #define PLACE m[3].xz
  #else
    #define PLACE position.xz
    const vec4 iAnim = vec4(0.0);
    const vec4 iMore = vec4(0.0);
  #endif

  vec2 turn(vec2 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(v.x * c - v.y * s, v.x * s + v.y * c);
  }

  void animatePart(inout vec3 p, inout vec3 n, float time, vec2 place) {
    if (iMore.z > 0.0) { // plates buckled by the blast, differently for every wreck
      vec3 w = sin(p.yzx * vec3(0.27, 0.19, 0.23) + place.xyx * 0.37) + 0.5 * sin(p.zxy * vec3(0.51, 0.63, 0.47) + place.yxy * 0.21);
      p += w * 1.5 * iMore.z * smoothstep(1.0, 9.0, p.y);
      n = normalize(n + w.zxy * 0.28 * iMore.z);
    }
    float part = floor(aMat.x * 255.0 + 0.5);
    vec3 o = aPivot.xyz / 64.0;
    float rate = aPivot.w / 256.0;
    vec3 q = p - o;
    float stride = iAnim.y;
    if (part < 0.5) {
      // torso: see below
    } else if (part < 4.5) {
      float side = part == 1.0 || part == 4.0 ? 0.0 : 3.14159;
      float a = sin(iAnim.x + side) * 0.9 * stride * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
      if (part < 2.5) {
        p.y += max(0.0, cos(iAnim.x + side)) * 3.2 * stride;
        return;
      }
    } else if (part < 5.5) {
      p.x -= max(0.0, iAnim.z * sign(rate)) * abs(rate);
    } else if (part < 6.5) {
      float w = max(0.0, q.y) * 0.05 * rate;
      p.x += sin(time * 1.7 + place.y * 0.021 + place.x * 0.013 + q.y * 0.03) * w;
      p.z += cos(time * 1.3 + place.x * 0.017) * w * 0.6;
      return;
    } else if (part < 7.5 || part == 12.0) {
      float a = -iAnim.x * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      if (part == 12.0) {
        q.xz = turn(q.xz, iMore.y);
        n.xz = turn(n.xz, iMore.y);
      }
      p = o + q;
    } else if (part == 9.0) {
      float a = time * rate + iMore.x;
      q.xz = turn(q.xz, a);
      n.xz = turn(n.xz, a);
      p = o + q;
    } else if (part == 10.0) {
      float a = iMore.x * rate;
      q.yz = turn(q.yz, a);
      n.yz = turn(n.yz, a);
      p = o + q;
      p.x -= abs(iAnim.z) * 3.0;
    } else if (part == 13.0) {
      float a = iMore.w * rate;
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      p = o + q;
    }
    if (stride > 0.0) { // running: bob, lean into it, twist the shoulders
      float twist = sin(iAnim.x) * 0.13 * stride;
      p.xz = turn(p.xz, twist);
      n.xz = turn(n.xz, twist);
      p.x += (p.y - 12.0) * 0.12 * stride;
      p.y += abs(cos(iAnim.x)) * 1.7 * stride;
    }
  }
`,ms=`
  ${Ae}
  ${Ct}
  ${Bt}
  attribute vec4 aColor;
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;  // ao, gloss, metal, glow
  varying vec4 vFx;   // flash, char, tread coordinate, cloud shade
  varying vec3 vPool;
  void main() {
    mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec3 p = position;
    vec3 n = normal;
    animatePart(p, n, uTime, PLACE);
    vec4 world = m * vec4(p, 1.0);
    vWorld = world.xyz;
    vNormalW = mat3(m) * n / length(m[0].xyz);
    vObj = position;
    vColor = aColor.rgb;
    #ifdef USE_INSTANCING_COLOR
      vColor *= instanceColor;
    #endif
    float part = floor(aMat.x * 255.0 + 0.5);
    float glow = aMat.w;
    if (part == 11.0) glow *= step(0.45, fract(uTime * aPivot.w / 256.0 + m[3].x * 0.013));
    if (part == 14.0) {
      float at = aPivot.w / 256.0;
      glow *= 1.6 * (at < 0.97 ? smoothstep(at, at + 0.05, iMore.w) : iMore.w * iMore.w);
    }
    vMat = vec4(aColor.a, aMat.y, aMat.z, glow);
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${ps.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,gs=`
  ${Pe}
  ${Ct}
  varying vec3 vNormalW;
  varying vec3 vWorld;
  varying vec3 vObj;
  varying vec3 vColor;
  varying vec4 vMat;
  varying vec4 vFx;
  varying vec3 vPool;
  void main() {
    // Bevel corners carry the normals of the flat faces they join, so the interpolated normal is
    // shorter than 1 exactly on rounded edges. That is where paint wears off.
    float len2 = dot(vNormalW, vNormalW);
    vec3 n = vNormalW * inversesqrt(len2);
    float edge = smoothstep(0.08, 0.40, 1.0 - len2);
    vec3 v = normalize(cameraPosition - vWorld);
    float gloss = vMat.y;
    float metal = vMat.z;

    vec4 noise = texture2D(uNoise, vObj.xz * 0.017 + vObj.y * vec2(0.011, 0.007));
    vec3 albedo = vColor * (0.80 + 0.40 * noise.r) * (0.92 + 0.16 * noise.g);
    albedo = mix(albedo, albedo * 1.7 + 0.035, edge * (0.35 + 0.65 * noise.g) * (0.35 + gloss));

    if (vFx.z > -9000.0) { // track links
      float t = fract(vFx.z);
      float w = fwidth(vFx.z) * 0.8 + 0.06;
      float link = smoothstep(0.0, w, t) * smoothstep(0.72, 0.72 - w, t);
      albedo *= mix(0.28, 1.0, link) * (1.0 + 0.9 * smoothstep(0.3 + w, 0.02, t) * link);
      gloss *= link;
    }

    // Burnt things use the flash channel as heat: glowing cracks that cool down.
    float burnt = vFx.y;
    float hot = 0.0;
    if (burnt > 0.0) {
      vec4 fine = texture2D(uNoise, vObj.xz * 0.031 + vObj.y * vec2(0.023, 0.041));
      float soot = smoothstep(0.0, 0.35, burnt * 1.5 - noise.b * 0.6);
      albedo = mix(albedo, vec3(0.030, 0.024, 0.021) * (0.5 + fine.g), soot * 0.92);
      gloss *= 1.0 - soot * 0.8;
      metal *= 1.0 - soot;
      hot = smoothstep(0.11, 0.0, fine.a) * smoothstep(0.66, 0.92, noise.b * 0.6 + noise.r * 0.5 + vFx.x * 0.12) * vFx.x;
    }

    float ndl = dot(n, uSunDir);
    float sun = clamp(ndl * 1.06 + 0.04, 0.0, 1.0) * vFx.w;
    if (sun > 0.0) sun *= sunShadow();
    float ao = vMat.x * mix(0.62, 1.0, smoothstep(0.0, 16.0, vObj.y));
    vec3 fill = ambient(n) * ao + vPool * (0.4 + 0.6 * ao);
    vec3 lit = albedo * (1.0 - metal * 0.55) * (uSunColor * sun + fill);

    vec3 h = normalize(uSunDir + v);
    float power = mix(10.0, 110.0, gloss * gloss);
    float spec = pow(max(dot(n, h), 0.0), power) * (0.25 + gloss * gloss * 3.2) * sun * gloss;
    float fresnel = pow(1.0 - max(dot(n, v), 0.0), 4.0);
    vec3 tint = mix(vec3(0.05), albedo * 1.5 + 0.02, metal);
    vec3 mirror = skyMirror(reflect(-v, n)) * (tint + fresnel * 0.35 * gloss) * gloss * (0.35 + 0.65 * ao);
    lit += mirror * (0.45 + 0.55 * sun) * 0.72 + uSunColor * spec * mix(vec3(0.55), tint * 1.4 + 0.12, metal);
    lit += albedo * fresnel * uSky * 0.7 * ao;

    lit += vColor * vMat.w * 1.9 * (1.0 - burnt);
    lit += vec3(1.7, 0.36, 0.03) * hot;
    if (burnt == 0.0) lit += (lit * 0.9 + vec3(0.34, 0.30, 0.22)) * vFx.x; // struck: brighter, but the shapes stay readable
    gl_FragColor = vec4(lit, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function rt(d={}){return Ce({vertexShader:ms,fragmentShader:gs,...d})}function Gt({color:d=Re,width:t=1,...e}={}){return new J({...e,side:Dt,shadowSide:Dt,uniforms:{...A,uInk:{value:new jt(d)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${Bt}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = aSmooth.xyz;
        animatePart(p, n, uTime, PLACE);
        vTone = aColor.rgb;
        vec4 world = m * vec4(p, 1.0);
        vec3 push = normalize(mat3(m) * n) * uWidth * uInkWidth * aSmooth.w;
        push.y = max(push.y, -0.4 * max(0.0, p.y) * length(m[1].xyz)); // never below the feet, where it would flicker
        world.xyz += push;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform vec3 uInk;
      varying vec3 vTone;
      void main() {
        gl_FragColor = vec4(uInk + vTone * 0.05, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}let Zt=null;function vs(){return Zt??=new J({side:Dt,uniforms:{uTime:A.uTime},vertexShader:`
      uniform float uTime;
      ${Bt}
      void main() {
        mat4 m = modelMatrix;
        #ifdef USE_INSTANCING
          m = m * instanceMatrix;
        #endif
        vec3 p = position;
        vec3 n = vec3(0.0, 1.0, 0.0);
        animatePart(p, n, uTime, PLACE);
        gl_Position = projectionMatrix * viewMatrix * m * vec4(p, 1.0);
      }`,fragmentShader:`
      #include <packing>
      void main() {
        gl_FragColor = packDepthToRGBA(gl_FragCoord.z);
      }`}),Zt}function qe(d,t=0,e=1/0){const s=new ye;for(const[o,n]of Object.entries(d.attributes))s.setAttribute(o,n);return s.setIndex(d.index),s.boundingSphere=d.boundingSphere,s.userData=d.userData,s.setDrawRange(t,e),s}const xs=d=>qe(d,d.userData.skip??0),ys=d=>qe(d,0,d.userData.inkCount??1/0),Qt=Object.freeze({});class Y{constructor(t,e,s,{cap:o=48,outline:n=null,shadow:h=!0,order:r=0}={}){const i=xs(e);this.cap=o,this.count=0;const a=c=>new be(new Float32Array(o*c),c).setUsage(ut);this.anim=a(4),this.more=a(4),i.setAttribute("iAnim",this.anim),i.setAttribute("iMore",this.more),this.mesh=new ft(i,s,o),this.mesh.instanceMatrix.setUsage(ut),this.mesh.instanceColor=a(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let l=this.mesh;n&&(l=new ft(ys(i),n,o),l.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(l)),l.customDepthMaterial=vs(),l.castShadow=h;for(const c of this.meshes)c.frustumCulled=!1,c.visible=!1,c.matrixAutoUpdate=!1,c.renderOrder=r,t.add(c)}begin(){this.count=0}add(t,e,s,o,n=Qt){if(this.count>=this.cap)return;const{tilt:h=0,roll:r=0}=n,i=n.scale??1,a=n.sx??i,l=n.sy??i,c=this.mesh.instanceMatrix.array,f=this.count*16,p=Math.cos(o),u=Math.sin(o),m=Math.cos(h),g=Math.sin(h),v=Math.cos(r),w=Math.sin(r),b=-p*g,x=-u*g;c[f]=p*m*a,c[f+1]=g*a,c[f+2]=u*m*a,c[f+3]=0,c[f+4]=(b*v-u*w)*l,c[f+5]=m*v*l,c[f+6]=(x*v+p*w)*l,c[f+7]=0,c[f+8]=(-u*v-b*w)*i,c[f+9]=-m*w*i,c[f+10]=(p*v-x*w)*i,c[f+11]=0,c[f+12]=t,c[f+13]=e,c[f+14]=s,c[f+15]=1,this.fill(n)}addTurned(t,e,s,o,n=Qt){if(this.count>=this.cap)return;const{scale:h=1}=n,r=this.mesh.instanceMatrix.array,i=this.count*16,{x:a,y:l,z:c,w:f}=o;r[i]=(1-2*(l*l+c*c))*h,r[i+1]=2*(a*l+c*f)*h,r[i+2]=2*(a*c-l*f)*h,r[i+3]=0,r[i+4]=2*(a*l-c*f)*h,r[i+5]=(1-2*(a*a+c*c))*h,r[i+6]=2*(l*c+a*f)*h,r[i+7]=0,r[i+8]=2*(a*c+l*f)*h,r[i+9]=2*(l*c-a*f)*h,r[i+10]=(1-2*(a*a+l*l))*h,r[i+11]=0,r[i+12]=t,r[i+13]=e,r[i+14]=s,r[i+15]=1,this.fill(n)}fill({phase:t=0,stride:e=0,recoil:s=0,flash:o=0,spin:n=0,steer:h=0,char:r=0,open:i=0,tint:a=null}){const l=this.count++,c=this.anim.array;c[l*4]=t,c[l*4+1]=e,c[l*4+2]=s,c[l*4+3]=o;const f=this.more.array;f[l*4]=n,f[l*4+1]=h,f[l*4+2]=r,f[l*4+3]=i;const p=this.mesh.instanceColor.array;p[l*3]=a?a[0]:1,p[l*3+1]=a?a[1]:1,p[l*3+2]=a?a[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(vt(this.mesh.instanceMatrix,t),vt(this.mesh.instanceColor,t),vt(this.anim,t),vt(this.more,t))}}function vt(d,t){const e=d.live??={start:0,count:0};e.count=t*d.itemSize,d.clearUpdateRanges(),d.updateRanges.push(e),d.needsUpdate=!0}function Nt(d,t,e){let s=Math.imul(d,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function xt(d,t,e,s,o){const n=d/t,h=new Float32Array(t*t),r=new Float32Array(t*t);for(let i=0;i<h.length;i++){const a=Nt(i%t,Math.floor(i/t),e)*Math.PI*2;h[i]=Math.cos(a),r[i]=Math.sin(a)}for(let i=0;i<d;i++){const a=i/n,l=Math.floor(a),c=a-l,f=c*c*c*(c*(c*6-15)+10),p=l%t*t,u=(l+1)%t*t;for(let m=0;m<d;m++){const g=m/n,v=Math.floor(g),w=g-v,b=w*w*w*(w*(w*6-15)+10),x=v%t,M=(v+1)%t,S=h[p+x]*w+r[p+x]*c,C=h[p+M]*(w-1)+r[p+M]*c,y=h[u+x]*w+r[u+x]*(c-1),I=h[u+M]*(w-1)+r[u+M]*(c-1);s[i*d+m]+=o*(S+(C-S)*b+(y+(I-y)*b-S-(C-S)*b)*f)}}}function Jt(d,t,e,s,o){const n=d/t;for(let h=0;h<d;h++){const r=h/n,i=Math.floor(r);for(let a=0;a<d;a++){const l=a/n,c=Math.floor(l);let f=9,p=9;for(let u=-1;u<=1;u++)for(let m=-1;m<=1;m++){const g=(c+m+t)%t,v=(i+u+t)%t,w=c+m+Nt(g,v,e)-l,b=i+u+Nt(g,v,e+1)-r,x=w*w+b*b;x<f?(p=f,f=x):x<p&&(p=x)}s[h*d+a]=o?Math.sqrt(p)-Math.sqrt(f):-Math.sqrt(f)}}}function yt(d,t,e){let s=1/0,o=-1/0;for(const n of d)n<s&&(s=n),n>o&&(o=n);for(let n=0;n<d.length;n++)t[n*4+e]=Math.round((d[n]-s)/(o-s)*255)}function ws(d=256,t=7){const e=new Uint8Array(d*d*4),s=()=>new Float32Array(d*d),o=s();[4,8,16,32,64].forEach((a,l)=>xt(d,a,t+l,o,.55**l)),yt(o,e,0);const n=s();xt(d,32,t+11,n,.7),xt(d,64,t+12,n,.8),xt(d,128,t+13,n,1),yt(n,e,1);const h=s();Jt(d,8,t+21,h,!1),yt(h,e,2);const r=s();Jt(d,7,t+31,r,!0),yt(r,e,3);const i=new Me(e,d,d);return i.wrapS=i.wrapT=ke,i.magFilter=Se,i.minFilter=ze,i.generateMipmaps=!0,i.needsUpdate=!0,i}const bs=`
  attribute float variant;
  attribute vec4 place0, place1, place2, place3;
  attribute vec4 size0, size1, size2, size3;
  mat4 placement() {
    vec4 p = variant < 1.5 ? (variant < .5 ? place0 : place1) : (variant < 2.5 ? place2 : place3);
    vec4 s = variant < 1.5 ? (variant < .5 ? size0 : size1) : (variant < 2.5 ? size2 : size3);
    return mat4(vec4(s.x,0.,s.y,0.),vec4(0.,p.w,0.,0.),vec4(s.z,0.,s.w,0.),vec4(p.xyz,1.));
  }
`,te=new WeakMap;function ee(d){const t=te.get(d);if(t)return t;const e=d.clone();return te.set(d,e),e.uniforms=d.uniforms,e.vertexShader=bs+d.vertexShader.replace("mat4 m = modelMatrix;",`mat4 m = placement();
      if (m[1].y == 0.) { gl_Position = vec4(2.,2.,2.,1.); return; }`).replace("#define PLACE position.xz","#define PLACE m[3].xz"),e}class Ft{constructor(t,e){this.parts=e;const s=e[0].mesh,o=Math.max(...e.map(a=>a.mesh.instanceMatrix.count)),n=e.reduce((a,l)=>a+l.mesh.geometry.attributes.position.count,0),h=new Pt;for(const[a,l]of Object.entries(s.geometry.attributes)){if(a==="iAnim"||a==="iMore")continue;const c=new l.array.constructor(n*l.itemSize);let f=0;for(const p of e){const u=p.mesh.geometry.attributes[a].array;c.set(u,f),f+=u.length}h.setAttribute(a,new dt(c,l.itemSize,l.normalized))}const r=new Uint8Array(n);let i=0;for(let a=0;a<e.length;a++){const l=i+e[a].mesh.geometry.attributes.position.count;r.fill(a,i,l),i=l}h.setAttribute("variant",new dt(r,1)),this.transforms=new Be(new Float32Array(o*32),32),this.transforms.setUsage(ut);for(let a=0;a<4;a++)h.setAttribute("place"+a,new Xt(this.transforms,4,8*a)),h.setAttribute("size"+a,new Xt(this.transforms,4,8*a+4));for(let a=0;a<2;a++){const l=new Pt;for(const[m,g]of Object.entries(h.attributes))l.setAttribute(m,g);const c=[];let f=0;for(const m of e){const g=m.meshes[a];t.remove(g);const v=g.geometry,w=v.index,b=Math.min(w.count,v.drawRange.start+v.drawRange.count);for(let x=v.drawRange.start;x<b;x++)c.push(f+w.array[x]);f+=v.attributes.position.count}l.setIndex(c);const p=e[0].meshes[a],u=new Z(l,ee(p.material));u.castShadow=p.castShadow,u.receiveShadow=p.receiveShadow,u.castShadow&&(u.customDepthMaterial=ee(p.customDepthMaterial)),u.visible=!1,u.frustumCulled=!1,u.matrixAutoUpdate=!1,this.meshes.push(u),t.add(u)}}meshes=[];transforms;previous=new Int32Array(4);update(){let t=0;const e=this.transforms.array;for(let s=0;s<this.parts.length;s++){const o=this.parts[s],n=o.count;if(!n&&!this.previous[s])continue;t=Math.max(t,n);const h=o.mesh.instanceMatrix.array;let r=8*s;for(let i=0,a=0;i<n;i++,a+=16,r+=32)e[r]=h[a+12],e[r+1]=h[a+13],e[r+2]=h[a+14],e[r+3]=h[a+5],e[r+4]=h[a],e[r+5]=h[a+2],e[r+6]=h[a+8],e[r+7]=h[a+10];for(let i=n;i<this.previous[s];i++,r+=32)e[r+3]=0;this.previous[s]=n}t&&(this.transforms.needsUpdate=!0);for(const s of this.meshes)s.geometry.instanceCount=t,s.visible=t>0}}class Ms{clay=new O;mesh;matrix=new L;count=0;spans=0;range={start:0,count:0};constructor(t){const e=new J({uniforms:{uClay:{value:this.clay}},depthWrite:!1,transparent:!0,vertexShader:`
        varying vec2 vAt;
        varying vec3 vShape;
        varying vec2 vSupport;
        void main() {
          vAt = position.xy * 2.0;
          vSupport = instanceMatrix[2].xy;
          vShape = vec3(instanceMatrix[0][0], instanceMatrix[1][1], instanceMatrix[2][2]);
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
        }`,fragmentShader:`
        uniform vec3 uClay;
        varying vec2 vAt;
        varying vec3 vShape;
        varying vec2 vSupport;
        // Cell units from either lip inward. Cut two different silhouettes,
        // with a bright upper bevel and a narrow shadow behind each fracture.
        vec4 fracture(bool dug) {
          float x = 0.5 - abs(vAt.x) * 0.65;
          float y = vAt.y * 0.59 + 0.5;
          float side = step(0., vAt.x);
          vec3 lip = dug ? vec3(1., 0.84, 0.48) : uClay;
          if (mix(vSupport.x, vSupport.y, side) < 0.5) {
            // No floating strips between pits. Give an isolated false brick
            // a few dim crumbs only when neither edge has stone to cling to.
            float dy = fract(y * (dug ? 3. : 2.) + side * 0.23) - 0.5;
            float dust = abs(x - 0.06) + abs(dy) * 0.28;
            float alpha = (1. - smoothstep(0.028, 0.065, dust)) * step(0., y) * step(y, 1.);
            float isolated = 1. - max(vSupport.x, vSupport.y);
            return vec4(lip, alpha * (dug ? 1. : 0.65 * isolated));
          }
          float slope = fract(y * 2.45 + side * 0.37);
          float chip = abs(fract(y * 5.3 + side * 0.75) - 0.5);
          float width = 0.036 + abs(slope - 0.45) * 0.19 + chip * 0.085;
          if (!dug) width *= 0.66;
          float cut = max(x - width, max(y - 1.055 + x * 0.58, 0.055 - y + x * 0.5));
          float d = max(cut, -0.055 - x);
          vec3 face = uClay * (0.56 + 0.49 * y - 0.21 * step(0.45, slope));
          float light = max(smoothstep(0.86, 1., y), smoothstep(-0.079, -0.044, cut));
          vec3 rock = mix(face, lip, light * (dug ? 0.93 : 0.55));
          vec3 ink = mix(rock, uClay * 0.31, smoothstep(-0.032, -0.006, d));
          float a = 1. - smoothstep(-0.012, 0.012, d);
          if (dug) {
            float pebble = abs(x + 0.065) + abs(y - 1.055 + side * 0.025) * 1.2 - 0.085;
            float cap = 1. - smoothstep(-0.012, 0.01, pebble);
            ink = mix(ink, mix(uClay * 0.68, lip, smoothstep(1.025, 1.085, y)), cap);
            a = max(a, cap);
          }
          return vec4(ink, max(a, 0.55 * (1. - smoothstep(0., 0.075, d))));
        }
        void main() {
          float kind = vShape.z; // negative = feet, 0..1 = ledge, 2..3 = pit, 4 = crumbled
          vec2 q = abs(vAt);
          vec3 ink = vec3(0.075, 0.021, 0.035);
          float a;
          if (kind < 0.0) {
            a = -kind * (1.0 - smoothstep(0.05, 1., length(q)));
          } else if (kind < 1.5) {
            vec2 d = (q - 1.) * 0.5 * vShape.xy + 0.65;
            a = kind * (1.0 - smoothstep(0., 0.64, length(max(d, 0.))));
          } else {
            vec4 rim = fracture(kind < 3.5);
            if (kind == 2. || kind > 3.5) {
              gl_FragColor = rim;
              return;
            }
            float t = kind - 2.;
            float pulse = 0.5 + 0.5 * cos(t * (13. + t * 12.));
            float sides = 1. - smoothstep(0.015, 0.13, abs(q.x - 0.78));
            float line = 1. - smoothstep(0.015, 0.08, abs(vAt.y + 0.78 - 1.47*t));
            a = max(sides * (1. - smoothstep(0.7, 1., q.y)), line * (1. - smoothstep(0.78, 0.9, q.x)));
            a *= (0.48 + pulse * 0.51) * smoothstep(0., 0.06, t);
            ink = mix(vec3(1., 0.39, 0.04), vec3(1., 0.96, 0.56), pulse);
            float behind = rim.a * (1. - a) * smoothstep(t - 0.12, t, vAt.y * 0.59 + 0.5);
            ink = (ink * a + rim.rgb * behind) / max(0.001, a + behind);
            a += behind;
          }
          gl_FragColor = vec4(ink, a);
        }`}),s=new ft(new ot,e,T*j+10);s.instanceMatrix.setUsage(ut),s.frustumCulled=!1,s.renderOrder=13,t.add(s),this.mesh=s}patch(t,e,s,o,n,h){this.matrix.makeScale(o,n,h).setPosition(t,e,s),this.mesh.setMatrixAt(this.count++,this.matrix)}support(t,e,s){const o=t.tileAt(e,s);return t.solidAt(e,s)||o==="H"||o==="F"&&!t.broken[s*T+e]?1:0}rim(t,e,s,o){this.matrix.makeScale(1.3,1.18,o).setPosition(z(e),_(s)+.5,.54),this.matrix.elements[8]=this.support(t,e-1,s),this.matrix.elements[9]=this.support(t,e+1,s),this.mesh.setMatrixAt(this.count++,this.matrix)}rebuild(t){t.chamber.zone===0?this.clay.set(1,.48,.2):t.chamber.zone===1?this.clay.set(.25,.8,.75):this.clay.set(.98,.29,.23),this.count=0;for(let e=0;e<j;e++)for(let s=0;s<T;s++){const o=t.tileAt(s,e),n=_(e);if(o==="F"&&t.broken[e*T+s])this.rim(t,s,e,4);else{if(o==="#"&&!t.solidAt(s,e))continue;if(o==="#"||o==="@"||o==="M"||o==="F"){const h=s;for(;s+1<T&&t.solidAt(s+1,e);)s++;this.patch(z((h+s)/2)+.08,n+.21,-.58,s-h+2.01,1.96,.49)}else(o==="$"||o==="S")&&this.patch(z(s),n+.035,.51,.98,.24,-.65)}}this.spans=this.count}feet(t,e,s){if(e.move==="gone"||e.move==="hang"||e.move==="climb")return;const o=zt(e,s),n=At(e,s),h=Math.ceil(n-.001),r=h-n;r<.8&&t.solidAt(Math.round(o),h+1)&&this.patch(z(o),_(h)+.045,.51,1.28,.28,-.62+r*.75)}update(t,e){this.count=this.spans,this.feet(t,t.player,e);for(const o of t.guards)this.feet(t,o,e);for(const o of t.pits)this.rim(t,o.c,o.r,3-Math.min(1,o.left/X));this.mesh.count=this.count;const s=this.mesh.instanceMatrix;this.range.count=this.count*s.itemSize,s.clearUpdateRanges(),s.updateRanges.push(this.range),s.needsUpdate=!0}}function ks(){const d=rt();return d.fragmentShader=d.fragmentShader.replace("float ndl =",`
    vec2 at = vWorld.xy + vWorld.z * vec2(0.53, 0.86);
    vec4 clay = texture2D(uNoise, at * 0.24);
    float wet = smoothstep(0.4, 0.8, gloss);
    albedo = vColor * (1.0 + (clay.r - 0.5) * (0.8 - wet * 0.4));
    n = normalize(n + vec3(clay.gb - 0.5, 0.0) * (0.21 - 0.1 * wet));
    float ndl =`),d}function Te(){const d=rt();return d.fragmentShader=d.fragmentShader.replace("float ndl =",`
    vec2 at = vWorld.xy + vWorld.z * vec2(0.53, 0.86);
    vec4 wash = texture2D(uNoise, at * 0.224);
    vec4 grit = texture2D(uNoise, at * 0.59);
    float grain = grit.g - 0.5;
    float wear = smoothstep(0.58, 0.84, wash.g + grain * 0.44);
    float pit = smoothstep(0.84, 1.0, grit.b + grain * 0.33 + (wash.r - 0.5) * 0.55);
    float lip = smoothstep(0.76, 0.96, grit.b) * (1.0 - pit);
    // A warm lower edge to the dimples and broken, sunlit bevels.
    float rough = 1.0 - 0.72 * metal;
    albedo *= 1.0 + rough * (0.44 * (wash.r - 0.5) + 0.49 * grain
      - 0.33 * pit + lip * 0.085 + (wear - 0.23) * 0.18);
    albedo += (albedo + 0.11) * vec3(0.72, 0.49, 0.24) * wear * edge;
    n = normalize(n + rough * vec3(wash.g - 0.5, grain, 0.0) * 0.24);
    float ndl =`),d}const wt=["sand","water","gold"],se=[[.95,.5,.18],[.22,.62,.56],[.78,.2,.14]],ie=[1,4,1,3,1,2,4,1,3],Tt=[[.99,.69,.4],[.75,.76,.82],[.85,.62,.52]];class Ss{groups=[];batches=new Map;pose={scale:q};shadows;terrain=[];idols=[];bricks=wt.map(t=>ie.map(e=>`tiles.${t}${e}`));falseBricks=wt.map(t=>`tiles.false_${t}`);ghost=[.55,.75,1];centre=1/0;dirty=!0;floorDirty=!0;loose=[];brickCounts=new Int16Array(4);brickMeshes=[];zone=0;drops=[];closing=[];wasMoving=!1;wasClosing=!1;showExit=!1;constructor(t,e){this.shadows=new Ms(t);const s=rt(),o=Te(),n=ks(),h=Gt(),r=(i,a,l=!0)=>{const c=i.startsWith("treasure"),p=c||i.includes("ladder")||i.includes("bar")||i.endsWith("fern")?s:i.startsWith("tiles.mud")?n:o,u=new Y(t,e.get(i),p,{cap:a,outline:h,shadow:l});this.batches.set(i,u),(c?this.idols:this.terrain).push(u)};for(const i of wt){for(let a=1;a<=4;a++)r(`tiles.${i}${a}`,250);r(`tiles.false_${i}`,60)}r("tiles.hard1",200),r("tiles.hard2",200),r("tiles.hard3",250),r("tiles.mud",100),r("tiles.mud_l",100),r("tiles.mud_r",100),r("tiles.mud_a",100),r("tiles.mud_b",100),r("tiles.ladder",200,!E.lite),r("tiles.exit_ladder",20),r("tiles.bar",120,!E.lite),r("tiles.bar_end",60,!1),r("tiles.fern",60,!E.lite);for(let i=1;i<=4;i++)r(`treasure.idol${i}`,40,!E.lite);for(const i of wt)this.brickMeshes.push([1,2,3,4].map(a=>this.batches.get("tiles."+i+a)));if(this.loose.push(...this.terrain),E.touch){const i=a=>{const l=a.map(c=>this.batches.get("tiles."+c));this.groups.push(new Ft(t,l));for(const c of l)this.loose.splice(this.loose.indexOf(c),1)};i(["hard1","hard2","hard3"]),i(["mud_l","mud_r","mud_a","mud_b"]),i(["bar","bar_end"])}}setZone(t){this.zone=t,this.dirty=!0}touch(t=!0){this.dirty=!0,t&&(this.floorDirty=!0)}goldDropped(t,e){this.drops.push({c:t,r:e,age:0})}pitClosed(t,e){this.closing.push({c:t,r:e,age:0})}reset(){this.drops.length=0,this.closing.length=0,this.touch()}put(t,e,s,o,n,h){this.batches.get(t).add(z(e),s,o,n,h)}brick(t,e){return this.bricks[this.zone][(t+e*5)%ie.length]}advance(t,e,s){for(let o=t.length-1;o>=0;o--)t[o].age+=e,t[o].age>s&&(t[o]=t[t.length-1],t.pop())}update(t,e,s,o=1){let n=this.closing.length>0;for(const i of t.pits)i.left<=X&&(n=!0);if(this.advance(this.closing,s,.22),this.advance(this.drops,s,.6),this.gold(t,e),this.dirty&&this.shadows.rebuild(t),this.shadows.update(t,o),this.dirty=!1,!n&&!this.wasMoving&&!this.floorDirty)return;const h=this.brickMeshes[this.zone];if(!this.floorDirty&&!this.closing.length&&!this.wasClosing){for(let i=0;i<4;i++)h[i].count=this.brickCounts[i];for(const i of t.pits)i.left<X&&this.pit(i.c,i.r,i.left,e);for(const i of h)i.end();this.wasMoving=n;return}this.wasClosing=this.closing.length>0,this.wasMoving=n,this.floorDirty=!1;for(const i of this.terrain)i.begin();const r=this.pose;for(let i=0;i<j;i++)for(let a=0;a<T;a++){const l=t.tileAt(a,i);if(l==="."||l==="$")continue;const c=_(i);if(r.scale=q,r.sx=q,r.sy=q,r.tint=null,r.phase=0,l==="#")t.solidAt(a,i)&&(r.tint=Tt[this.zone],this.solid(this.brick(a,i),a,i,c));else if(l==="F")r.tint=Tt[this.zone],t.broken[i*T+a]||this.put(this.falseBricks[this.zone],a,c,0,0,r);else if(l==="@"){const f=a%6===0||t.tileAt(a-1,i)!=="@"||t.tileAt(a+1,i)!=="@"||a===T-1;this.put(f?Rt(a,i)<.7?"tiles.hard1":"tiles.hard2":"tiles.hard3",a,c,0,0,r)}else if(l==="M"){const f=t.tileAt(a-1,i)==="M",p=t.tileAt(a+1,i)==="M",u=(a+i)%2?"tiles.mud_a":"tiles.mud_b";this.put(f?p?u:"tiles.mud_r":p?"tiles.mud_l":"tiles.mud",a,c,0,0,r)}else l==="H"?this.put(this.isExit(t,a,i)?"tiles.exit_ladder":"tiles.ladder",a,c,-.02,0,r):l==="E"&&this.showExit?(r.tint=this.ghost,this.put("tiles.exit_ladder",a,c,-.02,0,r)):l==="-"?(this.put("tiles.bar",a,c,.05,0,r),t.tileAt(a+1,i)!=="-"&&this.batches.get("tiles.bar_end").add(z(a)+.5,c,.05,0,r),t.tileAt(a-1,i)!=="-"&&this.batches.get("tiles.bar_end").add(z(a)-.5,c,.05,0,r)):l==="S"&&this.put("tiles.fern",a,c,.3,0,r)}for(let i=0;i<4;i++)this.brickCounts[i]=h[i].count;for(const i of t.pits)i.left<X&&this.pit(i.c,i.r,i.left,e);for(const i of this.loose)i.end();for(const i of this.groups)i.update()}isExit(t,e,s){return t.exitOpen&&t.chamber.rows[s]?.[e]==="E"}solid(t,e,s,o){const n=this.pose;for(const h of this.closing){if(h.c!==e||h.r!==s)continue;const r=Math.sin(Math.min(1,h.age/.22)*Math.PI)*.1;n.sy=q*(1+r),n.sx=q*(1-r*.4)}this.put(t,e,o,0,0,n)}pit(t,e,s,o){const n=this.pose,h=N(1-s/X,0,1),r=Math.sin(o*60)*.017*h;n.tint=Tt[this.zone],n.scale=q,n.sx=q*.96,n.sy=q*(.04+h*.87),this.batches.get(this.brick(t,e)).add(z(t)+r,_(e),-.03,0,n)}gold(t,e){for(const o of this.idols)o.begin();const s=this.pose;s.tint=null,s.phase=0;for(let o=0;o<j;o++)for(let n=0;n<T;n++){if(t.tiles[o*T+n]!=="$"||this.centre!==1/0&&Math.abs(z(n)-this.centre)>7.6)continue;let h=0;for(const i of this.drops)i.c===n&&i.r===o&&(h=Math.abs(Math.sin(i.age*11))*.45*Math.max(0,1-i.age*1.8));const r=e*2.2+n*.7+o;s.scale=q*1.12,s.sx=s.scale,s.sy=s.scale,this.idols[n*3+o&3].add(z(n),_(o)+.04+h+Math.max(0,Math.sin(r))*.05,.12,Math.PI/2-.35+Math.sin(r*.5)*.35,s)}for(const o of this.idols)o.end()}}const kt=0,B=1,U=2,nt=3,zs=4,it=700;class As{mesh;place;look;kind;attributes;ranges=[{start:0,count:0},{start:0,count:0},{start:0,count:0}];live=new Uint8Array(it);p=new Float32Array(it*12);c=new Float32Array(it*6);next=0;still=0;extra=new Float32Array(576);constructor(t){const e=new ot(2,2),s=new Pt;s.index=e.index,s.setAttribute("position",e.getAttribute("position"));const o=()=>new be(new Float32Array((it+48)*4),4).setUsage(ut);this.place=o(),this.look=o(),this.kind=o(),this.attributes=[this.place,this.look,this.kind],s.setAttribute("iPlace",this.place),s.setAttribute("iLook",this.look),s.setAttribute("iKind",this.kind);const n=new J({transparent:!0,depthWrite:!1,blending:He,blendSrc:$e,blendDst:Ge,uniforms:{uTime:A.uTime,uNoise:A.uNoise},vertexShader:`
        attribute vec4 iPlace;
        attribute vec4 iLook;
        attribute vec4 iKind;
        varying vec2 vAt;
        varying vec4 vLook;
        varying vec4 vKind;
        void main() {
          vAt = position.xy;
          vLook = iLook;
          vKind = iKind;
          float c = cos(iKind.y);
          float s = sin(iKind.y);
          vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iPlace.w;
          if (iKind.x > 3.5) q.y *= 1.55;
          gl_Position = projectionMatrix * viewMatrix * vec4(iPlace.xy + q, iPlace.z, 1.0);
        }`,fragmentShader:`
        uniform float uTime;
        uniform sampler2D uNoise;
        varying vec2 vAt;
        varying vec4 vLook;
        varying vec4 vKind;
        void main() {
          float d = length(vAt);
          vec3 rgb = vLook.rgb;
          float a = vLook.a;
          float cover = 0.0;
          if (vKind.x < 0.5) {
            float n = texture2D(uNoise, vAt * 0.16 + vKind.w).r;
            float edge = d + (n - 0.5) * 0.7;
            a *= smoothstep(0.9, 0.72, edge);
            float lit = 0.54 + 0.58 * smoothstep(0.5, -0.6, dot(vAt, vec2(0.45, -0.75)) + (n - 0.5) * 0.6);
            rgb *= lit * mix(vec3(0.75, 0.56, 0.46), vec3(1.), smoothstep(0.15, 0.33, 1.0 - edge));
            cover = 1.0;
          } else if (vKind.x < 1.5) {
            float g = max(0.0, 1.0 - d);
            a *= g * g;
          } else if (vKind.x < 2.5) {
            vec2 q = abs(vAt);
            float ray = max(0.0, 1.0 - (q.x + q.y + 7.0 * min(q.x, q.y)) * 1.05);
            a *= smoothstep(0.0, 0.35, ray) + 0.35 * max(0.0, 1.0 - d * 1.6);
            rgb += 0.6 * ray;
          } else if (vKind.x < 3.5) {
            float w = mix(0.16, 0.055, vKind.z);
            a *= 1.0 - smoothstep(0.0, w, abs(d - 0.8));
          } else {
            vec2 q = vAt;
            float t = uTime * 1.5 + vKind.w * 9.0;
            float up = q.y * 0.5 + 0.5;
            q.x += (texture2D(uNoise, vec2(q.x * 0.10 + vKind.w, q.y * 0.18 - t * 0.55)).r - 0.5) * 1.1 * up;
            float w = 0.62 * sqrt(max(0.0, 1.0 - up)) * smoothstep(-0.05, 0.22, up);
            float body = smoothstep(w, w * 0.35, abs(q.x)) * step(0.001, w);
            float core = smoothstep(w * 0.62, 0.0, abs(q.x)) * smoothstep(0.75, 0.1, up);
            rgb = mix(vec3(1.0, 0.36, 0.05), vec3(1.0, 0.72, 0.16), core);
            rgb = mix(rgb, vec3(1.0, 0.97, 0.75), smoothstep(0.45, 1.0, core));
            a *= body;
            cover = 0.75;
          }
          if (a < 0.004) discard;
          // Premultiply after display conversion. A dim edge must not turn
          // into a bright disc when several sprites overlap.
          gl_FragColor = vec4(rgb, a * cover);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          gl_FragColor.rgb *= a;
        }`}),h=new Z(s,n);h.frustumCulled=!1,h.renderOrder=20,this.mesh=h,t.add(h)}burst(t,e,s){const o=s.life??.5;for(let n=0;n<s.count;n++){const h=s.angle===void 0?Math.random()*Math.PI*2:s.angle+(Math.random()-.5)*(s.cone??1),r=(s.speed??2)*(.45+.75*Math.random()),i=(s.spread??0)*Math.sqrt(Math.random()),a=Math.random()*Math.PI*2;this.emit(t+Math.cos(a)*i,e+Math.sin(a)*i,s.z??.62,Math.cos(h)*r,Math.sin(h)*r+(s.up??0),s.color,s.kind??kt,(s.size??.2)*(.7+.6*Math.random()),o*(.7+.6*Math.random()),s.alpha??1,s.grow??1,s.gravity??0,s.drag??2)}}emit(t,e,s,o,n,h,r,i,a,l=1,c=1,f=0,p=0){const u=this.next;this.next=(u+1)%it,this.live[u]=1;const m=this.p,g=u*12;m[g]=t,m[g+1]=e,m[g+2]=s,m[g+3]=o,m[g+4]=n,m[g+5]=a,m[g+6]=a,m[g+7]=i,m[g+8]=c,m[g+9]=f,m[g+10]=p,m[g+11]=r===U?0:Math.random()*6.28;const v=this.c,w=u*6;v[w]=h[0],v[w+1]=h[1],v[w+2]=h[2],v[w+3]=l,v[w+4]=r,v[w+5]=Math.random()}hold(t,e,s,o,n,h,r,i=0){if(this.still>=48)return;const a=this.still++*12,l=this.extra;l[a]=t,l[a+1]=e,l[a+2]=s,l[a+3]=n,l[a+4]=h[0],l[a+5]=h[1],l[a+6]=h[2],l[a+7]=r,l[a+8]=o,l[a+9]=0,l[a+10]=0,l[a+11]=i}clear(){this.live.fill(0)}update(t){const{p:e,c:s}=this,o=this.place.array,n=this.look.array,h=this.kind.array;let r=0;for(let i=0;i<this.still;i++,r++){const a=i*12;for(let l=0;l<4;l++)o[r*4+l]=this.extra[a+l],n[r*4+l]=this.extra[a+4+l],h[r*4+l]=this.extra[a+8+l]}this.still=0;for(let i=0;i<it;i++){if(!this.live[i])continue;const a=i*12;if(e[a+5]-=t,e[a+5]<=0){this.live[i]=0;continue}const l=Math.exp(-e[a+10]*t);e[a+3]*=l,e[a+4]=e[a+4]*l-e[a+9]*t,e[a]+=e[a+3]*t,e[a+1]+=e[a+4]*t;const c=1-e[a+5]/e[a+6],f=i*6;o[r*4]=e[a],o[r*4+1]=e[a+1],o[r*4+2]=e[a+2],o[r*4+3]=e[a+7]*(1+(e[a+8]-1)*(1-(1-c)*(1-c)))*Math.min(1,.4+c*8),n[r*4]=s[f],n[r*4+1]=s[f+1],n[r*4+2]=s[f+2],n[r*4+3]=s[f+3]*(c<.6?1:(1-c)/.4),h[r*4]=s[f+4],h[r*4+1]=e[a+11],h[r*4+2]=c,h[r*4+3]=s[f+5],r++}this.mesh.geometry.instanceCount=r,this.mesh.visible=r>0;for(let i=0;i<this.attributes.length;i++){const a=this.attributes[i];a.clearUpdateRanges(),this.ranges[i].count=r*4,a.updateRanges.push(this.ranges[i]),a.needsUpdate=!0}}}const Ut=1,Ie=2,Ps=3,Cs=4,_e=5,qs=6,Wt=.24,Ts=new L().makeRotationZ(Math.PI+.09).scale(new O(1.06,1,1)).setPosition(-4.28,11.91,-10.08),V=new L().makeRotationY(Math.PI/2).multiply(new L().makeRotationZ(1.01)).setPosition(-13,15.4,-1.95),It=new L().makeRotationZ(-.643).multiply(new L().makeRotationY(-.407)).scale(new O(1.27,1,1)).setPosition(7.45,6.9,6.2),Is=new L().makeScale(-1,1,1),ae=new L().makeScale(1,-1,1),oe=new L().makeRotationX(Math.PI);class _s{tool=new L;grip=new we;axes=new L;frame=new L;temp=new L;position=new O;rotation=new Et;scale=new O;start=new O;turn=new Et;stretch=new O;previous;fromLadder=!1;carrySide=1;elapsed=1;reset(){this.previous=void 0,this.elapsed=1}update(t,e,s,o){const n=e.spin===Ut||e.spin===_e,h=n?Ts:e.spin===Ie?V:It;this.previous&&h!==this.previous&&(this.fromLadder=this.previous===V,this.start.copy(this.position),this.turn.copy(this.rotation),this.stretch.copy(this.scale),this.elapsed=0);const r=this.axes;t.getMatrixAt(0,r),r.elements[12]=r.elements[13]=0,r.elements[14]-=Wt,s<0&&r.premultiply(Is);const i=this.frame;if(n){const a=r.elements,l=this.fromLadder&&this.elapsed<1/12?Math.sign(a[0]):N(a[0]/(.7*e.sx),-1,1);this.carrySide=Math.sign(l);const c=e.spin===Ut?Math.cos(e.phase)*e.stride:0,f=(1.2*Math.sin(e.phase)**2-.45)*e.stride,p=9.6-.88*l*c+(1-Math.abs(l))*2,u=13+f-l*c*1.45,m=10.3*l,g=.22-l*.105*c,v=1-l*l;i.makeRotationZ(P(-Math.PI-g,g,(l+1)/2)).multiply(this.temp.makeRotationY(-1.05*v)),i.scale(this.scale.set(1.13*e.scale,e.scale,e.scale)),i.setPosition(this.position.set(p,u,m).applyMatrix4(r)),i.elements[14]=Math.max(i.elements[14],.49+v*.22),this.grip.w=l}else h===V?(i.copy(V),i.elements[14]+=1.05*Math.sin(e.phase)*e.stride+e.open,i.premultiply(r).multiply(oe)):(i.makeTranslation(3.18,16.74,0).multiply(this.temp.makeRotationZ(1.9*e.open)).multiply(this.temp.makeTranslation(-3.18,-16.74,0)).multiply(It).premultiply(r),s<0&&i.multiply(ae));if(this.previous=h,this.elapsed+=o,i.decompose(this.position,this.rotation,this.scale),this.elapsed<1/12){const a=1-k(this.elapsed*(h===It?15:12));this.position.lerp(this.start,a),this.rotation.slerp(this.turn,a),this.scale.lerp(this.stretch,a),(h===V||this.fromLadder)&&(this.position.z+=1.65*a*(1-a)),i.compose(this.position,this.rotation,this.scale)}if(h===V&&i.multiply(oe),s<0&&i.multiply(ae),i.premultiply(r.invert()),n&&this.grip.set(i.elements[12],i.elements[13],i.elements[14],this.grip.w),h===V){const a=1-k((this.elapsed-.045)*29);this.grip.set(i.elements[12],i.elements[13],i.elements[14],a*this.carrySide)}this.tool.multiplyMatrices(i,this.temp.copy(h).invert())}}const Ls=`
  #ifdef USE_INSTANCING
  float rig = iMore.x;
  float phase = iAnim.x;
  float sideSign = part == 1.0 || part == 3.0 ? 1.0 : -1.0;
  bool pair = part == 1.0 || part == 2.0;
  if (part == 13.0 && rate == 0.0) {
    p = (uTool * vec4(p, 1.0)).xyz;
    n = mat3(uTool) * n;
    return;
  }
  if (part == 13.0 && rate > 1.89 && rate < 1.91) {
    // Follow the moving handle into the wind-up, fixed at the shoulders.
    float reach = smoothstep(1.0, 9.0, length(q.xy));
    float a = iMore.w * rate;
    p = mix(o + vec3(turn(q.xy, a), q.z), (uTool * vec4(p, 1.0)).xyz, reach);
    n = mix(vec3(turn(n.xy, a), n.z), mat3(uTool) * n, reach);
    return;
  }
  if ((rig == 1.0 || rig == 5.0) && iMore.y > 0.6 && iMore.y < 0.62 &&
      (part == 3.0 || part == 4.0)) {
    // Both hands meet as the body turns through front view.
    float hold = 1.0 - smoothstep(0.0, 0.9, -sideSign * uGrip.w);
    if (hold > 0.0) {
      vec3 hand = (part == 3.0 ? vec3(5.34, 11.96, 9.72) : vec3(-4.28, 11.91, -10.08)) - o;
      vec3 target = mix(hand, uGrip.xyz - o, hold);
      float angle = atan(target.y, target.x) - atan(hand.y, hand.x);
      float weight = smoothstep(0.0, 0.72, dot(q, hand) / dot(hand, hand));
      q.xy = turn(q.xy, angle);
      hand.xy = turn(hand.xy, angle);
      p = o + q + weight * (target - hand);
      n.xy = turn(n.xy, angle);
      return;
    }
  }
  if (rig == 6.0) {
    float w = -iMore.z;
    float lane = iMore.y;
    if (part == 3.0 || part == 4.0) {
      // Brace the inside palm against the chest. Keep the wave on
      // the outside in depth, with a narrow arc over the shoulder.
      float s = sideSign;
      float tuck = 1.0 - max(0.0, -s * lane);
      float wave = sin(phase + s * 0.6);
      float a = mix(-s * (0.45 + wave * 0.45), -2.08 - 0.50 * s + wave * 0.13, tuck);
      a = mix(-s * sin(phase) * 0.9 * stride * rate, a, w);
      float wrist = smoothstep(26.0, 39.0, p.y);
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      float bend = w * smoothstep(o.y - 1.0, 29.0, position.y);
      float narrow = mix(2.0, 4.35, iAnim.z) + 1.2 * tuck * abs(lane);
      q.z -= s * (bend * narrow + w * wrist * mix(-0.5, 4.1, tuck));
      q.y += w * wrist * tuck * (7.0 + wave);
      if (tuck < 1.0) {
        vec2 palm = turn(vec2(-s * 11.4, 41.98 - s * 0.51 - o.y), a);
        vec2 pivot = vec2(palm.x, s * 12.34 - o.z - s * w * (narrow - 0.5));
        float show = -0.86 * wrist * w * (1.0 - tuck);
        q.xz = pivot + turn(q.xz - pivot, show);
        n.xz = turn(n.xz, show);
      }
      p = o + q;
      // Fold the last part of an outward wave back towards the shoulder.
      // iMore.w is the body's horizontal offset from the pit centre.
      vec3 across = vec3(instanceMatrix[0].x, instanceMatrix[1].x, instanceMatrix[2].x);
      float x = iMore.w + dot(across, p);
      float extra = max(0.0, abs(x) - 0.60);
      p -= across * (sign(x) * w * extra * extra / ((extra + 0.12) * dot(across, across)));
      return;
    }
    if (part == 0.0 && o.x < -3.0) p.z = mix(p.z, o.z, w);
    if (part == 0.0 && o.y > 20.0) {
      if (o.y > 25.0) p.z *= 1.0 + w * iAnim.z * 0.16;
      else p.y = mix(p.y, o.y + q.y * 0.86, w * iAnim.z);
    }
    p.z += lane * w * iAnim.z * 3.25 * (1.0 - smoothstep(4.0, 21.0, p.y));
    // Lower shins behind the luminous rim without burying the faces.
    p.x -= 16.0 * w * (1.0 - smoothstep(9.0, 23.0, p.y));
    return;
  }
  if (rig == 5.0) {
    if (pair) return;
    bool mummy = iMore.y < 0.54;
    bool jackal = iMore.y > 0.64;
    float shift = iAnim.z;
    float beat = iMore.w;
    float follow = sin(phase * 3.6 - 0.8);
    if (part == 0.0 && o.y > 20.0) {
      // Rigid head about the neck. Look toward the viewer from either side.
      float glance = sign(instanceMatrix[0].x) * (jackal ? 0.24 : 0.56) * beat + shift * 0.065;
      float nod = (mummy ? -0.28 : 0.11) * beat + follow * 0.034;
      if (jackal) {
        float ear = smoothstep(35.0, 45.0, p.y);
        p.z += ear * sign(p.z) * (3.7 * beat + 0.6 * follow);
        p.x -= ear * beat * (p.z > 0.0 ? 4.6 : 1.4);
      }
      q.xy = turn(p.xy - o.xy, nod);
      q.z = p.z - o.z;
      q.xz = turn(q.xz, glance);
      p = o + q;
      n.xy = turn(n.xy, nod);
      n.xz = turn(n.xz, glance);
    } else if (part == 3.0 || part == 4.0) {
      float a = -sideSign * (0.14 * follow + 0.23 * beat) * rate;
      if (mummy) a -= 0.14 + 0.34 * beat;
      p.xy = o.xy + turn(q.xy, a);
      n.xy = turn(n.xy, a);
    } else if (part == 6.0 || (jackal && o.x < -3.0)) {
      float tip = smoothstep(0.0, 12.0, abs(q.x));
      p.y += tip * (1.85 * sin(phase * 3.6 + q.x * 0.13) + beat * 2.1 - (jackal ? 0.0 : 2.0));
      p.z += tip * (jackal ? 3.8 : 1.8) * sin(phase * 3.1 + q.x * 0.09);
    }
    float weight = smoothstep(8.0, 22.0, p.y);
    p.z += weight * shift * (mummy ? 2.2 : 1.25);
    p.x += (p.y - 10.0) * (shift * 0.039 + (mummy ? 0.105 : -0.033) * beat);
    return;
  }
  // One half-cycle planted, the other returning. The plant is linear in grid distance.
  float t = mod(phase / 3.14159265 + (sideSign < 0.0 ? 1.0 : 0.0), 2.0);
  // Feet reach the lower rung midway through the hand stroke.
  if (rig == 2.0 && o.y < 14.0) t = mod(t + 0.5, 2.0);
  float flight = max(t - 1.0, 0.0);
  float arc = sin(flight * 3.14159265);
  float travel = t <= 1.0 ? 0.5 - t : smoothstep(0.0, 1.0, flight) - 0.5;
  if (rig == 1.0) {
    if (pair) {
      // Rigid sole, bending at the knee. Project the stance length onto the floor.
      float dx = iMore.y / max(abs(instanceMatrix[0].x), 0.030);
      float lift = arc * stride;
      float shoe = 1.0 - smoothstep(5.0, o.y, p.y);
      float pitch = -0.39 * sin(6.2831853 * flight) * stride * shoe;
      p.xy = vec2(0., 3.) + turn(p.xy - vec2(0., 3.), pitch);
      n.xy = turn(n.xy, pitch);
      // Reduce the unequal apparent lengths of the two steps in three-quarter view.
      float stagger = 1.4 - 2.8 * instanceMatrix[2].x * sign(instanceMatrix[0].x) / max(abs(instanceMatrix[0].x), 0.03);
      p.x += (travel * dx + sideSign * stagger) * stride * shoe + 2.5 * lift * (1.0 - shoe);
      p.y += lift * (iMore.y < 0.54 ? 3.3 : 5.4) * shoe;
      return;
    }
    float swing = cos(phase) * stride;
    if (part == 3.0 || part == 4.0) {
      float a = -sideSign * (swing * 0.78 + iMore.w) * rate;
      p.xy = o.xy + turn(q.xy, a);
      n.xy = turn(n.xy, a);
    }
    if (part == 6.0) {
      float tail = smoothstep(0.0, 12.0, abs(q.x));
      p.y += tail * (sin(phase * 2.0 + q.x * 0.17) * stride * 1.6
          + sin(time * 3.4 + place.x + q.x * 0.1) - (1.0 - stride) * 2.0);
      p.z += tail * 1.4 * sin(phase - 1.2) * stride;
    }
    float twist = 0.10 * swing;
    p.xz = turn(p.xz, twist);
    n.xz = turn(n.xz, twist);
    p.x += (p.y - 10.) * (0.095 * stride + iAnim.z);
    p.y += (1.2 * sin(phase) * sin(phase) - 0.45) * stride;
    return;
  }
  if (rig == 4.0 && (part == 3.0 || part == 4.0)) {
    // Reaching down for the bar during a fall. Use the spread hands on
    // the falling model until the arms actually take the weight.
    vec3 palm = o.y < 20.0 ? vec3(-sideSign * 14.77, 30.3, sideSign * 13.42)
       : vec3(-sideSign * (o.y < 22.0 ? 10.92 : 11.67), 41.98 - sideSign * 0.51, sideSign * 12.34);
    float reach = smoothstep(o.y, palm.y - 3.0, p.y);
    float a = -sideSign * sin(phase) * 0.9 * stride * rate;
    p.xy = o.xy + turn(q.xy, a);
    n.xy = turn(n.xy, a);
    mat3 axes = mat3(instanceMatrix);
    vec3 off = vec3(-sideSign * 0.44, 0.875, 0.05 - instanceMatrix[3].z) - axes * palm;
    p += reach * iMore.y * vec3(dot(off, axes[0]) / dot(axes[0], axes[0]),
                                dot(off, axes[1]) / dot(axes[1], axes[1]),
                                dot(off, axes[2]) / dot(axes[2], axes[2]));
    return;
  }
  if (rig == 2.0 || rig == 3.0) {
    bool ladder = rig == 2.0;
    bool hand = o.y > 14.0;
    vec3 delta = vec3(0.0);
    float weight = 0.0;
    if (pair) {
      // Solve in world space, then transform the correction back along the
      // orthogonal instance axes. Keep the glove rigid around the grip.
      vec3 anchor;
      vec3 target;
      if (ladder) {
        bool hero = iMore.y > 35.0;
        float h = iMore.y + sideSign * (hero ? 2.87 : 3.45);
        anchor = hand ? vec3(10.92, h, sideSign * (hero ? 9.48 : 10.0))
                      : vec3(5.0, (hero ? 3.1 : 3.5) + sideSign * 2.45, -sideSign * 5.5);
        target = vec3(hand ? 0.287 * sideSign : -0.216 * sideSign,
                      (hand ? 1.666667 : 0.166667) + travel / 3.0,
                      (hand ? 0.055 : 0.1) + arc * 0.12);
        // Settle onto the last rung, then push down on the rail caps.
        float cap = -iMore.z;
        float brace = smoothstep(0.0, 0.24, target.y - cap + 0.08);
        target.y = min(target.y, cap + (hand ? 0.02 : 0.10));
        if (hand) {
          target.x += sideSign * brace * 0.065;
          target.z = mix(target.z, 0.06, brace);
        }
        weight = hand ? clamp((p.y - o.y) / (h - 2.9 - o.y), 0.0, 1.0)
                      : 1.0 - smoothstep(anchor.y + 2.0, o.y + 1.0, p.y);
        if (!hand) weight *= iAnim.z;
      } else {
        anchor = vec3(-sideSign * abs(iMore.y), 40.0, 0.0);
        target = vec3(travel * 0.5, 0.875 + 0.09 * arc, 0.05 + arc * 0.18 * sideSign);
        if (iMore.z < 0.0) {
          float end = sign(iMore.y);
          float room = -iMore.z - 1.0;
          float inside = step(0.0, end * sideSign);
          vec3 hold = vec3(end * (room - 0.21 * inside), 0.875, 0.05);
          target = mix(target, hold, 1.0 - smoothstep(0.0, 0.39, room));
          target.x = end * min(end * target.x, room);
        }
        weight = clamp((p.y - o.y) / (37.0 - o.y), 0.0, 1.0);
      }
      mat3 axes = mat3(instanceMatrix);
      vec3 off = target - axes * anchor;
      off.z -= instanceMatrix[3].z;
      delta = vec3(dot(off, axes[0]) / dot(axes[0], axes[0]),
                   dot(off, axes[1]) / dot(axes[1], axes[1]),
                   dot(off, axes[2]) / dot(axes[2], axes[2]));
      if (!ladder) {
        delta.y += 40.0 - 0.875 / axes[1].y - iMore.w;
        vec2 arm = anchor.xy - o.xy;
        vec2 to = arm + delta.xy;
        float bend = atan(to.y, to.x) - atan(arm.y, arm.x);
        p.xy = o.xy + turn(q.xy, bend);
        n.xy = turn(n.xy, bend);
        delta.xy += arm - turn(arm, bend);
        // Leave space for the helmet between the sleeves.
        if (abs(iMore.y) < 6.0) p.z += sideSign * 2.6 * sin(weight * 3.14159265);
      } else if (hand) {
        float stow = iMore.y > 35.0 ? max(0.0, uGrip.w * sideSign) : 0.0;
        if (stow > 0.0) {
          // The glove reaches sideways to the sling. Turn in 3D about
          // the shoulder, keeping the hand round as the sleeve shortens.
          vec3 arm = anchor - o;
          vec3 reach = mix(arm + delta, uGrip.xyz - o, stow);
          vec3 axis = cross(normalize(arm), normalize(reach));
          float d = 1.0 / max(0.01, 1.0 + dot(normalize(arm), normalize(reach)));
          float t = clamp(dot(q, arm) / dot(arm, arm), 0.0, 1.0);
          q -= arm * t;
          p = o + reach * t + q + cross(axis, q + d * cross(axis, q));
          n += cross(axis, n + d * cross(axis, n));
          return;
        }
        // Rotate the whole sleeve down before applying the residual reach.
        // Pure translation folds the wrist through the elbow at the top.
        vec2 upper = anchor.xy - o.xy;
        vec2 to = upper + delta.xy;
        float bend = atan(to.y, max(2.0, to.x)) - atan(upper.y, upper.x);
        p.xy = o.xy + turn(q.xy, bend);
        n.xy = turn(n.xy, bend);
        delta.xy += upper - turn(upper, bend);
        p.z += sideSign * max(0.0, length(upper) - length(to)) * weight * (1.0 - weight);
      }
    }
    if (!ladder) {
      // Pull the shoulders up between fixed hands on the mount and dismount.
      p.y += iMore.w;
      if (pair) p.z += sideSign * weight * (1.0 - weight) * iMore.w;
      float angle = (1.0 - weight) * iAnim.z;
      p.xy = vec2(0., 40.) + turn(p.xy - vec2(0., 40.), angle);
      n.xy = turn(n.xy, angle);
      if (part == 3.0 || part == 4.0) {
        float kick = sideSign * (0.25 * sin(phase) * stride + 0.06 * sin(time * 3.0));
        p.xy = o.xy + turn(p.xy - o.xy, kick);
        n.xy = turn(n.xy, kick);
      }
    } else {
      p.z += (1.0 - weight) * (1.05 * sin(phase) * stride + iMore.w);
    }
    p += delta * weight;
    return;
  }
  #endif
`;function _t(d,t){const e="float stride = iAnim.y;";if(!d.vertexShader.includes(e))throw new Error("Missing kit3d stride channel");return d.uniforms.uTool={value:t.tool},d.uniforms.uGrip={value:t.grip},d.vertexShader=`uniform mat4 uTool; uniform vec4 uGrip;
`+d.vertexShader.replace(e,e+Ls),d}const St=Math.PI,ht=St/2;function re(d,t,e,s,o){if(d.move==="run"&&d.c+d.dx===e&&(s===d.r||s===d.r+1)){const n=Math.abs(zt(d,o)-e);if(n<.52&&(s===d.r||!Ht(t.tileAt(e,d.r))))return 2-n-(s-d.r)}return d.c!==e?-1:d.move==="fall"&&d.r<s&&(s===d.r+1||!t.solidAt(e,d.r+1)&&!Ht(t.tileAt(e,d.r+1)))?2-(s-At(d,o)):d.r!==s?-1:d.move==="escape"?1/0:d.move==="trapped"?2+d.age:-1}class ne{constructor(t=-1,e=!1){this.id=t,this.jackal=e,this.offset=(t+1)*2.39996,this.step=t<0?.61:e?.67:.51,this.period=3.45+(t+2)*.73%1.36}phase=0;stride=0;yaw=0;squash=0;squashV=0;flash=0;x=0;y=0;pop=1;contacts=0;previousContacts=0;previousMove="idle";facing=1;gait="idle";fresh=!0;time=0;swing=0;startYaw=0;goal=0;turn=0;fromStride=0;travel=0;running=!1;speed=0;gaitTime=0;fromBar=0;quickRelease=!1;bar=0;lane=0;depth=0;packed=0;pitSide=0;third=0;pose={};offset;step;period;reset(t){this.phase=this.stride=this.squash=this.squashV=this.flash=this.speed=this.swing=0,this.time=this.gaitTime=this.turn=1,this.pop=1,this.lane=this.depth=this.packed=this.pitSide=this.third=0,this.running=!1,this.fresh=!0,this.quickRelease=!1,this.gait=t.move,this.x=t.x,this.y=t.y,this.travel=.48+(this.id<0?0:(this.id*.62+.3)%1.99),this.fromStride=0,this.contacts=this.previousContacts=0,this.facing=t.facing,this.bar=this.fromBar=t.move==="hang"?1:0,this.startYaw=this.goal=this.yaw=this.heading(t,t.move)}heading(t,e){const s=t.facing;if(e==="climb")return-ht;if(e==="fall")return s>0?.83:1.82;if(e==="escape")return ht;if(e==="trapped")return ht-s*.29-.08;if(e==="dig")return s>0?.13:St-.13;if(e==="hang"&&this.id<0)return s>0?.44:St-.44;const o=this.id<0?.67:this.jackal?.59:.74;return ht-s*(ht-o)-(e==="hang"?0:.08)}aim(t,e){if(t!==this.goal){this.goal=t,this.turn=0;const s=this.yaw-t;this.startYaw=t+Math.atan2(Math.sin(s),Math.cos(s))}this.turn=Math.min(1,this.turn+e*12),this.yaw=P(this.startYaw,this.goal,k(this.turn))}separate(t,e,s,o){const n=e.guards;let h=0,r=0,i=0;if(this.gait==="gone"){t.timer<6&&(this.lane=this.depth=this.packed=this.pitSide=this.third=0);return}for(let l=0;l<n.length;l++){const c=n[l];if(c===t||c.move==="gone")continue;const f=this.x-zt(c,s),p=this.y-At(c,s);if(this.gait==="trapped"&&Math.abs(f)>=.5)continue;const u=f*f+p*p*1.8;if(u>=1.96)continue;const m=k(1-u/1.96),g=c.id<t.id?1:-1;(Math.abs(f)<.01?g:f)>0?h+=m:r+=m,i+=g*m}const a=this.gait==="trapped"?22:17;this.lane=W(this.lane,N(h-r,-1,1),a,o),this.depth=W(this.depth,N(i,-1,1),a,o),this.pit(t,e,s,o)}pit(t,e,s,o){let n=0,h=0;for(let i=0;i<e.pits.length;++i){const{c:a,r:l}=e.pits[i],c=re(t,e,a,l,s);if(!(c<0)){for(let f=0;f<e.guards.length;++f){const p=e.guards[f];if(p===t)continue;const u=re(p,e,a,l,s);u<0||((u>c||u===c&&p.id<t.id)&&n++,h++)}break}}const r=h?32:18;this.packed=W(this.packed,h?1:0,r,o),this.pitSide=W(this.pitSide,!h||n>1?0:n?1:-1,r,o),this.third=W(this.third,h>1?1:0,r,o)}cross(t,e,s,o,n){let h=0,r=0;return t==="climb"?(h=(14-s)*3,r=(14-n)*3):t==="hang"?(h=e*2,r=o*2):t==="run"&&(h=this.travel,this.travel+=Math.abs(o-e)/this.step,r=this.travel),h<=r?Math.floor(r+1e-6)-Math.floor(h+1e-6):Math.ceil(h-1e-6)-Math.ceil(r-1e-6)}move(t,e,s,o,n=lt){const h=zt(t,e),r=At(t,e),i=h-this.x,a=r-this.y,l=Math.abs(i)+Math.abs(a)>.9,c=t.move==="stunned",f=c?this.gait:t.move,p=f!==this.gait;if(this.previousMove=this.gait,this.contacts=this.previousContacts=0,!l&&!c){let F=this.x,K=this.y;if(p){const G=Math.abs(h-t.c)<.5?t.c:t.px,$t=Math.abs(r-t.r)<.5?t.r:t.py;this.previousContacts=this.cross(this.gait,F,K,G,$t),F=G,K=$t,f==="hang"&&this.gait!=="fall"&&this.contacts++}else if(this.facing!==t.facing&&(f==="run"||f==="hang")){const G=Math.abs(h-t.c)<.25?t.c:t.px;this.contacts+=this.cross(f,F,K,G,r),F=G}this.contacts+=this.cross(f,F,K,h,r)}this.facing=t.facing,this.x=h,this.y=r,p&&(this.quickRelease=f==="fall"&&this.gait==="hang"&&this.time<=1/30,this.gait=f,this.time=0,this.fromBar=this.bar),this.time+=s,this.bar=P(this.fromBar,f==="hang"?1:0,k(this.time*10));const u=this.heading(t,f);(this.fresh||l)&&(this.startYaw=this.goal=this.yaw=u,this.fresh=!1),this.aim(u,s);const m=f==="climb"?-a:i,g=l||c?0:m,v=Math.abs(g)>1e-6&&(f==="run"||f==="climb"||f==="hang");v!==this.running&&(this.fromStride=this.stride,this.running=v,this.gaitTime=0),this.gaitTime+=s,this.stride=P(this.fromStride,v?1:0,k(this.gaitTime*(v?18:11))),this.phase=(f==="climb"?(14-r)*3:f==="hang"?h*2:this.travel)*St;const w=s>0&&v?g/s:0;this.speed=W(this.speed,w,31,s),this.swing=W(this.swing,f==="hang"?-this.speed*t.facing*.025:0,20,s);const b=Math.cos(20*s),x=Math.sin(20*s),M=Math.exp(-12*s),S=this.squash,C=this.squashV;this.squash=M*(S*b+(C+12*S)*x/20),this.squashV=M*(C*b-(12*C+544*S)*x/20),this.flash=Math.max(0,this.flash-s*8),this.pop=Math.min(1,this.pop+s*6);const y=this.pose;n*=P(.26,1,k(this.pop));const I=Math.sin(o*(this.id<0?3.5:this.jackal?3.1:2.55)+this.offset),tt=(1-this.stride)*(f==="idle"||f==="run"?1:0),pt=N(this.squash,-.18,.12)+tt*I*.021;if(y.scale=n,y.sx=n*(1-pt*.48),y.sy=n*(1+pt),y.tilt=0,y.roll=0,y.phase=this.phase,y.stride=this.stride,y.open=0,y.spin=0,y.recoil=0,y.steer=0,y.flash=this.flash,y.tint=null,y.char=0,f==="climb")y.spin=Ie,y.steer=this.id<0?35.6:34.35,y.recoil=k(this.time*15),y.open=I*(1-this.stride)*.54,y.sy=y.sx=n;else if(f==="hang")y.spin=Ps,y.steer=this.id<0?5.62:6.51,y.recoil=this.swing+.045*Math.sin(this.phase)*this.stride+.045*I*(1-this.stride),y.sy=n*P(.81,1,this.bar),y.sx=n;else if((f==="idle"||f==="run")&&(y.spin=Ut,y.steer=this.step,y.open=tt*.105*Math.sin(o*3+this.offset),y.recoil=N((w-this.speed)*t.facing*.022,-.085,.11)+tt*.016*I,this.id>=0&&!this.jackal&&(y.roll=Math.sin(this.phase)*.032*this.stride),!v&&!c&&this.stride===0)){const F=o+this.offset,K=(F+this.period*(this.jackal?.17:.45))%this.period,G=k(this.time*4);y.spin=_e,y.phase=F,y.open=k(K*4)*(1-k((K-.58)*2.6))*G,y.recoil=G*Math.sin(F*(this.id<0?2.4:this.jackal?2.9:1.95))}return f!=="hang"&&f!=="climb"&&(y.sy*=1-this.bar*(f==="fall"?.31:.21)),y}}const Os=[.72,1.18,.82],Rs=[.62,.86,.74],he=[1,.86,.55],Ds=[.8,1,.45],bt=Math.PI/2,Es={scale:q*.52};function le(d,t,e,s){let o=Math.floor(e.y);for(d.tileAt(t.c,o)!=="H"&&(o+=d.tileAt(t.c,o+1)==="H"?1:-1);e.y-o<1&&d.tileAt(t.c,o-1)==="H";)o--;s.char=-N(e.y-o+1,0,2)}function ce(d,t,e,s){const o=t.move==="hang"&&t.age===0&&t.dy===0&&t.dx===0,n=t.move==="fall"&&e.quickRelease&&e.time<4/60;if(!o&&!n&&(t.move!=="fall"||d.tileAt(t.c,t.r+1)!=="-"))return!1;const h=o?1:n?1-k(e.time*15):k(1-(t.r+1-e.y)*t.n/4);return h===0?!1:(s.spin=Cs,s.steer=h,s.recoil=0,s.stride=(1-h)*.45,s.sy=s.scale*(1-.14*h),!0)}function de(d,t,e,s){const o=t.c+t.dx,h=d.tileAt(o,t.r)!=="-"&&(d.solidAt(o,t.r+1)||d.tileAt(o,t.r)==="H"||d.tileAt(o,t.r+1)==="H")?k(1-Math.abs(o-e.x)*t.n/5):0;s.open=Math.max(6*(1-e.bar),17*h);const r=d.tileAt(t.c,t.r)==="-"?t.c:t.c-t.facing,i=e.x<r?-1:1;return d.tileAt(r+i,t.r)!=="-"&&(s.steer*=i,s.char=-(1.5-i*(e.x-r))),.875-40*s.sy}class Ns{hero=new ne;shovel=new _s;guards=[];batches=[];explorer=[];mummy=[];jackal=[];gold;end="playing";endTime=0;centre=1/0;heroX=0;heroY=0;lit;ink;depth;constructor(t,e){const s={polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-26e4};this.lit=_t(rt(s),this.shovel),this.ink=_t(Gt(s),this.shovel),this.gold=new Y(t,e.get("treasure.idol1"),this.lit,{cap:8,outline:this.ink,order:2});const o=this.gold.meshes[1],n=o.customDepthMaterial;this.depth=n.clone(),this.depth.uniforms={...n.uniforms},o.customDepthMaterial=_t(this.depth,this.shovel),this.batches.push(this.gold)}populate(t,e){this.gold.meshes[1].castShadow=!1;const s=(o,n,h)=>{const r=new Y(t,e.get(o),this.lit,{cap:h,outline:this.ink,order:2});r.meshes[1].customDepthMaterial=this.depth,n.push(r),this.batches.push(r)};for(const o of["run","climb","hang","dig","fall","show"])s(`hero.${o}`,this.explorer,1);for(const o of["run","climb","hang","trapped"])s(`guards.mummy_${o}`,this.mummy,8),s(`guards.anubis_${o}`,this.jackal,8)}reset(t){this.hero.reset(t.player),this.shovel.reset(),this.end="playing",this.endTime=0;for(let e=0;e<t.guards.length;e++){const s=t.guards[e];this.guards[e]?.jackal!==s.smart&&(this.guards[e]=new ne(e,s.smart)),this.guards[e].reset(s)}}bump(t){this.hero.squashV-=t}guardFlash(t){const e=this.guards[t];e&&(e.flash=.38,e.squashV-=5)}guardReturns(t){const e=this.guards[t];e&&(e.pop=0,e.squash=0,e.squashV=3)}update(t,e,s,o,n,h){for(const r of this.batches)r.begin();this.drawHero(t,e,s,o,n,h);for(let r=0;r<t.guards.length;r++)this.drawGuard(t,t.guards[r],this.guards[r],e,s,o,n);for(const r of this.batches)r.end()}drawHero(t,e,s,o,n,h){const r=t.player,i=this.hero,a=i.move(r,e,s,o),l=this.heroX=z(i.x),c=this.heroY=_(i.y);let f=this.explorer[0],p=i.yaw,u=c,m=Wt,g=1;t.phase!==this.end&&(this.end=t.phase,this.endTime=0),this.endTime+=s;const v=this.endTime;if(t.phase!=="playing")if(a.spin=0,a.roll=a.recoil=0,i.contacts=i.previousContacts=0,u=c,t.phase==="clear"){f=this.explorer[5],p=bt-.61+r.facing*1.6*(1-k(v*10));const b=v*10,x=Math.abs(Math.sin(b));a.stride=.46,a.phase=b,a.sy=lt*(.93+x*.1),a.roll=Math.sin(b)*.09,u+=x*.108}else{f=this.explorer[4];const b=t.phase==="buried";if(p=P(p,bt-.08-r.facing*.22,k(v*11)),a.phase=v*21,a.stride=(b?.65:.88)*Math.exp(-v*2.8),a.roll=Math.sin(v*21)*.14*Math.exp(-v*3),b){const x=k(v*10);a.sy*=1-.105*x,m-=.84*x}else m+=.42}else if(ce(t,r,i,a))f=this.explorer[4],a.phase=i.time*17;else if(r.move==="climb")f=this.explorer[1],le(t,r,i,a),m=.5;else if(r.move==="hang")f=this.explorer[2],u=c+de(t,r,i,a),m=.09;else if(r.move==="fall")f=this.explorer[4],u-=.115*i.bar,a.phase=i.time*17,a.stride=.48+.22*Math.sin(i.time*7),a.sy*=1+.045*k(i.time*12);else if(r.move==="dig"){f=this.explorer[3],g=r.facing,g<0&&(p=Math.PI-p);for(const I of f.meshes)I.matrix.elements[0]!==g&&(I.matrix.makeScale(g,1,1),I.updateMatrixWorld(!0));const b=r.age%Yt,x=b===mt-1?mt:b+e,M=k(x/4),S=k((x-mt+3)/3),C=k((x-mt)/2),y=k((x-Yt+6)/6);a.open=.34+M*.61-S*.85-C*.085+y*.36,a.tilt=.07*M*(1-S)-.035*C*(1-y),a.stride=0,a.sx=lt,a.sy=lt*(1-.055*C*(1-y))}t.hidden()&&t.phase==="playing"&&(a.tint=Rs),f.add(l*g,u,m,p,a),f===this.explorer[0]||f===this.explorer[1]||f===this.explorer[3]?this.shovel.update(f.mesh,a,g,s):this.shovel.reset();const w=Math.cos(p)*g;if(h.hold(l+w*.9,u+1.3,1.5,he,.42,3.4),f!==this.explorer[1]&&f!==this.explorer[3]){const b=f===this.explorer[2]?29:35;n.hold(l+w*.51,u+b*a.sy,.95,B,.18,he,.16)}}drawGuard(t,e,s,o,n,h,r){const i=lt*(e.smart?1.04:1);s.gait==="fall"&&(e.move==="idle"||e.move==="run")&&(s.squashV-=5);const a=s.move(e,o,n,h,i),l=s.gait;s.separate(e,t,o,n);const c=e.smart?this.jackal:this.mummy,f=l==="climb"||l==="hang";let p=z(s.x)+(f?0:.148*s.lane);const u=_(s.y),m=h+s.offset;let g=c[0],v=s.yaw-s.lane*.21,w=u,b=Wt-.04-e.id*.012;if(l==="gone"){if(e.timer<=qt-5)return;g=c[3];const x=k((qt-e.timer+o)/5);a.sy*=.86*(1-x*.98),a.sx*=.86+.15*x,a.stride=.28,a.flash=.4*x}else if(l==="trapped"){g=c[3];const x=k(1-e.timer/46),M=h*8+s.offset+Math.sin(m*3)+x*3;v=s.yaw,w+=.034*Math.abs(Math.sin(M)),a.roll=Math.sin(M*.5)*.082,a.stride=.56+.21*x,a.open=.24*(1-k(s.time*13)),a.phase=M;const S=P(1,.86,k(s.time*12));a.scale*=S,a.sx*=S,a.sy*=S}else if(l==="escape"){g=c[1];const x=N((e.age+o)/Kt,0,1);a.stride=1.06,a.phase=x*10+s.offset,a.roll=Math.sin(x*10)*.08,e.move==="stunned"&&(a.roll=e.id%2?.18:-.18);const M=P(.86,1,k(x*4));a.scale*=M,a.sx*=M,a.sy*=M}else ce(t,e,s,a)?(g=c[3],a.phase=s.time*14+s.offset):l==="climb"?(g=c[1],le(t,e,s,a),b=.51):l==="hang"?(g=c[2],w=u+de(t,e,s,a),b=.09):l==="fall"&&(g=c[3],w-=.115*s.bar,a.phase=s.time*14+s.offset,a.stride=.44,a.open=.47*Math.sin(a.phase+.52),a.sy*=1.035);if(e.move==="stunned"){a.tint=Os,a.stride=0,l==="climb"?a.open=1.55*Math.sin(m*4):l!=="hang"&&l!=="escape"&&(a.roll=Math.sin(m*5)*.12,a.sy*=.94+Math.sin(m*7)*.03);const x=N(e.timer/De,0,1);for(let M=0;M<3;M++){const S=m*4.5+M*Math.PI*2/3;r.hold(p+Math.cos(S)*.48,w+i*(e.smart?46:41)+Math.sin(S)*.13,.82+Math.sin(S)*.3,U,.16,Ds,.3+.48*x)}}if(l==="climb"&&(a.open+=s.lane*3.1),l==="hang"&&(a.recoil+=s.lane*e.facing*.075),b+=s.depth*(f?.09:l==="trapped"?.12:.23),s.packed>.002&&l==="run"&&(b-=.62*s.packed,e.dy===0&&e.dx!==0&&!t.solidAt(e.c+e.dx,e.r+1))){const x=k(1-2*Math.abs(e.c+e.dx-s.x))*s.packed,M=1-x*(.31+s.third*.13);a.sx*=M,a.sy*=M,a.scale*=M,p+=.27*s.pitSide*x}if(s.packed>.002&&(l==="trapped"||l==="fall"||l==="gone"||l==="escape")){const x=l==="escape"?(e.age+o)/Kt:0,M=s.packed*(1-k((x-.53)/.47)),S=s.pitSide/s.packed,C=s.third/s.packed,y=1-Math.abs(S),I=h*8+s.offset+Math.sin(m*3);p=P(p,z(s.x)+S*(.29+C*.134),M),w+=M*(.012+.064*y+.05*Math.sin(I)),b=P(b,.16-y*.1,M),l==="escape"&&(b-=.76*s.packed*k(x*2.4)),v=P(v,bt-S*(.19-C*.14),M),a.roll=P(a.roll,-S*(.069-.04*C)+.02*Math.sin(I*.5),M);const tt=i*(.64-C*.16),pt=i*(.73-C*.14+y*.132),F=l==="gone"?1-.98*k((qt-e.timer+o)/5):1;a.scale=P(a.scale,tt,M),a.sx=P(a.sx,tt,M),a.sy=P(a.sy,pt*F,M),l!=="escape"&&(a.spin=qs,a.steer=S,a.char=-M,a.recoil=C,(l==="fall"||l==="gone")&&(a.phase=I),a.open=p-z(s.x))}if(!(this.centre!==1/0&&Math.abs(p-this.centre)>9.5)&&(g.add(p,w,b,v,a),e.gold)){const x=((e.smart?41:38)+(l==="hang"?a.open:0))*a.sy;this.gold.add(p-Math.cos(v)*.42,w+x+.07+Math.sin(m*5)*.038,.65,bt-.4,Es)}}}const fe=[.36,.61,1],ue=[1,.38,.065],pe=[1,.6,.2],Fs=[.6,.82,1];class Us{constructor(t,e,s,o){this.scene=t,this.texture=s;const n=new Z(new ot(1,1),new Ye({map:o}));n.scale.set(66,44,1),n.position.set(0,9.5,-16),t.add(n),this.wall=Ce({uniforms:{uMap:{value:this.texture},uPaint:{value:1},uBase:{value:new jt}},vertexShader:`${Ae}${Ct}
        varying vec2 vUv;
        varying vec3 vWorld;
        varying vec3 vPool;
        varying vec3 vN;
        void main() {
          vUv = uv;
          vec4 world = modelMatrix * vec4(position, 1.0);
          vWorld = world.xyz;
          vN = normalize(mat3(modelMatrix) * normal);
          projectShadow(world, vN);
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`${Pe}${Ct}
        uniform sampler2D uMap;
        uniform float uPaint;
        uniform vec3 uBase;
        varying vec2 vUv;
        varying vec3 vWorld;
        varying vec3 vPool;
        varying vec3 vN;
        void main() {
          // Keep broad washes soft, but bring back the shallow cuts in the carvings.
          vec3 paint = texture2D(uMap, vUv, 0.55).rgb;
          const vec3 weights = vec3(0.3, 0.6, 0.1);
          float grey = dot(paint, weights);
          float relief = grey - dot(texture2D(uMap, vUv, 3.6).rgb, weights);
          paint = mix(uBase * (0.48 + 0.83 * grey), paint, 0.32) * uPaint;
          paint *= 1.0 + clamp(1.1 * relief, -0.125, 0.125);
          float edge = smoothstep(0.0, 2.7, ${ct.toFixed(1)} - abs(vWorld.x)) * smoothstep(0.0, 2.6, 15.0 - vWorld.y);
          float shade = mix(0.85, 1.0, sunShadow());
          vec3 pool = poolLight(vWorld, vN);
          vec3 lit = paint * ((uSunColor * 0.62 * shade + uSky * 0.55) * mix(0.38, 1.0, edge) + pool * vec3(1.22, 0.91, 0.72));
          gl_FragColor = vec4(lit, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});const h=new Z(new ot(2*ct+.6,15.8,48,30),this.wall);h.position.set(0,7.4,et),h.receiveShadow=!0,t.add(h);const r=rt(),i=Gt();this.frame(e,Te(),i),this.torch=new Y(t,e.get("decor.torch"),r,{cap:8,outline:i,shadow:!1}),this.shut=new Y(t,e.get("treasure.hatch_shut"),r,{cap:1,outline:i,shadow:!1}),this.open=new Y(t,e.get("treasure.hatch_open"),r,{cap:1,outline:i,shadow:!1}),this.shaft=new J({transparent:!0,depthWrite:!1,blending:Ke,uniforms:{uTime:{value:0},uPower:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime;
        uniform float uPower;
        varying vec2 vUv;
        void main() {
          float down = 1.0 - vUv.y;
          float half_ = mix(0.10, 0.5, down);
          float x = (vUv.x - 0.5) / half_;
          float body = smoothstep(1.0, 0.45, abs(x));
          float rays = 0.72 + 0.28 * sin(x * 9.0 + sin(uTime * 0.6) * 1.5) * sin(x * 4.0 - uTime * 0.5);
          float fade = pow(1.0 - down, 1.8);
          gl_FragColor = vec4(vec3(0.11, 0.45, 1.0), body * rays * fade * uPower);
          #include <colorspace_fragment>
        }`}),this.shaftMesh=new Z(new ot(1,1),this.shaft),this.shaftMesh.renderOrder=12,t.add(this.shaftMesh)}texture;wall;shaft;shaftMesh;torch;shut;open;torches=[];pose={};exitC=0;light=0;lid=0;frame(t,e,s){const o=q,n=(u,m,g=!0)=>{const v=new Y(this.scene,t.get(u),e,{cap:m,outline:s,shadow:g});return v.begin(),v},h=-.55,r=n("tiles.frame_long",14);for(let u=0;u<6;u++)r.add(-10+u*4,j,h,0,{scale:o*1.02}),r.add(-10+u*4,-1.1,h+.35,0,{scale:o*1.02});r.end();const i=n("tiles.frame_tall",8),a=n("tiles.frame_band",4),l=n("tiles.frame_corner",4);for(const u of[-1,1]){const m=u*(ct+.56);for(const g of[.4,5.4,9.4])i.add(m,g,h,0,{scale:o,sy:o*(g>9?1.08:1)});for(const g of[4.4,13.7])a.add(m,g,h,0,{scale:o*1.03,sy:o});l.add(m+u*.1,14.7,h,0,{scale:o}),l.add(m+u*.1,-1.1,h+.35,0,{scale:o})}i.end(),a.end(),l.end();const c=n("decor.statue",2,!1),f=n("decor.urn1",4,!1),p=n("decor.stele",2,!1);for(const u of[-1,1])c.add(u*14.9,-.8,-1.2,u>0?Math.PI-.9:.9,{scale:o*1.35}),f.add(u*13.75,-.9,.5,.6,{scale:o*1.1}),p.add(u*16.4,-.7,-3,Math.PI/2,{scale:o*1.6});c.end(),f.end(),p.end(),E.touch&&(new Ft(this.scene,[r,i,a,l]).update(),new Ft(this.scene,[c,f,p]).update())}replaceWall(t,e){t!==this.texture.image&&(this.texture.dispose(),this.texture.image=t,this.texture.needsUpdate=!0,e.initTexture(this.texture))}setChamber(t,e){this.wall.uniforms.uPaint.value=[1.14,.98,1.08][e],this.wall.uniforms.uBase.value.set([11959378,5865353,9726315][e]),this.exitC=Math.max(0,t.chamber.rows[0].indexOf("E")),this.light=.44,this.lid=0,this.torches.length=0;const s=E.lite?3:5,o=(n,h)=>t.tileAt(n,h)===".";for(let n=0;n<s;n++){const h=2.5+n*(T-5)/(s-1),r=n%2?4.5:9.5;let i=1/0,a=null;for(let l=1;l<j-2;l++)for(let c=1;c<T-1;c++){if(!o(c,l)||!o(c,l-1)||t.chamber.rows[l][c]!==".")continue;let f=99;for(const u of this.torches)f=Math.min(f,Math.abs(u.x-z(c))+Math.abs(u.y-_(l)));const p=Math.abs(c-h)+Math.abs(l-r)*1.4+Rt(c,l)*.5+(f<5?50:0);p<i&&(i=p,a={x:z(c),y:_(l)+.35,seed:Rt(c,l)})}a&&this.torches.push(a)}this.torch.begin();for(const n of this.torches)this.torch.add(n.x,n.y,et+.05,Math.PI/2,{scale:q*.95});this.torch.end(),this.shaftMesh.scale.set(7.5,13.5,1),this.shaftMesh.position.set(z(this.exitC),j+.1-6.75,-.75),this.shaftMesh.updateMatrixWorld(!0)}update(t,e,s,o,n){this.light=W(this.light,t?1:.44,t?2.4:6,e),this.lid=W(this.lid,t?1:0,7,e),this.shaft.uniforms.uTime.value=s,this.shaft.uniforms.uPower.value=this.light*(.84+.055*Math.sin(s*1.7));const h=z(this.exitC),r=this.pose;r.scale=q,r.open=this.lid,this.shut.begin(),this.open.begin(),(t?this.open:this.shut).add(h,j-.02,.05,Math.PI/2,r),this.shut.end(),this.open.end(),n.hold(h,14.45,.1,fe,.4+this.light,3.8),o.hold(h,14.89,.45,B,1.14,fe,this.light*.69),t&&Math.random()<e*9&&o.emit(h+(Math.random()-.5)*2.4,14-Math.random()*7,-.2,0,-.35,Fs,B,.09,1.8,.8);for(const i of this.torches){const a=.88+.08*Math.sin(s*11+i.seed*40)+.04*Math.sin(s*23+i.seed*9);o.hold(i.x,i.y+.78,et+.42,zs,.35,pe,1,i.seed),o.hold(i.x,i.y+.72,et+.4,B,1.58*a,ue,.36),n.hold(i.x,i.y+.9,et+.86,ue,2.12*a,3.5),Math.random()<e*1.2&&o.emit(i.x,i.y+1,et+.5,(Math.random()-.5)*.3,.8,pe,B,.05,.9,1)}}}const Ws={};class me{x=0;y=0;z=0;color;power=0;radius=0;life=0;born=0;rise=0;flicker=0;level=0;rank=0;set(t,e,s,o,n,h){this.x=t,this.y=e,this.z=s,this.color=o,this.power=n,this.radius=h}}class js{flashes=Array.from({length:64},()=>new me);steady=Array.from({length:16},()=>new me);slots=new Array(A.uPoolPos.value.length);head=0;held=0;count=0;now=0;x=0;z=0;clear(){for(const t of this.flashes)t.life=0;this.held=this.head=0}hold(t,e,s,o,n,h){const r=this.steady[this.held++];r.set(t,e,s,o,n,h),r.level=n}flash(t,e,s,o,n=Ws){const h=this.flashes[this.head];this.head=(this.head+1)%this.flashes.length,h.set(t,e,s,o,n.power??2,n.radius??4),h.life=n.life??.25,h.born=this.now+(n.delay??0),h.rise=n.rise??.02,h.flicker=n.flicker??0}add(t){t.rank=t.level*t.radius/(8+Math.hypot(t.x-this.x,t.z-this.z));let e=this.count;for(;e&&this.slots[e-1].rank<t.rank;)e<this.slots.length&&(this.slots[e]=this.slots[e-1]),e--;e<this.slots.length&&(this.slots[e]=t),this.count<this.slots.length&&this.count++}frame(t,e){this.now=t,this.x=e.x,this.z=e.z,this.count=0;for(let s=0;s<this.held;s++)this.add(this.steady[s]);this.held=0;for(let s=0;s<this.flashes.length;s++){const o=this.flashes[(this.head+s)%this.flashes.length],n=t-o.born;if(n<0||n>=o.life)continue;const h=1-n/o.life,r=o.flicker?1-o.flicker*(.5+.5*Math.sin(n*71+o.x)):1;o.level=o.power*Math.min(1,n/o.rise+.35)*h*h*r,this.add(o)}for(let s=0;s<this.slots.length;s++){const o=A.uPoolCol.value[s];if(s>=this.count){o.set(0,0,0);continue}const n=this.slots[s];A.uPoolPos.value[s].set(n.x,n.y,n.z,1/(n.radius*n.radius)),o.set(n.color[0]*n.level,n.color[1]*n.level,n.color[2]*n.level)}}}const Bs=[1.5,1.25,1,.85,.85],Gs=[2,1.75,1.5,1.25,1.25];class $s{constructor(t,e=0,s=-1){this.mobile=t,this.fixed=s,this.step=s>=0?s:e}step;tried=!1;refresh=60;fast=0;faster=0;warmup=1e3;elapsed=0;bad=0;clean=0;steady30=0;probe30=!1;capped=!1;get ratio(){return(this.mobile?Bs:Gs)[this.step]}get halfShadows(){return this.step===4}begin(){this.warmup=1e3,this.elapsed=this.bad=this.clean=this.steady30=0}sample(t){if(this.fixed>=0||t<=0||!Number.isFinite(t))return;if(this.warmup>0){this.warmup-=t;return}t<13&&++this.fast>=6&&(this.refresh=Math.max(this.refresh,90)),t<9.6&&++this.faster>=6&&(this.refresh=120);const e=Math.abs(t-1e3/30)<1.8;this.capped&&t<24&&(this.capped=!1);const s=t>(this.capped?37:1350/this.refresh),o=Math.min(t,100);if(this.elapsed+=o,s&&(this.bad+=o),e&&(this.steady30+=o),this.clean=s?0:this.clean+o,this.clean>=3e4&&this.step&&!this.tried&&!this.capped)this.step--,this.tried=!0,this.probe30=!1;else{if(this.elapsed<1499)return;this.probe30&&this.steady30>=this.elapsed*.94?(this.step--,this.capped=!0,this.probe30=!1):(this.probe30=!1,this.bad>this.elapsed*.24&&this.step<4&&(this.probe30=this.steady30>=this.elapsed*.94,this.step++))}this.elapsed=this.bad=this.steady30=0}}const Mt=18,Lt=.14,$=15.85,at=-.5,Hs=12.5,ge=48,ve=[-.5,1.15,1.05],Ys=[{sun:16772559,sunPower:1.2,sky:14275814,skyPower:.56,bounce:13081194,bouncePower:.46},{sun:15924210,sunPower:1.16,sky:12574958,skyPower:.6,bounce:8369060,bouncePower:.46},{sun:16771012,sunPower:1.2,sky:14470120,skyPower:.56,bounce:13208162,bouncePower:.5}];class Ks{constructor(t){this.mount=t,this.mobile=!!t.closest(".mobile"),this.lights=this.mobile?new js:new us(8);const e=new URLSearchParams(location.search).get("quality");this.sessionKey="crypt-digger:quality:"+(this.mobile?"mobile":"desktop");let s=0;try{s=Number(sessionStorage.getItem(this.sessionKey))}catch{}this.quality=new $s(this.mobile,Number.isInteger(s)&&s>=0&&s<=4?s:0,e&&/^[0-3]$/.test(e)?Number(e):-1),this.renderer=new Ve({antialias:!0,powerPreference:"high-performance"}),fs(this.renderer),this.renderer.debug.checkShaderErrors=!1,this.renderer.setClearColor(15123340);const o=this.renderer.domElement;o.style.cssText="display:block;width:100%;height:100%;touch-action:none",t.appendChild(o),o.style.visibility="hidden",this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(E.touch||E.lite?1024:2048),this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.03,this.sun.position.set(...ve).normalize().multiplyScalar(40),this.sun.position.y+=7.5,this.sun.target.position.set(0,7.5,0),Object.assign(this.sun.shadow.camera,{left:-15,right:15,top:12,bottom:-12,near:10,far:70}),this.scene.add(this.sun,this.sun.target),this.mobile&&(this.scene.matrixAutoUpdate=!1),this.setZone(0),this.watch=new ResizeObserver(()=>this.resize()),this.watch.observe(t),o.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0}),o.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.renderer.setClearColor(15123340),this.renderer.shadowMap.needsUpdate=!0,this.resize()}),this.resize()}renderer;scene=new Xe;camera=new Ze(Mt,16/9,20,90);lights;follow=!1;portrait=!1;whole=!1;contextLost=!1;now=0;focus=null;center={x:0,z:0};sun=new Qe(16777215,1);viewX=0;shakeLeft=0;shakePower=0;glance=0;glanceX=0;glanceY=0;width=1;height=1;mobile;get visibleX(){return this.mobile&&this.follow&&!this.glance?this.viewX:1/0}quality;sessionKey;alternate=!1;rail=0;viewY=7.5;watch;dispose(){this.watch.disconnect(),this.renderer.domElement.remove(),this.renderer.dispose()}setZone(t){cs({...Ys[t],dir:ve,mirror:[5915704,16773336,9422058]})}observeGap(t){const e=this.quality.step;if(this.quality.sample(t),e===this.quality.step)return;const s=Math.min(this.quality.ratio,window.devicePixelRatio||1);s!==this.renderer.getPixelRatio()&&this.renderer.setPixelRatio(s);try{sessionStorage.setItem(this.sessionKey,String(this.quality.step))}catch{}}resize(){if(this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight),this.renderer.setPixelRatio(Math.min(this.quality.ratio,window.devicePixelRatio||1)),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.portrait=this.mobile?matchMedia("(orientation: portrait)").matches:this.camera.aspect<1.15,this.rail=0,this.mobile&&!this.portrait){const t=this.mount.closest(".cd").querySelector("header"),e=getComputedStyle(t);this.rail=Math.max(parseFloat(e.left),parseFloat(e.right))+119}this.follow=this.portrait&&!this.whole}toggleWhole(){this.whole=!this.whole,this.resize()}roomBelow(){return this.height*(1-($-at+.6)/this.span())-(this.mobile?0:ge)}span(){if(this.rail){const e=Math.max(1,this.width-2*this.rail);return Math.max($-at,this.height*24/e+Math.tan(Mt*Math.PI/360))}const t=(this.follow?Hs:2*ct+1.5)/this.camera.aspect;return this.follow?t:Math.max($-at,t)}shake(t,e){t<this.shakePower*(this.shakeLeft>0?1:0)||(this.shakePower=t,this.shakeLeft=e)}lookAt(t,e,s){this.glance=s,this.glanceX=t,this.glanceY=e}snap(t){this.glance=0,this.shakeLeft=0,this.viewX=this.limit(t)}limit(t){const e=this.span()*this.camera.aspect/2,s=Math.max(0,ct+.9-e);return this.follow?N(t,-s,s):0}glanceTotal=0;frame(t,e,s=7.5){this.now+=t,A.uTime.value=this.now,this.viewX=W(this.viewX,this.limit(this.focus??e),6,t);let o=this.span(),n=this.viewX,h=this.follow?$+ge*o/this.height-o/2:($+at)/2;if(this.mobile&&this.follow){const a=Math.max(0,($-at-o)/2);this.viewY=W(this.viewY,N(s,7.675-a,7.675+a),9,t);const l=7.5-Lt*.5,c=o<$-at;h=c?l+N(this.viewY-7.675,-a,a):$-o/2,c&&o>=15+Math.tan(Mt*Math.PI/360)&&(h=l)}if(this.rail&&(this.glance=0),this.glance>0){this.glanceTotal=Math.max(this.glanceTotal,this.glance),this.glance-=t;const a=1-this.glance/this.glanceTotal,l=k(Math.min(a/.35,(1-a)/.35));o*=1-.3*l,n=P(n,this.follow?this.limit(this.glanceX):this.glanceX*.45,l),h=P(h,this.glanceY,l*.45)}else this.glanceTotal=0;if(this.shakeLeft>0){this.shakeLeft-=t;const a=this.shakePower*Math.max(0,this.shakeLeft)*6;this.rail||(n+=Math.sin(this.now*71)*a),h+=Math.sin(this.now*93+1)*a}this.rail&&(n=0);const r=o/2/Math.tan(Mt*Math.PI/360);this.camera.near=Math.max(1,r-8),this.camera.far=r+34,this.camera.position.set(n,h+Lt*r,r),this.camera.updateProjectionMatrix();const i=this.camera.projectionMatrix.elements;i[9]=-i[5]*Lt,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),ds(this.height<420||this.follow?1.1:1.35,o/this.height),this.center.x=e,this.lights.frame(this.now,this.center),this.renderer.shadowMap.autoUpdate=!this.quality.halfShadows||(this.alternate=!this.alternate),this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}pick(t,e){const s=this.renderer.domElement.getBoundingClientRect(),o=new Je;o.setFromCamera(new ts((t-s.left)/s.width*2-1,1-(e-s.top)/s.height*2),this.camera);const n=o.ray.intersectPlane(new es(new O(0,0,1),-.5),new O);return n?{x:n.x,y:n.y}:null}async warm(t){performance.mark("crypt:upload");for(const o of t)await R(),this.renderer.initTexture(o);this.mobile&&(this.scene.updateMatrixWorld(!0),this.scene.matrixWorldAutoUpdate=!1);const e=new Map,s=[];this.scene.traverse(o=>{if(o instanceof Z&&(e.has(o.material)||e.set(o.material,[]),e.get(o.material).push(o)),o.visible||(o.visible=!0,s.push(()=>{o.visible=!1})),o instanceof ft){const n=o.count;o.count=1,s.push(()=>{o.count=n})}else if(o instanceof Z&&o.geometry instanceof Pt){const n=o.geometry.instanceCount;o.geometry.instanceCount=1,s.push(()=>{o.geometry.instanceCount=n})}});try{performance.mark("crypt:compile");const o=[],n=new ss(1,1),h=new Set;for(const r of e.values())for(const i of r){if(!i.castShadow||!i.customDepthMaterial||h.has(i.customDepthMaterial))continue;const a=i.material,l=i.customDepthMaterial;h.add(l),await R(),i.material=l,this.renderer.setRenderTarget(n),o.push(this.renderer.compileAsync(i,this.sun.shadow.camera,this.scene)),this.renderer.setRenderTarget(null),i.material=a}n.dispose();for(const r of e.values())await R(),o.push(this.renderer.compileAsync(r[0],this.camera,this.scene));await Promise.all(o),performance.mark("crypt:warm"),this.renderer.setScissor(0,0,4,4),this.renderer.setScissorTest(!0);for(const r of e.values())for(const i of r)i.visible=!1;await this.drainGpu();for(const r of e.values()){for(const i of r)i.visible=!0;this.frame(0,0);for(const i of r)i.visible=!1;await this.drainGpu()}this.renderer.clear(),performance.mark("crypt:ready")}finally{this.renderer.setScissorTest(!1);for(const o of e.values())for(const n of o)n.visible=!0;for(const o of s)o()}}async drainGpu(){const t=this.renderer.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(t.flush(),await R(),!!e){for(;!t.isContextLost()&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await R();t.deleteSync(e)}}point=new O;project(t,e){return this.point.set(t,e,.5).project(this.camera),{left:(this.point.x+1)/2*this.width,top:(1-this.point.y)/2*this.height}}}const H=[1,.8,.25],Ot=48,Vs=[1,.86,.6],Xs=[.27,.87,.27],Zs=[-1,1];function xe(d){const t=new is(d);return t.colorSpace=as,t.anisotropy=4,t.needsUpdate=!0,t}function Qs(){return new Promise((d,t)=>{const e=new Worker(new URL(""+new URL("noise.worker-DmVsr8Il.js",import.meta.url).href,import.meta.url),{type:"module"});e.onerror=s=>{e.terminate(),t(s)},e.onmessage=({data:s})=>{e.terminate();const o=new Me(s,256,256);o.wrapS=o.wrapT=ke,o.magFilter=Se,o.minFilter=ze,o.generateMipmaps=!0,o.needsUpdate=!0,d(o)}}).catch(()=>ws())}class Le{stage;fx;figures;board;scenery;marks;markMatrix=new L;chipBatches=[];chips=[];crushed=new Int32Array(T*j);nextChip=0;turn=new Et;chipPose={scale:q,tint:null};zone=0;dust=[0,0,0];onStep=()=>{};times=[];sampleIndex=0;static async create(t,e,s){performance.mark("crypt:context");const o=Qs();await R();const n=new Ks(t);performance.mark("crypt:context-ready");try{const h=new ls,r=b=>{for(const[x,M]of Object.entries(hs(b)))h.set(x,M)},a=(async()=>{A.uNoise.value=await o,await R(),r(e);const b=new Ns(n.scene,h);return await n.warm([A.uNoise.value]),b})(),[l,c,f,...p]=await Promise.all([a,Ee(),Ne(s),gt("hero"),gt("guards"),gt("tiles"),gt("decor")]).catch(async b=>{throw await a.catch(()=>{}),b});performance.mark("crypt:parse");for(const b of p)await R(),r(b);await R(),performance.mark("crypt:scene");const u=xe(f),m=xe(c),g=new Us(n.scene,h,u,m);await R();const v=new Ss(n.scene,h);await R();const w=new Le(n,h,g,v,l);return await n.warm([m,u]),await R(),w}catch(h){throw n.dispose(),h}}replaceWall(t){this.scenery.replaceWall(t,this.stage.renderer)}constructor(t,e,s,o,n){this.stage=t;const{scene:h}=t;this.scenery=s,this.board=o,this.figures=n,n.populate(h,e),this.fx=new As(h);const r=rt();for(let i=1;i<=3;i++)this.chipBatches.push(new Y(h,e.get(`tiles.chip${i*2-1}`),r,{cap:Ot,shadow:!1}));for(let i=0;i<Ot;i++)this.chips.push({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,size:1,kind:i%3,spin:0,axis:new O(1,0,0),angle:0,tint:[1,1,1]});this.marks=this.makeMarks(),h.add(this.marks)}makeMarks(){const t=new J({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uTime:A.uTime},vertexShader:"varying vec2 vAt; varying float vOn; void main() { vAt = position.xy * 2.0; vOn = instanceMatrix[2][2]; mat4 m = instanceMatrix; m[2][2] = 1.0; gl_Position = projectionMatrix * modelViewMatrix * m * vec4(position, 1.0); }",fragmentShader:`
        uniform float uTime;
        varying vec2 vAt;
        varying float vOn;
        void main() {
          vec2 q = abs(vAt);
          float m = max(q.x, q.y);
          float line = smoothstep(0.80, 0.84, m) * smoothstep(1.0, 0.96, m);
          float corner = step(0.52, min(q.x, q.y));
          float a = line * corner * vOn * (0.8 + 0.2 * sin(uTime * 6.0));
          if (a < 0.01) discard;
          gl_FragColor = vec4(1.0, 0.95, 0.72, a);
          #include <colorspace_fragment>
        }`}),e=new ft(new ot(1,1),t,2);return e.frustumCulled=!1,e.renderOrder=15,e}load(t){this.zone=t.chamber.zone;const e=se[this.zone];this.dust[0]=.55+e[0]*.4,this.dust[1]=.5+e[1]*.4,this.dust[2]=.42+e[2]*.4,this.stage.lights.clear(),this.stage.setZone(this.zone),this.board.setZone(this.zone),this.board.reset(),this.board.update(t,this.stage.now,0),this.scenery.setChamber(t,this.zone),this.figures.reset(t),this.fx.clear(),this.crushed.fill(-1);for(const s of this.chips)s.on=!1;this.stage.snap(z(t.player.c))}edited(t){this.board.reset(),this.figures.reset(t),this.scenery.setChamber(t,this.zone)}set editing(t){this.board.showExit=t,this.board.touch()}jumped(t){this.crushed.fill(-1),this.board.reset(),this.figures.reset(t)}scatter(t,e,s,o,n=1){for(let h=0;h<s;h++){const r=this.chips[this.nextChip];this.nextChip=(this.nextChip+1)%Ot,r.on=!0,r.x=t+(Math.random()-.5)*.7,r.y=e+(Math.random()-.5)*.7,r.z=.35+Math.random()*.35,r.vx=(Math.random()-.5)*5*n,r.vy=(1.5+Math.random()*4)*n,r.vz=.8+Math.random()*1.6,r.life=.65+Math.random()*.45,r.size=.59+Math.random()*.59,r.spin=(Math.random()-.5)*22,r.angle=Math.random()*6,r.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();const i=.85+Math.random()*.3;r.tint[0]=o[0]*i,r.tint[1]=o[1]*i,r.tint[2]=o[2]*i}}onEvent(t,e){const{fx:s,stage:o,board:n,figures:h}=this,r=z(t.c),i=_(t.r)+.5,a=se[this.zone],l=this.dust;switch((t.type==="dig"||t.type==="pit-close"||t.type==="crumble"||t.type==="exit-open"||t.type==="gold"||t.type==="guard-gold"||t.type==="gold-drop")&&n.touch(t.type!=="gold"&&t.type!=="guard-gold"&&t.type!=="gold-drop"),t.type){case"dig":this.scatter(r,i+.34,7,a,.84),s.burst(r,i+.4,{count:7,color:l,size:.15,grow:1.65,speed:2.25,up:.54,life:.43,spread:.24,alpha:.69,drag:4}),s.burst(r,i+.5,{count:6,color:[1,.9,.6],kind:U,size:.16,speed:5,life:.22,angle:Math.PI/2,cone:1.9}),o.lights.flash(r,i+.6,1,[1,.8,.5],{power:1.1,radius:3,life:.2}),o.shake(.045,.14);break;case"no-dig":s.burst(r,i+.45,{count:5,color:[1,.95,.8],kind:U,size:.13,speed:3.4,life:.18,angle:Math.PI/2,cone:2.2});break;case"pit-close":n.pitClosed(t.c,t.r),s.burst(r,i+.45,{count:5,color:l,size:.14,grow:1.55,speed:1.5,up:.35,life:.45,spread:.4,alpha:.75,drag:3});break;case"crumble":this.scatter(r,i,8,a,.6),s.burst(r,i,{count:7,color:l,size:.17,grow:1.6,speed:1.65,life:.48,spread:.32,alpha:.68,drag:3});break;case"gold":h.bump(-2.2),s.burst(r,i,{count:8,color:H,kind:U,size:.18,speed:4.1,up:1.45,life:.5,drag:3.4,z:.14}),s.emit(r,i,.7,0,0,H,nt,.27,.29,.46,2.7),s.emit(r,i,.65,0,0,H,B,.75,.23,.35),o.lights.flash(r,i,1,[1,.8,.35],{power:.85,radius:2.6,life:.35});break;case"gold-drop":n.goldDropped(t.c,t.r),s.burst(r,i-.2,{count:6,color:H,kind:U,size:.15,speed:2.4,up:1,life:.4});break;case"guard-gold":s.burst(r,i,{count:5,color:H,kind:U,size:.13,speed:2,life:.35});break;case"land":if(e.player.move==="hang"){this.onStep("hang");break}h.bump(Math.min(9,3+t.height*1.3)),s.burst(r-.25,i-.42,{count:3,color:l,size:.13,grow:1.7,speed:1.6,angle:Math.PI-.3,cone:.6,life:.35,alpha:.75,drag:4}),s.burst(r+.25,i-.42,{count:3,color:l,size:.13,grow:1.7,speed:1.6,angle:.3,cone:.6,life:.35,alpha:.75,drag:4});break;case"trap":h.guardFlash(t.id),s.burst(r,i+.5,{count:4+t.count*2,color:l,size:.14,grow:1.8,speed:2.2,up:.8,life:.5,spread:.3,alpha:.8,drag:3}),s.emit(r,i+.6,.8,0,0,[1,.95,.75],nt,.45,.25,.44,2.4+t.count*.5),t.count>1&&s.burst(r,i+.9,{count:6*t.count,color:H,kind:U,size:.22,speed:5,up:1.5,life:.55,drag:3}),o.shake(.04*t.count,.16);break;case"escape":s.burst(r,i+.5,{count:4,color:l,size:.14,speed:1.2,life:.35,alpha:.7});break;case"crush":if(this.crushed[t.r*T+t.c]===e.tick)break;this.crushed[t.r*T+t.c]=e.tick,this.scatter(r,i+.3,6,a),s.burst(r,i+.4,{count:7,color:l,size:.17,grow:1.7,speed:2.8,up:1,life:.55,spread:.3,alpha:.72,drag:3}),s.emit(r,i+.4,.8,0,0,[1,.47,.08],nt,.5,.36,.76,3.1),o.shake(.08,.22);break;case"respawn":h.guardReturns(t.id),s.burst(r,i+.2,{count:9,color:[.55,.85,1],kind:U,size:.2,speed:2.6,life:.5}),s.emit(r,i,.6,0,0,[.4,.75,1],B,.95,.42,.4);break;case"gas":for(let c=0;c<17;c++){const f=(c+Math.random())*Math.PI*2/17,p=2.7+Math.random()*4.3;s.emit(r,i+.1,-.14,Math.cos(f)*p,Math.sin(f)*p*.75,Xs,kt,.25+Math.random()*.14,.72+Math.random()*.42,.42,1.7,-.25,3)}s.emit(r,i,.7,0,0,[.22,1,.17],nt,.9,.45,.46,3.8),o.lights.flash(r,i,1.2,[.5,1,.45],{power:1.15,radius:5,life:.5});break;case"exit-open":o.lookAt(r,12.5,1.1),o.lights.flash(r,13,1.5,[.38,.68,1],{power:1.7,radius:6,life:1.2});for(let c=0;c<j;c++)e.chamber.rows[c]?.[t.c]==="E"&&s.burst(r,_(c)+.5,{count:5,color:[.6,.85,1],kind:U,size:.2,speed:1.6,life:.8,spread:.4});break;case"caught":case"buried":h.bump(8),s.burst(r,i+.4,{count:7,color:[1,.96,.88],size:.16,grow:1.7,speed:3,life:.6,alpha:.9,drag:3}),s.emit(r,i+.4,.9,0,0,[1,.5,.35],nt,.6,.35,.58,3),o.shake(.12,.3);break;case"clear":for(let c=0;c<3;c++)s.burst(r+(c-1)*1.2,i,{count:10,color:c===1?H:[.6,.85,1],kind:U,size:.26,speed:6,up:1,gravity:5,life:1,drag:1.4});break}}ambient(t,e){const{fx:s,figures:o}=this,n=this.dust,{facing:h}=t.player,{previousContacts:r,previousMove:i,contacts:a}=o.hero;for(let l=-r;l<a;l++){const c=l<0?i:t.player.move;this.onStep(c),c==="run"&&s.emit(o.heroX+h*.24,o.heroY+.04,.55,-h*.7,.4,n,kt,.1,.28,.55,1.8,0,2)}for(const l of t.pits)l.left<X&&Math.random()<e*26&&s.emit(z(l.c)+(Math.random()-.5)*.9,_(l.r)+.08+.87*(1-l.left/X),.55,(Math.random()-.5)*.6,.9,n,kt,.07,.35,.8,1.4,3,1);Math.random()<e*5&&s.emit((Math.random()-.5)*23,Math.random()*14,.7,.1,.12,Vs,B,.045,4,.55)}render(t,e,s,o){const n=performance.now(),{stage:h,fx:r}=this,i=h.now,a=h.visibleX;this.figures.centre=this.board.centre=a,this.figures.update(t,e,s,i,r,h.lights),o&&this.board.touch(),this.board.update(t,i,s,e),this.scenery.update(t.exitOpen,s,i,r,h.lights),o?r.emit(this.figures.heroX+(Math.random()-.5)*2,this.figures.heroY+Math.random()*2,.7,0,3,H,B,.1,.5,.9):this.ambient(t,s),this.updateChips(s),this.updateMarks(t),r.update(s),h.frame(s,this.figures.heroX,this.figures.heroY),this.times.length<600&&(this.sampleIndex=this.times.length),this.times[this.sampleIndex]=performance.now()-n,this.sampleIndex=(this.sampleIndex+1)%600}updateChips(t){for(const e of this.chipBatches)e.begin();for(const e of this.chips){if(!e.on)continue;if(e.life-=t,e.life<=0){e.on=!1;continue}e.y+=(e.vy-8.5*t)*t,e.vy-=17*t,e.x+=e.vx*t,e.z+=e.vz*t,e.angle+=e.spin*t,this.turn.setFromAxisAngle(e.axis,e.angle),this.chipPose.scale=q*e.size*Math.min(1,e.life*5),this.chipPose.tint=e.tint;const s=Math.abs(e.x-this.figures.heroX),o=e.y-this.figures.heroY,n=(1-k((s-.62)/.26))*k(o/.23)*(1-k((o-1.85)/.3)),h=e.z-(e.z+.2)*n;this.chipBatches[e.kind].addTurned(e.x,e.y,h,this.turn,this.chipPose)}for(const e of this.chipBatches)e.end()}updateMarks(t){let e=0;const s=t.player,o=s.c+s.dx,n=s.r+s.dy;if(t.phase==="playing"&&s.move!=="fall"&&s.move!=="dig")for(const h of Zs)t.canDig(h)&&(this.markMatrix.makeTranslation(z(o+h),_(n+1)+.5,.52),this.markMatrix.elements[10]=h===s.facing?.95:.4,this.marks.setMatrixAt(e++,this.markMatrix));this.marks.count=e,this.marks.visible=e>0,this.marks.instanceMatrix.needsUpdate=!0}cellAt(t,e){const s=this.stage.pick(t,e);if(!s)return null;const o=Math.floor(s.x+12),n=Math.floor(15-s.y);return o>=0&&o<24&&n>=0&&n<15?{c:o,r:n}:null}}export{Le as View};
