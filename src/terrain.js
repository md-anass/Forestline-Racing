// Chunked terrain with level of detail, the road surface, and the frozen lakes with planar reflections.
import * as THREE from 'three';
import { SIZE, CELL, GN, HALF } from './world.js';
import { damp, patch, sssGLSL, rippleGLSL, tarGLSL } from './shared.js';
import { poolGLSL } from './water.js';
import { clamp } from './noise.js';
const CH = 64, CN = SIZE / (CH * CELL);

// Asphalt: scanned grain close up, patches of repair, damp and frost that do not repeat with the road texture
export const grain = (T) => (s) => { s.uniforms.tGr = { value: T.asphalt ? T.asphalt.pack : T.snow.pack }; s.uniforms.tMa = { value: T.snow.pack }; s.uniforms.tCrk = { value: T.ice.pack }; s.vertexShader = 'varying vec3 vRW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vRW = ( modelMatrix * vec4( position, 1. ) ).xyz;'); };
// Painted lines are worked out per pixel, so they have clean edges at any distance; the texture only holds asphalt and snow
const road = (T) => (s) => {
  grain(T)(s); s.fragmentShader = 'uniform sampler2D tGr, tMa; varying vec3 vRW; float gWet; vec2 gFine;\n' + tarGLSL + s.fragmentShader
    .replace('#include <map_fragment>', `#include <map_fragment>
      vec4 ma = texture2D( tMa, vRW.xz * .013 ), mb = texture2D( tMa, vRW.zx * .0047 ), mc = texture2D( tMa, vRW.xz * .21 ); float rd = length( vViewPosition ), px = ( vMapUv.x - .5 ) * 16., lx = abs( px ), white = smoothstep( .3, .62, diffuseColor.g ), lane = smoothstep( .3, .6, lx ) * smoothstep( 4.7, 4.2, lx );
      vec3 tar = aged( vec3( .06, .061, .064 ) * ( .72 + .6 * mb.x ), vec2( px, vMapUv.y * 32. ), vRW.xz, rd ); diffuseColor.rgb = mix( diffuseColor.rgb, tar, white * lane * smoothstep( .44, .52, ma.x + ( mb.y - .5 ) * .5 ) ); white *= 1. - lane;
      float crisp = smoothstep( .28, .62, white + ( mc.w - .8 ) * 1.1 + ( mc.x - .5 ) * .5 + ( ma.x - .5 ) * smoothstep( 4.6, 6., lx ) * 1.2 ); diffuseColor.rgb = mix( mix( min( diffuseColor.rgb, tar * 1.9 ), tar * 1.15, .3 + .45 * smoothstep( 40., 6., rd ) ), vec3( .8, .84, .9 ) * ( .86 + .16 * mc.w ), crisp ); white = crisp;
      gWet = ( .3 + .7 * smoothstep( .44, .6, mb.x + ( ma.y - .5 ) * .6 ) ) * ( 1. - white ); float track = exp( - pow( ( abs( lx - 2.5 ) - .78 ) / .3, 2. ) );
      diffuseColor.rgb *= ( .8 + .5 * ma.w * mb.w ) * ( 1. - .3 * gWet ) * ( 1. - .2 * track * ( 1. - white ) );
      gFine = vec2( 0. ); float worn = mc.x * .6 + mc.w * .4; float ns = smoothstep( 60., 8., rd ); if( ns > 0. ){ vec4 gr = texture2D( tGr, vRW.xz * .9 ); diffuseColor.rgb *= mix( 1., .5 + .68 * gr.w + ( gr.x - .5 ) * .45, ns * ( 1. - white * .85 ) ); gFine = ( gr.xy - .5 ) * ns * ( 1. - .7 * white ); worn += ( gr.w - .75 ) * .5 * ns; }
      float ax = max( fwidth( px ), .003 ), az = max( fwidth( vMapUv.y ) * 32., .003 ), edge = saturate( ( .075 - abs( lx - 5.05 ) ) / ax + .5 ) * min( 1., .15 / ax ), dash = saturate( ( .065 - lx ) / ax + .5 ) * min( 1., .13 / ax ) * saturate( ( 2. - abs( fract( vMapUv.y * 4. ) * 8. - 2. ) ) / az + .5 );
      float mark = max( edge, dash ) * ( 1. - white ) * smoothstep( .3, .5, worn + .08 ); diffuseColor.rgb = mix( diffuseColor.rgb, ( edge > dash ? vec3( .62, .37, .045 ) : vec3( .68, .67, .62 ) ) * ( .8 + .3 * mc.w ), mark * .94 ); gWet *= 1. - mark * .6;`)
    .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix( roughnessFactor, .24, gWet * .8 );')
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize( normal + ( viewMatrix * vec4( gFine.x, 0., gFine.y, 0. ) ).xyz * .6 * uNrm * ( 1. - .7 * gWet ) );'); damp(s);
};
export class Terrain {
  constructor(scene, world, T) {
    this.w = world; this.chunks = []; this.idx = {};
    const mat = (this.mat = new THREE.MeshStandardMaterial({ color: 0xffffff }));
    patch(mat, (s) => {
      s.uniforms.tSnow = { value: T.snow.pack }; s.uniforms.tRock = { value: T.rock.pack }; s.uniforms.tRockC = { value: T.rock.map }; s.uniforms.tScan = { value: T.snowScan.pack };
      s.vertexShader = 'attribute float dens; varying vec3 vW, vN; varying float vD;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vW = position; vN = normal; vD = dens;');
      s.fragmentShader = `uniform sampler2D tSnow, tRock, tRockC, tScan; varying vec3 vW, vN; varying float vD; float gRough, gAO;\n` + s.fragmentShader
        .replace('#include <map_fragment>', `
          vec3 wn = normalize( vN ); float dist = length( vViewPosition );
          vec4 s1 = texture2D( tScan, vW.xz * 0.16 ), s2 = texture2D( tSnow, vW.zx * 0.017 );
          vec2 dv = ( s1.xy - .5 ) * 1.3 * smoothstep( 160., 20., dist ) + ( s2.xy - .5 ) * 1.6;
          vec3 bw = abs( wn ); bw = pow( bw, vec3( 4. ) ); bw /= bw.x + bw.y + bw.z;
          float steep = 1. - wn.y + ( s2.w - .8 ) * .25 + ( s1.y - .5 ) * .12;
          float rk = smoothstep( .13, .25, steep );
          vec3 snowC = mix( vec3( .74, .8, .9 ), vec3( .93, .95, .98 ), s1.w * s2.w ) * ( .93 + .14 * s2.x );
          vec3 bump = vec3( dv.x, 0., dv.y );
          gRough = mix( .6, .85, s1.z ); gAO = s1.w * mix( .75, 1., s2.w );
          if( rk > .01 ){
            // One projection per pixel, picked by slope with a ragged border, leaves room for three sizes of the same scan. They fade into
            // each other with distance and never line up, so no repeat shows; the large ones give far cliffs their relief.
            vec3 pk = bw + vec3( s2.x, s2.w - .3, s2.y ) * .45, gx = dFdx( vW ), gy = dFdy( vW ); bool tp = pk.y > max( pk.x, pk.z ), sx = pk.x > pk.z; vec2 u0 = tp ? vW.xz : sx ? vW.zy : vW.xy, ux = tp ? gx.xz : sx ? gx.zy : gx.xy, uy = tp ? gy.xz : sx ? gy.zy : gy.xy;
            mat2 R = mat2( .8, .6, -.6, .8 ); vec2 u1 = R * u0 * .0137 + .31, u2 = u0 * .0039 + .17; float a0 = smoothstep( 220., 40., dist ), a2 = smoothstep( 60., 320., dist );
            vec4 r1 = textureGrad( tRock, u1, R * ux * .0137, R * uy * .0137 ), r2 = textureGrad( tRock, u2, ux * .0039, uy * .0039 ), r0 = a0 > .01 ? textureGrad( tRock, u0 * .061, ux * .061, uy * .061 ) : vec4( .5, .5, .8, .85 );
            vec3 rc = textureGrad( tRockC, u1, R * ux * .0137, R * uy * .0137 ).rgb; if( a0 > .01 ) rc = mix( rc, textureGrad( tRockC, u0 * .061, ux * .061, uy * .061 ).rgb * ( .45 + 2.2 * dot( rc, vec3( .3, .6, .1 ) ) ), a0 * .85 );
            vec2 rb = ( r1.xy - .5 ) * 1.9 + ( r2.xy - .5 ) * ( .8 + 1.4 * a2 ) + ( r0.xy - .5 ) * 1.7 * a0; vec3 b3 = tp ? vec3( rb.x, 0., rb.y ) : sx ? vec3( 0., rb.y, rb.x ) : vec3( rb.x, rb.y, 0. );
            float strata = mix( .5 + .5 * sin( vW.y * .42 + s2.x * 7. + r2.w * 6. ), .55, a2 ), ao = r1.w * mix( 1., r2.w, .8 ) * mix( 1., r0.w, a0 ), spot = s2.y;
            rc = mix( vec3( dot( rc, vec3( .3, .6, .1 ) ) ), rc, .3 ) * mix( vec3( .9, .93, .97 ), vec3( 1.03, .96, .88 ), smoothstep( .4, .62, spot ) ) * ( .62 + .4 * strata ) * mix( .35, 1.12, smoothstep( .35, .95, ao ) );
            float ledge = normalize( wn + b3 * .9 ).y; rk = clamp( rk * 1.7 - smoothstep( .5, .85, r1.y ) * .3, 0., 1. ) * ( 1. - .92 * smoothstep( .74, .88, ledge + ( ao - .7 ) * -.25 ) ); // snow lies wherever the rock itself is flat enough
            snowC = mix( snowC, rc, rk ); gRough = mix( gRough, .88, rk ); gAO = mix( gAO, ao, rk ); bump = mix( bump, b3, rk );
          }
          float shore = smoothstep( .9, .0, vW.y ); snowC = mix( snowC, vec3( .5, .62, .7 ), shore * .55 ); gRough = mix( gRough, .35, shore * .6 );
          gAO *= 1. - .5 * vD; snowC *= 1. - .18 * vD;
          diffuseColor.rgb = snowC;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
        .replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( normalize( wn + bump * uNrm ), 0. ) ).xyz );')
        .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * gAO;
          { vec3 cell = floor( vW * 34. ); vec3 rn = fract( sin( vec3( dot( cell, vec3( 12.9, 78.2, 37.7 ) ), dot( cell, vec3( 39.3, 11.1, 83.1 ) ), dot( cell, vec3( 73.1, 52.2, 9.1 ) ) ) ) * 43758.5 ) * 2. - 1.;
            float gl = pow( saturate( dot( normalize( rn ), normalize( geometryViewDir + directLight.direction ) ) ), 90. );
            reflectedLight.directSpecular += min( directLight.color, vec3( 3. ) ) * gl * .4 * smoothstep( 22., 3., dist ) * ( 1. - rk ); }`)
        .replace('#include <lights_fragment_begin>', sssGLSL('.36, .58, 1.', 0.42, 0.35));
    }, 'terrain');
    mat.name = 'terrain';
    for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) {
      const m = new THREE.Mesh(this.geo(i, j, 8), mat); m.receiveShadow = true; m.matrixAutoUpdate = false;
      m.userData = { i, j, lod: 8, g: { 8: m.geometry }, x: (i + 0.5) * CH * CELL - HALF, z: (j + 0.5) * CH * CELL - HALF };
      scene.add(m); this.chunks.push(m);
    }
    this.road(scene, T);
  }
  geo(ci, cj, st) {
    const n = CH / st + 3, H = this.w.H, D = this.w.roadD, pos = new Float32Array(n * n * 3), nor = new Int8Array(n * n * 4), den = new Uint8Array(n * n);
    let lo = 1e9, hi = -1e9;
    for (let b = 0; b < n; b++) for (let a = 0; a < n; a++) {
      const sk = a === 0 || b === 0 || a === n - 1 || b === n - 1;
      const i = clamp((a - 1) * st, 0, CH) + ci * CH, j = clamp((b - 1) * st, 0, CH) + cj * CH, o = j * GN + i, k = b * n + a;
      let h = H[o];
      if (st > 1 && D[o] < 8 * st) h -= st * 0.22; // keep coarse triangles from poking through roads
      if (sk) h -= st * 2.5;
      const e = Math.max(1, st >> 1), i0 = Math.max(0, i - e), i1 = Math.min(GN - 1, i + e), j0 = Math.max(0, j - e), j1 = Math.min(GN - 1, j + e);
      const nx = (H[j * GN + i0] - H[j * GN + i1]) / ((i1 - i0) * CELL), nz = (H[j0 * GN + i] - H[j1 * GN + i]) / ((j1 - j0) * CELL), l = 127 / Math.hypot(nx, 1, nz);
      pos[k * 3] = i * CELL - HALF; pos[k * 3 + 1] = h; pos[k * 3 + 2] = j * CELL - HALF;
      nor[k * 4] = nx * l; nor[k * 4 + 1] = l; nor[k * 4 + 2] = nz * l; den[k] = this.w.dens ? this.w.dens[o] : 0;
      lo = Math.min(lo, h); hi = Math.max(hi, h);
    }
    if (!this.idx[st]) {
      const q = []; for (let b = 0; b < n - 1; b++) for (let a = 0; a < n - 1; a++) { const o = b * n + a; q.push(o, o + n, o + 1, o + 1, o + n, o + n + 1); }
      this.idx[st] = new THREE.BufferAttribute(new Uint16Array(q), 1);
    }
    const g = new THREE.BufferGeometry(); g.setIndex(this.idx[st]);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true)); g.setAttribute('dens', new THREE.BufferAttribute(den, 1, true));
    const w = CH * CELL, c = new THREE.Vector3((ci + 0.5) * w - HALF, (lo + hi) / 2, (cj + 0.5) * w - HALF);
    g.boundingSphere = new THREE.Sphere(c, Math.hypot(w * 0.71, (hi - lo) / 2));
    return g;
  }
  update(x, z, detail, budget = 2) {
    if (Math.hypot(x - (this.ox ?? 1e9), z - this.oz) > 20) { this.ox = x; this.oz = z; this.order(x, z); }
    for (const m of this.chunks) {
      const u = m.userData, half = CH * CELL / 2, d = Math.hypot(Math.max(0, Math.abs(x - u.x) - half), Math.max(0, Math.abs(z - u.z) - half));
      const want = d < 110 * detail ? 1 : d < 380 * detail ? 2 : d < 1000 * detail ? 4 : 8;
      if (want === u.lod) continue;
      if (!u.g[want]) { if (budget-- <= 0) continue; u.g[want] = this.geo(u.i, u.j, want); }
      m.geometry = u.g[want]; u.lod = want;
    }
  }
  // Near ground is drawn first, so what lies behind it is skipped by the depth test instead of being shaded for nothing
  order(x, z) { for (const m of this.chunks) m.renderOrder = 20 + Math.min(20, Math.hypot(x - m.userData.x, z - m.userData.z) / 100); }
  road(scene, T) {
    const mat = patch(new THREE.MeshStandardMaterial({ map: T.road.map, normalMap: T.road.normalMap, roughnessMap: T.road.orm, aoMap: T.road.orm, roughness: 1, normalScale: new THREE.Vector2(0.22, 0.22) }), road(T), 'road');
    this.roadMat = mat;
    const lat = [-8.6, -7, 0, 7, 8.6];
    this.w.roads.forEach((r, id) => {
      const total = r.closed ? r.n : r.n - 1;
      for (let s = 0; s < total; s += 60) {
        const e = Math.min(total, s + 60), P = [], UV = [], I = [];
        for (let k = s; k <= e; k++) {
          const at = (q) => (r.closed ? (q + r.n) % r.n : clamp(q, 0, r.n - 1)), a = at(k), p = at(k - 1), q = at(k + 1);
          let dx = r.a[q * 2] - r.a[p * 2], dz = r.a[q * 2 + 1] - r.a[p * 2 + 1]; const l = Math.hypot(dx, dz); dx /= l; dz /= l;
          lat.forEach((o, j) => { P.push(r.a[a * 2] + dz * o, r.h[a] - (j === 0 || j === 4 ? 0.5 : 0) - id * 0.012, r.a[a * 2 + 1] - dx * o); UV.push(o / 16 + 0.5, k * 4 / 32); });
          if (k < e) for (let j = 0; j < 4; j++) { const o = (k - s) * 5 + j; I.push(o, o + 5, o + 1, o + 1, o + 5, o + 6); }
        }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); g.setIndex(I); g.computeVertexNormals();
        if (g.attributes.normal.getY(7) < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; } g.setIndex(I); g.computeVertexNormals(); }
        const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; m.renderOrder = 19; scene.add(m);
      }
    });
  }
}

export class Lakes {
  constructor(renderer, scene, world, T, U) {
    this.r = renderer; this.scene = scene; this.U = U; this.cam = new THREE.PerspectiveCamera(); this.on = true; this.frame = 0;
    const mat = patch(new THREE.MeshStandardMaterial({ color: 0xffffff }), (s) => {
      s.uniforms.tIce = { value: T.ice.pack }; s.uniforms.tSnow = { value: T.snow.pack };
      s.vertexShader = 'uniform mat4 uReflM; varying vec4 vR; varying vec3 vW;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vec4 wp0 = modelMatrix * vec4( position, 1. ); vW = wp0.xyz; vR = uReflM * wp0;');
      s.fragmentShader = `uniform sampler2D tIce, tSnow, tRefl; uniform float uRefl; varying vec4 vR; varying vec3 vW; float gRough, gSnow, gAO; vec3 gN;\n${rippleGLSL}\n${poolGLSL}\n` + s.fragmentShader
        .replace('#include <map_fragment>', `
          vec3 V = normalize( cameraPosition - vW ); float dist = length( cameraPosition - vW );
          vec2 p = vW.xz * .034, off = V.xz / max( V.y, .16 );
          vec4 a = texture2D( tIce, p ), b = texture2D( tIce, p * 1.7 - off * .012 + .3 ), c = texture2D( tIce, p * .6 - off * .03 + .7 );
          vec4 s1 = texture2D( tSnow, vW.xz * .012 ), s2 = texture2D( tSnow, vW.zx * .0031 ), s3 = texture2D( tSnow, vW.xz * .12 );
          vec2 wd = vec2( dot( vW.xz, vec2( .8, .6 ) ), dot( vW.xz, vec2( -.6, .8 ) ) ); vec4 s4 = texture2D( tSnow, wd * vec2( .0045, .021 ) ); // powder blown into streaks along the wind
          float drift = ( s1.x - .5 ) * .9 + ( s2.x - .5 ) * 1.5 + ( s2.y - .5 ) * 1.2 + ( s4.x - .5 ) * 1.5 + ( s4.y - .5 ) * .8 + ( s3.x - .5 ) * .5 + ( s3.w - .8 ) * .5 - .36;
          vec4 s5 = texture2D( tSnow, vW.xz * .47 ); gSnow = smoothstep( .04, .3, drift + ( ( s5.w - .8 ) * .55 + ( s5.x - .5 ) * .3 ) * smoothstep( 120., 20., dist ) ); gSnow *= mix( .8, 1., gSnow );
          float crack = smoothstep( .3, .75, a.z ), deep = smoothstep( .3, .8, b.z ) * .5 + smoothstep( .3, .8, c.z ) * .35;
          vec4 a2 = texture2D( tIce, p * 5.3 + .11 ); float hair = smoothstep( .35, .8, a2.z ) * smoothstep( 90., 15., dist ); vec4 a3 = texture2D( tIce, p * .23 + vec2( s1.x, s1.y ) * .02 + .57 ); float big = smoothstep( .38, .7, a3.z ), veil = smoothstep( .12, .6, texture2D( tIce, p * .23 + vec2( s1.x, s1.y ) * .02 + .57 - off * .004 ).z );
          vec3 ice = mix( vec3( .008, .036, .062 ), vec3( .028, .105, .16 ), smoothstep( .3, .7, s2.x ) ) + vec3( .05, .12, .16 ) * ( deep + veil * .55 ) + vec3( .5, .58, .63 ) * crack * .6 + vec3( .16, .22, .25 ) * hair * .5 + vec3( .62, .7, .75 ) * big * ( .55 + .6 * s3.w );
          diffuseColor.rgb = mix( ice, vec3( .84, .89, .95 ), gSnow );
          gRough = mix( max( a.z * .75, big * .6 ), .8, gSnow ); gAO = mix( 1., s3.w, gSnow );
          vec2 nn = mix( ( a.xy - .5 ) * .5 + ( s3.xy - .5 ) * .08, ( s3.xy - .5 ) * 1.2, gSnow ) * smoothstep( 260., 15., dist );
          gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
          float pd = poolD( vW.xz ), wat = smoothstep( 0., .35, pd ), slush = smoothstep( -2.6, -.2, pd + ( s3.x - .5 ) * 2. ) * ( 1. - wat );
          if( pd > -4. ){ vec2 rg = ripple( vW.xz, dist );
            diffuseColor.rgb = mix( mix( diffuseColor.rgb, vec3( .66, .78, .84 ), slush ), mix( vec3( .02, .1, .12 ), vec3( .003, .022, .032 ), smoothstep( 0., 6., pd ) ) + vec3( .5 ) * smoothstep( .35, 1.1, length( rg ) ), wat );
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = max( gRough, .08 );')
        .replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );')
        .replace('#include <lights_fragment_begin>', sssGLSL('.5, .82, 1.', 0.3, 0.5))
        .replace('#include <aomap_fragment>', `
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb; rc = mix( vec3( dot( rc, vec3( .3, .59, .11 ) ) ), rc, .72 );
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .07, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`);
    }, 'ice');
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE).rotateX(-Math.PI / 2), mat);
    this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.mesh.renderOrder = 45; scene.add(this.mesh);
    // The graphics card reports whether any ice was really seen in the main view. If hills or houses hide all of it, the mirror picture is not drawn.
    const gl = renderer.getContext(); this.seen = true; let q = null, open = false;
    this.mesh.onBeforeRender = () => { if (!this.watch) return; if (q && gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) { const s = !!gl.getQueryParameter(q, gl.QUERY_RESULT); if (s && !this.seen) this.dirty = true; this.seen = s; gl.deleteQuery(q); q = null; } if (!q) { q = gl.createQuery(); gl.beginQuery(gl.ANY_SAMPLES_PASSED, q); open = true; } };
    this.mesh.onAfterRender = () => { if (open) { gl.endQuery(gl.ANY_SAMPLES_PASSED); open = false; } };
    this.pts = []; // sample points used to skip the mirror pass when no ice is in view
    for (let j = 0; j < GN; j += 16) for (let i = 0; i < GN; i += 16) if (world.H[j * GN + i] < 0) this.pts.push(new THREE.Vector3(i * CELL - HALF, 0, j * CELL - HALF));
    this.sph = new THREE.Sphere(new THREE.Vector3(), 50); this.fr = new THREE.Frustum(); this.m4 = new THREE.Matrix4();
  }
  resize(w, h) {
    if (this.rt) this.rt.dispose();
    this.rt = new THREE.WebGLRenderTarget(Math.max(64, w | 0), Math.max(64, h | 0), { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.U.tRefl.value = this.rt.texture; this.dirty = true;
  }
  visible(cam) {
    this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); let best = 1e9;
    for (const p of this.pts) { const d = p.distanceToSquared(cam.position); if (d < best && d < 1.2e6) { this.sph.center.copy(p); if (this.fr.intersectsSphere(this.sph)) best = d; } }
    return Math.sqrt(best);
  }
  // Mirror the camera in the ice plane (y = 0) and render the world from below
  render(cam, hide) {
    const mesh = this.arena || this.mesh; this.mesh.visible = !this.arena;
    if (this.was && this.was.distanceToSquared(cam.position) > 200) this.seen = this.dirty = true; (this.was || (this.was = new THREE.Vector3())).copy(cam.position); // after a jump the last answer is worthless
    if (!this.on || cam.position.y < 0.05) return false;
    const d = this.arena ? 1 : this.visible(cam); this.near = d;
    if (d > 1050 || (!this.arena && !this.seen)) return false;
    if (d > (this.half || 260) && !this.dirty && this.frame++ % 2) return false;
    this.dirty = false;
    const v = this.cam; v.projectionMatrix.copy(cam.projectionMatrix);
    const e = cam.matrixWorld.elements, pos = new THREE.Vector3(e[12], -e[13], e[14]), look = new THREE.Vector3(e[12] - e[8], -(e[13] - e[9]), e[14] - e[10]);
    v.position.copy(pos); v.up.set(e[4], -e[5], e[6]); v.lookAt(look);
    v.updateMatrixWorld(); v.matrixWorldInverse.copy(v.matrixWorld).invert();
    // a proper camera cannot be left-handed, so x comes out flipped; the lookup matrix accounts for that
    this.U.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    // oblique near plane: clip everything under the ice
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.02).applyMatrix4(v.matrixWorldInverse), c = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), pm = v.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(c.x) + pm[8]) / pm[0], (Math.sign(c.y) + pm[9]) / pm[5], -1, (1 + pm[10]) / pm[14]);
    c.multiplyScalar(2 / c.dot(q)); pm[2] = c.x; pm[6] = c.y; pm[10] = c.z + 1; pm[14] = c.w;
    v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    mesh.visible = false; hide.forEach((o) => { o.userData.v = o.visible; o.visible = false; });
    this.r.setRenderTarget(this.rt); this.r.clear(); this.r.render(this.scene, v);
    mesh.visible = true; hide.forEach((o) => { o.visible = o.userData.v; });
    return true;
  }
}
