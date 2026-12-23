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
          "# Uma sessão de exemplo\nx = gen(QQ[x])",
          "(K, rs) = splitfield(x^3 - 2)",
          "G = galoisgroup(x^3 - 2)",
          "galoisgroup(x^3 - 2, perms = true)"
        ]
      }
    ]
  }
];
