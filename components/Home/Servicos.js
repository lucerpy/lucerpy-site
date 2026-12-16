import Image from 'next/image';
import Link from 'next/link';
import { SERVICOS } from './servicos-data';
import styles from './Servicos.module.css';

// O que está incluído em cada um: trechos da página /servicos.
const INCLUI = {
  'UX/UI Design': ['Experiências intuitivas e bonitas', 'Interfaces que guiam até a ação desejada', 'Consultoria digital com estratégia clara'],
  'Desenvolvimento Web': ['Sites institucionais e landing pages', 'SEO desde o primeiro deploy', 'Integrações com CRM, ERP e APIs de pagamento', 'Manutenção e suporte contínuo'],
  'Automações & CRMs': ['Chatbot de atendimento no WhatsApp com IA', 'Integrações e fluxos automatizados', 'Horas economizadas todo mês, sem aumentar a equipe'],
};

// Três blocos encostados, de borda a borda: lima, grafite e cinza claro, com a captura saindo pela direita.
export default function Servicos() {
  return (
    <section className={styles.section} aria-labelledby="home-servicos">
      <div className={`container ${styles.head}`}>
        <h2 id="home-servicos" className={styles.title}>Serviços</h2>
      </div>
      {SERVICOS.map((s) => (
        <Link key={s.nome} href="/servicos" className={styles.block}>
          <span className={styles.text}>
            <h3 className={styles.name}>{s.nome}</h3>
            <span className={styles.line}>{s.linha}</span>
            <ul className={styles.list}>
              {INCLUI[s.nome]?.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </span>
          <span className={styles.shot}>
            <Image src={s.imagem} alt={`Exemplo de ${s.nome}: tela de um projeto`} fill sizes="(max-width: 991px) 100vw, 55vw" />
          </span>
        </Link>
      ))}
    </section>
  );
}
