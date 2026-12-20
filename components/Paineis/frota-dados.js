// Demonstração: TUDO aqui é inventado por uma conta fixa (mesmo resultado sempre). Nada vem de empresa real.
export const AREAS = ['Área Norte', 'Área Sul', 'Área Leste', 'Área Oeste'];
export const MESES = ['Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
export const SITUACOES = ['Em operação', 'Em manutenção', 'Parado'];

const sorte = (a, b, c) => {
  const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return x - Math.floor(x);
};

// meses mais caros e mais baratos, para o gráfico não sair uma parede lisa
const PESO = [0.82, 0.9, 0.86, 1.04, 0.93, 1.12, 0.96, 1.18, 1.02, 0.88, 1.1];

const VEICULOS = Array.from({ length: 48 }, (_, i) => ({
  nome: `Veículo ${String(i + 1).padStart(3, '0')}`,
  area: AREAS[i % AREAS.length],
}));

// um veículo num mês: situação, custo em reais e o que pede atenção
function noMes(v, i, m) {
  const s = sorte(i, m, 1);
  const situacao = s < 0.12 ? SITUACOES[1] : s < 0.19 ? SITUACOES[2] : SITUACOES[0];
  const multa = sorte(i, m, 2) < 0.07;
  const documento = sorte(i, m, 3) < 0.1;
  const custo = Math.round((900 + sorte(i, m, 4) * 1400 + (situacao === SITUACOES[1] ? 1800 : 0) + (multa ? 300 : 0)) * PESO[m]);
  return { ...v, situacao, multa, documento, custo };
}

const soma = (lista) => lista.reduce((t, v) => t + v.custo, 0);

// Tudo que o painel mostra sai daqui, da mesma lista: por isso os totais fecham com as partes.
export function painel(area, mes) {
  const frota = (m) => VEICULOS.map((v, i) => noMes(v, i, m)).filter((v) => area === 'todas' || v.area === area);
  const agora = frota(mes);
  const conta = (s) => agora.filter((v) => v.situacao === s).length;
  return {
    total: agora.length,
    situacoes: SITUACOES.map((s) => [s, conta(s)]),
    documentos: agora.filter((v) => v.documento).length,
    custo: soma(agora),
    meses: Array.from({ length: 6 }, (_, k) => mes - 5 + k).map((m) => [MESES[m], soma(frota(m))]),
    atencao: [
      ...agora.filter((v) => v.documento).map((v) => ({ ...v, tipo: 'documento', texto: 'documento vence neste mês' })),
      ...agora.filter((v) => v.situacao === SITUACOES[2]).map((v) => ({ ...v, tipo: 'parado', texto: 'parado, sem uso' })),
      ...agora.filter((v) => v.multa).map((v) => ({ ...v, tipo: 'multa', texto: 'multa nova' })),
    ],
    maiores: [...agora].sort((a, b) => b.custo - a.custo).slice(0, 5),
  };
}
