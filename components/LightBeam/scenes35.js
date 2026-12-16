/* Cenas 3 a 5 do passeio. 3) três telas de cliente de pé no estúdio branco: a bola rola até a base de uma
   por vez e a captura rola dentro. 4) a tela se abre em três camadas (desenho, código, automação) e fecha.
   5) a bola vem para a câmera até a janela virar lima (a cena final é HTML com a mesma cor).
   Cada tela ocupa o retângulo do [data-tela] em HTML: layout e celular são do CSS do Farol. */

import {
  Scene, PerspectiveCamera, Color, HemisphereLight, DirectionalLight, Mesh, MeshStandardMaterial, MeshBasicMaterial,
  ShadowMaterial, SphereGeometry, PlaneGeometry, BoxGeometry, CanvasTexture, SRGBColorSpace, Vector3,
} from "three";

const AD = "/antes-depois/depois-";
const TELAS = [ // mesma ordem dos projetos da Home (SHOWCASE 0..2); capturas reais, uma embaixo da outra
  ["inicio", "categoria", "produto", "blog"].map((n) => `/cases/conceito-metais${AD}${n}.jpg`),
  ["inicio", "torneiras", "produto", "obras"].map((n) => `/cases/loren-metais${AD}${n}.jpg`),
  [1, 2, 3, 4].map((n) => `/cases/cavent/tela${n}.jpeg`),
];
// cena 4: desenho (captura), código (trecho real deste site) e automação (captura real)
const CAMADAS = [[`/cases/conceito-metais${AD}inicio.jpg`], null, ["/cases/eduardo-serpa/automacoes.jpeg"]];
const CODIGO = `// Passeio da Home: a rolagem é a do navegador, só lemos a posição
const atualizar = () => {
  quadro = 0;
  const vh = window.innerHeight;
  const c = Math.max(0, cenaDe(CENAS, -el.getBoundingClientRect().top / vh));
  let i = 0;
  CENAS.forEach((x, k) => { if (c >= x.inicio) i = k; });
  el.style.setProperty('--cena', c.toFixed(3));
  el.dataset.cena = String(i);
  itens(c);
};
const pedir = () => { if (!quadro) quadro = requestAnimationFrame(atualizar); };
window.addEventListener('scroll', pedir, { passive: true });`;

export const INICIO_CENA3 = 1.45; // troca seca: igual ao app/page.js
const SERVICOS = 3, FLOOD = 3.45; // a inundação lima termina em 3,7, antes da cena final (3,75)
const SW = 8, SH = 5, GAP = 16, R = 0.42; // tela 16:10, distância entre telas e raio da bola
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function createScenes35({ renderer, host, root, small }) {
  const branco = new Color(0xffffff);
  const lima = new Color(getComputedStyle(root).getPropertyValue("--color-primary").trim() || "#ccec7b");
  const scene = new Scene();
  scene.background = branco;
  const camera = new PerspectiveCamera(24, 1, 0.5, 400);
  scene.add(new HemisphereLight(0xffffff, 0xdfe2e8, 1.6));
  const sun = new DirectionalLight(0xffffff, 1.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 512 : 1024, small ? 512 : 1024);
  sun.shadow.radius = 6; sun.shadow.blurSamples = small ? 8 : 12; sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 2, far: 50 });
  scene.add(sun, sun.target);
  const floor = new Mesh(new PlaneGeometry(400, 400), new ShadowMaterial({ color: 0x16181f, opacity: 0.18 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const borda = new MeshStandardMaterial({ color: 0x16181f, roughness: 0.5 });
  const box = new BoxGeometry(SW + 0.1, SH + 0.1, 0.2), face = new PlaneGeometry(SW, SH);
  const placa = (x) => {
    const g = new Mesh(box, borda); g.position.set(x, SH / 2 + 0.05, 0); g.castShadow = true;
    const front = new Mesh(face, new MeshBasicMaterial({ color: 0xf2f3f5 })); front.position.z = 0.105; g.add(front);
    scene.add(g);
    return { g, front, tex: null };
  };
  const telas = TELAS.map((urls, j) => ({ ...placa(j * GAP), urls }));
  const XL = 3 * GAP; // as camadas da cena 4 ficam depois da última tela
  const camadas = CAMADAS.map((urls) => ({ ...placa(XL), urls }));
  const bola = new Mesh(new SphereGeometry(1, 48, 32), new MeshStandardMaterial({ color: 0xccec7b, roughness: 0.45, emissive: 0xccec7b, emissiveIntensity: 0.55 }));
  bola.castShadow = true; scene.add(bola);
  // bola da inundação: cor chapada, igual à do HTML da cena final
  const flood = new Mesh(bola.geometry, new MeshBasicMaterial({ color: lima, transparent: true, opacity: 0, toneMapped: false }));
  scene.add(flood);

  // texturas aos poucos: uma captura por vez, decodificada fora da linha principal
  let alive = true, telasProntas = 0, camadasProntas = 0;
  const W = small ? 720 : 1280, H = (W * 10) / 16;
  const folga = () => new Promise((ok) => (window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 500 }) : setTimeout(ok, 60)));
  const textura = (t, cv, partes) => {
    t.tex = new CanvasTexture(cv); t.tex.colorSpace = SRGBColorSpace; t.tex.anisotropy = 8;
    t.tex.repeat.y = 1 / partes; t.tex.offset.y = 1 - 1 / partes;
    t.front.material.map = t.tex; t.front.material.color.set(0xffffff); t.front.material.needsUpdate = true;
    renderer.initTexture(t.tex);
  };
  async function carregar(t) {
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H * t.urls.length;
    const g = cv.getContext("2d"); g.fillStyle = "#f2f3f5"; g.fillRect(0, 0, cv.width, cv.height);
    for (let i = 0; i < t.urls.length; i++) {
      const blob = await (await fetch(t.urls[i])).blob();
      const bmp = await createImageBitmap(blob, { resizeWidth: W, resizeQuality: "high" });
      if (!alive) return;
      g.drawImage(bmp, 0, i * H, W, H); bmp.close();
      // sobe para a placa de vídeo só duas vezes: primeira tela e completa
      if (i === 0) textura(t, cv, t.urls.length);
      else if (i === t.urls.length - 1) { t.tex.needsUpdate = true; renderer.initTexture(t.tex); }
      await folga();
    }
  }
  function desenharCodigo(t) {
    const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    const g = cv.getContext("2d"), linhas = CODIGO.split("\n"), px = W / 50;
    g.fillStyle = "#16181f"; g.fillRect(0, 0, W, H);
    g.font = `${px}px ui-monospace, Consolas, Menlo, monospace`; g.textBaseline = "top";
    linhas.forEach((l, i) => { g.fillStyle = l.startsWith("//") ? "#ccec7b" : "#ffffff"; g.fillText(l, px * 1.5, px * 2 + i * px * 1.9, W - px * 3); });
    textura(t, cv, 1);
  }
  (async () => {
    for (const t of telas) { await carregar(t); telasProntas++; }
    desenharCodigo(camadas[1]); await folga();
    await carregar(camadas[0]); await carregar(camadas[2]); camadasProntas = 1;
  })().catch(() => {}); // sem a captura, o HTML continua mostrando a imagem

  // item em foco e retângulo da tela em HTML (relativo à janela do 3D)
  const caixas = () => root.querySelectorAll("[data-itens]");
  function foco(caixa) {
    const itens = caixa?.children; if (!itens?.length) return null;
    let k = 0; for (let i = 0; i < itens.length; i++) if (!itens[i].inert) { k = i; break; }
    const el = itens[k].querySelector("[data-tela]"); if (!el) return null;
    const r = el.getBoundingClientRect(), h = host.getBoundingClientRect();
    return { k, t: parseFloat(itens[k].style.getPropertyValue("--t")) || 0, x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, w: r.width };
  }

  const suave = { x: 0, y: 0, w: 0, f: 0 }; let cena = 0, bx = -GAP * 0.4, marca = "";
  const look = new Vector3(), frente = new Vector3(), alvo = new Vector3();
  function render(c, dt) {
    const W_ = host.clientWidth || 1, H_ = host.clientHeight || 1;
    const nova = c < 3 ? 3 : 4;
    const a = foco(caixas()[nova - 3]);
    const pronto = nova === 3 ? telasProntas > 0 : camadasProntas > 0;
    const m = [telasProntas > 0 && "3", camadasProntas && "4"].filter(Boolean).join(" ");
    if (m !== marca) { marca = m; root.dataset.cenas3d = m; }
    if (!a || (!pronto && c < FLOOD)) { renderer.setClearColor(0xffffff); renderer.clear(); return; }
    const k = 1 - Math.exp(-dt * 7);
    if (cena !== nova) { cena = nova; Object.assign(suave, { x: a.x, y: a.y, w: a.w, f: a.k }); if (nova === 3) bx = a.k * GAP - GAP * 0.4; } // troca seca
    suave.x += (a.x - suave.x) * k; suave.y += (a.y - suave.y) * k; suave.w += (a.w - suave.w) * k; suave.f += (a.k - suave.f) * k;
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    camera.aspect = W_ / H_; camera.setViewOffset(W_, H_, W_ / 2 - suave.x, H_ / 2 - suave.y, W_, H_);
    const antes = bx;
    if (nova === 3) {
      // de frente: a tela 3D ocupa exatamente o retângulo do HTML; a câmera vai de uma para a outra
      const x = suave.f * GAP, dist = (SW * H_) / (Math.max(suave.w, 50) * 2 * tan);
      camera.position.set(x, SH / 2, dist); look.set(x, SH / 2, 0); camera.lookAt(look);
      telas.forEach((t, i) => {
        t.g.visible = true; t.g.rotation.y = clamp(i - suave.f, -1, 1) * -0.5;
        if (t.tex) t.tex.offset.y = (1 - t.tex.repeat.y) * (1 - (i < a.k ? 1 : i > a.k ? 0 : ease((a.t - 0.4) / 0.55))); // a captura rola dentro
      });
      for (const l of camadas) l.g.visible = false;
      bx += (x - SW * 0.5 + R * 0.15 - bx) * k; // bola rola até a base da tela em foco
      sun.position.set(x - 3, 18, 12); sun.target.position.set(x, 0, 0);
    } else {
      const p = clamp((c - 3) / 0.75), abre = ease(p / 0.2) * ease((1 - p) / 0.12); // abre em três camadas e fecha
      const yaw = 0.55 * abre, dist = ((SW * H_) / (Math.max(suave.w, 50) * 2 * tan)) * (1 + 0.45 * abre);
      camera.position.set(XL + Math.sin(yaw) * dist, SH / 2 + dist * 0.14 * abre, Math.cos(yaw) * dist);
      look.set(XL, SH / 2, -2.4 * abre); camera.lookAt(look);
      camadas.forEach((l, i) => {
        const ordem = (i - a.k + SERVICOS) % SERVICOS; // a camada do serviço em foco vem para a frente
        const z = -ordem * (0.25 + 2.6 * abre);
        l.g.visible = true; l.g.position.z += (z - l.g.position.z) * k; l.g.position.x = XL;
      });
      for (const t of telas) t.g.visible = false;
      bx += (XL - SW * 0.5 - R * 0.6 - bx) * k;
      sun.position.set(XL - 3, 18, 12); sun.target.position.set(XL, 0, 0);
    }
    bola.position.set(bx, R, 0.9); bola.scale.setScalar(R); bola.rotation.z -= (bx - antes) / R;

    // cena 5: a bola vem para a câmera até a janela virar lima
    const i = ease((c - FLOOD) / 0.25);
    flood.visible = i > 0;
    if (i > 0) {
      camera.updateMatrixWorld();
      camera.getWorldDirection(frente);
      camera.clearViewOffset();
      alvo.copy(camera.position).addScaledVector(frente, 10);
      flood.position.copy(bola.position).lerp(alvo, i);
      flood.scale.setScalar(R + (9 - R) * i * i);
      flood.material.opacity = clamp(i * 4);
    }
    bola.visible = i < 0.25;
    scene.background = i > 0.995 ? lima : branco;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  renderer.compileAsync?.(scene, camera).catch(() => {});

  return {
    render,
    dispose() {
      alive = false;
      delete root.dataset.cenas3d;
      scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.map?.dispose?.(); o.material?.dispose?.(); });
    },
  };
}
