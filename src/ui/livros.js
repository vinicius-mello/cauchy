// Gerado por scripts/conferir.mjs do Pequeno Livro de Teoria de Galois
// (~/code/Whitney/galois); não edite. Cada caderno traz as sessões de um
// capítulo, na ordem do texto.
export const LIVROS = [
  {
    "title": {
      "pt": "Pequeno Livro de Teoria de Galois",
      "en": "Little Book of Galois Theory (in Portuguese)"
    },
    "notebooks": [
      {
        "title": "5. O grupo de Galois",
        "cells": [
          "# Pequeno Livro de Teoria de Galois, capítulo 5: O grupo de Galois\n# As sessões do capítulo, na ordem do texto (gerado de cap05-grupo.tex).",
          "# Polinômios de Galois\nx = gen(QQ[x])",
          "Y = gen(QQ[y])",
          "L2 = QQ[y] / (Y^2 - 2)",
          "factor(x^2 - 2, L2)",
          "L = QQ[y] / (Y^3 - 3*Y - 1)",
          "factor(x^3 - 3*x - 1, L)",
          "L3 = QQ[y] / (Y^3 - 2)",
          "factor(x^3 - 2, L3)",
          "(d, a, b) = xgcd(x^6 + 108, diff(x^6 + 108))",
          "a*(x^6 + 108) + b*diff(x^6 + 108)",
          "(K, rs) = splitfield(x^3 - 2)",
          "g = modulus(K)",
          "roots(K[x](g(x)))",
          "# Os automorfismos y -> rho(y)\nu = gen(L2)",
          "lift(3 + 5*u)(-u)",
          "rho = galoisgroup(x^3 - 2)",
          "lift(gen(K)^2)(rho[3])",
          "coords(a) = [coeff(lift(a), k) | k ← 0..5]",
          "M = matrix([coords(rho[3]^k) | k ← 0..5])",
          "det(M)",
          "sigma(r, a) = lift(a)(r)",
          "[sigma(-gen(K), r) | r ← rs]",
          "[indexof(rs, sigma(-gen(K), r)) | r ← rs]",
          "# Grupos\nrho",
          "galoisgroup(x^2 - 2)",
          "# Composição módulo g\ns(k) = \"$\\\\sigma_{\" + str(k) + \"}$\"",
          "comp(i, j) = indexof(rho, sigma(rho[i], rho[j]))",
          "[[s(i)] + [s(comp(i, j)) | j ← 1..6] | i ← 1..6]",
          "# A ordem de um elemento\nordem(r) = let\n  passo(s, k) = if s == gen(K) then k else passo(sigma(r, s), k + 1)\n  in passo(r, 1)",
          "[ordem(r) | r ← rho]",
          "splitfield(x^3 - 3*x - 1)[1]",
          "rho3 = galoisgroup(x^3 - 3*x - 1)",
          "[sigma(rho3[2], r) | r ← rho3]",
          "# O grupo de um polinômio\nL8 = QQ[y] / (Y^2 - 8)",
          "factor(x^2 - 2, L8)",
          "exemplos = [(x^2 - 2, \"$x^2-2$\"), (x^3 - 3*x - 1, \"$x^3-3x-1$\"), (x^3 - 2, \"$x^3-2$\"), (x^4 - 2, \"$x^4-2$\"), (x^5 - 2, \"$x^5-2$\"), ((x^3 - 2)*(x^2 + 1), \"$(x^3-2)(x^2+1)$\"), (x^4 + x + 1, \"$x^4+x+1$\")]",
          "[[s, deg(p), len(galoisgroup(p)), factorial(deg(p))] | (p, s) ← exemplos]"
        ]
      }
    ]
  }
];
