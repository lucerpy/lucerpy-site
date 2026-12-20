'use client';

import { useState } from 'react';
import { CircleCheck, CircleParking, FileClock, Ticket, Wrench } from 'lucide-react';
import Button from '@/components/Button/Button';
import { AREAS, MESES, painel } from './frota-dados';
import styles from './PainelFrota.module.css';

const reais = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const curto = (n) => `${(n / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil`;
const ICONE = { 'Em operação': CircleCheck, 'Em manutenção': Wrench, Parado: CircleParking, documento: FileClock, parado: CircleParking, multa: Ticket };

export default function PainelFrota() {
  const [area, setArea] = useState('todas');
  const [mes, setMes] = useState(MESES.length - 1);
  const d = painel(area, mes);
  const teto = Math.max(...d.meses.map(([, v]) => v));
  const [operacao, manutencao] = [d.situacoes[0][1], d.situacoes[1][1]];

  return (
    <div className={styles.painel}>
      <div className={styles.filtros}>
        <label>
          Área
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="todas">Todas as áreas</option>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </label>
        <label>
          Período
          <select value={mes} onChange={(e) => setMes(Number(e.target.value))}>
            {MESES.map((m, i) => (i >= 5 ? <option key={m} value={i}>{m}</option> : null)).reverse()}
          </select>
        </label>
        <p role="status">{d.total} veículos na seleção</p>
      </div>

      <dl className={styles.numeros}>
        <div><dt>Veículos ativos</dt><dd>{operacao}</dd></div>
        <div><dt>Em manutenção</dt><dd>{manutencao}</dd></div>
        <div><dt>Documentos vencendo</dt><dd>{d.documentos}</dd></div>
        <div><dt>Custo do mês</dt><dd>{reais(d.custo)}</dd></div>
      </dl>

      <section className={`${styles.quadro} ${styles.atencao}`}>
        <h3>{mes === MESES.length - 1 ? 'O que precisa de atenção hoje' : `O que pediu atenção em ${MESES[mes].toLowerCase()}`}</h3>
        <ul>
          {d.atencao.slice(0, 5).map((v) => {
            const Icone = ICONE[v.tipo];
            return (
              <li key={v.tipo + v.nome}>
                <Icone size={18} aria-hidden="true" />
                <span><strong>{v.nome}</strong>: {v.texto} <small>{v.area}</small></span>
              </li>
            );
          })}
        </ul>
        {d.atencao.length > 5 && <p className={styles.mais}>e mais {d.atencao.length - 5}</p>}
        {d.atencao.length === 0 && <p className={styles.mais}>Nada pendente nesta seleção.</p>}
      </section>

      <section className={`${styles.quadro} ${styles.custos}`}>
        <h3>Custo por mês</h3>
        <ol>
          {d.meses.map(([nome, valor], i) => (
            <li key={nome}>
              {/* botão: o valor aparece no mouse, no toque e no teclado; o rótulo é lido por inteiro */}
              <button type="button" aria-label={`${nome}: ${reais(valor)}`} aria-current={i === 5 ? 'true' : undefined}>
                {/* a caixa da barra não tem mais nada dentro: a porcentagem vale sobre ela inteira, a partir do zero */}
                <span className={styles.coluna}>
                  <span data-barra className={styles.barra} style={{ height: `${(valor / teto) * 100}%` }}>
                    <span className={styles.valor}>{curto(valor)}</span>
                  </span>
                </span>
              </button>
              <span aria-hidden="true">{nome.slice(0, 3)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${styles.quadro} ${styles.situacao}`}>
        <h3>Situação dos veículos</h3>
        <ul>
          {d.situacoes.map(([nome, n]) => {
            const Icone = ICONE[nome];
            return (
              <li key={nome} title={`${nome}: ${n} de ${d.total}`}>
                <Icone size={18} aria-hidden="true" />
                <span>{nome}</span>
                <strong>{n}</strong>
                <i aria-hidden="true"><b style={{ width: `${(n / d.total) * 100}%` }} /></i>
              </li>
            );
          })}
        </ul>
      </section>

      <section className={`${styles.quadro} ${styles.tabela}`}>
        <table>
          <caption>Maiores custos do mês</caption>
          <thead>
            <tr><th scope="col">Veículo</th><th scope="col">Área</th><th scope="col">Situação</th><th scope="col">Custo</th></tr>
          </thead>
          <tbody>
            {d.maiores.map((v) => (
              <tr key={v.nome}><th scope="row">{v.nome}</th><td>{v.area}</td><td>{v.situacao}</td><td>{reais(v.custo)}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className={styles.convite}>
        <p>Quer ver os seus números assim?</p>
        <Button href="/contato" variant="primary">Quero um painel assim</Button>
      </div>
    </div>
  );
}
