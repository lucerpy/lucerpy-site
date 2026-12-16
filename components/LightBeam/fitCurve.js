// Ajuste de curvas de Bézier cúbicas a um contorno de pontos (Schneider, "Graphics Gems" 1990).
// O vetor oficial da logo vem só com retas (traçado facetado): aqui os pontos viram curvas de verdade,
// preservando só as quinas reais. Sem dependências; roda no navegador e no node.
const add = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
const sub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
const mul = (a, s) => ({ x: a.x * s, y: a.y * s });
const dot = (a, b) => a.x * b.x + a.y * b.y;
const len = (a) => Math.hypot(a.x, a.y);
const norm = (a) => { const l = len(a); return l ? { x: a.x / l, y: a.y / l } : { x: 0, y: 0 }; };

const B0 = (u) => (1 - u) ** 3, B1 = (u) => 3 * u * (1 - u) ** 2, B2 = (u) => 3 * u * u * (1 - u), B3 = (u) => u ** 3;
const bez = (b, t) => {
  const m = 1 - t;
  return { x: m * m * m * b[0].x + 3 * m * m * t * b[1].x + 3 * m * t * t * b[2].x + t * t * t * b[3].x, y: m * m * m * b[0].y + 3 * m * m * t * b[1].y + 3 * m * t * t * b[2].y + t * t * t * b[3].y };
};
const bez1 = (b, t) => { const m = 1 - t; return { x: 3 * m * m * (b[1].x - b[0].x) + 6 * m * t * (b[2].x - b[1].x) + 3 * t * t * (b[3].x - b[2].x), y: 3 * m * m * (b[1].y - b[0].y) + 6 * m * t * (b[2].y - b[1].y) + 3 * t * t * (b[3].y - b[2].y) }; };
const bez2 = (b, t) => { const m = 1 - t; return { x: 6 * m * (b[2].x - 2 * b[1].x + b[0].x) + 6 * t * (b[3].x - 2 * b[2].x + b[1].x), y: 6 * m * (b[2].y - 2 * b[1].y + b[0].y) + 6 * t * (b[3].y - 2 * b[2].y + b[1].y) }; };

function chord(d, f, l) { const u = [0]; for (let i = f + 1; i <= l; i++) u.push(u[i - f - 1] + len(sub(d[i], d[i - 1]))); const t = u[l - f]; return u.map((v) => (t ? v / t : 0)); }

function gen(d, f, l, u, t1, t2) {
  const p0 = d[f], p3 = d[l];
  let c00 = 0, c01 = 0, c11 = 0, x0 = 0, x1 = 0;
  for (let i = 0; i <= l - f; i++) {
    const a1 = mul(t1, B1(u[i])), a2 = mul(t2, B2(u[i]));
    c00 += dot(a1, a1); c01 += dot(a1, a2); c11 += dot(a2, a2);
    const tmp = sub(d[f + i], add(mul(p0, B0(u[i]) + B1(u[i])), mul(p3, B2(u[i]) + B3(u[i]))));
    x0 += dot(a1, tmp); x1 += dot(a2, tmp);
  }
  const det = c00 * c11 - c01 * c01;
  let al = det ? (x0 * c11 - x1 * c01) / det : 0, ar = det ? (c00 * x1 - c01 * x0) / det : 0;
  const seg = len(sub(p3, p0));
  let pl = 0; for (let i = f + 1; i <= l; i++) pl += len(sub(d[i], d[i - 1]));
  if (al < 1e-6 * seg || ar < 1e-6 * seg || al > pl || ar > pl) al = ar = seg / 3; // alça maior que o trecho: ajuste instável, cai no padrão
  return [p0, add(p0, mul(t1, al)), add(p3, mul(t2, ar)), p3];
}

function maxErr(d, f, l, b, u) {
  let m = 0, s = Math.floor((l - f + 1) / 2);
  for (let i = 1; i < l - f; i++) { const e = len(sub(bez(b, u[i]), d[f + i])); if (e >= m) { m = e; s = i; } }
  m += f * 0; s += f;
  // sentido inverso: a curva não pode fazer barriga longe do polígono original
  for (let k = 1; k < 24; k++) {
    const q = bez(b, k / 24); let best = 1e9, bi = f;
    for (let i = f; i < l; i++) { const a = d[i], c = d[i + 1], ac = sub(c, a), l2 = dot(ac, ac); let t = l2 ? dot(sub(q, a), ac) / l2 : 0; t = Math.max(0, Math.min(1, t)); const e = len(sub(q, add(a, mul(ac, t)))); if (e < best) { best = e; bi = i; } }
    if (best > m) { m = best; s = Math.min(l - 1, Math.max(f + 1, bi)); }
  }
  return [m, s];
}

function reparam(d, f, l, u, b) {
  return u.map((t, i) => {
    const df = sub(bez(b, t), d[f + i]), q1 = bez1(b, t), q2 = bez2(b, t);
    const den = dot(q1, q1) + dot(df, q2);
    return den ? t - dot(df, q1) / den : t;
  });
}

function fit(d, f, l, t1, t2, err) {
  if (l - f === 1) { const k = len(sub(d[l], d[f])) / 3; return [[d[f], add(d[f], mul(t1, k)), add(d[l], mul(t2, k)), d[l]]]; }
  let u = chord(d, f, l), b = gen(d, f, l, u, t1, t2), [m, s] = maxErr(d, f, l, b, u);
  if (m < err) return [b];
  if (m < err * 16) for (let i = 0; i < 6; i++) { u = reparam(d, f, l, u, b); b = gen(d, f, l, u, t1, t2); [m, s] = maxErr(d, f, l, b, u); if (m < err) return [b]; }
  const tc = norm(sub(d[s - 1], d[s + 1]));
  return [...fit(d, f, s, t1, tc, err), ...fit(d, s, l, mul(tc, -1), t2, err)];
}

// direção média numa janela de ~w unidades a partir do índice i, andando para o lado dir (+1/-1) no laço
function dirAt(P, i, dir, w) {
  const n = P.length; let j = i, acc = 0;
  while (acc < w) { const k = (j + dir + n) % n; acc += len(sub(P[k], P[j])); j = k; if (j === i) break; }
  return norm(sub(P[j], P[i]));
}

// pts: contorno fechado [{x,y}] ; eps: desvio máximo em unidades do desenho ; corner: ângulo mínimo (rad) de uma quina real
export function fitLoop(points, eps, { corner = 0.6, win = 6, step = 3 } = {}) {
  let P = points.map((p) => ({ x: p.x, y: p.y }));
  if (P.length > 2 && len(sub(P[0], P[P.length - 1])) < 1e-3) P.pop();
  P = P.filter((p, i) => len(sub(p, P[(i + P.length - 1) % P.length])) > 0.8); // pontos colados
  const n = P.length, isC = [];
  for (let i = 0; i < n; i++) { const a = dirAt(P, i, -1, win), b = dirAt(P, i, 1, win); isC.push(Math.acos(Math.max(-1, Math.min(1, dot(mul(a, -1), b)))) > corner); }
  for (let i = 0; i < n; i++) { // dobra seca entre dois lados longos conta como quina mesmo suave
    const a = sub(P[i], P[(i + n - 1) % n]), b = sub(P[(i + 1) % n], P[i]);
    if (len(a) > 4 && len(b) > 4 && Math.acos(Math.max(-1, Math.min(1, dot(norm(a), norm(b))))) > 0.5) isC[i] = true;
  }
  // quinas vizinhas (chanfro de um canto só): fica a de maior ângulo
  const ang = (i) => Math.acos(Math.max(-1, Math.min(1, dot(mul(dirAt(P, i, -1, win), -1), dirAt(P, i, 1, win)))));
  for (let i = 0; i < n; i++) if (isC[i]) for (let k = 1; k <= 3; k++) { const j = (i + k) % n; if (isC[j] && ang(j) <= ang(i)) isC[j] = false; }
  const idx = []; for (let i = 0; i < n; i++) if (isC[i]) idx.push(i);
  const beziers = [];
  if (idx.length === 0) { // laço liso: parte no ponto 0 com tangente central
    const t = dirAt(P, 0, 1, win), tb = dirAt(P, 0, -1, win), tc = norm(sub(t, tb));
    beziers.push(...fit([...P, P[0]], 0, n, tc, mul(tc, -1), eps));
  } else {
    for (let a = 0; a < idx.length; a++) {
      const s = idx[a], e = idx[(a + 1) % idx.length]; const seg = [];
      for (let i = s; ; i = (i + 1) % n) { seg.push(P[i]); if (i === e && seg.length > 1) break; if (seg.length > n + 1) break; }
      if (seg.length < 2) continue;
      const t1 = norm(sub(seg[Math.min(seg.length - 1, Math.max(1, Math.round(win / 4)))], seg[0])), t2 = norm(sub(seg[Math.max(0, seg.length - 1 - Math.max(1, Math.round(win / 4)))], seg[seg.length - 1]));
      beziers.push(...fit(seg, 0, seg.length - 1, seg.length > 3 ? dirAt(seg, 0, 1, win) : t1, seg.length > 3 ? dirAt(seg, seg.length - 1, -1, win) : t2, eps));
    }
  }
  const out = [];
  for (const b of beziers) {
    const L = len(sub(b[1], b[0])) + len(sub(b[2], b[1])) + len(sub(b[3], b[2])), k = Math.max(3, Math.min(80, Math.ceil(L / step)));
    for (let j = 0; j < k; j++) out.push(bez(b, j / k));
  }
  return { points: out, beziers, corners: idx.length };
}

// desvio máximo nos dois sentidos: original -> ajustado e ajustado -> original (pega barriga entre pontos)
function oneWay(A, B) {
  let m = 0; const n = B.length;
  for (const p of A) { let best = 1e9; for (let i = 0; i < n; i++) { const a = B[i], b = B[(i + 1) % n], ab = sub(b, a), l2 = dot(ab, ab); let t = l2 ? dot(sub(p, a), ab) / l2 : 0; t = Math.max(0, Math.min(1, t)); best = Math.min(best, len(sub(p, add(a, mul(ab, t))))); } m = Math.max(m, best); }
  return m;
}
export function maxDeviation(orig, fitted) {
  const dense = []; const n = orig.length;
  for (let i = 0; i < n; i++) { const a = orig[i], b = orig[(i + 1) % n], k = Math.max(1, Math.ceil(len(sub(b, a)) / 2)); for (let j = 0; j < k; j++) dense.push({ x: a.x + ((b.x - a.x) * j) / k, y: a.y + ((b.y - a.y) * j) / k }); }
  return Math.max(oneWay(dense, fitted), oneWay(fitted, orig));
}

// Ajusta apertando o erro até o desvio máximo (nos dois sentidos) caber em tol.
export function fitLoopTol(points, tol, opts) {
  let eps = tol, r;
  for (let i = 0; i < 8; i++) { r = fitLoop(points, eps, opts); r.dev = maxDeviation(points, r.points); if (r.dev <= tol) break; eps *= 0.65; }
  return r;
}
