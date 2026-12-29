// Uniforms shared by every material, plus the GLSL patches for soft shadows and subsurface scattering.
import * as THREE from 'three';
export const U = {
  uTime: { value: 0 }, uSSS: { value: 1 }, uNrm: { value: 1 }, uRefl: { value: 1 }, uSoft: { value: 1 },
  tRefl: { value: null }, tRip: { value: null }, uRip: { value: new THREE.Vector4( 0, 0, 1, 0 ) }, tDyn: { value: null }, uDyn: { value: 0 }, uReflM: { value: new THREE.Matrix4() }, uSnowLit: { value: new THREE.Color(1, 1, 1) },
  uFogS: { value: new THREE.Vector4(0, 1, 0, 0) }, uFogSun: { value: new THREE.Color() }, uFogUp: { value: new THREE.Color() },
};

// Air with depth: mist lies low over lakes and valleys and thins out with height, distant ground takes the colour of the
// sky behind it, and the haze glows towards the sun. Materials without these uniforms get zeros, which means plain fog.
export function installAir() {
  const C = THREE.ShaderChunk;
  C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogDir;\n#endif';
  C.fog_vertex = '#ifdef USE_FOG\n vFogDir = ( vec4( mvPosition.xyz, 0. ) * viewMatrix ).xyz;\n#endif';
  C.fog_pars_fragment = `#ifdef USE_FOG
    uniform vec3 fogColor, uFogSun, uFogUp; uniform vec4 uFogS; uniform float fogDensity; varying vec3 vFogDir;
  #endif`;
  C.fog_fragment = `#ifdef USE_FOG
    { float fd = length( vFogDir ), od = fogDensity * fd; vec3 fv = vFogDir / fd, fc = fogColor;
      if( uFogS.w > 0. ){ float hk = vFogDir.y * .014, hz = exp( - .014 * max( cameraPosition.y, 0. ) ) * ( abs( hk ) < .001 ? 1. : ( 1. - exp( - clamp( hk, -6., 60. ) ) ) / hk );
        od = od * od * ( .5 + .5 * min( hz, 1.6 ) ) + od * uFogS.w * min( hz, 1.6 ); float s = max( dot( fv, uFogS.xyz ), 0. );
        fc = mix( fc, uFogUp, smoothstep( -.02, .3, fv.y ) * .7 ); fc = mix( fc, uFogSun, s * s * s * s * .55 ); } else od *= od;
      gl_FragColor.rgb = mix( gl_FragColor.rgb, fc, 1. - exp( - od ) ); }
  #endif`;
}

// Percentage-closer soft shadows: a blocker search widens the penumbra with distance from the caster.
export function installSoftShadows(taps, soft = true) {
  const key = 'shadowmap_pars_fragment', src = THREE.ShaderChunk[key];
  const a = src.indexOf('float getShadow('), b = src.indexOf('vec2 cubeToUV');
  if (a < 0 || b < 0) throw new Error('three.js shadow chunk changed');
  const clean = `
  uniform float uSoft;
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 c = shadowCoord.xyz / shadowCoord.w; c.z += shadowBias; vec2 e = min( c.xy, 1.0 - c.xy ); if ( min( e.x, e.y ) <= 0.0 || c.z > 1.0 ) return 1.0;
    vec2 px = 1.0 / shadowMapSize, t = c.xy * shadowMapSize - 0.5, f = fract( t ), b = ( floor( t ) + 0.5 ) * px;
    #define SH( X, Y ) texture2DCompare( shadowMap, b + vec2( X, Y ) * px, c.z )
    vec3 r0 = vec3( SH( -1., -1. ) * ( 1. - f.x ) + SH( 0., -1. ) + SH( 1., -1. ) * f.x, SH( -1., 0. ) * ( 1. - f.x ) + SH( 0., 0. ) + SH( 1., 0. ) * f.x, SH( -1., 1. ) * ( 1. - f.x ) + SH( 0., 1. ) + SH( 1., 1. ) * f.x );
    return mix( 1.0, dot( r0, vec3( 1. - f.y, 1., f.y ) ) * .25, smoothstep( 0.0, 0.08, min( e.x, e.y ) ) );
  }
  `; // nine even samples: a clean edge without the grain that a few random ones leave
  if (!soft) { THREE.ShaderChunk[key] = src.slice(0, a) + clean + src.slice(b); return; }
  THREE.ShaderChunk[key] = src.slice(0, a).replace('unpackRGBAToDepth( texture2D( depths, uv ) )', 'unpackRGBAToDepth( textureLod( depths, uv, 0. ) )') + `
  uniform float uSoft;
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
    vec3 c = shadowCoord.xyz / shadowCoord.w; c.z += shadowBias;
    vec2 e = min( c.xy, 1.0 - c.xy );
    if ( min( e.x, e.y ) <= 0.0 || c.z > 1.0 ) return 1.0;
    float fade = smoothstep( 0.0, 0.08, min( e.x, e.y ) );
    if ( uSoft < 0.5 ) return mix( 1.0, texture2DCompare( shadowMap, c.xy, c.z ), fade );
    float ang = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
    vec2 px = 1.0 / shadowMapSize; float sum = 0.0, cnt = 0.0;
    for ( int i = 0; i < 4; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / 4.0 ), t = ang + float( i ) * 2.399963;
      float d = unpackRGBAToDepth( textureLod( shadowMap, c.xy + vec2( cos( t ), sin( t ) ) * r * px * 9.0, 0. ) );
      if ( d < c.z ) { sum += d; cnt += 1.0; }
    }
    if ( cnt < 0.5 ) return 1.0;
    float pen = clamp( ( c.z - sum / cnt ) * 260.0, 1.3, 8.0 ), lit = 0.0;
    for ( int i = 0; i < ${taps}; i ++ ) {
      float r = sqrt( ( float( i ) + 0.5 ) / ${taps}.0 ), t = ang + float( i ) * 2.399963;
      lit += texture2DCompare( shadowMap, c.xy + vec2( cos( t ), sin( t ) ) * r * px * pen, c.z );
    }
    return mix( 1.0, lit / ${taps}.0, fade );
  }
  ` + src.slice(b);
}

// Light that enters the surface and leaves elsewhere: a tinted wrap past the terminator
// plus a view-dependent term for thin things lit from behind (needles, drifts, ice).
export const sssGLSL = (tint, wrap, thin) => `
  #include <lights_fragment_begin>
  { vec3 sL = directLight.direction; float sN = dot( normal, sL );
    float sW = max( 0.0, pow( saturate( ( sN + 0.55 ) / 1.55 ), 2.0 ) - saturate( sN ) ) * ${wrap.toFixed(2)};
    float sT = pow( saturate( dot( geometryViewDir, - normalize( sL + normal * 0.35 ) ) ), 5.0 ) * ${thin.toFixed(2)};
    reflectedLight.directDiffuse += uSSS * ( sW + sT ) * directLight.color * diffuseColor.rgb * vec3( ${tint} ); }`;

// With temporal super resolution the picture is drawn small but shown large, so textures must bring the detail of the
// large one: every plain texture read in a material asks for a finer level by this many steps.
let finer = 0;
const sharper = (g) => {
  if (!finer) return g; let o = '', i = 0;
  for (;;) { const a = g.indexOf('texture2D(', i); if (a < 0) return o + g.slice(i); let d = 0, n = 0, j = a + 9; for (; j < g.length; j++) { const c = g[j]; if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') { if (--d === 0) break; } else if (c === ',' && d === 1) n++; }
    o += g.slice(i, a) + 'texture2D('; const inner = sharper(g.slice(a + 10, j)); o += n === 1 ? `${inner}, ${finer.toFixed(2)})` : `${inner})`; i = j + 1; }
};
export function installSharpTextures(steps) { finer = steps; const C = THREE.ShaderChunk; for (const k of ['map_fragment', 'normal_fragment_maps', 'roughnessmap_fragment', 'metalnessmap_fragment', 'emissivemap_fragment', 'aomap_fragment', 'clearcoat_normal_fragment_maps', 'alphamap_fragment']) if (C[k]) C[k] = sharper(C[k]); }

export function patch(mat, fn, key) {
  mat.onBeforeCompile = (s) => {
    for (const k in U) s.uniforms[k] = U[k];
    fn && fn(s);
    if (mat.alphaToCoverage) s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a = 1.;'); // alpha below 1 means wet, see damp()
    s.fragmentShader = 'uniform float uSSS, uNrm, uTime;\n' + sharper(s.fragmentShader);
  };
  mat.customProgramCacheKey = () => key;
  return mat;
}
// The picture's alpha says how wet a spot is: 1 is dry, .55 is a puddle. The last step of the picture mirrors the scene there
export const damp = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\n gl_FragColor.a = 1. - .45 * saturate( gWet );'); };
// What years of traffic do to asphalt. q: metres across and along the road, w: place in the world. cr: the crack picture, which the ice uses too
export const tarGLSL = `uniform sampler2D tCrk; float th( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }
  vec3 aged( vec3 tar, vec2 q, vec2 w, float dist ){ float f = smoothstep( 130., 25., dist ); if( f < .01 ) return tar;
    vec2 g = vec2( ( q.x + 9. ) / 3., q.y / 8. ), i = floor( g ), e = ( .5 - abs( fract( g ) - .5 ) ) * vec2( 3., 8. ) - vec2( .22, .5 + 1.6 * th( i + 4. ) ); float d = min( e.x, e.y ), on = step( th( i ), .085 ); // squares cut out and filled again
    tar *= 1. - f * on * ( .3 * smoothstep( 0., .04, d ) + .3 * smoothstep( .07, .02, abs( d ) ) );
    float c = texture2D( tCrk, w * .041 ).z, c2 = texture2D( tCrk, w.yx * .113 + .4 ).z; return tar * ( 1. - f * ( .5 * smoothstep( .42, .72, c ) + .22 * smoothstep( .5, .85, c2 ) * smoothstep( 45., 12., dist ) ) ); } // cracks sealed with bitumen, and finer open ones
`;
// Standard materials without a patch still need the uSoft uniform for the shadow function
export const std = (o, key = 'std') => patch(new THREE.MeshStandardMaterial(o), null, key);

// Ripple slope at a world position, read from the simulation, plus small wind waves
export const rippleGLSL = `uniform sampler2D tRip; uniform vec4 uRip;
  vec2 ripple( vec2 p, float dist ){
    vec2 g = ( vec2( sin( p.x * 2.1 + p.y * 1.3 + uTime * 1.9 ) + sin( p.x * 4.7 - p.y * 2.9 - uTime * 2.7 ) * .6, cos( p.y * 2.3 - p.x * 1.1 + uTime * 1.6 ) + sin( p.y * 5.1 + p.x * 3.3 + uTime * 3.1 ) * .6 ) ) * .016 * smoothstep( 140., 10., dist );
    if( uRip.w > .5 ){ vec2 q = ( p - uRip.xy ) / uRip.z + .5; vec2 e = min( q, 1. - q ); if( min( e.x, e.y ) > .01 ){ float t = 1. / float( textureSize( tRip, 0 ).x );
      g += vec2( textureLod( tRip, q + vec2( t, 0. ), 0. ).r - textureLod( tRip, q - vec2( t, 0. ), 0. ).r, textureLod( tRip, q + vec2( 0., t ), 0. ).r - textureLod( tRip, q - vec2( 0., t ), 0. ).r ) / ( 2. * t * uRip.z ) * 1.5; } }
    return g; }`;
