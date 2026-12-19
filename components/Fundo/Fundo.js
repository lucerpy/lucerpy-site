'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { VERTICE, FRAGMENTO } from './shaders';
import styles from './Fundo.module.css';

// Fundo da abertura: foto real em retícula grossa, preto e lima (WebGL, sem biblioteca).
//
//   <Fundo indice={i} onIndice={setI} pausado={bool} />           (abertura)
//   <Fundo fotos={['/hero/x.jpg']} sombra={false} prioridade={false} />   (outra seção)
//
// Pode haver vários na página: o WebGL só existe enquanto o fundo está perto da tela.
// Preenche o pai. A versão vem de ?hero=1 ou 2 (ou da prop `versao`). A cada `intervalo` ms chama
// onIndice(próxima); foto terminada em -perto (close) fica 1 s a menos. Sem WebGL ou com movimento reduzido fica a foto reticulada parada.
// 1 estátuas (principal): barba, imperatriz, rachada, Liberdade, cada uma seguida do close. O lado
// alterna: 1 e 2 (arquivo) à direita, 3 e 4 à esquerda. 2 concreto (reserva). Revezam pela grade de blocos.
const VERSOES = {
  1: [1, 3, 2, 4].flatMap((n) => [`/hero/escultura-${n}.jpg`, `/hero/escultura-${n}-perto.jpg`]),
  2: ['/hero/concreto-1.jpg', '/hero/concreto-3.jpg'],
};
const ESQUERDA = /escultura-[34]/; // fotos com o rosto à esquerda
// Tela em pé: [olhos x, olhos y, largura mostrada] na cena 1920x1200 e altura dos olhos na tela (0 a 1).
const FOCO = {
  'escultura-1': [1235, 545, 760, 0.3],
  'escultura-1-perto': [1150, 610, 900, 0.3],
  'escultura-3': [680, 545, 760, 0.3],
  'escultura-3-perto': [770, 500, 900, 0.3],
  'escultura-2': [1251, 535, 760, 0.3],
  'escultura-2-perto': [1150, 610, 900, 0.3],
  'escultura-4': [712, 591, 900, 0.42], // mais baixo: a coroa fica inteira
  'escultura-4-perto': [770, 500, 900, 0.3],
};
const focoDe = (src) => {
  const f = FOCO[src.split('/').pop().replace('.jpg', '')];
  return f ? [f[0] / 1920, f[1] / 1200, f[2] / 1920, f[3]] : [0, 0, 0, 0];
};
// a rachada, cheia de falhas, só se lê no celular com o ponto menor
const graoDe = (src) => (src.includes('escultura-2') ? 0.66 : 1);
const TROCA_MS = 700;
const PASSEIA_MS = 2500;
const ANTES_MS = 2000; // a próxima foto começa a carregar só perto da troca
const MAX_PIXELS = 2_200_000;
const RASTRO = 160; // largura do canvas do rastro

export default function Fundo({ versao, fotos: proprias, indice = 0, onIndice, pausado = false, intervalo = 6000, sombra = true, prioridade = true }) {
  const raiz = useRef(null);
  const [perto, setPerto] = useState(false);
  const motor = useRef(null);
  const avisa = useRef(onIndice);
  const [viva, setViva] = useState(false);
  const [daUrl, setDaUrl] = useState(1);
  const n = versao || daUrl;
  const lista = proprias ? proprias.join('|') : '';
  const fotos = useMemo(() => (lista ? lista.split('|') : VERSOES[n] || VERSOES[1]), [lista, n]);

  useEffect(() => { avisa.current = onIndice; }, [onIndice]);
  useEffect(() => {
    const v = Number(new URLSearchParams(window.location.search).get('hero'));
    if (VERSOES[v]) setDaUrl(v);
  }, []);
  // o navegador limita quantos WebGL existem ao mesmo tempo: longe da tela, solta o contexto
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => setPerto(e.isIntersecting), { rootMargin: '50% 0px' });
    o.observe(raiz.current);
    return () => o.disconnect();
  }, []);

  useEffect(() => {
    const el = raiz.current;
    const pai = el.closest('section') || el.parentElement;
    if (!perto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const canvas = document.createElement('canvas'); // um novo a cada vez: contexto solto não volta
    canvas.className = styles.tela;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const compila = (tipo, fonte) => {
      const s = gl.createShader(tipo);
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compila(gl.VERTEX_SHADER, VERTICE));
    gl.attachShader(prog, compila(gl.FRAGMENT_SHADER, FRAGMENTO));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const atr = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(atr);
    gl.vertexAttribPointer(atr, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(['uA', 'uB', 'uRastro', 'uRes', 'uTamA', 'uTamB', 'uFocoA', 'uFocoB', 'uGraoA', 'uGraoB', 'uCelula', 'uBloco', 'uTroca', 'uFundo', 'uLima'].map((k) => [k, gl.getUniformLocation(prog, k)]));
    gl.uniform1i(u.uA, 0);
    gl.uniform1i(u.uB, 1);
    gl.uniform1i(u.uRastro, 2);
    gl.uniform3f(u.uFundo, 12 / 255, 13 / 255, 17 / 255);
    gl.uniform3f(u.uLima, 204 / 255, 236 / 255, 123 / 255);

    const textura = (unidade, fonte) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unidade);
      gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, fonte);
      return t;
    };
    const rastro = document.createElement('canvas');
    const rx = rastro.getContext('2d');
    let texRastro = null;

    let vivo = true;
    let raf = 0;
    let relogio = 0;
    let adianto = 0;
    let naTela = true;
    let parado = false;
    let atual = 0;
    let pedido = 0;
    let troca = null; // { inicio, tex }
    let antes = 0;
    const cache = [];
    const mouse = { x: 0, y: 0, px: 0, py: 0, visto: -Infinity, novo: false };

    const carrega = (i) => {
      if (!cache[i]) {
        const img = new window.Image();
        img.src = fotos[i];
        cache[i] = img.decode().then(() => ({ img, w: img.naturalWidth, h: img.naturalHeight, foco: focoDe(fotos[i]), grao: graoDe(fotos[i]) }));
      }
      return cache[i];
    };
    const liga = (unidade, foto, tam) => {
      foto.tex ||= textura(unidade, foto.img);
      gl.activeTexture(gl.TEXTURE0 + unidade);
      gl.bindTexture(gl.TEXTURE_2D, foto.tex);
      gl.uniform2f(tam, foto.w, foto.h);
      gl.uniform4f(unidade ? u.uFocoB : u.uFocoA, ...foto.foco);
      const celular = el.clientWidth < 600 && el.clientHeight > el.clientWidth;
      gl.uniform1f(unidade ? u.uGraoB : u.uGraoA, celular ? foto.grao : 1);
    };

    // carimba o rastro: a cor guarda a direção do movimento
    const marca = (x, y, vx, vy) => {
      const k = rastro.width / canvas.width;
      const v = Math.hypot(vx, vy);
      if (v < 0.5) return;
      const raio = rastro.width * 0.12;
      const g = rx.createRadialGradient(x * k, y * k, 0, x * k, y * k, raio);
      const cor = `255, ${Math.round(128 + (vx / v) * 127)}, ${Math.round(128 + (vy / v) * 127)}`;
      g.addColorStop(0, `rgba(${cor}, ${Math.min(0.95, v / 25)})`);
      g.addColorStop(1, `rgba(${cor}, 0)`);
      rx.fillStyle = g;
      rx.fillRect(x * k - raio, y * k - raio, raio * 2, raio * 2);
    };

    const pinta = () => {
      if (!texRastro) return; // o pausar/soltar pode pedir um quadro antes da primeira foto carregar
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texRastro);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, rastro);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const desenha = (agora) => {
      raf = 0;
      const dt = Math.min(48, antes ? agora - antes : 16);
      antes = agora;
      if (agora - mouse.visto > PASSEIA_MS) {
        const t = agora / 1000;
        const lado = canvas.height > canvas.width ? 0.5 : ESQUERDA.test(fotos[atual]) ? 0.36 : 0.64;
        const x = canvas.width * (lado + 0.22 * Math.sin(t * 0.5));
        const y = canvas.height * (0.36 + 0.2 * Math.sin(t * 0.83 + 1));
        if (mouse.novo) marca(x, y, (x - mouse.px) * 5, (y - mouse.py) * 5);
        mouse.px = x;
        mouse.py = y;
        mouse.novo = true;
      }
      // o rastro apaga aos poucos (volta para "sem força, sem direção")
      rx.fillStyle = `rgba(0, 128, 128, ${1 - Math.pow(0.955, dt / 16)})`;
      rx.fillRect(0, 0, rastro.width, rastro.height);
      let t = 0;
      if (troca) {
        t = Math.min(1, (agora - troca.inicio) / TROCA_MS);
        if (t === 1) {
          liga(0, troca.foto, u.uTamA);
          troca = null;
          t = 0;
        }
      }
      gl.uniform1f(u.uTroca, t);
      pinta();
      roda();
    };
    const ligado = () => vivo && naTela && !document.hidden && !parado;
    const roda = () => { if (!raf && ligado()) raf = requestAnimationFrame(desenha); };
    const agenda = () => {
      clearTimeout(relogio);
      clearTimeout(adianto);
      if (!ligado() || fotos.length < 2 || !avisa.current) return;
      const troque = () => {
        // não troca enquanto a pessoa está revelando o mármore com o mouse
        if (performance.now() - mouse.visto < PASSEIA_MS) relogio = setTimeout(troque, PASSEIA_MS);
        else avisa.current?.((pedido + 1) % fotos.length);
      };
      const dura = fotos[pedido].includes('-perto') ? intervalo - 1000 : intervalo;
      relogio = setTimeout(troque, dura);
      adianto = setTimeout(() => carrega((pedido + 1) % fotos.length).catch(() => {}), dura - ANTES_MS);
    };
    const vai = (i) => {
      pedido = i % fotos.length;
      agenda();
      if (pedido === atual) return;
      const alvo = pedido;
      carrega(alvo).then((foto) => {
        if (!vivo || pedido !== alvo || alvo === atual) return;
        atual = alvo;
        liga(1, foto, u.uTamB);
        troca = { inicio: performance.now(), foto };
        roda();
      }).catch(() => {});
    };

    const mede = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const escala = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(MAX_PIXELS / (w * h)));
      canvas.width = Math.round(w * escala);
      canvas.height = Math.round(h * escala);
      rastro.width = RASTRO;
      rastro.height = Math.max(1, Math.round((RASTRO * h) / w));
      rx.fillStyle = 'rgb(0, 128, 128)';
      rx.fillRect(0, 0, rastro.width, rastro.height);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform1f(u.uCelula, Math.max(8, Math.min(18, w / 130)) * escala);
      gl.uniform1f(u.uBloco, Math.max(48, w / 16) * escala);
      mouse.novo = false;
    };

    const move = (e) => {
      if (e.pointerType === 'touch' || !ligado()) return;
      const r = el.getBoundingClientRect();
      const k = canvas.width / r.width;
      const x = (e.clientX - r.left) * k;
      const y = (e.clientY - r.top) * k;
      if (mouse.novo && performance.now() - mouse.visto < 200) {
        const vx = x - mouse.px;
        const vy = y - mouse.py;
        const passos = Math.min(10, Math.ceil(Math.hypot(vx, vy) / (canvas.width * 0.03)) || 1);
        for (let i = 1; i <= passos; i++) marca(mouse.px + (vx * i) / passos, mouse.py + (vy * i) / passos, vx, vy);
      }
      mouse.px = x;
      mouse.py = y;
      mouse.novo = true;
      mouse.visto = performance.now();
      roda();
    };

    const acorda = () => { antes = 0; mouse.novo = false; agenda(); roda(); };
    const observa = new IntersectionObserver(([e]) => { naTela = e.isIntersecting; acorda(); });
    const tamanho = new ResizeObserver(() => { mede(); if (texRastro) pinta(); });
    const perdeu = (e) => { e.preventDefault(); vivo = false; setViva(false); };

    carrega(0).then((foto) => {
      if (!vivo) return;
      el.appendChild(canvas);
      mede();
      liga(0, foto, u.uTamA);
      liga(1, foto, u.uTamB);
      texRastro = textura(2, rastro);
      observa.observe(el);
      tamanho.observe(el);
      pai.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('visibilitychange', acorda);
      canvas.addEventListener('webglcontextlost', perdeu);
      pinta();
      setViva(true);
      vai(pedido);
      acorda();
    }).catch(() => {});

    motor.current = {
      vai,
      pausa: (v) => { parado = v; if (v) { cancelAnimationFrame(raf); raf = 0; clearTimeout(relogio); clearTimeout(adianto); } else acorda(); },
    };

    return () => {
      vivo = false;
      motor.current = null;
      cancelAnimationFrame(raf);
      clearTimeout(relogio);
      clearTimeout(adianto);
      observa.disconnect();
      tamanho.disconnect();
      pai.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', acorda);
      canvas.removeEventListener('webglcontextlost', perdeu);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
      setViva(false);
    };
  }, [fotos, intervalo, perto]);

  useEffect(() => { motor.current?.pausa(pausado); }, [pausado, fotos, intervalo, perto]);
  useEffect(() => { motor.current?.vai(indice); }, [indice, fotos, intervalo, perto]);

  return (
    <div ref={raiz} className={`${styles.fundo} ${sombra ? styles.sombra : ''} ${viva ? styles.viva : ''}`} aria-hidden="true">
      <div className={styles.parada}>
        <Image className={styles.foto} src={fotos[viva ? 0 : indice % fotos.length]} alt="" fill sizes="100vw" priority={prioridade} />
      </div>
    </div>
  );
}
