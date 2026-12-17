import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case NK3IT',
  description: 'Site institucional para a NK3IT, empresa de infraestrutura e suporte de TI, focado em geração de leads corporativos.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/nk3it',
  },
  openGraph: {
    ...OG,
    title: 'Case NK3IT | Lucerpy',
    description: 'Site institucional para a NK3IT, empresa de infraestrutura e suporte de TI, focado em geração de leads corporativos.',
    url: 'https://lucerpy.com.br/projetos/nk3it',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/nk3it/tela1.jpg',
        width: 1200,
        height: 750,
        alt: 'Case NK3IT',
      },
    ],
  },
};

export default function NK3IT() {
  return (
    <CaseScreens
      title="NK3IT"
      meta="Cliente, institucional"
      description={
        <>
          Site institucional para a NK3IT, empresa de infraestrutura e suporte de TI: gestão de cloud, backup, segurança e Microsoft 365 para empresas que não podem parar. O desafio era transmitir a mesma confiabilidade que a NK3IT entrega no mercado.
        </>
      }
      feito={["Site institucional para geração de leads corporativos", "Processo de trabalho explicado em três cartões", "Avaliações de clientes com nome e nota", "Convite para agendar na seção final"]}
      lado={["Serviços apresentados", ["Gestão de cloud", "Backup", "Segurança", "Microsoft 365"]]}
      dir="/cases/nk3it"
      size={[1830,1144]}
      edge={0}
      cuts={{"tela1.jpg":[0,22],"tela2.jpg":[5,50],"tela3.jpg":[0,12],"tela4.jpg":[12,22],"tela5.jpg":[3,0]}}
      zoom={{"tela3.jpg":[14,22,32,64],"tela4.jpg":[13,14,48,58],"tela5.jpg":[23,4,54,32]}}
      screens={[
        ["tela1.jpg","página inicial"],
        ["tela2.jpg","resultados e estatísticas"],
        ["tela3.jpg","como trabalhamos","O processo, não só o resultado","Três cartões tiram o mistério de “o que eu estou contratando exatamente”."],
        ["tela4.jpg","avaliações de clientes","Avaliações reais, sem enfeite","Depoimentos com nome e nota de clientes reais fecham a argumentação."],
        ["tela5.jpg","chamada final para contato","Um convite direto pra agenda","A seção final repete o CTA de agendamento, com a mesma identidade do hero."],
      ]}
      heading="Confiança técnica, sem perder impacto visual"
      lead="Infraestrutura de TI é um serviço que se vende pela confiança. Cada seção do site foi pensada para reforçar solidez sem abrir mão de um visual moderno e tecnológico."
      cta={["Sua empresa precisa transmitir essa confiança?", "Vamos conversar sobre como construir um site institucional que vende autoridade técnica."]}
    />
  );
}
