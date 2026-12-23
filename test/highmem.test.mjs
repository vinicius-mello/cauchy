// Ponteiros acima de 2 GB: o wasm os devolve como números maiores que 2³¹, e
// um shift com sinal (p >> 2) os tornava negativos, corrompendo leituras e
// escritas no heap sem erro algum. Arquivo à parte: o heap não encolhe, e os
// demais testes não devem herdar a memória reservada aqui.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { init, evalOne } from './harness.mjs';

before(async () => {
  const F = await init();
  // Reserva ~2,2 GB sem liberar, para que as próximas alocações fiquem acima de 2 GB.
  for (let i = 0; i < 35; i++) assert.notEqual(F.M._malloc(64 * 2 ** 20), 0);
  const probe = F.M._malloc(64);
  assert.ok(probe >= 2 ** 31, `ponteiro de teste abaixo de 2 GB: ${probe}`);
  F.M._free(probe);
});

test('contas corretas com o heap acima de 2 GB', () => {
  const cases = [
    ['(x, y) = gens(QQ[x, y])', '(x, y)'],
    ['(x, y) = gens(QQ[x, y]); terms((x + y)^2)', '[x^2, 2*x*y, y^2]'],
    ['(x, y) = gens(QQ[x, y]); factor(x^4 - y^4)', '(x + y) * (x - y) * (x^2 + y^2)'],
    ['factor(2^64 + 1)', '274177 * 67280421310721'],
    ['w = gen(QQ[w]); xgcd(w^3 - 2, 3*w^2)', '(1, -1/2, 1/6*w)'],
    ['(x, y) = gens(QQ[x, y]); subs(x^2 + y, x = 3)', 'y + 9'],
    ['(x, y) = gens(QQ[x, y]); divrem(x^2*y + y^2, [x*y - 1, y^2 - 1])', '([x, 1], x + 1)'],
    ['(x, y) = gens(QQ[x, y]); (x^2 + y)(2, 3)', '7'],
  ];
  for (const [src, want] of cases) assert.equal(evalOne(src), want, src);
});
