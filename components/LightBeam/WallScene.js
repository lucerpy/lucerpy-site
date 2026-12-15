"use client";

/* Sala escura com parede curva de telas reais dos projetos. Um feixe de luz
   (SpotLight + cone volumétrico suave + poeira) acende as telas.
   Entrada ~2 s: breu, lâmpada liga, feixe varre e para no primeiro caso.
   Depois mouse/toque conduz a luz. Rolagem: câmera entra na tela acesa.
   Celular: menos telas, textura 512, 30 fps. Reduced-motion: quadro parado. */

import { useEffect, useRef } from "react";
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, AmbientLight, SpotLight, Object3D,
  BoxGeometry, MeshStandardMaterial, MeshPhysicalMaterial, MeshLambertMaterial, Mesh, CanvasTexture,
  SRGBColorSpace, Texture, ConeGeometry, ShaderMaterial, AdditiveBlending, DoubleSide,
  BufferGeometry, BufferAttribute, Points, DataTexture, Vector3, EdgesGeometry, LineSegments, LineBasicMaterial,
} from "three";

// Telas reais do portfólio (as mesmas de portfolioImages.js). A primeira é o caso em destaque.
const SHOTS = [
  "/cases/cavent/tela1.jpeg",
  "/cases/nk3it/tela1.jpg",
  "/cases/conceito-metais/antes-depois/depois-inicio.jpg",
  "/cases/inventario/tela1.jpg",
  "/cases/torqx/torqx-top.jpg",
  "/cases/guialms/guialms-home.jpg",
  "/cases/weaver/tela1.jpg",
  "/cases/loren-metais/antes-depois/depois-inicio.jpg",
  "/cases/eduardo-serpa/hero.jpeg",
];
const LIME = 0xccec7b;
const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

export default function WallScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const grab = location.search.includes("still"); // ?still: quadro parado (usado para gerar o pôster)
    const still = grab || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: !small, alpha: false, powerPreference: "high-performance" });
    } catch {
      return; // sem WebGL: o pai mostra a imagem parada
    }
    renderer.setPixelRatio(grab ? (small ? 2 : 1) : Math.min(devicePixelRatio || 1, small ? 2 : 1.75));
    const el = renderer.domElement;
    Object.assign(el.style, { opacity: 0, transition: "opacity .7s ease", position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" });
    el.setAttribute("aria-hidden", "true");
    host.appendChild(el);

    const scene = new Scene();
    scene.background = new Color(0x0c0d11);
    const camera = new PerspectiveCamera(48, 1, 0.1, 60);

    // ---- parede: telas de tamanhos e profundidades diferentes (a = ângulo, y, w = largura, r = distância)
    // desktop: destaque grande e perto, à direita do centro. retrato: destaque inteiro no alto.
    const portrait = (host.clientWidth || innerWidth) / (host.clientHeight || innerHeight) < 0.8;
    const LAYOUT = portrait
      ? [
          { a: 0, y: 1.83, w: 2.2, r: 8 }, // 0 destaque (cavent)
          { a: -0.08, y: 1.17, w: 2.0, r: 9.2 }, // 1 atrás e abaixo do destaque (ele cobre o topo desta)
          { a: -0.36, y: 1.7, w: 2.2, r: 9 }, // 2 vizinha cortada à esquerda
          { a: 0.35, y: 1.0, w: 2.2, r: 9 }, // 3 vizinha cortada à direita
        ]
      : [
          { a: 0.31, y: 1.45, w: 4.2, r: 8.5 }, // 0 destaque (cavent): metade direita, em cima do título
          { a: -0.16, y: 2.0, w: 3.4, r: 11 },
          { a: -0.6, y: 2.0, w: 3.4, r: 12 },
          { a: -0.98, y: 1.9, w: 3.0, r: 13 },
          { a: 0.36, y: -1.5, w: 3.0, r: 11 },
          { a: 0.95, y: 1.6, w: 3.6, r: 11 },
          { a: 1.0, y: -0.9, w: 3.2, r: 11.5 },
          { a: 0.64, y: -1.9, w: 3.0, r: 12 },
        ];
    const shots = SHOTS.slice(0, LAYOUT.length);
    const texSize = 1024; // cobre o tamanho real da tela acesa (≈340 px × dpr 2 no celular)
    const mats = shots.map(() => null);
    const Mat = small ? MeshLambertMaterial : MeshPhysicalMaterial; // celular: sem brilho especular (luz uniforme, mais barato)
    const side = new MeshStandardMaterial({ color: 0x0c0d11, roughness: 0.9 });
    const rimMat = new LineBasicMaterial({ color: 0x2d3039, transparent: true, opacity: 1 });
    const geos = [];
    const ph = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); // textura vazia: mesmo shader antes e depois da imagem
    ph.colorSpace = SRGBColorSpace; ph.needsUpdate = true;
    const wall = new Object3D();
    scene.add(wall);
    const featuredPos = new Vector3();
    const tilePos = [];
    LAYOUT.forEach((L, i) => {
      const h = L.w / 1.6;
      const g = new BoxGeometry(L.w, h, 0.1);
      const mat = (mats[i] = new Mat({ color: 0xffffff, map: ph, emissive: 0xffffff, emissiveMap: ph, emissiveIntensity: 0.075, ...(small ? {} : { roughness: 0.32, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.1 }) }));
      const m = new Mesh(g, [side, side, side, side, mat, side]);
      m.position.set(Math.sin(L.a) * L.r, L.y, -Math.cos(L.a) * L.r);
      m.rotation.y = -L.a;
      const e = new EdgesGeometry(g);
      m.add(new LineSegments(e, rimMat));
      geos.push(g, e);
      wall.add(m);
      tilePos.push(m.position.clone());
      if (i === 0) featuredPos.copy(m.position);
    });
    const aF = LAYOUT[0].a, yF = LAYOUT[0].y;

    // ---- luz: lâmpada fora do quadro (em cima, à direita); branco quente nas telas
    scene.add(new AmbientLight(0xffffff, 0.012));
    const lamp = portrait ? new Vector3(0.3, 5.5, -1) : new Vector3(4.6, 8, -3);
    const spot = new SpotLight(0xffffff, 0, 0, 0.3, 1, 0);
    spot.position.copy(lamp);
    const aim = new Object3D();
    const halo = new SpotLight(0xffffff, 0, 0, 0.6, 1, 0); // halo largo: borda sem corte reto
    halo.position.copy(lamp);
    scene.add(spot, halo, aim);
    spot.target = aim; halo.target = aim;

    // cone volumétrico: só um fio lima na borda, some antes de chegar na parede
    const coneGeo = new ConeGeometry(1, 1, 64, 1, true);
    coneGeo.translate(0, -0.5, 0);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      uniforms: { uColor: { value: new Color(LIME) }, uPower: { value: 0 } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying float vAlong;
        void main(){ vAlong = position.z; vec4 mv = modelViewMatrix * vec4(position,1.);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uPower; varying vec3 vN; varying vec3 vV; varying float vAlong;
        void main(){ float f = abs(dot(normalize(vN), normalize(vV)));
          float rim = pow(1. - f, 2.5);
          float fall = pow(1. - clamp(vAlong,0.,1.), 1.2) * smoothstep(0.,0.1,vAlong) * (1. - smoothstep(.7,.97,vAlong));
          gl_FragColor = vec4(uColor, (rim * .3 + .03) * fall * uPower); }`,
    });
    const cone = new Mesh(coneGeo, coneMat);
    cone.frustumCulled = false;
    scene.add(cone);

    // poeira no ar, só brilha dentro do feixe
    const N = small ? 220 : 650;
    const pos = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = -1 + Math.random() * 9;
      pos[i * 3 + 1] = -3 + Math.random() * 11;
      pos[i * 3 + 2] = -Math.random() * 10 + 0.5;
      seed[i] = Math.random() * 100;
    }
    const dg = new BufferGeometry();
    dg.setAttribute("position", new BufferAttribute(pos, 3));
    dg.setAttribute("seed", new BufferAttribute(seed, 1));
    const dir = new Vector3(0, 0, -1);
    const dustMat = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      uniforms: {
        uLamp: { value: lamp }, uDir: { value: dir }, uTime: { value: 0 }, uPower: { value: 0 },
        uCosIn: { value: 0.99 }, uCosOut: { value: 0.96 }, uPx: { value: renderer.getPixelRatio() },
      },
      vertexShader: `attribute float seed; uniform vec3 uLamp; uniform vec3 uDir; uniform float uTime; uniform float uCosIn; uniform float uCosOut; uniform float uPx; varying float vLit;
        void main(){ vec3 p = position; p.x += sin(uTime*.15+seed)*.6; p.y += sin(uTime*.12+seed*1.7)*.5; p.z += cos(uTime*.1+seed*.7)*.5;
          vec3 d = p - uLamp; float L = length(d); float c = dot(d/L, uDir);
          vLit = smoothstep(uCosOut, uCosIn, c) * (1. - smoothstep(7., 15., L));
          vec4 mv = modelViewMatrix * vec4(p,1.); gl_PointSize = (1.8 + fract(seed)*2.2) * uPx * 7. / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uPower; varying float vLit;
        void main(){ vec2 q = gl_PointCoord - .5; float a = smoothstep(.5, 0., length(q));
          gl_FragColor = vec4(.86, .95, .6, a * (vLit * 1.1 + .02) * uPower); }`,
    });
    const dust = new Points(dg, dustMat);
    dust.frustumCulled = false;
    scene.add(dust);

    // ---- texturas (depois do primeiro quadro; destaque primeiro)
    let alive = true;
    const textures = [];
    let needRender = true;
    const apply = (t, i) => {
      t.colorSpace = SRGBColorSpace;
      t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
      textures.push(t);
      mats[i].map = t; mats[i].emissiveMap = t;
      needRender = true;
    };
    // decodifica e reduz fora da thread principal; o recorte "cover" (1,6:1) vai em repeat/offset
    const viaBitmap = async (src) => {
      const blob = await (await fetch(src)).blob();
      const bmp = await createImageBitmap(blob, { resizeWidth: texSize, resizeQuality: "medium", imageOrientation: "flipY" });
      const t = new Texture(bmp);
      const a = bmp.width / bmp.height;
      if (a > 1.6) { t.repeat.x = 1.6 / a; t.offset.x = (1 - t.repeat.x) / 2; }
      else { t.repeat.y = a / 1.6; t.offset.y = (1 - t.repeat.y) / 2; }
      t.needsUpdate = true;
      return t;
    };
    const loadShot = async (i) => {
      try {
        const t = await viaBitmap(shots[i]);
        if (!alive) return t.dispose();
        return apply(t, i);
      } catch {} // sem createImageBitmap com opções: caminho antigo (canvas)
      return loadShotCanvas(i);
    };
    const loadShotCanvas = (i) =>
      new Promise((res) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = async () => {
          try { await img.decode(); } catch {}
          if (!alive) return res();
          const c = document.createElement("canvas");
          c.width = texSize; c.height = Math.round(texSize / 1.6);
          const g2 = c.getContext("2d");
          const s = Math.max(c.width / img.width, c.height / img.height);
          g2.drawImage(img, (c.width - img.width * s) / 2, 0, img.width * s, img.height * s);
          const t = new CanvasTexture(c);
          t.colorSpace = SRGBColorSpace;
          t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
          textures.push(t);
          const m = mats[i];
          m.map = t; m.emissiveMap = t;
          needRender = true;
          res();
        };
        img.onerror = () => res();
        img.src = shots[i];
      });
    let compiling = null;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    // 1) só o destaque  2) compila os shaders ainda no breu  3) acende  4) o resto, uma textura por vez
    const boot = async () => {
      await loadShot(0);
      if (!alive) return;
      if (!still) {
        compiling = renderer.compileAsync(scene, camera).catch(() => {});
        await compiling;
        if (!alive) return;
        ready = true; t0 = performance.now(); start();
        await sleep(2600);
      }
      for (let i = 1; i < shots.length && alive; i++) { await loadShot(i); if (!still) await sleep(200); }
    };

    // ---- estado de movimento
    const ptr = { x: 0, y: 0, at: -1e9, touched: false };
    const cur = new Vector3(featuredPos.x + 6, featuredPos.y + 1.2, featuredPos.z); // ponto da parede iluminado
    const sweepFrom = cur.clone();
    const tgt = new Vector3(), tA = new Vector3(), tB = new Vector3();
    // passeio sozinho: destaque -> 2 outros projetos -> volta; para na hora em que a pessoa mexe
    const TOUR = portrait ? [0, 1, 0] : [0, 1, 5, 0];
    const HOLD = 2.6, MOVE = 2.0;
    let t0 = performance.now(), lastT = t0, raf = 0, visible = true, lastDraw = 0, scrollP = 0;
    const R0 = portrait ? 8.2 : 9, LIT = portrait ? 2.1 : 3.9;
    const camPos = new Vector3(), camLook = new Vector3(), tmp = new Vector3();

    const resize = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = portrait ? 44 : 48;
      if (!portrait) camera.setViewOffset(w, h, 0, -56, w, h); // parede 56 px mais baixa (topo do destaque a ~120 px): topo livre do botão do cabeçalho
      camera.updateProjectionMatrix();
      needRender = true;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
      const t = still ? 3 : (now - t0) / 1000;

      // lâmpada: breu → liga com tremida → plena
      let power = t < 0.35 ? 0 : ease((t - 0.35) / 0.55);
      if (t > 0.35 && t < 1.0) power *= 0.8 + 0.2 * Math.sin(t * 70);

      // alvo do feixe
      if (still) tgt.copy(featuredPos);
      else if (t < 2.0) {
        const k = ease((t - 0.5) / 1.4);
        tgt.lerpVectors(sweepFrom, featuredPos, k); tgt.y += Math.sin(k * Math.PI) * 0.6;
      } else if (ptr.touched) {
        if (now - ptr.at < 3500) tgt.set(Math.sin(aF + ptr.x * 0.6) * R0, yF + ptr.y * 2.2, -Math.cos(aF + ptr.x * 0.6) * R0);
        else tgt.copy(featuredPos);
      } else {
        const v = t - 2.0 - HOLD, seg = HOLD + MOVE, n = TOUR.length - 1;
        if (v <= 0) tgt.copy(tilePos[TOUR[0]]);
        else if (v >= seg * n) tgt.copy(tilePos[TOUR[n]]);
        else {
          const i = Math.floor(v / seg);
          tA.copy(tilePos[TOUR[i]]); tB.copy(tilePos[TOUR[i + 1]]);
          tgt.lerpVectors(tA, tB, ease((v - i * seg) / MOVE));
        }
      }
      const k2 = still || t < 2.0 ? 1 : 1 - Math.exp(-dt * 4);
      cur.lerp(tgt, k2);

      aim.position.copy(cur);
      aim.updateMatrixWorld();
      dir.copy(aim.position).sub(lamp);
      const len = dir.length(); dir.divideScalar(len);
      const ang = Math.atan(LIT / len); // raio iluminado ~constante na parede
      spot.angle = ang; halo.angle = Math.min(1.1, ang * 2.1); spot.intensity = (portrait ? 5.5 : 8) * power; halo.intensity = (portrait ? 0.9 : 1.6) * power;
      cone.position.copy(lamp); cone.lookAt(aim.position);
      cone.scale.set(len * Math.tan(ang * 0.9), len * Math.tan(ang * 0.9), len * 1.05);
      coneMat.uniforms.uPower.value = power;
      dustMat.uniforms.uPower.value = power; dustMat.uniforms.uTime.value = t;
      dustMat.uniforms.uCosIn.value = Math.cos(ang * 0.55); dustMat.uniforms.uCosOut.value = Math.cos(ang * 1.2);

      // câmera: parallax do ponteiro + entrada na tela com a rolagem
      scrollP = still ? 0 : Math.min(1, Math.max(0, scrollY / Math.max(1, innerHeight)));
      const s = ease(scrollP);
      camPos.set(ptr.x * -0.25, ptr.y * 0.12, 0);
      tmp.copy(featuredPos).multiplyScalar(0.72); camPos.lerp(tmp, s);
      camLook.set(0, 0, -9).lerp(featuredPos, s);
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      renderer.render(scene, camera);
      el.style.opacity = 1;
    };

    const loop = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw >= (small ? 33 : 0)) { lastDraw = now; frame(now); }
      raf = requestAnimationFrame(loop);
    };
    let ready = still; // só anima depois de compilar os shaders (a introdução de 2 s começa limpa)
    const start = () => { lastT = performance.now(); if (ready && !raf && !still) raf = requestAnimationFrame(loop); };

    const onPtr = (e) => {
      if (still) return;
      const r = host.getBoundingClientRect();
      ptr.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ptr.y = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)));
      ptr.at = performance.now(); ptr.touched = true;
    };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    io.observe(host);
    const ro = new ResizeObserver(resize); ro.observe(host);
    addEventListener("pointermove", onPtr, { passive: true });
    addEventListener("pointerdown", onPtr, { passive: true });
    document.addEventListener("visibilitychange", start);
    resize();
    if (grab) window.__capture = () => { frame(performance.now()); return el.toDataURL("image/jpeg", 0.82); };
    if (still) {
      const tick = () => { if (!alive) return; if (needRender) { needRender = false; frame(performance.now()); } setTimeout(tick, 120); };
      tick();
    }
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60));
    idle(boot);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onPtr); removeEventListener("pointerdown", onPtr);
      document.removeEventListener("visibilitychange", start);
      el.remove();
      // só descarta depois do compile terminar: descartar antes quebra o compileAsync ("isReady" of undefined)
      const fin = () => {
        textures.forEach((x) => x.dispose());
        [...geos, coneGeo, dg, side, rimMat, coneMat, dustMat, ...mats].forEach((x) => x && x.dispose());
        renderer.dispose();
      };
      compiling ? compiling.then(fin, fin) : fin(); // dispose só depois do compile terminar
    };
  }, []);

  return <div ref={hostRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0C0D11" }} />;
}
