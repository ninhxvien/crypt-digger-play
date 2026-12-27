import{L as E,S as je,O as R,I as Be,s as b,C as T,R as B,c as z,a as I,b as Pt,d as Ct,P as Z,M as q,h as Nt,e as N,m as A,f as W,F as ct,i as Jt,D as te,G as It,E as ee,g as He,j as xt,H as lt,W as et,k as D,l as $e,w as Ye,n as yt}from"./game-ZxP-jiOo.js";import{B as Ce,a as dt,V as O,b as qe,C as Ve,c as Ke,d as Kt,S as J,U as Xe,e as se,f as Ze,I as mt,D as gt,g as Ft,h as Te,i as Ie,R as _e,L as Le,j as Re,k as qt,l as Qe,m as ie,M as Q,n as L,P as ot,O as Je,o as ts,p as es,Q as Ut,q as ss,A as is,W as as,r as os,s as ns,t as rs,u as hs,v as cs,w as ls,x as ds,T as us,y as fs}from"./three-core-DMERDTGK.js";const ps={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ms={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},gs={NORMAL:"normal",COLOR_0:"aColor",_MAT:"aMat",_SMOOTH:"aSmooth",_PIVOT:"aPivot"};function vs(l){const t=new DataView(l);if(t.getUint32(0,!0)!==1179937895)throw new Error("not a GLB file");const e=t.getUint32(12,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(l,20,e))),o=20+e+8,r=n=>{const i=s.accessors[n],a=s.bufferViews[i.bufferView],c=ps[i.componentType],d=a.byteStride?a.byteStride/c.BYTES_PER_ELEMENT:ms[i.type];return{array:new c(l,o+(a.byteOffset??0)+(i.byteOffset??0),i.count*d),size:d,normalized:!!i.normalized}},h={};for(const n of s.nodes){const i=s.meshes[n.mesh],{attributes:a,indices:c}=i.primitives[0],d=new Ce,u=r(a.POSITION),p=n.scale?.[0]??1,f=new Float32Array(u.array.length/u.size*3);for(let m=0,g=0;m<u.array.length;m+=u.size,g+=3)f[g]=u.array[m]*p,f[g+1]=u.array[m+1]*p,f[g+2]=u.array[m+2]*p;d.setAttribute("position",new dt(f,3));for(const[m,g]of Object.entries(gs)){const v=r(a[m]);d.setAttribute(g,new dt(v.array,v.size,v.normalized))}d.setIndex(new dt(r(c).array,1)),d.userData=i.extras??{},d.computeBoundingSphere(),h[i.name]=d}return h}class xs extends Map{get(t){const e=super.get(t);if(!e)throw new Error(`no model named ${t}; loaded: ${[...this.keys()].join(", ")}`);return e}}se.tonemapping_pars_fragment=se.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 CustomToneMapping( vec3 color ) {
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
  }`);const ut=R.touch?4:8,st=l=>new Kt(l),P={uTime:{value:0},uNoise:{value:null},uSunDir:{value:new O(...je).normalize()},uSunColor:{value:st(E.sun).multiplyScalar(E.sunPower)},uSky:{value:st(E.sky).multiplyScalar(E.skyPower)},uBounce:{value:st(E.bounce).multiplyScalar(E.bouncePower)},uInkWidth:{value:.03},uCloud:{value:0},uMirrorLow:{value:st(3818070)},uMirrorMid:{value:st(15986922)},uMirrorHigh:{value:st(6262736)},uPoolPos:{value:Array.from({length:ut},()=>new qe(0,-1e4,0,1))},uPoolCol:{value:Array.from({length:ut},()=>new O)}};function ys({sun:l=E.sun,sunPower:t=E.sunPower,sky:e=E.sky,skyPower:s=E.skyPower,bounce:o=E.bounce,bouncePower:r=E.bouncePower,dir:h,mirror:n}={}){h&&P.uSunDir.value.set(...h).normalize(),n&&["uMirrorLow","uMirrorMid","uMirrorHigh"].forEach((i,a)=>P[i].value.set(n[a])),P.uSunColor.value.set(l).multiplyScalar(t),P.uSky.value.set(e).multiplyScalar(s),P.uBounce.value.set(o).multiplyScalar(r)}function ws(l,t){P.uInkWidth.value=l*t}function bs(l){l.toneMapping=Ve,l.toneMappingExposure=1,l.shadowMap.enabled=R.shadows,l.shadowMap.type=Ke,l.info.autoReset=!1}const Tt=`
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
  uniform vec4 uPoolPos[${ut}];
  uniform vec3 uPoolCol[${ut}];

  /** Moving lights at p for a surface facing n. */
  vec3 poolLight(vec3 p, vec3 n) {
    vec3 sum = vec3(0.0);
    for (int i = 0; i < ${ut}; i++) {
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
`,Oe=`
  #include <common>
  #include <shadowmap_pars_vertex>
  void projectShadow(vec4 worldPosition, vec3 worldNormal) {
    vec3 transformedNormal = (viewMatrix * vec4(worldNormal, 0.0)).xyz;
    #include <shadowmap_vertex>
  }
`,De=`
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
      ${R.touch?`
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
`;function Ee({uniforms:l={},...t}){return new J({lights:!0,uniforms:{...Xe.clone(Ze.lights),...P,...l},...t})}const Ms=6.5,Xt=`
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
`,ks=`
  ${Oe}
  ${Tt}
  ${Xt}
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
    vFx = vec4(iAnim.w, iMore.z, part == 8.0 ? (aPivot.x / 64.0 - iAnim.x) / ${Ms.toFixed(2)} : -9999.0, cloudShade(world.xz));
    vPool = poolLight(world.xyz, normalize(vNormalW));
    projectShadow(world, normalize(vNormalW));
    gl_Position = projectionMatrix * viewMatrix * world;
  }`,Ss=`
  ${De}
  ${Tt}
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
  }`;function nt(l={}){return Ee({vertexShader:ks,fragmentShader:Ss,...l})}function Zt({color:l=Be,width:t=1,...e}={}){return new J({...e,side:Ft,shadowSide:Ft,uniforms:{...P,uInk:{value:new Kt(l)},uWidth:{value:t}},vertexShader:`
      uniform float uTime;
      uniform float uWidth;
      uniform float uInkWidth;
      attribute vec4 aSmooth;
      attribute vec4 aColor;
      varying vec3 vTone;
      ${Xt}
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
      }`})}let ae=null;function zs(){return ae??=new J({side:Ft,uniforms:{uTime:P.uTime},vertexShader:`
      uniform float uTime;
      ${Xt}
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
      }`}),ae}function Ne(l,t=0,e=1/0){const s=new Ce;for(const[o,r]of Object.entries(l.attributes))s.setAttribute(o,r);return s.setIndex(l.index),s.boundingSphere=l.boundingSphere,s.userData=l.userData,s.setDrawRange(t,e),s}const As=l=>Ne(l,l.userData.skip??0),Ps=l=>Ne(l,0,l.userData.inkCount??1/0),oe=Object.freeze({});class V{constructor(t,e,s,{cap:o=48,outline:r=null,shadow:h=!0,order:n=0}={}){const i=As(e);this.cap=o,this.count=0;const a=d=>new Te(new Float32Array(o*d),d).setUsage(gt);this.anim=a(4),this.more=a(4),i.setAttribute("iAnim",this.anim),i.setAttribute("iMore",this.more),this.mesh=new mt(i,s,o),this.mesh.instanceMatrix.setUsage(gt),this.mesh.instanceColor=a(3),this.mesh.receiveShadow=!0,this.meshes=[this.mesh];let c=this.mesh;r&&(c=new mt(Ps(i),r,o),c.instanceMatrix=this.mesh.instanceMatrix,this.meshes.push(c)),c.customDepthMaterial=zs(),c.castShadow=h;for(const d of this.meshes)d.frustumCulled=!1,d.visible=!1,d.matrixAutoUpdate=!1,d.renderOrder=n,t.add(d)}begin(){this.count=0}add(t,e,s,o,r=oe){if(this.count>=this.cap)return;const{tilt:h=0,roll:n=0}=r,i=r.scale??1,a=r.sx??i,c=r.sy??i,d=this.mesh.instanceMatrix.array,u=this.count*16,p=Math.cos(o),f=Math.sin(o),m=Math.cos(h),g=Math.sin(h),v=Math.cos(n),w=Math.sin(n),M=-p*g,y=-f*g;d[u]=p*m*a,d[u+1]=g*a,d[u+2]=f*m*a,d[u+3]=0,d[u+4]=(M*v-f*w)*c,d[u+5]=m*v*c,d[u+6]=(y*v+p*w)*c,d[u+7]=0,d[u+8]=(-f*v-M*w)*i,d[u+9]=-m*w*i,d[u+10]=(p*v-y*w)*i,d[u+11]=0,d[u+12]=t,d[u+13]=e,d[u+14]=s,d[u+15]=1,this.fill(r)}addTurned(t,e,s,o,r=oe){if(this.count>=this.cap)return;const{scale:h=1}=r,n=this.mesh.instanceMatrix.array,i=this.count*16,{x:a,y:c,z:d,w:u}=o;n[i]=(1-2*(c*c+d*d))*h,n[i+1]=2*(a*c+d*u)*h,n[i+2]=2*(a*d-c*u)*h,n[i+3]=0,n[i+4]=2*(a*c-d*u)*h,n[i+5]=(1-2*(a*a+d*d))*h,n[i+6]=2*(c*d+a*u)*h,n[i+7]=0,n[i+8]=2*(a*d+c*u)*h,n[i+9]=2*(c*d-a*u)*h,n[i+10]=(1-2*(a*a+c*c))*h,n[i+11]=0,n[i+12]=t,n[i+13]=e,n[i+14]=s,n[i+15]=1,this.fill(r)}fill({phase:t=0,stride:e=0,recoil:s=0,flash:o=0,spin:r=0,steer:h=0,char:n=0,open:i=0,tint:a=null}){const c=this.count++,d=this.anim.array;d[c*4]=t,d[c*4+1]=e,d[c*4+2]=s,d[c*4+3]=o;const u=this.more.array;u[c*4]=r,u[c*4+1]=h,u[c*4+2]=n,u[c*4+3]=i;const p=this.mesh.instanceColor.array;p[c*3]=a?a[0]:1,p[c*3+1]=a?a[1]:1,p[c*3+2]=a?a[2]:1}end(){const t=this.count;for(const e of this.meshes)e.count=t,e.visible=t>0;t&&(wt(this.mesh.instanceMatrix,t),wt(this.mesh.instanceColor,t),wt(this.anim,t),wt(this.more,t))}}function wt(l,t){const e=l.live??={start:0,count:0};e.count=t*l.itemSize,l.clearUpdateRanges(),l.updateRanges.push(e),l.needsUpdate=!0}function Wt(l,t,e){let s=Math.imul(l,374761393)^Math.imul(t,668265263)^Math.imul(e,2147483647);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function bt(l,t,e,s,o){const r=l/t,h=new Float32Array(t*t),n=new Float32Array(t*t);for(let i=0;i<h.length;i++){const a=Wt(i%t,Math.floor(i/t),e)*Math.PI*2;h[i]=Math.cos(a),n[i]=Math.sin(a)}for(let i=0;i<l;i++){const a=i/r,c=Math.floor(a),d=a-c,u=d*d*d*(d*(d*6-15)+10),p=c%t*t,f=(c+1)%t*t;for(let m=0;m<l;m++){const g=m/r,v=Math.floor(g),w=g-v,M=w*w*w*(w*(w*6-15)+10),y=v%t,k=(v+1)%t,S=h[p+y]*w+n[p+y]*d,C=h[p+k]*(w-1)+n[p+k]*d,x=h[f+y]*w+n[f+y]*(d-1),_=h[f+k]*(w-1)+n[f+k]*(d-1);s[i*l+m]+=o*(S+(C-S)*M+(x+(_-x)*M-S-(C-S)*M)*u)}}}function ne(l,t,e,s,o){const r=l/t;for(let h=0;h<l;h++){const n=h/r,i=Math.floor(n);for(let a=0;a<l;a++){const c=a/r,d=Math.floor(c);let u=9,p=9;for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){const g=(d+m+t)%t,v=(i+f+t)%t,w=d+m+Wt(g,v,e)-c,M=i+f+Wt(g,v,e+1)-n,y=w*w+M*M;y<u?(p=u,u=y):y<p&&(p=y)}s[h*l+a]=o?Math.sqrt(p)-Math.sqrt(u):-Math.sqrt(u)}}}function Mt(l,t,e){let s=1/0,o=-1/0;for(const r of l)r<s&&(s=r),r>o&&(o=r);for(let r=0;r<l.length;r++)t[r*4+e]=Math.round((l[r]-s)/(o-s)*255)}function Cs(l=256,t=7){const e=new Uint8Array(l*l*4),s=()=>new Float32Array(l*l),o=s();[4,8,16,32,64].forEach((a,c)=>bt(l,a,t+c,o,.55**c)),Mt(o,e,0);const r=s();bt(l,32,t+11,r,.7),bt(l,64,t+12,r,.8),bt(l,128,t+13,r,1),Mt(r,e,1);const h=s();ne(l,8,t+21,h,!1),Mt(h,e,2);const n=s();ne(l,7,t+31,n,!0),Mt(n,e,3);const i=new Ie(e,l,l);return i.wrapS=i.wrapT=_e,i.magFilter=Le,i.minFilter=Re,i.generateMipmaps=!0,i.needsUpdate=!0,i}const re={power:1.8,radius:3,life:.08,rise:.008},$={dig:{cells:.03,seconds:.1},trap:{cells:.06,seconds:.16},crush:{cells:.08,seconds:.22},caught:{cells:.12,seconds:.3}};class qs{age=0;seconds=0;power=0;x=0;y=0;calm=!1;clear(){this.x=this.y=this.seconds=this.age=0}start(t,e){this.calm||this.age<this.seconds&&t<this.power*(1-this.age/this.seconds)||(this.age=0,this.seconds=e,this.power=t)}step(t,e){if(this.calm||this.age>=this.seconds){this.clear();return}const s=this.power*(1-this.age/this.seconds);this.x=e?0:s*Math.sin(88*this.age),this.y=s*Math.cos(88*this.age),this.age+=t}}const he=l=>.82+.18*b(l/.16),Fe=.06,Gt=60*Fe,Ts=l=>b(l/Gt),Is=l=>b(l/.6),_s=l=>l<.09?1+.4*b(l/.09):1.4*(1-b((l-.09)/.09));function Ls(l,t,e){return e||l>=.12?0:(t?-1:1)*Math.PI/30*Math.sin(Math.PI*l/.12)}function Rs(l){if(l>=.32)return 1;const t=Math.sin(l*Math.PI/.16);return 1-(l<.16?.24:.12)*t*t}function ft(l,t){return t?Math.round(l*.3):l}const Os=`
  attribute float variant;
  attribute vec4 place0, place1, place2, place3;
  attribute vec4 size0, size1, size2, size3;
  mat4 placement() {
    vec4 p = variant < 1.5 ? (variant < .5 ? place0 : place1) : (variant < 2.5 ? place2 : place3);
    vec4 s = variant < 1.5 ? (variant < .5 ? size0 : size1) : (variant < 2.5 ? size2 : size3);
    return mat4(vec4(s.x,0.,s.y,0.),vec4(0.,p.w,0.,0.),vec4(s.z,0.,s.w,0.),vec4(p.xyz,1.));
  }
`,ce=new WeakMap;function le(l){const t=ce.get(l);if(t)return t;const e=l.clone();return ce.set(l,e),e.uniforms=l.uniforms,e.vertexShader=Os+l.vertexShader.replace("mat4 m = modelMatrix;",`mat4 m = placement();
      if (m[1].y == 0.) { gl_Position = vec4(2.,2.,2.,1.); return; }`).replace("#define PLACE position.xz","#define PLACE m[3].xz"),e}class jt{constructor(t,e){this.parts=e;const s=e[0].mesh,o=Math.max(...e.map(a=>a.mesh.instanceMatrix.count)),r=e.reduce((a,c)=>a+c.mesh.geometry.attributes.position.count,0),h=new qt;for(const[a,c]of Object.entries(s.geometry.attributes)){if(a==="iAnim"||a==="iMore")continue;const d=new c.array.constructor(r*c.itemSize);let u=0;for(const p of e){const f=p.mesh.geometry.attributes[a].array;d.set(f,u),u+=f.length}h.setAttribute(a,new dt(d,c.itemSize,c.normalized))}const n=new Uint8Array(r);let i=0;for(let a=0;a<e.length;a++){const c=i+e[a].mesh.geometry.attributes.position.count;n.fill(a,i,c),i=c}h.setAttribute("variant",new dt(n,1)),this.transforms=new Qe(new Float32Array(o*32),32),this.transforms.setUsage(gt);for(let a=0;a<4;a++)h.setAttribute("place"+a,new ie(this.transforms,4,8*a)),h.setAttribute("size"+a,new ie(this.transforms,4,8*a+4));for(let a=0;a<2;a++){const c=new qt;for(const[m,g]of Object.entries(h.attributes))c.setAttribute(m,g);const d=[];let u=0;for(const m of e){const g=m.meshes[a];t.remove(g);const v=g.geometry,w=v.index,M=Math.min(w.count,v.drawRange.start+v.drawRange.count);for(let y=v.drawRange.start;y<M;y++)d.push(u+w.array[y]);u+=v.attributes.position.count}c.setIndex(d);const p=e[0].meshes[a],f=new Q(c,le(p.material));f.castShadow=p.castShadow,f.receiveShadow=p.receiveShadow,f.castShadow&&(f.customDepthMaterial=le(p.customDepthMaterial)),f.visible=!1,f.frustumCulled=!1,f.matrixAutoUpdate=!1,this.meshes.push(f),t.add(f)}}meshes=[];transforms;previous=new Int32Array(4);update(){let t=0;const e=this.transforms.array;for(let s=0;s<this.parts.length;s++){const o=this.parts[s],r=o.count;if(!r&&!this.previous[s])continue;t=Math.max(t,r);const h=o.mesh.instanceMatrix.array;let n=8*s;for(let i=0,a=0;i<r;i++,a+=16,n+=32)e[n]=h[a+12],e[n+1]=h[a+13],e[n+2]=h[a+14],e[n+3]=h[a+5],e[n+4]=h[a],e[n+5]=h[a+2],e[n+6]=h[a+8],e[n+7]=h[a+10];for(let i=r;i<this.previous[s];i++,n+=32)e[n+3]=0;this.previous[s]=r}t&&(this.transforms.needsUpdate=!0);for(const s of this.meshes)s.geometry.instanceCount=t,s.visible=t>0}}class Ds{clay=new O;mesh;matrix=new L;count=0;spans=0;range={start:0,count:0};constructor(t){const e=new J({uniforms:{uClay:{value:this.clay}},depthWrite:!1,transparent:!0,vertexShader:`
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
        }`}),s=new mt(new ot,e,T*B+10);s.instanceMatrix.setUsage(gt),s.frustumCulled=!1,s.renderOrder=13,t.add(s),this.mesh=s}patch(t,e,s,o,r,h){this.matrix.makeScale(o,r,h).setPosition(t,e,s),this.mesh.setMatrixAt(this.count++,this.matrix)}support(t,e,s){const o=t.tileAt(e,s);return t.solidAt(e,s)||o==="H"||o==="F"&&!t.broken[s*T+e]?1:0}rim(t,e,s,o){this.matrix.makeScale(1.3,1.18,o).setPosition(z(e),I(s)+.5,.54),this.matrix.elements[8]=this.support(t,e-1,s),this.matrix.elements[9]=this.support(t,e+1,s),this.mesh.setMatrixAt(this.count++,this.matrix)}rebuild(t){t.chamber.zone===0?this.clay.set(1,.48,.2):t.chamber.zone===1?this.clay.set(.25,.8,.75):this.clay.set(.98,.29,.23),this.count=0;for(let e=0;e<B;e++)for(let s=0;s<T;s++){const o=t.tileAt(s,e),r=I(e);if(o==="F"&&t.broken[e*T+s])this.rim(t,s,e,4);else{if(o==="#"&&!t.solidAt(s,e))continue;if(o==="#"||o==="@"||o==="M"||o==="F"){const h=s;for(;s+1<T&&t.solidAt(s+1,e);)s++;this.patch(z((h+s)/2)+.08,r+.21,-.58,s-h+2.01,1.96,.49)}else(o==="$"||o==="S")&&this.patch(z(s),r+.035,.51,.98,.24,-.65)}}this.spans=this.count}feet(t,e,s){if(e.move==="gone"||e.move==="hang"||e.move==="climb")return;const o=Pt(e,s),r=Ct(e,s),h=Math.ceil(r-.001),n=h-r;n<.8&&t.solidAt(Math.round(o),h+1)&&this.patch(z(o),I(h)+.045,.51,1.28,.28,-.62+n*.75)}update(t,e){this.count=this.spans,this.feet(t,t.player,e);for(const o of t.guards)this.feet(t,o,e);for(const o of t.pits)this.rim(t,o.c,o.r,3-Math.min(1,o.left/Z));this.mesh.count=this.count;const s=this.mesh.instanceMatrix;this.range.count=this.count*s.itemSize,s.clearUpdateRanges(),s.updateRanges.push(this.range),s.needsUpdate=!0}}function Es(){const l=nt();return l.fragmentShader=l.fragmentShader.replace("float ndl =",`
    vec2 at = vWorld.xy + vWorld.z * vec2(0.53, 0.86);
    vec4 clay = texture2D(uNoise, at * 0.24);
    float wet = smoothstep(0.4, 0.8, gloss);
    albedo = vColor * (1.0 + (clay.r - 0.5) * (0.8 - wet * 0.4));
    n = normalize(n + vec3(clay.gb - 0.5, 0.0) * (0.21 - 0.1 * wet));
    float ndl =`),l}function Ue(){const l=nt();return l.fragmentShader=l.fragmentShader.replace("float ndl =",`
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
    float ndl =`),l}const kt=["sand","water","gold"],de=[[.95,.5,.18],[.22,.62,.56],[.78,.2,.14]],ue=[1,4,1,3,1,2,4,1,3],_t=[[.99,.69,.4],[.75,.76,.82],[.85,.62,.52]];class Lt{slots=Array.from({length:16},()=>({c:0,r:0,age:0}));length=0;add(t,e){const s=this.slots[this.length<this.slots.length?this.length++:0];s.c=t,s.r=e,s.age=0}advance(t,e){for(let s=this.length-1;s>=0;s--){const o=this.slots[s];o.age+=t,!(o.age<e)&&(this.slots[s]=this.slots[--this.length],this.slots[this.length]=o)}}}class Ns{groups=[];batches=new Map;pose={scale:q};shadows;terrain=[];idols=[];bricks=kt.map(t=>ue.map(e=>`tiles.${t}${e}`));falseBricks=kt.map(t=>`tiles.false_${t}`);ghost=[.55,.75,1];centre=1/0;dirty=!0;floorDirty=!0;loose=[];brickCounts=new Int16Array(4);brickMeshes=[];zone=0;pickups=new Lt;drops=new Lt;closing=new Lt;wasMoving=!1;wasClosing=!1;showExit=!1;constructor(t,e){this.shadows=new Ds(t);const s=nt(),o=Ue(),r=Es(),h=Zt(),n=(i,a,c=!0)=>{const d=i.startsWith("treasure"),p=d||i.includes("ladder")||i.includes("bar")||i.endsWith("fern")?s:i.startsWith("tiles.mud")?r:o,f=new V(t,e.get(i),p,{cap:a,outline:h,shadow:c});this.batches.set(i,f),(d?this.idols:this.terrain).push(f)};for(const i of kt){for(let a=1;a<=4;a++)n(`tiles.${i}${a}`,250);n(`tiles.false_${i}`,60)}n("tiles.hard1",200),n("tiles.hard2",200),n("tiles.hard3",250),n("tiles.mud",100),n("tiles.mud_l",100),n("tiles.mud_r",100),n("tiles.mud_a",100),n("tiles.mud_b",100),n("tiles.ladder",200,!R.lite),n("tiles.exit_ladder",20),n("tiles.bar",120,!R.lite),n("tiles.bar_end",60,!1),n("tiles.fern",60,!R.lite);for(let i=1;i<=4;i++)n(`treasure.idol${i}`,40,!R.lite);for(const i of kt)this.brickMeshes.push([1,2,3,4].map(a=>this.batches.get("tiles."+i+a)));if(this.loose.push(...this.terrain),R.touch){const i=a=>{const c=a.map(d=>this.batches.get("tiles."+d));this.groups.push(new jt(t,c));for(const d of c)this.loose.splice(this.loose.indexOf(d),1)};i(["hard1","hard2","hard3"]),i(["mud_l","mud_r","mud_a","mud_b"]),i(["bar","bar_end"])}}setZone(t){this.zone=t,this.dirty=!0}touch(t=!0){this.dirty=!0,t&&(this.floorDirty=!0)}goldTaken(t,e){this.pickups.add(t,e)}goldDropped(t,e){this.drops.add(t,e)}pitClosed(t,e){this.closing.add(t,e)}reset(){this.pickups.length=0,this.drops.length=0,this.closing.length=0,this.touch()}put(t,e,s,o,r,h){this.batches.get(t).add(z(e),s,o,r,h)}brick(t,e){return this.bricks[this.zone][(t+e*5)%ue.length]}update(t,e,s,o=1){let r=this.closing.length>0;for(const i of t.pits)i.left<=Z&&(r=!0);if(this.closing.advance(s,.22),this.drops.advance(s,.6),this.pickups.advance(s,.18),this.gold(t,e),this.dirty&&this.shadows.rebuild(t),this.shadows.update(t,o),this.dirty=!1,!r&&!this.wasMoving&&!this.floorDirty)return;const h=this.brickMeshes[this.zone];if(!this.floorDirty&&!this.closing.length&&!this.wasClosing){for(let i=0;i<4;i++)h[i].count=this.brickCounts[i];for(const i of t.pits)i.left<Z&&this.pit(i.c,i.r,i.left,e);for(const i of h)i.end();this.wasMoving=r;return}this.wasClosing=this.closing.length>0,this.wasMoving=r,this.floorDirty=!1;for(const i of this.terrain)i.begin();const n=this.pose;for(let i=0;i<B;i++)for(let a=0;a<T;a++){const c=t.tileAt(a,i);if(c==="."||c==="$")continue;const d=I(i);if(n.scale=q,n.sx=q,n.sy=q,n.tint=null,n.phase=0,c==="#")t.solidAt(a,i)&&(n.tint=_t[this.zone],this.solid(this.brick(a,i),a,i,d));else if(c==="F")n.tint=_t[this.zone],t.broken[i*T+a]||this.put(this.falseBricks[this.zone],a,d,0,0,n);else if(c==="@"){const u=a%6===0||t.tileAt(a-1,i)!=="@"||t.tileAt(a+1,i)!=="@"||a===T-1;this.put(u?Nt(a,i)<.7?"tiles.hard1":"tiles.hard2":"tiles.hard3",a,d,0,0,n)}else if(c==="M"){const u=t.tileAt(a-1,i)==="M",p=t.tileAt(a+1,i)==="M",f=(a+i)%2?"tiles.mud_a":"tiles.mud_b";this.put(u?p?f:"tiles.mud_r":p?"tiles.mud_l":"tiles.mud",a,d,0,0,n)}else c==="H"?this.put(this.isExit(t,a,i)?"tiles.exit_ladder":"tiles.ladder",a,d,-.02,0,n):c==="E"&&this.showExit?(n.tint=this.ghost,this.put("tiles.exit_ladder",a,d,-.02,0,n)):c==="-"?(this.put("tiles.bar",a,d,.05,0,n),t.tileAt(a+1,i)!=="-"&&this.batches.get("tiles.bar_end").add(z(a)+.5,d,.05,0,n),t.tileAt(a-1,i)!=="-"&&this.batches.get("tiles.bar_end").add(z(a)-.5,d,.05,0,n)):c==="S"&&this.put("tiles.fern",a,d,.3,0,n)}for(let i=0;i<4;i++)this.brickCounts[i]=h[i].count;for(const i of t.pits)i.left<Z&&this.pit(i.c,i.r,i.left,e);for(const i of this.loose)i.end();for(const i of this.groups)i.update()}isExit(t,e,s){return t.exitOpen&&t.chamber.rows[s]?.[e]==="E"}solid(t,e,s,o){const r=this.pose;for(let h=0;h<this.closing.length;h++){const n=this.closing.slots[h];if(n.c!==e||n.r!==s)continue;const i=Math.sin(Math.min(1,n.age/.22)*Math.PI)*.1;r.sy=q*(1+i),r.sx=q*(1-i*.4)}this.put(t,e,o,0,0,r)}pit(t,e,s,o){const r=this.pose,h=N(1-s/Z,0,1),n=Math.sin(o*60)*.017*h;r.tint=_t[this.zone],r.scale=q,r.sx=q*.96,r.sy=q*(.04+h*.87),this.batches.get(this.brick(t,e)).add(z(t)+n,I(e),-.03,0,r)}gold(t,e){for(const o of this.idols)o.begin();const s=this.pose;s.tint=null,s.phase=0;for(let o=0;o<B;o++)for(let r=0;r<T;r++){if(t.tiles[o*T+r]!=="$"||this.centre!==1/0&&Math.abs(z(r)-this.centre)>7.6)continue;let h=0;for(let i=0;i<this.drops.length;i++){const a=this.drops.slots[i];a.c===r&&a.r===o&&(h=Math.abs(Math.sin(a.age*11))*.45*Math.max(0,1-a.age*1.8))}const n=e*2.2+r*.7+o;s.scale=q*1.12,s.sx=s.scale,s.sy=s.scale,this.idols[r*3+o&3].add(z(r),I(o)+.04+h+Math.max(0,Math.sin(n))*.05,.12,Math.PI/2-.35+Math.sin(n*.5)*.35,s)}for(const o of this.idols)o.meshes[1].castShadow=!R.lite&&o.count>0;for(let o=0;o<this.pickups.length;o++){const{c:r,r:h,age:n}=this.pickups.slots[o],i=_s(n);s.scale=s.sx=s.sy=q*1.12*i;const a=e*2.2+r*.7+h;this.idols[r*3+h&3].add(z(r),I(h)+.04+n*2.1,.12+n*5,Math.PI/2-.35+Math.sin(a*.5)*.35+n*6,s)}for(const o of this.idols)o.end()}}const pt=0,j=1,G=2,rt=3,Fs=4,it=700;class Us{mesh;place;look;kind;attributes;ranges=[{start:0,count:0},{start:0,count:0},{start:0,count:0}];live=new Uint8Array(it);p=new Float32Array(it*12);c=new Float32Array(it*6);next=0;calm=!1;quality=0;credit=0;ambient(t,e,s,o,r,h,n,i,a,c=1,d=1,u=0,p=0){this.credit+=(this.calm?3:10)*(10-this.quality*2),!(this.credit<100)&&(this.credit-=100,this.emit(t,e,s,o,r,h,n,i,a,c,d,u,p))}feet(t,e,s,o){const r=ft(6,this.calm);for(let h=0;h<r;h++){const n=h%2?1:-1;this.emit(t+n*.21,e+.045,.64,o*(.8+Math.random()*1.3),.24+Math.random()*.8,s,pt,.105,.12,.69,1.8,0,3)}}rays(t,e,s){const o=ft(10,this.calm);for(let r=0;r<o;r++){const h=(r+.25)*Math.PI*2/o,n=r%2?5:3.9;this.emit(t,e,.95,Math.cos(h)*n,Math.sin(h)*n,s,G,.19,.39,1,.45,0,3.4)}}still=0;extra=new Float32Array(576);constructor(t){const e=new ot(2,2),s=new qt;s.index=e.index,s.setAttribute("position",e.getAttribute("position"));const o=()=>new Te(new Float32Array((it+48)*4),4).setUsage(gt);this.place=o(),this.look=o(),this.kind=o(),this.attributes=[this.place,this.look,this.kind],s.setAttribute("iPlace",this.place),s.setAttribute("iLook",this.look),s.setAttribute("iKind",this.kind);const r=new J({transparent:!0,depthWrite:!1,blending:es,blendSrc:ts,blendDst:Je,uniforms:{uTime:P.uTime,uNoise:P.uNoise},vertexShader:`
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
        }`}),h=new Q(s,r);h.frustumCulled=!1,h.renderOrder=20,this.mesh=h,t.add(h)}burst(t,e,s,o=s.count){const r=s.life??.5,h=ft(o,this.calm);for(let n=0;n<h;n++){const i=s.angle===void 0?Math.random()*Math.PI*2:s.angle+(Math.random()-.5)*(s.cone??1),a=(s.speed??2)*(.45+.75*Math.random()),c=(s.spread??0)*Math.sqrt(Math.random()),d=Math.random()*Math.PI*2;this.emit(t+Math.cos(d)*c,e+Math.sin(d)*c,s.z??.62,Math.cos(i)*a,Math.sin(i)*a+(s.up??0),s.color,s.kind??pt,(s.size??.2)*(.7+.6*Math.random()),r*(.7+.6*Math.random()),s.alpha??1,s.grow??1,s.gravity??0,s.drag??2)}}emit(t,e,s,o,r,h,n,i,a,c=1,d=1,u=0,p=0){const f=this.next;this.next=(f+1)%it,this.live[f]=1;const m=this.p,g=f*12;m[g]=t,m[g+1]=e,m[g+2]=s,m[g+3]=o,m[g+4]=r,m[g+5]=a,m[g+6]=a,m[g+7]=i,m[g+8]=d,m[g+9]=u,m[g+10]=p,m[g+11]=n===G?0:Math.random()*6.28;const v=this.c,w=f*6;v[w]=h[0],v[w+1]=h[1],v[w+2]=h[2],v[w+3]=c,v[w+4]=n,v[w+5]=Math.random()}hold(t,e,s,o,r,h,n,i=0){if(this.still>=48)return;const a=this.still++*12,c=this.extra;c[a]=t,c[a+1]=e,c[a+2]=s,c[a+3]=r,c[a+4]=h[0],c[a+5]=h[1],c[a+6]=h[2],c[a+7]=n,c[a+8]=o,c[a+9]=0,c[a+10]=0,c[a+11]=i}clear(){this.credit=0,this.live.fill(0)}update(t){const{p:e,c:s}=this,o=this.place.array,r=this.look.array,h=this.kind.array;let n=0;for(let i=0;i<this.still;i++,n++){const a=i*12;for(let c=0;c<4;c++)o[n*4+c]=this.extra[a+c],r[n*4+c]=this.extra[a+4+c],h[n*4+c]=this.extra[a+8+c]}this.still=0;for(let i=0;i<it;i++){if(!this.live[i])continue;const a=i*12;if(e[a+5]-=t,e[a+5]<=0){this.live[i]=0;continue}const c=Math.exp(-e[a+10]*t);e[a+3]*=c,e[a+4]=e[a+4]*c-e[a+9]*t,e[a]+=e[a+3]*t,e[a+1]+=e[a+4]*t;const d=1-e[a+5]/e[a+6],u=i*6;o[n*4]=e[a],o[n*4+1]=e[a+1],o[n*4+2]=e[a+2],o[n*4+3]=e[a+7]*(1+(e[a+8]-1)*(1-(1-d)*(1-d)))*Math.min(1,.4+d*8),r[n*4]=s[u],r[n*4+1]=s[u+1],r[n*4+2]=s[u+2],r[n*4+3]=s[u+3]*(d<.6?1:(1-d)/.4),h[n*4]=s[u+4],h[n*4+1]=e[a+11],h[n*4+2]=d,h[n*4+3]=s[u+5],n++}this.mesh.geometry.instanceCount=n,this.mesh.visible=n>0;for(let i=0;i<this.attributes.length;i++){const a=this.attributes[i];a.clearUpdateRanges(),this.ranges[i].count=n*4,a.updateRanges.push(this.ranges[i]),a.needsUpdate=!0}}}const Bt=1,We=2,Ws=3,Ht=4,$t=5,Gs=6,js=7,Yt=.24,Bs=new L().makeRotationZ(Math.PI+.09).scale(new O(1.06,1,1)).setPosition(-4.28,11.91,-10.08),X=new L().makeRotationY(Math.PI/2).multiply(new L().makeRotationZ(1.01)).setPosition(-13,15.4,-1.95),Rt=new L().makeRotationZ(-.643).multiply(new L().makeRotationY(-.407)).scale(new O(1.27,1,1)).setPosition(7.45,6.9,6.2),Hs=new L().makeScale(-1,1,1),fe=new L().makeScale(1,-1,1),pe=new L().makeRotationX(Math.PI);class $s{tool=new L;grip=new qe;axes=new L;frame=new L;temp=new L;position=new O;rotation=new Ut;scale=new O;start=new O;turn=new Ut;stretch=new O;previous;fromLadder=!1;carrySide=1;elapsed=1;reset(){this.previous=void 0,this.elapsed=1}update(t,e,s,o){const r=e.spin===Bt||e.spin===$t,h=r?Bs:e.spin===We?X:Rt;this.previous&&h!==this.previous&&(this.fromLadder=this.previous===X,this.start.copy(this.position),this.turn.copy(this.rotation),this.stretch.copy(this.scale),this.elapsed=0);const n=this.axes;t.getMatrixAt(0,n),n.elements[12]=n.elements[13]=0,n.elements[14]-=Yt,s<0&&n.premultiply(Hs);const i=this.frame;if(r){const a=n.elements,c=this.fromLadder&&this.elapsed<1/12?Math.sign(a[0]):N(a[0]/(.7*e.sx),-1,1);this.carrySide=Math.sign(c);const d=e.spin===Bt?Math.cos(e.phase)*e.stride:0,u=(1.2*Math.sin(e.phase)**2-.45)*e.stride,p=9.6-.88*c*d+(1-Math.abs(c))*2,f=13+u-c*d*1.45,m=10.3*c,g=.22-c*.105*d,v=1-c*c;i.makeRotationZ(A(-Math.PI-g,g,(c+1)/2)).multiply(this.temp.makeRotationY(-1.05*v)),i.scale(this.scale.set(1.13*e.scale,e.scale,e.scale)),i.setPosition(this.position.set(p,f,m).applyMatrix4(n)),i.elements[14]=Math.max(i.elements[14],.49+v*.22),this.grip.w=c}else h===X?(i.copy(X),i.elements[14]+=1.05*Math.sin(e.phase)*e.stride+e.open,i.premultiply(n).multiply(pe)):(i.makeTranslation(3.18,16.74,0).multiply(this.temp.makeRotationZ(1.9*e.open)).multiply(this.temp.makeTranslation(-3.18,-16.74,0)).multiply(Rt).premultiply(n),s<0&&i.multiply(fe));if(this.previous=h,this.elapsed+=o,i.decompose(this.position,this.rotation,this.scale),this.elapsed<1/12){const a=1-b(this.elapsed*(h===Rt?1/Fe:12));this.position.lerp(this.start,a),this.rotation.slerp(this.turn,a),this.scale.lerp(this.stretch,a),(h===X||this.fromLadder)&&(this.position.z+=1.65*a*(1-a)),i.compose(this.position,this.rotation,this.scale)}if(h===X&&i.multiply(pe),s<0&&i.multiply(fe),i.premultiply(n.invert()),r&&this.grip.set(i.elements[12],i.elements[13],i.elements[14],this.grip.w),h===X){const a=1-b((this.elapsed-.045)*29);this.grip.set(i.elements[12],i.elements[13],i.elements[14],a*this.carrySide)}this.tool.multiplyMatrices(i,this.temp.copy(h).invert())}}const Ys=`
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
  if (rig == 7.0) {
    if (part == 3.0 || part == 4.0) {
      float s = sign(o.z);
      float a = s * mix(0.78, -0.34 + 0.09 * sin(phase), iMore.w);
      q.xy = turn(q.xy, a);
      n.xy = turn(n.xy, a);
      float spread = s * iMore.w * 0.32;
      q.yz = turn(q.yz, spread);
      n.yz = turn(n.yz, spread);
      p = o + q;
    }
    return;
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
    if (iMore.z >= 0.) p.x += (p.y - 10.0) * (shift * 0.039 + (mummy ? 0.105 : -0.033) * beat);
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
    p.x += (p.y - 10.) * iAnim.z;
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
`;function Ot(l,t){const e="float stride = iAnim.y;";if(!l.vertexShader.includes(e))throw new Error("Missing kit3d stride channel");return l.uniforms.uTool={value:t.tool},l.uniforms.uGrip={value:t.grip},l.vertexShader=`uniform mat4 uTool; uniform vec4 uGrip;
`+l.vertexShader.replace(e,e+Ys),l}const At=Math.PI,ht=At/2;function me(l,t,e,s,o){if(l.move==="run"&&l.c+l.dx===e&&(s===l.r||s===l.r+1)){const r=Math.abs(Pt(l,o)-e);if(r<.52&&(s===l.r||!Jt(t.tileAt(e,l.r))))return 2-r-(s-l.r)}return l.c!==e?-1:l.move==="fall"&&l.r<s&&(s===l.r+1||!t.solidAt(e,l.r+1)&&!Jt(t.tileAt(e,l.r+1)))?2-(s-Ct(l,o)):l.r!==s?-1:l.move==="escape"?1/0:l.move==="trapped"?2+l.age:-1}class ge{constructor(t=-1,e=!1){this.id=t,this.jackal=e,this.offset=(t+1)*2.39996,this.step=t<0?.61:e?.67:.51,this.period=3.45+(t+2)*.73%1.36}phase=0;stride=0;yaw=0;squash=0;squashV=0;flash=0;x=0;y=0;pop=1;contacts=0;previousContacts=0;previousMove="idle";facing=1;sinceLand=1;sinceRunChange=1;kick=0;calm=!1;land(){this.sinceLand=this.squash=this.squashV=0}gait="idle";fresh=!0;time=0;swing=0;startYaw=0;goal=0;turn=0;fromStride=0;travel=0;running=!1;speed=0;gaitTime=0;fromBar=0;quickRelease=!1;bar=0;lane=0;depth=0;packed=0;pitSide=0;third=0;pose={};offset;step;period;reset(t){this.kick=0,this.sinceRunChange=this.sinceLand=1,this.phase=this.stride=this.squash=this.squashV=this.flash=this.speed=this.swing=0,this.time=this.gaitTime=this.turn=1,this.pop=1,this.lane=this.depth=this.packed=this.pitSide=this.third=0,this.running=!1,this.fresh=!0,this.quickRelease=!1,this.gait=t.move,this.x=t.x,this.y=t.y,this.travel=.48+(this.id<0?0:(this.id*.62+.3)%1.99),this.fromStride=0,this.contacts=this.previousContacts=0,this.facing=t.facing,this.bar=this.fromBar=t.move==="hang"?1:0,this.startYaw=this.goal=this.yaw=this.heading(t,t.move)}heading(t,e){const s=t.facing;if(e==="climb")return-ht;if(e==="fall")return s>0?.83:1.82;if(e==="escape")return ht;if(e==="trapped")return ht-s*.29-.08;if(e==="dig")return s>0?.13:At-.13;if(e==="hang"&&this.id<0)return s>0?.44:At-.44;const o=this.id<0?.67:this.jackal?.59:.74;return ht-s*(ht-o)-(e==="hang"?0:.08)}aim(t,e){if(t!==this.goal){this.goal=t,this.turn=0;const s=this.yaw-t;this.startYaw=t+Math.atan2(Math.sin(s),Math.cos(s))}this.turn=Math.min(1,this.turn+e*12),this.yaw=A(this.startYaw,this.goal,b(this.turn))}separate(t,e,s,o){const r=e.guards;let h=0,n=0,i=0;if(this.gait==="gone"){t.timer<6&&(this.lane=this.depth=this.packed=this.pitSide=this.third=0);return}for(let c=0;c<r.length;c++){const d=r[c];if(d===t||d.move==="gone")continue;const u=this.x-Pt(d,s),p=this.y-Ct(d,s);if(this.gait==="trapped"&&Math.abs(u)>=.5)continue;const f=u*u+p*p*1.8;if(f>=1.96)continue;const m=b(1-f/1.96),g=d.id<t.id?1:-1;(Math.abs(u)<.01?g:u)>0?h+=m:n+=m,i+=g*m}const a=this.gait==="trapped"?22:17;this.lane=W(this.lane,N(h-n,-1,1),a,o),this.depth=W(this.depth,N(i,-1,1),a,o),this.pit(t,e,s,o)}pit(t,e,s,o){let r=0,h=0;for(let i=0;i<e.pits.length;++i){const{c:a,r:c}=e.pits[i],d=me(t,e,a,c,s);if(!(d<0)){for(let u=0;u<e.guards.length;++u){const p=e.guards[u];if(p===t)continue;const f=me(p,e,a,c,s);f<0||((f>d||f===d&&p.id<t.id)&&r++,h++)}break}}const n=h?32:18;this.packed=W(this.packed,h?1:0,n,o),this.pitSide=W(this.pitSide,!h||r>1?0:r?1:-1,n,o),this.third=W(this.third,h>1?1:0,n,o)}cross(t,e,s,o,r){let h=0,n=0;return t==="climb"?(h=(14-s)*3,n=(14-r)*3):t==="hang"?(h=e*2,n=o*2):t==="run"&&(h=this.travel,this.travel+=Math.abs(o-e)/this.step,n=this.travel),h<=n?Math.floor(n+1e-6)-Math.floor(h+1e-6):Math.ceil(h-1e-6)-Math.ceil(n-1e-6)}move(t,e,s,o,r=ct){const h=Pt(t,e),n=Ct(t,e),i=h-this.x,a=n-this.y,c=Math.abs(i)+Math.abs(a)>.9,d=t.move==="stunned",u=d?this.gait:t.move,p=u!==this.gait;if(this.previousMove=this.gait,this.contacts=this.previousContacts=0,!c&&!d){let F=this.x,K=this.y;if(p){const H=Math.abs(h-t.c)<.5?t.c:t.px,Qt=Math.abs(n-t.r)<.5?t.r:t.py;this.previousContacts=this.cross(this.gait,F,K,H,Qt),F=H,K=Qt,u==="hang"&&this.gait!=="fall"&&this.contacts++}else if(this.facing!==t.facing&&(u==="run"||u==="hang")){const H=Math.abs(h-t.c)<.25?t.c:t.px;this.contacts+=this.cross(u,F,K,H,n),F=H}this.contacts+=this.cross(u,F,K,h,n)}this.kick=0,!c&&!d&&this.id<0&&(u==="run"&&(p||this.facing!==t.facing)?this.kick=-t.facing:u==="idle"&&this.gait==="run"&&(this.kick=this.facing),this.kick&&(this.sinceRunChange=0)),this.facing=t.facing,this.x=h,this.y=n,p&&(this.quickRelease=u==="fall"&&this.gait==="hang"&&this.time<=1/30,this.gait=u,this.time=0,this.fromBar=this.bar),this.time+=s,this.bar=A(this.fromBar,u==="hang"?1:0,b(this.time*10));const f=this.heading(t,u);(this.fresh||c)&&(this.startYaw=this.goal=this.yaw=f,this.fresh=!1),this.aim(f,s);const m=u==="climb"?-a:i,g=c||d?0:m,v=Math.abs(g)>1e-6&&(u==="run"||u==="climb"||u==="hang");v!==this.running&&(this.fromStride=this.stride,this.running=v,this.gaitTime=0),this.gaitTime+=s,this.stride=A(this.fromStride,v?1:0,b(this.gaitTime*(v?18:11))),this.phase=(u==="climb"?(14-n)*3:u==="hang"?h*2:this.travel)*At;const w=s>0&&v?g/s:0;this.speed=W(this.speed,w,31,s),this.swing=W(this.swing,u==="hang"?-this.speed*t.facing*.025:0,20,s);const M=Math.cos(20*s),y=Math.sin(20*s),k=Math.exp(-12*s),S=this.squash,C=this.squashV;this.squash=k*(S*M+(C+12*S)*y/20),this.squashV=k*(C*M-(12*C+544*S)*y/20),this.flash=Math.max(0,this.flash-s*8),this.pop=Math.min(1,this.pop+s*6);const x=this.pose;r*=A(.26,1,b(this.pop));const _=Math.sin(o*(this.id<0?3.5:this.jackal?3.1:2.55)+this.offset),tt=(1-this.stride)*(u==="idle"||u==="run"?1:0),vt=N(this.squash,-.18,.12)+tt*_*.021;if(x.scale=r,x.sx=r*(1-vt*.48),x.sy=r*(1+vt),x.tilt=0,x.roll=0,x.phase=this.phase,x.stride=this.stride,x.open=0,x.spin=0,x.recoil=0,x.steer=0,x.flash=this.flash,x.tint=null,x.char=0,u==="climb")x.spin=We,x.steer=this.id<0?35.6:34.35,x.recoil=b(this.time*15),x.open=_*(1-this.stride)*.54,x.sy=x.sx=r;else if(u==="hang")x.spin=Ws,x.steer=this.id<0?5.62:6.51,x.recoil=this.swing+.045*Math.sin(this.phase)*this.stride+.045*_*(1-this.stride),x.sy=r*A(.81,1,this.bar),x.sx=r;else if((u==="idle"||u==="run")&&(x.spin=Bt,x.steer=this.step,x.open=tt*.105*Math.sin(o*3+this.offset),x.tilt=Ls(this.sinceRunChange,u==="run",this.calm),x.recoil=this.calm||this.id<0?0:.095*this.stride+N((w-this.speed)*t.facing*.022,-.085,.11)+tt*.016*_,this.id>=0&&!this.jackal&&(x.roll=Math.sin(this.phase)*.032*this.stride),!v&&!d&&this.stride===0)){const F=o+this.offset,K=(F+this.period*(this.jackal?.17:.45))%this.period,H=b(this.time*4);x.spin=$t,x.phase=F,x.open=b(K*4)*(1-b((K-.58)*2.6))*H,x.recoil=H*Math.sin(F*(this.id<0?2.4:this.jackal?2.9:1.95))}return u!=="hang"&&u!=="climb"&&(x.sy*=1-this.bar*(u==="fall"?.31:.21)),this.calm&&(x.roll=0,u!=="climb"&&(x.recoil=0),x.spin===$t&&(x.char=-1)),this.sinceLand<=.16&&(x.sy=r*he(this.sinceLand),x.sx=r*(1+.48*(1-he(this.sinceLand))),this.sinceLand+=s),this.sinceRunChange<.12&&(this.sinceRunChange+=s),x}}const Vs=[.72,1.18,.82],Ks=[.62,.86,.74],ve=[1,.86,.55],Xs=[.8,1,.45],St=Math.PI/2,Zs={scale:q*.52};function xe(l,t,e,s){let o=Math.floor(e.y);for(l.tileAt(t.c,o)!=="H"&&(o+=l.tileAt(t.c,o+1)==="H"?1:-1);e.y-o<1&&l.tileAt(t.c,o-1)==="H";)o--;s.char=-N(e.y-o+1,0,2)}function ye(l,t,e,s){const o=t.move==="hang"&&t.age===0&&t.dy===0&&t.dx===0,r=t.move==="fall"&&e.quickRelease&&e.time<4/60;if(!o&&!r&&(t.move!=="fall"||l.tileAt(t.c,t.r+1)!=="-"))return!1;const h=o?1:r?1-b(e.time*15):b(1-(t.r+1-e.y)*t.n/4);return h===0?!1:(s.spin=Ht,s.steer=h,s.recoil=0,s.stride=(1-h)*.45,s.sy=s.scale*(1-.14*h),!0)}function we(l,t,e,s){const o=t.c+t.dx,h=l.tileAt(o,t.r)!=="-"&&(l.solidAt(o,t.r+1)||l.tileAt(o,t.r)==="H"||l.tileAt(o,t.r+1)==="H")?b(1-Math.abs(o-e.x)*t.n/5):0;s.open=Math.max(6*(1-e.bar),17*h);const n=l.tileAt(t.c,t.r)==="-"?t.c:t.c-t.facing,i=e.x<n?-1:1;return l.tileAt(n+i,t.r)!=="-"&&(s.steer*=i,s.char=-(1.5-i*(e.x-n))),.875-40*s.sy}class Qs{hero=new ge;shovel=new $s;guards=[];batches=[];explorer=[];mummy=[];jackal=[];gold;end="playing";endTime=0;calm=!1;centre=1/0;heroX=0;heroY=0;lit;ink;depth;constructor(t,e){const s={polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-26e4};this.lit=Ot(nt(s),this.shovel),this.ink=Ot(Zt(s),this.shovel),this.gold=new V(t,e.get("treasure.idol1"),this.lit,{cap:8,outline:this.ink,order:2});const o=this.gold.meshes[1],r=o.customDepthMaterial;this.depth=r.clone(),this.depth.uniforms={...r.uniforms},o.customDepthMaterial=Ot(this.depth,this.shovel),this.batches.push(this.gold)}populate(t,e){this.gold.meshes[1].castShadow=!1;const s=(o,r,h)=>{const n=new V(t,e.get(o),this.lit,{cap:h,outline:this.ink,order:2});n.meshes[1].customDepthMaterial=this.depth,r.push(n),this.batches.push(n)};for(const o of["run","climb","hang","dig","fall","show"])s(`hero.${o}`,this.explorer,1);for(const o of["run","climb","hang","trapped"])s(`guards.mummy_${o}`,this.mummy,8),s(`guards.anubis_${o}`,this.jackal,8)}reset(t){this.hero.reset(t.player),this.shovel.reset(),this.end="playing",this.endTime=0;for(let e=0;e<t.guards.length;e++){const s=t.guards[e];this.guards[e]?.jackal!==s.smart&&(this.guards[e]=new ge(e,s.smart)),this.guards[e].reset(s)}}bump(t){this.hero.squashV-=t}guardFlash(t){const e=this.guards[t];e&&(e.flash=.38,e.squashV=e.squash=0)}guardReturns(t){const e=this.guards[t];e&&(e.pop=0,e.squash=0,e.squashV=3)}update(t,e,s,o,r,h){for(const n of this.batches)n.begin();this.drawHero(t,e,s,o,r,h);for(let n=0;n<t.guards.length;n++)this.drawGuard(t,t.guards[n],this.guards[n],e,s,o,r);for(const n of this.batches)n.end()}drawHero(t,e,s,o,r,h){const n=t.player,i=this.hero;i.calm=this.calm;const a=i.move(n,e,s,o),c=this.heroX=z(i.x),d=this.heroY=I(i.y);let u=this.explorer[0],p=i.yaw,f=d,m=Yt,g=1;t.phase!==this.end&&(this.end=t.phase,this.endTime=0),this.endTime+=s;const v=this.endTime;if(t.phase!=="playing")if(a.spin=0,a.roll=a.recoil=0,i.contacts=i.previousContacts=0,f=d,t.phase==="clear")u=this.explorer[4],p=St+n.facing*.62*(1-b(v*7)),a.spin=js,a.phase=v*12,a.open=b(v/.19),a.stride=0,a.sy=a.sx=ct,f+=-.18+.15*Math.abs(Math.sin(v*9))*Math.exp(-v*2);else{u=this.explorer[4];const M=t.phase==="buried";if(p=A(p,St-.08-n.facing*.22,b(v*11)),a.phase=v*21,a.stride=this.calm?0:(M?.65:.88)*Math.exp(-v*2.8),a.roll=Math.sin(v*21)*.14*Math.exp(-v*3),M){const y=b(v*10);a.sy*=1-.105*y,m-=.84*y}else m+=.42}else if(ye(t,n,i,a))u=this.explorer[4],a.phase=i.time*17;else if(n.move==="climb")u=this.explorer[1],xe(t,n,i,a),m=.5;else if(n.move==="hang")u=this.explorer[2],f=d+we(t,n,i,a),m=.09;else if(n.move==="fall")u=this.explorer[4],f-=.115*i.bar,a.phase=i.time*17,a.stride=this.calm?0:.48+.22*Math.sin(i.time*7),a.sy*=1+.045*b(i.time*12);else if(n.move==="dig"){u=this.explorer[3],g=n.facing,g<0&&(p=Math.PI-p);for(const _ of u.meshes)_.matrix.elements[0]!==g&&(_.matrix.makeScale(g,1,1),_.updateMatrixWorld(!0));const M=n.age%te,y=M===xt-1?xt:M+e,k=Ts(y),S=b((y-Gt)/(xt-Gt)),C=b((y-xt)/2),x=b((y-te+6)/6);a.open=.34+k*.61-S*.85-C*.085+x*.36,a.tilt=.07*k*(1-S)-.035*C*(1-x),a.stride=0,a.sx=ct,a.sy=ct*(1-.055*C*(1-x))}t.hidden()&&t.phase==="playing"&&(a.tint=Ks),this.calm&&(a.tilt=a.roll=0,a.spin===Ht&&(a.stride=0)),u.add(c*g,f,m,p,a),u===this.explorer[0]||u===this.explorer[1]||u===this.explorer[3]?this.shovel.update(u.mesh,a,g,s):this.shovel.reset();const w=Math.cos(p)*g;if(h.hold(c+w*.9,f+1.3,1.5,ve,.42,3.4),u!==this.explorer[1]&&u!==this.explorer[3]){const M=u===this.explorer[2]?29:35;r.hold(c+w*.51,f+M*a.sy,.95,j,.18,ve,.16)}}drawGuard(t,e,s,o,r,h,n){const i=ct*(e.smart?1.04:1);s.gait==="fall"&&(e.move==="idle"||e.move==="run")&&(s.squashV-=5),s.calm=this.calm;const a=s.move(e,o,r,h,i),c=s.gait;s.separate(e,t,o,r);const d=e.smart?this.jackal:this.mummy,u=c==="climb"||c==="hang";let p=z(s.x)+(u?0:.148*s.lane);const f=I(s.y),m=h+s.offset;let g=d[0],v=s.yaw-s.lane*.21,w=f,M=Yt-.04-e.id*.012;if(c==="gone"){if(e.timer<=It-5)return;g=d[3];const y=b((It-e.timer+o)/5);a.sy*=.86*(1-y*.98),a.sx*=.86+.15*y,a.stride=.28,a.flash=.4*y}else if(c==="trapped"){g=d[3];const y=b(1-e.timer/46),k=h*8+s.offset+Math.sin(m*3)+y*3;v=s.yaw,w+=.034*Math.abs(Math.sin(k)),a.roll=Math.sin(k*.5)*.082,a.stride=.56+.21*y,a.open=.24*(1-b(s.time*13)),a.phase=k;const S=A(1,.86,b(s.time*12));a.scale*=S,a.sx*=S,a.sy*=S}else if(c==="escape"){g=d[1];const y=N((e.age+o)/ee,0,1);a.stride=1.06,a.phase=y*10+s.offset,a.roll=Math.sin(y*10)*.08,e.move==="stunned"&&(a.roll=e.id%2?.18:-.18);const k=A(.86,1,b(y*4));a.scale*=k,a.sx*=k,a.sy*=k}else ye(t,e,s,a)?(g=d[3],a.phase=s.time*14+s.offset):c==="climb"?(g=d[1],xe(t,e,s,a),M=.51):c==="hang"?(g=d[2],w=f+we(t,e,s,a),M=.09):c==="fall"&&(g=d[3],w-=.115*s.bar,a.phase=s.time*14+s.offset,a.stride=.44,a.open=.47*Math.sin(a.phase+.52),a.sy*=1.035);if(e.move==="stunned"){a.tint=Vs,a.stride=0,c==="climb"?a.open=1.55*Math.sin(m*4):c!=="hang"&&c!=="escape"&&(a.roll=Math.sin(m*5)*.12,a.sy*=.94+Math.sin(m*7)*.03);const y=N(e.timer/He,0,1);for(let k=0;k<3;k++){const S=m*4.5+k*Math.PI*2/3;n.hold(p+Math.cos(S)*.48,w+i*(e.smart?46:41)+Math.sin(S)*.13,.82+Math.sin(S)*.3,G,.16,Xs,.3+.48*y)}}if(c==="climb"&&(a.open+=s.lane*3.1),c==="hang"&&(a.recoil+=s.lane*e.facing*.075),M+=s.depth*(u?.09:c==="trapped"?.12:.23),s.packed>.002&&c==="run"&&(M-=.62*s.packed,e.dy===0&&e.dx!==0&&!t.solidAt(e.c+e.dx,e.r+1))){const y=b(1-2*Math.abs(e.c+e.dx-s.x))*s.packed,k=1-y*(.31+s.third*.13);a.sx*=k,a.sy*=k,a.scale*=k,p+=.27*s.pitSide*y}if(s.packed>.002&&(c==="trapped"||c==="fall"||c==="gone"||c==="escape")){const y=c==="escape"?(e.age+o)/ee:0,k=s.packed*(1-b((y-.53)/.47)),S=s.pitSide/s.packed,C=s.third/s.packed,x=1-Math.abs(S),_=h*8+s.offset+Math.sin(m*3);p=A(p,z(s.x)+S*(.29+C*.134),k),w+=k*(.012+.064*x+.05*Math.sin(_)),M=A(M,.16-x*.1,k),c==="escape"&&(M-=.76*s.packed*b(y*2.4)),v=A(v,St-S*(.19-C*.14),k),a.roll=A(a.roll,-S*(.069-.04*C)+.02*Math.sin(_*.5),k);const tt=i*(.64-C*.16),vt=i*(.73-C*.14+x*.132),F=c==="gone"?1-.98*b((It-e.timer+o)/5):1;a.scale=A(a.scale,tt,k),a.sx=A(a.sx,tt,k),a.sy=A(a.sy,vt*F,k),c!=="escape"&&(a.spin=Gs,a.steer=S,a.char=-k,a.recoil=C,(c==="fall"||c==="gone")&&(a.phase=_),a.open=p-z(s.x))}if(!(this.centre!==1/0&&Math.abs(p-this.centre)>9.5)){if(c==="trapped"){const y=Rs(s.time);a.sy*=y,a.sx*=1+.42*(1-y)}if(this.calm&&((a.spin===0||a.spin===Ht)&&(a.stride=0),a.tilt=a.roll=0,c==="hang"&&(a.recoil=0)),g.add(p,w,M,v,a),e.gold){const y=((e.smart?41:38)+(c==="hang"?a.open:0))*a.sy;this.gold.add(p-Math.cos(v)*.42,w+y+.07+Math.sin(m*5)*.038,.65,St-.4,Zs)}}}}const be=[.36,.61,1],Me=[1,.38,.065],ke=[1,.6,.2],Js=[.6,.82,1];class ti{constructor(t,e,s,o){this.scene=t,this.texture=s;const r=new Q(new ot(1,1),new ss({map:o}));r.scale.set(66,44,1),r.position.set(0,9.5,-16),t.add(r),this.wall=Ee({uniforms:{uMap:{value:this.texture},uPaint:{value:1},uBase:{value:new Kt}},vertexShader:`${Oe}${Tt}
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
        }`,fragmentShader:`${De}${Tt}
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
          float edge = smoothstep(0.0, 2.7, ${lt.toFixed(1)} - abs(vWorld.x)) * smoothstep(0.0, 2.6, 15.0 - vWorld.y);
          float shade = mix(0.85, 1.0, sunShadow());
          vec3 pool = poolLight(vWorld, vN);
          vec3 lit = paint * ((uSunColor * 0.62 * shade + uSky * 0.55) * mix(0.38, 1.0, edge) + pool * vec3(1.22, 0.91, 0.72));
          gl_FragColor = vec4(lit, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});const h=new Q(new ot(2*lt+.6,15.8,48,30),this.wall);h.position.set(0,7.4,et),h.receiveShadow=!0,t.add(h);const n=nt(),i=Zt();this.frame(e,Ue(),i),this.torch=new V(t,e.get("decor.torch"),n,{cap:8,outline:i,shadow:!1}),this.shut=new V(t,e.get("treasure.hatch_shut"),n,{cap:1,outline:i,shadow:!1}),this.open=new V(t,e.get("treasure.hatch_open"),n,{cap:1,outline:i,shadow:!1}),this.shaft=new J({transparent:!0,depthWrite:!1,blending:is,uniforms:{uTime:{value:0},uPower:{value:0}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
        }`}),this.shaftMesh=new Q(new ot(1,1),this.shaft),this.shaftMesh.renderOrder=12,t.add(this.shaftMesh)}texture;wall;shaft;shaftMesh;torch;shut;open;torches=[];pose={};exitC=0;age=0;lid=0;frame(t,e,s){const o=q,r=(f,m,g=!0)=>{const v=new V(this.scene,t.get(f),e,{cap:m,outline:s,shadow:g});return v.begin(),v},h=-.55,n=r("tiles.frame_long",14);for(let f=0;f<6;f++)n.add(-10+f*4,B,h,0,{scale:o*1.02}),n.add(-10+f*4,-1.1,h+.35,0,{scale:o*1.02});n.end();const i=r("tiles.frame_tall",8),a=r("tiles.frame_band",4),c=r("tiles.frame_corner",4);for(const f of[-1,1]){const m=f*(lt+.56);for(const g of[.4,5.4,9.4])i.add(m,g,h,0,{scale:o,sy:o*(g>9?1.08:1)});for(const g of[4.4,13.7])a.add(m,g,h,0,{scale:o*1.03,sy:o});c.add(m+f*.1,14.7,h,0,{scale:o}),c.add(m+f*.1,-1.1,h+.35,0,{scale:o})}i.end(),a.end(),c.end();const d=r("decor.statue",2,!1),u=r("decor.urn1",4,!1),p=r("decor.stele",2,!1);for(const f of[-1,1])d.add(f*14.9,-.8,-1.2,f>0?Math.PI-.9:.9,{scale:o*1.35}),u.add(f*13.75,-.9,.5,.6,{scale:o*1.1}),p.add(f*16.4,-.7,-3,Math.PI/2,{scale:o*1.6});d.end(),u.end(),p.end(),R.touch&&(new jt(this.scene,[n,i,a,c]).update(),new jt(this.scene,[d,u,p]).update())}replaceWall(t,e){t!==this.texture.image&&(this.texture.dispose(),this.texture.image=t,this.texture.needsUpdate=!0,e.initTexture(this.texture))}setChamber(t,e){this.wall.uniforms.uPaint.value=[1.14,.98,1.08][e],this.wall.uniforms.uBase.value.set([11959378,5865353,9726315][e]),this.exitC=Math.max(0,t.chamber.rows[0].indexOf("E")),this.age=0,this.lid=0,this.torches.length=0;const s=R.lite?3:5,o=(r,h)=>t.tileAt(r,h)===".";for(let r=0;r<s;r++){const h=2.5+r*(T-5)/(s-1),n=r%2?4.5:9.5;let i=1/0,a=null;for(let c=1;c<B-2;c++)for(let d=1;d<T-1;d++){if(!o(d,c)||!o(d,c-1)||t.chamber.rows[c][d]!==".")continue;let u=99;for(const f of this.torches)u=Math.min(u,Math.abs(f.x-z(d))+Math.abs(f.y-I(c)));const p=Math.abs(d-h)+Math.abs(c-n)*1.4+Nt(d,c)*.5+(u<5?50:0);p<i&&(i=p,a={x:z(d),y:I(c)+.35,seed:Nt(d,c)})}a&&this.torches.push(a)}this.torch.begin();for(const r of this.torches)this.torch.add(r.x,r.y,et+.05,Math.PI/2,{scale:q*.95});this.torch.end(),this.shaftMesh.scale.set(7.5,13.5,1),this.shaftMesh.position.set(z(this.exitC),B+.1-6.75,-.75),this.shaftMesh.updateMatrixWorld(!0)}update(t,e,s,o,r){this.age=t?Math.min(.6,this.age+e):0;const h=Is(this.age);this.lid=W(this.lid,t?1:0,7,e),this.shaft.uniforms.uTime.value=s,this.shaft.uniforms.uPower.value=h*.88;const n=z(this.exitC),i=this.pose;i.scale=q,i.open=this.lid,this.shut.begin(),this.open.begin(),(t?this.open:this.shut).add(n,B-.02,.05,Math.PI/2,i),this.shut.end(),this.open.end(),r.hold(n,14.45,.1,be,.84+h*.56,3.8),o.hold(n,14.89,.45,j,1.14,be,.3+h*.39),t&&Math.random()<e*9&&o.ambient(n+(Math.random()-.5)*2.4,14-Math.random()*7,-.2,0,-.35,Js,j,.09,1.8,.8);for(const a of this.torches){const c=.88+.08*Math.sin(s*11+a.seed*40)+.04*Math.sin(s*23+a.seed*9);o.hold(a.x,a.y+.78,et+.42,Fs,.35,ke,1,a.seed),o.hold(a.x,a.y+.72,et+.4,j,1.58*c,Me,.36),r.hold(a.x,a.y+.9,et+.86,Me,2.12*c,3.5),Math.random()<e*1.2&&o.ambient(a.x,a.y+1,et+.5,(Math.random()-.5)*.3,.8,ke,j,.05,.9,1)}}}const ei={};class Se{x=0;y=0;z=0;color;power=0;radius=0;life=0;born=0;rise=0;flicker=0;level=0;rank=0;set(t,e,s,o,r,h){this.x=t,this.y=e,this.z=s,this.color=o,this.power=r,this.radius=h}}class si{flashes=Array.from({length:64},()=>new Se);steady=Array.from({length:16},()=>new Se);slots=new Array(P.uPoolPos.value.length);head=0;held=0;count=0;now=0;x=0;z=0;clear(){for(const t of this.flashes)t.life=0;this.held=this.head=0}hold(t,e,s,o,r,h){const n=this.steady[this.held++];n.set(t,e,s,o,r,h),n.level=r}flash(t,e,s,o,r=ei){const h=this.flashes[this.head];this.head=(this.head+1)%this.flashes.length,h.set(t,e,s,o,r.power??2,r.radius??4),h.life=r.life??.25,h.born=this.now+(r.delay??0),h.rise=r.rise??.02,h.flicker=r.flicker??0}add(t){t.rank=t.level*t.radius/(8+Math.hypot(t.x-this.x,t.z-this.z));let e=this.count;for(;e&&this.slots[e-1].rank<t.rank;)e<this.slots.length&&(this.slots[e]=this.slots[e-1]),e--;e<this.slots.length&&(this.slots[e]=t),this.count<this.slots.length&&this.count++}frame(t,e){this.now=t,this.x=e.x,this.z=e.z,this.count=0;for(let s=0;s<this.held;s++)this.add(this.steady[s]);this.held=0;for(let s=0;s<this.flashes.length;s++){const o=this.flashes[(this.head+s)%this.flashes.length],r=t-o.born;if(r<0||r>=o.life)continue;const h=1-r/o.life,n=o.flicker?1-o.flicker*(.5+.5*Math.sin(r*71+o.x)):1;o.level=o.power*Math.min(1,r/o.rise+.35)*h*h*n,this.add(o)}for(let s=0;s<this.slots.length;s++){const o=P.uPoolCol.value[s];if(s>=this.count){o.set(0,0,0);continue}const r=this.slots[s];P.uPoolPos.value[s].set(r.x,r.y,r.z,1/(r.radius*r.radius)),o.set(r.color[0]*r.level,r.color[1]*r.level,r.color[2]*r.level)}}}const ii=[1.5,1.25,1,.85,.85],ai=[2,1.75,1.5,1.25,1.25];class oi{constructor(t,e=0,s=-1){this.mobile=t,this.fixed=s,this.step=s>=0?s:e}step;tried=!1;refresh=60;fast=0;faster=0;warmup=1e3;elapsed=0;bad=0;clean=0;steady30=0;probe30=!1;capped=!1;get ratio(){return(this.mobile?ii:ai)[this.step]}get halfShadows(){return this.step===4}begin(){this.warmup=1e3,this.elapsed=this.bad=this.clean=this.steady30=0}sample(t){if(this.fixed>=0||t<=0||!Number.isFinite(t))return;if(this.warmup>0){this.warmup-=t;return}t<13&&++this.fast>=6&&(this.refresh=Math.max(this.refresh,90)),t<9.6&&++this.faster>=6&&(this.refresh=120);const e=Math.abs(t-1e3/30)<1.8;this.capped&&t<24&&(this.capped=!1);const s=t>(this.capped?37:1350/this.refresh),o=Math.min(t,100);if(this.elapsed+=o,s&&(this.bad+=o),e&&(this.steady30+=o),this.clean=s?0:this.clean+o,this.clean>=3e4&&this.step&&!this.tried&&!this.capped)this.step--,this.tried=!0,this.probe30=!1;else{if(this.elapsed<1499)return;this.probe30&&this.steady30>=this.elapsed*.94?(this.step--,this.capped=!0,this.probe30=!1):(this.probe30=!1,this.bad>this.elapsed*.24&&this.step<4&&(this.probe30=this.steady30>=this.elapsed*.94,this.step++))}this.elapsed=this.bad=this.steady30=0}}const zt=18,Dt=.14,Y=15.85,at=-.5,ni=12.5,ze=48,Ae=[-.5,1.15,1.05],ri=[{sun:16772559,sunPower:1.2,sky:14275814,skyPower:.56,bounce:13081194,bouncePower:.46},{sun:15924210,sunPower:1.16,sky:12574958,skyPower:.6,bounce:8369060,bouncePower:.46},{sun:16771012,sunPower:1.2,sky:14470120,skyPower:.56,bounce:13208162,bouncePower:.5}];class hi{constructor(t){this.mount=t,this.mobile=!!t.closest(".mobile"),this.lights=new si;const e=new URLSearchParams(location.search).get("quality");this.sessionKey="crypt-digger:quality:"+(this.mobile?"mobile":"desktop");let s=0;try{s=Number(sessionStorage.getItem(this.sessionKey))}catch{}this.quality=new oi(this.mobile,Number.isInteger(s)&&s>=0&&s<=4?s:0,e&&/^[0-3]$/.test(e)?Number(e):-1),this.renderer=new as({antialias:!0,powerPreference:"high-performance"}),bs(this.renderer),this.renderer.debug.checkShaderErrors=!1,this.renderer.setClearColor(15123340);const o=this.renderer.domElement;o.style.cssText="display:block;width:100%;height:100%;touch-action:none",t.appendChild(o),o.style.visibility="hidden",this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(R.touch||R.lite?1024:2048),this.sun.shadow.bias=-.0012,this.sun.shadow.normalBias=.03,this.sun.position.set(...Ae).normalize().multiplyScalar(40),this.sun.position.y+=7.5,this.sun.target.position.set(0,7.5,0),Object.assign(this.sun.shadow.camera,{left:-15,right:15,top:12,bottom:-12,near:10,far:70}),this.scene.add(this.sun,this.sun.target),this.mobile&&(this.scene.matrixAutoUpdate=!1),this.setZone(0),this.watch=new ResizeObserver(()=>this.resize()),this.watch.observe(t),o.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.contextLost=!0}),o.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.renderer.setClearColor(15123340),this.renderer.shadowMap.needsUpdate=!0,this.resize()}),this.resize()}renderer;scene=new os;camera=new ns(zt,16/9,20,90);lights;follow=!1;portrait=!1;whole=!1;contextLost=!1;now=0;focus=null;center={x:0,z:0};sun=new rs(16777215,1);viewX=0;motion=new qs;glance=0;glanceX=0;glanceY=0;width=1;height=1;mobile;get visibleX(){return this.mobile&&this.follow&&!this.glance?this.viewX:1/0}quality;sessionKey;alternate=!1;rail=0;viewY=7.5;watch;dispose(){this.watch.disconnect(),this.renderer.domElement.remove(),this.renderer.dispose()}setZone(t){ys({...ri[t],dir:Ae,mirror:[5915704,16773336,9422058]})}observeGap(t){const e=this.quality.step;if(this.quality.sample(t),e===this.quality.step)return;const s=Math.min(this.quality.ratio,window.devicePixelRatio||1);s!==this.renderer.getPixelRatio()&&this.renderer.setPixelRatio(s);try{sessionStorage.setItem(this.sessionKey,String(this.quality.step))}catch{}}resize(){if(this.width=Math.max(1,this.mount.clientWidth),this.height=Math.max(1,this.mount.clientHeight),this.renderer.setPixelRatio(Math.min(this.quality.ratio,window.devicePixelRatio||1)),this.renderer.setSize(this.width,this.height,!1),this.camera.aspect=this.width/this.height,this.portrait=this.mobile?matchMedia("(orientation: portrait)").matches:this.camera.aspect<1.15,this.rail=0,this.mobile&&!this.portrait){const t=this.mount.closest(".cd").querySelector("header"),e=getComputedStyle(t);this.rail=Math.max(parseFloat(e.left),parseFloat(e.right))+119}this.follow=this.portrait&&!this.whole}toggleWhole(){this.whole=!this.whole,this.resize()}roomBelow(){return this.height*(1-(Y-at+.6)/this.span())-(this.mobile?0:ze)}span(){if(this.rail){const e=Math.max(1,this.width-2*this.rail);return Math.max(Y-at,this.height*24/e+Math.tan(zt*Math.PI/360))}const t=(this.follow?ni:2*lt+1.5)/this.camera.aspect;return this.follow?t:Math.max(Y-at,t)}shake(t,e){this.motion.start(t,e)}lookAt(t,e,s){this.glance=s,this.glanceX=t,this.glanceY=e}snap(t){this.glance=0,this.motion.clear(),this.viewX=this.limit(t)}limit(t){const e=this.span()*this.camera.aspect/2,s=Math.max(0,lt+.9-e);return this.follow?N(t,-s,s):0}glanceTotal=0;frame(t,e,s=7.5){this.now+=t,P.uTime.value=this.now,this.viewX=W(this.viewX,this.limit(this.focus??e),6,t);let o=this.span(),r=this.viewX,h=this.follow?Y+ze*o/this.height-o/2:(Y+at)/2;if(this.mobile&&this.follow){const a=Math.max(0,(Y-at-o)/2);this.viewY=W(this.viewY,N(s,7.675-a,7.675+a),9,t);const c=7.5-Dt*.5,d=o<Y-at;h=d?c+N(this.viewY-7.675,-a,a):Y-o/2,d&&o>=15+Math.tan(zt*Math.PI/360)&&(h=c)}if((this.rail||this.motion.calm)&&(this.glance=0),this.glance>0){this.glanceTotal=Math.max(this.glanceTotal,this.glance),this.glance-=t;const a=1-this.glance/this.glanceTotal,c=b(Math.min(a/.35,(1-a)/.35));o*=1-.3*c,r=A(r,this.follow?this.limit(this.glanceX):this.glanceX*.45,c),h=A(h,this.glanceY,c*.45)}else this.glanceTotal=0;this.motion.step(t,!!this.rail),r+=this.motion.x,h+=this.motion.y,this.rail&&(r=0);const n=o/2/Math.tan(zt*Math.PI/360);this.camera.near=Math.max(1,n-8),this.camera.far=n+34,this.camera.position.set(r,h+Dt*n,n),this.camera.updateProjectionMatrix();const i=this.camera.projectionMatrix.elements;i[9]=-i[5]*Dt,this.camera.projectionMatrixInverse.copy(this.camera.projectionMatrix).invert(),ws(this.height<420||this.follow?1.1:1.35,o/this.height),this.center.x=e,this.lights.frame(this.now,this.center),this.renderer.shadowMap.autoUpdate=!this.quality.halfShadows||(this.alternate=!this.alternate),this.renderer.info.reset(),this.renderer.render(this.scene,this.camera)}pick(t,e){const s=this.renderer.domElement.getBoundingClientRect(),o=new hs;o.setFromCamera(new cs((t-s.left)/s.width*2-1,1-(e-s.top)/s.height*2),this.camera);const r=o.ray.intersectPlane(new ls(new O(0,0,1),-.5),new O);return r?{x:r.x,y:r.y}:null}async warm(t){performance.mark("crypt:upload");for(const o of t)await D(),this.renderer.initTexture(o);this.mobile&&(this.scene.updateMatrixWorld(!0),this.scene.matrixWorldAutoUpdate=!1);const e=new Map,s=[];this.scene.traverse(o=>{if(o instanceof Q&&(e.has(o.material)||e.set(o.material,[]),e.get(o.material).push(o)),o.visible||(o.visible=!0,s.push(()=>{o.visible=!1})),o instanceof mt){const r=o.count;o.count=1,s.push(()=>{o.count=r})}else if(o instanceof Q&&o.geometry instanceof qt){const r=o.geometry.instanceCount;o.geometry.instanceCount=1,s.push(()=>{o.geometry.instanceCount=r})}});try{performance.mark("crypt:compile");const o=[],r=new ds(1,1),h=new Set;for(const n of e.values())for(const i of n){if(!i.castShadow||!i.customDepthMaterial||h.has(i.customDepthMaterial))continue;const a=i.material,c=i.customDepthMaterial;h.add(c),await D(),i.material=c,this.renderer.setRenderTarget(r),o.push(this.renderer.compileAsync(i,this.sun.shadow.camera,this.scene)),this.renderer.setRenderTarget(null),i.material=a}r.dispose();for(const n of e.values())await D(),o.push(this.renderer.compileAsync(n[0],this.camera,this.scene));await Promise.all(o),performance.mark("crypt:warm"),this.renderer.setScissor(0,0,4,4),this.renderer.setScissorTest(!0);for(const n of e.values())for(const i of n)i.visible=!1;await this.drainGpu();for(const n of e.values()){for(const i of n)i.visible=!0;this.frame(0,0);for(const i of n)i.visible=!1;await this.drainGpu()}this.renderer.clear(),performance.mark("crypt:ready")}finally{this.renderer.setScissorTest(!1);for(const o of e.values())for(const r of o)r.visible=!0;for(const o of s)o()}}async drainGpu(){const t=this.renderer.getContext(),e=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(t.flush(),await D(),!!e){for(;!t.isContextLost()&&t.clientWaitSync(e,0,0)===t.TIMEOUT_EXPIRED;)await D();t.deleteSync(e)}}point=new O;project(t,e){return this.point.set(t,e,.5).project(this.camera),{left:(this.point.x+1)/2*this.width,top:(1-this.point.y)/2*this.height}}}const U=[1,.8,.25],Et=48,Vt=[1,.86,.6],ci=[.27,.87,.27],li=[-1,1],di=[1,.8,.5],ui=[1,.8,.35],fi=[1,.95,.75],pi=[1,.47,.08],mi=[.4,.75,1],gi=[.22,1,.17],vi=[.5,1,.45],xi=[.38,.68,1],yi=[1,.5,.35],wi={power:.85,radius:2.6,life:.35},bi={power:1.15,radius:5,life:.5},Mi={power:1.7,radius:6,life:1.2};function ki(l){return{dig:{count:7,color:l,size:.15,grow:1.65,speed:2.25,up:.54,life:.43,spread:.24,alpha:.69,drag:4},sparks:{count:6,color:[1,.9,.6],kind:G,size:.16,speed:5,life:.22,angle:Math.PI/2,cone:1.9},deny:{count:5,color:[1,.95,.8],kind:G,size:.13,speed:3.4,life:.18,angle:Math.PI/2,cone:2.2},close:{count:5,color:l,size:.14,grow:1.55,speed:1.5,up:.35,life:.45,spread:.4,alpha:.75,drag:3},crumble:{count:7,color:l,size:.17,grow:1.6,speed:1.65,life:.48,spread:.32,alpha:.68,drag:3},drop:{count:6,color:U,kind:G,size:.15,speed:2.4,up:1,life:.4},stolen:{count:5,color:U,kind:G,size:.13,speed:2,life:.35},left:{count:4,color:l,size:.13,grow:1.7,speed:1.6,angle:Math.PI-.3,cone:.6,life:.35,alpha:.75,drag:4},right:{count:4,color:l,size:.13,grow:1.7,speed:1.6,angle:.3,cone:.6,life:.35,alpha:.75,drag:4},trap:{count:6,color:l,size:.14,grow:1.8,speed:2.2,up:.8,life:.5,spread:.3,alpha:.8,drag:3},combo:{count:6,color:U,kind:G,size:.22,speed:5,up:1.5,life:.55,drag:3},escape:{count:4,color:l,size:.14,speed:1.2,life:.35,alpha:.7},sand:{count:7,color:l,size:.17,grow:1.7,speed:2.8,up:1,life:.55,spread:.3,alpha:.72,drag:3},return:{count:9,color:[.55,.85,1],kind:G,size:.2,speed:2.6,life:.5},dust:{count:16,color:Vt,size:.068,speed:.65,gravity:1.3,up:-.76,life:1.42,spread:.6,alpha:.72,drag:.48},ladder:{count:5,color:[.6,.85,1],kind:G,size:.2,speed:1.6,life:.8,spread:.4},caught:{count:7,color:[1,.96,.88],size:.16,grow:1.7,speed:3,life:.6,alpha:.9,drag:3}}}function Pe(l){const t=new us(l);return t.colorSpace=fs,t.anisotropy=4,t.needsUpdate=!0,t}function Si(){return new Promise((l,t)=>{const e=new Worker(new URL(""+new URL("noise.worker-DmVsr8Il.js",import.meta.url).href,import.meta.url),{type:"module"});e.onerror=s=>{e.terminate(),t(s)},e.onmessage=({data:s})=>{e.terminate();const o=new Ie(s,256,256);o.wrapS=o.wrapT=_e,o.magFilter=Le,o.minFilter=Re,o.generateMipmaps=!0,o.needsUpdate=!0,l(o)}}).catch(()=>Cs())}class Ge{get calm(){return this.fx.calm}set calm(t){if(t!==this.calm&&(this.fx.calm=this.figures.calm=this.stage.motion.calm=t,t)){this.stage.motion.clear(),this.fx.clear();for(const e of this.chips)e.on=!1}}stage;fx;figures;board;scenery;marks;markMatrix=new L;chipBatches=[];chips=[];crushed=new Int32Array(T*B);nextChip=0;turn=new Ut;chipPose={scale:q,tint:null};zone=0;dust=[0,0,0];bursts=ki(this.dust);onStep=()=>{};times=[];sampleIndex=0;static async create(t,e,s){performance.mark("crypt:context");const o=Si();await D();const r=new hi(t);performance.mark("crypt:context-ready");try{const h=new xs,n=M=>{for(const[y,k]of Object.entries(vs(M)))h.set(y,k)},a=(async()=>{P.uNoise.value=await o,await D(),n(e);const M=new Qs(r.scene,h);return await r.warm([P.uNoise.value]),M})(),[c,d,u,...p]=await Promise.all([a,$e(),Ye(s),yt("hero"),yt("guards"),yt("tiles"),yt("decor")]).catch(async M=>{throw await a.catch(()=>{}),M});performance.mark("crypt:parse");for(const M of p)await D(),n(M);await D(),performance.mark("crypt:scene");const f=Pe(u),m=Pe(d),g=new ti(r.scene,h,f,m);await D();const v=new Ns(r.scene,h);await D();const w=new Ge(r,h,g,v,c);return await r.warm([m,f]),await D(),w}catch(h){throw r.dispose(),h}}replaceWall(t){this.scenery.replaceWall(t,this.stage.renderer)}constructor(t,e,s,o,r){this.stage=t;const{scene:h}=t;this.scenery=s,this.board=o,this.figures=r,r.populate(h,e),this.fx=new Us(h);const n=nt();for(let i=1;i<=3;i++)this.chipBatches.push(new V(h,e.get(`tiles.chip${i*2-1}`),n,{cap:Et,shadow:!1}));for(let i=0;i<Et;i++)this.chips.push({on:!1,x:0,y:0,z:0,vx:0,vy:0,vz:0,life:0,size:1,kind:i%3,spin:0,axis:new O(1,0,0),angle:0,tint:[1,1,1]});this.marks=this.makeMarks(),h.add(this.marks)}makeMarks(){const t=new J({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uTime:P.uTime},vertexShader:"varying vec2 vAt; varying float vOn; void main() { vAt = position.xy * 2.0; vOn = instanceMatrix[2][2]; mat4 m = instanceMatrix; m[2][2] = 1.0; gl_Position = projectionMatrix * modelViewMatrix * m * vec4(position, 1.0); }",fragmentShader:`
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
        }`}),e=new mt(new ot(1,1),t,2);return e.frustumCulled=!1,e.renderOrder=15,e}load(t){this.zone=t.chamber.zone;const e=de[this.zone];this.dust[0]=.55+e[0]*.4,this.dust[1]=.5+e[1]*.4,this.dust[2]=.42+e[2]*.4,this.stage.lights.clear(),this.stage.setZone(this.zone),this.board.setZone(this.zone),this.board.reset(),this.board.update(t,this.stage.now,0),this.scenery.setChamber(t,this.zone),this.figures.reset(t),this.fx.clear(),this.crushed.fill(-1);for(const s of this.chips)s.on=!1;this.stage.snap(z(t.player.c))}edited(t){this.board.reset(),this.figures.reset(t),this.scenery.setChamber(t,this.zone)}set editing(t){this.board.showExit=t,this.board.touch()}jumped(t){this.crushed.fill(-1),this.board.reset(),this.figures.reset(t)}scatter(t,e,s,o,r=1){const h=ft(s,this.calm);for(let n=0;n<h;n++){const i=this.chips[this.nextChip];this.nextChip=(this.nextChip+1)%Et,i.on=!0,i.x=t+(Math.random()-.5)*.7,i.y=e+(Math.random()-.5)*.7,i.z=.35+Math.random()*.35,i.vx=(Math.random()-.5)*5*r,i.vy=(1.5+Math.random()*4)*r,i.vz=.8+Math.random()*1.6,o===U&&(i.vx=(n%2?1:-1)*(1.6+Math.random()*4),i.vy=.55+Math.random()*2.2),i.life=.65+Math.random()*.45,i.size=.59+Math.random()*.59,i.spin=(Math.random()-.5)*22,i.angle=Math.random()*6,i.axis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize();const a=(o===U?1.8:.85)+Math.random()*.3;i.tint[0]=o[0]*a,i.tint[1]=o[1]*a,i.tint[2]=o[2]*a,o===U&&(i.tint[2]*=.32)}}onEvent(t,e){const{fx:s,stage:o,board:r,figures:h}=this,n=z(t.c),i=I(t.r)+.5,a=de[this.zone],c=this.bursts;switch((t.type==="dig"||t.type==="pit-close"||t.type==="crumble"||t.type==="exit-open"||t.type==="gold"||t.type==="guard-gold"||t.type==="gold-drop")&&r.touch(t.type!=="gold"&&t.type!=="guard-gold"&&t.type!=="gold-drop"),t.type){case"dig":this.scatter(n,i+.34,7,a,.84),s.burst(n,i+.4,c.dig),s.burst(n,i+.5,c.sparks),o.lights.flash(n,i,1,di,re),s.emit(n,i,.56,0,0,Vt,j,.92,re.life,.8),o.shake($.dig.cells,$.dig.seconds);break;case"no-dig":s.burst(n,i+.45,c.deny);break;case"pit-close":r.pitClosed(t.c,t.r),s.burst(n,i+.45,c.close);break;case"crumble":this.scatter(n,i,8,a,.6),s.burst(n,i,c.crumble);break;case"gold":h.bump(-2.2),r.goldTaken(t.c,t.r),s.rays(n,i,U),s.emit(n,i,.7,0,0,U,rt,.27,.29,.46,2.7),s.emit(n,i,.65,0,0,U,j,.75,.23,.35),o.lights.flash(n,i,1,ui,wi);break;case"gold-drop":r.goldDropped(t.c,t.r),s.burst(n,i-.2,c.drop);break;case"guard-gold":s.burst(n,i,c.stolen);break;case"land":if(e.player.move==="hang"){this.onStep("hang");break}h.hero.land(),s.burst(n-.25,i-.42,c.left),s.burst(n+.25,i-.42,c.right);break;case"trap":h.guardFlash(t.id),s.burst(n,i+.5,c.trap,4+t.count*2),s.emit(n,i+.6,.8,0,0,fi,rt,.45,.25,.44,2.4+t.count*.5),t.count>1&&s.burst(n,i+.9,c.combo,6*t.count),o.shake($.trap.cells,$.trap.seconds);break;case"escape":s.burst(n,i+.5,c.escape);break;case"crush":if(this.crushed[t.r*T+t.c]===e.tick)break;this.crushed[t.r*T+t.c]=e.tick,this.scatter(n,i+.3,12,a),s.burst(n,i+.4,c.sand),s.emit(n,i+.4,.8,0,0,pi,rt,.5,.36,.76,3.1),o.shake($.crush.cells,$.crush.seconds);break;case"respawn":h.guardReturns(t.id),s.burst(n,i+.2,c.return),s.emit(n,i,.6,0,0,mi,j,.95,.42,.4);break;case"gas":{const d=ft(17,this.calm);for(let u=0;u<d;u++){const p=(u+Math.random())*Math.PI*2/d,f=2.7+Math.random()*4.3;s.emit(n,i+.1,-.14,Math.cos(p)*f,Math.sin(p)*f*.75,ci,pt,.25+Math.random()*.14,.72+Math.random()*.42,.42,1.7,-.25,3)}s.emit(n,i,.7,0,0,gi,rt,.9,.45,.46,3.8),o.lights.flash(n,i,1.2,vi,bi);break}case"exit-open":o.lookAt(n,12.5,1.1),s.burst(n,i+.36,c.dust),o.lights.flash(n,13,1.5,xi,Mi);for(let d=0;d<B;d++)e.chamber.rows[d]?.[t.c]==="E"&&s.burst(n,I(d)+.5,c.ladder);break;case"caught":case"buried":h.bump(8),s.burst(n,i+.4,c.caught),s.emit(n,i+.4,.9,0,0,yi,rt,.6,.35,.58,3),o.shake($.caught.cells,$.caught.seconds);break;case"clear":this.scatter(n,i+.34,24,U);break}}ambient(t,e){const{fx:s,figures:o}=this,r=this.dust,{facing:h}=t.player;o.hero.kick&&t.phase==="playing"&&s.feet(o.heroX,o.heroY,r,o.hero.kick);const{previousContacts:n,previousMove:i,contacts:a}=o.hero;for(let c=-n;c<a;c++){const d=c<0?i:t.player.move;this.onStep(d),d==="run"&&s.ambient(o.heroX+h*.24,o.heroY+.04,.55,-h*.7,.4,r,pt,.1,.28,.55,1.8,0,2)}for(const c of t.pits)c.left<Z&&Math.random()<e*26&&s.ambient(z(c.c)+(Math.random()-.5)*.9,I(c.r)+.08+.87*(1-c.left/Z),.55,(Math.random()-.5)*.6,.9,r,pt,.07,.35,.8,1.4,3,1);Math.random()<e*5&&s.ambient((Math.random()-.5)*23,Math.random()*14,.7,.1,.12,Vt,j,.045,4,.55)}render(t,e,s,o){const r=performance.now(),{stage:h,fx:n}=this;n.quality=h.quality.step;const i=h.now,a=h.visibleX;this.figures.centre=this.board.centre=a,this.figures.update(t,e,s,i,n,h.lights),o&&this.board.touch(),this.board.update(t,i,s,e),this.scenery.update(t.exitOpen,s,i,n,h.lights),o?n.ambient(this.figures.heroX+(Math.random()-.5)*2,this.figures.heroY+Math.random()*2,.7,0,3,U,j,.1,.5,.9):this.ambient(t,s),this.updateChips(s),this.updateMarks(t),n.update(s),h.frame(s,this.figures.heroX,this.figures.heroY),this.times.length<600&&(this.sampleIndex=this.times.length),this.times[this.sampleIndex]=performance.now()-r,this.sampleIndex=(this.sampleIndex+1)%600}updateChips(t){for(const e of this.chipBatches)e.begin();for(const e of this.chips){if(!e.on)continue;if(e.life-=t,e.life<=0){e.on=!1;continue}e.y+=(e.vy-8.5*t)*t,e.vy-=17*t,e.x+=e.vx*t,e.z+=e.vz*t,e.angle+=e.spin*t,this.turn.setFromAxisAngle(e.axis,e.angle),this.chipPose.scale=q*e.size*Math.min(1,e.life*5),this.chipPose.tint=e.tint;const s=Math.abs(e.x-this.figures.heroX),o=e.y-this.figures.heroY,r=(1-b((s-.62)/.26))*b(o/.23)*(1-b((o-1.85)/.3)),h=e.z-(e.z+.2)*r;this.chipBatches[e.kind].addTurned(e.x,e.y,h,this.turn,this.chipPose)}for(const e of this.chipBatches)e.end()}updateMarks(t){let e=0;const s=t.player,o=s.c+s.dx,r=s.r+s.dy;if(t.phase==="playing"&&s.move!=="fall"&&s.move!=="dig")for(const h of li)t.canDig(h)&&(this.markMatrix.makeTranslation(z(o+h),I(r+1)+.5,.52),this.markMatrix.elements[10]=h===s.facing?.95:.4,this.marks.setMatrixAt(e++,this.markMatrix));this.marks.count=e,this.marks.visible=e>0,this.marks.instanceMatrix.needsUpdate=!0}cellAt(t,e){const s=this.stage.pick(t,e);if(!s)return null;const o=Math.floor(s.x+12),r=Math.floor(15-s.y);return o>=0&&o<24&&r>=0&&r<15?{c:o,r}:null}}export{Ge as View,ki as makeBursts};
