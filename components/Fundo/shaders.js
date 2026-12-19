export const VERTICE = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

// Retícula grossa em preto e lima: um ponto por célula, raio pelo brilho da foto. uRastro (canvas
// pequeno) guarda por onde o mouse passou: R = força, G/B = direção. Ali os pontos engrossam, são
// empurrados e a foto aparece nítida. Na troca, a foto nova entra bloco a bloco, em corte seco.
export const FRAGMENTO = `
precision highp float;
uniform sampler2D uA, uB, uRastro;
uniform vec2 uRes, uTamA, uTamB;
uniform float uCelula, uBloco, uTroca;
uniform float uGraoA, uGraoB; // tamanho do ponto de cada foto (1 = normal)
uniform vec3 uFundo, uLima;
uniform vec4 uFocoA, uFocoB; // tela em pé: ponto dos olhos (xy), largura a mostrar (z), altura na tela (w)

vec2 cobre(vec2 px, vec2 tam, vec4 foco) {
  // tela em pé: cada foto tem o seu enquadramento, rosto no meio
  if (uRes.y > uRes.x && foco.z > 0.0) {
    float z = min(uRes.x / (foco.z * tam.x), uRes.y / (tam.x * 0.7292));
    return foco.xy + (px - vec2(uRes.x * 0.5, uRes.y * foco.w)) / (tam * z);
  }
  float s = max(uRes.x / tam.x, uRes.y / tam.y);
  vec2 sobra = uRes - tam * s;
  // mesmo enquadramento do <img>: 68% na horizontal, topo na vertical.
  // Em tela muito larga a foto sobe um pouco, para os olhos ficarem acima do título.
  float sobe = tam.y * s * 0.073 * smoothstep(2.0, 2.35, uRes.x / uRes.y);
  return (px - vec2(sobra.x * 0.68, -sobe)) / (tam * s);
}
float nova(vec2 px) {
  vec2 b = floor(px / uBloco);
  float acaso = fract(sin(dot(b, vec2(12.9898, 78.233))) * 43758.5453);
  float onda = (b.x + b.y) * uBloco / (uRes.x + uRes.y);
  return step(onda * 0.7 + acaso * 0.3, uTroca * 1.02 - 0.01);
}
float tom(vec2 px) {
  bool b = nova(px) > 0.5;
  vec2 uv = b ? cobre(px, uTamB, uFocoB) : cobre(px, uTamA, uFocoA);
  float v = b ? texture2D(uB, uv).r : texture2D(uA, uv).r;
  // em pé a foto não enche a tela: a borda dela some no escuro em vez de borrar ou cortar reto
  if (uRes.y > uRes.x) v *= smoothstep(0.0, 0.05, uv.x) * smoothstep(0.0, 0.05, 1.0 - uv.x) * smoothstep(0.0, 0.015, uv.y) * smoothstep(0.0, 0.05, 1.0 - uv.y);
  return pow(clamp(v, 0.0, 1.0), 1.7);
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float celula = uCelula * (nova(px) > 0.5 ? uGraoB : uGraoA);
  vec3 r = texture2D(uRastro, px / uRes).rgb;
  float forca = r.r;
  vec2 empurrao = (r.gb - 0.502) * 2.0 * forca * celula * 2.4;
  vec2 q = px - empurrao;
  // grade girada 45 graus, como retícula de gráfica
  mat2 gira = mat2(0.7071, 0.7071, -0.7071, 0.7071);
  vec2 g = gira * q;
  vec2 centro = (floor(g / celula) + 0.5) * celula;
  vec2 centroTela = vec2(centro.x * gira[0][0] + centro.y * gira[0][1], centro.x * gira[1][0] + centro.y * gira[1][1]);
  float v = tom(centroTela);
  float raio = celula * 0.6 * sqrt(v) * (1.0 + forca * 0.6);
  float ponto = (1.0 - smoothstep(raio - 1.0, raio + 1.0, distance(g, centro))) * step(0.02, v);
  vec3 cor = mix(uFundo, uLima, ponto);
  // sob o rastro a foto aparece nítida, ainda em preto e lima
  float nitida = smoothstep(0.12, 0.6, forca);
  cor = mix(cor, mix(uFundo, uLima * 0.2 + vec3(0.8), sqrt(tom(q))), nitida);
  gl_FragColor = vec4(cor, 1.0);
}
`;
