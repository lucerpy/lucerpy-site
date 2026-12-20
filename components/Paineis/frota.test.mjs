// node components/Paineis/frota.test.mjs — os totais do painel fecham com as partes.
import assert from 'node:assert/strict';
import { AREAS, painel } from './frota-dados.js';

for (let mes = 5; mes <= 10; mes++) {
  const tudo = painel('todas', mes);
  const partes = AREAS.map((a) => painel(a, mes));
  const soma = (f) => partes.reduce((t, p) => t + f(p), 0);
  assert.equal(tudo.total, soma((p) => p.total));
  assert.equal(tudo.custo, soma((p) => p.custo));
  assert.equal(tudo.documentos, soma((p) => p.documentos));
  assert.equal(tudo.atencao.length, soma((p) => p.atencao.length));
  for (const p of [tudo, ...partes]) {
    assert.equal(p.situacoes.reduce((t, [, n]) => t + n, 0), p.total);
    assert.equal(p.meses.at(-1)[1], p.custo);
    assert.equal(p.meses.length, 6);
  }
}
console.log('frota: totais fecham');
