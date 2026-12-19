// Recortes das telas reais, sem o menu do cliente (public/cases/inicio). [largura, altura] reais:
// nada é mostrado maior que isto.
export const RECORTES = {
  'conceito-metais': [1040, 780],
  'loren-metais': [982, 737],
  'cavent-engenharia': [1320, 990],
  nk3it: [860, 645],
  torqx: [433, 325],
  weaver: [888, 666],
  guialms: [676, 507],
  'eduardo-serpa': [800, 600],
};

export const recorte = (href) => {
  const slug = href.split('/').pop();
  const [width, height] = RECORTES[slug];
  // a Torqx não tem captura grande sem números: foto menor, só o miolo do trator
  return { src: `/cases/inicio/${slug === 'torqx' ? 'torqx-capa' : slug}.avif`, width, height };
};

// 16:9 da capa e da lista (faixa-*): a menor tem 576 px de largura, e é o máximo em que aparecem.
export const miniatura = (href) => ({ src: `/cases/inicio/faixa-${href.split('/').pop()}.avif`, width: 576, height: 324 });
