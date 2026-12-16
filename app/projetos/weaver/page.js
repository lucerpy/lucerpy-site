import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case Weaver',
  description: 'E-commerce de streetwear e cultura skate para a Weaver: shapes, apparel e sneakers com identidade forte de marca.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/weaver',
  },
  openGraph: {
    ...OG,
    title: 'Case Weaver | Lucerpy',
    description: 'E-commerce de streetwear e cultura skate para a Weaver: shapes, apparel e sneakers com identidade forte de marca.',
    url: 'https://lucerpy.com.br/projetos/weaver',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/weaver/tela1.jpg',
        width: 1200,
        height: 750,
        alt: 'Case Weaver',
      },
    ],
  },
};

export default function Weaver() {
  return (
    <CaseScreens
      title="Weaver"
      meta="Cliente, e-commerce"
      description={
        <>
          E-commerce de streetwear e cultura skate: shapes, apparel e sneakers com identidade forte de marca. O desafio era vender produto sem perder a autenticidade da cena — nada de loja genérica com cara de catálogo.
        </>
      }
      metrics={[
        ["3", "Categorias de produto integradas"],
        ["100%", "Identidade visual autoral"],
        ["Editorial", "Blog de cultura street nativo da loja"],
      ]}
      dir="/cases/weaver"
      size={[1200,750]}
      edge={0}
      cuts={{"tela2.jpg":[13,9],"tela3.jpg":[14,6],"tela4.jpg":[22,0],"tela5.jpg":[20,0]}}
      zoom={{"tela3.jpg":[51,17,45,75],"tela4.jpg":[2,28,40,70],"tela5.jpg":[1,25,40,74]}}
      screens={[
        ["tela1.jpg","página inicial"],
        ["tela2.jpg","a voz das ruas"],
        ["tela3.jpg","curadoria de fotos","Curadoria visual como vitrine","Um mosaico de fotos reais de skatistas substitui o grid de produto."],
        ["tela4.jpg","catálogo de shapes","O catálogo, quando finalmente chega","Depois da cultura, os produtos entram com preço visível e chamada clara."],
        ["tela5.jpg","blog de cultura street","Conteúdo editorial nativo da loja","Um blog sobre cultura street mantém o visitante voltando."],
      ]}
      heading="Vender produto contando uma cultura"
      lead="Quem compra streetwear compra identidade, não só peça de roupa. Cada seção da loja foi construída para reforçar a cena skate antes de empurrar o carrinho de compras."
      cta={["Sua marca merece essa autenticidade?", "Vamos conversar sobre como construir um e-commerce que vende identidade, não só produto."]}
    />
  );
}
