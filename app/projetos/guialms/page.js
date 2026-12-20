import CaseScreens from '../CaseScreens';
import { PAGINAS } from '../paginas';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case GuiaLMS',
  description: 'Portal de conteúdo sobre plataformas de treinamento corporativo (LMS): editorial estruturado, categorias temáticas e captura de newsletter.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/guialms',
  },
  openGraph: {
    ...OG,
    title: 'Case GuiaLMS | Lucerpy',
    description: 'Portal de conteúdo sobre plataformas de treinamento corporativo (LMS): editorial estruturado, categorias temáticas e captura de newsletter.',
    url: 'https://lucerpy.com.br/projetos/guialms',
    images: [
      { url: 'https://lucerpy.com.br/cases/guialms/guialms-home.jpg', width: 1200, height: 750, alt: 'Case GuiaLMS' },
    ],
  },
};

export default function GuiaLMS() {
  return (
    <CaseScreens
      pagina={PAGINAS.guialms}
      title="GuiaLMS"
      meta="Institucional"
      description={
        <>
          Portal editorial sobre plataformas de treinamento corporativo (LMS) — conteúdo técnico e estratégico para quem decide como capacitar um time, organizado em categorias que guiam desde a primeira pesquisa até a comparação de plataforma.
        </>
      }
      metrics={[
        ["6 seções", "Tendências, IA, Opinião, Design Instrucional e mais"],
        ["Editorial", "Estrutura pensada para leitura e para conversão"],
      ]}
      dir="/cases/guialms"
      size={[1200,750]}
      edge={0}
      cuts={{"guialms-home.jpg":[0,23],"guialms-article.jpg":[0,8],"guialms-content.jpg":[25,11]}}
      zoom={{"guialms-categories.jpg":[22,0,58,48],"guialms-article.jpg":[26,40,37,50],"guialms-content.jpg":[25,26,39,60]}}
      screens={[
        ["guialms-home.jpg","página inicial"],
        ["guialms-categories.jpg","categorias e newsletter", "Artigos separados por assunto", "Escolha do editor, newsletter e os temas do portal, cada um com o seu bloco."],
        ["guialms-article.jpg","página de artigo","Artigo com estrutura de autoridade","Autor identificado, categoria, tempo de leitura e compartilhamento fixo."],
        ["guialms-content.jpg","conteúdo aprofundado","Profundidade organizada para ser escaneada","Subtítulos, listas numeradas e destaques quebram textos longos em passos."],
      ]}
      heading="Conteúdo que também vende"
      lead="Um portal editorial não vive só de tráfego — cada seção foi pensada para também gerar lead e apoiar a decisão de compra de quem está pesquisando LMS."
      cta={["Seu conteúdo já trabalha por você?", "Um portal editorial bem estruturado educa, gera autoridade e converte — tudo ao mesmo tempo."]}
    />
  );
}
