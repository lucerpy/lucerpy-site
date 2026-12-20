import Image from 'next/image';
import Button from '@/components/Button/Button';
import AbrirPainel from '@/components/Paineis/AbrirPainel';
import styles from './Construidos.module.css';

// Experiência do Lucas, não projeto da Lucerpy: sem empresa, setor, sistema ou número.
// As fotos só ilustram o tema (alt vazio): não são cliente nem o painel real.
const PAINEIS = [
  ['Frota', 'Veículo, motorista, manutenção, multa e custo, cada um numa planilha.', 'Tudo junto, com o que precisa de atenção no dia.', '/servicos/paineis/frota.jpg'],
  ['Condução segura', 'Eventos de direção que ninguém acompanha.', 'Eventos por pessoa e por gestor.', '/servicos/paineis/conducao-segura.jpg'],
  ['Presença de equipes', 'Falta descoberta tarde.', 'Faltas por posto e turno, avisadas ao gestor da equipe.', '/servicos/paineis/presenca-de-equipes.jpg'],
  ['Certificados e licenças', 'Validade que passa sem ninguém ver.', 'O que vence em breve e o que já venceu.', '/servicos/paineis/certificados-e-licencas.jpg'],
  ['Fornecedores', 'Não conformidade que some no e‑mail.', 'Em que etapa cada uma está e há quanto tempo.', '/servicos/paineis/fornecedores.jpg'],
  ['Pesquisa de satisfação', 'Muita resposta e nenhuma leitura.', 'As respostas viram nota por local e período.', '/servicos/paineis/pesquisa-de-satisfacao.jpg'],
  ['Mapa de unidades', 'Informação de cada unidade espalhada.', 'Todas num mapa, com a estrutura de cada uma.', '/servicos/paineis/mapa-de-unidades.jpg'],
];

// Largura de cada casa; as duas últimas têm foto deitada em casa estreita e alta no toque, por isso pedem mais.
const tamanhos = (i) =>
  `(min-width: 1000px) ${i === 0 || i > 4 ? 50 : 25}vw, (min-width: 700px) ${i === 0 ? 100 : i > 4 ? 75 : 50}vw, ${i > 4 ? 150 : 100}vw`;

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
            {/* só a Frota por enquanto: é o modelo dos outros seis */}
            {i === 0 && <AbrirPainel slug="frota" nome={nome} />}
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
