// cor = fundo da página do projeto, visível enquanto a fatia carrega.
// Começo da página pública de cada cliente, em fatias [arquivo, largura, altura], para a abertura do case.
// fim = onde a rolagem para, em px da página / largura dela: [centro da seção no computador, idem no
// celular, topo dela (tela em pé)]. NK3IT, Weaver e Inventário de TI ficam sem: seguem com as telas paradas.
const fatias = (nome, tipo, largura, alturas, prefixo = 'trecho') => alturas.map((h, i) => [`/cases/${nome}/${prefixo}-${tipo}-${i + 1}.avif`, largura, h]);

export const PAGINAS = {
  'conceito-metais': { cor: '#f6f6f6', pc: fatias('conceito-metais', 'pc', 1428, [856, 856]), cel: fatias('conceito-metais', 'cel', 780, [998, 998, 998]), fim: [840 / 1428, 663 / 390, 505 / 1428] },
  'loren-metais': { cor: '#ffffff', pc: fatias('loren-metais', 'pc', 2286, [1356, 1355], 'trecho2'), cel: fatias('loren-metais', 'cel', 390, [764], 'trecho2'), fim: [1345 / 2286, 422 / 390, 800 / 2286] },
  'cavent': { cor: '#ffffff', pc: fatias('cavent', 'pc', 2880, [1544, 1544, 1544, 1544], 'trecho2'), cel: fatias('cavent', 'cel', 780, [1267, 1267, 1266], 'trecho2'), fim: [1304 / 1440, 646 / 390, 921 / 1440] },
  'torqx': { cor: '#ffffff', pc: fatias('torqx', 'pc', 2880, [1323, 1323, 1323, 1323, 1322], 'trecho2'), cel: fatias('torqx', 'cel', 780, [1134, 1134, 1132], 'trecho2'), fim: [1070 / 1440, 576 / 390, 720 / 1440] },
  'guialms': { cor: '#ffffff', pc: fatias('guialms', 'pc', 2880, [1580, 1580], 'trecho2'), cel: fatias('guialms', 'cel', 780, [1134, 1134, 1132], 'trecho2'), fim: [1580 / 1440, 718 / 390, 1040 / 1440] },
  'eduardo-serpa': { cor: '#0c0d11', pc: fatias('eduardo-serpa', 'pc', 2880, [1566, 1566, 1566, 1566]), cel: fatias('eduardo-serpa', 'cel', 780, [1000, 1000, 1000, 1000]), fim: [1350 / 1440, 688 / 390, 904 / 1440] },
  'margifica': { cor: '#ff8a0f', pc: fatias('margifica', 'pc', 2880, [1570, 1570, 1570, 1568]), cel: fatias('margifica', 'cel', 780, [1300, 1300]), fim: [1332 / 1440, 710 / 390, 975 / 1440] },
};
