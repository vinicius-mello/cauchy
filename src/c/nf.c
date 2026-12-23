// Corpos de números K = QQ[y]/(g) (nf_elem) e polinômios K[x] (gr_poly sobre o
// contexto gr de nf). O contexto guarda o nf e o gr_ctx que o referencia; o nf
// vem primeiro, de modo que o ponteiro do contexto serve como nf_t.
// Fatoração em K[x]: algoritmo de Kronecker–Trager (norma de f(x − s·y)).

#include "bridge.h"

#define NFK(ctx) (((cy_nfctx_struct *) (ctx))->K)
#define NFNF(ctx) (((cy_nfctx_struct *) (ctx))->nf)

static void cy_gr_check(int status)
{
    if (status != GR_SUCCESS)
        cy_error("operação não suportada em K[x]");
}

/* mdc mônico em K[x]. O Euclides genérico sobre nf_elem explode os
   coeficientes racionais (13 s num grau 12 com corpo de grau 12); a sequência
   de subresultantes faz o mesmo em ~0,1 s. */
static void nf_gcd(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, gr_ctx_t K)
{
    if (a->length == 0 || b->length == 0)
        cy_gr_check(gr_poly_set(r, a->length ? a : b, K));
    else
        cy_gr_check(gr_poly_gcd_subresultant(r, a, b, K));
    if (r->length)
        cy_gr_check(gr_poly_make_monic(r, r, K));
}

/* ------------------------------------------------------------- contexto */

EMSCRIPTEN_KEEPALIVE void *cy_nfctx_new(const fmpq_poly_t g)
{
    if (fmpq_poly_degree(g) < 1)
        cy_error("o polinômio de definição deve ter grau ≥ 1");
    cy_nfctx_struct *ctx = flint_malloc(sizeof(cy_nfctx_struct));
    nf_init(ctx->nf, g);
    _gr_ctx_init_nf_from_ref(ctx->K, ctx->nf);
    return ctx;
}

EMSCRIPTEN_KEEPALIVE void *cy_nfctx_modulus(const void *ctx)
{
    fmpq_poly_struct *p = cy_new_fmpq_poly(NULL);
    fmpq_poly_set(p, NFNF(ctx)->pol);
    return p;
}

EMSCRIPTEN_KEEPALIVE slong cy_nfctx_degree(const void *ctx)
{
    return fmpq_poly_degree(NFNF(ctx)->pol);
}

/* ------------------------------------------------------------- alocação */

EMSCRIPTEN_KEEPALIVE void *cy_new_nf(const void *ctx)
{
    nf_elem_struct *p = flint_malloc(sizeof(nf_elem_struct));
    nf_elem_init(p, NFNF(ctx));
    return p;
}

EMSCRIPTEN_KEEPALIVE void cy_free_nf(void *p, const void *ctx)
{
    nf_elem_clear(p, NFNF(ctx));
    flint_free(p);
}

EMSCRIPTEN_KEEPALIVE void *cy_new_nf_poly(const void *ctx)
{
    gr_poly_struct *p = flint_malloc(sizeof(gr_poly_struct));
    gr_poly_init(p, NFK(ctx));
    return p;
}

EMSCRIPTEN_KEEPALIVE void cy_free_nf_poly(void *p, const void *ctx)
{
    gr_poly_clear(p, NFK(ctx));
    flint_free(p);
}

/* ------------------------------------------------------ elementos de K */

void h_nf_from_poly(nf_elem_t r, const fmpq_poly_t p, const void *ctx)
{
    fmpq_poly_t t;
    fmpq_poly_init(t);
    fmpq_poly_rem(t, p, NFNF(ctx)->pol);
    nf_elem_set_fmpq_poly(r, t, NFNF(ctx));
    fmpq_poly_clear(t);
}

void h_nf_to_poly(fmpq_poly_t r, const nf_elem_t a, const void *ctx)
{
    nf_elem_get_fmpq_poly(r, a, NFNF(ctx));
}

int h_nf_div(nf_elem_t r, const nf_elem_t a, const nf_elem_t b, const void *ctx)
{
    if (nf_elem_is_zero(b, NFNF(ctx)))
        return 0;
    nf_elem_div(r, a, b, NFNF(ctx));
    return 1;
}

void h_nf_gen(nf_elem_t r, const void *ctx)
{
    nf_elem_gen(r, NFNF(ctx));
}

/* Matriz da multiplicação por a na base 1, y, ..., y^(n−1) (coluna j = a·y^j). */
EMSCRIPTEN_KEEPALIVE void *cy_nf_repmat(const nf_elem_t a, const void *ctx)
{
    slong n = fmpq_poly_degree(NFNF(ctx)->pol);
    fmpq_mat_struct *m = cy_new_fmpq_mat(n, n, NULL);
    nf_elem_t b;
    fmpq_poly_t p;
    fmpq_t c;
    nf_elem_init(b, NFNF(ctx));
    fmpq_poly_init(p);
    fmpq_init(c);
    nf_elem_set(b, a, NFNF(ctx));
    for (slong j = 0; j < n; j++)
    {
        nf_elem_get_fmpq_poly(p, b, NFNF(ctx));
        for (slong i = 0; i < n; i++)
        {
            fmpq_poly_get_coeff_fmpq(c, p, i);
            fmpq_set(fmpq_mat_entry(m, i, j), c);
        }
        nf_elem_mul_gen(b, b, NFNF(ctx));
    }
    nf_elem_clear(b, NFNF(ctx));
    fmpq_poly_clear(p);
    fmpq_clear(c);
    return m;
}

/* ------------------------------------------------------------- K[x] */

EMSCRIPTEN_KEEPALIVE slong cy_len_nf_poly(const gr_poly_struct *p, const void *ctx)
{
    (void) ctx;
    return p->length;
}

EMSCRIPTEN_KEEPALIVE void *cy_coeff_nf_poly(const gr_poly_struct *p, slong i, const void *ctx)
{
    void *c = cy_new_nf(ctx);
    cy_gr_check(gr_poly_get_coeff_scalar(c, p, i, NFK(ctx)));
    return c;
}

EMSCRIPTEN_KEEPALIVE void cy_setcoeff_nf_poly(gr_poly_struct *p, slong i, const void *c, const void *ctx)
{
    cy_gr_check(gr_poly_set_coeff_scalar(p, i, c, NFK(ctx)));
}

#define NFPOLY_OP2(name, call)                                                 \
    void h_nf_poly_##name(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx) \
    {                                                                          \
        cy_gr_check(call(r, a, b, NFK(ctx)));                                  \
    }
#define NFPOLY_OP1(name, call)                                                 \
    void h_nf_poly_##name(gr_poly_t r, const gr_poly_t a, const void *ctx)    \
    {                                                                          \
        cy_gr_check(call(r, a, NFK(ctx)));                                     \
    }

NFPOLY_OP2(add, gr_poly_add)
NFPOLY_OP2(sub, gr_poly_sub)
NFPOLY_OP2(mul, gr_poly_mul)
NFPOLY_OP2(compose, gr_poly_compose)
NFPOLY_OP1(neg, gr_poly_neg)
NFPOLY_OP1(set, gr_poly_set)
NFPOLY_OP1(derivative, gr_poly_derivative)

void h_nf_poly_gcd(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx)
{
    nf_gcd(r, a, b, NFK(ctx));
}

void h_nf_poly_make_monic(gr_poly_t r, const gr_poly_t a, const void *ctx)
{
    if (a->length == 0)
        cy_error("o polinômio zero não tem coeficiente líder");
    cy_gr_check(gr_poly_make_monic(r, a, NFK(ctx)));
}

void h_nf_poly_pow(gr_poly_t r, const gr_poly_t a, ulong e, const void *ctx)
{
    cy_gr_check(gr_poly_pow_ui(r, a, e, NFK(ctx)));
}

void h_nf_poly_scalar_mul(gr_poly_t r, const gr_poly_t a, const nf_elem_t c, const void *ctx)
{
    cy_gr_check(gr_poly_mul_scalar(r, a, c, NFK(ctx)));
}

void h_nf_poly_evaluate(nf_elem_t r, const gr_poly_t p, const nf_elem_t x, const void *ctx)
{
    cy_gr_check(gr_poly_evaluate(r, p, x, NFK(ctx)));
}

void h_nf_poly_resultant(nf_elem_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx)
{
    cy_gr_check(gr_poly_resultant(r, a, b, NFK(ctx)));
}

int h_nf_poly_equal(const gr_poly_t a, const gr_poly_t b, const void *ctx)
{
    return gr_poly_equal(a, b, NFK(ctx)) == T_TRUE;
}

slong h_nf_poly_degree(const gr_poly_t a, const void *ctx)
{
    (void) ctx;
    return a->length - 1;
}

EMSCRIPTEN_KEEPALIVE intptr_t *cy_divrem_nf_poly(const gr_poly_t a, const gr_poly_t b, const void *ctx)
{
    if (b->length == 0)
        cy_error("divisão por zero");
    gr_poly_struct *q = cy_new_nf_poly(ctx);
    gr_poly_struct *r = cy_new_nf_poly(ctx);
    cy_gr_check(gr_poly_divrem(q, r, a, b, NFK(ctx)));
    intptr_t *v = cy_vec_new(2);
    v[1] = (intptr_t) q;
    v[2] = (intptr_t) r;
    return v;
}

EMSCRIPTEN_KEEPALIVE intptr_t *cy_xgcd_nf_poly(const gr_poly_t a, const gr_poly_t b, const void *ctx)
{
    gr_poly_struct *g = cy_new_nf_poly(ctx);
    gr_poly_struct *s = cy_new_nf_poly(ctx);
    gr_poly_struct *t = cy_new_nf_poly(ctx);
    cy_gr_check(gr_poly_xgcd(g, s, t, a, b, NFK(ctx)));
    intptr_t *v = cy_vec_new(3);
    v[1] = (intptr_t) g;
    v[2] = (intptr_t) s;
    v[3] = (intptr_t) t;
    return v;
}

/* -------------------------------------------- fatoração em K[x] (Trager) */

/* N(x) = Res_y(g(y), H(x, y)), em que H tem os coeficientes de h ∈ K[x]
   levantados a QQ[y]: a norma de h, de grau deg h · deg g. */
static void nf_poly_norm(fmpq_poly_t N, const gr_poly_t h, const void *ctx)
{
    const nf_struct *nf = NFNF(ctx);
    fmpq_mpoly_ctx_t mctx;
    fmpq_mpoly_t G, H, R;
    fmpq_poly_t c;
    fmpq_t q;
    ulong exp[2];
    fmpq_mpoly_ctx_init(mctx, 2, ORD_LEX);
    fmpq_mpoly_init(G, mctx);
    fmpq_mpoly_init(H, mctx);
    fmpq_mpoly_init(R, mctx);
    fmpq_poly_init(c);
    fmpq_init(q);

    fmpq_mpoly_set_fmpq_poly(G, nf->pol, 1, mctx);
    for (slong i = 0; i < h->length; i++)
    {
        nf_elem_get_fmpq_poly(c, (const nf_elem_struct *) h->coeffs + i, nf);
        for (slong j = 0; j <= fmpq_poly_degree(c); j++)
        {
            fmpq_poly_get_coeff_fmpq(q, c, j);
            if (fmpq_is_zero(q))
                continue;
            exp[0] = i;
            exp[1] = j;
            fmpq_mpoly_set_coeff_fmpq_ui(H, q, exp, mctx);
        }
    }
    if (!fmpq_mpoly_resultant(R, G, H, 1, mctx) || !fmpq_mpoly_get_fmpq_poly(N, R, 0, mctx))
        cy_error("falha no cálculo da norma");

    fmpq_clear(q);
    fmpq_poly_clear(c);
    fmpq_mpoly_clear(R, mctx);
    fmpq_mpoly_clear(H, mctx);
    fmpq_mpoly_clear(G, mctx);
    fmpq_mpoly_ctx_clear(mctx);
}

/* p(x) ∈ QQ[x] como elemento de K[x]. */
static void nf_poly_from_fmpq_poly(gr_poly_t r, const fmpq_poly_t p, const void *ctx)
{
    nf_elem_t c;
    fmpq_t q;
    nf_elem_init(c, NFNF(ctx));
    fmpq_init(q);
    cy_gr_check(gr_poly_zero(r, NFK(ctx)));
    for (slong i = 0; i < p->length; i++)
    {
        fmpq_poly_get_coeff_fmpq(q, p, i);
        nf_elem_set_fmpq(c, q, NFNF(ctx));
        cy_gr_check(gr_poly_set_coeff_scalar(r, i, c, NFK(ctx)));
    }
    fmpq_clear(q);
    nf_elem_clear(c, NFNF(ctx));
}

/* Fatores irredutíveis mônicos de h mônico e livre de quadrados, acrescentados
   a out (vetor de gr_poly alocados com cy_new_nf_poly); devolve quantos. */
static slong nf_poly_factor_squarefree(gr_poly_struct **out, const gr_poly_t h, const void *ctx)
{
    gr_ctx_struct *K = NFK(ctx);
    const nf_struct *nf = NFNF(ctx);
    slong d = h->length - 1;
    if (d <= 1)
    {
        out[0] = cy_new_nf_poly(ctx);
        cy_gr_check(gr_poly_set(out[0], h, K));
        return 1;
    }
    gr_poly_t sh, lin, back, phi, Nk;
    fmpq_poly_t N;
    fmpz_poly_t Nz;
    fmpz_poly_factor_t fac;
    nf_elem_t a;
    gr_poly_init(sh, K);
    gr_poly_init(lin, K);
    gr_poly_init(back, K);
    gr_poly_init(phi, K);
    gr_poly_init(Nk, K);
    fmpq_poly_init(N);
    nf_elem_init(a, nf);

    /* s = 0, 1, −1, 2, −2, ...: h(x − s·y) com norma livre de quadrados. Com
       coeficientes racionais, s = 0 dá N = hⁿ, que nunca serve. */
    int rational = 1;
    for (slong i = 0; i < h->length && rational; i++)
        rational = nf_elem_is_rational((const nf_elem_struct *) h->coeffs + i, nf);
    slong s = 0;
    for (slong k = rational ? 1 : 0;; k++)
    {
        s = (k + 1) / 2 * (k % 2 ? 1 : -1);
        nf_elem_gen(a, nf);
        nf_elem_scalar_mul_si(a, a, -s, nf);
        cy_gr_check(gr_poly_set_scalar(lin, a, K));
        nf_elem_one(a, nf);
        cy_gr_check(gr_poly_set_coeff_scalar(lin, 1, a, K));
        cy_gr_check(gr_poly_compose(sh, h, lin, K));
        nf_poly_norm(N, sh, ctx);
        if (fmpq_poly_is_squarefree(N))
            break;
        if (k > 4 * d * fmpq_poly_degree(nf->pol) + 20)
            cy_error("fatoração em K[x]: não encontrei deslocamento com norma livre de quadrados");
    }

    /* x + s·y desfaz o deslocamento. */
    nf_elem_gen(a, nf);
    nf_elem_scalar_mul_si(a, a, s, nf);
    cy_gr_check(gr_poly_set_scalar(back, a, K));
    nf_elem_one(a, nf);
    cy_gr_check(gr_poly_set_coeff_scalar(back, 1, a, K));

    fmpz_poly_init(Nz);
    fmpz_poly_factor_init(fac);
    fmpq_poly_get_numerator(Nz, N);
    fmpz_poly_factor(fac, Nz);
    slong m = 0;
    if (fac->num == 1 && fac->exp[0] == 1)
    {
        out[m] = cy_new_nf_poly(ctx);
        cy_gr_check(gr_poly_set(out[m], h, K));
        m++;
    }
    else
    {
        for (slong i = 0; i < fac->num; i++)
        {
            fmpq_poly_t Ni;
            fmpq_poly_init(Ni);
            fmpq_poly_set_fmpz_poly(Ni, fac->p + i);
            nf_poly_from_fmpq_poly(Nk, Ni, ctx);
            nf_gcd(phi, sh, Nk, K);
            out[m] = cy_new_nf_poly(ctx);
            cy_gr_check(gr_poly_compose(out[m], phi, back, K));
            m++;
            fmpq_poly_clear(Ni);
        }
    }
    fmpz_poly_factor_clear(fac);
    fmpz_poly_clear(Nz);
    nf_elem_clear(a, nf);
    fmpq_poly_clear(N);
    gr_poly_clear(Nk, K);
    gr_poly_clear(phi, K);
    gr_poly_clear(back, K);
    gr_poly_clear(lin, K);
    gr_poly_clear(sh, K);
    return m;
}

/* [lc, f1, e1, f2, e2, ...]: f = lc · ∏ fᵢ^eᵢ com fᵢ mônicos e irredutíveis em K[x]. */
EMSCRIPTEN_KEEPALIVE intptr_t *cy_factor_nf_poly(const gr_poly_t f, const void *ctx)
{
    gr_ctx_struct *K = NFK(ctx);
    if (f->length == 0)
        cy_error("não é possível fatorar o polinômio zero");
    slong d = f->length - 1;
    nf_elem_struct *lc = cy_new_nf(ctx);
    cy_gr_check(gr_poly_get_coeff_scalar(lc, f, d, K));

    gr_poly_t mf, df, g, sq, q, r;
    gr_poly_init(mf, K);
    gr_poly_init(df, K);
    gr_poly_init(g, K);
    gr_poly_init(sq, K);
    gr_poly_init(q, K);
    gr_poly_init(r, K);
    cy_gr_check(gr_poly_make_monic(mf, f, K));

    gr_poly_struct **facs = flint_malloc(sizeof(gr_poly_struct *) * (d + 1));
    slong m = 0;

    /* Coeficientes racionais: fatora sobre ℚ e cada fator irredutível sobre K
       (como Edwards: o mdc com a derivada é o mesmo sobre ℚ e sobre K, e sai
       muito mais barato). Os expoentes vêm da fatoração sobre ℚ. */
    int rational = 1;
    for (slong i = 0; i < mf->length && rational; i++)
        rational = nf_elem_is_rational((const nf_elem_struct *) mf->coeffs + i, NFNF(ctx));
    if (rational && d >= 1)
    {
        fmpq_poly_t fq;
        fmpz_poly_t fz;
        fmpz_poly_factor_t qf;
        fmpq_t qc;
        fmpq_poly_init(fq);
        fmpz_poly_init(fz);
        fmpz_poly_factor_init(qf);
        fmpq_init(qc);
        for (slong i = 0; i < mf->length; i++)
        {
            nf_elem_get_coeff_fmpq(qc, (const nf_elem_struct *) mf->coeffs + i, 0, NFNF(ctx));
            fmpq_poly_set_coeff_fmpq(fq, i, qc);
        }
        fmpq_poly_get_numerator(fz, fq);
        fmpz_poly_factor(qf, fz);
        slong *mult = flint_malloc(sizeof(slong) * (d + 1));
        for (slong i = 0; i < qf->num; i++)
        {
            fmpq_poly_set_fmpz_poly(fq, qf->p + i);
            nf_poly_from_fmpq_poly(sq, fq, ctx);
            cy_gr_check(gr_poly_make_monic(sq, sq, K));
            slong k = nf_poly_factor_squarefree(facs + m, sq, ctx);
            for (slong j = 0; j < k; j++)
                mult[m + j] = qf->exp[i];
            m += k;
        }
        intptr_t *v = cy_vec_new(1 + 2 * m);
        v[1] = (intptr_t) lc;
        for (slong i = 0; i < m; i++)
        {
            v[2 + 2 * i] = (intptr_t) facs[i];
            v[3 + 2 * i] = (intptr_t) cy_fmpz_from_si(mult[i]);
        }
        flint_free(mult);
        flint_free(facs);
        fmpq_clear(qc);
        fmpz_poly_factor_clear(qf);
        fmpz_poly_clear(fz);
        fmpq_poly_clear(fq);
        gr_poly_clear(r, K);
        gr_poly_clear(q, K);
        gr_poly_clear(sq, K);
        gr_poly_clear(g, K);
        gr_poly_clear(df, K);
        gr_poly_clear(mf, K);
        return v;
    }

    if (d >= 1)
    {
        /* Parte livre de quadrados: f / mdc(f, f'). */
        cy_gr_check(gr_poly_derivative(df, mf, K));
        nf_gcd(g, mf, df, K);
        cy_gr_check(gr_poly_divrem(sq, r, mf, g, K));
        cy_gr_check(gr_poly_make_monic(sq, sq, K));
        m = nf_poly_factor_squarefree(facs, sq, ctx);
    }

    intptr_t *v = cy_vec_new(1 + 2 * m);
    v[1] = (intptr_t) lc;
    for (slong i = 0; i < m; i++)
    {
        /* Multiplicidade: quantas vezes fᵢ divide f. */
        slong e = 0;
        cy_gr_check(gr_poly_set(g, mf, K));
        for (;;)
        {
            cy_gr_check(gr_poly_divrem(q, r, g, facs[i], K));
            if (r->length != 0)
                break;
            e++;
            gr_poly_swap(g, q, K);
        }
        v[2 + 2 * i] = (intptr_t) facs[i];
        v[3 + 2 * i] = (intptr_t) cy_fmpz_from_si(e);
    }
    flint_free(facs);
    gr_poly_clear(r, K);
    gr_poly_clear(q, K);
    gr_poly_clear(sq, K);
    gr_poly_clear(g, K);
    gr_poly_clear(df, K);
    gr_poly_clear(mf, K);
    return v;
}


/* Norma de h(x − s·y): Res_y(g(y), h(x − s·y)) ∈ QQ[x]. Para h mônico e g
   mônico é o polinômio 𝓕(z, 1, s) de Edwards (Essays 1.5 e 1.8). */
void h_nf_poly_norm(fmpq_poly_t N, const gr_poly_t h, slong s, const void *ctx)
{
    gr_ctx_struct *K = NFK(ctx);
    const nf_struct *nf = NFNF(ctx);
    gr_poly_t lin, sh;
    nf_elem_t a;
    gr_poly_init(lin, K);
    gr_poly_init(sh, K);
    nf_elem_init(a, nf);
    nf_elem_gen(a, nf);
    nf_elem_scalar_mul_si(a, a, -s, nf);
    cy_gr_check(gr_poly_set_scalar(lin, a, K));
    nf_elem_one(a, nf);
    cy_gr_check(gr_poly_set_coeff_scalar(lin, 1, a, K));
    cy_gr_check(gr_poly_compose(sh, h, lin, K));
    nf_poly_norm(N, sh, ctx);
    nf_elem_clear(a, nf);
    gr_poly_clear(sh, K);
    gr_poly_clear(lin, K);
}
