// Live reflections on the player's car: a small cube map drawn from the car, a face or so per frame.
import * as THREE from 'three';
export class CarReflections {
  constructor(renderer, scene, U, size, rate) {
    this.r = renderer; this.scene = scene; this.U = U; this.rate = rate; this.on = true; this.face = 0; this.credit = 0; this.full = true;
    this.rt = new THREE.WebGLCubeRenderTarget(size, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    this.none = new THREE.WebGLCubeRenderTarget(4); // opponents also sample the cube, so nothing may read it while it is being drawn
    this.cc = new THREE.CubeCamera(0.4, 2600, this.rt); this.cc.coordinateSystem = renderer.coordinateSystem; this.cc.updateCoordinateSystem(); U.tDyn.value = this.rt.texture;
  }
  // `hide`: objects left out of the reflection. `thin`: instanced meshes, nearest first, cut down to a few instances.
  update(x, y, z, hide, thin) {
    const U = this.U; U.uDyn.value = this.on ? 1 : 0; if (!this.on) { this.full = true; return; }
    this.credit += this.rate; let n = this.full ? 6 : Math.floor(this.credit); this.credit %= 1; if (!n) return; this.full = false;
    const planar = U.uRefl.value, old = this.r.getRenderTarget(), vis = hide.map((o) => o.visible), cnt = thin.map((o) => o.count);
    hide.forEach((o) => { o.visible = false; }); thin.forEach((o) => { o.count = Math.min(o.count, 160); }); U.uRefl.value = 0;
    U.tDyn.value = this.none.texture; U.uDyn.value = 0; this.cc.position.set(x, y, z); this.cc.updateMatrixWorld(true);
    while (n--) { const f = this.face; this.face = (f + 1) % 6; this.rt.texture.generateMipmaps = n === 0; this.r.setRenderTarget(this.rt, f); this.r.clear(); this.r.render(this.scene, this.cc.children[f]); }
    hide.forEach((o, i) => { o.visible = vis[i]; }); thin.forEach((o, i) => { o.count = cnt[i]; }); U.uRefl.value = planar; this.r.setRenderTarget(old); U.tDyn.value = this.rt.texture; U.uDyn.value = 1;
  }
}
