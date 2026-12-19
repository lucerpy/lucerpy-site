import styles from './Painel.module.css';

// Painel de exemplo do serviço Análise de Dados. Tudo aqui é inventado: nenhum dado vem de cliente.
const RESUMO = [['Documentos vencendo no mês', 4], ['Faltas hoje', 3], ['Entregas atrasadas', 9, true]];
const FORNECEDORES = [['Fornecedor A', 5], ['Fornecedor B', 3], ['Fornecedor C', 1]];
const VENCEM = [['Certificado A', 'M. S***', 'dia 05'], ['Licença B', 'J. P***', 'dia 12'], ['Contrato C', 'A. R***', 'dia 21'], ['Laudo D', 'C. L***', 'dia 28']];

export default function Painel() {
  return (
    <figure className={styles.painel} aria-label="Painel de exemplo com dados fictícios">
      <figcaption className={styles.selo}>Exemplo com dados fictícios</figcaption>
      <dl className={styles.resumo}>
        {RESUMO.map(([nome, n, alerta]) => (
          <div key={nome} className={alerta ? styles.alerta : undefined}>
            <dt>{nome}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.quadros}>
        <table>
          <caption>Atrasos por fornecedor</caption>
          <tbody>
            {FORNECEDORES.map(([nome, n]) => (
              <tr key={nome}>
                <th scope="row">{nome}</th>
                <td className={styles.trilho}><span style={{ width: `${(n / 5) * 100}%` }} /></td>
                <td>{n}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <table>
          <caption>Vencem este mês</caption>
          <tbody>
            {VENCEM.map(([doc, quem, dia]) => (
              <tr key={doc}>
                <th scope="row">{doc}</th>
                <td>{quem}</td>
                <td>{dia}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
