"use client";

/* Passeio 3D da Home, cenas 1 e 2 (tema claro, sem polir).
   1) Estúdio branco infinito: as letras da logo (desenho real, extrudado, uma peça por letra) em grafite,
      de pé. O ponto é uma bola lima com peso: cai, quica, rola, empurra as letras (elas balançam).
      Mouse/toque jogam a bola. Sombras macias no chão (chão só recebe sombra: o fundo é branco puro).
   2) Mergulho: com a rolagem a bola entra por dentro de uma letra e a câmera vai atrás.
   Lê --cena do #viagem (Farol). Sem props. */

import { useEffect, useRef } from "react";
import {
  SpotLight, WebGLRenderer, Scene, PerspectiveCamera, Color, AmbientLight, HemisphereLight, DirectionalLight, Mesh,
  MeshStandardMaterial, ShadowMaterial, SphereGeometry, PlaneGeometry, ExtrudeGeometry, Group,
  Vector3, Plane, Raycaster, Vector2, VSMShadowMap, Box3, MeshPhysicalMaterial, MeshBasicMaterial, BoxGeometry,
  Shape, Path, ShapeGeometry, PMREMGenerator, Texture, SRGBColorSpace,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { fitLoopTol } from "./fitCurve";
import { createScenes35, INICIO_CENA3 } from "./scenes35";

const BG = 0xffffff; // igual ao fundo da página
const LIME = 0xccec7b, GRAFITE = 0x0e1015;
// contorno do SVG tem poucos pontos: reamostra (segmentos curtos) e suaviza, mantendo as quinas de verdade
function smoothPts(pts, seg = 8, iters = 2) {
  pts = pts.map((p) => p.clone());
  if (pts.length > 2 && pts[0].distanceTo(pts[pts.length - 1]) < 1e-3) pts.pop();
  for (let pass = 0; pass < 3; pass++) { // pontos colados e espinhos (volta de ~180 graus) do traçado viram ruído: sai tudo
    const keep = [];
    for (let i = 0; i < pts.length; i++) {
      const a = keep.length ? keep[keep.length - 1] : pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
      if (a.distanceTo(b) < 2.5) continue;
      const v1 = b.clone().sub(a), v2 = c.clone().sub(b), l = v1.length() * v2.length();
      if (l > 0 && Math.acos(clamp(v1.dot(v2) / l, -1, 1)) > 2.4) continue;
      keep.push(b);
    }
    if (keep.length < 3) break; pts = keep;
  }
  for (let pass = 0; pass < 3; pass++) { // trecho reto com um vértice fora do alinhamento (ruído do traçado): sai
    const keep = [];
    for (let i = 0; i < pts.length; i++) {
      const a = keep.length ? keep[keep.length - 1] : pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length];
      const ac = c.clone().sub(a), L = ac.length();
      if (L > 0 && a.distanceTo(b) > 12 && b.distanceTo(c) > 12 && Math.abs(ac.x * (b.y - a.y) - ac.y * (b.x - a.x)) / L < 3.2) continue;
      keep.push(b);
    }
    if (keep.length < 3) break; pts = keep;
  }
  const n = pts.length, corner = [];
  for (let i = 0; i < n; i++) {
    const a = pts[(i + n - 1) % n], b = pts[i], c = pts[(i + 1) % n];
    const v1 = b.clone().sub(a), v2 = c.clone().sub(b), l = v1.length() * v2.length();
    corner.push(l > 0 && Math.acos(clamp(v1.dot(v2) / l, -1, 1)) > 0.55);
  }
  let out = [], fl = [];
  for (let i = 0; i < n; i++) {
    const a = pts[i], b = pts[(i + 1) % n], k = Math.max(1, Math.ceil(a.distanceTo(b) / seg));
    for (let j = 0; j < k; j++) { out.push(a.clone().lerp(b, j / k)); fl.push(j === 0 && corner[i]); }
  }
  for (let it = 0; it < iters; it++) {
    const m = out.length, nx = out.map((p, i) => fl[i] ? p : out[(i + m - 1) % m].clone().multiplyScalar(0.25).addScaledVector(p, 0.5).addScaledVector(out[(i + 1) % m], 0.25));
    out = nx;
  }
  return out;
}
const A_ = new Vector3(), B_ = new Vector3(), C_ = new Vector3();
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
    const rawCena = () => { const v = parseFloat(root ? getComputedStyle(root).getPropertyValue("--cena") : "0"); return Number.isFinite(v) ? v : 0; };
    const readCena = () => { const v = parseFloat(root ? getComputedStyle(root).getPropertyValue("--cena") : "0"); return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0; };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || location.search.includes("still");
    const portrait = host.clientWidth / host.clientHeight < 0.8;
    const small = Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches;

    let renderer;
    const falhou = () => host.dispatchEvent(new CustomEvent("lucerpy:3d-falhou", { bubbles: true })); // a página volta para as faixas
    try { renderer = new WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); } catch { falhou(); return; }
    renderer.setPixelRatio(small ? Math.min(devicePixelRatio || 1, 1.5) : Math.min(Math.max(devicePixelRatio || 1, 1.5), 2)); // celular até 1,5 (memória); desktop nunca abaixo de 1,5 (serrilhado)
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = VSMShadowMap;
    const el = renderer.domElement;
    Object.assign(el.style, { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", opacity: 0, transition: "opacity .5s ease" });
    el.setAttribute("aria-hidden", "true");
    host.appendChild(el);

    const scene = new Scene();
    scene.background = new Color(BG);
    const baseFov = portrait ? 28 : 16; // lente longa: a bola não estica nas bordas
    const camera = new PerspectiveCamera(baseFov, 1, 0.1, 300);
    { const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.16; pm.dispose(); } // reflexo de estúdio
    scene.add(new HemisphereLight(0xffffff, 0xdfe2e8, 0.22));
    const sun = new DirectionalLight(0xffffff, 1.9); // sombra macia, cai para a frente (chão visível)
    sun.position.set(-9, 17, -3); sun.target.position.set(0, 0, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 512 : 2560, small ? 512 : 2560);
    sun.shadow.radius = small ? 5 : 9; sun.shadow.blurSamples = small ? 8 : 16; sun.shadow.bias = -0.0004;
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 22, bottom: -22, near: 2, far: 60 });
    scene.add(sun, sun.target);
    const glint = new SpotLight(0xffffff, 0, 0, 0.55, 1, 2); // reflexo largo e macio que varre as letras
    glint.position.set(-10, 8, 30); glint.target.position.set(0, 3, 0); scene.add(glint, glint.target);
    const fill = new DirectionalLight(0xffffff, 0.12); fill.position.set(4, 6, 20); scene.add(fill);

    let alive = true, raf = 0, visible = true, ready = false, morto = false;
    const world = {};
    let s35 = null, c35 = 0; // cenas 3+: só existem quando a página tem mais de duas cenas
    const ball = { p: new Vector3(), v: new Vector3(), r: 0.5 };
    const ptr = { x: 0, y: 0, ndc: new Vector2(), at: -1e9, has: false, tap: false };
    let t0 = performance.now(), last = t0, scroll = 0, lastDraw = 0, lastKick = 0;
    const letters = []; // { mesh, bx, hw, a:{x,z}, w:{x,z} }

    const ballMesh = new Mesh(new SphereGeometry(1, 56, 40), new MeshStandardMaterial({ color: 0xccec7b, roughness: 0.45, metalness: 0, emissive: 0xccec7b, emissiveIntensity: 0.55 }));
    ballMesh.castShadow = true; ballMesh.receiveShadow = true;
    scene.add(ballMesh);


    const build = async () => {
      const url = portrait ? "/logo/3d/stacked.svg" : "/logo/3d/wordmark.svg";
      const svg = await (await fetch(url)).text();
      if (!alive) return;
      const data = new SVGLoader().parse(svg);
      const shapes = SVGLoader.createShapes(data.paths[0]).map((sh) => {
        // vetor oficial é facetado: curvas de Bézier ajustadas aos pontos, só as quinas reais ficam; desvio máx. 0,5% da altura da letra
        const raw = sh.getPoints(6), ys = raw.map((p) => p.y), tol = 0.005 * (Math.max(...ys) - Math.min(...ys));
        const toV = (r) => r.points.map((p) => new Vector2(p.x, p.y));
        const o = new Shape(toV(fitLoopTol(raw, tol)));
        o.holes = sh.holes.map((h) => new Path(toV(fitLoopTol(h.getPoints(6), tol))));
        return o;
      });
      const dotShapes = SVGLoader.createShapes(data.paths[1]);
      const bb = new Box3(), db = new Box3();
      for (const sh of shapes) for (const p of sh.getPoints(4)) bb.expandByPoint(new Vector3(p.x, p.y, 0));
      for (const sh of dotShapes) for (const p of sh.getPoints(4)) db.expandByPoint(new Vector3(p.x, p.y, 0));
      const WORLD_W = portrait ? 11 : 20, s = WORLD_W / (bb.max.x - bb.min.x);
      const dotCx = (db.min.x + db.max.x) / 2, dotR = (db.max.x - db.min.x) / 2;
      const x0 = (bb.min.x + bb.max.x) / 2, y0 = bb.min.y; // y do SVG cresce para baixo: min.y = topo
      const depth = 0.75;
      const mat = small
        ? new MeshStandardMaterial({ color: GRAFITE, roughness: 0.5, metalness: 0.1, envMapIntensity: 0.04 })
        : new MeshPhysicalMaterial({ color: GRAFITE, roughness: 0.55, metalness: 0.1, clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 1 }); // grafite acetinado
      const geos = shapes.map((sh) => {
        const g = new ExtrudeGeometry(sh, { depth: depth / s, bevelEnabled: true, bevelThickness: 4, bevelSize: 2.5, bevelSegments: 6, curveSegments: 10 });
        g.translate(-x0, -y0, 0); g.scale(s, -s, s); flipWinding(g);
        const g2 = toCreasedNormals(g, 0.75); g.dispose();
        { // as tampas (frente e trás) ficam planas: sem isso a normal do bisel borra a tampa
          const P = g2.attributes.position, N = g2.attributes.normal;
          for (let i = 0; i + 2 < P.count; i += 3) {
            A_.fromBufferAttribute(P, i); B_.fromBufferAttribute(P, i + 1); C_.fromBufferAttribute(P, i + 2);
            B_.sub(A_); C_.sub(A_); B_.cross(C_).normalize();
            if (Math.abs(B_.z) > 0.9995) for (let k = 0; k < 3; k++) N.setXYZ(i + k, 0, 0, Math.sign(B_.z));
          }
          for (let i = 0; i < N.count; i++) { // bisel: normal quase de frente, para ter a cor da face (sem contorno escuro)
            const nz = N.getZ(i); if (Math.abs(nz) > 0.12 && Math.abs(nz) < 0.9995) { A_.set(N.getX(i) * 0.3, N.getY(i) * 0.3, nz).normalize(); N.setXYZ(i, A_.x, A_.y, A_.z); }
          }
          N.needsUpdate = true;
        }
        g2.computeBoundingBox(); // curvas lisas, quinas firmes
        return g2;
      });
      const mins = geos.map((g) => g.boundingBox.min.y).sort((a, b) => a - b);
      const minY = portrait ? mins[0] : mins[Math.floor(mins.length / 2)]; // linha de base: as letras pisam no chão (y=0); p e y descem por um recorte
      const LB = new Box3();
      const grp = new Group(); scene.add(grp);
      // posição de cada letra na sua linha (celular: 3 linhas; PC: 1) para abrir o espaço entre letras
      const cyv = geos.map((g) => (g.boundingBox.min.y + g.boundingBox.max.y) / 2);
      const rowOf = geos.map(() => 0);
      if (portrait) { const so = cyv.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); const gaps = so.slice(1).map((e, k) => [so[k][0] - e[0], k]).sort((a, b) => b[0] - a[0]).slice(0, 2).map((e) => e[1]).sort((a, b) => a - b);
        so.forEach(([, i], k) => { rowOf[i] = gaps.filter((g) => g < k).length; }); }
      // espaço óptico igual entre letras: mede o vão real (por faixa de altura) e leva todos ao mesmo valor
      const NB = 40, gy0 = Math.min(...geos.map((g) => g.boundingBox.min.y)), gy1 = Math.max(...geos.map((g) => g.boundingBox.max.y));
      const prof = geos.map((g) => { const L = new Array(NB).fill(1e9), R = new Array(NB).fill(-1e9), P = g.attributes.position;
        for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), bi = Math.min(NB - 1, Math.max(0, Math.floor(((y - gy0) / (gy1 - gy0)) * NB))); if (x < L[bi]) L[bi] = x; if (x > R[bi]) R[bi] = x; }
        return { L, R }; });
      const medH = geos.map((g) => g.boundingBox.max.y - g.boundingBox.min.y).sort((a, b) => a - b)[Math.floor(geos.length / 2)];
      const TARGET = medH * (portrait ? 0.06 : 0.075);
      const offs = geos.map(() => 0);
      for (let row = 0; row < 3; row++) {
        const ord = geos.map((g, i) => i).filter((i) => rowOf[i] === row).sort((a, b) => geos[a].boundingBox.min.x - geos[b].boundingBox.min.x);
        for (let k = 1; k < ord.length; k++) {
          const a = ord[k - 1], b = ord[k]; let gap = 1e9;
          for (let bi = 0; bi < NB; bi++) if (prof[a].R[bi] > -1e8 && prof[b].L[bi] < 1e8) gap = Math.min(gap, prof[b].L[bi] - prof[a].R[bi]);
          if (gap > 1e8) gap = geos[b].boundingBox.min.x - geos[a].boundingBox.max.x;
          offs[b] = offs[a] + (TARGET - gap);
        }
      }
      const order = { indexOf: (i) => offs[i] };
      const GAP = 1;
      geos.forEach((g, i) => {
        g.translate(0, -minY, 0);
        const b = g.boundingBox, off = order.indexOf(i) * GAP, bx = (b.min.x + b.max.x) / 2 + off;
        g.translate(-(bx - off), 0, 0); g.computeBoundingBox();
        const m = new Mesh(g, mat); m.position.x = bx; m.castShadow = true; m.receiveShadow = true;
        grp.add(m);
        letters.push({ mesh: m, bx, hw: (b.max.x - b.min.x) / 2, h: b.max.y - b.min.y, off, below: !portrait && b.min.y < -0.3, a: { x: 0, z: 0 }, w: { x: 0, z: 0 }, fall: null, cool: 0 });
        LB.expandByPoint(new Vector3(0, g.boundingBox.min.y, 0)); LB.expandByPoint(new Vector3(0, g.boundingBox.max.y, 0));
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
        hole.c.set((cx - x0) * s + L.off, (y0 - cy) * s - minY, depth / 2); }
      ball.r = dotR * s * 1.2;
      Object.assign(world, { depth, s, LB, WORLD_W, hole, home: new Vector3(Math.max(0, (() => { const lo = Math.min(...cyv), hi = Math.max(...cyv); return Math.max(...letters.filter((l, i) => cyv[i] < lo + (hi - lo) / 6).map((l) => l.bx + l.hw)); })() + ball.r * 1.2), ball.r, depth + ball.r + (portrait ? 1.0 : 0.2)) });
      ball.p.set(world.home.x - 0.4, 22, world.home.z);
      // chão: tampa invisível que esconde o que passa de y=0, com um recorte onde p e y descem; plano de sombra igual
      { const big = new Shape(); big.moveTo(-300, -300); big.lineTo(300, -300); big.lineTo(300, 300); big.lineTo(-300, 300); big.closePath();
        for (const L of letters) if (L.below) { const x1 = L.bx - L.hw - 0.2, x2 = L.bx + L.hw + 0.2, z1 = -(depth + 0.5), z2 = 0.5; // y da forma vira -z
          const h = new Path(); h.moveTo(x1, z1); h.lineTo(x1, z2); h.lineTo(x2, z2); h.lineTo(x2, z1); h.closePath(); big.holes.push(h); }
        const fg = new ShapeGeometry(big);
        const cap = new Mesh(fg, new MeshBasicMaterial({ colorWrite: false })); world.cap = cap; cap.rotation.x = -Math.PI / 2; cap.renderOrder = -2; scene.add(cap);
        const sh = new Mesh(fg, new ShadowMaterial({ color: 0x16181f, opacity: 0.3 })); world.sh = sh; sh.rotation.x = -Math.PI / 2; sh.position.y = 0.004; sh.receiveShadow = true; scene.add(sh); }
      // primeira tela de cliente, de pé atrás das letras: aparece na saída do mergulho
      if (!root?.querySelector("[data-itens]")) { const sw = portrait ? 2.2 : 8, sh2 = sw / 1.6, sz = portrait ? -8 : -10;
        const dark = new MeshStandardMaterial({ color: GRAFITE, roughness: 0.5 });
        const front = new MeshBasicMaterial({ color: 0xffffff });
        const scr = new Mesh(new BoxGeometry(sw, sh2, 0.25), [dark, dark, dark, dark, front, dark]);
        scr.position.set(hole.c.x, sh2 / 2, sz); scr.castShadow = true; scr.visible = false; scene.add(scr);
        world.scr = { mesh: scr, front, sw, sh: sh2, sz, ok: false };
        const im = new Image(); im.onload = () => { if (!alive) return; const t = new Texture(im); t.colorSpace = SRGBColorSpace; t.needsUpdate = true; front.map = t; front.needsUpdate = true; world.scr.ok = true; };
        im.src = "/cases/cavent/tela1.jpeg"; }
      ready = true; fit(); el.style.opacity = 1;
    };

    const camStart = new Vector3(), lookStart = new Vector3(), camPos = new Vector3(), camLook = new Vector3();
    let frameN = 0, vo = { x: 0, y: 0 }, voK = 1, lastRect = "";
    const areaRect = () => {
      const e = document.querySelector("[data-area-palavra]"); if (!e) return null;
      const hr = host.getBoundingClientRect(), r = e.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return null;
      let bottom = r.bottom;
      const bn = document.querySelector("#stcm-banner"); // aviso de cookies: a palavra (pés e bola) fica acima dele
      if (bn) { const b = bn.getBoundingClientRect(); if (b.height > 20 && b.top > r.top + 120 && b.top < bottom) bottom = b.top - 14; }
      return { x: r.left - hr.left, y: r.top - hr.top, w: r.width, h: bottom - r.top };
    };
    function fit() {
      if (!world.LB) return;
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      camera.fov = baseFov; camera.aspect = w / h;
      const xMax = Math.max(world.LB.max.x, world.home.x + ball.r * 1.05), xMin = world.LB.min.x, xc = (xMin + xMax) / 2;
      const vf = (camera.fov * Math.PI) / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
      const Wb = xMax - xMin, y0b = world.LB.min.y, y1b = world.LB.max.y, Hb = y1b - y0b, yc = (y0b + y1b) / 2;
      const R = areaRect(); lastRect = R ? `${R.x|0},${R.y|0},${R.w|0},${R.h|0}` : "";
      let dist, tx, ty;
      if (R) { // a palavra mora só no retângulo [data-area-palavra]
        const pxw = Math.min(R.w / Wb, R.h / Hb); // pixels por unidade do mundo
        dist = (h / pxw) / (2 * Math.tan(vf / 2));
        tx = R.x + R.w / 2; ty = portrait ? R.y + R.h / 2 : R.y + R.h - (Hb * pxw) / 2;
      } else {
        const gut = portrait ? 0.03 * w : Math.max(24, Math.min(w * 0.05, 200));
        dist = ((Wb * w) / (w - 2 * gut)) / (2 * Math.tan(hf / 2));
        tx = w / 2; ty = h - 34 - (Hb * (w - 2 * gut)) / Wb / 2;
      }
      camStart.set(xc, yc, world.depth + dist); lookStart.set(xc, yc, 0); // de frente, lente longa
      vo = { x: w / 2 - tx, y: h / 2 - ty }; voK = 1;
      camera.setViewOffset(w, h, vo.x, vo.y, w, h);
      camera.updateProjectionMatrix();
    }
    const resize = () => { renderer.setSize(host.clientWidth || 1, host.clientHeight || 1, false); fit(); };

    const ray = new Raycaster(), ground = new Plane(new Vector3(0, 1, 0), 0), hit = new Vector3();
    const A = new Vector3(), B = new Vector3();
    let rollFrom = null, ballScale = 1;
    const dot = () => document.querySelector("[data-ponto-final]");
    function scene2Ball() {
      const d = dot(), hr = host.getBoundingClientRect();
      if (!d) { ballScale = 0; return; }
      const q = d.getBoundingClientRect(), e = easeIO((scroll - 0.6) / 0.4);
      const fs = parseFloat(getComputedStyle(d).fontSize) || q.height, rr0 = fs * 0.09;
      const base = q.top + (q.height - 1.26 * fs) / 2 + fs; // linha de base da frase (Outfit: ascendente 1,0 em, descendente 0,26 em)
      const cx = q.left + q.width / 2 - hr.left, cy = base - rr0 - hr.top; // bola encostada na linha de base, no lugar do ponto
      const sx = 1.15 * hr.width, sy = cy;
      const px = sx + (cx - sx) * e, py = sy + (cy - sy) * e;
      const dd = 7, wpp = (2 * dd * Math.tan((camera.fov * Math.PI) / 360)) / hr.height; // metros por pixel a essa distância
      const rr = Math.max(0.05, rr0) * wpp;
      A.set((px / hr.width) * 2 - 1, -((py / hr.height) * 2 - 1), 0.5).unproject(camera);
      B.copy(A).sub(camera.position).normalize();
      const prev = ball.p.clone(); ball.p.copy(camera.position).addScaledVector(B, dd);
      ballScale = rr / ball.r; ball.v.set(0, 0, 0);
      ballMesh.rotation.z -= (ball.p.x - prev.x) / Math.max(rr, 0.01);
    }

    const step = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      const t = (now - t0) / 1000;
      scroll += ((still ? 0 : readCena()) - scroll) * (1 - Math.exp(-dt * 8));
      const r = ball.r;
      if (!still && root) {
        const raw = rawCena();
        if (!s35 && ready && raw > 0.6 && root.querySelector("[data-itens]")) s35 = createScenes35({ renderer, host, root, small });
        if (s35 && raw >= INICIO_CENA3) {
          if (c35 < INICIO_CENA3) { sun.shadow.map?.dispose(); sun.shadow.map = null; sun.shadow.mapPass?.dispose(); sun.shadow.mapPass = null; } // a sombra da abertura sai da memória
          c35 = c35 >= INICIO_CENA3 ? c35 + (raw - c35) * (1 - Math.exp(-dt * 10)) : raw; // troca seca
          if (raw > 3.9) { s35.soltar(); renderer.setClearColor(0xccec7b); renderer.clear(); return; } // a cena final é HTML opaco
          s35.render(c35, dt); return;
        }
        if (s35 && c35 >= INICIO_CENA3) s35.soltar();
        c35 = raw;
      }
      if (world.LB && (++frameN & 7) === 0) { const R = areaRect(), k = R ? `${R.x|0},${R.y|0},${R.w|0},${R.h|0}` : ""; if (k !== lastRect) fit(); }
      { const k = 1 - clamp(scroll / 0.3); if (Math.abs(k - voK) > 0.002) { voK = k; camera.setViewOffset(host.clientWidth, host.clientHeight, vo.x * k, vo.y * k, host.clientWidth, host.clientHeight); camera.updateProjectionMatrix(); } }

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
        if (onFloor && t > 3 && now - ptr.at > 6000 && now - lastKick > 6000 && Math.hypot(ball.v.x, ball.v.z) < 0.6) { // parada: um pulinho no lugar de vez em quando
          lastKick = now; ball.v.y = 6;
        }
        // depois de ~1,2 s sem ninguém mexer, ela volta ao lugar do ponto (à direita do y) e descansa
        if (now - ptr.at > 1200 && now - lastKick > 700 && t > 1.2) {
          if (onFloor) {
            ball.v.x += (world.home.x - ball.p.x) * 14 * dt; ball.v.z += (world.home.z - ball.p.z) * 14 * dt;
            const f = Math.exp(-dt * 5); ball.v.x *= f; ball.v.z *= f;
            if (Math.hypot(ball.p.x - world.home.x, ball.p.z - world.home.z) < 0.04 && Math.hypot(ball.v.x, ball.v.z) < 0.25) { ball.p.x = world.home.x; ball.p.z = world.home.z; ball.v.x = ball.v.z = 0; }
          } else { ball.v.x += (world.home.x - ball.p.x) * 3 * dt; ball.v.z += (world.home.z - ball.p.z) * 3 * dt; }
        }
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
        // encosta na letra: devagar só balança; rápido derruba (cai, fica um instante e levanta sozinha em ~2 s)
        if (ball.p.z < world.depth + r * 2.2) for (const L of letters) if (Math.abs(ball.p.x - L.bx) < L.hw + r * 0.7) {
          const sp = Math.hypot(ball.v.x, ball.v.z);
          if (!L.fall && L.cool <= 0 && sp > 6) {
            const back = Math.abs(ball.v.z) > Math.abs(ball.v.x) && ball.v.z < 0;
            L.fall = { t: 0, k: back ? "x" : "z", dir: back ? -1 : ball.v.x > 0 ? -1 : 1 };
            ball.v.x *= -0.35;
          } else if (!L.fall) L.w.z -= ball.v.x * 0.03 * (dt * 60);
        }
        rollFrom = null;
      } else if (!still) {
        if (!rollFrom) rollFrom = ball.p.clone();
        const h = world.hole, a = easeIO(scroll / 0.3), b = easeIO((scroll - 0.3) / 0.25);
        A.set(h.c.x, r, world.depth + 1.6); B.copy(h.c);
        ball.p.copy(rollFrom).lerp(A, a).lerp(B, b); ball.v.set(0, 0, 0);
        ballScale = scroll < 0.55 ? 1 - 0.9 * b : 0;
        if (scroll > 0.6) scene2Ball(); // cena 2: a bola rola pela frase e para no ponto final
      }
      if (still) ball.p.set(world.home.x, r, world.home.z);

      // letras: mola amortecida (balançam e voltam para em pé)
      for (const L of letters) {
        L.cool -= dt;
        if (L.fall) {
          const f = L.fall; f.t += dt; const A0 = 1.25 * f.dir;
          const ang = f.t < 0.35 ? A0 * Math.pow(f.t / 0.35, 2) : f.t < 1.0 ? A0 : A0 * (1 - easeIO((f.t - 1) / 1.2));
          L.a.x = L.a.z = 0; L.w.x = L.w.z = 0; L.a[f.k] = ang;
          if (f.t >= 2.2) { L.fall = null; L.a.x = L.a.z = 0; L.cool = 2; }
          L.mesh.rotation.x = L.a.x; L.mesh.rotation.z = L.a.z; continue;
        }
        for (const k of ["x", "z"]) { L.w[k] += -L.a[k] * 26 * dt - L.w[k] * 3.2 * dt; L.a[k] += L.w[k] * dt; L.a[k] = clamp(L.a[k], -0.16, 0.16); }
        L.mesh.rotation.x = L.a.x; L.mesh.rotation.z = L.a.z;
      }
      { const k = (now - t0) / 1000; glint.intensity = still ? 0 : 520 * (scroll < 0.3 ? 1 : 0); glint.position.x = (world.LB ? (world.LB.min.x + world.LB.max.x) / 2 : 0) + Math.sin(k * 0.45) * 12; glint.target.position.x = glint.position.x * 0.4; }
      ballMesh.castShadow = scroll < 0.3; if (world.cap) world.cap.visible = scroll < 0.5; // a tampa do chão corta o que passa de y=0: na cena 2 ela cortaria a bola ao meio
      if (world.sh) world.sh.visible = scroll < 0.5 || (world.scr && world.scr.mesh.visible);
      ballMesh.position.copy(ball.p); ballMesh.scale.setScalar(Math.max(0.0001, r * (scroll < 0.01 || still ? 1 : ballScale)));
      const sp = Math.hypot(ball.v.x, ball.v.z); // rola de verdade (a bola é lisa, o rolo aparece na sombra e no brilho)
      if (sp > 0.01) { ballMesh.rotation.z -= (ball.v.x * dt) / r; ballMesh.rotation.x += (ball.v.z * dt) / r; }

      // câmera
      camPos.copy(camStart); camLook.copy(lookStart);
      let fov = baseFov;
      if (!still && scroll > 0) {
        // celular: não atravessa a letra (a janela estreita virava um paredão grafite); chega perto com branco em volta até o corte para a frase
        const h = world.hole, sc = world.scr, c1 = easeIO(scroll / (portrait ? 0.58 : 0.45)), c2 = portrait ? (rawCena() >= 0.6 ? 1 : 0) : easeIO((scroll - 0.45) / 0.3), c3 = sc ? easeIO((scroll - 0.75) / 0.25) : 0; // sem a tela solta quando há cenas 3+
        A.set(h.c.x * 0.9 + camStart.x * 0.1, h.c.y + 0.3, world.depth + (portrait ? 24 : 6));
        camPos.lerp(A, c1); camPos.lerp(B.set(h.c.x, h.c.y, -1.5), c2);
        camLook.lerp(A.set(h.c.x, h.c.y, 0), c1).lerp(B.set(h.c.x, h.c.y, -30), c2);
        // saída: a câmera atravessa a letra e vê a primeira tela de cliente de pé no estúdio
        camPos.lerp(B.set(h.c.x, portrait ? 1.6 : 2.6, -2.5), c3);
        if (sc) camLook.lerp(A.set(h.c.x, sc.sh * 0.55, sc.sz), c3);
        fov = baseFov + (portrait ? 21 : 18) * c3;
        if (sc) sc.mesh.visible = sc.ok && rawCena() > 1.35; // só entra depois que a frase da cena 2 sai
      } else if (world.scr) world.scr.mesh.visible = false;
      if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
      if (!still) { camPos.x += ptr.x * -0.4; camPos.y += ptr.y * 0.25; }
      camera.position.copy(camPos); camera.lookAt(camLook);
      renderer.render(scene, camera);
    };

    const loop = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw >= (small ? 33 : 0)) {
        lastDraw = now;
        try { step(now); } catch (e) { console.warn("3D:", e); morto = true; falhou(); return; }
      }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { last = performance.now(); if (ready && !raf && !still && !morto) raf = requestAnimationFrame(loop); };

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
    }).catch((e) => { if (alive) { console.warn("3D:", e); morto = true; falhou(); } });

    return () => {
      alive = false; cancelAnimationFrame(raf); s35?.dispose();
      io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onPtr); removeEventListener("pointerdown", onPtr);
      document.removeEventListener("visibilitychange", start);
      el.remove();
      scene.traverse((o) => { o.geometry?.dispose?.(); o.shadow?.dispose?.(); const m = o.material; (Array.isArray(m) ? m : m ? [m] : []).forEach((x) => { x.map?.dispose(); x.dispose(); }); });
      scene.environment?.dispose();
      renderer.dispose(); renderer.forceContextLoss(); // devolve o contexto já (voltar à Home não acumula)
    };
  }, []);

  return <div ref={hostRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", background: "#ffffff" }} />;
}
