import Link from 'next/link';
import styles from '../../privacidade/page.module.css';
import { OG } from '@/lib/og';
import Indice from '../../Indice';

export const metadata = {
  title: 'Termos de Uso do Atendimento Lucerpy',
  description: 'Termos de uso do Atendimento Lucerpy, o sistema de atendimento pelo WhatsApp desenvolvido e operado pela Lucerpy Digital.',
  alternates: { canonical: 'https://lucerpy.com.br/atendimento/termos' },
  openGraph: {
    ...OG,
    title: 'Termos de Uso do Atendimento Lucerpy | Lucerpy',
    description: 'Termos de uso do Atendimento Lucerpy.',
    url: 'https://lucerpy.com.br/atendimento/termos',
  },
};

export default function TermosAtendimento() {
  return (
    <main className={`container ${styles.container}`}>
      <div>
      <h1 className={styles.title}>Termos de Uso</h1>
      <div className={styles.date}>Última atualização em 15 de dezembro de 2026</div>

      <div className={styles.content} data-indice="atendimento">
        <p>
          Estes termos valem para o uso do <strong>Atendimento Lucerpy</strong>, o sistema de atendimento pelo WhatsApp desenvolvido e operado pela <strong>Lucerpy Digital</strong> para empresas clientes.
        </p>

        <h2>1. O serviço</h2>
        <p>
          O Atendimento Lucerpy conecta o número de WhatsApp Business da empresa cliente a um painel de atendimento, com logins para a equipe, um assistente virtual opcional e registros de cotações. A conexão usa a Plataforma oficial do WhatsApp Business, da Meta.
        </p>

        <h2>2. Responsabilidades da empresa cliente</h2>
        <ul>
          <li>Ser a titular do número de WhatsApp conectado e ter autorização para usá-lo;</li>
          <li>Cumprir as políticas do WhatsApp Business e da Meta, incluindo as regras de mensagens e de consentimento;</li>
          <li>Usar o serviço só para atender os próprios clientes, sem envio de spam ou de conteúdo ilegal;</li>
          <li>Manter em sigilo os logins da equipe e desativar quem não deve mais ter acesso;</li>
          <li>Informar aos próprios clientes como trata os dados deles, como controladora.</li>
        </ul>

        <h2>3. Responsabilidades da Lucerpy</h2>
        <ul>
          <li>Operar o sistema com cuidado e segurança, tratando os dados só para prestar o serviço;</li>
          <li>Não vender nem usar os dados da empresa cliente para outros fins;</li>
          <li>Avisar a empresa cliente sobre incidentes de segurança que afetem os dados dela.</li>
        </ul>

        <h2>4. Assistente virtual</h2>
        <p>
          As respostas automáticas usam as informações fornecidas pela empresa cliente e podem conter erros. A empresa cliente define quando o assistente responde sozinho, quando só sugere respostas e quando a conversa passa para uma pessoa da equipe.
        </p>

        <h2>5. Custos da Meta</h2>
        <p>
          As mensagens enviadas pela Plataforma do WhatsApp Business podem ser cobradas pela Meta conforme a tabela dela. Esses valores são da empresa cliente, salvo acordo diferente com a Lucerpy.
        </p>

        <h2>6. Disponibilidade e encerramento</h2>
        <p>
          O serviço depende de fornecedores como a Meta e a Cloudflare e pode ter interrupções. A empresa cliente pode encerrar o uso a qualquer momento, desconectando o número pelo próprio app do WhatsApp Business. Depois do encerramento, os dados são apagados conforme a <Link href="/atendimento/privacidade">Política de Privacidade do Atendimento Lucerpy</Link>.
        </p>

        <h2>7. Lei e foro</h2>
        <p>Estes termos seguem a lei brasileira. Fica eleito o foro da comarca da sede da Lucerpy para resolver qualquer questão.</p>

        <h2>8. Contato</h2>
        <p>Dúvidas sobre estes termos podem ser enviadas para <strong>lucerpy@lucerpy.com.br</strong>.</p>
      </div>
      </div>

      <aside className={styles.side}>
        <Indice alvo="atendimento" />
      </aside>
    </main>
  );
}
