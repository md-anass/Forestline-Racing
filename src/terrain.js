// Chunked terrain with level of detail, the road surface, and the frozen lakes with planar reflections.
import * as THREE from 'three';
import { SIZE, CELL, GN, HALF } from './world.js';
import { patch, sssGLSL, rippleGLSL } from './shared.js';
import { poolGLSL } from './water.js';
import { clamp } from './noise.js';
const CH = 64, CN = SIZE / (CH * CELL);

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
          vec3 snowC = mix( vec3( .74, .8, .9 ), vec3( .93, .95, .98 ), s1.w * s2.w );
          vec3 bump = vec3( dv.x, 0., dv.y );
          gRough = mix( .6, .85, s1.z ); gAO = s1.w * mix( .75, 1., s2.w );
          if( rk > .01 ){
            vec4 r1 = texture2D( tRock, vW.zy * .045 ) * bw.x + texture2D( tRock, vW.xy * .045 ) * bw.z + texture2D( tRock, vW.xz * .045 ) * bw.y;
            float cav = smoothstep( .55, 1., r1.w );
            rk = clamp( rk * 1.7 - smoothstep( .5, .85, r1.y ) * .5, 0., 1. );
            vec3 rc = ( texture2D( tRockC, vW.zy * .045 ).rgb * bw.x + texture2D( tRockC, vW.xy * .045 ).rgb * bw.z + texture2D( tRockC, vW.xz * .045 ).rgb * bw.y ) * ( .6 + .5 * s2.x ); rc = mix( vec3( dot( rc, vec3( .3, .6, .1 ) ) ), rc, .3 ) * vec3( .74, .79, .86 );
            snowC = mix( snowC, rc, rk ); gRough = mix( gRough, r1.z, rk ); gAO = mix( gAO, r1.w, rk );
            vec2 rb = ( r1.xy - .5 ) * 2.4; bump = mix( bump, vec3( rb.x * ( bw.y + bw.z ), rb.y * ( bw.x + bw.z ), rb.x * bw.x + rb.y * bw.y ), rk );
          }
          float shore = smoothstep( .9, .0, vW.y ); snowC = mix( snowC, vec3( .5, .62, .7 ), shore * .55 ); gRough = mix( gRough, .35, shore * .6 );
          gAO *= 1. - .5 * vD; snowC *= 1. - .18 * vD;
          diffuseColor.rgb = snowC;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
        .replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( normalize( wn + bump * uNrm ), 0. ) ).xyz );')
        .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse *= gAO; reflectedLight.indirectSpecular *= gAO * gAO;
          { vec3 cell = floor( vW * 34. ); vec3 rn = fract( sin( vec3( dot( cell, vec3( 12.9, 78.2, 37.7 ) ), dot( cell, vec3( 39.3, 11.1, 83.1 ) ), dot( cell, vec3( 73.1, 52.2, 9.1 ) ) ) ) * 43758.5 ) * 2. - 1.;
            float gl = pow( saturate( dot( normalize( rn ), normalize( geometryViewDir + directLight.direction ) ) ), 90. );
            reflectedLight.directSpecular += directLight.color * gl * .55 * smoothstep( 34., 4., dist ) * ( 1. - rk ); }`)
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
    for (const m of this.chunks) {
      const u = m.userData, half = CH * CELL / 2, d = Math.hypot(Math.max(0, Math.abs(x - u.x) - half), Math.max(0, Math.abs(z - u.z) - half));
      const want = d < 110 * detail ? 1 : d < 380 * detail ? 2 : d < 1000 * detail ? 4 : 8;
      if (want === u.lod) continue;
      if (!u.g[want]) { if (budget-- <= 0) continue; u.g[want] = this.geo(u.i, u.j, want); }
      m.geometry = u.g[want]; u.lod = want;
    }
  }
  road(scene, T) {
    const mat = patch(new THREE.MeshStandardMaterial({ map: T.road.map, normalMap: T.road.normalMap, roughnessMap: T.road.orm, aoMap: T.road.orm, roughness: 1, normalScale: new THREE.Vector2(0.9, 0.9) }), null, 'std');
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
        const m = new THREE.Mesh(g, mat); m.receiveShadow = true; m.matrixAutoUpdate = false; scene.add(m);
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
          float drift = ( s1.x - .5 ) * 1.6 + ( s1.y - .5 ) * 1.2 + ( s2.x - .5 ) * 1.8 + ( s2.y - .5 ) * 1.4 + ( s3.x - .5 ) * .35 - .04;
          gSnow = smoothstep( .05, .3, drift );
          float crack = smoothstep( .3, .75, a.z ), deep = smoothstep( .3, .8, b.z ) * .5 + smoothstep( .3, .8, c.z ) * .35;
          vec3 ice = mix( vec3( .012, .06, .085 ), vec3( .05, .2, .26 ), s2.x ) + vec3( .1, .27, .33 ) * deep + vec3( .5, .62, .68 ) * crack * .55;
          diffuseColor.rgb = mix( ice, vec3( .84, .89, .95 ), gSnow );
          gRough = mix( a.z * .75, .8, gSnow ); gAO = mix( 1., s3.w, gSnow );
          vec2 nn = mix( ( a.xy - .5 ) * .5 + ( s3.xy - .5 ) * .08, ( s3.xy - .5 ) * 1.2, gSnow ) * smoothstep( 260., 15., dist );
          gN = normalize( vec3( nn.x * uNrm, 1., nn.y * uNrm ) );
          float pd = poolD( vW.xz ), wat = smoothstep( 0., .35, pd ), slush = smoothstep( -2.6, -.2, pd + ( s3.x - .5 ) * 2. ) * ( 1. - wat );
          if( pd > -4. ){ vec2 rg = ripple( vW.xz, dist );
            diffuseColor.rgb = mix( mix( diffuseColor.rgb, vec3( .66, .78, .84 ), slush ), mix( vec3( .02, .1, .12 ), vec3( .003, .022, .032 ), smoothstep( 0., 6., pd ) ) + vec3( .5 ) * smoothstep( .35, 1.1, length( rg ) ), wat );
            gRough = mix( mix( gRough, .5, slush ), .03, wat ); gSnow = mix( max( gSnow, slush * .7 ), 0., wat ); gAO = mix( gAO, 1., wat ); a.z *= 1. - wat; gN = normalize( mix( gN, vec3( - rg.x, 1., - rg.y ), wat ) ); }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = max( gRough, .08 );')
        .replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );')
        .replace('#include <lights_fragment_begin>', sssGLSL('.25, .8, 1.', 0.5, 1.6))
        .replace('#include <aomap_fragment>', `
          reflectedLight.indirectDiffuse *= gAO;
          float fr = .035 + .965 * pow( 1. - saturate( dot( V, gN ) ), 5. );
          if( uRefl > .5 ){ vec2 ru = vR.xy / vR.w + gN.xz * mix( .07, .13, wat );
            vec3 rc = textureLod( tRefl, ru, gRough * 5. ).rgb;
            reflectedLight.indirectSpecular = rc * min( fr * 1.25 + .05, 1. ) * ( 1. - gSnow * .93 ) * ( 1. - a.z * .45 ); }`);
    }, 'ice');
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(SIZE, SIZE).rotateX(-Math.PI / 2), mat);
    this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; scene.add(this.mesh);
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
    if (!this.on || cam.position.y < 0.05) return false;
    const d = this.arena ? 1 : this.visible(cam); this.near = d;
    if (d > 1050) return false;
    if (d > 260 && !this.dirty && this.frame++ % 2) return false;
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
