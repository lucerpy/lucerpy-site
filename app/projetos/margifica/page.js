import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';
import { PAGINAS } from '../paginas';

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

export default function Margifica() {
  return (
    <CaseScreens
      title="Margifica"
      pagina={PAGINAS.margifica}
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
        ['testar-112.jpg', 'teste com um produto e a sobra em cada canal'],
        ['respostas-112b.jpg', 'as três respostas antes de decidir o preço', 'Três respostas antes do preço', 'Quanto sobra neste preço, se o preço é bom e quanto cobrar para sobrar o que você quer.'],
        ['precos-112.jpg', 'planos e preços', 'Teste e planos à vista', '7 dias de teste sem cartão. Depois, Profissional a R$ 49,90 ou Escala a R$ 249,90 por mês.'],
      ]}
      heading="A conta antes do anúncio"
      lead="Mercado Livre, Shopee, TikTok Shop, SHEIN, loja online, loja física e atacado."
      cta={['Venda em mais de um canal?', 'Teste com um produto seu. São 7 dias grátis, sem cartão.']}
    />
  );
}
