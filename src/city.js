// Frosthaven: an instanced city with lit facades, street lights and a ferris wheel, plus the ramps and tunnel.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { CITY } from './world.js';
import { patch } from './shared.js';
import { grain } from './terrain.js';
import { rng } from './noise.js';
const tint = (g, c) => { g = g.index ? g.toNonIndexed() : g; const n = g.attributes.position.count, a = new Float32Array(n * 3), k = new THREE.Color(c); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };

// The house fronts. `dry`: a place without snow
export const facade = (night, dry) => patch(new THREE.MeshStandardMaterial({ color: 0xffffff }), (s) => {
      s.uniforms.uNight = night;
      s.vertexShader = 'attribute vec3 iS; attribute float iK; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vL = position * iS; vNl = normal; vK = iK; vSz = iS; vWp = ( modelMatrix * instanceMatrix * vec4( position, 1. ) ).xyz;');
      s.fragmentShader = `uniform float uNight; varying vec3 vL, vNl, vWp; flat varying float vK; flat varying vec3 vSz; float gR, gM; vec3 gE, gN;
        float hh( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
        float vn( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3. - 2. * f ); return mix( mix( hh( i ), hh( i + vec2( 1., 0. ) ), f.x ), mix( hh( i + vec2( 0., 1. ) ), hh( i + 1. ), f.x ), f.y ); }
        vec3 pal( float h ){ return h < .17 ? vec3( .17, .05, .045 ) : h < .34 ? vec3( .04, .075, .11 ) : h < .5 ? vec3( .06, .08, .065 ) : h < .67 ? vec3( .27, .21, .13 ) : h < .84 ? vec3( .05, .05, .055 ) : vec3( .42, .4, .36 ); } // painted wood and metal, not poster colours
        // Interior mapping: follow the view ray into a box-shaped room behind the glass. p: point on the glass in metres, sl: ray slope, R: room size
        vec3 room( vec2 p, vec2 sl, vec3 R, vec2 id, float on, vec3 warm, float shop ){
          vec2 t2 = vec2( sl.x > 0. ? R.x - p.x : p.x, sl.y > 0. ? R.y - p.y : p.y ) / max( abs( sl ), vec2( 1e-3 ) ); float t = min( min( t2.x, t2.y ), R.z ); vec3 h = vec3( p + sl * t, t ); float r1 = hh( id + 3.1 ), r2 = hh( id + 8.6 ); vec3 c, tone = mix( vec3( .62, .56, .48 ), pal( r1 ) + .22, r2 * .6 );
          if( t >= R.z ){ c = tone; vec2 q = h.xy / R.xy; c = mix( c, vec3( .16, .11, .07 ), step( abs( q.x - r1 ), .13 ) * step( q.y, .66 ) ); c = mix( c, pal( r2 ) + .1, step( abs( q.x - fract( r1 + .45 ) ), .12 ) * step( abs( q.y - .6 ), .12 ) ); }
          else if( t2.y <= t2.x ){ if( sl.y > 0. ){ c = vec3( .7 ); vec2 q = abs( h.xz / R.xz - .5 ); c += on * 5. * step( q.x, .22 ) * step( abs( fract( h.z / 1.6 ) - .5 ), .1 ); } else c = mix( vec3( .2, .13, .08 ), vec3( .2 ), r2 ); } else c = tone * .8;
          if( shop > .5 ){ if( t > 1.3 ){ vec2 q = p + sl * 1.3; float lv = q.y / .42, li = floor( lv ), lf = fract( lv ), ps = q.x / .3 + li * .37, pi = floor( ps ), rs = hh( vec2( pi, li ) + id * 7. ), ex = abs( fract( ps ) - .5 ), tall = .35 + .45 * rs; if( q.y < 1.75 && abs( q.x - 3. ) > .95 ){ c *= .55; if( lf < .07 ){ c = vec3( .16, .125, .09 ); h.z = 1.3; } else if( lf < .07 + tall && ex < .2 + .2 * hh( vec2( li, pi ) + id ) ){ c = mix( vec3( .3, .27, .23 ), pal( rs ) * 1.4, .55 ) * ( .75 + .5 * ( 1. - ex * 2. ) ); h.z = 1.3; } } } } // shelves with goods, clear of the door
          float dz = shop > .5 ? 99. : 2.2; if( t > dz ){ vec2 q = p + sl * dz; vec2 g = floor( q / vec2( .42, .5 ) ); if( q.y < ( shop > .5 ? 1.9 : 1.2 ) && hh( g + id * 7. ) > ( shop > .5 ? .35 : .62 ) ){ vec2 e = abs( fract( q / vec2( .42, .5 ) ) - .5 ); if( max( e.x, e.y ) < .42 ){ c = mix( vec3( .2, .17, .14 ), pal( hh( g + id ) ), .55 ) * 1.2 + .05; h.z = dz; } } }
          float day = ( 1. - uNight ) * .3 * exp( -h.z * .42 ); return c * ( day + on * warm * mix( .2, shop > .5 ? .62 : .85, uNight ) * mix( 1., .5, h.z / R.z ) + .006 ); }\n` + s.fragmentShader
        .replace('#include <map_fragment>', `
          gE = vec3( 0. ); gR = .88; gM = 0.; gN = vNl; float k1 = fract( vK * 7.13 ), k2 = fract( vK * 3.77 ), k3 = fract( vK * 17.31 ); bool brick = k1 < .25 || ( k1 > .72 && k1 < .88 ), tower = k1 > .5 && k1 < .72;
          vec3 wall = k1 < .25 ? mix( vec3( .235, .115, .085 ), vec3( .3, .185, .14 ), k3 ) : k1 < .5 ? vec3( .4, .385, .36 ) : k1 < .72 ? vec3( .17, .185, .2 ) : k1 < .88 ? vec3( .4, .345, .27 ) : vec3( .33, .355, .35 );
          if( vNl.y > .5 ){ diffuseColor.rgb = vec3( .82, .86, .92 ) * ( .92 + .1 * vn( vWp.xz * .7 ) ); }
          else {
            float side = abs( vNl.x ) > .5 ? 1. : 0., u = side > .5 ? vL.z : vL.x, W = side > .5 ? vSz.z : vSz.x, y = vL.y; vec3 D = vWp - cameraPosition, Tu = side > .5 ? vec3( 0., 0., 1. ) : vec3( 1., 0., 0. ); float dn = max( -dot( D, vNl ), length( D ) * .06 ); vec2 sl = vec2( dot( D, Tu ), D.y ) / dn;
            float nx = max( 1., floor( W / ( 2.4 + k2 * 1.8 ) ) ), cw = W / nx, px = length( fwidth( vec2( u, y ) ) ), fine = smoothstep( .12, .02, px ); bool shop = y < 4.2 && vSz.y > 7.; float fid = side * 37. + vNl.x * 11. + vNl.z * 5.;
            // ---- wall: brick courses or cast panels, weathering, soot at the foot, streaks under the sills
            vec2 w2 = vec2( u + side * 3.3, y ); float grime = vn( vec2( u * 1.7 + fid, y * .16 + vK * 9. ) ) * .6 + vn( w2 * .55 + vK * 31. ) * .4; vec3 wc = wall;
            if( brick ){ vec2 b = w2 / vec2( .46, .16 ); b.x += .5 * mod( floor( b.y ), 2. ); vec2 bi = floor( b ), bf = fract( b ); float m = smoothstep( .0, .05, bf.x ) * smoothstep( 1., .95, bf.x ) * smoothstep( .0, .13, bf.y ) * smoothstep( 1., .87, bf.y ); wc = mix( wall, mix( wall * 1.5 + .06, wall * ( .62 + .75 * hh( bi ) ), m ), fine ); gN = normalize( vNl + fine * .5 * ( ( 1. - m ) * ( Tu * ( bf.x < .5 ? -1. : 1. ) * step( min( bf.x, 1. - bf.x ), .05 ) + vec3( 0., bf.y < .5 ? -1. : 1., 0. ) * step( min( bf.y, 1. - bf.y ), .13 ) ) ) ); }
            else { vec2 g = vec2( ( u + W * .5 ) / cw, ( y - 4.2 ) / 1.65 ), e = abs( fract( g + .5 ) - .5 ) * vec2( cw, 1.65 ); wc = wall * ( .9 + .16 * vn( w2 * 5. ) ) * ( 1. - .5 * fine * smoothstep( .022, .008, min( e.x, e.y ) ) ) * ( .93 + .14 * hh( floor( g + .5 ) + fid ) ); }
            wc *= mix( vec3( 1. ), vec3( .8 + .4 * fract( vK * 5.3 ), .86 + .22 * fract( vK * 11.9 ), .8 + .38 * fract( vK * 23.7 ) ), .6 ); // no two blocks quite the same colour
            wc *= .72 + .5 * grime; wc *= mix( .6, 1., smoothstep( 0., 1.6, y + grime ) );
            vec2 c, id, p, lo, hi, cell; float dep, rz; vec3 warm;
            bool door = false; if( shop ){ cell = vec2( 6., 4.2 ); c = vec2( u / 6., y / 4.2 ); lo = vec2( .4, .55 ); hi = vec2( 5.6, 3.05 ); dep = .3; rz = 5.5; float dx = fract( c.x ) * 6.; door = abs( dx - 3. ) < .92; if( door ){ lo = vec2( 2.08, .06 ); hi.x = 3.92; dep = .42; } else if( dx < 3. ) hi.x = 2.02; else lo.x = 3.98; }
            else { cell = vec2( cw, 3.3 ); c = vec2( ( u + W * .5 ) / cw, ( y - 4.2 ) / 3.3 ); float gl = ( tower ? .035 : k2 > .7 ? .1 : .2 ) * cw; lo = vec2( gl, tower ? .5 : .75 ); hi = vec2( cw - gl, tower ? 3.12 : 2.8 ); dep = tower ? .08 : .24; rz = 4.6; }
            id = floor( c ) + vec2( fid, shop ? 77. : 0. ); p = fract( c ) * cell; vec2 aa = vec2( max( px, .004 ) ); vec2 in2 = smoothstep( lo - aa, lo + aa, p ) * smoothstep( hi + aa, hi - aa, p ); float win = in2.x * in2.y; if( !shop && ( y > vSz.y - 1.3 || y < 4.2 ) ) win = 0.;
            float rn = hh( id + vK * 91. ), on = shop ? step( .12, rn ) : step( rn, mix( .1, .34, uNight ) ); warm = shop ? vec3( 1., .82, .6 ) : mix( vec3( 1., .64, .32 ), vec3( .78, .88, 1. ), step( .74, hh( id + 4.7 ) ) );
            float far = smoothstep( .25, .8, px ); vec3 col = wc;
            // ---- trim round the openings: lintel, sill with snow, a string course on every floor
            if( !shop && !tower && y > 4.2 && y < vSz.y - 1.3 ){ float ix = step( lo.x - .1, p.x ) * step( p.x, hi.x + .1 ); float lin = ix * smoothstep( .012, 0., abs( p.y - hi.y - .11 ) - .1 ), sil = ix * smoothstep( .012, 0., abs( p.y - lo.y + .07 ) - .06 ); col = mix( col, brick ? vec3( .5, .47, .42 ) * ( .8 + .3 * grime ) : wall * 1.2, max( lin, sil ) * ( 1. - far ) ); col = mix( col, vec3( .86, .9, .95 ), ix * smoothstep( .012, 0., abs( p.y - lo.y - .012 ) - .028 ) * ( 1. - far ) ); col *= 1. - .35 * fine * ix * smoothstep( .75, 0., lo.y - p.y ) * step( p.y, lo.y - .13 ) * vn( vec2( u * 9., 1. ) ); }
            if( win > .01 && far < .99 ){
              vec2 q = p + sl * dep; vec3 g = vec3( 0. ), gem = vec3( 0. ), gn = vNl; float gm = 0., gr = .8;
              if( q.x < lo.x || q.x > hi.x || q.y < lo.y || q.y > hi.y ){ bool vert = q.y < lo.y || q.y > hi.y; gn = vert ? vec3( 0., q.y < lo.y ? 1. : -1., 0. ) : Tu * ( q.x < lo.x ? 1. : -1. ); g = vert && q.y < lo.y ? vec3( .8, .84, .9 ) : wall * .75; }
              else {
                vec2 e = min( q - lo, hi - q ); float mx = door ? min( abs( q.x - 3. ), min( abs( q.x - 2.2 ), abs( q.x - 3.8 ) ) ) - .035 : shop ? 1. : tower ? 1. : abs( q.x - .5 * ( lo.x + hi.x ) ), my = door ? min( abs( q.y - 2.35 ), max( q.y - .34, 0. ) ) - .03 : shop ? abs( q.y - 2.55 ) : tower ? abs( q.y - .95 ) : abs( q.y - mix( lo.y, hi.y, .7 ) ), fr = smoothstep( .05 + px, .05 - px, min( min( e.x, e.y ), min( mx, my ) + .022 ) );
                float bl = shop ? 0. : hh( id + 21. ); bl = bl > .45 ? ( bl - .45 ) * 1.5 : 0.; bool drawn = q.y > hi.y - bl * ( hi.y - lo.y ); vec3 inn = room( q, sl, vec3( cell.x, shop ? 3.4 : 3.15, rz ), id, on, warm, shop ? 1. : 0. ); if( drawn ){ float sp = .82 + .18 * smoothstep( .2, .5, abs( fract( q.y * 14. ) - .5 ) ) * fine; inn = vec3( .72, .69, .62 ) * sp * ( ( 1. - uNight ) * .22 + on * warm * uNight * .42 + .008 ); }
                g = mix( vec3( .1, .125, .14 ) * ( tower ? 1.7 : 1. ), k2 > .5 ? vec3( .05 ) : vec3( .6, .59, .56 ), fr ); if( door && abs( abs( q.x - 3. ) - .14 ) < .018 && abs( q.y - 1.12 ) < .26 ){ g = vec3( .5 ); fr = 1.; } gm = .92 * ( 1. - fr ); gr = mix( .045, .5, fr ); gem = inn * ( 1. - fr ) * ( tower ? .6 : .82 ); gn = normalize( vNl + ( 1. - fr ) * .012 * vec3( hh( id ) - .5, hh( id + 1. ) - .5, hh( id + 2. ) - .5 ) );
              }
              float k = win * ( 1. - far ); col = mix( col, g, k ); gE = gem * k; gM = gm * k; gR = mix( gR, gr, k ); if( k > .5 ) gN = gn;
            }
            if( far > 0. && ( shop || y < vSz.y - 1.3 ) ){ float fq = smoothstep( .7, 2.2, px ), o = mix( win * .92, tower ? .72 : .36, fq ); on = mix( on, mix( .1, .34, uNight ), shop ? 0. : fq * .85 ); col = mix( col, mix( wc, vec3( .09, .11, .13 ), o ), far ); gM = mix( gM, o * .8, far ); gR = mix( gR, .35, far ); gE = mix( gE, on * warm * o * mix( .02, .3, uNight ), far ); }
            // ---- shop signs: painted fascia with lettering
            if( shop && y > 3.2 && y < 4.0 ){ float sid = floor( u / 6. ) + vK * 50. + fid, h1 = hh( vec2( sid, 2. ) ), lx = mod( u, 6. ); if( vNl.x > .5 || vNl.z < -.5 ) lx = 6. - lx; vec3 bg = pal( h1 ), ink = h1 > .5 && h1 < .67 || h1 > .84 ? vec3( .05 ) : vec3( .85, .8, .68 ); float n = 5. + floor( hh( vec2( sid, 5. ) ) * 6. ), x0 = 3. - n * .19, gx = ( lx - x0 ) / .38, gy = ( y - 3.4 ) / .4; float ed1 = step( .12, lx ) * step( lx, 5.88 ), fy = abs( y - 3.6 ); bg *= .82 + .25 * vn( vec2( u * 1.3, y * 9. ) ); bg = mix( bg, bg * .45, smoothstep( .3, .325, fy ) * fine ); bg = mix( bg, ink * .5, smoothstep( .012, .004, abs( fy - .27 ) ) * fine ); col = mix( wc, bg, ed1 * step( fy, .37 ) ); gR = .55;
              if( gx > 0. && gx < n && gy > 0. && gy < 1. && fine > .01 ){ vec2 q = vec2( fract( gx ) * 4.2, gy * 5. ); vec2 qi = floor( q ); float L = floor( gx ) + sid * 13.; float bit = qi.x > 2. ? 0. : qi.x < 1. ? step( .12, hh( vec2( L, 1. ) ) ) : mod( qi.y, 2. ) < .5 ? step( hh( vec2( L, qi.y + 2. ) ), .72 ) : qi.x > 1. ? step( hh( vec2( L, qi.y + 7. ) ), .62 ) : 0.; col = mix( col, ink, bit * fine * ed1 ); gE += ink * bit * fine * ed1 * uNight * 1.3; } gE += bg * ed1 * uNight * .22; }
            diffuseColor.rgb = col;
          }`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gM;').replace('#include <normal_fragment_maps>', 'normal = normalize( ( viewMatrix * vec4( gN, 0. ) ).xyz );').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += gE;'); if (dry) s.fragmentShader = s.fragmentShader.replace('vec3( .82, .86, .92 ) * ( .92 + .1 * vn( vWp.xz * .7 ) )', 'vec3( .1, .1, .105 ) * ( .7 + .5 * vn( vWp.xz * .7 ) )').replace('vec3( .86, .9, .95 ), ix', 'wall * 1.1, ix').replace('vec3( .8, .84, .9 ) : wall * .75', 'wall * .9 : wall * .75');
    }, dry ? 'facadeDry' : 'facade');

export class City {
  constructor(scene, world, T, photo) {
    this.night = { value: 0 }; this.tick = 0; this.lit = []; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), S = new THREE.Vector3(), P = new THREE.Vector3();
    // ---- buildings: every one is an instance of the same box; windows are computed in the shader
    const B = world.boxes, geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), size = new Float32Array(B.length * 3), seed = new Float32Array(B.length);
    const night = this.night, mat = facade(night);
    const im = (this.buildings = new THREE.InstancedMesh(geo, mat, B.length));
    B.forEach((b, i) => { S.set(b.x1 - b.x0, b.h, b.z1 - b.z0); P.set((b.x0 + b.x1) / 2, b.y, (b.z0 + b.z1) / 2); im.setMatrixAt(i, m4.compose(P, q, S)); S.toArray(size, i * 3); seed[i] = b.seed; });
    geo.setAttribute('iS', new THREE.InstancedBufferAttribute(size, 3)); geo.setAttribute('iK', new THREE.InstancedBufferAttribute(seed, 1)); im.castShadow = im.receiveShadow = true; im.renderOrder = 1; im.computeBoundingSphere(); scene.add(im);
    // near houses first: they hide most of the city behind them
    let sx = 1e9, sz = 0; this.sort = (x, z) => { if (Math.hypot(x - sx, z - sz) < 25) return; sx = x; sz = z; if (Math.hypot(Math.max(CITY.x0 - x, x - CITY.x1, 0), Math.max(CITY.z0 - z, z - CITY.z1, 0)) > 900) return;
      const D = B.map((b, i) => [Math.hypot(Math.max(b.x0 - x, x - b.x1, 0), Math.max(b.z0 - z, z - b.z1, 0)), i]).sort((a, b) => a[0] - b[0]), I = geo.attributes; D.forEach(([, i], o) => { const b = B[i]; S.set(b.x1 - b.x0, b.h, b.z1 - b.z0); P.set((b.x0 + b.x1) / 2, b.y, (b.z0 + b.z1) / 2); im.setMatrixAt(o, m4.compose(P, q, S)); I.iS.setXYZ(o, S.x, S.y, S.z); I.iK.setX(o, b.seed); }); im.instanceMatrix.needsUpdate = I.iS.needsUpdate = I.iK.needsUpdate = true; };
    // ---- built relief: cornice, parapet, string course above the shops, corner piers, roof stair
    const R = [], C2 = new THREE.Color(); for (const b of B) {
      if (!b.solid || b.h < 7) continue; const w = b.x1 - b.x0, d = b.z1 - b.z0, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, k1 = (b.seed * 7.13) % 1, brick = k1 < 0.25 || (k1 > 0.72 && k1 < 0.88), tower = k1 > 0.5 && k1 < 0.72, stone = brick ? 0x9b9284 : tower ? 0x2c3238 : 0xa19c94, top = b.y + b.h, out = tower ? 0.12 : 0.42;
      R.push([cx, b.y + 4.02, cz, w + 0.5, 0.26, d + 0.5, stone], [cx, top - 0.78, cz, w + out * 2, 0.5, d + out * 2, stone], [cx, top - 0.3, cz, w + out, 0.2, d + out, stone]); for (const s of [-1, 1]) R.push([cx, top, cz + s * (d / 2 - 0.12), w, 0.75, 0.24, stone], [cx + s * (w / 2 - 0.12), top, cz, 0.24, 0.75, d, stone], [cx, top + 0.75, cz + s * (d / 2 - 0.12), w + 0.1, 0.1, 0.36, 0xe6edf4], [cx + s * (w / 2 - 0.12), top + 0.75, cz, 0.36, 0.1, d + 0.1, 0xe6edf4]);
      if (brick) for (const s of [-1, 1]) for (const t of [-1, 1]) R.push([cx + s * (w / 2 - 0.2), b.y + 4.2, cz + t * (d / 2 - 0.2), 0.6, b.h - 5, 0.6, stone]); R.push([b.x0 + 3.4, top, b.z0 + 3, 2.6, 2.5, 3.2, stone], [b.x0 + 3.4, top + 2.5, b.z0 + 3, 2.9, 0.16, 3.5, 0xe6edf4]);
    }
    const rel = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 }), null, 'std'), R.length); R.forEach((e, i) => { rel.setMatrixAt(i, m4.compose(P.set(e[0], e[1], e[2]), q, S.set(e[3], e[4], e[5]))); rel.setColorAt(i, C2.set(e[6])); }); rel.castShadow = rel.receiveShadow = true; rel.computeBoundingSphere(); scene.add(rel);
    this.ground(scene, photo || T, T); this.lamps(scene, world, T); this.wheel(scene); this.ramps(scene, world); this.tunnel(scene, world);
  }
  ground(scene, T, all) {
    const C = CITY.pitch, src = T.asphalt || T.road, nm = src.normalMap.clone(); nm.wrapS = nm.wrapT = THREE.RepeatWrapping; nm.repeat.set(18, 18); nm.needsUpdate = true;
    const w = CITY.x1 - CITY.x0, d = CITY.z1 - CITY.z0, p = new THREE.PlaneGeometry(w, d, 12, 10).rotateX(-Math.PI / 2).translate((CITY.x0 + CITY.x1) / 2, CITY.h, (CITY.z0 + CITY.z1) / 2), uv = p.attributes.uv, ps = p.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, (ps.getX(i) - CITY.gx) / C, (ps.getZ(i) - CITY.gz) / C);
    const m = new THREE.Mesh(p, patch(new THREE.MeshStandardMaterial({ normalMap: nm, roughness: 0.72, normalScale: new THREE.Vector2(0.7, 0.7) }), (s) => {
      grain(all)(s); s.fragmentShader = 'uniform sampler2D tGr, tMa; varying vec3 vRW; float gWet; vec2 gFine;\n' + s.fragmentShader.replace('#include <map_fragment>', `
        // the whole block plan is worked out per pixel: asphalt, gutter, kerb, paving slabs, snowy yards, crossings and lines
        vec4 ma = texture2D( tMa, vRW.xz * .021 ), mb = texture2D( tMa, vRW.zx * .0061 ), mc = texture2D( tMa, vRW.xz * .19 ); float rd = length( vViewPosition ), ns = smoothstep( 60., 8., rd ); vec4 gr = ns > 0. ? texture2D( tGr, vRW.xz * .85 ) : vec4( .5, .5, .8, .8 );
        vec2 cp = mod( vRW.xz - vec2( ${CITY.gx.toFixed(1)}, ${CITY.gz.toFixed(1)} ), ${C.toFixed(1)} ), dc = min( cp, ${C.toFixed(1)} - cp ); float px = max( length( fwidth( vRW.xz ) ) * .7, .003 ), S = ${CITY.street.toFixed(1)}, ds = min( dc.x, dc.y ), al = max( dc.x, dc.y ), worn = mc.x * .6 + mc.w * .4 + ( gr.w - .75 ) * .5 * ns;
        #define BOX( d, w ) ( saturate( ( ( w ) - ( d ) ) / px + .5 ) * min( 1., 2. * ( w ) / px ) )
        float street = saturate( ( S - ds ) / px + .5 ), kerb = BOX( abs( ds - S - .16 ), .16 ), walk = saturate( ( S + 3. - ds ) / px + .5 ) * ( 1. - street ), snow = 0.;
        vec3 tar = vec3( .06, .062, .066 ) * ( .78 + .5 * mb.x ) * mix( 1., .5 + .68 * gr.w + ( gr.x - .5 ) * .45, ns ); tar *= 1. - .4 * smoothstep( .5, .0, S - ds ); // wet dirt in the gutter
        float mark = 0.; if( ds < S ){ float dash = ( 1.5 - abs( mod( al - S * 1.9, 6. ) - 1.5 ) ); mark = BOX( ds, .07 ) * saturate( dash / px + .5 ) * step( S * 1.9, al ); // centre line
          mark = max( mark, saturate( ( 1.3 - abs( al - S - 1.6 ) ) / px + .5 ) * saturate( ( .32 - abs( mod( ds, 1.3 ) - .65 ) ) / px + .5 ) * step( ds, S - .9 ) ); // zebra crossing
          mark = max( mark, BOX( abs( al - S - 3.7 ), .17 ) * step( .35, ds ) * step( ds, S - .5 ) ); // stop line
          mark *= step( S, al ) * smoothstep( .3, .5, worn + .1 ); }
        vec2 sl = abs( fract( vRW.xz / 1.5 ) - .5 ) * 1.5; float joint = smoothstep( .74 - px, .745, max( sl.x, sl.y ) ) * smoothstep( .5, .05, px ), slab = fract( sin( dot( floor( vRW.xz / 1.5 ), vec2( 12.9, 78.2 ) ) ) * 4375.5 );
        vec3 pave = vec3( .27, .275, .28 ) * ( .8 + .28 * slab ) * ( .72 + .45 * gr.w * mc.w ) * ( 1. - .55 * joint ); float drift = smoothstep( .42, .62, ma.x + ( mc.w - .8 ) * .9 + ( mb.y - .5 ) * .8 + .22 * smoothstep( S + 1.8, S + 3., ds ) );
        vec3 white = vec3( .8, .84, .9 ) * ( .84 + .2 * mc.w ) * ( .94 + .1 * ma.x ); pave = mix( pave, white, drift * .92 );
        diffuseColor.rgb = mix( mix( white, pave, walk ), tar, street ); snow = mix( mix( 1., drift, walk ), 0., street ); float slush = smoothstep( .75, .1, S - ds ) * smoothstep( .5, .7, ma.y + ( mc.w - .8 ) * 1.2 ) * street; diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .46, .48, .52 ), slush * .8 );
        diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .36, .365, .37 ) * ( .8 + .3 * gr.w ) * ( 1. - .5 * smoothstep( .49, .5, abs( fract( al / 1.2 ) - .5 ) ) * ns ), kerb ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .64, .63, .59 ) * ( .8 + .3 * mc.w ), mark * ( 1. - slush ) * .94 );
        gWet = street * smoothstep( .47, .66, mb.x + ( ma.x - .5 ) * .7 ) * ( 1. - .6 * mark ) * ( 1. - slush ); diffuseColor.rgb *= 1. - .32 * gWet; gFine = ( gr.xy - .5 ) * ns * ( 1. - .7 * snow );`)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n normal = normalize( normal + ( viewMatrix * vec4( gFine.x, 0., gFine.y, 0. ) ).xyz * .6 * uNrm * ( 1. - .7 * gWet ) );')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix( roughnessFactor, .2, gWet * .85 );'); }, 'street')); m.receiveShadow = true; scene.add(m);
  }
  lamps(scene, world, T) {
    const pole = mergeGeometries([new THREE.CylinderGeometry(0.07, 0.11, 7, 6).translate(0, 3.5, 0), new THREE.BoxGeometry(0.09, 0.09, 2.2).translate(0, 7, 1), new THREE.BoxGeometry(0.34, 0.1, 0.8).translate(0, 7, 2.1)].map((g) => g.toNonIndexed())), L = world.lamps, n = L.length, m = new THREE.Matrix4(), v = new THREE.Vector3();
    const a = new THREE.InstancedMesh(pole, patch(new THREE.MeshStandardMaterial({ color: 0x23272c, roughness: 0.5, metalness: 0.5 }), null, 'std'), n), hm = new THREE.MeshBasicMaterial({ color: 0xffffff }), b = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 0.05, 0.7).translate(0, 6.93, 2.1), hm, n);
    const pm = new THREE.MeshBasicMaterial({ map: T.puff, color: 0xffa24d, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), c = new THREE.InstancedMesh(new THREE.PlaneGeometry(17, 17).rotateX(-Math.PI / 2).translate(0, 0.05, 2.6), pm, n);
    L.forEach((l, i) => { m.makeRotationY(l.rot).setPosition(v.set(l.x, CITY.h, l.z)); a.setMatrixAt(i, m); b.setMatrixAt(i, m); c.setMatrixAt(i, m); }); a.castShadow = true; for (const o of [a, b, c]) { o.computeBoundingSphere(); scene.add(o); } this.pools = c; this.poles = a; this.heads = b; this.lit.push([hm, [7, 4, 1.7], [0.7, 0.7, 0.68]]); this.poolMat = pm; c.renderOrder = 53;
  }
  wheel(scene) { // the park's ferris wheel
    const R = 17, G = (this.fw = new THREE.Group()), steel = patch(new THREE.MeshStandardMaterial({ color: 0xe8ecef, roughness: 0.4, metalness: 0.3 }), null, 'std'), parts = [], y = R + 4;
    for (const z of [-1.3, 1.3]) { parts.push(new THREE.TorusGeometry(R, 0.16, 6, 56).translate(0, 0, z), new THREE.TorusGeometry(R * 0.62, 0.1, 5, 40).translate(0, 0, z)); for (let i = 0; i < 16; i++) parts.push(new THREE.BoxGeometry(0.1, R, 0.1).translate(0, R / 2, z).rotateZ((i / 16) * Math.PI * 2)); }
    const rim = new THREE.Mesh(mergeGeometries(parts.map((g) => g.toNonIndexed())), steel); rim.castShadow = true; G.add(rim);
    const lm = new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 6, 5), lm, 64), m = new THREE.Matrix4(), col = new THREE.Color(); for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2; bulbs.setMatrixAt(i, m.makeTranslation(Math.cos(a) * R, Math.sin(a) * R, i % 2 ? 1.5 : -1.5)); bulbs.setColorAt(i, col.setHSL((i % 8) / 8, 1, 0.5)); } G.add(bulbs); this.lit.push([lm, [6, 6, 6], [1, 1, 1]]);
    G.position.set(CITY.park.x, CITY.h + y, CITY.park.z); scene.add(G);
    this.cabins = new THREE.InstancedMesh(new THREE.CylinderGeometry(1.1, 0.9, 1.9, 8), patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }), null, 'std'), 16); for (let i = 0; i < 16; i++) this.cabins.setColorAt(i, col.setHex([0xd63a12, 0xe8b21a, 0x1c4fa8, 0x1f6b4a][i % 4])); this.cabins.castShadow = true; this.cabins.frustumCulled = false; scene.add(this.cabins); this.R = R;
    const legs = []; for (const z of [-2.2, 2.2]) for (const s of [-1, 1]) legs.push(new THREE.CylinderGeometry(0.28, 0.36, y * 1.07, 8).translate(0, -y * 0.535, 0).rotateZ(s * 0.36).translate(0, 0, z)); legs.push(new THREE.CylinderGeometry(0.6, 0.6, 5.4, 12).rotateX(Math.PI / 2)); const l = new THREE.Mesh(mergeGeometries(legs.map((g) => g.toNonIndexed())), steel); l.position.copy(G.position); l.castShadow = true; scene.add(l);
  }
  ramps(scene, world) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#eef2f6'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#ff5a1f'; for (let i = -1; i < 4; i++) { const y = i * 86; g.beginPath(); g.moveTo(0, y + 70); g.lineTo(128, y); g.lineTo(256, y + 70); g.lineTo(256, y + 110); g.lineTo(128, y + 40); g.lineTo(0, y + 110); g.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const mat = patch(new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, side: THREE.DoubleSide }), null, 'std');
    for (const r of world.ramps) { const w = r.w / 2, a = r.L / 2, h = r.h, P = [-w, 0, -a, w, 0, -a, -w, h, a, w, h, a, -w, -1, a, w, -1, a, -w, -1, -a, w, -1, -a], pos = [], uv = [], tri = (...i) => i.forEach(([k, u, v]) => { pos.push(P[k * 3], P[k * 3 + 1], P[k * 3 + 2]); uv.push(u, v); });
      tri([0, 0, 0], [2, 0, 1], [1, 1, 0], [1, 1, 0], [2, 0, 1], [3, 1, 1], [2, 0, 0.1], [4, 0, 0], [3, 1, 0.1], [3, 1, 0.1], [4, 0, 0], [5, 1, 0], [0, 0, 0], [6, 0, 0], [2, 0, 0.1], [2, 0, 0.1], [6, 0, 0], [4, 0, 0], [1, 0, 0], [3, 0, 0.1], [7, 0, 0], [7, 0, 0], [3, 0, 0.1], [5, 0, 0]);
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); G.computeVertexNormals(); const m = new THREE.Mesh(G, mat); m.position.set(r.x, r.y, r.z); m.rotation.y = r.yaw; m.castShadow = m.receiveShadow = true; scene.add(m); }
  }
  tunnel(scene, world) {
    const t = world.tunnel, r = world.roads[0], P = [], I = [], C = [], K = 14, ring = (R, k, inner) => { const a = Math.PI * (k / K); return [Math.cos(a) * R, Math.max(-0.6, Math.sin(a) * R * 0.86 - 0.3)]; };
    const n = t.b - t.a, layer = (R, inner) => { const base = P.length / 3; for (let i = 0; i <= n; i++) { const o = t.a + i, dx = r.a[(o + 1) * 2] - r.a[(o - 1) * 2], dz = r.a[(o + 1) * 2 + 1] - r.a[(o - 1) * 2 + 1], l = Math.hypot(dx, dz); for (let k = 0; k <= K; k++) { const [x, y] = ring(R, k); P.push(r.a[o * 2] + (dz / l) * x, r.h[o] + y, r.a[o * 2 + 1] - (dx / l) * x); const up = y / R; C.push(...(inner ? [0.1, 0.105, 0.11] : up > 0.38 ? [0.88, 0.92, 0.97] : [0.36, 0.36, 0.37])); } }
      for (let i = 0; i < n; i++) for (let k = 0; k < K; k++) { const q = base + i * (K + 1) + k; I.push(q, q + 1, q + K + 1, q + 1, q + K + 2, q + K + 1); } return base; };
    const a = layer(8, true), b = layer(9.3, false); for (const i of [0, n]) for (let k = 0; k < K; k++) { const p = a + i * (K + 1) + k, q = b + i * (K + 1) + k; I.push(p, q, p + 1, p + 1, q, q + 1); }
    const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G.setIndex(I); G.computeVertexNormals(); const m = new THREE.Mesh(G, patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), null, 'std')); m.castShadow = m.receiveShadow = true; scene.add(m);
    const L = new THREE.InstancedMesh(new THREE.BoxGeometry(0.35, 0.08, 1.8), new THREE.MeshBasicMaterial({ color: new THREE.Color(7, 4.4, 2) }), n * 2), M = new THREE.Matrix4(); let c = 0; for (let i = 1; i < n; i += 2) for (const s of [-1, 1]) { const o = t.a + i, dx = r.a[(o + 1) * 2] - r.a[o * 2], dz = r.a[(o + 1) * 2 + 1] - r.a[o * 2 + 1], l = Math.hypot(dx, dz); M.makeRotationY(Math.atan2(dx, dz)).setPosition(r.a[o * 2] + (dz / l) * 4.2 * s, r.h[o] + 5.35, r.a[o * 2 + 1] - (dx / l) * 4.2 * s); L.setMatrixAt(c++, M); } L.count = c; L.computeBoundingSphere(); scene.add(L);
  }
  setNight(k) { this.night.value = k; for (const [m, on, off] of this.lit) m.color.setRGB(...(k > 0 ? on.map((v) => v * Math.max(0.4, k)) : off)); this.pools.visible = k > 0; this.poolMat.opacity = 0.42 * k; }
  update(t) { const a = t * 0.12, m = new THREE.Matrix4(), p = this.fw.position; this.fw.rotation.z = a; if (this.tick++ % 2) return; for (let i = 0; i < 16; i++) { const b = a + (i / 16) * Math.PI * 2; this.cabins.setMatrixAt(i, m.makeTranslation(p.x + Math.cos(b) * this.R, p.y + Math.sin(b) * this.R - 1.3, p.z)); } this.cabins.instanceMatrix.needsUpdate = true; }
}
