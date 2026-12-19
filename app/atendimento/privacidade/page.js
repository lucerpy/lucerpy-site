import Link from 'next/link';
import styles from '../../privacidade/page.module.css';
import { OG } from '@/lib/og';
import Indice from '../../Indice';

export const metadata = {
  title: 'Política de Privacidade do Atendimento Lucerpy',
  description: 'Como a Lucerpy Digital trata dados pessoais no Atendimento Lucerpy, o sistema de atendimento pelo WhatsApp para empresas.',
  alternates: { canonical: 'https://lucerpy.com.br/atendimento/privacidade' },
  openGraph: {
    ...OG,
    title: 'Política de Privacidade do Atendimento Lucerpy | Lucerpy',
    description: 'Como a Lucerpy Digital trata dados pessoais no Atendimento Lucerpy.',
    url: 'https://lucerpy.com.br/atendimento/privacidade',
  },
};

export default function PrivacidadeAtendimento() {
  return (
    <main className={`container ${styles.container}`}>
      <div>
      <h1 className={styles.title}>Política de Privacidade</h1>
      <div className={styles.date}>Última atualização em 15 de dezembro de 2026</div>

      <div className={styles.content} data-indice="atendimento">
        <p>
          Esta política explica como a <strong>Lucerpy Digital</strong> trata dados pessoais no <strong>Atendimento Lucerpy</strong>, o sistema de atendimento pelo WhatsApp que a Lucerpy desenvolve e opera para empresas clientes, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Para o site lucerpy.com.br, vale a <Link href="/privacidade">política de privacidade do site</Link>.
        </p>

        <h2>1. Quem é responsável pelos dados</h2>
        <p>
          No Atendimento Lucerpy, cada empresa cliente é a <strong>controladora</strong> dos dados dos próprios contatos, porque decide como atende os clientes dela. A Lucerpy atua como <strong>operadora</strong> e trata esses dados só para prestar o serviço contratado, conforme as instruções da empresa cliente.
        </p>

        <h2>2. Quais dados tratamos</h2>
        <ul>
          <li>Nome do perfil e número do WhatsApp de quem conversa com a empresa cliente;</li>
          <li>Conteúdo das mensagens, imagens, áudios e documentos trocados na conversa;</li>
          <li>Dados que a própria pessoa informa no atendimento, como nome, empresa, cidade e CEP para uma cotação;</li>
          <li>Dados de acesso da equipe da empresa cliente ao painel, como nome, e-mail e o registro das ações feitas;</li>
          <li>Quando a empresa cliente conecta o próprio WhatsApp pelo Login do Facebook, recebemos só o necessário para essa conexão. Não guardamos nem usamos dados do perfil do Facebook.</li>
        </ul>

        <h2>3. Para que usamos</h2>
        <ul>
          <li>Receber e responder as mensagens no painel da empresa cliente;</li>
          <li>Permitir que um assistente virtual responda dúvidas com as informações públicas da empresa cliente e passe a conversa a uma pessoa da equipe quando necessário;</li>
          <li>Montar cotações e registros de atendimento para a empresa cliente;</li>
          <li>Manter o sistema seguro, corrigir erros e cumprir obrigações legais.</li>
        </ul>
        <p>Não vendemos dados pessoais e não usamos as conversas para publicidade.</p>

        <h2>4. Com quem compartilhamos</h2>
        <ul>
          <li><strong>Meta Platforms</strong>, pela Plataforma do WhatsApp Business, que transporta as mensagens;</li>
          <li><strong>Cloudflare</strong>, que hospeda o sistema, o banco de dados e o processamento do assistente virtual;</li>
          <li>Autoridades, quando houver obrigação legal ou ordem judicial válida, entregando só o mínimo exigido.</li>
        </ul>
        <p>
          Alguns desses fornecedores podem processar dados fora do Brasil. Nesses casos, exigimos padrões de proteção compatíveis com a LGPD.
        </p>

        <h2>5. Por quanto tempo guardamos</h2>
        <p>
          As conversas ficam guardadas enquanto forem necessárias para o atendimento da empresa cliente. O histórico importado do WhatsApp é apagado automaticamente depois de 12 meses. Quando o contrato com uma empresa cliente termina, os dados dela são apagados em até 30 dias, salvo obrigação legal de guarda.
        </p>

        <h2>6. Segurança</h2>
        <p>
          Os dados trafegam criptografados. O painel só é acessado com login individual, com senha guardada de forma protegida, e as chaves de acesso ficam em cofres criptografados. Cada empresa cliente só vê os próprios dados.
        </p>

        <h2>7. Seus direitos</h2>
        <p>
          Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade ou exclusão dos seus dados, além de informações sobre compartilhamento. Se você conversou com uma empresa cliente, o pedido pode ser feito diretamente a ela ou à Lucerpy, que encaminha. Veja como pedir a exclusão na página <Link href="/atendimento/exclusao-de-dados">Exclusão de dados</Link>. Você também pode registrar reclamação na Autoridade Nacional de Proteção de Dados (ANPD).
        </p>

        <h2>8. Alterações</h2>
        <p>Podemos atualizar esta política. A data no topo mostra a versão em vigor.</p>

        <h2>9. Contato</h2>
        <p>
          Dúvidas ou pedidos sobre seus dados podem ser enviados para <strong>lucerpy@lucerpy.com.br</strong>. Veja também os <Link href="/atendimento/termos">Termos de Uso do Atendimento Lucerpy</Link>.
        </p>
      </div>
      </div>

      <aside className={styles.side}>
        <Indice alvo="atendimento" />
      </aside>
    </main>
  );
}
