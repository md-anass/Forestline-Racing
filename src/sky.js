// Procedural HDR sky: rendered once per time of day into a half-float equirectangular map,
// which then lights the whole world (image-based lighting) and is drawn as the background.
import * as THREE from 'three';

export const TIMES = {
  // mist: low haze. fogSun: colour of the haze towards the sun. grade: small corrections only, the light itself sets the mood
  dawn: { name: 'Golden dawn', az: -2.2, el: 0.2, sun: [1, 0.7, 0.43], sunI: 4.9, zen: [0.15, 0.29, 0.58], hor: [0.8, 0.63, 0.55], fog: [0.56, 0.57, 0.66], fogSun: [1.15, 0.78, 0.5], fogD: 0.0005, mist: 0.3, env: 0.82, exp: 1.0, cloud: 0.4, night: 0, vol: 0.85,
    grade: { lift: [0.0, 0.004, 0.012], gamma: [1.0, 1.0, 1.0], gain: [1.02, 1.0, 0.98], sat: 1.1, con: 1.05 } },
  noon: { name: 'Clear noon', bright: 0.62, az: -0.9, el: 0.55, sun: [1, 0.95, 0.87], sunI: 4.4, zen: [0.09, 0.24, 0.62], hor: [0.62, 0.76, 0.92], fog: [0.6, 0.73, 0.87], fogSun: [0.95, 0.93, 0.9], fogD: 0.0004, mist: 0.16, env: 0.8, exp: 0.95, cloud: 0.42, night: 0, vol: 0.35,
    grade: { lift: [0.0, 0.002, 0.004], gamma: [1, 1, 1], gain: [1.01, 1.0, 0.995], sat: 1.1, con: 1.06 } },
  dusk: { name: 'Crimson dusk', bright: 0.44, az: 2.5, el: 0.13, sun: [1, 0.5, 0.28], sunI: 4.6, zen: [0.1, 0.13, 0.36], hor: [0.9, 0.46, 0.36], fog: [0.46, 0.36, 0.44], fogSun: [1.1, 0.55, 0.32], fogD: 0.0006, mist: 0.3, env: 0.85, exp: 1.12, cloud: 0.62, night: 0.12, vol: 0.9,
    grade: { lift: [0.004, 0.003, 0.014], gamma: [1.0, 0.99, 1.01], gain: [1.03, 0.99, 0.98], sat: 1.04, con: 1.05 } },
  night: { name: 'Polar night', az: 0.8, el: 0.5, sun: [0.62, 0.74, 1], sunI: 0.8, zen: [0.007, 0.013, 0.032], hor: [0.032, 0.06, 0.1], fog: [0.026, 0.045, 0.072], fogSun: [0.05, 0.075, 0.11], fogD: 0.0006, mist: 0.25, env: 2.5, exp: 1.9, cloud: 0.25, night: 1, vol: 0.45,
    grade: { lift: [0.0, 0.004, 0.01], gamma: [1.0, 1.0, 1.02], gain: [0.98, 1.0, 1.04], sat: 1.0, con: 1.04 } },
};
const FSQ = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }';
const FRAG = `
varying vec2 vUv; uniform vec3 zen, hor, sunC, sunD, fogC; uniform float cloud, night, hdr, hRot, hGain, aur, smog; uniform sampler2D tH;
float h( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
float n( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*(3.-2.*f); return mix( mix( h(i), h(i+vec2(1,0)), f.x ), mix( h(i+vec2(0,1)), h(i+vec2(1,1)), f.x ), f.y ); }
float fbm( vec2 p ){ float s = 0., a = .5; for( int i=0;i<6;i++ ){ s += a*n(p); p = mat2(1.6,1.2,-1.2,1.6)*p; a *= .5; } return s; }
float ring( float x, float k, float y ){ float i = floor( x ), f = fract( x ); f = f*f*(3.-2.*f); return mix( h( vec2( mod( i, k ), y ) ), h( vec2( mod( i + 1., k ), y ) ), f ); } // repeats after k steps, so the sky has no seam
void main(){
  float ph = ( vUv.x - 0.5 ) * 6.2831853, th = ( vUv.y - 0.5 ) * 3.14159265;
  vec3 d = vec3( cos(th)*cos(ph), sin(th), cos(th)*sin(ph) );
  float y = max( d.y, 0. ), mu = max( dot( d, sunD ), 0. );
  float az = max( 0., dot( normalize( d.xz + 1e-5 ), normalize( sunD.xz ) ) );
  vec3 c = mix( hor * mix( .72, 1.15, az * az ), zen, pow( y, .42 ) );
  c += sunC * ( pow( mu, 5. ) * .1 + pow( mu, 40. ) * .3 + pow( mu, 400. ) * 2.5 ) * ( 1. - night * .85 );
  vec2 cp = d.xz / ( y + .14 );
  float f = fbm( cp * 1.1 + 3. ), f2 = fbm( cp * 1.1 + 3. + normalize( sunD.xz ) * .16 );
  float cv = smoothstep( .95 - cloud, 1.25 - cloud, f + .25 ) * smoothstep( .02, .22, d.y );
  vec3 lit = mix( hor * .55 + zen * .4, sunC * ( .9 + 2.2 * pow( mu, 6. ) ) + hor * .3, clamp( .45 + ( f - f2 ) * 4., 0., 1. ) );
  c = mix( c, lit * mix( 1., .07, night ) * ( 1. - smog ) + hor * smog * ( .1 + .5 * f2 * ( 1. - y ) ), cv * mix( .8, .95, smog ) );
  if( night > .5 ){
    float a = atan( d.z, d.x ), u = a / 6.2831853, w = fbm( vec2( cos( a ), sin( a ) ) * 1.9 + 7. ) * 1.1;
    float band = 0.;
    for( int i=0;i<3;i++ ){ float o = float(i) * 1.7, e = .2 + float(i) * .13 + .16 * sin( a * 2. + w * 4. + o );
      band += exp( - max( d.y - e, 0. ) * 5.5 ) * smoothstep( e - .03, e + .02, d.y ) * ( .35 + .65 * ring( u * 240. + w * 14. + o, 240., o ) ) * smoothstep( .3, .75, ring( u * 11. + o, 11., o * 3. ) ); }
    c += mix( vec3( .14, .72, .42 ), vec3( .36, .24, .7 ), smoothstep( .25, .8, d.y ) ) * band * .24 * aur;
  }
  if( hdr > .5 ){ vec3 s = texture2D( tH, vec2( fract( vUv.x + hRot ), 1. - vUv.y ) ).rgb * hGain; float m = max( s.r, max( s.g, s.b ) ); c = s * min( 1., 7. / max( m, .001 ) ); }
  c = mix( c, fogC, smoothstep( mix( .1, .05, hdr ), -.015, d.y ) );
  if( d.y < 0. ) c = mix( c, fogC * .85 + sunC * max( sunD.y, 0. ) * .4 * ( 1. - night * .9 ), smoothstep( 0., -.25, d.y ) );
  gl_FragColor = vec4( c, 1. );
}`;
export class Sky {
  constructor(renderer, scene) {
    this.r = renderer; this.scene = scene;
    this.rt = new THREE.WebGLRenderTarget(2048, 1024, { type: THREE.HalfFloatType, depthBuffer: false, wrapS: THREE.RepeatWrapping, generateMipmaps: false });
    this.rt.texture.mapping = THREE.EquirectangularReflectionMapping;
    this.pm = new THREE.PMREMGenerator(renderer);
    const v = () => ({ value: new THREE.Vector3() });
    this.mat = new THREE.ShaderMaterial({ vertexShader: FSQ, fragmentShader: FRAG, depthTest: false, uniforms: { zen: v(), hor: v(), sunC: v(), sunD: v(), fogC: v(), cloud: { value: 0 }, night: { value: 0 }, hdr: { value: 0 }, hRot: { value: 0 }, hGain: { value: 1 }, aur: { value: 1 }, smog: { value: 0 }, tH: { value: null } } });
    this.fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.fs.frustumCulled = false;
    this.cam = new THREE.Camera();
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { t: { value: this.rt.texture }, sunD: this.mat.uniforms.sunD, sunC: this.mat.uniforms.sunC, night: this.mat.uniforms.night, time: { value: 0 } },
      vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4( mat3( viewMatrix ) * position * 100., 1. ); gl_Position = p.xyww; }',
      fragmentShader: `varying vec3 d; uniform sampler2D t; uniform vec3 sunD, sunC; uniform float night, time;
        float h( vec3 p ){ return fract( sin( dot( p, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.55 ); }
        void main(){ vec3 n = normalize( d ); vec2 u = vec2( atan( n.z, n.x ) * .15915494 + .5, asin( n.y ) * .31830989 + .5 );
          vec3 c = textureLod( t, u, 0. ).rgb; float mu = dot( n, sunD );
          c += sunC * smoothstep( .99985, .99993, mu ) * mix( 40., 5., night ) * smoothstep( -.01, .02, n.y );
          if( night > .5 && n.y > .02 ){ vec3 q = n * 190., i = floor( q ); float s = h( i );
            c += step( .9965, s ) * smoothstep( .45, .0, length( fract( q ) - .5 ) ) * ( .5 + .5 * sin( time * 2. + s * 9000. ) ) * ( .6 + 1.6 * h( i + 3. ) ) * smoothstep( .02, .2, n.y ); }
          gl_FragColor = vec4( c, 1. ); }`,
    }));
    this.dome.frustumCulled = false; this.dome.renderOrder = 50; scene.add(this.dome);
  }
  set(t, hdri) {
    const u = this.mat.uniforms; u.hdr.value = hdri ? 1 : 0;
    if (hdri) { // turn the photographed sky so its sun lines up with the game's sun light
      t.el = Math.max(0.12, Math.min(0.75, hdri.el)); u.tH.value = hdri.tex; u.hRot.value = (hdri.phi - (Math.PI / 2 - t.az)) / (Math.PI * 2); const g = (u.hGain.value = t.bright / hdri.mean); t.fog = hdri.horizon.map((v) => Math.min(1, v * g * 0.9));
    }
    const ce = Math.cos(t.el);
    u.sunD.value.set(Math.sin(t.az) * ce, Math.sin(t.el), Math.cos(t.az) * ce);
    u.zen.value.fromArray(t.zen); u.hor.value.fromArray(t.hor); u.sunC.value.fromArray(t.sun); u.fogC.value.fromArray(t.fog); u.cloud.value = t.cloud; u.night.value = t.night; u.aur.value = t.aur ?? 1; u.smog.value = t.smog || 0;
    const old = this.r.getRenderTarget(); this.r.setRenderTarget(this.rt); this.r.render(this.fs, this.cam); this.r.setRenderTarget(old);
    if (this.env) this.env.dispose();
    this.env = this.pm.fromEquirectangular(this.rt.texture);
    this.scene.environment = this.env.texture; this.scene.environmentIntensity = t.env;
    return u.sunD.value;
  }
}
