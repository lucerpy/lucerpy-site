import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case Cavent Engenharia',
  description: 'Redesign completo focado em conversão de leads B2B para a Cavent Engenharia.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/cavent-engenharia',
  },
  openGraph: {
    ...OG,
    title: 'Case Cavent Engenharia | Lucerpy',
    description: 'Redesign completo focado em conversão de leads B2B para a Cavent Engenharia.',
    url: 'https://lucerpy.com.br/projetos/cavent-engenharia',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/cavent/tela1.jpeg',
        width: 1200,
        height: 800,
        alt: 'Case Cavent Engenharia',
      },
    ],
  },
};

export default function CaventEngenharia() {
  return (
    <CaseScreens
      title="Cavent Engenharia"
      meta="Institucional"
      description={
        <>
          Redesign completo do site institucional focado em conversão de leads B2B. A Cavent precisava transmitir a mesma autoridade e precisão que aplicam em seus projetos de engenharia.
        </>
      }
      feito={["Redesign completo do site institucional", "Diferenciais técnicos apresentados com clareza", "Serviços com a foto da obra real", "Portfólio com nome do cliente e escopo", "Linha do tempo da empresa"]}
      lado={["Nas telas", ["Página inicial", "Comparativo com o mercado comum", "Serviços de engenharia", "Portfólio de projetos", "Linha do tempo institucional"]]}
      dir="/cases/cavent"
      size={[1830,1144]}
      edge={1}
      cuts={{"tela2.jpeg":[17,0],"tela3.jpeg":[18,5],"tela4.jpeg":[26,4],"tela5.jpeg":[0,13]}}
      zoom={{"tela3.jpeg":[27,22,46,68],"tela4.jpeg":[27,28,46,63],"tela5.jpeg":[50,20,34,66]}}
      screens={[
        ["tela1.jpeg","página inicial"],
        ["tela2.jpeg","comparativo entre mercado comum e Cavent"],
        ["tela3.jpeg","serviços de engenharia","Serviços com contexto técnico","Cada frente de atuação aparece com a foto da obra real, não um ícone genérico."],
        ["tela4.jpeg","portfólio de projetos","Portfólio técnico em destaque","Projetos executados aparecem com nome do cliente e escopo real."],
        ["tela5.jpeg","linha do tempo institucional","A história por trás da entrega","Uma linha do tempo humaniza uma marca técnica sem perder a autoridade."],
      ]}
      heading="Design focado em conversão"
      lead="Apresentação clara dos diferenciais técnicos sem abrir mão de uma estética refinada e moderna."
      cta={["Quer resultados como este?", "Vamos conversar sobre as metas da sua empresa e como o design pode te ajudar a alcançá-las."]}
    />
  );
}
