import CaseScreens from '../CaseScreens';
import { OG } from '@/lib/og';

export const metadata = {
  title: 'Case Inventário de TI',
  description: 'Exercício autoral: dashboard para controle de ativos de TI, com gestão de colaboradores, kits de boas-vindas e devoluções.',
  alternates: {
    canonical: 'https://lucerpy.com.br/projetos/inventario-ti',
  },
  openGraph: {
    ...OG,
    title: 'Case Inventário de TI | Lucerpy',
    description: 'Exercício autoral: dashboard para controle de ativos de TI, com gestão de colaboradores, kits de boas-vindas e devoluções.',
    url: 'https://lucerpy.com.br/projetos/inventario-ti',
    images: [
      {
        url: 'https://lucerpy.com.br/cases/inventario/tela1.jpg',
        width: 1200,
        height: 750,
        alt: 'Case Inventário de TI',
      },
    ],
  },
};

export default function InventarioTI() {
  return (
    <CaseScreens
      title="Inventário de TI"
      meta="Estudo autoral, sem cliente"
      description={
        <>
          Exercício autoral: um dashboard completo para times de TI controlarem cada equipamento da empresa — notebooks, monitores, celulares, servidores — do cadastro até a devolução, com a visão de onde está tudo e com quem.
        </>
      }
      feito={["Painel para controlar os equipamentos, do cadastro à devolução", "Kits de boas-vindas com registro de saída por colaborador", "Histórico com data, colaborador e equipamento", "Versão para celular em uma coluna"]}
      lado={["Módulos", ["Ativos", "Monitores", "Celulares", "Colaboradores", "Kits", "Histórico"]]}
      dir="/cases/inventario"
      size={[1200,750]}
      zoom={{"tela3.jpg":[10,8,34,55],"tela4.jpg":[51,71,29,28],"tela5.jpg":[21,4,28,72]}}
      screens={[
        ["tela1.jpg","painel geral"],
        ["tela2.jpg","gestão de ativos"],
        ["tela3.jpg","kits de boas-vindas","Onboarding de gente também é inventário","Estoque dos kits de boas-vindas com registro de saída por colaborador."],
        ["tela4.jpg","histórico e atividade recente","Histórico de movimentação","Toda movimentação fica registrada com data, colaborador e equipamento."],
        ["tela5.jpg","versão para celular","Feito para ser usado do bolso","Cartões e gráficos se reorganizam em uma coluna no celular."],
      ]}
      heading="Controle completo, sem planilha"
      lead="Cada tela resolve uma dor real de quem gerencia parque de TI: onde está o equipamento, quem está com ele, e o que precisa de atenção agora."
      cta={["Sua empresa também perde tempo com planilha?", "Sistemas internos como este resolvem dores específicas do seu negócio — vamos conversar sobre o que faria sentido para você."]}
    />
  );
}
