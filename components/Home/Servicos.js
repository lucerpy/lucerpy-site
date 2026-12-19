import Image from 'next/image';
import Link from 'next/link';
import { SERVICOS } from './servicos-data';
import Painel from './Painel';
import styles from './Servicos.module.css';

// O que está incluído em cada um: trechos da página /servicos.
const INCLUI = {
  'UX/UI Design': ['Experiências intuitivas e bonitas', 'Interfaces que guiam até a ação desejada', 'Consultoria digital com estratégia clara'],
  'Desenvolvimento Web': ['Sites institucionais e landing pages', 'SEO desde o primeiro deploy', 'Integrações com CRM, ERP e APIs de pagamento', 'Manutenção e suporte contínuo'],
  'Automações & CRMs': ['Chatbot de atendimento no WhatsApp com IA', 'Integrações e fluxos automatizados', 'Menos trabalho repetitivo para a equipe'],
};

// Blocos encostados, de borda a borda: lima, grafite, cinza e lima, com a captura saindo pela direita.
// completo: lista de { bloco, title, description, project, href } da página /servicos.
export default function Servicos({ completo }) {
  const Bloco = completo ? 'article' : Link;
  const Nome = completo ? 'h2' : 'h3';
  return (
    <section className={completo ? undefined : styles.section} aria-label={completo ? 'Serviços' : undefined} aria-labelledby={completo ? undefined : 'home-servicos'}>
      {!completo && (
        <div className={`container ${styles.head}`}>
          <h2 id="home-servicos" className={styles.title}>Serviços</h2>
        </div>
      )}
      {SERVICOS.map((s) => (
        <Bloco key={s.nome} id={completo ? s.slug : undefined} href={completo ? undefined : '/servicos'} className={styles.block}>
          <span className={styles.text}>
            <Nome className={styles.name}>{s.nome}</Nome>
            <span className={styles.line}>{s.linha}</span>
            <ul className={styles.list}>
              {completo
                ? completo.filter((c) => c.bloco === s.nome).map((c) => (
                    <li key={c.title}>
                      {/* o bloco já abre com o nome e a frase: não repete */}
                      {c.title !== s.nome && !s.nome.startsWith(`${c.title} &`) && <h3 className={styles.item}>{c.title}</h3>}
                      {c.description && <p>{c.description.replace(`${s.linha} `, '')}</p>}
                      {c.perguntas?.map((q) => <p key={q}>{q}</p>)}
                      {c.project && <Link href={c.href} className={styles.case}>Ver {c.project}</Link>}
                    </li>
                  ))
                : INCLUI[s.nome]?.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </span>
          {s.imagem ? (
            <span className={styles.shot}>
              <Image src={s.imagem} alt={`Exemplo de ${s.nome}: tela de um projeto`} fill sizes="(max-width: 991px) 100vw, 55vw" />
            </span>
          ) : completo && (
            <div className={styles.exemplo}><Painel /></div>
          )}
        </Bloco>
      ))}
    </section>
  );
}
