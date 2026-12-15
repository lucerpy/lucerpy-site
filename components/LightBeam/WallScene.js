"use client";

/* Sala escura com parede curva de telas reais dos projetos. Um feixe de luz
   (SpotLight + cone volumétrico suave + poeira) acende as telas.
   Entrada ~2 s: breu, lâmpada liga, feixe varre e para no primeiro caso.
   Depois mouse/toque conduz a luz. Rolagem: câmera entra na tela acesa.
   Celular: menos telas, textura 512, 30 fps. Reduced-motion: quadro parado. */

import { useEffect, useRef } from "react";
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, AmbientLight, SpotLight, Object3D,
  BoxGeometry, MeshStandardMaterial, MeshPhysicalMaterial, Mesh, CanvasTexture,
  SRGBColorSpace, ConeGeometry, ShaderMaterial, AdditiveBlending, DoubleSide,
  BufferGeometry, BufferAttribute, Points, Vector3, Sprite, SpriteMaterial,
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
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = Math.min(innerWidth, innerHeight) < 700 || matchMedia("(pointer: coarse)").matches;

    let renderer;
    try {
      renderer = new WebGLRenderer({ antialias: !small, alpha: false, powerPreference: "high-performance" });
    } catch {
      return; // sem WebGL: o pai mostra a imagem parada
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1 : 1.75));
    const el = renderer.domElement;
    Object.assign(el.style, { position: "absolute", inset: 0, width: "100%", height: "100%", display: "block", pointerEvents: "none" });
    el.setAttribute("aria-hidden", "true");
    host.appendChild(el);

    const scene = new Scene();
    scene.background = new Color(0x0c0d11);
    const camera = new PerspectiveCamera(48, 1, 0.1, 60);

    // ---- parede curva
    const R = 11, TW = 3.4, TH = 2.1, STEP = 3.7 / R, ROWS = 3;
    const COLS = small ? 5 : 7;
    const featured = { col: Math.floor(COLS / 2) + 1, row: 1 };
    const aF = (featured.col - (COLS - 1) / 2) * STEP;
    const texSize = small ? 512 : 1024;
    const shots = small ? SHOTS.slice(0, 6) : SHOTS;
    const mats = shots.map(() => null);
    const Mat = small ? MeshStandardMaterial : MeshPhysicalMaterial;
    const dark = new MeshStandardMaterial({ color: 0x16181f, roughness: 0.6 });
    const geo = new BoxGeometry(TW, TH, 0.1);
    const frontMat = (i) =>
      (mats[i] ||= new Mat({ color: 0x1a1c24, roughness: 0.32, metalness: 0, ...(small ? {} : { clearcoat: 1, clearcoatRoughness: 0.08 }) }));
    const offset = (shots.length - ((featured.col * 2 + featured.row * 4) % shots.length)) % shots.length;
    const wall = new Object3D();
    scene.add(wall);
    let featuredPos = new Vector3();
    for (let c = 0; c < COLS; c++) {
      for (let r = 0; r < ROWS; r++) {
        const a = (c - (COLS - 1) / 2) * STEP, y = (r - 1) * (TH + 0.3);
        const idx = (c * 2 + r * 4 + offset) % shots.length;
        const m = new Mesh(geo, [dark, dark, dark, dark, frontMat(idx), dark]);
        m.position.set(Math.sin(a) * R, y, -Math.cos(a) * R);
        m.rotation.y = -a;
        wall.add(m);
        if (c === featured.col && r === featured.row) featuredPos.copy(m.position);
      }
    }

    // ---- luz
    scene.add(new AmbientLight(0xffffff, 0.004));
    const lamp = new Vector3(-3.4, -2.4, -2.5);
    const spot = new SpotLight(0xffffff, 0, 0, 0.2, 1, 0);
    spot.position.copy(lamp);
    const aim = new Object3D();
    const halo = new SpotLight(0xffffff, 0, 0, 0.4, 1, 0); // halo largo: queda suave
    halo.position.copy(lamp);
    scene.add(spot, halo, aim);
    spot.target = aim; halo.target = aim;

    // cone volumétrico: some nas bordas (fresnel) e ao longe, sem faixas duras
    const coneGeo = new ConeGeometry(1, 1, 64, 1, true);
    coneGeo.translate(0, -0.5, 0);
    coneGeo.rotateX(-Math.PI / 2);
    const coneMat = new ShaderMaterial({
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      uniforms: { uColor: { value: new Color(LIME) }, uPower: { value: 0 } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying float vAlong;
        void main(){ vAlong = -position.z * 0.0 + position.z; vec4 mv = modelViewMatrix * vec4(position,1.);
          vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform vec3 uColor; uniform float uPower; varying vec3 vN; varying vec3 vV; varying float vAlong;
        void main(){ float f = abs(dot(normalize(vN), normalize(vV)));
          float core = pow(f, 2.2);
          float fall = pow(1. - clamp(vAlong,0.,1.), 1.4) * smoothstep(0.,0.06,vAlong);
          gl_FragColor = vec4(uColor, core * fall * 0.34 * uPower); }`,
    });
    const cone = new Mesh(coneGeo, coneMat);
    cone.frustumCulled = false;
    scene.add(cone);

    // brilho da lâmpada
    const gc = document.createElement("canvas"); gc.width = gc.height = 128;
    const gx = gc.getContext("2d");
    const gr = gx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(204,236,123,1)"); gr.addColorStop(0.25, "rgba(204,236,123,0.35)"); gr.addColorStop(1, "rgba(204,236,123,0)");
    gx.fillStyle = gr; gx.fillRect(0, 0, 128, 128);
    const glowMat = new SpriteMaterial({ map: new CanvasTexture(gc), blending: AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 });
    const glow = new Sprite(glowMat);
    glow.position.copy(lamp); glow.scale.setScalar(9);
    scene.add(glow);

    // poeira no ar, só brilha dentro do feixe
    const N = small ? 140 : 380;
    const pos = new Float32Array(N * 3), seed = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = -Math.random() * 12 + 1;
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
        void main(){ vec3 p = position; p.x += sin(uTime*.15+seed)*.6; p.y += sin(uTime*.12+seed*1.7)*.5 + mod(uTime*.05+seed,1.)*.0; p.z += cos(uTime*.1+seed*.7)*.5;
          vec3 d = p - uLamp; float L = length(d); float c = dot(d/L, uDir);
          vLit = smoothstep(uCosOut, uCosIn, c) * (1. - smoothstep(6., 16., L));
          vec4 mv = modelViewMatrix * vec4(p,1.); gl_PointSize = (2.2 + fract(seed)*2.) * uPx * 7. / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uPower; varying float vLit;
        void main(){ vec2 q = gl_PointCoord - .5; float a = smoothstep(.5, 0., length(q));
          gl_FragColor = vec4(.8, .93, .48, a * (vLit * .9 + .03) * uPower); }`,
    });
    const dust = new Points(dg, dustMat);
    dust.frustumCulled = false;
    scene.add(dust);

    // ---- texturas (depois do primeiro quadro; destaque primeiro)
    let alive = true;
    const textures = [];
    let needRender = true;
    const loadShot = (i) =>
      new Promise((res) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (!alive) return res();
          const c = document.createElement("canvas");
          c.width = texSize; c.height = Math.round(texSize / (TW / TH));
          const g2 = c.getContext("2d");
          const s = Math.max(c.width / img.width, c.height / img.height);
          g2.drawImage(img, 0, 0, img.width, img.height * 1, (c.width - img.width * s) / 2, 0, img.width * s, img.height * s);
          const t = new CanvasTexture(c);
          t.colorSpace = SRGBColorSpace;
          t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
          textures.push(t);
          const m = frontMat(i);
          m.map = t; m.color.set(0xffffff); m.needsUpdate = true;
          needRender = true;
          res();
        };
        img.onerror = () => res();
        img.src = shots[i];
      });
    const startLoad = async () => { for (let i = 0; i < shots.length && alive; i++) { await loadShot(i); await new Promise((r) => setTimeout(r, 30)); } };
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 60));
    idle(startLoad);

    // ---- estado de movimento
    const ptr = { x: 0, y: 0, at: -1e9, on: false };
    const cur = { a: -1.15, y: 0.6 }; // direção do feixe na parede
    const sweepFrom = { a: -1.15, y: 0.9 };
    let t0 = performance.now(), lastT = t0, raf = 0, visible = true, lastDraw = 0, scrollP = 0;
    const camPos = new Vector3(), camLook = new Vector3(), tmp = new Vector3();

    const resize = () => {
      const w = host.clientWidth || 1, h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = camera.aspect < 0.8 ? 44 : 48;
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
      let ta, ty;
      if (still) { ta = aF; ty = 0; }
      else if (t < 2.0) {
        const k = ease((t - 0.5) / 1.4);
        ta = sweepFrom.a + (aF - sweepFrom.a) * k;
        ty = sweepFrom.y + (0 - sweepFrom.y) * k + Math.sin(k * Math.PI) * 0.5;
      } else if (now - ptr.at < 3500) {
        ta = ptr.x * 0.8; ty = ptr.y * 2.6;
      } else { ta = aF + Math.sin(t * 0.4) * 0.05; ty = Math.cos(t * 0.33) * 0.12; }
      const k2 = still || t < 2.0 ? 1 : 1 - Math.exp(-dt * 4);
      cur.a += (ta - cur.a) * k2; cur.y += (ty - cur.y) * k2;

      aim.position.set(Math.sin(cur.a) * R, cur.y, -Math.cos(cur.a) * R);
      aim.updateMatrixWorld();
      spot.intensity = 2.2 * power; halo.intensity = 0.5 * power;
      dir.copy(aim.position).sub(lamp);
      const len = dir.length(); dir.divideScalar(len);
      cone.position.copy(lamp); cone.lookAt(aim.position);
      cone.scale.set(len * Math.tan(0.2), len * Math.tan(0.2), len * 1.05);
      coneMat.uniforms.uPower.value = power;
      dustMat.uniforms.uPower.value = power; dustMat.uniforms.uTime.value = t;
      dustMat.uniforms.uCosIn.value = Math.cos(0.12); dustMat.uniforms.uCosOut.value = Math.cos(0.3);
      glowMat.opacity = power * 0.7;

      // câmera: parallax do ponteiro + entrada na tela com a rolagem
      scrollP = still ? 0 : Math.min(1, Math.max(0, scrollY / Math.max(1, innerHeight)));
      const s = ease(scrollP);
      camPos.set(ptr.x * -0.25, ptr.y * 0.12, 0);
      tmp.copy(featuredPos).multiplyScalar(0.72); camPos.lerp(tmp, s);
      camLook.set(Math.sin(cur.a * 0.25) * R * 0.3, 0, -R).lerp(featuredPos, s);
      camera.position.copy(camPos);
      camera.lookAt(camLook);
      renderer.render(scene, camera);
    };

    const loop = (now) => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (now - lastDraw >= (small ? 33 : 0)) { lastDraw = now; frame(now); }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { lastT = performance.now(); if (!raf && !still) raf = requestAnimationFrame(loop); };

    const onPtr = (e) => {
      if (still) return;
      const r = host.getBoundingClientRect();
      ptr.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ptr.y = Math.max(-1, Math.min(1, -(((e.clientY - r.top) / r.height) * 2 - 1)));
      ptr.at = performance.now();
    };

    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); });
    io.observe(host);
    const ro = new ResizeObserver(resize); ro.observe(host);
    addEventListener("pointermove", onPtr, { passive: true });
    addEventListener("pointerdown", onPtr, { passive: true });
    document.addEventListener("visibilitychange", start);
    resize();
    if (still) {
      const tick = () => { if (!alive) return; if (needRender) { needRender = false; frame(performance.now()); } setTimeout(tick, 120); };
      tick();
    } else start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onPtr); removeEventListener("pointerdown", onPtr);
      document.removeEventListener("visibilitychange", start);
      textures.forEach((x) => x.dispose());
      [geo, coneGeo, dg, dark, coneMat, dustMat, glowMat, ...mats].forEach((x) => x && x.dispose());
      renderer.dispose();
      el.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden style={{ position: "absolute", inset: 0, overflow: "hidden", background: "#0C0D11" }} />;
}
