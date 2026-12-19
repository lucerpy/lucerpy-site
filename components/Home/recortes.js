// Recortes das telas reais, sem o menu do cliente (public/cases/inicio). [largura, altura] reais:
// nada é mostrado maior que isto.
export const RECORTES = {
  'conceito-metais': [1040, 780],
  'loren-metais': [982, 737],
  'cavent-engenharia': [1320, 990],
  nk3it: [860, 645],
  torqx: [808, 325],
  weaver: [888, 666],
  guialms: [676, 507],
  'eduardo-serpa': [800, 600],
};

export const recorte = (href) => {
  const slug = href.split('/').pop();
  const [width, height] = RECORTES[slug];
  return { src: `/cases/inicio/${slug}.avif`, width, height };
};
