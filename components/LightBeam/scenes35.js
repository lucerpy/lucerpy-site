/* Cenas 3 a 5 do passeio. 3) três telas de cliente de pé no estúdio branco: a bola rola até a base de uma
   por vez e a captura rola dentro. 4) a tela se abre em três camadas (desenho, código, automação) e fecha.
   5) a bola vem para a câmera até a janela virar lima (a cena final é HTML com a mesma cor).
   Cada tela ocupa o retângulo do [data-tela] em HTML: layout e celular são do CSS do Farol. */

import {
  Scene, PerspectiveCamera, Color, HemisphereLight, DirectionalLight, Mesh, MeshStandardMaterial, MeshBasicMaterial,
  ShadowMaterial, SphereGeometry, PlaneGeometry, ExtrudeGeometry, Shape, ShapeGeometry, Texture, LinearFilter, SRGBColorSpace, Vector3,
} from "three";

const AD = "/antes-depois/depois-";
// mesma ordem dos projetos da Home (SHOWCASE 0..2). Cada item da lista é UMA página: página longa rola,
// páginas curtas trocam com corte limpo (nunca duas emendadas).
const TELAS = [
  ["/cases/conceito-metais/home-desktop.jpeg"],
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
  sun.shadow.radius = 14; sun.shadow.blurSamples = small ? 10 : 20; sun.shadow.bias = -0.0004;
  Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 2, far: 70 });
  scene.add(sun, sun.target);
  const floor = new Mesh(new PlaneGeometry(36, 18), new ShadowMaterial({ color: 0x16181f, opacity: 0.16 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  // tela: placa clara com espessura de verdade, cantos arredondados; a captura é a face da frente
  const borda = new MeshStandardMaterial({ color: 0xe4e6ea, roughness: 0.6 });
  const contorno = (w, h, r) => {
    const s = new Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const placa = (x, w = 8, h = 5) => {
    const corpo = new ExtrudeGeometry(contorno(w - 0.02, h - 0.02, 0.14), { depth: 0.34, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03, bevelSegments: 3 });
    corpo.translate(0, 0, -0.38);
    const face = new ShapeGeometry(contorno(w, h, 0.15), 8), P = face.attributes.position, uv = face.attributes.uv;
    for (let i = 0; i < P.count; i++) uv.setXY(i, P.getX(i) / w + 0.5, P.getY(i) / h + 0.5);
    const g = new Mesh(corpo, borda); g.position.set(x, h / 2, 0); g.castShadow = true;
    const front = new Mesh(face, new MeshBasicMaterial({ color: 0xf2f3f5 })); front.position.z = 0.012; g.add(front);
    scene.add(g);
    return { g, front, w, h, paginas: [], atual: -1 };
  };
  // celular: o HTML diz a captura em pé ([data-celular], caixa 1:2); na Loren entram as outras de celular
  const itensProj = root.querySelectorAll("[data-itens]")[0]?.children || [];
  const telas = TELAS.map((urls, j) => {
    const cel = innerWidth <= 767 && itensProj[j]?.querySelector("[data-tela]")?.dataset.celular;
    if (!cel) return { ...placa(j * GAP), urls };
    const mais = cel.includes("loren") ? ["produto", "torneiras"].map((n) => `/cases/loren-metais${AD}${n}-mobile.jpg`) : [];
    return { ...placa(j * GAP, 5, 10), urls: [cel, ...mais], alta: true };
  });
  const XL = 3 * GAP; // as camadas da cena 4 ficam depois da última tela
  const camadas = CAMADAS.map((urls) => ({ ...placa(XL), urls }));
  const bola = new Mesh(new SphereGeometry(1, 48, 32), new MeshStandardMaterial({ color: 0xccec7b, roughness: 0.45, emissive: 0xccec7b, emissiveIntensity: 0.55 }));
  bola.castShadow = true; scene.add(bola);
  // bola da inundação: cor chapada, igual à do HTML da cena final
  const flood = new Mesh(bola.geometry, new MeshBasicMaterial({ color: lima, transparent: true, opacity: 0, toneMapped: false }));
  scene.add(flood);

  // texturas: só a tela em foco e a próxima; o resto é solto. A decodificação (ImageBitmap) sai da linha principal
  // e é fechada assim que sobe para a placa de vídeo: não fica cópia na memória.
  let alive = true, querido = [], carregando = false, mem = 0;
  const W = small ? 640 : 1440, ALTO = small ? 2048 : 4096; // celular: largura próxima da exibida, página longa cortada
  const conta = (v) => { mem += v; host.dataset.mem3d = String(Math.round(mem / 1048576)); };
  const mostrar = (t, i) => {
    const tex = t.paginas[i]; if (!tex || t.atual === i) return;
    const novo = t.atual < 0; t.atual = i; t.front.material.map = tex;
    if (novo) { t.front.material.color.set(0xffffff); t.front.material.needsUpdate = true; }
  };
  const soltar = (t) => {
    if (!t.paginas.length && !t.pronta) return;
    for (const tex of t.paginas) if (tex) { tex.dispose(); conta(-tex.userData.bytes); }
    t.paginas = []; t.atual = -1; t.pronta = false;
    t.front.material.map = null; t.front.material.color.set(0xf2f3f5); t.front.material.needsUpdate = true;
  };
  const subir = (t, bmp, i) => {
    const tex = new Texture(bmp); tex.colorSpace = SRGBColorSpace; tex.anisotropy = small ? 2 : 8; tex.flipY = false;
    if (small) { tex.generateMipmaps = false; tex.minFilter = LinearFilter; }
    tex.userData = { iw: bmp.width, ih: bmp.height, bytes: bmp.width * bmp.height * 4 * (small ? 1 : 1.34) };
    tex.needsUpdate = true; renderer.initTexture(tex); bmp.close();
    t.paginas[i] = tex; conta(tex.userData.bytes);
    if (t.atual < 0) mostrar(t, i);
  };
  async function codigo() { // trecho real deste site desenhado como texto
    const cv = document.createElement("canvas"); cv.width = W; cv.height = (W * 10) / 16;
    const g = cv.getContext("2d"), linhas = CODIGO.split("\n"), px = W / 50;
    g.fillStyle = "#16181f"; g.fillRect(0, 0, cv.width, cv.height);
    g.font = `${px}px ui-monospace, Consolas, Menlo, monospace`; g.textBaseline = "top";
    linhas.forEach((l, i) => { g.fillStyle = l.startsWith("//") ? "#ccec7b" : "#ffffff"; g.fillText(l, px * 1.5, px * 2 + i * px * 1.9, W - px * 3); });
    const bmp = await createImageBitmap(cv, { imageOrientation: "flipY" }); cv.width = cv.height = 0;
    return bmp;
  }
  async function pagina(url, largura) {
    const blob = await (await fetch(url)).blob();
    const inteira = await createImageBitmap(blob, { resizeWidth: largura, resizeQuality: "high" });
    const bmp = await createImageBitmap(inteira, 0, 0, inteira.width, Math.min(inteira.height, ALTO), { imageOrientation: "flipY" });
    inteira.close();
    return bmp;
  }
  async function carregar() {
    if (carregando) return;
    carregando = true;
    for (;;) {
      const t = alive && querido.find((x) => !x.pronta && !x.falhou);
      if (!t) break;
      try {
        const n = t.urls ? t.urls.length : 1;
        for (let i = 0; i < n && alive && querido.includes(t); i++) {
          const bmp = t.urls ? await pagina(t.urls[i], t.alta ? Math.min(W, 540) : W) : await codigo();
          if (!alive || !querido.includes(t)) { bmp.close(); break; } // a pessoa já passou
          subir(t, bmp, i);
          if (i === n - 1) t.pronta = true;
        }
      } catch { t.falhou = true; } // sem a captura, o HTML continua mostrando a imagem
    }
    carregando = false;
  }
  const querer = (lista) => {
    querido = lista;
    for (const t of [...telas, ...camadas]) if (!lista.includes(t)) soltar(t);
    carregar();
  };
  const soltarSombra = () => { sun.shadow.map?.dispose(); sun.shadow.map = null; sun.shadow.mapPass?.dispose(); sun.shadow.mapPass = null; };
  const cobrir = (tex, prop, u, oculto = 0) => { // prop = largura / altura da tela; a página começa onde a tela fica visível
    const r = tex.userData.iw / tex.userData.ih / prop, ry = Math.min(1, r);
    tex.repeat.set(Math.min(1, 1 / r), ry);
    tex.offset.set((1 - tex.repeat.x) / 2, (1 - ry * (1 - oculto)) * (1 - u));
  };

  // item em foco e retângulo da tela em HTML (relativo à janela do 3D)
  const caixas = () => root.querySelectorAll("[data-itens]");
  function foco(caixa) {
    const itens = caixa?.children; if (!itens?.length) return null;
    let k = 0; for (let i = 0; i < itens.length; i++) if (!itens[i].inert) { k = i; break; }
    const el = itens[k].querySelector("[data-tela]"); if (!el) return null;
    const r = el.getBoundingClientRect(), h = host.getBoundingClientRect();
    return { k, itens, t: parseFloat(itens[k].style.getPropertyValue("--t")) || 0, x: r.left - h.left + r.width / 2, y: r.top - h.top + r.height / 2, w: r.width, h: r.height };
  }

  const suave = { x: 0, y: 0, w: 0, f: 0 }; let cena = 0, bx = -GAP * 0.4, marca = "";
  const look = new Vector3(), frente = new Vector3(), alvo = new Vector3();
  function render(c, dt) {
    const W_ = host.clientWidth || 1, H_ = host.clientHeight || 1;
    const nova = c < 3 ? 3 : 4;
    const a = foco(caixas()[nova - 3]);
    if (!a) { renderer.setClearColor(0xffffff); renderer.clear(); return; }
    // vivas: a tela em foco e a próxima; na passagem para os serviços, a última e a primeira camada
    querer(nova === 3 ? [telas[a.k], ...(a.k + 1 < telas.length ? [telas[a.k + 1]] : [camadas[0]])] : c < FLOOD + 0.26 ? [camadas[a.k], camadas[(a.k + 1) % SERVICOS]] : []);
    const pronto = nova === 3 ? telas[a.k].paginas.length > 0 : camadas[a.k].paginas.length > 0;
    const m = pronto || c >= FLOOD ? String(nova) : ""; // a imagem do HTML só sai quando a textura está na tela (e não volta sobre o lima)
    if (m !== marca) { marca = m; if (m) root.dataset.cenas3d = m; else delete root.dataset.cenas3d; }
    if (!pronto && c < FLOOD) { renderer.setClearColor(0xffffff); renderer.clear(); return; }
    const k = 1 - Math.exp(-dt * 7);
    const tan = Math.tan((camera.fov * Math.PI) / 360);
    camera.aspect = W_ / H_;
    let raio = R, by = R, bz = 0.9, giroDe = bx;
    if (nova === 3) {
      // a tela 3D é o retângulo do HTML, quadro a quadro (o crescimento até a janela é do CSS)
      if (cena !== nova) { cena = nova; suave.f = a.k; }
      suave.f += (a.k - suave.f) * (1 - Math.exp(-dt * 9)); // só a passagem de um projeto para o outro é suave
      const auge = ease((a.t - 0.42) / 0.1) * ease((0.98 - a.t) / 0.1); // no auge nada fica na frente nem ao lado
      const t = telas[a.k], x = suave.f * GAP;
      let ax = a.x, ay = a.y, aw = a.w, ah = a.h;
      if (innerWidth <= 767) {
        const hr = host.getBoundingClientRect(), it = a.itens[a.k];
        const m = it.querySelector("[data-moldura]")?.getBoundingClientRect(), leg = it.lastElementChild?.getBoundingClientRect();
        // captura deitada: fica na largura útil (crescer até a janela cortaria o texto nas laterais)
        if (!t.alta && m) { aw = m.width; ah = (aw * 10) / 16; ax = m.left - hr.left + m.width / 2; ay = m.top - hr.top + m.height / 2; }
        if (leg && aw < W_ * 0.99) { // em repouso: nunca encostar no nome
          const lim = leg.top - hr.top - 24, sobra = ay + ah / 2 - lim;
          if (sobra > 0) { const e = (ah - sobra) / ah; aw *= e; ah -= sobra; ay -= sobra / 2; }
        }
      }
      const larg = Math.max(aw, 50);
      const topoVisivel = document.querySelector("header")?.getBoundingClientRect().bottom || 80;
      const oculto = clamp((topoVisivel - (ay - ah / 2)) / Math.max(ah, 1), 0, 0.5); // parte da tela por baixo do cabeçalho
      const porPx = t.w / larg, alt = ah * porPx, dist = (porPx * H_) / (2 * tan);
      camera.setViewOffset(W_, H_, W_ / 2 - ax, H_ / 2 - ay, W_, H_);
      camera.position.set(x, 0, dist); look.set(x, 0, 0); camera.lookAt(look);
      telas.forEach((tl, i) => {
        const foco_ = i === a.k;
        tl.g.visible = foco_ || (auge < 0.01 && tl.paginas.length > 0 && Math.abs(i - suave.f) < 0.99);
        tl.g.scale.y = foco_ ? alt / tl.h : 1; tl.g.position.y = 0; tl.g.rotation.y = clamp(i - suave.f, -1, 1) * -0.5;
        if (!tl.paginas.length) return;
        const u = i < a.k ? 1 : i > a.k ? 0 : clamp((a.t - 0.3) / 0.62), n = tl.urls.length;
        if (n > 1) mostrar(tl, Math.min(n - 1, Math.floor(u * n))); // corte limpo entre páginas
        const tex = tl.paginas[Math.max(0, tl.atual)];
        if (tex) cobrir(tex, tl.w / (tl.h * tl.g.scale.y), n > 1 ? 0 : ease(u), foco_ ? oculto : 0); // página longa rola
      });
      for (const l of camadas) l.g.visible = false;
      // bola: encostada ao lado da base, fora da captura e dentro da janela
      const rpx = Math.max(0, Math.min(26, (ax - aw / 2 - 4) / 2)) * (1 - ease((a.t - 0.4) / 0.08) * ease((1 - a.t) / 0.08));
      raio = rpx * porPx; by = -alt / 2 + raio; bz = 0;
      const meta = x - t.w / 2 - raio - 0.02;
      bx = Math.abs(meta - bx) > GAP ? meta : bx + (meta - bx) * (1 - Math.exp(-dt * 12));
      bx = Math.min(bx, meta); // nunca por cima da captura
      floor.position.set(x, -alt / 2 - 0.001, 0);
      sun.position.set(x - 3, 15, 12); sun.target.position.set(x, -alt / 2, 0);
    } else {
      if (cena !== nova) { cena = nova; Object.assign(suave, { x: a.x, y: a.y, w: a.w, f: a.k }); bx = XL - SW * 0.5 - R; } // troca seca
      const mo = innerWidth <= 767 && a.itens[a.k].querySelector("[data-moldura]")?.getBoundingClientRect();
      suave.x += (a.x - suave.x) * k; suave.y += (a.y - suave.y) * k; suave.w += ((mo ? mo.width * 0.86 : a.w) - suave.w) * k;
      camera.setViewOffset(W_, H_, W_ / 2 - suave.x, H_ / 2 - suave.y, W_, H_);
      const p = clamp((c - 3) / 0.75), abre = ease(p / 0.2) * ease((1 - p) / 0.12); // abre em três camadas e fecha
      const yaw = 0.55 * abre, dist = ((SW * H_) / (Math.max(suave.w, 50) * 2 * tan)) * (1 + 0.45 * abre);
      camera.position.set(XL + Math.sin(yaw) * dist, SH / 2 + dist * 0.14 * abre, Math.cos(yaw) * dist);
      look.set(XL, SH / 2, -2.4 * abre); camera.lookAt(look);
      camadas.forEach((l, i) => {
        const ordem = (i - a.k + SERVICOS) % SERVICOS; // a camada do serviço em foco vem para a frente
        const z = -ordem * (0.45 + 2.6 * abre);
        l.g.visible = l.paginas.length > 0; l.g.position.y = SH / 2; if (l.paginas[0]) cobrir(l.paginas[0], SW / SH, 0); l.g.position.z += (z - l.g.position.z) * k; l.g.position.x = XL;
      });
      for (const t of telas) t.g.visible = false;
      bx += (XL - SW * 0.5 - R - bx) * k;
      floor.position.set(XL, 0, 0);
      sun.position.set(XL - 3, 18, 12); sun.target.position.set(XL, 0, 0);
    }
    bola.position.set(bx, by, bz); bola.scale.setScalar(Math.max(0.0001, raio)); if (raio > 0.01) bola.rotation.z -= (bx - giroDe) / raio;

    // cena 5: a bola vem para a câmera até a janela virar lima
    const i = ease((c - FLOOD) / 0.25);
    flood.visible = i > 0;
    // na inundação a legenda do serviço sai (o botão lima sumiria no fundo lima)
    const leg = caixas()[1]?.querySelectorAll("[data-tela]");
    if (leg) for (const tela of leg) { const el = tela.closest("[data-moldura]")?.parentElement.lastElementChild; if (el) { el.style.opacity = i > 0 ? String(1 - clamp(i * 2.5)) : ""; } }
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
    soltar() { querer([]); soltarSombra(); if (marca) { marca = ""; delete root.dataset.cenas3d; } },
    dispose() {
      alive = false; querer([]); soltarSombra();
      delete root.dataset.cenas3d; delete host.dataset.mem3d;
      root.querySelectorAll("[data-moldura] + *").forEach((el) => { el.style.opacity = ""; });
      scene.traverse((o) => { o.geometry?.dispose?.(); o.material?.dispose?.(); });
    },
  };
}
