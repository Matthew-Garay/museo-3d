// Portada: recorrido con scroll por un pasillo con cuatro cuadros (Three.js + GSAP ScrollTrigger)
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger.js';
gsap.registerPlugin(ScrollTrigger);

const SCROLL = 3550, SCRUB = .38;      // px de scroll para todo el recorrido; suavizado en segundos
const TRAVEL = .815, DOLLY = .182;     // reparto del recorrido: trayecto y acercamiento final
const FOV = 40, ASPECT = 4 / 3, TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const EYE = 1.6, S = 1.5, CY = 1.75;   // altura de la cámara, lado de cada cuadro y altura de su centro
const W = 5, H = 3.6, ARCHES = [-7, -13, -19], END = -23.5;
const HOLD = .14;                      // parte de cada tramo en que la cámara se queda quieta frente al cuadro
const COVER = .98 * S / (2 * TAN * ASPECT); // distancia a la que el cuadro cubre todo el lienzo 4:3

// Cuadros: izquierda, derecha, izquierda y el último de frente en la pared del fondo
const SPOTS = [
  { pos: [-W / 2, CY, -3.5], n: [1, 0, 0] },
  { pos: [W / 2, CY, -10], n: [-1, 0, 0] },
  { pos: [-W / 2, CY, -16], n: [1, 0, 0] },
  { pos: [0, CY, END], n: [0, 0, 1] },
];

export function createPortada({ scroller, track, stage, actions, prints, reduceMotion }) {
  const v3 = (a) => new THREE.Vector3(...a);
  const canvas = document.createElement('canvas');
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Recorrido por la entrada del museo con ${prints.map(p => p.titulo).join(', ')}. Desplázate para avanzar; toca un cuadro o pulsa Enter para verlo de cerca.`);
  stage.append(canvas);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#12161F');
  scene.fog = new THREE.Fog('#12161F', 14, 32);
  const camera = new THREE.PerspectiveCamera(FOV, ASPECT, .05, 60);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), .04).texture;

  // Materiales
  const walnut = canvasTex(1024, 1024, g => {
    const rows = 8, rh = 1024 / rows;
    for (let r = 0; r < rows; r++) {
      let x = -Math.random() * 400;
      while (x < 1024) {
        const len = 300 + Math.random() * 320, l = 15 + Math.random() * 7;
        g.fillStyle = `hsl(${20 + Math.random() * 6} 34% ${l}%)`; g.fillRect(x, r * rh, len, rh);
        g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 1.2;
        for (let k = 0; k < 7; k++) { // veta
          const y = r * rh + Math.random() * rh;
          g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len / 3, y + 6, x + len * 2 / 3, y - 6, x + len, y); g.stroke();
        }
        g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x, r * rh, 2, rh); x += len;
      }
      g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, r * rh, 1024, 2);
    }
  });
  walnut.wrapS = walnut.wrapT = THREE.RepeatWrapping; walnut.repeat.set(W / 2.5, 34 / 2.5);
  const mWall = new THREE.MeshStandardMaterial({ color: '#262F40', roughness: .92 });
  const mCeil = new THREE.MeshStandardMaterial({ color: '#141922', roughness: 1 });
  const mFloor = new THREE.MeshStandardMaterial({ map: walnut, roughness: .38, envMap: env, envMapIntensity: .25 });
  const mTrim = new THREE.MeshStandardMaterial({ color: '#1A2130', roughness: .6 });
  const mLeather = new THREE.MeshStandardMaterial({ color: '#3A1E1A', roughness: .55 });
  const mSky = new THREE.MeshBasicMaterial({ color: '#6F6B63' });
  const mBrass = new THREE.MeshStandardMaterial({ color: '#B8924F', metalness: 1, roughness: .3, envMap: env });
  const mGilt = new THREE.MeshStandardMaterial({ color: '#C9A24E', metalness: .85, roughness: .35, envMap: env });
  const mSeat = new THREE.MeshStandardMaterial({ color: '#3B2416', roughness: .5 });
  const mLeg = new THREE.MeshStandardMaterial({ color: '#1A1A1C', metalness: .6, roughness: .4, envMap: env });
  const mGlow = new THREE.MeshBasicMaterial({ color: '#FFE2B0' });
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); scene.add(m); return m; };

  // Sala: suelo, techo, paredes y arcos
  const len = 3 - END;
  add(new THREE.PlaneGeometry(W, len), mFloor, 0, 0, (3 + END) / 2).rotation.x = -Math.PI / 2;
  add(new THREE.PlaneGeometry(W, len), mCeil, 0, H, (3 + END) / 2).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) add(new THREE.PlaneGeometry(len, H), mWall, s * W / 2, H / 2, (3 + END) / 2).rotation.y = -s * Math.PI / 2;
  add(new THREE.PlaneGeometry(W, H), mWall, 0, H / 2, END);
  const arch = new THREE.Shape().moveTo(-W / 2, 0).lineTo(W / 2, 0).lineTo(W / 2, H).lineTo(-W / 2, H).lineTo(-W / 2, 0);
  const hole = new THREE.Path().moveTo(-1.1, 0).lineTo(1.1, 0).lineTo(1.1, 2.2).absarc(0, 2.2, 1.1, 0, Math.PI, false).lineTo(-1.1, 0);
  arch.holes.push(hole);
  const archGeo = new THREE.ExtrudeGeometry(arch, { depth: .3, bevelEnabled: false, curveSegments: 32 }).translate(0, 0, -.15);
  for (const z of ARCHES) add(archGeo, mWall, 0, 0, z);
  // Moldura del arco: el contorno del hueco con un borde de 12 cm que sobresale por las dos caras
  const trimShape = new THREE.Shape().moveTo(-1.22, 0).lineTo(1.22, 0).lineTo(1.22, 2.2).absarc(0, 2.2, 1.22, 0, Math.PI, false).lineTo(-1.22, 0);
  trimShape.holes.push(hole);
  const trimGeo = new THREE.ExtrudeGeometry(trimShape, { depth: .38, bevelEnabled: false, curveSegments: 32 }).translate(0, 0, -.19);
  for (const z of ARCHES) add(trimGeo, mTrim, 0, 0, z);
  // Zócalo y cornisa en las paredes largas y en la del fondo
  for (const [y, h, d] of [[.09, .18, .03], [H - .08, .16, .07]]) {
    for (const sx of [-1, 1]) add(new THREE.BoxGeometry(d, h, len), mTrim, sx * (W / 2 - d / 2), y, (3 + END) / 2);
    add(new THREE.BoxGeometry(W, h, d), mTrim, 0, y, END + d / 2);
  }
  // Claraboya a lo largo del techo
  add(new THREE.PlaneGeometry(1.1, len - 1), mSky, 0, H - .01, (3 + END) / 2).rotation.x = Math.PI / 2;

  // Cuadros con marco dorado, lámpara de latón y foco cálido
  const printMeshes = [], texLoader = new THREE.TextureLoader();
  const centers = SPOTS.map(s => v3(s.pos).add(v3(s.n).multiplyScalar(.06)));
  SPOTS.forEach((s, i) => {
    const g = new THREE.Group(), n = v3(s.n);
    g.position.copy(v3(s.pos)); g.lookAt(g.position.clone().add(n)); scene.add(g);
    const part = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); g.add(m); return m; };
    part(new THREE.BoxGeometry(S + .16, S + .16, .06), mGilt, 0, 0, .03);
    const mat = new THREE.MeshStandardMaterial({ color: '#2A2F38', roughness: .8 });
    const canvasMesh = part(new THREE.PlaneGeometry(S, S), mat, 0, 0, .061);
    canvasMesh.userData.i = i; printMeshes.push(canvasMesh);
    texLoader.load(prints[i].img, tex => {
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      mat.map = tex; mat.color.set('#ffffff'); mat.needsUpdate = true; dirty = true;
    });
    // lámpara de cuadro: brazo, barra y tira de luz
    part(new THREE.CylinderGeometry(.012, .012, .22).rotateX(Math.PI / 2), mBrass, 0, S / 2 + .16, .11);
    part(new THREE.CylinderGeometry(.03, .03, S * .7, 24).rotateZ(Math.PI / 2), mBrass, 0, S / 2 + .14, .22);
    part(new THREE.PlaneGeometry(S * .66, .02).rotateX(Math.PI / 2), mGlow, 0, S / 2 + .105, .22);
    const spot = new THREE.SpotLight('#FFD2A0', 38, 8, .46, .75, 2);
    spot.position.copy(centers[i]).addScaledVector(n, 1.7).setY(H - .1);
    spot.target.position.copy(centers[i]).setY(CY - .1);
    scene.add(spot, spot.target);
  });
  // Bancos frente a cada cuadro, contra la pared opuesta
  const seatGeo = new THREE.BoxGeometry(1.6, .08, .45), padGeo = new THREE.BoxGeometry(1.52, .07, .4), legGeo = new THREE.BoxGeometry(.06, .38, .4);
  SPOTS.slice(0, 3).forEach(s => {
    const b = new THREE.Group(); b.position.set(-s.n[0] * (W / 2 - .45), 0, s.pos[2]); b.rotation.y = Math.PI / 2; scene.add(b);
    const seat = new THREE.Mesh(seatGeo, mSeat); seat.position.y = .42; b.add(seat);
    const pad = new THREE.Mesh(padGeo, mLeather); pad.position.y = .495; b.add(pad);
    for (const x of [-.7, .7]) { const l = new THREE.Mesh(legGeo, mLeg); l.position.set(x, .19, 0); b.add(l); }
  });
  // Focos cálidos del pasillo sobre los arcos
  for (const z of [...ARCHES, 1]) {
    const l = new THREE.SpotLight('#FFC98A', 30, 7, .7, .9, 2);
    l.position.set(0, H - .05, z + .8); l.target.position.set(0, 0, z + .8); scene.add(l, l.target);
  }
  scene.add(new THREE.HemisphereLight('#C8B59A', '#1A130D', 12));

  // Trayecto: Catmull-Rom entre salida, cuadros y arcos; cada cuadro es una parada
  const stops = [v3([.3, EYE, -3.5]), v3([-.3, EYE, -10]), v3([.3, EYE, -16]), v3([0, EYE, END + 3.3])];
  const curve = new THREE.CatmullRomCurve3([v3([0, EYE, 2.5]), stops[0], v3([0, EYE, ARCHES[0]]), stops[1], v3([0, EYE, ARCHES[1]]), stops[2], v3([0, EYE, ARCHES[2]]), stops[3]]);
  const tStop = [0, 1, 3, 5, 7].map(k => k / 7);
  const looks = [v3([0, EYE, -12]), ...centers];
  const finalPos = centers[3].clone().add(new THREE.Vector3(0, 0, COVER));
  const closeUp = i => ({ pos: centers[i].clone().addScaledVector(v3(SPOTS[i].n), COVER), look: centers[i] });

  const state = { travel: 0, dolly: 0 }, view = { inspect: 0 }; // objetos separados: la vista de cerca no toca la línea de tiempo del scroll
  const pos = new THREE.Vector3(), look = new THREE.Vector3(), ahead = new THREE.Vector3();
  let target = null, dirty = true;
  function scrollPose() {
    let travel = state.travel, dolly = state.dolly;
    if (reduceMotion) { travel = Math.round(travel * 4) / 4; dolly = Math.round(dolly); } // sin desplazamientos intermedios
    const x = travel * 4, seg = Math.min(3, Math.floor(x));
    const f = THREE.MathUtils.clamp((x - seg - HOLD) / (1 - 2 * HOLD), 0, 1), k = f * f * (3 - 2 * f);
    const t = THREE.MathUtils.lerp(tStop[seg], tStop[seg + 1], k);
    curve.getPoint(t, pos);
    // en cada parada mira el cuadro; entre paradas mira hacia delante por el pasillo
    look.lerpVectors(looks[seg], looks[seg + 1], k);
    ahead.copy(curve.getTangent(Math.min(t, .999))).setY(0).normalize().multiplyScalar(4).add(pos);
    look.lerp(ahead, Math.sqrt(Math.sin(Math.PI * k)));
    pos.lerp(finalPos, dolly); look.lerp(centers[3], dolly);
  }
  const render = () => {
    if (!dirty) return;
    dirty = false;
    scrollPose();
    if (target && view.inspect > 0) { pos.lerp(target.pos, view.inspect); look.lerp(target.look, view.inspect); }
    camera.position.copy(pos); camera.lookAt(look);
    renderer.render(scene, camera);
  };
  gsap.ticker.add(render);

  // Scroll: 3550 px para todo; 81.5 % de trayecto y 18.2 % de acercamiento centrado; el resto se queda quieto
  const tl = gsap.timeline({ paused: true, onUpdate: () => { dirty = true; } })
    .to(state, { travel: 1, duration: TRAVEL, ease: 'none' })
    .to(state, { dolly: 1, duration: DOLLY, ease: 'power2.inOut' })
    .to({}, { duration: 1 - TRAVEL - DOLLY });
  let stickTop = 16;
  const st = ScrollTrigger.create({
    scroller, trigger: track, animation: tl, scrub: reduceMotion ? true : SCRUB,
    start: () => `top ${stickTop}px`, end: `+=${SCROLL}`,
    onUpdate: () => { if (inspecting()) inspect(null); }, // al desplazarse se sale de la vista de cerca
  });

  // Vista de cerca: toque en un cuadro; en el último primer plano, el toque devuelve al pasillo
  let insp = null, inspectOn = false;
  const inspecting = () => inspectOn;
  function inspect(t) {
    inspectOn = !!t;
    if (t) target = t;
    insp = gsap.to(view, { inspect: t ? 1 : 0, duration: reduceMotion ? 0 : .9, ease: 'power2.inOut', overwrite: true,
      onUpdate: () => { dirty = true; }, onComplete: () => { if (!t) target = null; } });
  }
  const atEnd = () => state.dolly > .99;
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hitAt(e) {
    const r = canvas.getBoundingClientRect(); // coordenadas del puntero escaladas al lienzo
    ndc.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(printMeshes, false)[0];
    return hit ? hit.object.userData.i : -1;
  }
  function toggle(i) {
    if (inspecting()) return inspect(null);
    if (atEnd()) return inspect({ pos: stops[3].clone(), look: centers[3] });
    if (i >= 0) inspect(closeUp(i));
  }
  const onClick = e => toggle(hitAt(e));
  const onMove = e => { if (e.pointerType === 'mouse') canvas.style.cursor = inspecting() || atEnd() || hitAt(e) >= 0 ? 'pointer' : 'default'; };
  const onKey = e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    toggle(THREE.MathUtils.clamp(Math.round(state.travel * 4) - 1, 0, 3)); // cuadro de la parada más cercana
  };
  canvas.addEventListener('click', onClick);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('keydown', onKey);

  // Tamaño: lienzo 4:3 centrado en el hueco que dejan los controles; el tramo fijo dura exactamente 3550 px
  const ro = new ResizeObserver(() => {
    const w = stage.clientWidth, h = w / ASPECT;
    renderer.setSize(w, h, false);
    stickTop = Math.max(16, (scroller.clientHeight - actions.offsetHeight - 24 - h) / 2);
    stage.style.top = `${stickTop}px`;
    track.style.height = `${h + SCROLL}px`;
    ScrollTrigger.refresh(); dirty = true;
  });
  ro.observe(stage); ro.observe(scroller);

  return function destroy() {
    st.kill(); tl.kill(); insp?.kill(); gsap.ticker.remove(render); ro.disconnect();
    canvas.removeEventListener('click', onClick);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('keydown', onKey);
    scene.traverse(o => {
      o.geometry?.dispose();
      for (const m of [].concat(o.material || [])) { m.map?.dispose(); m.dispose(); }
    });
    walnut.dispose(); env.dispose(); pmrem.dispose();
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
