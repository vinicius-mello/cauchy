// Corpos de números K = QQ[y] / (g) e fatoração em K[x] (Kronecker–Trager),
// conferidos com os exemplos de Edwards, Essays in Constructive Mathematics.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { init, run, Notebook } from './harness.mjs';

before(async () => {
  await init();
});

// Avalia as células num caderno novo, depois de (x, y) = gens(QQ[x, y]).
const ev = (...srcs) => run(new Notebook(), ['(x, y) = gens(QQ[x, y])', ...srcs]).slice(1);
const last = (...srcs) => ev(...srcs).at(-1);

test('aritmética em QQ[y] / (g)', () => {
  assert.deepEqual(ev('K = QQ[y] / (y^2 - 3)', 'r = gen(K)', '1 / (1 + r)', '(r + 1/2)^5', 'r^-3', 'r^2 == 3', 'K(y^5 + 1)'), [
    'QQ[y] / (y^2 - 3)', 'y', '1/2*y - 1/2', '269/16*y + 841/32', '1/9*y', 'true', '9*y + 1',
  ]);
  assert.equal(last('K = QQ[y] / (y^2 - 3)', 'a = 1 + gen(K)', '(minpoly(a), charpoly(a), norm(a), trace(a), deg(K), modulus(K))'),
    '(x^2 - 2*x - 2, x^2 - 2*x - 2, -2, 2, 2, y^2 - 3)');
  // g não mônico: a raiz de 2y² + 1 ao quadrado é −1/2.
  assert.equal(last('gen(QQ[y] / (2*y^2 + 1))^2'), '-1/2');
  assert.equal(last('(charpoly([1, 2; 3, 4], "t"), charpoly(1 + gen(QQ[y] / (y^2 - 3)), "t"))'), '(t^2 - 5*t - 2, t^2 - 2*t - 2)');
  assert.equal(last('K = QQ[y] / (y^4 + 1)', '(minpoly(gen(K)^2, "t"), lift(gen(K)^6))'), '(t^2 + 1, -y^2)');
  // f(a·x + c) com a ≠ ±1 em K[x]: gr_poly_compose consulta CTX_HAS_REAL_PREC
  // (abortava em wasm sem o patch flint-ctx-predicates).
  assert.equal(last('K = QQ[y] / (y^3 - 54)', 'X = gen(K[x])', 'f = QQ[x](x^3 - 2)', '(f(2*X), f(gen(K) - 2*X))'),
    '(8*x^3 - 2, -8*x^3 + 12*y*x^2 - 6*y^2*x + 52)');
});

test('fatoração sobre o corpo de raízes: exemplos de Edwards (Essays 1.2, 1.5)', () => {
  assert.equal(last('factor(x^2 - 2, QQ[y] / (y^2 - 3))'), '(x^2 - 2)');
  assert.equal(last('factor(x^2 - 2, QQ[y] / (y^2 - 18))'), '(x - 1/3*y) * (x + 1/3*y)');
  assert.equal(last('factor(x^3 - 2, QQ[y] / (y^3 - 2))'), '(x - y) * (x^2 + y*x + y^2)');
  // Fórmula (1) do Essay 1.2.
  assert.equal(last('factor(x^3 - 2, QQ[y] / (y^6 + 108))'),
    '(x - 1/18*y^4) * (x + (1/36*y^4 - 1/2*y)) * (x + (1/36*y^4 + 1/2*y))');
  // Essay 1.2: x⁴ − x² − 1 se decompõe módulo o polinômio de grau 8 de Edwards,
  // com as raízes ±(7y⁷ + 220y⁵ − 1846y³ + 9003y)/18966 e
  // ±(7y⁷ + 220y⁵ − 1846y³ − 9963y)/(2·18966).
  const out = ev('K = QQ[y] / (y^8 - 10*y^6 + 47*y^4 - 110*y^2 + 841)', 'r = gen(K)',
    'rs = roots(K[x](x^4 - x^2 - 1))',
    'a = (7*r^7 + 220*r^5 - 1846*r^3 + 9003*r) / 18966', 'b = (7*r^7 + 220*r^5 - 1846*r^3 - 9963*r) / (2*18966)',
    '(len(rs), sort([indexof(rs, s) | s ← [a, -a, b, -b]]))');
  assert.equal(out.at(-1), '(4, [1, 2, 3, 4])');
});

test('multiplicidades e coeficientes no corpo', () => {
  assert.equal(last('K = QQ[y] / (y^2 + 1)', 'factor(K[x](x^4 - 1))'), '(x + 1) * (x - 1) * (x + y) * (x - y)');
  assert.equal(last('factor((x^2 + 1)^3 * (x - y)^2, QQ[y] / (y^2 + 1))'), '(x + y)^3 * (x - y)^5');
  assert.equal(last('K = QQ[y] / (y^3 - 2)', 'factor(K[x](2*(x - y)^2 * (x^2 + y)))'), '2 * (x - y)^2 * (x^2 + y)');
  assert.equal(last('K = QQ[y] / (y^3 - 2)', 'isirreducible(K[x](x^2 + y))'), 'true');
});

test('operações em K[x]', () => {
  assert.equal(last('K = QQ[y] / (y^2 + 1)', 'f = K[x](x^2 + 1)',
    '(f(gen(K)), diff(f), subs(f, x = y + x), divrem(K[x](x^3), f), xgcd(K[x](x - y), K[x](x + y)))'),
  '(0, 2*x, x^2 + 2*y*x, (x, -x), (1, 1/2*y, -1/2*y))');
  assert.equal(last('K = QQ[y] / (y^2 + 1)',
    '(resultant(K[x](x - y), K[x](x + y)), lift(K[x](y*x^2 + 1/2)), deg(K[x](x^3)), gcd(K[x](x^2 + 1), K[x](x^2 + 2*y*x - 1)))'),
  '(2*y, x^2*y + 1/2, 3, x + y)');
  // y ∈ QQ[y] avaliado na raiz: p(r) reduz módulo g.
  assert.equal(last('K = QQ[y] / (y^2 - 3)', 'p = gen(QQ[y])^3 + 1', 'p(gen(K))'), '3*y + 1');
});

// Teorema de Kronecker–Kneser (Essay 1.7): f mod g e g mod f têm o mesmo número
// de fatores, com deg φᵢ / deg ψᵢ = deg f / deg g.
test('Kronecker–Kneser', () => {
  const pairs = [['x^2 - 2', 'y^2 - 3'], ['x^2 - 2', 'y^2 - 18'], ['x^3 - 2', 'y^3 - 2'], ['x^3 - 2', 'y^6 + 108'],
    ['x^4 - 2', 'y^8 + 28*y^4 + 2500'], ['x^4 + 1', 'y^4 - 2'], ['x^6 + 108', 'y^4 - 2']];
  for (const [f, g] of pairs) {
    const out = ev(`f = ${f}`, `g = ${g}`, 'swap(p) = subs(p, x = y, y = x)',
      'a = sort([deg(q, x) | (q, e) ← factor(f, QQ[y] / (g))])',
      'b = sort([deg(q, x) | (q, e) ← factor(swap(g), QQ[y] / (swap(f)))])',
      '(len(a) == len(b), sort([q * deg(g, y) | q ← a]) == sort([q * deg(f, x) | q ← b]))');
    assert.equal(out.at(-1), '(true, true)', `${f}, ${g}: ${out.slice(-3)}`);
  }
});

// O algoritmo do caderno (Essay 1.5, com 𝓕(z, t, u)) e o builtin dão a mesma fatoração.
test('factor(f, K) coincide com o algoritmo de Kronecker do Essay 1.5', () => {
  const kf = [
    '(x, y, z, t, u) = gens(QQ[x, y, z, t, u])', 'w = gen(QQ[w])',
    'char(f, g) = resultant(f, resultant(g, z - t*x - u*y, y), x)',
    'kfactor(f, g) = let n = deg(g, y), gw = subs(g, y = w), gp = subs(diff(g, y), y = w), inv(k) = xgcd(gw, gp^k)[3](y), monic(F) = F * coeff(F, z, deg(F, z)), phi(F) = let mu = quo(deg(F, z), n), psi = coeff(subs(F, z = x + u*y, t = 1), u, mu*(n - 1)) in rem(psi * inv(mu), g) in [phi(monic(F)) | (F, e) ← factor(char(f, g)), deg(F, z) > 0]',
  ];
  for (const [f, g] of [['x^3 - 2', 'y^6 + 108'], ['x^4 - x^2 - 1', 'y^8 - 10*y^6 + 47*y^4 - 110*y^2 + 841'], ['x^4 - 2', 'y^4 - 2']]) {
    const out = run(new Notebook(), [...kf, `f = ${f}`, `g = ${g}`, 'K = QQ[y] / (g)',
      'A = sort([str(K[x](p)) | p ← kfactor(f, g)])', 'B = sort([str(q) | (q, e) ← factor(f, K)])', 'A == B']);
    assert.equal(out.at(-1), 'true', `${f} mod ${g}: ${out.slice(-3)}`);
  }
});

// Corpo de decomposição (Essays 1.8–1.9) e grupo de Galois (Essay 2.1).
test('splitfield: polinômios de decomposição de Edwards', () => {
  assert.equal(last('splitfield(x^3 - 2)'), '(QQ[y] / (y^6 + 108), [1/18*y^4, -1/36*y^4 + 1/2*y, -1/36*y^4 - 1/2*y])');
  assert.equal(last('splitfield(x^4 - x^2 - 1)[1]'), 'QQ[y] / (y^8 - 10*y^6 + 47*y^4 - 110*y^2 + 841)');
  assert.equal(last('splitfield(x^4 - 2)[1]'), 'QQ[y] / (y^8 + 28*y^4 + 2500)');
  assert.equal(last('splitfield(x^3 - 3*x - 1)[1]'), 'QQ[y] / (y^3 - 3*y - 1)');
  // Já se decompõe sobre ℚ; f não mônico; outra variável.
  assert.equal(last('splitfield(x^2 - 1)'), '(QQ[y] / (y), [1, -1])');
  assert.equal(last('splitfield(2*x^2 - 1)'), '(QQ[y] / (y^2 - 2), [1/2*y, -1/2*y])');
  assert.equal(last('splitfield(x^2 + 1, var = "i")[1]'), 'QQ[i] / (i^2 + 1)');
  // As raízes decompõem f em K.
  assert.equal(last('f = (x^3 - 2)*(x^2 + 1)', '(K, rs) = splitfield(f)', '(deg(K), K[x](f) == prod([x - r | r ← rs]))'), '(12, true)');
});

test('galoisgroup: ordens, ação nas raízes e estrutura de grupo', () => {
  const cases = [['x^3 - 3*x - 1', 3], ['x^3 - 2', 6], ['x^4 + 1', 4], ['x^4 - 10*x^2 + 1', 4], ['x^5 - 1', 4],
    ['x^4 - 2', 8], ['x^4 - x^2 - 1', 8], ['x^4 + 3*x^2 + 7*x + 4', 12], ['x^5 - 2', 20]];
  for (const [f, n] of cases) {
    const out = ev(`f = ${f}`, '(K, rs) = splitfield(f)', 'G = galoisgroup(f)', 'P = galoisgroup(f, perms = true)',
      'g = modulus(K)',
      // ρ são raízes de g, a identidade vem primeiro, e a composição fecha.
      'ok1 = all(G, r → g(r) == 0) and G[1] == gen(K)',
      'ok2 = all(G, a → all(G, b → indexof(G, lift(a)(b)) > 0))',
      // A permutação de σ é a ação de σ nas raízes.
      'ok3 = all(1..len(G), i → [lift(r)(G[i]) | r ← rs] == [rs[k] | k ← P[i]])',
      '(len(G), deg(K), ok1, ok2, ok3)');
    assert.equal(out.at(-1), `(${n}, ${n}, true, true, true)`, `${f}: ${out.slice(-5)}`);
  }
});

test('galoisgroup: o discriminante e A₄ (Edwards 2.1)', () => {
  // x⁴ + 3x² + 7x + 4: δ = ∏(rᵢ − rⱼ) é fixado por G, δ = ±133, disc = 133².
  const out = ev('f = x^4 + 3*x^2 + 7*x + 4', '(K, rs) = splitfield(f)', 'G = galoisgroup(f)',
    'd = prod([rs[i] - rs[j] | i ← 1..4, j ← i+1..4])', 'all(G, r → lift(d)(r) == d)', '(d^2 == disc(f, x), abs(lift(d)(0)))');
  assert.deepEqual(out.slice(-2), ['true', '(true, 133)']);
});

// Método numérico-simbólico (Lagrange e Galois), com certificado exato.
test('compositum: uma raiz de cada polinômio', () => {
  assert.equal(last('(K, a, b) = compositum(x^3 - 2, x^2 - 5)', '(K, a^3, b^2, (1 + a + b) * (1/(1 + a + b)))'),
    '(QQ[y] / (y^6 - 15*y^4 - 4*y^3 + 75*y^2 - 60*y - 121), 2, 5, 1)');
  // Raiz já no corpo: ele não cresce.
  assert.equal(last('compositum(x^2 - 2, x^2 - 8)'), '(QQ[y] / (y^2 - 2), y, 2*y)');
  assert.equal(last('compositum(x^3 - 2, x^3 - 2)'), '(QQ[y] / (y^3 - 2), y, y)');
  assert.equal(last('compositum(2*x^2 - 1)'), '(QQ[y] / (y^2 - 2), 1/2*y)');
  assert.equal(last('(L, c, d, e) = compositum(x^2 - 2, x^2 - 3, x^2 - 5)', '(deg(L), c^2, d^2, e^2)'), '(8, 2, 3, 5)');
  // Grau 6 e não 12: só uma raiz de x³ − 2; o corpo de decomposição tem grau 12.
  assert.equal(last('(deg(compositum(x^3 - 2, x^2 - 5)[1]), deg(splitfield((x^3 - 2)*(x^2 - 5))[1]))'), '(6, 12)');
  assert.equal(last('compositum(x^2 + 1, var = "i")[1]'), 'QQ[i] / (i^2 + 1)');
});

test('splitfield e galoisgroup com method = "numeric"', () => {
  const cases = [['x^3 - 3*x - 1', 3], ['x^3 - 2', 6], ['x^4 + 1', 4], ['x^4 - 10*x^2 + 1', 4], ['x^5 - 1', 4],
    ['x^4 - 2', 8], ['x^4 - x^2 - 1', 8], ['x^4 + 3*x^2 + 7*x + 4', 12], ['x^5 - 2', 20], ['x^4 + x + 1', 24],
    ['(x^3 - 2)*(x^2 + 1)', 12], ['(x^2 - 2)^2*(x - 1)', 2], ['2*x^2 - 1', 2], ['x - 3', 1]];
  for (const [f, n] of cases) {
    const out = ev('t = gen(QQ[t])', `f = ${f.replaceAll('x', 't')}`, '(K, rs) = splitfield(f, method = "numeric")', 'G = galoisgroup(f, method = "numeric")',
      'P = galoisgroup(f, method = "numeric", perms = true)', 'g = modulus(K)',
      'ok1 = all(rs, r → f(r) == 0) and len(unique(rs)) == len(rs) and len(rs) == deg(f) - deg(gcd(f, diff(f)))',
      'ok2 = all(G, r → g(r) == 0) and G[1] == gen(K) and all(G, a → all(G, b → indexof(G, lift(a)(b)) > 0))',
      'ok3 = all(1..len(G), i → [lift(r)(G[i]) | r ← rs] == [rs[k] | k ← P[i]])',
      // A mesma ordem que o algoritmo de Kronecker.
      '(len(G), deg(K), deg(splitfield(f)[1]), ok1, ok2, ok3)');
    assert.equal(out.at(-1), `(${n}, ${n}, ${n}, true, true, true)`, `${f}: ${out.slice(-6)}`);
  }
});

test('galoisgroup numérico do S₅ e de grupos pequenos em grau alto', () => {
  assert.equal(last('len(galoisgroup(x^5 - x - 1, method = "numeric", perms = true))'), '120');
  // x⁷ − 1: 720 permutações candidatas (blocos 1 e 6), grupo cíclico de ordem 6.
  assert.equal(last('P = galoisgroup(x^7 - 1, method = "numeric", perms = true)', '(len(P), all(P, p → p[1] == 1))'), '(6, true)');
});
