/* Escenas 3D del kit. Script clásico (funciona abriendo el HTML con doble clic y en el servidor).
   three.js 0.160 se carga desde jsDelivr. La página necesita este mapa de importación en <head>, antes de los scripts:
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>
<script src="kit/k3d.js"></script>
Uso (en un <script type="module"> en línea o dentro de una función async):
      const {escena, THREE} = await K3D.load();
      const v = await escena('#v3d', {cam:[8,6,10], mira:[0,1,0]});
      const acero = v.mat('#9aa3ad', {metal:.8, rugo:.35});
      v.caja(2,1,1, acero, [0,.5,0], {radio:.08});
      v.etiqueta([0,1.4,0], 'Prensa 2', () => ...);   // etiqueta HTML que sigue al punto y se puede pulsar
      v.cada(t => pieza.rotation.y = t);                 // animación por fotograma (t en segundos)
*/
(function(){
const K3D = window.K3D = {
  _m: null,
  async load(){
    if (this._m) return this._m;
    const [THREE, a, b, c] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js'), import('three/addons/geometries/RoundedBoxGeometry.js'), import('three/addons/environments/RoomEnvironment.js')]);
    this._m = {THREE, OrbitControls: a.OrbitControls, RoundedBoxGeometry: b.RoundedBoxGeometry, RoomEnvironment: c.RoomEnvironment, escena};
    return this._m;
  }
};
async function escena(sel, o = {}){
  const {THREE, OrbitControls, RoundedBoxGeometry, RoomEnvironment} = await K3D.load();
  const host = typeof sel === 'string' ? document.querySelector(sel) : sel;
  host.classList.add('v3d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true});
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = o.exposicion || 1.05; r.outputColorSpace = THREE.SRGBColorSpace;
  host.prepend(r.domElement);
  const sc = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r); sc.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  const cam = new THREE.PerspectiveCamera(o.fov || 38, 1, .1, 500); cam.position.set(...(o.cam || [8, 6, 10]));
  const ctl = new OrbitControls(cam, r.domElement); ctl.target.set(...(o.mira || [0, 1, 0])); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * .49; ctl.minDistance = o.min || 3; ctl.maxDistance = o.max || 60;
  ctl.autoRotate = !reduce && o.gira !== false; ctl.autoRotateSpeed = o.velGiro || .6;
  r.domElement.addEventListener('pointerdown', () => ctl.autoRotate = false);
  sc.add(new THREE.HemisphereLight(0xffffff, 0xd8cfc4, .55));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(8, 14, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const ext = o.extension || 14; Object.assign(sun.shadow.camera, {left: -ext, right: ext, top: ext, bottom: -ext, near: 1, far: 60}); sun.shadow.bias = -.0004; sc.add(sun);
  if (o.suelo !== false) {
    const g = new THREE.Mesh(new THREE.CircleGeometry(o.radioSuelo || 30, 64), new THREE.ShadowMaterial({opacity: .16})); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; sc.add(g);
    if (o.rejilla) { const gr = new THREE.GridHelper(o.radioSuelo || 30, 30, 0xcfc4b6, 0xe6ded3); gr.position.y = .002; sc.add(gr); }
  }
  const labels = [], loops = [], clickables = [];
  const v = {THREE, scene: sc, camera: cam, controls: ctl, renderer: r,
    mat: (c, p = {}) => new THREE.MeshStandardMaterial({color: c, metalness: p.metal ?? .1, roughness: p.rugo ?? .6, transparent: p.opacidad != null, opacity: p.opacidad ?? 1, emissive: p.brillo ? new THREE.Color(c) : 0x000000, emissiveIntensity: p.brillo || 0}),
    caja(w, h, d, m, pos = [0, 0, 0], p = {}) { const geo = p.radio ? new RoundedBoxGeometry(w, h, d, 3, p.radio) : new THREE.BoxGeometry(w, h, d); return v.malla(geo, m, pos, p); },
    cil(rt, rb, h, m, pos = [0, 0, 0], p = {}) { return v.malla(new THREE.CylinderGeometry(rt, rb, h, p.seg || 40, 1, !!p.abierto), m, pos, p); },
    esfera(rad, m, pos = [0, 0, 0], p = {}) { return v.malla(new THREE.SphereGeometry(rad, 40, 24), m, pos, p); },
    toro(R, t, m, pos = [0, 0, 0], p = {}) { return v.malla(new THREE.TorusGeometry(R, t, 20, 60, p.arco || Math.PI * 2), m, pos, p); },
    tubo(puntos, rad, m, p = {}) { const c = new THREE.CatmullRomCurve3(puntos.map(q => new THREE.Vector3(...q))); return v.malla(new THREE.TubeGeometry(c, p.seg || 80, rad, 16, false), m, [0, 0, 0], p); },
    extruir(forma2d, prof, m, pos = [0, 0, 0], p = {}) { const s = new THREE.Shape(); forma2d.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); return v.malla(new THREE.ExtrudeGeometry(s, {depth: prof, bevelEnabled: !!p.bisel, bevelSize: .02, bevelThickness: .02}), m, pos, p); },
    malla(geo, m, pos, p = {}) { const me = new THREE.Mesh(geo, m); me.position.set(...pos); if (p.rot) me.rotation.set(...p.rot); if (p.esc) me.scale.set(...(Array.isArray(p.esc) ? p.esc : [p.esc, p.esc, p.esc])); me.castShadow = p.sombra !== false; me.receiveShadow = true; (p.en || sc).add(me); if (p.click) { me.userData.click = p.click; clickables.push(me); } return me; },
    grupo(pos = [0, 0, 0], en) { const g = new THREE.Group(); g.position.set(...pos); (en || sc).add(g); return g; },
    etiqueta(pos, texto, onClick, p = {}) { const el = document.createElement('button'); el.className = 'lbl'; el.innerHTML = (p.punto ? `<span class="dot ${p.punto}"></span>` : '') ; el.append(document.createTextNode(texto)); host.appendChild(el); const l = {el, pos: pos.isVector3 ? pos : new THREE.Vector3(...pos), obj: p.obj}; labels.push(l); if (onClick) el.onclick = () => { labels.forEach(x => x.el.classList.remove('on')); el.classList.add('on'); onClick(l); }; return l; },
    texto(el, txt) { el.el.lastChild.textContent = txt; },
    cada(fn) { loops.push(fn); },
    mirar(pos, dist = 7) { const t = new THREE.Vector3(...pos), from = ctl.target.clone(), c0 = cam.position.clone(), dir = c0.clone().sub(from).normalize(), c1 = t.clone().add(dir.multiplyScalar(dist)); let k = 0; ctl.autoRotate = false; const step = () => { k = Math.min(1, k + .04); const e = 1 - Math.pow(1 - k, 3); ctl.target.lerpVectors(from, t, e); cam.position.lerpVectors(c0, c1, e); if (k < 1) requestAnimationFrame(step); }; step(); },
    captura() { return r.domElement.toDataURL('image/png'); }
  };
  const ray = new THREE.Raycaster(), mp = new THREE.Vector2();
  r.domElement.addEventListener('click', e => { const b = r.domElement.getBoundingClientRect(); mp.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); ray.setFromCamera(mp, cam); const h = ray.intersectObjects(clickables, true)[0]; if (h) { let o2 = h.object; while (o2 && !o2.userData.click) o2 = o2.parent; o2 && o2.userData.click(o2); } });
  const size = () => { const w = host.clientWidth, h = host.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(host); size();
  const clk = new THREE.Clock(), tmp = new THREE.Vector3();
  (function loop(){ const t = clk.getElapsedTime(); if (!reduce) loops.forEach(f => f(t)); ctl.update(); r.render(sc, cam);
    const w = host.clientWidth, h = host.clientHeight;
    labels.forEach(l => { tmp.copy(l.pos); if (l.obj) l.obj.localToWorld(tmp.set(0, 0, 0)).add(l.pos); tmp.project(cam); const vis = tmp.z < 1; l.el.style.display = vis ? '' : 'none'; l.el.style.left = ((tmp.x + 1) / 2 * w) + 'px'; l.el.style.top = ((1 - tmp.y) / 2 * h - 6) + 'px'; });
    requestAnimationFrame(loop); })();
  return v;
}
})();
