// Internacionalização da interface (português / inglês).
// Mensagens de erro do interpretador são escritas em português e traduzidas
// aqui por padrões, para manter o núcleo da linguagem simples.

export const LANGS = { pt: 'Português', en: 'English' };

const STRINGS = {
  pt: {
    untitled: 'Sem título',
    'run-all': 'Reavaliar', 'run-all.t': 'Reavaliar todas as células',
    add: '+ Célula', 'add.t': 'Nova célula no fim',
    examples: 'Exemplos…',
    new: 'Novo', 'new.t': 'Notebook vazio',
    import: 'Abrir', 'import.t': 'Abrir arquivo .cauchy.json',
    export: 'Salvar', 'export.t': 'Salvar como arquivo',
    share: 'Link', 'share.t': 'Copiar link com o notebook',
    help: 'Referência', 'help.t': 'Referência de funções',
    'title.a': 'título do notebook',
    'lang.a': 'idioma da interface',
    'theme.t': 'Alternar tema claro/escuro',
    loading: 'carregando FLINT…', ready: 'pronto', computing: 'calculando…',
    stop: 'Interromper', autorun: 'avaliar ao digitar',
    unicode: 'símbolos → ≤ ≠', 'unicode.t': 'Trocar ->, <-, =>, |>, <=, >= e != por → ← ⇒ ▷ ≤ ≥ ≠ ao digitar (Ctrl+Z desfaz)',
    objects: (n) => `${n} objetos FLINT`,
    'worker-error': (m) => `erro no worker: ${m}`,
    'fatal-restart': 'erro interno — reiniciando',
    'cell.run': 'Avaliar (Shift+Enter)', 'cell.up': 'Mover para cima', 'cell.down': 'Mover para baixo',
    'cell.add': 'Nova célula abaixo (Alt+Enter)', 'cell.del': 'Excluir célula', 'cell.code': 'código da célula',
    'cell.hide': 'Esconder código', 'cell.show': 'Mostrar código', 'cell.hidden': '‹› código oculto',
    graphicsTruncated: (n) => `só as primeiras ${n} primitivas foram desenhadas`,
    loading3d: 'carregando gráficos 3D…',
    load3dFailed: 'não foi possível carregar a biblioteca de gráficos 3D',
    error: 'erro', digits: (n) => `${n} dígitos`, matrix: (r, c) => `matriz ${r}×${c}`,
    'link-copied': 'Link copiado para a área de transferência', 'link-in-url': 'Link no endereço da página',
    'bad-file': (m) => `Arquivo inválido: ${m}`, 'bad-link': 'Link de notebook inválido',
    'ref.search': 'Buscar…', 'ref.functions': 'Funções', 'ref.flint': 'FLINT', 'ref.syntax': 'Sintaxe',
    'ref.examples': 'Exemplos', 'ref.insert': 'Inserir', 'ref.newcell': 'Nova célula com este exemplo',
    'ref.uses': 'Usa na FLINT', 'ref.back': '← voltar', 'ref.all': 'Todas',
    'ref.flint-intro': 'Funções da FLINT expostas pela ponte wasm. Chame qualquer uma com flint("nome", args…); a precisão (prec) e o contexto do anel são preenchidos automaticamente. Clique no nome C para abrir a documentação oficial.',
    'ref.flint-call': 'chamada', 'ref.flint-c': 'função C', 'ref.count': (n) => `${n} funções`,
    'ref.returns': 'devolve',
  },
  en: {
    untitled: 'Untitled',
    'run-all': 'Re-run', 'run-all.t': 'Re-evaluate all cells',
    add: '+ Cell', 'add.t': 'New cell at the end',
    examples: 'Examples…',
    new: 'New', 'new.t': 'Empty notebook',
    import: 'Open', 'import.t': 'Open a .cauchy.json file',
    export: 'Save', 'export.t': 'Save as file',
    share: 'Link', 'share.t': 'Copy a link containing the notebook',
    help: 'Reference', 'help.t': 'Function reference',
    'title.a': 'notebook title',
    'lang.a': 'interface language',
    'theme.t': 'Toggle light/dark theme',
    loading: 'loading FLINT…', ready: 'ready', computing: 'computing…',
    stop: 'Interrupt', autorun: 'evaluate while typing',
    unicode: 'symbols → ≤ ≠', 'unicode.t': 'Replace ->, <-, =>, |>, <=, >= and != with → ← ⇒ ▷ ≤ ≥ ≠ while typing (Ctrl+Z undoes)',
    objects: (n) => `${n} FLINT objects`,
    'worker-error': (m) => `worker error: ${m}`,
    'fatal-restart': 'internal error — restarting',
    'cell.run': 'Evaluate (Shift+Enter)', 'cell.up': 'Move up', 'cell.down': 'Move down',
    'cell.add': 'New cell below (Alt+Enter)', 'cell.del': 'Delete cell', 'cell.code': 'cell code',
    'cell.hide': 'Hide code', 'cell.show': 'Show code', 'cell.hidden': '‹› hidden code',
    graphicsTruncated: (n) => `only the first ${n} primitives were drawn`,
    loading3d: 'loading 3D graphics…',
    load3dFailed: 'could not load the 3D graphics library',
    error: 'error', digits: (n) => `${n} digits`, matrix: (r, c) => `${r}×${c} matrix`,
    'link-copied': 'Link copied to the clipboard', 'link-in-url': 'Link is in the address bar',
    'bad-file': (m) => `Invalid file: ${m}`, 'bad-link': 'Invalid notebook link',
    'ref.search': 'Search…', 'ref.functions': 'Functions', 'ref.flint': 'FLINT', 'ref.syntax': 'Syntax',
    'ref.examples': 'Examples', 'ref.insert': 'Insert', 'ref.newcell': 'New cell with this example',
    'ref.uses': 'FLINT functions used', 'ref.back': '← back', 'ref.all': 'All',
    'ref.flint-intro': 'FLINT functions exposed by the wasm bridge. Call any of them with flint("name", args…); precision (prec) and the ring context are filled in automatically. Click the C name to open the official documentation.',
    'ref.flint-call': 'call', 'ref.flint-c': 'C function', 'ref.count': (n) => `${n} functions`,
    'ref.returns': 'returns',
  },
};

export const SYNTAX_NOTES = {
  pt: `<p>Inteiros e racionais são exatos. Decimais e funções transcendentes produzem
<em>bolas</em>: aproximações com raio de erro garantido (Arb). Comparações que a
precisão não decide geram erro — aumente <code>prec</code>.</p>
<p>Listas e matrizes são indexadas a partir de 1; <code>xs[-1]</code> é o último elemento.
Um polinômio é também uma função: <code>p(3)</code>, <code>p(x + 1)</code>.</p>
<p>Polinômios em várias variáveis: <code>(x, y) = gens(QQ[x, y])</code>, com coeficientes em
<code>ZZ</code>, <code>QQ</code> ou <code>Zmod(n)</code> e ordem monomial opcional
(<code>QQ[x, y, order = "lex"]</code>). Polinômios em variáveis diferentes se combinam no anel
com todas elas.</p>
<p>Ao digitar, <code>-&gt; &lt;- =&gt; |&gt; &lt;= &gt;= !=</code> viram
<code>→ ← ⇒ ▷ ≤ ≥ ≠</code> (desative no rodapé; Ctrl+Z desfaz). Os dois estilos são
equivalentes, assim como <code>·</code> e <code>×</code> para <code>*</code>.</p>
<p>Gráficos são valores: primitivas como <code>circle(c, r)</code> recebem pontos como
complexos (<code>1 + 2i</code>) ou tuplas <code>(x, y)</code> e atributos nomeados
(<code>color</code>, <code>fill</code>, <code>width</code>, <code>dash</code>, <code>opacity</code>,
<code>size</code>, <code>marker</code>, <code>label</code>, <code>fontsize</code>). Combine com
<code>+</code> ou numa lista; <code>draw</code> ajusta a janela.
<code>p = handle(1 + i)</code> cria um ponto arrastável: todo gráfico que recebe <code>p</code>
mostra um marcador que pode ser movido com o mouse, e as células dependentes acompanham.</p>
<p><kbd>Shift</kbd>+<kbd>Enter</kbd> avalia · <kbd>Alt</kbd>+<kbd>Enter</kbd> nova célula ·
<kbd>Ctrl</kbd>+<kbd>.</kbd> interrompe ·
<kbd>Ctrl</kbd>+<kbd>Espaço</kbd> sugestões (<kbd>Tab</kbd> ou <kbd>Enter</kbd> aceita)</p>`,
  en: `<p>Integers and rationals are exact. Decimals and transcendental functions produce
<em>balls</em>: approximations with a guaranteed error radius (Arb). Comparisons that the
current precision cannot decide raise an error — increase <code>prec</code>.</p>
<p>Lists and matrices are 1-indexed; <code>xs[-1]</code> is the last element.
A polynomial is also a function: <code>p(3)</code>, <code>p(x + 1)</code>.</p>
<p>Multivariate polynomials: <code>(x, y) = gens(QQ[x, y])</code>, with coefficients in
<code>ZZ</code>, <code>QQ</code> or <code>Zmod(n)</code> and an optional monomial order
(<code>QQ[x, y, order = "lex"]</code>). Polynomials in different variables combine in the ring
with all of them.</p>
<p>While typing, <code>-&gt; &lt;- =&gt; |&gt; &lt;= &gt;= !=</code> become
<code>→ ← ⇒ ▷ ≤ ≥ ≠</code> (turn off in the footer; Ctrl+Z undoes). Both styles are
equivalent, as are <code>·</code> and <code>×</code> for <code>*</code>.</p>
<p>Graphics are values: primitives such as <code>circle(c, r)</code> take points as
complex numbers (<code>1 + 2i</code>) or tuples <code>(x, y)</code> and keyword attributes
(<code>color</code>, <code>fill</code>, <code>width</code>, <code>dash</code>, <code>opacity</code>,
<code>size</code>, <code>marker</code>, <code>label</code>, <code>fontsize</code>). Combine them with
<code>+</code> or in a list; <code>draw</code> sets the window.
<code>p = handle(1 + i)</code> creates a draggable point: every plot that receives <code>p</code>
shows a marker you can move with the mouse, and dependent cells follow.</p>
<p><kbd>Shift</kbd>+<kbd>Enter</kbd> evaluates · <kbd>Alt</kbd>+<kbd>Enter</kbd> new cell ·
<kbd>Ctrl</kbd>+<kbd>.</kbd> interrupts ·
<kbd>Ctrl</kbd>+<kbd>Space</kbd> suggestions (<kbd>Tab</kbd> or <kbd>Enter</kbd> accepts)</p>`,
};

export const SYNTAX_CODE = {
  pt: `n = 2^64 + 1          # definição
f(x) = x² + 1         # função (x² = x^2)
f(0) = 1; f(n) = n*f(n-1)   # cláusulas
g = t -> sin(t)/t     # lambda
[k^2 | k <- 1..10, isodd(k)]
xs |> filter(isprime) |> sum
xs.map(f).sum         # sintaxe de método
let a = 2, b = 3 in a*b
if x > 0 then x else -x
match xs { [h, ...t] => h; _ => 0 }
with digits = 50: pi  # precisão local
R = QQ[x]; x = gen(R) # polinômios
(x, y) = gens(QQ[x, y])   # várias variáveis
A = [1, 2; 3, 4]      # matriz
u = (1, 2); v = 2u + (0, 1)   # tuplas como vetores
F = GF(5^3); a = gen(F)
k = slider(1, 10)     # entrada reativa
p = handle(1 + i)     # ponto arrastável
circle(0, 1, color = "red") + point(1/2 + i/2)
flint("arb_gamma", 1/3)   # FLINT direto`,
  en: `n = 2^64 + 1          # definition
f(x) = x² + 1         # function (x² = x^2)
f(0) = 1; f(n) = n*f(n-1)   # clauses
g = t -> sin(t)/t     # lambda
[k^2 | k <- 1..10, isodd(k)]
xs |> filter(isprime) |> sum
xs.map(f).sum         # method syntax
let a = 2, b = 3 in a*b
if x > 0 then x else -x
match xs { [h, ...t] => h; _ => 0 }
with digits = 50: pi  # local precision
R = QQ[x]; x = gen(R) # polynomials
(x, y) = gens(QQ[x, y])   # several variables
A = [1, 2; 3, 4]      # matrix
u = (1, 2); v = 2u + (0, 1)   # tuples as vectors
F = GF(5^3); a = gen(F)
k = slider(1, 10)     # reactive input
p = handle(1 + i)     # draggable point
circle(0, 1, color = "red") + point(1/2 + i/2)
flint("arb_gamma", 1/3)   # raw FLINT call`,
};

let lang = 'pt';

export function detectLang() {
  try {
    const saved = localStorage.getItem('cauchy.lang');
    if (saved && LANGS[saved]) return saved;
  } catch {
    // sem armazenamento
  }
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export function setLang(l) {
  lang = LANGS[l] ? l : 'pt';
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  try {
    localStorage.setItem('cauchy.lang', lang);
  } catch {
    // ignora
  }
}

export function getLang() {
  return lang;
}

export function t(key, ...args) {
  const v = STRINGS[lang][key] ?? STRINGS.pt[key] ?? key;
  return typeof v === 'function' ? v(...args) : v;
}

// Aplica textos a elementos com data-i18n (conteúdo), data-i18n-title e
// data-i18n-aria.
export function applyStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
}

// ------------------------------------------------------- mensagens de erro

const WORDS = {
  lista: 'list', tupla: 'tuple', 'função': 'function', anel: 'ring', booleano: 'boolean',
  argumento: 'argument', 'índice': 'index', valor: 'value', 'condição': 'condition',
  'operando de and': 'operand of and', 'operando de or': 'operand of or', 'operando de not': 'operand of not',
  filtro: 'filter', guarda: 'guard', predicado: 'predicate', 'fim da entrada': 'end of input',
  'quebra de linha': 'line break', fim: 'end',
  'gráfico': 'graphic', ponto: 'point', centro: 'center', raio: 'radius', 'ângulo': 'angle', 'início': 'start',
  matiz: 'hue', 'saturação': 'saturation', luminosidade: 'lightness', 'componente de cor': 'color component',
  deslocamento: 'displacement', fator: 'factor', 'entrada da matriz': 'matrix entry',
  'módulo': 'modulus', resto: 'remainder', 'ponto inicial': 'initial point', normal: 'normal', pontos: 'points',
  'intervalo de u': 'range of u', 'intervalo de v': 'range of v', 'intervalo de x': 'range of x', 'intervalo de y': 'range of y',
};
const w = (s) => WORDS[s] ?? s;

// [padrão, tradução] — do mais específico para o mais genérico.
const RULES = [
  [/^nome não definido: (.+)$/, 'undefined name: $1'],
  // polinômios em várias variáveis
  [/^polinômios em várias variáveis sobre (.+) não são suportados \(use ZZ, QQ ou Zmod\(n\)\)$/, 'multivariate polynomials over $1 are not supported (use ZZ, QQ or Zmod(n))'],
  [/^variáveis repetidas$/, 'repeated variables'],
  [/^ordem monomial desconhecida: (.+) \(use lex, deglex ou degrevlex\)$/, 'unknown monomial order: $1 (use lex, deglex or degrevlex)'],
  [/^(.+) em (.+) requer n primo$/, (_, x, R) => `${{ 'divisão': 'division' }[x] ?? x} in ${R} requires n prime`],
  [/^divrem com lista de divisores requer polinômios em várias variáveis$/, 'divrem with a list of divisors requires multivariate polynomials'],
  [/^use R\[x\] ou R\[x, y, \.\.\.\] com nomes de variáveis$/, 'use R[x] or R[x, y, ...] with variable names'],
  [/^opção desconhecida em R\[\.\.\.\]: (.+)$/, 'unknown option in R[...]: $1'],
  [/^order deve ser "lex", "deglex" ou "degrevlex"$/, 'order must be "lex", "deglex" or "degrevlex"'],
  [/^opções nomeadas só valem em R\[x, \.\.\.\]$/, 'named options are only valid in R[x, ...]'],
  [/^índice após opção nomeada$/, 'index after named option'],
  [/^polinômio em (\d+) variáveis \((.+)\) espera (\d+) argumentos, recebeu (\d+)$/, 'polynomial in $1 variables ($2) expects $3 arguments, got $4'],
  [/^use coeff\(p, monômio\) para coeficientes de polinômios em várias variáveis$/, 'use coeff(p, monomial) for coefficients of multivariate polynomials'],
  [/^(.+) tem (\d+) variáveis: use gens\(R\) ou gen\(R, k\)$/, '$1 has $2 variables: use gens(R) or gen(R, k)'],
  [/^(.+) não é variável de (.+)$/, '$1 is not a variable of $2'],
  [/^(.+) não é a variável de (.+)$/, '$1 is not the variable of $2'],
  [/^(prem|charset|initials|wuprove|wudecomp) espera polinômios \(recebeu (.+)\)$/, '$1 expects polynomials (got $2)'],
  [/^(prem|charset|initials|wuprove|wudecomp) espera uma lista de polinômios$/, '$1 expects a list of polynomials'],
  [/^(prem|charset|initials|wuprove|wudecomp): lista de polinômios vazia$/, '$1: empty list of polynomials'],
  [/^(prem|charset|initials|wuprove|wudecomp) espera polinômios num mesmo anel$/, '$1 expects polynomials in a common ring'],
  [/^(prem|charset|initials|wuprove|wudecomp) requer coeficientes em ZZ ou QQ$/, '$1 requires coefficients in ZZ or QQ'],
  [/^vars não pode repetir variáveis$/, 'vars cannot repeat variables'],
  [/^prem: o divisor não depende de (.+)$/, 'prem: the divisor does not depend on $1'],
  [/^use prem\(f, g, x\) ou prem\(f, cadeia\)$/, 'use prem(f, g, x) or prem(f, chain)'],
  [/^gen\(R, k\) requer 1 ≤ k ≤ (\d+)$/, 'gen(R, k) requires 1 ≤ k ≤ $1'],
  [/^(.+) deve ser um polinômio em uma variável \(usa (.+)\)$/, (_, x, v) => `${w(x)} must be a univariate polynomial (uses ${v})`],
  [/^esperava uma variável, como x \(recebeu (.+)\)$/, 'expected a variable, such as x (got $1)'],
  [/^coeff\(p, m\): m deve ser um monômio, como x\^2\*y$/, 'coeff(p, m): m must be a monomial, such as x^2*y'],
  [/^coeff\(p, m\) com m monômio \(como x\^2\*y\) ou coeff\(p, x, k\)$/, 'coeff(p, m) with m a monomial (such as x^2*y) or coeff(p, x, k)'],
  [/^o polinômio zero não tem termo líder$/, 'the zero polynomial has no leading term'],
  [/^o polinômio zero não tem coeficiente líder$/, 'the zero polynomial has no leading coefficient'],
  [/^indique a variável: (.+)$/, 'specify the variable: $1'],
  [/^use subs\(p, x = valor, \.\.\.\) ou subs\(p, x, valor\)$/, 'use subs(p, x = value, ...) or subs(p, x, value)'],
  [/^(\w+_mpoly) requer um polinômio de (.+)\[x, y, \.\.\.\] como argumento$/, '$1 requires a polynomial of $2[x, y, ...] as argument'],
  [/^(.+) requer um polinômio em várias variáveis como argumento$/, '$1 requires a multivariate polynomial as argument'],
  [/^avaliação grande demais$/, 'evaluation too large'],
  [/^sistema sem solução: (.+) ≢ (.+) \(mod (.+)\)$/, 'system has no solution: $1 ≢ $2 (mod $3)'],
  [/^use crt\(\[r₁, r₂, \.\.\.\], \[m₁, m₂, \.\.\.\]\) ou crt\(a, b, \.\.\.\) com elementos de Zmod$/, 'use crt([r₁, r₂, ...], [m₁, m₂, ...]) or crt(a, b, ...) with elements of Zmod'],
  [/^crt: listas de restos e de módulos com tamanhos diferentes$/, 'crt: lists of remainders and moduli have different lengths'],
  [/^crt: os módulos devem ser positivos$/, 'crt: moduli must be positive'],
  [/^use ratrecon\(a, m\) ou ratrecon\(x\) com x em Zmod\(m\)$/, 'use ratrecon(a, m) or ratrecon(x) with x in Zmod(m)'],
  [/^ratrecon: o módulo deve ser maior que 1$/, 'ratrecon: the modulus must be greater than 1'],
  [/^reconstrução racional falhou: não há fração com numerador e denominador pequenos o bastante$/, 'rational reconstruction failed: no fraction with small enough numerator and denominator'],
  [/^contfrac espera um número real$/, 'contfrac expects a real number'],
  [/^fromcontfrac espera uma lista não vazia$/, 'fromcontfrac expects a non-empty list'],
  [/^primitiveroot\(p\) requer p primo$/, 'primitiveroot(p) requires p prime'],
  [/^use dlog\(a, g, p\) ou dlog\(a, g\) com a e g em Zmod\(p\)$/, 'use dlog(a, g, p) or dlog(a, g) with a and g in Zmod(p)'],
  [/^dlog requer módulo primo$/, 'dlog requires a prime modulus'],
  [/^dlog: a e g devem ser não nulos módulo p$/, 'dlog: a and g must be nonzero modulo p'],
  [/^(.+) não é potência de (.+) módulo (.+)$/, '$1 is not a power of $2 modulo $3'],
  [/^logaritmo discreto caro demais: p - 1 tem um fator primo grande$/, 'discrete logarithm too expensive: p - 1 has a large prime factor'],
  [/^xgcd não suportado em (.+)$/, 'xgcd not supported in $1'],
  [/^sqrt de polinômio requer coeficientes em ZZ ou QQ$/, 'sqrt of a polynomial requires coefficients in ZZ or QQ'],
  [/^o polinômio não é um quadrado perfeito$/, 'the polynomial is not a perfect square'],
  [/^series: função não suportada \(use (.+)\)$/, 'series: unsupported function (use $1)'],
  [/^series\((\w+), p, n\) requer p\(0\) (.+)$/, (_, f, c) => `series(${f}, p, n) requires p(0) ${c.replace('quadrado de racional', 'the square of a rational')}`],
  [/^revert\(p, n\) requer p\(0\) = 0 e p'\(0\) ≠ 0$/, "revert(p, n) requires p(0) = 0 and p'(0) ≠ 0"],
  [/^(\w+) requer polinômio sobre ZZ ou QQ$/, '$1 requires a polynomial over ZZ or QQ'],
  [/^interpolate: listas de pontos e valores com tamanhos diferentes ou vazias$/, 'interpolate: lists of points and values have different lengths or are empty'],
  [/^interpolate espera pontos e valores numéricos$/, 'interpolate expects numeric points and values'],
  [/^interpolate: pontos repetidos$/, 'interpolate: repeated points'],
  [/^sqfree não suportado em (.+)$/, 'sqfree not supported in $1'],
  [/^stieltjes\(n\) requer n ≥ 0$/, 'stieltjes(n) requires n ≥ 0'],
  [/^snap deve ser um racional positivo, como 1\/10$/, 'snap must be a positive rational, such as 1/10'],
  [/^posição inválida para o ponto de controle$/, 'invalid position for the control point'],
  [/^rationalize espera um número real \(use re e im\)$/, 'rationalize expects a real number (use re and im)'],
  [/^rationalize espera um número real$/, 'rationalize expects a real number'],
  [/^a bola não é finita$/, 'the ball is not finite'],
  [/^integrate espera uma função, como t -> exp\(-t\^2\)$/, 'integrate expects a function, such as t -> exp(-t^2)'],
  [/^integrate: o caminho precisa de pelo menos dois pontos$/, 'integrate: the path needs at least two points'],
  [/^integrate: os extremos devem ser números reais ou complexos$/, 'integrate: the endpoints must be real or complex numbers'],
  [/^integrate: f deve devolver um número real ou complexo$/, 'integrate: f must return a real or complex number'],
  [/^integrate: f é descontínua no caminho de um modo que não se consegue limitar$/, 'integrate: f is discontinuous on the path in a way that cannot be bounded'],
  [/^integrate: não foi possível limitar a integral \(singularidade no caminho ou nos extremos, ou avaliações demais\)$/, 'integrate: could not bound the integral (singularity on the path or at the endpoints, or too many evaluations)'],
  [/^sphericalharmonic\(n, m, θ, φ\) requer n ≥ 0 e \|m\| ≤ n$/, 'sphericalharmonic(n, m, θ, φ) requires n ≥ 0 and |m| ≤ n'],
  [/^jacobitheta\(j, z, τ\) requer j em 1\.\.4$/, 'jacobitheta(j, z, τ) requires j in 1..4'],
  [/^(\w+) requer argumento real$/, '$1 requires a real argument'],
  [/^(\w+): argumento fora do domínio$/, '$1: argument out of domain'],
  [/^(\w+) espera (\d+) ou (\d+) argumentos$/, '$1 expects $2 or $3 arguments'],
  [/^não foi possível certificar autovalores simples \(autovalores múltiplos ou próximos demais\)$/, 'could not certify simple eigenvalues (multiple or too close eigenvalues)'],
  [/^implicitplot espera um polinômio em x e y$/, 'implicitplot expects a polynomial in x and y'],
  [/^implicitplot requer coeficientes em ZZ ou QQ$/, 'implicitplot requires coefficients in ZZ or QQ'],
  [/^implicitplot: p deve depender só de (.+) e (.+) \(usa também (.+)\)$/, 'implicitplot: p must depend only on $1 and $2 (also uses $3)'],
  [/^implicitplot: o polinômio zero se anula em todo o plano$/, 'implicitplot: the zero polynomial vanishes on the whole plane'],
  [/^implicitplot: coeficientes grandes demais$/, 'implicitplot: coefficients too large'],
  [/^implicitplot: curva complexa demais para a resolução; reduza resolution$/, 'implicitplot: curve too complex for the resolution; reduce resolution'],
  [/^resolution deve estar entre (\d+) e (\d+)$/, 'resolution must be between $1 and $2'],
  [/^vars deve ser \[u, v\] com duas variáveis distintas$/, 'vars must be [u, v] with two distinct variables'],
  [/^(fatoração|gcd|resultante|discriminante) falhou$/, (_, x) => `${{ 'fatoração': 'factorization', resultante: 'resultant', discriminante: 'discriminant' }[x] ?? x} failed`],
  [/^use QQ\[y\] \/ \(g\), com g ∈ QQ\[y\] irredutível$/, 'use QQ[y] / (g), with g ∈ QQ[y] irreducible'],
  [/^QQ\[(\w+)\] \/ \(g\): g deve ser um polinômio em (\w+)$/, 'QQ[$1] / (g): g must be a polynomial in $2'],
  [/^QQ\[(\w+)\] \/ \(g\): g deve ser um polinômio em (\w+) com coeficientes racionais$/, 'QQ[$1] / (g): g must be a polynomial in $2 with rational coefficients'],
  [/^QQ\[(\w+)\] \/ \(g\): g deve ter grau ≥ 1$/, 'QQ[$1] / (g): g must have degree ≥ 1'],
  [/^QQ\[(\w+)\] \/ \(g\) requer g irredutível; (.+)$/, 'QQ[$1] / (g) requires g irreducible; $2'],
  [/^factor\(f, K\): K deve ser um corpo de números QQ\[y\] \/ \(g\)$/, 'factor(f, K): K must be a number field QQ[y] / (g)'],
  [/^factor\(f, K\): f deve ter uma só variável além de (\w+) \(usa (.+)\)$/, 'factor(f, K): f must have a single variable besides $1 (uses $2)'],
  [/^xgcd: use polinômios em K\[x\]$/, 'xgcd: use polynomials in K[x]'],
  [/^corpos diferentes: (.+) e (.+)$/, 'different fields: $1 and $2'],
  [/^polinômios em várias variáveis sobre (.+) não são suportados$/, 'multivariate polynomials over $1 are not supported'],
  [/^resultant requer polinômios sobre ZZ, QQ ou um corpo de números$/, 'resultant requires polynomials over ZZ, QQ or a number field'],
  [/^o polinômio de definição deve ter grau ≥ 1$/, 'the defining polynomial must have degree ≥ 1'],
  [/^operação não suportada em K\[x\]$/, 'operation not supported in K[x]'],
  [/^falha no cálculo da norma$/, 'norm computation failed'],
  [/^fatoração em K\[x\]: não encontrei deslocamento com norma livre de quadrados$/, 'factorization in K[x]: no shift with squarefree norm found'],
  [/^o polinômio zero não tem coeficiente líder$/, 'the zero polynomial has no leading coefficient'],
  [/^(splitfield|galoisgroup|compositum): f deve ter grau ≥ 1$/, '$1: f must have degree ≥ 1'],
  [/^splitfield: a variável de f não pode ser (\w+) \(use var = "\.\.\."\)$/, 'splitfield: the variable of f cannot be $1 (use var = "...")'],
  [/^splitfield: nenhum a < n² dá norma irredutível$/, 'splitfield: no a < n² gives an irreducible norm'],
  [/^compositum requer ao menos um polinômio$/, 'compositum requires at least one polynomial'],
  [/^compositum: a variável de f não pode ser (\w+) \(use var = "\.\.\."\)$/, 'compositum: the variable of f cannot be $1 (use var = "...")'],
  [/^compositum: cada polinômio deve ser irredutível sobre QQ$/, 'compositum: each polynomial must be irreducible over QQ'],
  [/^compositum: nenhum s < n² dá norma irredutível$/, 'compositum: no s < n² gives an irreducible norm'],
  [/^compositum: gerador antigo não encontrado \(erro interno\)$/, 'compositum: old generator not found (internal error)'],
  [/^method deve ser "kronecker" ou "numeric"$/, 'method must be "kronecker" or "numeric"'],
  [/^splitfield: (\d+) permutações candidatas; o método numérico aceita até (\d+)$/, 'splitfield: $1 candidate permutations; the numeric method accepts up to $2'],
  [/^splitfield: o método numérico não convergiu \(erro interno\)$/, 'splitfield: the numeric method did not converge (internal error)'],
  [/^var deve ser um nome de variável, como "y"$/, 'var must be a variable name, such as "y"'],
  [/^galoisgroup: as raízes não geram o corpo \(erro interno\)$/, 'galoisgroup: the roots do not generate the field (internal error)'],
  [/^galoisgroup: encontrei (\d+) automorfismos, esperava (\d+) \(erro interno\)$/, 'galoisgroup: found $1 automorphisms, expected $2 (internal error)'],
  [/^divisão por zero$/, 'division by zero'],
  [/^(.+) espera (\d+) argumentos?, recebeu (\d+)$/, (_, f, n, m) => `${w(f)} expects ${n} argument${n === '1' ? '' : 's'}, got ${m}`],
  [/^(.+) espera mais argumentos: (.+)$/, '$1 expects more arguments: $2'],
  [/^(.+)\(\) espera um argumento$/, '$1() expects one argument'],
  [/^(.+) não é ordenado$/, '$1 is not ordered'],
  [/^(.+) não é uma função$/, (_, x) => `${w(x)} is not a function`],
  [/^(.+) deve ser não negativo$/, (_, x) => `${w(x)} must be non-negative`],
  [/^(.+) deve ser booleana \(true\/false\)$/, (_, x) => `${w(x)} must be a boolean (true/false)`],
  [/^(.+) deve ser uma matriz$/, (_, x) => `${w(x)} must be a matrix`],
  [/^(.+) deve ser um inteiro \(recebeu (.+)\)$/, (_, x, y) => `${w(x)} must be an integer (got ${w(y)})`],
  [/^(.+) deve ser um inteiro$/, (_, x) => `${w(x)} must be an integer`],
  [/^(.+) deve ser um número, polinômio ou matriz \(recebeu (.+)\)$/, (_, x, y) => `${w(x)} must be a number, polynomial or matrix (got ${w(y)})`],
  [/^(.+) deve ser um polinômio$/, (_, x) => `${w(x)} must be a polynomial`],
  [/^(.+) grande demais$/, (_, x) => `${w(x)} too large`],
  [/^a matriz deve ser quadrada$/, 'the matrix must be square'],
  [/^anel grande demais$/, 'ring too large'],
  [/^corpo grande demais$/, 'field too large'],
  [/^argumento posicional após argumento nomeado$/, 'positional argument after keyword argument'],
  [/^argumentos nomeados não são permitidos em definições$/, 'keyword arguments are not allowed in definitions'],
  [/^avaliação de polinômio espera 1 argumento$/, 'polynomial evaluation expects 1 argument'],
  [/^base entre 2 e 62$/, 'base must be between 2 and 62'],
  [/^caractere inesperado '(.*)'$/, "unexpected character '$1'"],
  [/^cláusulas de (.+) com números de parâmetros diferentes$/, 'clauses of $1 have different numbers of parameters'],
  [/^comparação indecidível com a precisão atual \(as bolas se sobrepõem\); aumente prec$/, 'comparison undecidable at the current precision (the balls overlap); increase prec'],
  [/^(\w+) requer polinômios? sobre ZZ ou QQ$/, '$1 requires a polynomial over ZZ or QQ'],
  [/^0 não tem ordem multiplicativa$/, '0 has no multiplicative order'],
  [/^a bola não determina um inteiro único; aumente a precisão$/, 'the ball does not determine a unique integer; increase the precision'],
  [/^a característica de GF\(p\^k\) deve ser prima$/, 'the characteristic of GF(p^k) must be prime'],
  [/^o grau de GF\(p\^k\) deve ser positivo$/, 'the degree of GF(p^k) must be positive'],
  [/^o módulo deve ser maior que 1$/, 'the modulus must be greater than 1'],
  [/^dimensões incompatíveis: (.+) · (.+)$/, 'incompatible dimensions: $1 · $2'],
  [/^dimensões incompatíveis: (.+) e (.+)$/, 'incompatible dimensions: $1 and $2'],
  [/^dimensões incompatíveis$/, 'incompatible dimensions'],
  [/^divisão de polinômios indecidível \(coeficiente líder contém zero\)$/, 'polynomial division undecidable (leading coefficient contains zero)'],
  [/^divisão de polinômios reais\/complexos: use divrem\(p, q\)$/, 'division of real/complex polynomials: use divrem(p, q)'],
  [/^divisão não exata de polinômios; use divrem, quo ou rem$/, 'inexact polynomial division; use divrem, quo or rem'],
  [/^divisão impossível em Z\/nZ$/, 'impossible division in Z/nZ'],
  [/^divisão não exata$/, 'inexact division'],
  [/^elemento não inversível em Z\/nZ$/, 'element not invertible in Z/nZ'],
  [/^elemento não inversível$/, 'element not invertible'],
  [/^(.+) em Z\/nZ\[x\] requerem? n primo$/, (_, x) => `${{ 'fatoração': 'factorization', 'raízes': 'roots', divrem: 'divrem' }[x] ?? x} in Z/nZ[x] requires n prime`],
  [/^(.+) em Z\/nZ requer n primo$/, (_, x) => `${{ 'inversão': 'inversion', sqrt: 'sqrt' }[x] ?? x} in Z/nZ requires n prime`],
  [/^inteiro inválido$/, 'invalid integer'],
  [/^número real inválido$/, 'invalid real number'],
  [/^matriz singular$/, 'singular matrix'],
  [/^não é possível fatorar 0$/, 'cannot factor 0'],
  [/^não é possível fatorar o polinômio zero$/, 'cannot factor the zero polynomial'],
  [/^não é um quadrado$/, 'not a square'],
  [/^não é um resíduo quadrático$/, 'not a quadratic residue'],
  [/^não foi possível inverter \(singular ou precisão insuficiente\)$/, 'could not invert (singular or insufficient precision)'],
  [/^sistema singular ou precisão insuficiente$/, 'singular system or insufficient precision'],
  [/^o polinômio zero tem todas as raízes$/, 'the zero polynomial has every element as a root'],
  [/^random\(n\) requer n > 0$/, 'random(n) requires n > 0'],
  [/^zetazero\(n\) requer n >= 1$/, 'zetazero(n) requires n >= 1'],
  [/^definição fora de lugar$/, 'definition out of place'],
  [/^(.+) espera (.+)$/, (_, f, x) => `${f} expects ${x
    .replace('um anel de polinômios ou de matrizes', 'a polynomial or matrix ring')
    .replace('um anel de polinômios, corpo finito ou corpo de números', 'a polynomial ring, finite field or number field')
    .replace('um anel de polinômios ou corpo finito', 'a polynomial ring or finite field')
    .replace('um polinômio ou anel de polinômios', 'a polynomial or polynomial ring')
    .replace('elemento de Z/nZ, GF(q), QQ[y] / (g) ou polinômio/matriz sobre Z/nZ', 'an element of Z/nZ, GF(q), QQ[y] / (g) or a polynomial/matrix over Z/nZ')
    .replace('elemento de Z/nZ, GF(q) ou polinômio/matriz sobre Z/nZ', 'an element of Z/nZ, GF(q) or a polynomial/matrix over Z/nZ')
    .replace('Z/nZ, GF(q) ou QQ[y] / (g)', 'Z/nZ, GF(q) or QQ[y] / (g)')
    .replace('elemento de GF(q)', 'an element of GF(q)')
    .replace('um corpo finito, Z/nZ ou elemento', 'a finite field, Z/nZ or element')
    .replace('Z/nZ ou GF(q)', 'Z/nZ or GF(q)')
    .replace('um anel', 'a ring')
    .replace('o nome da função como string', 'the function name as a string')}`],
  [/^entradas de matriz devem ser escalares ou polinômios$/, 'matrix entries must be scalars or polynomials'],
  [/^esperado '(.+)', encontrado (.+)$/, (_, a, b) => `expected '${w(a)}', found ${w(b)}`],
  [/^esperado um nome$/, 'expected a name'],
  [/^esperava uma função$/, 'expected a function'],
  [/^expoente grande demais$/, 'exponent too large'],
  [/^expressão incompleta$/, 'incomplete expression'],
  [/^fixedpoint não convergiu$/, 'fixedpoint did not converge'],
  [/^"\.\.\." fora de lista ou chamada$/, '"..." outside a list or call'],
  [/^"\.\.\." só pode aparecer no fim de um padrão de lista$/, '"..." may only appear at the end of a list pattern'],
  [/^função não definida para (.+)$/, 'function not defined for $1'],
  [/^GF\(q\) requer q potência de primo$/, 'GF(q) requires q to be a prime power'],
  [/^(\w+) requer matriz inteira$/, '$1 requires an integer matrix'],
  [/^índice (-?\d+) fora do intervalo 1\.\.(\d+)$/, 'index $1 out of range 1..$2'],
  [/^índice negativo$/, 'negative index'],
  [/^índice único esperado$/, 'a single index was expected'],
  [/^intervalo do gráfico inválido$/, 'invalid plot interval'],
  [/^intervalo grande demais$/, 'range too large'],
  [/^laço longo demais$/, 'loop too long'],
  [/^limites do intervalo devem ser números$/, 'range bounds must be numbers'],
  [/^linhas da matriz com tamanhos diferentes$/, 'matrix rows have different lengths'],
  [/^listas de tamanhos diferentes$/, 'lists of different lengths'],
  [/^vetores de tamanhos diferentes$/, 'vectors of different lengths'],
  [/^tuplas de tamanhos diferentes$/, 'tuples of different lengths'],
  [/^tuplas não têm ordem; compare as coordenadas$/, 'tuples have no order; compare the coordinates'],
  [/^operador (.+) entre tuplas: use \+ ou -, ou dot\(u, v\) para o produto escalar$/, 'operator $1 between tuples: use + or -, or dot(u, v) for the dot product'],
  [/^operador (.+) não se aplica à tupla vazia$/, 'operator $1 does not apply to the empty tuple'],
  [/^abs da tupla vazia$/, 'abs of the empty tuple'],
  [/^abs2 de vetor vazio$/, 'abs2 of an empty vector'],
  [/^abs2 não definido em (.+)$/, 'abs2 is not defined in $1'],
  [/^lista vazia$/, 'empty list'],
  [/^(min|max) de lista vazia$/, '$1 of an empty list'],
  [/^reduce de lista vazia sem valor inicial$/, 'reduce of an empty list without an initial value'],
  [/^matrizes sobre (.+) não são suportadas$/, 'matrices over $1 are not supported'],
  [/^polinômios sobre (.+) não são suportados$/, 'polynomials over $1 are not supported'],
  [/^não é possível converter (.+) em (.+): o polinômio usa variáveis além de (.+)$/, (_, a, b, c) => `cannot convert ${a} to ${b}: the polynomial uses variables other than ${c.replace(' e ', ' and ')}`],
  [/^não é possível converter (.+) em (.+)$/, (_, a, b) => `cannot convert ${w(a)} to ${b}`],
  [/^não há anel comum para (.+) e (.+)$/, 'no common ring for $1 and $2'],
  [/^não há primo menor$/, 'there is no smaller prime'],
  [/^negação de valor não numérico$/, 'negation of a non-numeric value'],
  [/^nenhuma cláusula de (.+) corresponde aos argumentos$/, (_, f) => `no clause of ${w(f)} matches the arguments`],
  [/^nenhum caso do match corresponde ao valor$/, 'no match case matches the value'],
  [/^nó desconhecido: (.+)$/, 'unknown node: $1'],
  [/^número complexo com parte imaginária não nula$/, 'complex number with nonzero imaginary part'],
  [/^opção desconhecida em with: (.+)$/, 'unknown option in with: $1'],
  [/^operador (.+) não se aplica a strings$/, 'operator $1 does not apply to strings'],
  [/^operador (.+) não se aplica a (.+) e (.+)$/, (_, o, a, b) => `operator ${o} does not apply to ${w(a)} and ${w(b)}`],
  [/^operador desconhecido (.+)$/, 'unknown operator $1'],
  [/^o valor não corresponde ao padrão$/, 'the value does not match the pattern'],
  [/^padrão inválido$/, 'invalid pattern'],
  [/^passo zero$/, 'zero step'],
  [/^polinômio avaliado em valor não numérico$/, 'polynomial evaluated at a non-numeric value'],
  [/^polinômios em variáveis diferentes: (.+) e (.+)$/, 'polynomials in different variables: $1 and $2'],
  [/^variáveis diferentes: (.+) e (.+)$/, 'different variables: $1 and $2'],
  [/^potência (.+) não suportada$/, 'power $1 not supported'],
  [/^precisão fora do intervalo$/, 'precision out of range'],
  [/^racional não inteiro$/, 'non-integer rational'],
  [/^sinal não definido em (.+)$/, 'sign not defined in $1'],
  [/^string não terminada$/, 'unterminated string'],
  [/^token inesperado '(.*)'$/, "unexpected token '$1'"],
  [/^use R\[x\] com um nome de variável$/, 'use R[x] with a variable name'],
  [/^valor não indexável$/, 'value is not indexable'],
  [/^valor não iterável$/, 'value is not iterable'],
  [/^valuation\(0, p\) é infinito$/, 'valuation(0, p) is infinite'],
  [/^Zmod\(n\) requer n > 1$/, 'Zmod(n) requires n > 1'],
  [/^(xlim|ylim|zlim) deve ser \[lo, hi\] com lo < hi$/, '$1 must be [lo, hi] with lo < hi'],
  [/^(.+) deve ser \[lo, hi\] com lo < hi$/, (_, x) => `${w(x)} must be [lo, hi] with lo < hi`],
  [/^(.+): faltou o intervalo \[lo, hi\]$/, (_, x) => `${w(x)}: missing range [lo, hi]`],
  [/^(.+) deve ser uma tupla \(x, y, z\)$/, (_, x) => `${w(x)} must be a tuple (x, y, z)`],
  [/^(.+) não pode ser nulo$/, (_, x) => `${w(x)} cannot be zero`],
  [/^não é possível juntar gráficos 2D e 3D$/, 'cannot combine 2D and 3D graphics'],
  [/^(.+) ainda não aceita pontos 3D$/, '$1 does not accept 3D points yet'],
  [/^(.+) ainda não aceita gráficos 3D$/, '$1 does not accept 3D graphics yet'],
  [/^(?:(.+): )?pontos do plano e do espaço misturados$/, (_, x) => `${x ? `${w(x)}: ` : ''}planar and spatial points mixed`],
  [/^curve: a função mistura pontos do plano e do espaço$/, 'curve: the function mixes planar and spatial points'],
  [/^surface: a função deve devolver uma tupla \(x, y, z\)$/, 'surface: the function must return a tuple (x, y, z)'],
  [/^(zlim|box) só vale para gráficos 3D$/, '$1 only applies to 3D graphics'],
  [/^(.+) deve ser "z" \(cor pela altura\) ou false$/, '$1 must be "z" (color by height) or false'],
  [/^exclude deve ser true, false ou "arb"$/, 'exclude must be true, false or "arb"'],
  [/^points deve ser n ou \[nu, nv\]$/, 'points must be n or [nu, nv]'],
  [/^(.+) deve ser um número complexo ou uma tupla \(x, y\)$/, (_, x) => `${w(x)} must be a complex number or a tuple (x, y)`],
  [/^(.+): esperava pelo menos (\d+) pontos$/, '$1: expected at least $2 points'],
  [/^(.+) deve ser um número real$/, (_, x) => `${w(x)} must be a real number`],
  [/^(.+) deve ser positivo$/, (_, x) => `${w(x)} must be positive`],
  [/^(.+) deve estar entre 0 e 1$/, (_, x) => `${w(x)} must be between 0 and 1`],
  [/^(.+) deve ser uma cor: nome, "#rrggbb", rgb\(r, g, b\), hsl\(h, s, l\) ou índice de 1 a 6$/, '$1 must be a color: a name, "#rrggbb", rgb(r, g, b), hsl(h, s, l) or an index from 1 to 6'],
  [/^(.+) deve ser "dot", "dash", "dashdot" ou uma sequência como "4 2"$/, '$1 must be "dot", "dash", "dashdot" or a sequence such as "4 2"'],
  [/^(.+) deve ser um de: (.+)$/, '$1 must be one of: $2'],
  [/^atributo gráfico desconhecido: (.+)$/, 'unknown graphics attribute: $1'],
  [/^(.+) deve ser um gráfico ou uma lista de gráficos$/, (_, x) => `${w(x)} must be a graphic or a list of graphics`],
  [/^os dois pontos devem ser distintos$/, 'the two points must be distinct'],
  [/^o ângulo final deve ser maior que o inicial$/, 'the final angle must be greater than the initial one'],
  [/^intervalo da curva inválido$/, 'invalid curve interval'],
  [/^aspect deve ser "equal" ou "auto"$/, 'aspect must be "equal" or "auto"'],
  [/^opção desconhecida de draw: (.+)$/, 'unknown draw option: $1'],
  [/^fator de escala não pode ser zero$/, 'scale factor cannot be zero'],
  [/^transform espera uma matriz 2×2$/, 'transform expects a 2×2 matrix'],
  [/^a matriz de transform deve ser invertível$/, 'the transform matrix must be invertible'],
  [/^transform: pontos demais$/, 'transform: too many points'],
  [/^transform não se aplica a retas infinitas \(use segment\)$/, 'transform does not apply to infinite lines (use segment)'],
  [/^função FLINT desconhecida: (.+)$/, 'unknown FLINT function: $1'],
  [/^tipo FLINT desconhecido: (.+)$/, 'unknown FLINT type: $1'],
  [/^(.+) requer um anel Zmod\(n\)\/GF\(q\)\/QQ\[y\] \/ \(g\) como argumento$/, '$1 requires a Zmod(n)/GF(q)/QQ[y] / (g) ring as an argument'],
  [/^(.+) não (?:suportad[oa]|definid[oa]) em (.+)$/, (_, f, r) => `${f.replace(/^(potência|divisão|avaliação|inversa|inverso|integral)$/, (m) => ({ 'potência': 'power', 'divisão': 'division', 'avaliação': 'evaluation', inversa: 'inverse', inverso: 'inverse', integral: 'integral' })[m])} not supported in ${r}`],
  [/^avaliação interrompida$/, 'evaluation interrupted'],
  [/^depende de célula interrompida$/, 'depends on an interrupted cell'],
  [/^depende de célula com erro \((.*)\)$/, 'depends on a cell with an error ($1)'],
  [/^'(.+)' é definido em mais de uma célula$/, "'$1' is defined in more than one cell"],
  [/^dependência circular: (.+)$/, 'circular dependency: $1'],
  [/^recursão profunda demais$/, 'recursion too deep'],
  [/^erro interno: (.+)$/, (_, m) => `internal error: ${translateError(m)}`],
  [/^erro interno no wasm: (.+)$/, 'internal wasm error: $1'],
  [/^FLINT abortou a operação$/, 'FLINT aborted the operation'],
  [/^asserção falhou$/, 'assertion failed'],
  [/^intervalo grande demais$/, 'range too large'],
];

export function translateError(msg) {
  if (lang === 'pt' || !msg) return msg;
  for (const [re, rep] of RULES) {
    if (re.test(msg)) return msg.replace(re, rep);
  }
  return msg;
}

export { RULES };
