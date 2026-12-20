import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

const DESCRICAO = 'Margifica, produto da própria Lucerpy: preço e margem em 7 canais de venda, já com comissão, frete e imposto.';

export const metadata = {
  title: 'Margifica',
  description: DESCRICAO,
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/margifica',
  },
  openGraph: {
    ...OG,
    title: 'Margifica | Lucerpy',
    description: DESCRICAO,
    url: 'https://lucerpy.com.br/projetos/margifica',
    images: [{ url: 'https://lucerpy.com.br/cases/margifica/inicio.jpg', width: 1830, height: 1144, alt: 'Margifica: página inicial' }],
  },
};

// começo da página pública (margifica.com.br), em fatias [arquivo, largura, altura]
const fatias = (tipo, largura, alturas) => alturas.map((h, i) => [`/cases/margifica/trecho-${tipo}-${i + 1}.avif`, largura, h]);
// fim: a rolagem para em "Teste com um produto" (computador) e no cartão de preço (celular)
const PAGINA = { pc: fatias('pc', 2880, [1570, 1570, 1570, 1568]), cel: fatias('cel', 780, [1300, 1300]), fim: [2664 / 2880, 1420 / 780, 1950 / 2880] };

export default function Margifica() {
  return (
    <CaseScreens
      title="Margifica"
      pagina={PAGINA}
      meta="Produto próprio da Lucerpy"
      description={
        <>
          O preço que dá lucro na sua loja pode dar prejuízo no marketplace. O <a href="https://margifica.com.br/" target="_blank" rel="noopener noreferrer">Margifica</a> mostra quanto sobra em cada canal antes de anunciar, já sem comissão, frete e imposto.
        </>
      }
      feito={['Preço e margem em 7 canais', 'Comissão, frete e imposto já na conta', 'Comparação dos canais lado a lado', 'Importação de planilha', 'Histórico de cada preço']}
      dir="/cases/margifica"
      size={[1830, 1144]}
      screens={[
        ['inicio.jpg', 'página inicial'],
        ['testar.jpg', 'teste com um produto e a sobra em cada canal'],
        ['respostas.jpg', 'as três respostas antes de decidir o preço', 'Três respostas antes do preço', 'Quanto sobra neste preço, se o preço é bom e quanto cobrar para sobrar o que você quer.'],
        ['precos.jpg', 'planos e preços', 'Teste e planos à vista', '7 dias de teste sem cartão. Depois, Profissional a R$ 49,90 ou Escala a R$ 249,90 por mês.'],
      ]}
      heading="A conta antes do anúncio"
      lead="Mercado Livre, Shopee, TikTok Shop, SHEIN, loja online, loja física e atacado."
      cta={['Venda em mais de um canal?', 'Teste com um produto seu. São 7 dias grátis, sem cartão.']}
    />
  );
}
