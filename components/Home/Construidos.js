import Image from 'next/image';
import Button from '@/components/Button/Button';
import styles from './Construidos.module.css';

// Experiência do Lucas, não projeto da Lucerpy: sem empresa, setor, sistema ou número.
// As fotos só ilustram o tema (alt vazio): não são cliente nem o painel real.
const PAINEIS = [
  ['Frota', 'Veículo, motorista, manutenção, multa e custo, cada um numa planilha.', 'Tudo junto, com o que precisa de atenção no dia.'],
  ['Condução segura', 'Eventos de direção registrados que ninguém acompanha.', 'Os eventos por pessoa e por gestor.'],
  ['Presença de equipes', 'Falta descoberta tarde.', 'Faltas por posto e turno, e cada gestor avisado só sobre a própria equipe.'],
  ['Certificados e licenças', 'Validade que passa sem ninguém ver.', 'O que vence em breve e o que já venceu.'],
  ['Fornecedores', 'Não conformidade aberta que some no e-mail.', 'Em que etapa cada uma está e há quanto tempo.'],
  ['Pesquisa de satisfação', 'Muita resposta e nenhuma leitura.', 'As respostas viram nota por local e período.'],
  ['Mapa de unidades', 'Informação de cada unidade espalhada.', 'Todas num mapa, com a estrutura de cada uma.'],
];

// Largura de cada casa: Frota e as duas últimas ocupam meia grade no computador.
const tamanhos = (i) =>
  `(min-width: 1000px) ${i === 0 || i > 4 ? 50 : 25}vw, (min-width: 700px) ${i === 0 ? 100 : 50}vw, 100vw`;

export default function Construidos() {
  return (
    <section className={`container ${styles.secao}`} aria-labelledby="ja-construidos">
      <h2 id="ja-construidos" className={styles.titulo}>Painéis que já construímos</h2>
      <ul className={styles.grade}>
        {PAINEIS.map(([nome, problema, mostra, foto], i) => (
          <li key={nome}>
            <div className={styles.foto} aria-hidden="true">
              {foto && <Image src={foto} alt="" fill sizes={tamanhos(i)} />}
            </div>
            <div className={styles.texto}>
              <h3>{nome}</h3>
              <p>{problema}</p>
              <p className={styles.mostra}>{mostra}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.chamada}>
        <p>Qual desses problemas é o seu?</p>
        <Button href="/contato" variant="primary">Conversar sobre os meus dados</Button>
      </div>
    </section>
  );
}
