// Grupo de Galois numérico-simbólico (Lagrange e Galois). Com as raízes
// complexas r₁, …, rₙ de f ∈ ℤ[x] mônico e livre de quadrados (agrupadas
// pelos fatores irredutíveis de f, na ordem de fmpz_poly_factor), formamos
// V_σ = Σ cₖ·r_σ(k) para as permutações σ dadas e:
//   - a resolvente R(z) = ∏ (z − V_σ), arredondada para ℤ[z];
//   - os σ com g(V_σ) = 0, para um fator g de R;
//   - Hⱼ(z) = Σ_σ r_σ(j)·g(z)/(z − V_σ) ∈ ℤ[z], que satisfaz Hⱼ(y) = g′(y)·rⱼ.
// Cada função recebe as permutações como vetor plano de int (base 0, m·n
// entradas) e os cₖ como vetor de slong, e devolve 0 se a precisão não bastou
// para arredondar (o chamador dobra prec e tenta de novo). O resultado exato
// é certificado depois, em JS, por álgebra em K = QQ[t] / (g).

#include "bridge.h"

/* Raízes de f agrupadas pelos fatores irredutíveis. As funções abaixo são
   chamadas várias vezes com o mesmo f e a mesma precisão (resolvente, escolha
   de g entre os fatores de R, interpolação): guardamos a última lista. */
static fmpz_poly_t cache_f;
static slong cache_prec = -1, cache_n = 0;
static acb_ptr cache_r = NULL;

static acb_ptr gal_roots(slong *n, const fmpz_poly_t f, slong prec)
{
    *n = fmpz_poly_degree(f);
    if (cache_prec == prec && fmpz_poly_equal(cache_f, f))
        return cache_r;
    if (cache_prec < 0)
        fmpz_poly_init(cache_f);
    else
        _acb_vec_clear(cache_r, cache_n);
    fmpz_poly_factor_t fac;
    fmpz_poly_factor_init(fac);
    fmpz_poly_factor(fac, f);
    acb_ptr r = _acb_vec_init(*n);
    slong k = 0;
    for (slong i = 0; i < fac->num; i++)
    {
        slong d = fmpz_poly_degree(fac->p + i);
        arb_fmpz_poly_complex_roots(r + k, fac->p + i, 0, prec);
        k += d;
    }
    fmpz_poly_factor_clear(fac);
    fmpz_poly_set(cache_f, f);
    cache_prec = prec;
    cache_n = *n;
    cache_r = r;
    return r;
}

/* Graus dos fatores irredutíveis de f, na ordem usada por gal_roots. */
EMSCRIPTEN_KEEPALIVE intptr_t *cy_gal_blocks(const fmpz_poly_t f)
{
    fmpz_poly_factor_t fac;
    fmpz_poly_factor_init(fac);
    fmpz_poly_factor(fac, f);
    intptr_t *v = cy_vec_new(fac->num);
    for (slong i = 0; i < fac->num; i++)
        v[1 + i] = fmpz_poly_degree(fac->p + i);
    fmpz_poly_factor_clear(fac);
    return v;
}

static acb_ptr gal_values(const acb_struct *r, slong n, const int *perms, slong m,
                          const slong *c, slong prec)
{
    acb_ptr V = _acb_vec_init(m);
    acb_t t;
    acb_init(t);
    for (slong i = 0; i < m; i++)
        for (slong k = 0; k < n; k++)
        {
            acb_mul_si(t, r + perms[i * n + k], c[k], prec);
            acb_add(V + i, V + i, t, prec);
        }
    acb_clear(t);
    return V;
}

/* Arredonda um polinômio complexo para ℤ[z]; 0 se algum coeficiente não
   determina um inteiro único (ou não é real). */
static int gal_round(fmpz_poly_t out, const acb_poly_t p)
{
    slong len = acb_poly_length(p);
    fmpz_t z;
    fmpz_init(z);
    fmpz_poly_zero(out);
    int ok = 1;
    for (slong i = 0; i < len && ok; i++)
    {
        const acb_struct *a = p->coeffs + i;
        if (!arb_contains_zero(acb_imagref(a)) || !arb_get_unique_fmpz(z, acb_realref(a)))
            ok = 0;
        else
            fmpz_poly_set_coeff_fmpz(out, i, z);
    }
    fmpz_clear(z);
    return ok;
}

/* R(z) = ∏ (z − V_σ) ∈ ℤ[z], ou 0. */
EMSCRIPTEN_KEEPALIVE void *cy_gal_resolvent(const fmpz_poly_t f, const int *perms, slong m,
                                            const slong *c, slong prec)
{
    slong n;
    acb_ptr r = gal_roots(&n, f, prec);
    acb_ptr V = gal_values(r, n, perms, m, c, prec);
    acb_poly_t P;
    acb_poly_init(P);
    acb_poly_product_roots(P, V, m, prec);
    fmpz_poly_struct *R = cy_new_fmpz_poly(NULL);
    int ok = gal_round(R, P);
    acb_poly_clear(P);
    _acb_vec_clear(V, m);
    if (!ok)
    {
        fmpz_poly_clear(R);
        flint_free(R);
        return NULL;
    }
    return R;
}

/* Bits de ∏ (1 + |V_σ|), cota para os coeficientes de R (e, somados log m e
   a cota das raízes, dos Hⱼ), calculada com 128 bits; −1 se dois V_σ não se
   separam (R provavelmente tem raiz repetida: troque c). */
EMSCRIPTEN_KEEPALIVE slong cy_gal_bound(const fmpz_poly_t f, const int *perms, slong m, const slong *c)
{
    slong n, prec = 128;
    acb_ptr r = gal_roots(&n, f, prec);
    acb_ptr V = gal_values(r, n, perms, m, c, prec);
    slong res = 0;
    for (slong i = 0; i < m && res >= 0; i++)
        for (slong j = 0; j < i; j++)
            if (acb_overlaps(V + i, V + j)) { res = -1; break; }
    if (res == 0)
    {
        arb_t a, s;
        arb_init(a);
        arb_init(s);
        for (slong i = 0; i < m; i++)
        {
            acb_abs(a, V + i, prec);
            arb_add_ui(a, a, 1, prec);
            arb_log_base_ui(a, a, 2, prec);
            arb_add(s, s, a, prec);
        }
        double b = arf_get_d(arb_midref(s), ARF_RND_UP) + mag_get_d(arb_radref(s));
        res = (slong) b + 1;
        arb_clear(a);
        arb_clear(s);
    }
    _acb_vec_clear(V, m);
    return res;
}

/* 1 se 0 ∈ g(V) para a permutação dada (a identidade, na escolha de g). */
EMSCRIPTEN_KEEPALIVE int cy_gal_vanishes(const fmpz_poly_t f, const int *perm, const slong *c,
                                         const fmpz_poly_t g, slong prec)
{
    slong n;
    acb_ptr r = gal_roots(&n, f, prec);
    acb_ptr V = gal_values(r, n, perm, 1, c, prec);
    acb_poly_t G;
    acb_t y;
    acb_poly_init(G);
    acb_init(y);
    acb_poly_set_fmpz_poly(G, g, prec);
    acb_poly_evaluate(y, G, V, prec);
    int z = acb_contains_zero(y);
    acb_clear(y);
    acb_poly_clear(G);
    _acb_vec_clear(V, 1);
    return z;
}

/* Índices i com 0 ∈ g(V_i); o vetor é vazio se a contagem não é deg g (a
   precisão não separou as raízes de g das demais). */
EMSCRIPTEN_KEEPALIVE intptr_t *cy_gal_select(const fmpz_poly_t f, const int *perms, slong m,
                                             const slong *c, const fmpz_poly_t g, slong prec)
{
    slong n;
    acb_ptr r = gal_roots(&n, f, prec);
    acb_ptr V = gal_values(r, n, perms, m, c, prec);
    acb_poly_t G;
    acb_t y;
    acb_poly_init(G);
    acb_init(y);
    acb_poly_set_fmpz_poly(G, g, prec);
    slong *idx = flint_malloc(sizeof(slong) * m);
    slong cnt = 0;
    for (slong i = 0; i < m; i++)
    {
        acb_poly_evaluate(y, G, V + i, prec);
        if (acb_contains_zero(y))
            idx[cnt++] = i;
    }
    slong d = fmpz_poly_degree(g);
    intptr_t *v = cy_vec_new(cnt == d ? cnt : 0);
    if (cnt == d)
        for (slong i = 0; i < cnt; i++)
            v[1 + i] = idx[i];
    flint_free(idx);
    acb_clear(y);
    acb_poly_clear(G);
    _acb_vec_clear(V, m);
    return v;
}

/* H₁, …, Hₙ ∈ ℤ[z] com Hⱼ(z) = Σ_σ r_σ(j)·g(z)/(z − V_σ), σ percorrendo as m
   permutações dadas (as de G, com m = deg g); vetor vazio se não arredondou. */
EMSCRIPTEN_KEEPALIVE intptr_t *cy_gal_interp(const fmpz_poly_t f, const int *perms, slong m,
                                             const slong *c, const fmpz_poly_t g, slong prec)
{
    slong n;
    acb_ptr r = gal_roots(&n, f, prec);
    acb_ptr V = gal_values(r, n, perms, m, c, prec);
    acb_poly_t G, Q, lin, rem;
    acb_poly_struct *H = flint_malloc(sizeof(acb_poly_struct) * n);
    acb_poly_init(G);
    acb_poly_init(Q);
    acb_poly_init(lin);
    acb_poly_init(rem);
    for (slong j = 0; j < n; j++)
        acb_poly_init(H + j);
    acb_poly_set_fmpz_poly(G, g, prec);
    acb_t t;
    acb_init(t);
    for (slong i = 0; i < m; i++)
    {
        /* Q = g(z)/(z − V_i): divisão sintética, descartando o resto g(V_i) ≈ 0. */
        slong d = acb_poly_degree(G);
        acb_poly_fit_length(Q, d);
        _acb_poly_set_length(Q, d);
        acb_set(Q->coeffs + d - 1, G->coeffs + d);
        for (slong k = d - 1; k >= 1; k--)
        {
            acb_mul(t, Q->coeffs + k, V + i, prec);
            acb_add(Q->coeffs + k - 1, G->coeffs + k, t, prec);
        }
        for (slong j = 0; j < n; j++)
        {
            acb_poly_scalar_mul(lin, Q, r + perms[i * n + j], prec);
            acb_poly_add(H + j, H + j, lin, prec);
        }
    }
    intptr_t *v = cy_vec_new(n);
    int ok = 1;
    for (slong j = 0; j < n; j++)
    {
        fmpz_poly_struct *Hz = cy_new_fmpz_poly(NULL);
        v[1 + j] = (intptr_t) Hz;
        if (ok && !gal_round(Hz, H + j))
            ok = 0;
    }
    if (!ok)
    {
        for (slong j = 0; j < n; j++)
        {
            fmpz_poly_clear((fmpz_poly_struct *) v[1 + j]);
            flint_free((void *) v[1 + j]);
        }
        cy_vec_free(v);
        v = cy_vec_new(0);
    }
    acb_clear(t);
    for (slong j = 0; j < n; j++)
        acb_poly_clear(H + j);
    flint_free(H);
    acb_poly_clear(rem);
    acb_poly_clear(lin);
    acb_poly_clear(Q);
    acb_poly_clear(G);
    _acb_vec_clear(V, m);
    return v;
}
