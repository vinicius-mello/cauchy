// Notebooks de exemplo. Títulos e comentários têm versões pt/en.

export const pick = (v, lang) => (typeof v === 'string' ? v : v[lang] ?? v.pt);

export const EXAMPLES = [
  {
    title: { pt: 'Primeiros passos', en: 'First steps' },
    cells: [
      {
        pt: '# Cauchy: exploração numérica com FLINT.\n# Cada célula é recalculada quando algo de que depende muda.\n# Shift+Enter avalia; experimente mudar n abaixo.\nn = 2^128 + 1',
        en: '# Cauchy: numerical exploration with FLINT.\n# Each cell is recomputed when something it depends on changes.\n# Shift+Enter evaluates; try changing n below.\nn = 2^128 + 1',
      },
      'factor(n)',
      'isprime(nextprime(n))',
      { pt: '# Racionais são exatos; reais são bolas com raio de erro garantido.\n1/3 + 1/6', en: '# Rationals are exact; reals are balls with a guaranteed error radius.\n1/3 + 1/6' },
      'with digits = 60: pi',
      'zeta(2) - pi^2/6',
      { pt: '# Funções, padrões e compreensões\nf(0) = 1\nf(n) = n * f(n - 1)', en: '# Functions, patterns and comprehensions\nf(0) = 1\nf(n) = n * f(n - 1)' },
      '[f(k) | k <- 1..10, iseven(k)]',
      '1..100 |> filter(isprime) |> sum',
    ],
  },
  {
    title: { pt: 'Polinômios', en: 'Polynomials' },
    cells: [
      'R = QQ[x]',
      'x = gen(R)',
      'p = x^4 - 10x^2 + 1',
      'factor(p)',
      'roots(p)',
      'q = cyclotomic(12)',
      'gcd(p * (x - 1), q * (x - 1))',
      'divrem(x^5 + 1, x^2 + 1)',
      { pt: '# Polinômios são funções: avaliação e composição\np(1/2), p(x + 1)', en: '# Polynomials are functions: evaluation and composition\np(1/2), p(x + 1)' },
      'k = slider(1, 30)',
      'chebyshevt(k)',
      'plot(t -> chebyshevt(k)(t), -1, 1)',
    ],
  },
  {
    title: { pt: 'Várias variáveis', en: 'Several variables' },
    cells: [
      '(x, y, z) = gens(QQ[x, y, z])',
      { pt: '# Fatoração e mdc em várias variáveis\nfactor(x^6 - y^6)', en: '# Factorization and gcd in several variables\nfactor(x^6 - y^6)' },
      'gcd(x^3*y - x*y^3, x^2*y + 2x*y^2 + y^3)',
      { pt: '# Eliminação: o círculo encontra y = x³ onde a resultante se anula\nr = resultant(x^2 + y^2 - 1, y - x^3, y)', en: '# Elimination: the circle meets y = x³ where the resultant vanishes\nr = resultant(x^2 + y^2 - 1, y - x^3, y)' },
      'xs = realroots(r)',
      'implicitplot(x^2 + y^2 - 1) + implicitplot(y - x^3, color = 2) + points([a + i*a^3 | a <- xs], size = 6, color = "ink")',
      { pt: '# Discriminante da cúbica x³ + y·x + z\ndisc(x^3 + y*x + z, x)', en: '# Discriminant of the cubic x³ + y·x + z\ndisc(x^3 + y*x + z, x)' },
      { pt: '# Curvas algébricas: y² = x³ − x + c muda de topologia em c = ±2/(3√3)\nc = slider(-1, 1, step = 0.05)', en: '# Algebraic curves: y² = x³ − x + c changes topology at c = ±2/(3√3)\nc = slider(-1, 1, step = 0.05)' },
      'implicitplot(y^2 - x^3 + x - c, xlim = [-2.5, 2.5])',
      { pt: '# Derivadas parciais, substituição e avaliação\nf = x^2*y + y^3*z - z', en: '# Partial derivatives, substitution and evaluation\nf = x^2*y + y^3*z - z' },
      '(diff(f, x), diff(f, y), diff(f, z))',
      'subs(f, x = 1, y = z^2), f(1, 2, 1/3)',
      { pt: '# Divisão multivariada na ordem do anel (degrevlex)\ndivrem(x^2*y + x*y^2 + y^2, [x*y - 1, y^2 - 1])', en: '# Multivariate division in the ring order (degrevlex)\ndivrem(x^2*y + x*y^2 + y^2, [x*y - 1, y^2 - 1])' },
      { pt: '# Em ℤ/5ℤ, (u + v)⁵ = u⁵ + v⁵\n(u, v) = gens(Zmod(5)[u, v])', en: '# In ℤ/5ℤ, (u + v)⁵ = u⁵ + v⁵\n(u, v) = gens(Zmod(5)[u, v])' },
      'factor(u^5 + v^5), factor(u^4 - v^4)',
      'k = slider(1, 8)',
      'terms((x + y + z)^k) |> len',
    ],
  },
  {
    title: { pt: 'Funções especiais', en: 'Special functions' },
    cells: [
      'gamma(1/3)',
      'with digits = 40: besselj(0, 1) + besselj(1, 1)*i',
      'zetazero(1)',
      'polylog(2, 1/2)',
      'plot([t -> besselj(0, t), t -> besselj(1, t)], 0, 20)',
      'plot(t -> gamma(t), -4, 5, ylim = [-10, 10])',
      'kleinj(i)',
      'lambertw(1)',
      { pt: '# Função Z de Riemann–Siegel: seus zeros são os zeros de ζ na reta crítica\nplot(t -> hardyz(t), 0, 50)', en: '# Riemann–Siegel Z function: its zeros are the zeros of ζ on the critical line\nplot(t -> hardyz(t), 0, 50)' },
      'curve(t -> fresnelc(t) + i*fresnels(t), -6, 6, points = 1500)',
      { pt: '# Integrais com erro garantido (a precisão vem de with)\nwith digits = 40: integrate(t -> exp(-t^2), -10, 10) - sqrt(pi)', en: '# Integrals with guaranteed error (precision comes from with)\nwith digits = 40: integrate(t -> exp(-t^2), -10, 10) - sqrt(pi)' },
      'with digits = 30: integrate(t -> sin(t + exp(t)), 0, 8)',
      { pt: '# Ao longo de um caminho no plano complexo: resíduo de 1/(z² + 1) em i\nintegrate(z -> 1/(z^2 + 1), [1, 1 + 2i, -1 + 2i, -1, 1]) / (2*pi*i)', en: '# Along a path in the complex plane: residue of 1/(z² + 1) at i\nintegrate(z -> 1/(z^2 + 1), [1, 1 + 2i, -1 + 2i, -1, 1]) / (2*pi*i)' },
      'integrate(t -> abs(sin(t)) * floor(t), 0, 6)',
    ],
  },
  {
    title: { pt: 'Geometria', en: 'Geometry' },
    cells: [
      { pt: '# Primitivas gráficas: pontos são complexos ou tuplas (x, y);\n# atributos são argumentos nomeados.\nn = slider(3, 16, value = 5)', en: '# Graphics primitives: points are complex numbers or tuples (x, y);\n# attributes are keyword arguments.\nn = slider(3, 16, value = 5)' },
      'vs = [exp(2pi*i*k/n) | k <- 1..n]',
      'draw([\n  circle(0, 1, dash = "dot", color = "ink"),\n  polygon(vs, fill = true, opacity = 0.25),\n  [segment(0, v) | v <- vs] |> style(color = "gray", width = 0.5),\n  points(vs, color = 2, size = 4),\n  text(n, 0, fontsize = 18)\n], axes = false)',
      { pt: '# Círculos de Ford: tangentes entre si, um para cada p/q\n[circle(p/q + i/(2q^2), 1/(2q^2)) | q <- 1..12, p <- 0..q, gcd(p, q) == 1] |> draw(xlim = [0, 1], ylim = [0, 1/2])', en: '# Ford circles: mutually tangent, one for each p/q\n[circle(p/q + i/(2q^2), 1/(2q^2)) | q <- 1..12, p <- 0..q, gcd(p, q) == 1] |> draw(xlim = [0, 1], ylim = [0, 1/2])' },
      { pt: '# Imagem de uma grade por z -> z^2\n[curve(t -> (t + k*i/4)^2, -1, 1) | k <- -4..4] + [curve(t -> (k/4 + t*i)^2, -1, 1, color = 2) | k <- -4..4]', en: '# Image of a grid under z -> z^2\n[curve(t -> (t + k*i/4)^2, -1, 1) | k <- -4..4] + [curve(t -> (k/4 + t*i)^2, -1, 1, color = 2) | k <- -4..4]' },
      { pt: '# Gráficos de funções se combinam com primitivas usando +\na = slider(-3, 3, 0.1, value = 1)', en: '# Function plots combine with primitives using +\na = slider(-3, 3, 0.1, value = 1)' },
      'plot(sin, -4, 4) + infline((a, sin(a)), (a + 1, sin(a) + cos(a)), color = 2, dash = "dash") + point((a, sin(a)), size = 4, color = 2)',
      '[disk(exp(2pi*i*k/12), 0.2, color = hsl(k/12, 0.8, 0.5)) | k <- 1..12] + [arrow(0, 0.75*exp(2pi*i*k/12)) | k <- 1..12]',
      { pt: '# Transformações afins: rotate, scale, translate, reflect\nq = rect(-1 - i, 1 + i)\n[style(rotate(scale(q, 0.9^k), k*pi/24), color = hsl(k/24, 0.7, 0.5)) | k <- 0..23]', en: '# Affine transformations: rotate, scale, translate, reflect\nq = rect(-1 - i, 1 + i)\n[style(rotate(scale(q, 0.9^k), k*pi/24), color = hsl(k/24, 0.7, 0.5)) | k <- 0..23]' },
      { pt: '# Imagem de uma grade polar pela Möbius z -> (z - 1)/(z + 1)\npolar = [circle(0, r/2) | r <- 1..6] + [segment(0, 3*exp(i*k*pi/8), color = 2) | k <- 1..16]', en: '# Image of a polar grid under the Möbius map z -> (z - 1)/(z + 1)\npolar = [circle(0, r/2) | r <- 1..6] + [segment(0, 3*exp(i*k*pi/8), color = 2) | k <- 1..16]' },
      'transform(polar, z -> (z - 1)/(z + 1)) |> draw(xlim = [-3, 3], ylim = [-2, 2])',
    ],
  },
  {
    title: { pt: 'Pontos de controle', en: 'Control points' },
    cells: [
      { pt: '# handle(z) é um ponto arrastável: arraste os vértices nos gráficos\n# (ou edite x e y). Valores derivados, como o circuncentro, acompanham.\na = handle(-2 - i)', en: '# handle(z) is a draggable point: drag the vertices in the plots\n# (or edit x and y). Derived values, such as the circumcenter, follow.\na = handle(-2 - i)' },
      'b = handle(2 - i)',
      'c = handle(1/2 + 3i/2)',
      'circumcenter(a, b, c) = (abs(a)^2*(b - c) + abs(b)^2*(c - a) + abs(c)^2*(a - b)) / (conj(a)*(b - c) + conj(b)*(c - a) + conj(c)*(a - b))',
      'o = circumcenter(a, b, c)',
      'polygon([a, b, c], color = 2) + circle(o, abs(a - o), dash = "dot") + point(o) + point((a + b + c)/3, color = 3) + text("o", o, pos = "ne")',
      { pt: '# Curva de Bézier: clique no fundo para acrescentar pontos de controle, Alt+clique remove\nctrl = handles([-2, -1 + 2i, 1 - 2i, 2], add = true)', en: '# Bézier curve: click the background to add control points, Alt+click removes\nctrl = handles([-2, -1 + 2i, 1 - 2i, 2], add = true)' },
      'bez(ps, t) = if len(ps) == 1 then ps[1] else bez([(1 - t)*ps[k] + t*ps[k + 1] | k <- 1..len(ps) - 1], t)',
      'line(ctrl, dash = "dot", color = 3) + curve(t -> bez(ctrl, t), 0, 1, color = 1)',
      { pt: '# A cônica pelos cinco pontos: núcleo de uma matriz 5×6 exata (rationalize)\nps = handles([-2, -1 + 3i/2, 1 + 3i/2, 2, 1/2 - i])', en: '# The conic through five points: kernel of an exact 5×6 matrix (rationalize)\nps = handles([-2, -1 + 3i/2, 1 + 3i/2, 2, 1/2 - i])' },
      '(X, Y) = gens(QQ[x, y])',
      'row(z) = let u = rationalize(re(z)), v = rationalize(im(z)) in [u^2, u*v, v^2, u, v, 1]',
      'conic = dot(nullspace(matrix(map(ps, row)))[1], [X^2, X*Y, Y^2, X, Y, 1])',
      'implicitplot(conic, xlim = [-4, 4]) + points(ps)',
      { pt: '# on = f restringe o ponto: aqui, ao círculo unitário\nu = handle(1/2 + i/2, on = z -> z/abs(z))', en: '# on = f constrains the point: here, to the unit circle\nu = handle(1/2 + i/2, on = z -> z/abs(z))' },
      'θ = arg(u)',
      'circle(0, 1, dash = "dot") + segment(0, 1) + segment(0, u) + text(str(round(θ*180/pi)) + "°", u/2, pos = "nw") + point(u)',
    ],
  },
  {
    title: { pt: 'Gráficos 3D', en: '3D graphics' },
    cells: [
      {
        pt: '# Gráficos 3D: pontos do espaço são tuplas (x, y, z). Arraste para girar;\n# clique na figura e use a roda para aproximar; duplo clique volta à vista inicial.\nR = slider(1, 3, 0.1, value = 2)',
        en: '# 3D graphics: points in space are tuples (x, y, z). Drag to rotate; click the\n# figure and use the wheel to zoom; double-click goes back to the initial view.\nR = slider(1, 3, 0.1, value = 2)',
      },
      'surface((u, v) -> ((R + cos(v))*cos(u), (R + cos(v))*sin(u), sin(v)), [0, 2pi], [0, 2pi])',
      {
        pt: '# Gráfico de uma função de duas variáveis, colorido pela altura\nplot3d((x, y) -> sin(x)*cos(y), [-3, 3], [-3, 3])',
        en: '# Graph of a function of two variables, colored by height\nplot3d((x, y) -> sin(x)*cos(y), [-3, 3], [-3, 3])',
      },
      {
        pt: '# Polos: zlim fixa a altura e o que sai da caixa é cortado\nplot3d((x, y) -> 1/(x^2 + y^2), [-1, 1], [-1, 1], zlim = [0, 10], points = 60)',
        en: '# Poles: zlim fixes the height and whatever leaves the box is clipped\nplot3d((x, y) -> 1/(x^2 + y^2), [-1, 1], [-1, 1], zlim = [0, 10], points = 60)',
      },
      {
        pt: '# Superfície mínima de Enneper\nsurface((u, v) -> (u - u^3/3 + u*v^2, v - v^3/3 + v*u^2, u^2 - v^2), [-2, 2], [-2, 2], colormap = "z")',
        en: '# Enneper\'s minimal surface\nsurface((u, v) -> (u - u^3/3 + u*v^2, v - v^3/3 + v*u^2, u^2 - v^2), [-2, 2], [-2, 2], colormap = "z")',
      },
      {
        pt: '# Hélice e a reta tangente num ponto móvel: tuplas somam como vetores\nh(t) = (cos(t), sin(t), t/4)\nt0 = slider(0, 4pi, 0.1, value = 2)',
        en: '# Helix and the tangent line at a moving point: tuples add as vectors\nh(t) = (cos(t), sin(t), t/4)\nt0 = slider(0, 4pi, 0.1, value = 2)',
      },
      'curve(h, 0, 4pi, width = 2) + point(h(t0), size = 5, color = 2) + infline(h(t0), h(t0) + (-sin(t0), cos(t0), 1/4), color = 2)',
      {
        pt: '# Esfera cortada por um plano: a interseção é um círculo de raio √(1 − c²)\nc = slider(-1, 1, 0.05, value = 1/2)',
        en: '# A sphere cut by a plane: the intersection is a circle of radius √(1 − c²)\nc = slider(-1, 1, 0.05, value = 1/2)',
      },
      'sphere((0, 0, 0), 1, opacity = 0.35) + plane((0, 0, c), (0, 0, 1)) + curve(t -> (sqrt(1 - c^2)*cos(t), sqrt(1 - c^2)*sin(t), c), 0, 2pi, color = 3, width = 2)',
      {
        pt: '# Superfície mínima de Costa (1982): toro furado em três pontos, dada pela\n# representação de Weierstrass com ℘ e ζ do reticulado quadrado (1, i).\n# Os polos em 0, 1/2 e i/2 são os três fins; o recorte xlim/ylim/zlim os apara.\ne1 = re(weierstrassp(1/2, i))',
        en: '# Costa\'s minimal surface (1982): a torus punctured at three points, given by\n# the Weierstrass representation with ℘ and ζ of the square lattice (1, i).\n# The poles at 0, 1/2 and i/2 are the three ends; xlim/ylim/zlim trim them.\ne1 = re(weierstrassp(1/2, i))',
      },
      'costa(u, v) =\n  let w = u + v*i,\n      c = weierstrasszeta(w, i),\n      ab = weierstrasszeta(w - 1/2, i) - weierstrasszeta(w - i/2, i),\n      p = weierstrassp(w, i)\n  in (re(pi*(u + pi/(4*e1)) - c + pi/(2*e1)*ab),\n      re(pi*(v + pi/(4*e1)) - i*c - i*pi/(2*e1)*ab),\n      sqrt(pi/2)*log(abs((p - e1)/(p + e1))))',
      'surface(costa, [0, 1], [0, 1], points = 80, xlim = [-5, 5], ylim = [-5, 5], zlim = [-4, 4], colormap = "z")',
      {
        pt: '# Pontos de Fibonacci: n pontos quase igualmente espaçados na esfera\nn = slider(50, 1000, 50, value = 400)',
        en: '# Fibonacci points: n almost evenly spaced points on the sphere\nn = slider(50, 1000, 50, value = 400)',
      },
      'points([let z = 1 - (2k - 1)/n, r = sqrt(1 - z^2), a = k*pi*(3 - sqrt(5)) in (r*cos(a), r*sin(a), z) | k ← 1..n], size = 2)',
    ],
  },
  {
    title: { pt: 'Problema de Apolônio', en: 'Problem of Apollonius' },
    cells: [
      {
        pt: '# Problema de Apolônio: os círculos tangentes a três círculos dados,\n# que também podem ser retas ou pontos. Arraste os pontos e troque os tipos.\n#\n# O ciclo a(x² + y²) + b·x + c·y + d = 0 é o vetor (a, b, c, d), e Q é a\n# forma bilinear com Q(u, u) = b² + c² − 4ad (= 4r² num círculo com a = 1).\nQ((a, b, c, d), (a2, b2, c2, d2)) = b*b2 + c*c2 - 2*(a*d2 + d*a2)',
        en: '# Problem of Apollonius: the circles tangent to three given circles,\n# which may also be lines or points. Drag the points and change the kinds.\n#\n# The cycle a(x² + y²) + b·x + c·y + d = 0 is the vector (a, b, c, d), and Q is\n# the bilinear form with Q(u, u) = b² + c² − 4ad (= 4r² for a circle with a = 1).\nQ((a, b, c, d), (a2, b2, c2, d2)) = b*b2 + c*c2 - 2*(a*d2 + d*a2)',
      },
      {
        pt: '# Círculo de centro O por A, reta por O e A, ou o ponto O. Círculos e retas\n# são normalizados para Q(u, u) = 1, e o sinal de u escolhe uma orientação;\n# pontos (ou A = O) são círculos de raio 0, com Q(u, u) = 0. O raio em geral é\n# irracional: rationalize o aproxima por uma fração, e tudo segue exato em QQ.\ncycle(kind, O, A) = match (if A == O then "Ponto" else kind) {\n  "Círculo" ⇒ (1, -2*O[1], -2*O[2], abs2(O) - abs2(A - O)) / rationalize(2*abs(A - O));\n  "Reta" ⇒ (0, O[2] - A[2], A[1] - O[1], O[1]*A[2] - O[2]*A[1]) / rationalize(abs(A - O));\n  "Ponto" ⇒ (1, -2*O[1], -2*O[2], abs2(O))\n}',
        en: '# Circle centered at O through A, line through O and A, or the point O.\n# Circles and lines are normalized to Q(u, u) = 1, and the sign of u picks an\n# orientation; points (or A = O) are circles of radius 0, with Q(u, u) = 0. The radius is\n# usually irrational: rationalize approximates it by a fraction, and everything\n# stays exact in QQ.\ncycle(kind, O, A) = match (if A == O then "Point" else kind) {\n  "Circle" ⇒ (1, -2*O[1], -2*O[2], abs2(O) - abs2(A - O)) / rationalize(2*abs(A - O));\n  "Line" ⇒ (0, O[2] - A[2], A[1] - O[1], O[1]*A[2] - O[2]*A[1]) / rationalize(abs(A - O));\n  "Point" ⇒ (1, -2*O[1], -2*O[2], abs2(O))\n}',
      },
      {
        pt: '# Para círculos normalizados, Q(u, X) = (r² + s² − D²)/(2rs), com raios\n# orientados r, s e distância D entre os centros: vale 1 exatamente quando\n# u e X se tocam com orientações compatíveis. Se u é um ponto, Q(u, X) = 0\n# diz que X passa por ele. Então X é tangente a u₁, u₂, u₃ quando\n# Q(uᵢ, X) = Q(uᵢ, uᵢ): três equações lineares, mais Q(X, X) = 1.\n# Escrevendo X = Y/e, as equações lineares definem um núcleo de dimensão 2,\n# e a quadrática restrita a ele tem até duas raízes.\napollonius(us) = let\n  H((a, b, c, d, e), (a2, b2, c2, d2, e2)) = Q((a, b, c, d), (a2, b2, c2, d2)) - e*e2,\n  P((a, b, c, d, e)) = (a, b, c, d)/e,\n  rows = [[-2*u[4], u[2], u[3], -2*u[1], -Q(u, u)] | u ← us],\n  ks = map(nullspace(matrix(rows)), k → apply(tuple, k)),\n  s = gen(QQ[s]),\n  f = H(ks[1], ks[1]) + 2*H(ks[1], ks[2])*s + H(ks[2], ks[2])*s^2,\n  Ys = [ks[1] + r*ks[2] | r ← realroots(f)] + (if deg(f) < 2 then [ks[2]] else [])\n  in if len(ks) != 2 then [] else [P(Y) | Y ← Ys, not contains(Y[5], 0)]',
        en: '# For normalized circles, Q(u, X) = (r² + s² − D²)/(2rs), with oriented\n# radii r, s and distance D between the centers: it equals 1 exactly when\n# u and X touch with compatible orientations. If u is a point, Q(u, X) = 0\n# says X passes through it. So X is tangent to u₁, u₂, u₃ when\n# Q(uᵢ, X) = Q(uᵢ, uᵢ): three linear equations, plus Q(X, X) = 1.\n# Writing X = Y/e, the linear equations cut out a 2-dimensional kernel,\n# and the quadratic restricted to it has at most two roots.\napollonius(us) = let\n  H((a, b, c, d, e), (a2, b2, c2, d2, e2)) = Q((a, b, c, d), (a2, b2, c2, d2)) - e*e2,\n  P((a, b, c, d, e)) = (a, b, c, d)/e,\n  rows = [[-2*u[4], u[2], u[3], -2*u[1], -Q(u, u)] | u ← us],\n  ks = map(nullspace(matrix(rows)), k → apply(tuple, k)),\n  s = gen(QQ[s]),\n  f = H(ks[1], ks[1]) + 2*H(ks[1], ks[2])*s + H(ks[2], ks[2])*s^2,\n  Ys = [ks[1] + r*ks[2] | r ← realroots(f)] + (if deg(f) < 2 then [ks[2]] else [])\n  in if len(ks) != 2 then [] else [P(Y) | Y ← Ys, not contains(Y[5], 0)]',
      },
      {
        pt: '# Os ciclos dados, com seus pontos de controle\ndrawcycle(kind, O, A) = match (if A == O then "Ponto" else kind) {\n  "Círculo" ⇒ circle(O, abs(A - O)) + point(O) + point(A);\n  "Reta" ⇒ infline(O, A) + point(O) + point(A);\n  "Ponto" ⇒ point(O)\n}',
        en: '# The given cycles, with their control points\ndrawcycle(kind, O, A) = match (if A == O then "Point" else kind) {\n  "Circle" ⇒ circle(O, abs(A - O)) + point(O) + point(A);\n  "Line" ⇒ infline(O, A) + point(O) + point(A);\n  "Point" ⇒ point(O)\n}',
      },
      {
        pt: '# Uma solução (a, b, c, d) com Q = 1 tem centro −(b, c)/2a e raio 1/2|a|;\n# com a = 0 é a reta b·x + c·y + d = 0\nsolution((a, b, c, d), k) = let p = -d*(b, c)/(b^2 + c^2) in\n  if contains(a, 0) then infline(p, p + (-c, b), color = k)\n  else circle((-b, -c)/(2*a), 1/(2*abs(a)), color = k)',
        en: '# A solution (a, b, c, d) with Q = 1 has center −(b, c)/2a and radius 1/2|a|;\n# with a = 0 it is the line b·x + c·y + d = 0\nsolution((a, b, c, d), k) = let p = -d*(b, c)/(b^2 + c^2) in\n  if contains(a, 0) then infline(p, p + (-c, b), color = k)\n  else circle((-b, -c)/(2*a), 1/(2*abs(a)), color = k)',
      },
      { pt: 'O1 = handle((-2, -1))\nA1 = handle((-1, -1))\nt1 = select(["Círculo", "Reta", "Ponto"])', en: 'O1 = handle((-2, -1))\nA1 = handle((-1, -1))\nt1 = select(["Circle", "Line", "Point"])' },
      { pt: 'O2 = handle((2, -1/2))\nA2 = handle((2, 1/4))\nt2 = select(["Círculo", "Reta", "Ponto"])', en: 'O2 = handle((2, -1/2))\nA2 = handle((2, 1/4))\nt2 = select(["Circle", "Line", "Point"])' },
      { pt: 'O3 = handle((0, 2))\nA3 = handle((1/2, 2))\nt3 = select(["Círculo", "Reta", "Ponto"])', en: 'O3 = handle((0, 2))\nA3 = handle((1/2, 2))\nt3 = select(["Circle", "Line", "Point"])' },
      'us = [cycle(t1, O1, A1), cycle(t2, O2, A2), cycle(t3, O3, A3)]',
      {
        pt: '# Inverter todos os uᵢ só inverte X: fixamos o sinal do primeiro círculo\n# ou reta, e o sinal de um ponto não importa. Sobram até 4 combinações de\n# orientações, cada uma com até 2 soluções: os 8 círculos de Apolônio.\nsigns = let\n  fixed(k) = Q(us[k], us[k]) == 0 or all([Q(us[j], us[j]) == 0 | j ← 1..k-1]),\n  s(k) = if fixed(k) then [1] else [1, -1]\n  in [(e1, e2, e3) | e1 ← s(1), e2 ← s(2), e3 ← s(3)]',
        en: '# Flipping every uᵢ just flips X: we fix the sign of the first circle or\n# line, and the sign of a point does not matter. That leaves up to 4\n# combinations of orientations, each with up to 2 solutions: the 8 Apollonius circles.\nsigns = let\n  fixed(k) = Q(us[k], us[k]) == 0 or all([Q(us[j], us[j]) == 0 | j ← 1..k-1]),\n  s(k) = if fixed(k) then [1] else [1, -1]\n  in [(e1, e2, e3) | e1 ← s(1), e2 ← s(2), e3 ← s(3)]',
      },
      {
        pt: '# Soluções numeradas pela combinação de orientações (a cor no gráfico).\n# Com três pontos o círculo aparece com as duas orientações; basta uma.\nsols = let xs = [(k, X) | (k, e) ← enumerate(signs), X ← apollonius([e[j]*us[j] | j ← 1..3])]\n  in if all(us, u → Q(u, u) == 0) then take(xs, 1) else xs',
        en: '# Solutions numbered by the combination of orientations (the color in the plot).\n# With three points the circle shows up with both orientations; one is enough.\nsols = let xs = [(k, X) | (k, e) ← enumerate(signs), X ← apollonius([e[j]*us[j] | j ← 1..3])]\n  in if all(us, u → Q(u, u) == 0) then take(xs, 1) else xs',
      },
      {
        pt: '# Escolha uma solução; a cor indica a combinação de orientações\nsol = select(list(1..len(sols)) + ["todas"])\nshown = if sol == "todas" then sols else [sols[sol]]',
        en: '# Pick a solution; the color shows the combination of orientations\nsol = select(list(1..len(sols)) + ["all"])\nshown = if sol == "all" then sols else [sols[sol]]',
      },
      'draw([solution(X, k) | (k, X) ← shown] + [style(drawcycle(t1, O1, A1) + drawcycle(t2, O2, A2) + drawcycle(t3, O3, A3), color = "ink")], xlim = [-6, 6], ylim = [-5, 5])',
    ],
  },
  {
    title: { pt: 'Teorema de Simson (método de Wu)', en: "Simson's theorem (Wu's method)" },
    cells: [
      {
        pt: '# Teorema de Simson pelo método de Wu: os pés das perpendiculares baixadas de\n# um ponto P do círculo circunscrito aos lados de um triângulo são colineares.\n#\n# Coordenadas: A = (0, 0), B = (u1, 0), C = (u2, u3) e P = (u4, x3). Os u são\n# livres e os x ficam determinados por eles. A ordem das variáveis no anel é\n# a usada pelo método: parâmetros primeiro, depois as incógnitas.\n(u1, u2, u3, u4, x1, x2, x3, x4, x5, x6, x7) = gens(QQ[u1, u2, u3, u4, x1, x2, x3, x4, x5, x6, x7])',
        en: '# Simson\'s theorem by Wu\'s method: the feet of the perpendiculars dropped from\n# a point P on the circumcircle to the sides of a triangle are collinear.\n#\n# Coordinates: A = (0, 0), B = (u1, 0), C = (u2, u3) and P = (u4, x3). The u are\n# free and the x are determined by them. The order of the variables in the ring\n# is the one the method uses: parameters first, then the unknowns.\n(u1, u2, u3, u4, x1, x2, x3, x4, x5, x6, x7) = gens(QQ[u1, u2, u3, u4, x1, x2, x3, x4, x5, x6, x7])',
      },
      {
        pt: '# Hipóteses: O = (x1, x2) é o circuncentro, P está no círculo, e D = (x4, x5)\n# e E = (x6, x7) são os pés em BC e CA. O pé em AB é simplesmente F = (u4, 0).\nhs = [\n  2*u1*x1 - u1^2,                            # |OA| = |OB|\n  2*u2*x1 + 2*u3*x2 - u2^2 - u3^2,           # |OA| = |OC|\n  (u4 - x1)^2 + (x3 - x2)^2 - x1^2 - x2^2,   # |OP| = |OA|\n  (x4 - u1)*u3 - x5*(u2 - u1),               # D em BC\n  (x4 - u4)*(u2 - u1) + (x5 - x3)*u3,        # PD ⊥ BC\n  x6*u3 - x7*u2,                             # E em CA\n  (x6 - u4)*u2 + (x7 - x3)*u3                # PE ⊥ CA\n]',
        en: '# Hypotheses: O = (x1, x2) is the circumcenter, P lies on the circle, and\n# D = (x4, x5) and E = (x6, x7) are the feet on BC and CA. The foot on AB is\n# simply F = (u4, 0).\nhs = [\n  2*u1*x1 - u1^2,                            # |OA| = |OB|\n  2*u2*x1 + 2*u3*x2 - u2^2 - u3^2,           # |OA| = |OC|\n  (u4 - x1)^2 + (x3 - x2)^2 - x1^2 - x2^2,   # |OP| = |OA|\n  (x4 - u1)*u3 - x5*(u2 - u1),               # D on BC\n  (x4 - u4)*(u2 - u1) + (x5 - x3)*u3,        # PD ⊥ BC\n  x6*u3 - x7*u2,                             # E on CA\n  (x6 - u4)*u2 + (x7 - x3)*u3                # PE ⊥ CA\n]',
      },
      {
        pt: '# Conclusão: D, E e F colineares (um determinante 2×2)\ng = (x4 - u4)*x7 - (x6 - u4)*x5',
        en: '# Conclusion: D, E and F are collinear (a 2×2 determinant)\ng = (x4 - u4)*x7 - (x6 - u4)*x5',
      },
      {
        pt: '# O conjunto característico é uma cadeia triangular, como num escalonamento\ncs = charset(hs)',
        en: '# The characteristic set is a triangular chain, as in row reduction\ncs = charset(hs)',
      },
      {
        pt: '# Cada polinômio da cadeia introduz uma variável principal nova\n[last(vars(p)) | p ← cs]',
        en: '# Each polynomial of the chain introduces a new main variable\n[last(vars(p)) | p ← cs]',
      },
      {
        pt: '# Os iniciais (coeficientes líderes): onde eles se anulam, a cadeia degenera\ninitials(cs)',
        en: '# The initials (leading coefficients): where they vanish, the chain degenerates\ninitials(cs)',
      },
      {
        pt: '# Pseudo-reduzindo g pela cadeia, o resto é 0: o teorema vale sempre que as\n# condições não se anulam. São u3 ≠ 0 e u1 ≠ 0 (triângulo não degenerado),\n# |BC|² ≠ 0, |CA|² ≠ 0, e ainda u2 ≠ 0 e u2 ≠ u1.\n(r, conds) = wuprove(hs, g)',
        en: '# Pseudo-reducing g by the chain leaves remainder 0: the theorem holds whenever\n# the conditions do not vanish. They are u3 ≠ 0 and u1 ≠ 0 (non-degenerate\n# triangle), |BC|² ≠ 0, |CA|² ≠ 0, and also u2 ≠ 0 and u2 ≠ u1.\n(r, conds) = wuprove(hs, g)',
      },
      {
        pt: '# As condições do método são suficientes, mas nem sempre necessárias:\n# com u2 = 0 (ângulo reto em A) o resto também é 0\nwuprove([subs(h, u2 = 0) | h ← hs], subs(g, u2 = 0))',
        en: '# The method\'s conditions are sufficient but not always necessary:\n# with u2 = 0 (right angle at A) the remainder is 0 as well\nwuprove([subs(h, u2 = 0) | h ← hs], subs(g, u2 = 0))',
      },
      {
        pt: '# A recíproca: sem a hipótese de P no círculo, o resto não se anula, mas fatora.\n# Além dos fatores degenerados, sobra a equação do círculo por A, B e C em\n# P = (u4, x3): os pés só são colineares quando P está no círculo.\nfactor(prem(g, charset(take(hs, 2) + drop(hs, 3))))',
        en: '# The converse: without the hypothesis that P lies on the circle, the remainder\n# does not vanish, but it factors. Besides the degenerate factors, what is left\n# is the equation of the circle through A, B and C at P = (u4, x3): the feet are\n# collinear only when P is on the circle.\nfactor(prem(g, charset(take(hs, 2) + drop(hs, 3))))',
      },
      {
        pt: '# A decomposição de Wu separa os zeros das hipóteses em componentes, cada uma\n# dada por uma cadeia (fora dos zeros dos seus iniciais). As condições de\n# wuprove excluem casos de sobra; a decomposição mostra onde o teorema vale.\nd = wudecomp(hs)\nlen(d)',
        en: '# Wu\'s decomposition splits the zeros of the hypotheses into components, each\n# given by a chain (away from the zeros of its initials). The conditions of\n# wuprove exclude more than needed; the decomposition shows where the theorem holds.\nd = wudecomp(hs)\nlen(d)',
      },
      {
        pt: '# Para cada componente: as relações entre os parâmetros (os polinômios cuja\n# variável principal é um u, que envolvem só os u) e se g se reduz a 0 nela.\n# A componente genérica não tem relações e o teorema vale. Onde ele falha há\n# u2² + u3² = 0 ou (u1 − u2)² + u3² = 0: sobre os reais, C = A ou C = B.\nparam(p) = any([u1, u2, u3, u4], v → v == last(vars(p)))\n[([p | p ← c, param(p)], prem(g, c) == 0) | c ← d]',
        en: '# For each component: the relations among the parameters (the polynomials whose\n# main variable is a u, which involve only the u) and whether g reduces to 0 on it.\n# The generic component has no relations and the theorem holds. Where it fails,\n# u2² + u3² = 0 or (u1 − u2)² + u3² = 0: over the reals, C = A or C = B.\nparam(p) = any([u1, u2, u3, u4], v → v == last(vars(p)))\n[([p | p ← c, param(p)], prem(g, c) == 0) | c ← d]',
      },
      {
        pt: '# A figura: arraste A, B, C e P, ou desmarque a caixa para soltar P do círculo\nA = handle(-2 - i)\nB = handle(2 - i)\nC = handle(1/2 + 3i/2)',
        en: '# The figure: drag A, B, C and P, or untick the box to free P from the circle\nA = handle(-2 - i)\nB = handle(2 - i)\nC = handle(1/2 + 3i/2)',
      },
      {
        pt: '# Circuncentro e pé da perpendicular, com pontos como números complexos\ncircumcenter(a, b, c) = (abs2(a)*(b - c) + abs2(b)*(c - a) + abs2(c)*(a - b)) / (conj(a)*(b - c) + conj(b)*(c - a) + conj(c)*(a - b))\nfoot(p, a, b) = a + re((p - a)*conj(b - a))/abs2(b - a)*(b - a)',
        en: '# Circumcenter and foot of the perpendicular, with points as complex numbers\ncircumcenter(a, b, c) = (abs2(a)*(b - c) + abs2(b)*(c - a) + abs2(c)*(a - b)) / (conj(a)*(b - c) + conj(b)*(c - a) + conj(c)*(a - b))\nfoot(p, a, b) = a + re((p - a)*conj(b - a))/abs2(b - a)*(b - a)',
      },
      'o = circumcenter(A, B, C)',
      {
        pt: 'oncircle = checkbox(value = true, label = "P no círculo")\nP = handle(-2 + 3i/2, on = z → if oncircle then o + abs(A - o)*(z - o)/abs(z - o) else z)',
        en: 'oncircle = checkbox(value = true, label = "P on the circle")\nP = handle(-2 + 3i/2, on = z → if oncircle then o + abs(A - o)*(z - o)/abs(z - o) else z)',
      },
      '(D, E, F) = (foot(P, B, C), foot(P, C, A), foot(P, A, B))',
      {
        pt: '# A área do triângulo pedal DEF é |R² − OP²|/4R² vezes a de ABC (Euler):\n# zero exatamente quando P está no círculo\narea(a, b, c) = abs(im((b - a)*conj(c - a)))/2\n(area(D, E, F), abs(abs2(A - o) - abs2(P - o))/(4*abs2(A - o)) * area(A, B, C))',
        en: '# The area of the pedal triangle DEF is |R² − OP²|/4R² times that of ABC\n# (Euler): zero exactly when P is on the circle\narea(a, b, c) = abs(im((b - a)*conj(c - a)))/2\n(area(D, E, F), abs(abs2(A - o) - abs2(P - o))/(4*abs2(A - o)) * area(A, B, C))',
      },
      'draw([\n  [infline(A, B), infline(B, C), infline(C, A)] |> style(color = "gray", width = 0.5),\n  circle(o, abs(A - o), dash = "dot", color = "ink"),\n  polygon([A, B, C], color = "ink"),\n  [segment(P, X, dash = "dash", color = 3) | X ← [D, E, F]],\n  polygon([D, E, F], color = 2, width = 2, fill = true, opacity = 0.3),\n  points([D, E, F], color = 2, size = 4),\n  point(P, color = 3),\n  [text(s, X, pos = "ne") | (s, X) ← [("A", A), ("B", B), ("C", C), ("P", P)]]\n], xlim = [-4, 4], ylim = [-3, 3.5], axes = false)',
    ],
  },
  {
    title: { pt: 'Corpo de decomposição e grupo de Galois (Kronecker)', en: 'Splitting field and Galois group (Kronecker)' },
    cells: [
      {
        pt: '# Kronecker: fatorar f(x) sobre o corpo de raízes de g(y) e construir um g(y)\n# que decompõe f em fatores lineares. Seguimos H. M. Edwards, Essays in\n# Constructive Mathematics: Essay 1.5 (o algoritmo de fatoração) e Essay 1.8\n# (o teorema fundamental). Aqui R = ℤ e K = ℚ; o livro admite coeficientes\n# em ℤ[c₁, …, c_ν].\n(x, y, z, t, u) = gens(QQ[x, y, z, t, u])\nw = gen(QQ[w])',
        en: '# Kronecker: factor f(x) over the root field of g(y) and build a g(y) that\n# splits f into linear factors. We follow H. M. Edwards, Essays in\n# Constructive Mathematics: Essay 1.5 (the factorization algorithm) and\n# Essay 1.8 (the fundamental theorem). Here R = ℤ and K = ℚ; the book allows\n# coefficients in ℤ[c₁, …, c_ν].\n(x, y, z, t, u) = gens(QQ[x, y, z, t, u])\nw = gen(QQ[w])',
      },
      {
        pt: '# Essay 1.5, Exemplo 1: f e g mônicos e irredutíveis, de graus m e n\nf = x^2 - 2\ng = y^2 - 3',
        en: '# Essay 1.5, Example 1: f and g monic and irreducible, of degrees m and n\nf = x^2 - 2\ng = y^2 - 3',
      },
      {
        pt: '# Cada elemento de R[x, y] mod (f(x), g(y)) tem um único representante de grau\n# menor que m em x e menor que n em y. A multiplicação por tx + uy na base C:\nC = [x^0, x, y, x*y]\nrows = [rem(rem((t*x + u*y)*c, f), g) | c ← C]',
        en: '# Each element of R[x, y] mod (f(x), g(y)) has a unique representative of\n# degree less than m in x and less than n in y. Multiplication by tx + uy in\n# the basis C:\nC = [x^0, x, y, x*y]\nrows = [rem(rem((t*x + u*y)*c, f), g) | c ← C]',
      },
      {
        pt: '# A matriz M de C·(tx + uy) = M·C, aqui com t = u = 1 (as entradas de uma\n# matriz precisam ser números)\nM1 = matrix([[coeff(subs(r, t = 1, u = 1), c) | c ← C] | r ← rows])',
        en: '# The matrix M of C·(tx + uy) = M·C, here with t = u = 1 (the entries of a\n# matrix must be numbers)\nM1 = matrix([[coeff(subs(r, t = 1, u = 1), c) | c ← C] | r ← rows])',
      },
      {
        pt: '# 𝓕(z, t, u) = det(zI − M) = ∏(z − tα − uβ), com α e β percorrendo as raízes\n# de f e de g. É uma resultante dupla, sem montar a matriz mn × mn.\nchar(f, g) = resultant(f, resultant(g, z - t*x - u*y, y), x)\nF = char(f, g)',
        en: '# 𝓕(z, t, u) = det(zI − M) = ∏(z − tα − uβ), with α and β running over the\n# roots of f and of g. It is a double resultant, without building the\n# mn × mn matrix.\nchar(f, g) = resultant(f, resultant(g, z - t*x - u*y, y), x)\nF = char(f, g)',
      },
      'charpoly(M1)(z) == subs(F, t = 1, u = 1)',
      {
        pt: '# O algoritmo: fatorar 𝓕 em ℤ[z, t, u]. Cada fator 𝓕ᵢ, mônico em z, tem grau\n# μᵢ·n, e o coeficiente ψᵢ de u^(μᵢ(n − 1)) em 𝓕ᵢ(x + uy, 1, u) dá o fator\n# φᵢ = ψᵢ/g′(y)^μᵢ mod g(y) de f. O inverso de g′^μᵢ mod g vem do xgcd em ℚ[w].\n# A função devolve os pares (𝓕ᵢ, φᵢ).\nkfactor(f, g) = let\n  n = deg(g, y),\n  gw = subs(g, y = w),\n  gp = subs(diff(g, y), y = w),\n  inv(k) = xgcd(gw, gp^k)[3](y),\n  monic(F) = F * coeff(F, z, deg(F, z)),\n  phi(F) = let\n    mu = quo(deg(F, z), n),\n    psi = coeff(subs(F, z = x + u*y, t = 1), u, mu*(n - 1))\n    in (F, rem(psi * inv(mu), g))\n  in [phi(monic(F)) | (F, e) ← factor(char(f, g)), deg(F, z) > 0]',
        en: '# The algorithm: factor 𝓕 in ℤ[z, t, u]. Each factor 𝓕ᵢ, monic in z, has\n# degree μᵢ·n, and the coefficient ψᵢ of u^(μᵢ(n − 1)) in 𝓕ᵢ(x + uy, 1, u)\n# gives the factor φᵢ = ψᵢ/g′(y)^μᵢ mod g(y) of f. The inverse of g′^μᵢ mod g\n# comes from xgcd in ℚ[w]. The function returns the pairs (𝓕ᵢ, φᵢ).\nkfactor(f, g) = let\n  n = deg(g, y),\n  gw = subs(g, y = w),\n  gp = subs(diff(g, y), y = w),\n  inv(k) = xgcd(gw, gp^k)[3](y),\n  monic(F) = F * coeff(F, z, deg(F, z)),\n  phi(F) = let\n    mu = quo(deg(F, z), n),\n    psi = coeff(subs(F, z = x + u*y, t = 1), u, mu*(n - 1))\n    in (F, rem(psi * inv(mu), g))\n  in [phi(monic(F)) | (F, e) ← factor(char(f, g)), deg(F, z) > 0]',
      },
      {
        pt: '# Exemplo 1: um único fator, então x² − 2 continua irredutível sobre ℚ(√3)\nkfactor(f, g)',
        en: '# Example 1: a single factor, so x² − 2 stays irreducible over ℚ(√3)\nkfactor(f, g)',
      },
      {
        pt: '# Exemplo 2: sobre ℚ(√18), x² − 2 = (x − y/3)(x + y/3)\nkfactor(x^2 - 2, y^2 - 18)',
        en: '# Example 2: over ℚ(√18), x² − 2 = (x − y/3)(x + y/3)\nkfactor(x^2 - 2, y^2 - 18)',
      },
      {
        pt: '# Exemplo 4: x³ − 2 = (x − y)(x² + xy + y²) mod y³ − 2\nks = kfactor(x^3 - 2, y^3 - 2)',
        en: '# Example 4: x³ − 2 = (x − y)(x² + xy + y²) mod y³ − 2\nks = kfactor(x^3 - 2, y^3 - 2)',
      },
      {
        pt: '# Essay 1.8. Para f mônico qualquer, aplica-se o algoritmo a cada fator\n# irredutível de f sobre ℚ\nfactormod(f, g) = [k | (q, e) ← factor(f), deg(q, x) > 0, k ← kfactor(q, g)]',
        en: '# Essay 1.8. For any monic f, the algorithm is applied to each irreducible\n# factor of f over ℚ\nfactormod(f, g) = [k | (q, e) ← factor(f), deg(q, x) > 0, k ← kfactor(q, g)]',
      },
      {
        pt: '# Lema: se φᵢ tem grau > 1, hₐ(z) = 𝓕ᵢ(z, 1, a) é irredutível para algum\n# inteiro 0 < a < (deg 𝓕ᵢ)². Então z = x + ay gera o corpo obtido adjuntando\n# a ℚ(y) uma raiz x de φᵢ. No Exemplo 4, a = 1 não serve e a = 2 serve:\nF2 = ks[2][1]\n[(a, isirreducible(subs(F2, z = y, t = 1, u = a))) | a ← 1..3]',
        en: '# Lemma: if φᵢ has degree > 1, hₐ(z) = 𝓕ᵢ(z, 1, a) is irreducible for some\n# integer 0 < a < (deg 𝓕ᵢ)². Then z = x + ay generates the field obtained by\n# adjoining to ℚ(y) a root x of φᵢ. In Example 4, a = 1 fails and a = 2 works:\nF2 = ks[2][1]\n[(a, isirreducible(subs(F2, z = y, t = 1, u = a))) | a ← 1..3]',
      },
      {
        pt: '# Teorema de iteração: o corpo de raízes de h contém o de g e mais uma raiz de\n# f, x + ay. Tomamos o primeiro fator φᵢ de grau > 1 e o primeiro a que serve.\nstep(f, g) = let\n  (F, phi) = find(factormod(f, g), k → deg(k[2], x) > 1),\n  h(a) = subs(F, z = y, t = 1, u = a),\n  a = find(1..deg(F)^2, a → isirreducible(h(a)))\n  in h(a)',
        en: '# Iteration theorem: the root field of h contains that of g and one more root\n# of f, x + ay. We take the first factor φᵢ of degree > 1 and the first a that\n# works.\nstep(f, g) = let\n  (F, phi) = find(factormod(f, g), k → deg(k[2], x) > 1),\n  h(a) = subs(F, z = y, t = 1, u = a),\n  a = find(1..deg(F)^2, a → isirreducible(h(a)))\n  in h(a)',
      },
      {
        pt: '# Teorema fundamental: começando com g(y) = y (o próprio ℚ), repete-se a\n# iteração até f se decompor em fatores lineares; são no máximo deg f passos.\n# Devolve g e os fatores x − pᵢ(y).\nsplitfield(f) = let\n  go(g) = let phis = [phi | (F, phi) ← factormod(f, g)]\n    in if all(phis, phi → deg(phi, x) == 1) then (g, phis) else go(step(f, g))\n  in go(y)',
        en: '# Fundamental theorem: starting with g(y) = y (ℚ itself), the iteration is\n# repeated until f splits into linear factors; at most deg f steps.\n# Returns g and the factors x − pᵢ(y).\nsplitfield(f) = let\n  go(g) = let phis = [phi | (F, phi) ← factormod(f, g)]\n    in if all(phis, phi → deg(phi, x) == 1) then (g, phis) else go(step(f, g))\n  in go(y)',
      },
      {
        pt: '# Experimente outros mônicos: x^4 - 2, x^3 - 3x - 1, x^5 - 2, x^4 + x + 1.\n# O grau de g pode chegar a (deg f)!: 24 na última, que leva alguns segundos.\np = x^3 - 2',
        en: '# Try other monic polynomials: x^4 - 2, x^3 - 3x - 1, x^5 - 2, x^4 + x + 1.\n# The degree of g can reach (deg f)!: 24 for the last one, which takes a few seconds.\np = x^3 - 2',
      },
      '(h, ls) = splitfield(p)',
      {
        pt: '# p ≡ ∏(x − pᵢ(y)) mod h(y)\nrem(prod(ls) - p, h) == 0',
        en: '# p ≡ ∏(x − pᵢ(y)) mod h(y)\nrem(prod(ls) - p, h) == 0',
      },
      {
        pt: '# Numericamente: para uma raiz y₀ de h, os pᵢ(y₀) são as raízes de p\ny0 = roots(subs(h, y = w))[1]\n[subs(x - l, y = w)(y0) | l ← ls]',
        en: '# Numerically: for a root y₀ of h, the pᵢ(y₀) are the roots of p\ny0 = roots(subs(h, y = w))[1]\n[subs(x - l, y = w)(y0) | l ← ls]',
      },
      'roots(subs(p, x = w))',
      {
        pt: '# Essay 1.9: o polinômio que o algoritmo constrói é um polinômio de decomposição\n# mínimo, ou seja, decompõe f e é decomposto por qualquer polinômio que decomponha f.\n# splits(f, g) testa se f se decompõe em fatores lineares mod g(y).\nsplits(f, g) = all(factormod(f, g), k → deg(k[2], x) == 1)',
        en: '# Essay 1.9: the polynomial the algorithm builds is a minimal splitting\n# polynomial, i.e. it splits f and is split by every polynomial that splits f.\n# splits(f, g) tests whether f splits into linear factors mod g(y).\nsplits(f, g) = all(factormod(f, g), k → deg(k[2], x) == 1)',
      },
      {
        pt: '# Em particular g decompõe a si mesmo: é um polinômio de Galois\n(g3, l3) = splitfield(x^3 - 2)\nsplits(subs(g3, y = x), g3)',
        en: '# In particular g splits itself: it is a Galois polynomial\n(g3, l3) = splitfield(x^3 - 2)\nsplits(subs(g3, y = x), g3)',
      },
      {
        pt: '# Um polinômio de decomposição que não é mínimo: o de (x³ − 2)(x² + 1), de grau 12,\n# decompõe x³ − 2 e também g3, mas g3 não o decompõe\ngc = splitfield((x^3 - 2)*(x^2 + 1))[1]\n(splits(x^3 - 2, gc), splits(subs(g3, y = x), gc), splits(subs(gc, y = x), g3))',
        en: '# A splitting polynomial that is not minimal: the one for (x³ − 2)(x² + 1), of\n# degree 12, splits x³ − 2 and also g3, but g3 does not split it\ngc = splitfield((x^3 - 2)*(x^2 + 1))[1]\n(splits(x^3 - 2, gc), splits(subs(g3, y = x), gc), splits(subs(gc, y = x), g3))',
      },
      {
        pt: '# Há infinitos polinômios de decomposição mínimos, mas um só corpo: x³ − 16 tem o\n# mesmo corpo de decomposição que x³ − 2, e os dois polinômios se decompõem um ao outro\ng16 = splitfield(x^3 - 16)[1]\n(g16, splits(subs(g16, y = x), g3), splits(subs(g3, y = x), g16))',
        en: '# There are infinitely many minimal splitting polynomials but only one field: x³ − 16\n# has the same splitting field as x³ − 2, and the two polynomials split each other\ng16 = splitfield(x^3 - 16)[1]\n(g16, splits(subs(g16, y = x), g3), splits(subs(g3, y = x), g16))',
      },
      {
        pt: '# Essay 2.1: como g decompõe a si mesmo, g(x) = ∏(x − σᵢ(y)) mod g(y), e cada\n# y ↦ σᵢ(y) é um automorfismo de K[y] mod g(y). Estes são os automorfismos do\n# corpo de decomposição de x³ − 2, agora como polinômios em w:\nauts = [subs(x - phi, y = w) | (F, phi) ← factormod(subs(g3, y = x), g3)]',
        en: '# Essay 2.1: since g splits itself, g(x) = ∏(x − σᵢ(y)) mod g(y), and each\n# y ↦ σᵢ(y) is an automorphism of K[y] mod g(y). These are the automorphisms of\n# the splitting field of x³ − 2, now as polynomials in w:\nauts = [subs(x - phi, y = w) | (F, phi) ← factormod(subs(g3, y = x), g3)]',
      },
      {
        pt: '# q(s) mod g pelo método de Horner, reduzindo a cada passo para os graus\n# não crescerem\nevmod(q, s, g) = reduce(reverse(coeffs(q)), (a, b) → rem(a*s + b, g), 0*g)',
        en: '# q(s) mod g by Horner\'s method, reducing at each step so the degrees\n# do not grow\nevmod(q, s, g) = reduce(reverse(coeffs(q)), (a, b) → rem(a*s + b, g), 0*g)',
      },
      {
        pt: '# Cada automorfismo permuta as raízes pᵢ(y) de x³ − 2: o grupo de Galois de\n# um polinômio é o grupo de Galois de um polinômio de decomposição mínimo.\n# Aqui são todas as 6 permutações (S₃).\nr3 = [subs(x - l, y = w) | l ← l3]\n[[indexof(r3, evmod(r, s, subs(g3, y = w))) | r ← r3] | s ← auts]',
        en: '# Each automorphism permutes the roots pᵢ(y) of x³ − 2: the Galois group of a\n# polynomial is the Galois group of a minimal splitting polynomial. Here it is\n# all 6 permutations (S₃).\nr3 = [subs(x - l, y = w) | l ← l3]\n[[indexof(r3, evmod(r, s, subs(g3, y = w))) | r ← r3] | s ← auts]',
      },
      {
        pt: '# Fatorar g(x) mod g(y) custa caro: o 𝓕 tem grau (deg g)², 576 para uma quártica\n# genérica. Um atalho vem da construção: cada passo troca y por x + ay, com x uma\n# raiz de f, então y = Σ cₖ·rₖ é uma combinação linear das raízes. Um automorfismo\n# σ permuta as raízes, logo σ(y) = Σ cₖ·r_π(k) para alguma permutação π; basta\n# testar quais delas dão raízes de g. Os cₖ saem do núcleo de [r₁ … r_m | −y].\nperms(xs) = if len(xs) == 0 then [[]] else [[a] + q | a ← xs, q ← perms([b | b ← xs, b != a])]\ngalois(f) = let\n  (g, ls) = splitfield(f),\n  gw = subs(g, y = w),\n  rs = [subs(x - l, y = w) | l ← ls],\n  A = matrix([[coeff(r, j) | r ← rs + [-w]] | j ← 0..deg(gw) - 1]),\n  v = find(nullspace(A), v → last(v) != 0),\n  c = [v[k]/last(v) | k ← 1..len(rs)],\n  conj(q) = rem(sum([c[k]*rs[q[k]] | k ← 1..len(rs)]), gw),\n  sigmas = unique([s | s ← map(perms(1..len(rs)), conj), evmod(gw, s, gw) == 0])\n  in (gw, rs, sigmas, [[indexof(rs, evmod(r, s, gw)) | r ← rs] | s ← sigmas])',
        en: '# Factoring g(x) mod g(y) is expensive: 𝓕 has degree (deg g)², 576 for a generic\n# quartic. A shortcut comes from the construction: each step replaces y by x + ay,\n# with x a root of f, so y = Σ cₖ·rₖ is a linear combination of the roots. An\n# automorphism σ permutes the roots, so σ(y) = Σ cₖ·r_π(k) for some permutation π;\n# it is enough to test which of them give roots of g. The cₖ come from the kernel\n# of [r₁ … r_m | −y].\nperms(xs) = if len(xs) == 0 then [[]] else [[a] + q | a ← xs, q ← perms([b | b ← xs, b != a])]\ngalois(f) = let\n  (g, ls) = splitfield(f),\n  gw = subs(g, y = w),\n  rs = [subs(x - l, y = w) | l ← ls],\n  A = matrix([[coeff(r, j) | r ← rs + [-w]] | j ← 0..deg(gw) - 1]),\n  v = find(nullspace(A), v → last(v) != 0),\n  c = [v[k]/last(v) | k ← 1..len(rs)],\n  conj(q) = rem(sum([c[k]*rs[q[k]] | k ← 1..len(rs)]), gw),\n  sigmas = unique([s | s ← map(perms(1..len(rs)), conj), evmod(gw, s, gw) == 0])\n  in (gw, rs, sigmas, [[indexof(rs, evmod(r, s, gw)) | r ← rs] | s ← sigmas])',
      },
      {
        pt: '# O grupo de Galois de p (a célula acima): x^3 - 3x - 1 dá C₃, x^4 - 2 dá D₄,\n# x^5 - 2 dá o grupo de Frobenius de ordem 20, x^4 + x + 1 dá S₄\n(gw, rs, sigmas, G) = galois(p)\nlen(G)',
        en: '# The Galois group of p (the cell above): x^3 - 3x - 1 gives C₃, x^4 - 2 gives D₄,\n# x^5 - 2 gives the Frobenius group of order 20, x^4 + x + 1 gives S₄\n(gw, rs, sigmas, G) = galois(p)\nlen(G)',
      },
      {
        pt: '# As permutações em ciclos\ncycles(q) = let\n  cyc(i, j) = if q[j] == i then [j] else [j] + cyc(i, q[j])\n  in [apply(tuple, cyc(i, i)) | i ← 1..len(q), len(cyc(i, i)) > 1, i == min(cyc(i, i))]\n[cycles(q) | q ← G]',
        en: '# The permutations as cycles\ncycles(q) = let\n  cyc(i, j) = if q[j] == i then [j] else [j] + cyc(i, q[j])\n  in [apply(tuple, cyc(i, i)) | i ← 1..len(q), len(cyc(i, i)) > 1, i == min(cyc(i, i))]\n[cycles(q) | q ← G]',
      },
      {
        pt: '# Teorema de Galois: um elemento fixado por todos os automorfismos está em K.\n# Na prova, ∏(X − e(σ(y))) sobre os conjugados distintos de e tem coeficientes\n# em K: é o polinômio mínimo de e.\nconjpoly(e) = let os = unique([evmod(e, s, gw) | s ← sigmas])\n  in reduce(os, (a, o) → rem(a*(x - o(y)), gw(y)), x^0)\n(conjpoly(rs[1]), conjpoly(rs[1] + rs[2]))',
        en: '# Galois\'s theorem: an element fixed by every automorphism lies in K. In the\n# proof, ∏(X − e(σ(y))) over the distinct conjugates of e has coefficients in\n# K: it is the minimal polynomial of e.\nconjpoly(e) = let os = unique([evmod(e, s, gw) | s ← sigmas])\n  in reduce(os, (a, o) → rem(a*(x - o(y)), gw(y)), x^0)\n(conjpoly(rs[1]), conjpoly(rs[1] + rs[2]))',
      },
      {
        pt: '# δ = ∏(rᵢ − rⱼ) só é fixado pelas permutações pares: δ está em K exatamente\n# quando G ⊂ Aₙ, e o polinômio de δ é x² − disc(p) ou x − δ\ndelta = rem(prod([rs[i] - rs[j] | i ← 1..len(rs), j ← i+1..len(rs)]), gw)\n(conjpoly(delta), disc(p, x))',
        en: '# δ = ∏(rᵢ − rⱼ) is fixed only by even permutations: δ lies in K exactly when\n# G ⊂ Aₙ, and the polynomial of δ is x² − disc(p) or x − δ\ndelta = rem(prod([rs[i] - rs[j] | i ← 1..len(rs), j ← i+1..len(rs)]), gw)\n(conjpoly(delta), disc(p, x))',
      },
      {
        pt: '# O Cauchy traz essas construções embutidas: splitfield (Essays 1.8–1.9), que\n# aqui fica escondido pela definição deste caderno, e galoisgroup (Essay 2.1),\n# com o corpo K = QQ[y] / (g); com perms = true, as permutações das raízes\ngaloisgroup(p, perms = true)',
        en: '# Cauchy has these constructions built in: splitfield (Essays 1.8–1.9), hidden\n# here by this notebook\'s own definition, and galoisgroup (Essay 2.1), with the\n# field K = QQ[y] / (g); with perms = true, the permutations of the roots\ngaloisgroup(p, perms = true)',
      },
    ],
  },
  {
    title: { pt: 'FLINT direto', en: 'Raw FLINT' },
    cells: [
      { pt: '# Qualquer função da aba FLINT da referência pode ser chamada\n# diretamente; prec e contexto são preenchidos automaticamente.\nflint("arb_gamma", 1/3)', en: '# Any function from the FLINT tab of the reference can be called\n# directly; prec and context are filled in automatically.\nflint("arb_gamma", 1/3)' },
      'flint("fmpz_bin_uiui", 100, 50)',
      'x = gen(ZZ[x])',
      'flint("fmpz_poly_swinnerton_dyer", 3)',
      'flint("fmpz_poly_discriminant", x^5 - x - 1)',
      'F = GF(3^4)',
      'flint("fq_frobenius", gen(F)^5, 2)',
      'with digits = 40: flint("acb_modular_j", (1 + sqrt(-163))/2)',
    ],
  },
  {
    title: { pt: 'Matrizes', en: 'Matrices' },
    cells: [
      'A = [2, 1, 0; 1, 3, 1; 0, 1, 4]',
      'det(A), rank(A), trace(A)',
      'inverse(A)',
      'charpoly(A)',
      'eigenvalues(A)',
      'H = matrix(6, 6, (i, j) -> 1/(i + j - 1))',
      'det(H)',
      'solve(A, [1, 2, 3])',
      'lll([1, 0, 0, 31416; 0, 1, 0, 27183; 0, 0, 1, 14142])',
    ],
  },
  {
    title: { pt: 'Corpos finitos', en: 'Finite fields' },
    cells: [
      'F = GF(2^8)',
      'a = gen(F)',
      'modulus(F)',
      'order(a), isgenerator(a)',
      'a^200 + a^3',
      'y = gen(F[y])',
      'factor(y^5 + y + 1)',
      'p = 101',
      'R = Zmod(p)',
      '[r | r <- elements(R), r^2 == R(-1)]',
    ],
  },
];
