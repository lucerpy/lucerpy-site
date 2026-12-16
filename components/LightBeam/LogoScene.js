"use client";

/* Passeio 3D da Home, cenas 1 e 2 (tema claro, sem polir).
   1) Estúdio branco infinito: as letras da logo (desenho real, extrudado, uma peça por letra) em grafite,
      de pé. O ponto é uma bola lima com peso: cai, quica, rola, empurra as letras (elas balançam).
      Mouse/toque jogam a bola. Sombras macias no chão (chão só recebe sombra: o fundo é branco puro).
   2) Mergulho: com a rolagem a bola entra por dentro de uma letra e a câmera vai atrás.
   Lê --cena do #viagem (Farol). Sem props. */

import { useEffect, useRef } from "react";
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, AmbientLight, HemisphereLight, DirectionalLight, Mesh,
  MeshStandardMaterial, ShadowMaterial, SphereGeometry, PlaneGeometry, ExtrudeGeometry, Group,
  Vector3, Plane, Raycaster, Vector2, VSMShadowMap, Box3,
} from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

const BG = 0xffffff; // igual ao fundo da página
const LIME = 0xccec7b, GRAFITE = 0x20232d;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const easeIO = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

// espelhar em Y inverte o sentido dos triângulos: desfaz para a face da frente continuar para fora
function flipWinding(g) {
  for (const name of ["position", "normal", "uv"]) {
    const a = g.attributes[name];
    if (!a) continue;
    const n = a.itemSize, arr = a.array;
    for (let i = 0; i + 3 * n <= arr.length; i += 3 * n) {
      for (let k = 0; k < n; k++) { const t = arr[i + n + k]; arr[i + n + k] = arr[i + 2 * n + k]; arr[i + 2 * n + k] = t; }
    }
    a.needsUpdate = true;
  }
}
const polyArea = (pts) => { let a = 0; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; a += p.x * q.y - q.x * p.y; } return a / 2; };

export default function LogoScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const root = host.closest("#viagem"); // o Farol atualiza --cena (0 = cena 1, 1 = cena 2) a cada rolagem
    const readCena = () => { const v = parseFloat(root ? getComputedStyle(root).getPropertyValue("--cena") : "0"); return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0; };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
    const portrait = host.clientWidth / host.clientHeight < 0.8;
    const small = Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches;

    let renderer;
    try { renderer = new WebGLRenderer({ antialias: !small, powerPreference: "high-performance" }); } catch { return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 2 : 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = VSMShadowMap;
    const el = renderer.domElement;
    Object.assign(el.style, { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", opacity: 0, transition: "opacity .5s ease" });
    el.setAttribute("aria-hidden", "true");
    host.appendChild(el);

    const scene = new Scene();
    scene.background = new Color(BG);
    const camera = new PerspectiveCamera(40, 1, 0.1, 300);
    scene.add(new HemisphereLight(0xffffff, 0xdfe2e8, 1.25));
    const sun = new DirectionalLight(0xffffff, 2.4); // sombra macia, cai para a frente (chão visível)
    sun.position.set(-9, 17, -3); sun.target.position.set(0, 0, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2560, small ? 1024 : 2560);
    sun.shadow.radius = small ? 5 : 9; sun.shadow.blurSamples = small ? 8 : 16; sun.shadow.bias = -0.0004;
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 22, bottom: -22, near: 2, far: 60 });
    scene.add(sun, sun.target);
    const fill = new DirectionalLight(0xffffff, 0.9); fill.position.set(4, 6, 20); scene.add(fill);

    let alive = true, raf = 0, visible = true, ready = false;
    const world = {};
    const ball = { p: new Vector3(), v: new Vector3(), r: 0.5 };
    const ptr = { x: 0, y: 0, ndc: new Vector2(), at: -1e9, has: false, tap: false };
    let t0 = performance.now(), last = t0, scroll = 0, lastDraw = 0, lastKick = 0;
    const letters = []; // { mesh, bx, hw, a:{x,z}, w:{x,z} }

    const ballMesh = new Mesh(new SphereGeometry(1, 56, 40), new MeshStandardMaterial({ color: LIME, roughness: 0.32, metalness: 0 }));
    ballMesh.castShadow = true; ballMesh.receiveShadow = true;
    scene.add(ballMesh);

    const floor = new Mesh(new PlaneGeometry(600, 600), new ShadowMaterial({ color: 0x16181f, opacity: 0.3 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

    const build = async () => {
      const url = portrait ? "/logo/3d/stacked.svg" : "/logo/3d/wordmark.svg";
      const svg = await (await fetch(url)).text();
      if (!alive) return;
      const data = new SVGLoader().parse(svg);
      const shapes = SVGLoader.createShapes(data.paths[0]);
      const dotShapes = SVGLoader.createShapes(data.paths[1]);
      const bb = new Box3(), db = new Box3();
      for (const sh of shapes) for (const p of sh.getPoints(4)) bb.expandByPoint(new Vector3(p.x, p.y, 0));
      for (const sh of dotShapes) for (const p of sh.getPoints(4)) db.expandByPoint(new Vector3(p.x, p.y, 0));
      const WORLD_W = portrait ? 11 : 20, s = WORLD_W / (bb.max.x - bb.min.x);
      const dotCx = (db.min.x + db.max.x) / 2, dotR = (db.max.x - db.min.x) / 2;
      const x0 = (bb.min.x + bb.max.x) / 2, y0 = bb.min.y; // y do SVG cresce para baixo: min.y = topo
      const depth = 1.5;
      const mat = new MeshStandardMaterial({ color: GRAFITE, roughness: 0.42, metalness: 0.05 });
      const geos = shapes.map((sh) => {
        const g = new ExtrudeGeometry(sh, { depth: depth / s, bevelEnabled: true, bevelThickness: 2.5, bevelSize: 2.5, bevelSegments: 2, curveSegments: 6 });
        g.translate(-x0, -y0, 0); g.scale(s, -s, s); flipWinding(g); g.computeVertexNormals(); g.computeBoundingBox();
        return g;
      });
      const minY = Math.min(...geos.map((g) => g.boundingBox.min.y)); // pé do p/y: letras ficam de pé no chão
      const LB = new Box3();
      const grp = new Group(); scene.add(grp);
      geos.forEach((g, i) => {
        g.translate(0, -minY, 0);
        const b = g.boundingBox, bx = (b.min.x + b.max.x) / 2;
        g.translate(-bx, 0, 0); g.computeBoundingBox();
        const m = new Mesh(g, mat); m.position.x = bx; m.castShadow = true; m.receiveShadow = true;
        grp.add(m);
        letters.push({ mesh: m, bx, hw: (b.max.x - b.min.x) / 2, h: b.max.y - b.min.y, a: { x: 0, z: 0 }, w: { x: 0, z: 0 } });
        LB.expandByPoint(new Vector3(bx + b.min.x - bx, g.boundingBox.min.y, 0)); LB.expandByPoint(new Vector3(bx + (b.max.x - b.min.x) / 2, g.boundingBox.max.y, 0));
      });
      LB.min.x = Math.min(...letters.map((l) => l.bx - l.hw)); LB.max.x = Math.max(...letters.map((l) => l.bx + l.hw));
      // maior miolo (buraco): destino do mergulho
      let hole = { c: new Vector3(0, 3, depth / 2), a: 0 };
      shapes.forEach((sh, i) => sh.holes.forEach((h) => {
        const pts = h.getPoints(6), ar = Math.abs(polyArea(pts));
        if (ar > hole.a) {
          let cx = 0, cy = 0; for (const p of pts) { cx += p.x; cy += p.y; } cx /= pts.length; cy /= pts.length;
          hole = { c: new Vector3((cx - x0) * s, (-(cy - y0)) * s * -1 - 0, depth / 2), a: ar };
          hole.c.y = (cy - y0) * -s * -1; // ajustado abaixo
          hole.c.y = -(cy - y0) * s * -1;
          hole.letter = i;
        }
      }));
      // recalcula o centro do buraco no mundo (mesma transformação das letras)
      { const L = letters[hole.letter]; const sh = shapes[hole.letter]; let best = null, ba = 0;
        for (const h of sh.holes) { const ar = Math.abs(polyArea(h.getPoints(6))); if (ar > ba) { ba = ar; best = h; } }
        const pts = best.getPoints(6); let cx = 0, cy = 0; for (const p of pts) { cx += p.x; cy += p.y; } cx /= pts.length; cy /= pts.length;
        hole.c.set((cx - x0) * s, (y0 - cy) * s - minY, depth / 2); }
      ball.r = dotR * s;
      Object.assign(world, { depth, s, LB, WORLD_W, hole, home: new Vector3((dotCx - x0) * s, ball.r, depth + ball.r + (portrait ? 1.2 : 0.3)) });
      ball.p.set(world.home.x - 1.5, 24, world.home.z + 1);
      ready = true; fit(); el.style.opacity = 1;
    };

    const camStart = new Vector3(), lookStart = new Vector3(), camPos = new Vector3(), camLook = new Vector3();
    function fit() {
      if (!world.LB) return;
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      camera.aspect = w / h;
      const xMax = Math.max(world.LB.max.x, world.home.x + ball.r * 1.6), xMin = world.LB.min.x, xc = (xMin + xMax) / 2;
      const LBw = xMax - xMin, LBh = world.LB.max.y - world.LB.min.y;
      const vf = (camera.fov * Math.PI) / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
      const dist = Math.max((LBw * 1.03) / (2 * Math.tan(hf / 2)), (LBh * (portrait ? 1.08 : 0.5)) / (2 * Math.tan(vf / 2)));
      const cy = LBh / 2;
      camStart.set(xc, cy * 0.5, world.depth + dist); lookStart.set(xc, cy * 0.85, 0); // câmera baixa: letras parecem enormes
      camera.setViewOffset(w, h, 0, (portrait ? 0.1 : -0.2) * h, w, h);
      camera.updateProjectionMatrix();
    }
    const resize = () => { renderer.setSize(host.clientWidth || 1, host.clientHeight || 1, false); fit(); };

    const ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
    const A = new Vector3(), B = new Vector3();
    let rollFrom = null;

    const step = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const t = (now - t0) / 1000;
      scroll += ((still ? 0 : readCena()) - scroll) * (1 - Math.exp(-dt * 8));
      const r = ball.r;

      if (!still && scroll < 0.01) {
        ball.v.y -= 36 * dt;
        ground.constant = -r;
        if (ptr.has) {
          ray.setFromCamera(ptr.ndc, camera);
          if (ray.ray.intersectPlane(ground, hit)) {
            A.set(ball.p.x - hit.x, 0, ball.p.z - hit.z); const d = A.length();
            if (ptr.tap) { // toque/clique: joga a bola para longe do ponto tocado
              if (d < 6) { A.normalize(); ball.v.x += A.x * 13; ball.v.z += A.z * 13; ball.v.y += 8; }
              ptr.tap = false;
            } else if (d < 3.2 && d > 0.001 && now - ptr.at < 3000) { A.multiplyScalar(1 / d); ball.v.addScaledVector(A, 55 * (1 - d / 3.2) * dt); }
          }
        }
        ptr.tap = false;
        const onFloor = ball.p.y <= r + 0.02;
        if (onFloor && t > 3 && now - ptr.at > 5000 && now - lastKick > 5500 && Math.hypot(ball.v.x, ball.v.z) < 1.2) { // sem mouse: dá um pulinho de vez em quando
          lastKick = now; ball.v.y = 8; ball.v.x += (Math.random() - 0.5) * 7; ball.v.z += (Math.random() - 0.5) * 2;
        }
        if (onFloor && ptr.has === false && now - lastKick > 2500 && t > 4) { ball.v.x += (world.home.x - ball.p.x) * 0.5 * dt; ball.v.z += (world.home.z - ball.p.z) * 0.8 * dt; }
        ball.p.addScaledVector(ball.v, dt);
        if (ball.p.y < r) { ball.p.y = r; if (ball.v.y < -1) ball.v.y *= -0.58; else ball.v.y = 0; }
        if (ball.p.y <= r + 0.02) { const f = Math.exp(-dt * 0.9); ball.v.x *= f; ball.v.z *= f; }
        const zmin = world.depth + r, zmax = world.depth + r + (portrait ? 2.2 : 1.1);
        if (ball.p.z < zmin) { // bateu na frente das letras: empurra a letra e volta
          if (ball.v.z < -0.5) for (const L of letters) if (Math.abs(ball.p.x - L.bx) < L.hw + r * 0.6) L.w.x += ball.v.z * 0.05; // tomba para trás
          ball.p.z = zmin; ball.v.z = Math.abs(ball.v.z) * 0.45;
        }
        if (ball.p.z > zmax) { ball.p.z = zmax; ball.v.z = -Math.abs(ball.v.z) * 0.5; }
        const xa = world.LB.min.x + 1, xb = world.home.x + r * 0.5; // fica dentro do quadro
        if (ball.p.x > xb) { ball.p.x = xb; ball.v.x *= -0.5; } if (ball.p.x < xa) { ball.p.x = xa; ball.v.x *= -0.5; }
        // rolar junto às letras: balança a letra mais próxima conforme a velocidade lateral
        if (ball.p.z < world.depth + r * 2.2) for (const L of letters) if (Math.abs(ball.p.x - L.bx) < L.hw + r) L.w.z -= ball.v.x * 0.03 * (dt * 60);
        rollFrom = null;
      } else if (!still) {
        if (!rollFrom) rollFrom = ball.p.clone();
        const h = world.hole, a = easeIO(scroll / 0.5), b = easeIO((scroll - 0.5) / 0.5);
        A.set(h.c.x, r, world.depth + 1.6); B.copy(h.c);
        ball.p.copy(rollFrom).lerp(A, a).lerp(B, b); ball.v.set(0, 0, 0);
      }
      if (still) ball.p.set(world.home.x, r, world.home.z);

      // letras: mola amortecida (balançam e voltam para em pé)
      for (const L of letters) {
        for (const k of ["x", "z"]) { L.w[k] += -L.a[k] * 26 * dt - L.w[k] * 3.2 * dt; L.a[k] += L.w[k] * dt; L.a[k] = clamp(L.a[k], -0.16, 0.16); }
        L.mesh.rotation.x = L.a.x; L.mesh.rotation.z = L.a.z;
      }
      ballMesh.position.copy(ball.p); ballMesh.scale.setScalar(r);
      const sp = Math.hypot(ball.v.x, ball.v.z); // rola de verdade (a bola é lisa, o rolo aparece na sombra e no brilho)
      if (sp > 0.01) { ballMesh.rotation.z -= (ball.v.x * dt) / r; ballMesh.rotation.x += (ball.v.z * dt) / r; }

      // câmera
      camPos.copy(camStart); camLook.copy(lookStart);
      if (!still && scroll > 0) {
        const h = world.hole, c1 = easeIO(scroll / 0.55), c2 = easeIO((scroll - 0.55) / 0.45);
        A.set(h.c.x * 0.9 + camStart.x * 0.1, h.c.y + 0.3, world.depth + 6);
        camPos.lerp(A, c1); camPos.lerp(B.set(h.c.x, h.c.y, -1.5), c2);
        camLook.lerp(A.set(h.c.x, h.c.y, 0), c1).lerp(B.set(h.c.x, h.c.y, -30), c2);
      }
      if (!still) { camPos.x += ptr.x * -0.4; camPos.y += ptr.y * 0.25; }
      camera.position.copy(camPos); camera.lookAt(camLook);
      renderer.render(scene, camera);
    };

    const loop = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw >= (small ? 33 : 0)) { lastDraw = now; step(now); }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { last = performance.now(); if (ready && !raf && !still) raf = requestAnimationFrame(loop); };

    const onPtr = (e) => {
      const r = host.getBoundingClientRect();
      ptr.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      ptr.x = ptr.ndc.x; ptr.y = ptr.ndc.y; ptr.at = performance.now(); ptr.has = true;
      if (e.type === "pointerdown") ptr.tap = true;
    };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    io.observe(host);
    const ro = new ResizeObserver(resize); ro.observe(host);
    addEventListener("pointermove", onPtr, { passive: true });
    addEventListener("pointerdown", onPtr, { passive: true });
    document.addEventListener("visibilitychange", start);
    resize();
    build().then(() => {
      if (!alive) return;
      t0 = performance.now(); last = t0;
      if (still) step(performance.now()); else start();
    });

    return () => {
      alive = false; cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onPtr); removeEventListener("pointerdown", onPtr);
      document.removeEventListener("visibilitychange", start);
      el.remove();
      scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => x.dispose()); });
      renderer.dispose();
    };
  }, []);

  return <div ref={hostRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background: "#ffffff" }} />;
}
