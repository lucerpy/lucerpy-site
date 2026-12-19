// Projetos reais para o Início. Inventário e os conceitos ficam de fora (sem cliente).
// ano: null = o repositório não diz; só preencher com a resposta do dono.
// telaCheia: false = o original é menor que 1690 px de largura e esticaria.
// lista: recorte 4:3. foto: original, sempre pelo next/image.
const p = (slug, nome, servico, foto, largura, altura) => ({
  href: `/projetos/${slug}`,
  nome,
  servico,
  ano: null,
  foto: `/cases/${foto}`,
  largura,
  altura,
  telaCheia: largura >= 1690,
  lista: `/cases/lista/${slug}.avif`,
});

export const PROJETOS_INICIO = [
  p('conceito-metais', 'Conceito Metais', 'E-commerce, Shopify', 'conceito-metais/antes-depois/depois-inicio.jpg', 1440, 900),
  p('loren-metais', 'Loren Metais', 'E-commerce, Loja Integrada', 'loren-metais/antes-depois/depois-inicio.jpg', 1440, 900),
  p('cavent-engenharia', 'Cavent Engenharia', 'Site institucional', 'cavent/tela1.jpeg', 1830, 1144),
  p('nk3it', 'NK3IT', 'Site institucional', 'nk3it/tela1.jpg', 1830, 1144),
  p('torqx', 'Torqx', 'E-commerce, Shopify', 'torqx/torqx-form.jpg', 1200, 750),
  p('weaver', 'Weaver', 'E-commerce', 'weaver/tela1.jpg', 1200, 750),
  p('guialms', 'GuiaLMS', 'Site institucional e de conteúdo', 'guialms/guialms-home.jpg', 1200, 750),
  // Portfólio do próprio fundador da Lucerpy.
  p('eduardo-serpa', 'Eduardo Serpa', 'Landing page, portfólio', 'eduardo-serpa/stack-alta.jpg', 3840, 2400),
];
