import { COR_CLIENTE } from './clientes';

// Um por cliente: captura, cor tirada da própria tela e a cor de texto com contraste sobre ela.
// Usado no mosaico da Home; o painel do cabeçalho pode usar os mesmos dados.
const BRANCO = '#FFFFFF';
const GRAFITE = '#16181F';

const cliente = (slug, nome, tipo, tela, texto, cor) => {
  const href = `/projetos/${slug}`;
  return { href, nome, tipo, tela, texto, cor: cor || COR_CLIENTE[href] };
};

export const CLIENTES = [
  cliente('conceito-metais', 'Conceito Metais', 'E-commerce, Shopify', '/cases/conceito-metais/antes-depois/depois-inicio.jpg', GRAFITE),
  cliente('loren-metais', 'Loren Metais', 'E-commerce, Loja Integrada', '/cases/loren-metais/antes-depois/depois-inicio.jpg', GRAFITE),
  cliente('cavent-engenharia', 'Cavent Engenharia', 'Institucional', '/cases/cavent/tela1.jpeg', BRANCO),
  cliente('nk3it', 'NK3IT', 'Institucional', '/cases/nk3it/tela1.jpg', BRANCO),
  cliente('torqx', 'Torqx', 'E-commerce, Shopify', '/cases/torqx/torqx-top.jpg', BRANCO, '#C81E3A'),
  cliente('weaver', 'Weaver', 'E-commerce', '/cases/weaver/tela1.jpg', GRAFITE, '#EE5A16'),
  cliente('guialms', 'GuiaLMS', 'Institucional, conteúdo', '/cases/guialms/guialms-home.jpg', BRANCO, '#4A45C4'),
];

// Seção Projetos da Home: os que não estão na abertura. Inventário é estudo autoral, sem cliente.
export const MOSAICO = [
  ...CLIENTES.slice(4),
  // Produto próprio, não é cliente.
  cliente('margifica', 'Margifica', 'Produto próprio da Lucerpy', '/cases/margifica/inicio.jpg', BRANCO, '#1B2A4A'),
  cliente('eduardo-serpa', 'Eduardo Serpa', 'Landing page, portfólio', '/cases/eduardo-serpa/hero.jpeg', GRAFITE, '#E8A659'),
  cliente('inventario-ti', 'Inventário de TI', 'Estudo, sem cliente', '/cases/inventario/tela1.jpg', BRANCO, '#3A4155'),
];
