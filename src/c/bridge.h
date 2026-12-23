#ifndef CAUCHY_BRIDGE_H
#define CAUCHY_BRIDGE_H

#include <stdint.h>
#include <emscripten.h>

#include <gmp.h>
#include <mpfr.h>
#include <flint/flint.h>
#include <flint/fmpz.h>
#include <flint/fmpz_factor.h>
#include <flint/fmpq.h>
#include <flint/arb.h>
#include <flint/acb.h>
#include <flint/arb_hypgeom.h>
#include <flint/acb_hypgeom.h>
#include <flint/acb_modular.h>
#include <flint/acb_elliptic.h>
#include <flint/acb_dirichlet.h>
#include <flint/arith.h>
#include <flint/fmpz_poly.h>
#include <flint/fmpz_poly_factor.h>
#include <flint/fmpq_poly.h>
#include <flint/arb_poly.h>
#include <flint/acb_poly.h>
#include <flint/arb_fmpz_poly.h>
#include <flint/fmpz_mod.h>
#include <flint/fmpz_mod_poly.h>
#include <flint/fmpz_mod_poly_factor.h>
#include <flint/fq_default.h>
#include <flint/fq_default_poly.h>
#include <flint/fq_default_poly_factor.h>
#include <flint/fq_default_mat.h>
#include <flint/fmpz_mat.h>
#include <flint/fmpz_lll.h>
#include <flint/fmpq_mat.h>
#include <flint/arb_mat.h>
#include <flint/acb_mat.h>
#include <flint/fmpz_mod_mat.h>
#include <flint/ulong_extras.h>
#include <flint/partitions.h>
#include <flint/bernoulli.h>
#include <flint/acb_calc.h>
#include <flint/fmpz_mpoly.h>
#include <flint/fmpz_mpoly_factor.h>
#include <flint/fmpq_mpoly.h>
#include <flint/fmpq_mpoly_factor.h>
#include <flint/fmpz_mod_mpoly.h>
#include <flint/fmpz_mod_mpoly_factor.h>
#include <flint/nf.h>
#include <flint/nf_elem.h>
#include <flint/gr.h>
#include <flint/gr_poly.h>

/* Corpo de números QQ[y]/(g): o nf vem primeiro (o ponteiro serve como nf_t). */
typedef struct
{
    nf_t nf;
    gr_ctx_t K;
} cy_nfctx_struct;

extern slong CY_PREC;

void cy_error(const char *msg);
intptr_t *cy_vec_new(slong len);
void cy_vec_free(intptr_t *v);

void *cy_new_fmpz(const void *ctx);
void *cy_new_zmod(const void *ctx);
void *cy_new_fmpq(const void *ctx);
void *cy_new_arb(const void *ctx);
void *cy_new_acb(const void *ctx);
void *cy_new_fmpz_poly(const void *ctx);
void *cy_new_fmpq_poly(const void *ctx);
void *cy_new_arb_poly(const void *ctx);
void *cy_new_acb_poly(const void *ctx);
void *cy_new_zmod_poly(const void *ctx);
void *cy_new_fq(const void *ctx);
void *cy_new_fq_poly(const void *ctx);
void *cy_new_fmpz_mat(slong r, slong c, const void *ctx);
void *cy_new_fmpq_mat(slong r, slong c, const void *ctx);
void *cy_new_arb_mat(slong r, slong c, const void *ctx);
void *cy_new_acb_mat(slong r, slong c, const void *ctx);
void *cy_new_zmod_mat(slong r, slong c, const void *ctx);
void *cy_new_fq_mat(slong r, slong c, const void *ctx);
void *cy_new_fmpz_mpoly(const void *ctx);
void *cy_new_fmpq_mpoly(const void *ctx);
void *cy_new_zmod_mpoly(const void *ctx);
void *cy_new_nf(const void *ctx);
void *cy_new_nf_poly(const void *ctx);
void *cy_fmpz_from_si(slong x);
void cy_free_fmpz(void *p, const void *ctx);
void cy_free_fmpq(void *p, const void *ctx);
slong cy_nrows_fmpz_mat(const void *m, const void *ctx);
slong cy_ncols_fmpz_mat(const void *m, const void *ctx);
slong cy_nrows_fmpq_mat(const void *m, const void *ctx);
slong cy_ncols_fmpq_mat(const void *m, const void *ctx);
slong cy_nrows_arb_mat(const void *m, const void *ctx);
slong cy_ncols_arb_mat(const void *m, const void *ctx);
slong cy_nrows_acb_mat(const void *m, const void *ctx);
slong cy_ncols_acb_mat(const void *m, const void *ctx);
slong cy_nrows_zmod_mat(const void *m, const void *ctx);
slong cy_ncols_zmod_mat(const void *m, const void *ctx);
slong cy_nrows_fq_mat(const void *m, const void *ctx);
slong cy_ncols_fq_mat(const void *m, const void *ctx);

/* nf.c: adaptadores referenciados em bindings.def */
void h_nf_from_poly(nf_elem_t r, const fmpq_poly_t p, const void *ctx);
void h_nf_to_poly(fmpq_poly_t r, const nf_elem_t a, const void *ctx);
int h_nf_div(nf_elem_t r, const nf_elem_t a, const nf_elem_t b, const void *ctx);
void h_nf_gen(nf_elem_t r, const void *ctx);
void h_nf_poly_add(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
void h_nf_poly_sub(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
void h_nf_poly_mul(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
void h_nf_poly_compose(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
void h_nf_poly_gcd(gr_poly_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
void h_nf_poly_neg(gr_poly_t r, const gr_poly_t a, const void *ctx);
void h_nf_poly_set(gr_poly_t r, const gr_poly_t a, const void *ctx);
void h_nf_poly_derivative(gr_poly_t r, const gr_poly_t a, const void *ctx);
void h_nf_poly_make_monic(gr_poly_t r, const gr_poly_t a, const void *ctx);
void h_nf_poly_pow(gr_poly_t r, const gr_poly_t a, ulong e, const void *ctx);
void h_nf_poly_scalar_mul(gr_poly_t r, const gr_poly_t a, const nf_elem_t c, const void *ctx);
void h_nf_poly_evaluate(nf_elem_t r, const gr_poly_t p, const nf_elem_t x, const void *ctx);
void h_nf_poly_resultant(nf_elem_t r, const gr_poly_t a, const gr_poly_t b, const void *ctx);
int h_nf_poly_equal(const gr_poly_t a, const gr_poly_t b, const void *ctx);
slong h_nf_poly_degree(const gr_poly_t a, const void *ctx);
void h_nf_poly_norm(fmpq_poly_t N, const gr_poly_t h, slong s, const void *ctx);

#endif
