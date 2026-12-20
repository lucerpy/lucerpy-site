import CaseScreens from '../CaseScreens';
import { PAGINAS } from '../paginas';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case Torqx Testing Equipment',
  description: 'Loja Shopify para a Torqx, distribuidora exclusiva AW Dynamometer na América Latina: catálogo técnico, páginas de produto e captura de leads B2B.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/torqx',
  },
  openGraph: {
    ...OG,
    title: 'Case Torqx Testing Equipment | Lucerpy',
    description: 'Loja Shopify para a Torqx, distribuidora exclusiva AW Dynamometer na América Latina: catálogo técnico, páginas de produto e captura de leads B2B.',
    url: 'https://lucerpy.com.br/projetos/torqx',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/torqx/torqx-top.jpg',
        width: 1200,
        height: 750,
        alt: 'Case Torqx Testing Equipment',
      },
    ],
  },
};

export default function Torqx() {
  return (
    <CaseScreens
      pagina={PAGINAS.torqx}
      title="Torqx Testing Equipment"
      meta="E-commerce"
      description={
        <>
          Loja Shopify para a Torqx, distribuidora exclusiva da AW Dynamometer na América Latina — equipamentos de teste para tratores e motores usados por marcas como John Deere, Case IH e New Holland. Um catálogo técnico que precisa vender para engenheiro, não para consumidor final.
        </>
      }
      feito={["Loja com catálogo técnico", "Cada característica do equipamento com a sua justificativa", "Formulário de orçamento que pede empresa e WhatsApp", "Página de produto com galeria e evolução do modelo"]}
      lado={["Tecnologias", ["Shopify"]]}
      dir="/cases/torqx"
      size={[1200,750]}
      edge={0}
      cuts={{"torqx-top.jpg":[0,23],"torqx-mid.jpg":[3,9],"torqx-check.jpg":[4,3],"torqx-form.jpg":[5,0],"torqx-bottom.jpg":[0,8]}}
      zoom={{"torqx-mid.jpg":[16,3,68,44],"torqx-check.jpg":[18.3,41.5,20.6,50],"torqx-form.jpg":[26,20.5,23.5,37.5],"torqx-bottom.jpg":[53,8,25,56]}}
      screens={[
        ["torqx-top.jpg","página inicial"],
        ["torqx-mid.jpg","logos de clientes e conteúdo técnico", "Quem usa e por que confiar", "As marcas atendidas e a explicação de por que a AW é referência em dinamômetros."],
        ["torqx-check.jpg","benefícios e características do produto","Cada característica, com sua própria justificativa","Cada recurso do equipamento vem com o porquê ele importa para quem opera a máquina."],
        ["torqx-form.jpg","formulário de orçamento e equipe","O pedido de orçamento chega qualificado","O formulário pede empresa e WhatsApp junto com o e-mail."],
        ["torqx-bottom.jpg","página de produto","Uma página de produto que também educa","Galeria e a evolução técnica do modelo."],
      ]}
      heading="Venda técnica não é venda de impulso"
      lead="Quem compra um dinamômetro industrial pesquisa, compara especificação e quer prova antes de pedir orçamento. Cada página da loja foi pensada para esse tipo de decisão."
      cta={["Seu catálogo técnico merece uma loja à altura?", "Produto complexo não precisa de site complicado — precisa de estrutura pensada pra quem decide com base em especificação, não em impulso."]}
    />
  );
}
