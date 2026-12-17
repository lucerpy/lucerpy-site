import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case Eduardo Serpa',
  description: 'Portfólio pessoal do fundador da Lucerpy: currículo, stack técnica, experiência, projetos e automações em código aberto numa única página.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/eduardo-serpa',
  },
  openGraph: {
    ...OG,
    title: 'Case Eduardo Serpa | Lucerpy',
    description: 'Portfólio pessoal do fundador da Lucerpy: currículo, stack técnica, experiência, projetos e automações em código aberto numa única página.',
    url: 'https://lucerpy.com.br/projetos/eduardo-serpa',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/eduardo-serpa/hero.jpeg',
        width: 1440,
        height: 900,
        alt: 'Case Eduardo Serpa',
      },
    ],
  },
};

export default function EduardoSerpa() {
  return (
    <CaseScreens
      title="Eduardo Serpa"
      meta="Landing page, portfólio pessoal"
      description={
        <>
          Portfólio pessoal de Eduardo Serpa, fundador da Lucerpy: currículo, stack técnica, experiência profissional, projetos reais e automações publicadas em código aberto, tudo numa única página de rolagem. Veja o site no ar em{' '}
            <a href="https://eduardo-serpa.vercel.app/" target="_blank" rel="noopener noreferrer">eduardo-serpa.vercel.app</a>.
        </>
      }
      feito={["Currículo, stack, experiência, projetos e automações numa única página", "Linha do tempo com o trabalho técnico de cada posição", "Cases da Lucerpy com link direto", "Repositórios de integração preparados para portfólio"]}
      lado={["Nas telas", ["Página inicial", "Stack técnica", "Experiência", "Projetos", "Automações em código aberto", "Contato"]]}
      dir="/cases/eduardo-serpa"
      size={[1440,900]}
      edge={1}
      cuts={{"stack.jpeg":[30,0],"projetos.jpeg":[0,17],"contato.jpeg":[30,0]}}
      zoom={{"experiencia.jpeg":[18,36,40,60],"projetos.jpeg":[62,43,24,40],"automacoes.jpeg":[62,41,25,33],"contato.jpeg":[12,35,52,28]}}
      screens={[
        ["hero.jpeg","página inicial"],
        ["stack.jpeg","stack técnica"],
        ["experiencia.jpeg","linha do tempo de experiência","Trajetória em linha do tempo","Cada posição vem com o trabalho técnico feito nela, não só cargo e data."],
        ["projetos.jpeg","seção de projetos","Cases da própria Lucerpy, linkados de verdade","Os cases da agência aparecem com link direto para o case completo."],
        ["automacoes.jpeg","automações em código aberto","Código de verdade","Repositórios de integração, sanitizados para portfólio."],
        ["contato.jpeg","seção de contato","Aberto sobre o que está buscando","CLT ou PJ, remoto, híbrido ou presencial."],
      ]}
      heading="Um currículo que também é prova de trabalho"
      lead="Em vez de um PDF estático, a página junta o histórico profissional com os próprios artefatos técnicos — código real, cases reais, stack real — como evidência de cada linha do currículo."
      cta={["Precisa de um portfólio que prove o que você sabe fazer?", "Currículo em página não precisa ser PDF estático — pode ser prova de trabalho de verdade."]}
    />
  );
}
