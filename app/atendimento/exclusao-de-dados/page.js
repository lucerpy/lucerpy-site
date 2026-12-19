import Link from 'next/link';
import styles from '../../privacidade/page.module.css';
import { OG } from '@/lib/og';
import Indice from '../../Indice';

export const metadata = {
  title: 'Exclusão de Dados do Atendimento Lucerpy',
  description: 'Como pedir a exclusão dos seus dados tratados no Atendimento Lucerpy, o sistema de atendimento pelo WhatsApp da Lucerpy Digital.',
  alternates: { canonical: 'https://lucerpy.com.br/atendimento/exclusao-de-dados' },
  openGraph: {
    ...OG,
    title: 'Exclusão de Dados do Atendimento Lucerpy | Lucerpy',
    description: 'Como pedir a exclusão dos seus dados tratados no Atendimento Lucerpy.',
    url: 'https://lucerpy.com.br/atendimento/exclusao-de-dados',
  },
};

export default function ExclusaoDeDados() {
  return (
    <main className={`container ${styles.container}`}>
      <div>
      <h1 className={styles.title}>Exclusão de Dados</h1>
      <div className={styles.date}>Última atualização em 15 de dezembro de 2026</div>

      <div className={styles.content} data-indice="atendimento">
        <p>
          Aqui está como pedir a exclusão dos seus dados tratados no <strong>Atendimento Lucerpy</strong>, o sistema de atendimento pelo WhatsApp operado pela <strong>Lucerpy Digital</strong>.
        </p>

        <h2>1. Se você conversou com uma empresa pelo WhatsApp</h2>
        <ul>
          <li>Envie um e-mail para <a href="mailto:lucerpy@lucerpy.com.br?subject=Exclus%C3%A3o%20de%20dados"><strong>lucerpy@lucerpy.com.br</strong></a> com o assunto &quot;Exclusão de dados&quot;;</li>
          <li>Informe o número de WhatsApp usado na conversa e o nome da empresa com quem você falou;</li>
          <li>Confirmamos o pedido e apagamos as conversas e os dados ligados a esse número em até 15 dias, avisando a empresa cliente. Você recebe a confirmação por e-mail.</li>
        </ul>
        <p>Se preferir, faça o pedido diretamente à empresa com quem você conversou.</p>

        <h2>2. Se você conectou uma conta pelo Login do Facebook</h2>
        <p>
          O Login do Facebook é usado só para conectar o WhatsApp Business da empresa ao sistema, e não guardamos dados do seu perfil do Facebook. Para remover o acesso do app, entre no Facebook em Configurações e privacidade, depois Configurações, Apps e sites, escolha &quot;Atendimento Lucerpy&quot; e clique em Remover. Para apagar também os dados da empresa no sistema, mande o pedido ao e-mail acima.
        </p>

        <h2>3. O que pode ser mantido</h2>
        <p>
          Alguns registros podem ser guardados pelo tempo que a lei exigir, como registros de acesso. Eles ficam protegidos e são apagados ao fim do prazo.
        </p>

        <h2>4. Mais informações</h2>
        <p>
          Veja a <Link href="/atendimento/privacidade">Política de Privacidade do Atendimento Lucerpy</Link> e os <Link href="/atendimento/termos">Termos de Uso</Link>.
        </p>
      </div>
      </div>

      <aside className={styles.side}>
        <Indice alvo="atendimento" />
      </aside>
    </main>
  );
}
