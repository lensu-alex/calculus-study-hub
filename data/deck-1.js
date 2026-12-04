// Typed slides for Course 1 and Course 2 (one slide per handwritten page).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c1: {
  1: [
    "# Sequences of real numbers",
    "[def] Sequence of real numbers: Let $\\emptyset \\neq A \\subseteq \\mathbb{N}$ be a countable set (i.e. there exists a bijective $g: A \\to \\mathbb{N}$). A function $f: A \\to \\mathbb{R}$ is called a **sequence of real numbers**.",
    "## Notations",
    "1. $f(n) \\overset{\\text{not}}{=} x_n$, $\\forall n \\in A$.",
    "2. Taking into account notation 1 and the preceding definition, we obtain the sequence of real numbers $(x_n)_{n \\in A}$.",
    "[rem] Any countable set is infinite.",
    "[rem] If $A$ is understood, we can denote it shortly by $(x_n)_n$.",
    "[rem] In general $A = \\mathbb{N}$ or $A = \\mathbb{N}^{\\ast}$, cases which use the notations",
    "| - $(x_n)_{n \\in \\mathbb{N}}$ or $(x_n)_{n \\geq 0}$ or $(x_n)_n$, respectively",
    "| - $(x_n)_{n \\in \\mathbb{N}^{\\ast}}$ or $(x_n)_{n \\geq 1}$ or $(x_n)_n$."
  ],
  2: [
    "# The limit of a sequence",
    "[def] Limit: Let $(x_n)_n \\subseteq \\mathbb{R}$ and $l \\in \\mathbb{R}$. We say that $l$ is the limit of the sequence $(x_n)_n$ and write $\\lim\\limits_{n\\to\\infty} x_n = l$ if $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\geq n_\\varepsilon$, we have $|x_n - l| < \\varepsilon$.",
    "$$ \\begin{aligned} |x_n - l| < \\varepsilon &\\iff -\\varepsilon < x_n - l < \\varepsilon \\\\ &\\iff l - \\varepsilon < x_n < l + \\varepsilon \\\\ &\\iff x_n \\in (l - \\varepsilon,\\, l + \\varepsilon) \\end{aligned} $$",
    "@scan 0.55 0.67",
    "The terms $x_n$ with $n \\geq n_\\varepsilon$ all lie in the interval $(l-\\varepsilon, l+\\varepsilon)$ around $l$."
  ],
  3: [
    "# Infinite limits; convergent and divergent sequences",
    "[def] Infinite limits: Let $(x_n)_n \\subseteq \\mathbb{R}$.",
    "| 1. We say that the limit of $(x_n)_n$ is $+\\infty$ and write $\\lim\\limits_{n\\to+\\infty} x_n = +\\infty$ if $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\geq n_\\varepsilon$, we have $x_n > \\varepsilon$.",
    "| 2. We say that the limit of $(x_n)_n$ is $-\\infty$ and write $\\lim\\limits_{n\\to+\\infty} x_n = -\\infty$ if $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\geq n_\\varepsilon$, we have $x_n < -\\varepsilon$.",
    "[rem] The limit of a sequence $(x_n)_n$, if it exists, is unique.",
    "[def] Convergent / divergent: Let $(x_n)_n \\subseteq \\mathbb{R}$.",
    "| 1. We say that $(x_n)_n$ is **convergent** if $\\exists\\, l \\in \\mathbb{R}$ such that $l = \\lim\\limits_{n\\to\\infty} x_n$.",
    "| 2. We say that $(x_n)_n$ is **divergent** if it is not convergent (i.e. $\\nexists \\lim\\limits_{n\\to\\infty} x_n$ or $\\lim\\limits_{n\\to\\infty} x_n = \\pm\\infty$)."
  ],
  4: [
    "# Classification of sequences; the squeeze criterion",
    "## Sequences of real numbers",
    "- with limit",
    "-- with finite limit (convergent)",
    "-- with infinite limit (divergent)",
    "- without limit (divergent)",
    "[thm] Theorem (Squeeze Criterion): Let $(x_n)_n$, $(y_n)_n$, $(z_n)_n$ be three sequences of real numbers such that $\\exists\\, n_0 \\in \\mathbb{N}$ with the property that $\\forall n \\in \\mathbb{N}$, $n \\geq n_0$, we have",
    "| $$ x_n \\leq y_n \\leq z_n. $$",
    "| We assume that $\\exists\\, l \\in \\overline{\\mathbb{R}} \\overset{\\text{not}}{=} \\mathbb{R} \\cup \\{\\pm\\infty\\}$ such that",
    "| $$ l = \\lim_{n\\to\\infty} x_n = \\lim_{n\\to\\infty} z_n. $$",
    "| Hence $\\lim\\limits_{n\\to\\infty} y_n = l$."
  ],
  5: [
    "# Operations with limits; limits and absolute value",
    "[thm] Proposition: Let $(x_n)_n, (y_n)_n \\subseteq \\mathbb{R}$ and $x, y \\in \\mathbb{R}$ such that $\\lim\\limits_{n\\to\\infty} x_n = x$ and $\\lim\\limits_{n\\to\\infty} y_n = y$. Let us also take $a \\in \\mathbb{R}$. Then:",
    "| 1. $\\lim\\limits_{n\\to\\infty} (x_n + y_n) = x + y$",
    "| 2. $\\lim\\limits_{n\\to\\infty} (a \\cdot x_n) = a \\cdot x$",
    "| 3. $\\lim\\limits_{n\\to\\infty} (x_n \\cdot y_n) = x \\cdot y$",
    "| 4. $\\lim\\limits_{n\\to\\infty} \\dfrac{x_n}{y_n} = \\dfrac{x}{y}$ $\\quad (y \\neq 0)$",
    "[thm] Proposition: Let $(x_n)_n, (y_n)_n \\subseteq \\mathbb{R}$ and $x \\in \\mathbb{R}$. Then:",
    "| 1. $\\left(\\lim\\limits_{n\\to\\infty} x_n = x\\right) \\Rightarrow \\lim\\limits_{n\\to\\infty} |x_n| = |x|$",
    "| 2. $\\left(\\lim\\limits_{n\\to\\infty} x_n = 0\\right) \\iff \\lim\\limits_{n\\to\\infty} |x_n| = 0$",
    "~ Corrected: the notes write point 2 as $\\lim x_n = x \\iff \\lim |x_n| = 0$; the statement is $\\lim x_n = 0 \\iff \\lim |x_n| = 0$."
  ],
  6: [
    "# Bounded times null; monotonic and bounded sequences",
    "[thm] Proposition (continued):",
    "| 3. If $(y_n)_n$ is bounded and $\\lim\\limits_{n\\to\\infty} x_n = 0$, it follows that $\\lim\\limits_{n\\to\\infty} (x_n \\cdot y_n) = 0$.",
    "[def] Monotonic and bounded sequences: Let $(x_n)_n \\subseteq \\mathbb{R}$. We say that $(x_n)_n$ is:",
    "| 1. **increasing** (resp. strictly increasing) if $x_n \\leq x_{n+1}$ $\\forall n \\in \\mathbb{N}$ (resp. $x_n < x_{n+1}$ $\\forall n \\in \\mathbb{N}$);",
    "| 2. **decreasing** (resp. strictly decreasing) if $x_n \\geq x_{n+1}$ $\\forall n \\in \\mathbb{N}$ (resp. $x_n > x_{n+1}$ $\\forall n \\in \\mathbb{N}$);",
    "| 3. **monotonic** (resp. strictly monotonic) if it is increasing or decreasing (resp. strictly increasing or strictly decreasing);",
    "| 4. **bounded** if $\\exists\\, a, b \\in \\mathbb{R}$ such that $\\forall n \\in \\mathbb{N}$ we have $a \\leq x_n \\leq b$.",
    "[thm] Proposition: Let $(x_n)_n \\subseteq \\mathbb{R}$. The following statements are equivalent:",
    "| 1. $(x_n)_n$ is bounded;",
    "| 2. $\\exists\\, M > 0$ such that $\\forall n \\in \\mathbb{N}$ we have $|x_n| \\leq M$."
  ],
  7: [
    "# Weierstrass criterion; Exercise: $x_n = (-1)^n/n$",
    "[thm] Theorem (Weierstrass Criterion): Any bounded and monotonic sequence of real numbers is convergent.",
    "[rem] The converse of the preceding theorem is not true. (There exist convergent sequences of real numbers that are not monotonic.)",
    "~ Corrected: the notes say \"not bounded or monotonic\"; a convergent sequence is always bounded (next proposition), so only \"not monotonic\" is possible.",
    "[thm] Proposition: Any convergent sequence of real numbers is bounded.",
    "[ex] Exercise: Let $x_n = \\dfrac{(-1)^n}{n}$ $\\forall n \\in \\mathbb{N}^{\\ast}$. Show that:",
    "| a) $(x_n)_n$ is not monotonic;",
    "| b) $\\lim\\limits_{n\\to\\infty} x_n = 0$ [i.e. $(x_n)_n$ is convergent].",
    "[sol] a) Let $k \\in \\mathbb{N}^{\\ast}$. Then",
    "| $$ x_{2k} = \\frac{(-1)^{2k}}{2k} = \\frac{1}{2k}, \\qquad x_{2k+1} = \\frac{(-1)^{2k+1}}{2k+1} = \\frac{-1}{2k+1}. $$"
  ],
  8: [
    "# Exercise (continued); Cauchy sequences",
    "[sol] a) (continued)",
    "| $$ x_{2k+2} = \\frac{(-1)^{2k+2}}{2k+2} = \\frac{1}{2k+2} $$",
    "| We have $x_{2k} > x_{2k+1}$ and $x_{2k+1} < x_{2k+2}$. Then $(x_n)_n$ is not monotonic. $\\blacksquare$",
    "| b)",
    "| $$ \\lim_{n\\to\\infty} |x_n| = \\lim_{n\\to\\infty} \\left| \\frac{(-1)^n}{n} \\right| = \\lim_{n\\to\\infty} \\frac{1}{n} = 0 \\;\\Rightarrow\\; \\lim_{n\\to\\infty} x_n = 0 \\;\\Rightarrow\\; (x_n)_n \\text{ is convergent.} $$",
    "## Cauchy sequences of real numbers",
    "[def] Cauchy sequence: Let $(x_n)_n \\subseteq \\mathbb{R}$. We say that $(x_n)_n$ is a **Cauchy sequence** if $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall m, n \\in \\mathbb{N}$ with $n \\geq n_\\varepsilon$, $m \\geq n_\\varepsilon$, we have $|x_m - x_n| < \\varepsilon$."
  ],
  9: [
    "# Convergent iff Cauchy; Exercise: the harmonic sums",
    "[thm] Theorem: Let $(x_n)_n \\subseteq \\mathbb{R}$. The following statements are equivalent:",
    "| 1. $(x_n)_n$ is a convergent sequence;",
    "| 2. $(x_n)_n$ is a Cauchy sequence.",
    "[rem] Cauchy sequences are also called **fundamental sequences**.",
    "[ex] Exercise: Let $x_n = 1 + \\dfrac{1}{2} + \\dots + \\dfrac{1}{n}$ $\\forall n \\in \\mathbb{N}^{\\ast}$. Show that $(x_n)_n$ is not convergent.",
    "[sol] We will prove that $(x_n)_n$ is not a Cauchy sequence.",
    "| $(x_n)_n$ is a Cauchy sequence $\\iff$ $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall m, n \\in \\mathbb{N}$ with $m \\geq n_\\varepsilon$, $n \\geq n_\\varepsilon$, we have $|x_m - x_n| < \\varepsilon$.",
    "| $(x_n)_n$ is **not** a Cauchy sequence $\\iff$ $\\exists\\, \\varepsilon_0 > 0$ such that $\\forall k \\in \\mathbb{N}$, $\\exists\\, m_k, n_k$ with $m_k \\geq k$, $n_k \\geq k$ and $|x_{m_k} - x_{n_k}| \\geq \\varepsilon_0$."
  ],
  10: [
    "# Harmonic sums are not Cauchy (continued)",
    "[rem] Draft (finding $\\varepsilon_0$): for $m > n$,",
    "| $$ x_m - x_n = \\frac{1}{n+1} + \\frac{1}{n+2} + \\dots + \\frac{1}{m} \\geq \\frac{m-n}{m}; \\quad \\text{for } m = 2n: \\ \\frac{n}{2n} = \\frac{1}{2}. $$",
    "[sol] We choose $\\varepsilon_0 = \\frac{1}{2}$. Let $k \\in \\mathbb{N}$. We choose $m_k = 2(k+1)$ and $n_k = k+1$. We have $m_k, n_k \\in \\mathbb{N}$ and",
    "| $$ \\begin{aligned} |x_{m_k} - x_{n_k}| &= \\left| \\left(1 + \\frac{1}{2} + \\dots + \\frac{1}{k+1} + \\frac{1}{k+2} + \\dots + \\frac{1}{2(k+1)}\\right) - \\left(1 + \\frac{1}{2} + \\dots + \\frac{1}{k+1}\\right) \\right| \\\\ &= \\frac{1}{k+2} + \\frac{1}{k+3} + \\dots + \\frac{1}{2(k+1)} \\geq \\frac{k+1}{2(k+1)} = \\frac{1}{2} = \\varepsilon_0. \\end{aligned} $$",
    "| Hence $(x_n)_n$ is not a Cauchy sequence. Therefore $(x_n)_n$ is not convergent. $\\blacksquare$"
  ],
  11: [
    "# Limit points; Cesàro lemma",
    "## Superior and inferior limits of sequences of real numbers",
    "Let $(x_n)_n \\subseteq \\mathbb{R}$.",
    "[def] Limit point: A point $x \\in \\overline{\\mathbb{R}}$ is called a **limit point** of $(x_n)_n$ if there exists a subsequence $(x_{n_k})_k$ of $(x_n)_n$ such that $\\lim\\limits_{k\\to\\infty} x_{n_k} = x$.",
    "**Notation:**",
    "$$ L((x_n)_n) = \\{ x \\in \\overline{\\mathbb{R}} \\mid x \\text{ is a limit point of } (x_n)_n \\} $$",
    "[thm] Lemma (Cesàro Lemma): Any bounded sequence of real numbers has at least one convergent subsequence (i.e. for every bounded $(x_n)_n \\subseteq \\mathbb{R}$ there exists a subsequence $(x_{n_k})_k$ of $(x_n)_n$ such that $(x_{n_k})_k$ is convergent).",
    "[thm] Proposition: There exist the greatest (finite or infinite) limit point of $(x_n)_n$ and the smallest (finite or infinite) limit point of $(x_n)_n$."
  ],
  12: [
    "# lim sup and lim inf",
    "[def] Limit superior / inferior:",
    "| 1. The greatest limit point of $(x_n)_n$ is called the **limit superior** of $x_n$ and is denoted by $\\limsup\\limits_{n\\to\\infty} x_n$ or $\\overline{\\lim}\\, x_n$.",
    "| 2. The smallest limit point of $(x_n)_n$ is called the **limit inferior** of $x_n$ and is denoted by $\\liminf\\limits_{n\\to\\infty} x_n$ or $\\underline{\\lim}\\, x_n$.",
    "[thm] Proposition:",
    "| 1. $\\underline{\\lim}\\, x_n \\leq \\overline{\\lim}\\, x_n$.",
    "| 2. The sequence $(x_n)_n$ has a limit if and only if $\\overline{\\lim}\\, x_n = \\underline{\\lim}\\, x_n$, in which case we have $\\overline{\\lim}\\, x_n = \\lim\\limits_{n\\to\\infty} x_n = \\underline{\\lim}\\, x_n$.",
    "[ex] Exercise: Determine $\\overline{\\lim}\\, x_n$, $\\underline{\\lim}\\, x_n$ and specify whether $\\lim\\limits_{n\\to\\infty} x_n$ exists, where",
    "| $$ x_n = \\frac{1 + (-1)^n}{2} + (-1)^n \\cdot \\frac{n}{2n+1}, \\quad \\forall n \\in \\mathbb{N}. $$"
  ],
  13: [
    "# lim sup / lim inf exercise: solution",
    "[sol] Even indices:",
    "| $$ x_{2k} = \\frac{1 + (-1)^{2k}}{2} + (-1)^{2k} \\cdot \\frac{2k}{2(2k)+1} = \\frac{1+1}{2} + 1 \\cdot \\frac{2k}{4k+1} \\xrightarrow[k\\to\\infty]{} 1 + \\frac{2}{4} = 1 + \\frac{1}{2} = \\frac{3}{2} $$",
    "| Odd indices:",
    "| $$ x_{2k+1} = \\frac{1 + (-1)^{2k+1}}{2} + (-1)^{2k+1} \\cdot \\frac{2k+1}{2(2k+1)+1} = \\frac{1-1}{2} - 1 \\cdot \\frac{2k+1}{4k+3} \\xrightarrow[k\\to\\infty]{} 0 - \\frac{2}{4} = -\\frac{1}{2} $$",
    "| Since $\\mathbb{N} = 2\\mathbb{N} \\cup (2\\mathbb{N}+1)$, it follows that $L((x_n)_n) = \\left\\{-\\frac{1}{2}, \\frac{3}{2}\\right\\}$.",
    "| Hence $\\overline{\\lim}\\, x_n = \\frac{3}{2}$ and $\\underline{\\lim}\\, x_n = -\\frac{1}{2}$, so $\\overline{\\lim}\\, x_n \\neq \\underline{\\lim}\\, x_n$ (therefore $\\lim x_n$ does not exist). $\\blacksquare$",
    "~ Corrected: the notes write $\\underline{\\lim}\\, x_n = \\frac{1}{2}$; it is $-\\frac{1}{2}$, the smallest element of $L((x_n)_n)$."
  ]
},
c2: {
  1: [
    "# Series of real numbers",
    "[def] Series of real numbers: Let $(x_n)_{n \\geq 0} \\subseteq \\mathbb{R}$. Let $p \\in \\mathbb{N}$ and",
    "| $$ s_n = \\sum_{k=p}^{n} x_k = x_p + x_{p+1} + x_{p+2} + \\dots + x_n, \\quad \\forall n \\in \\mathbb{N},\\ n \\geq p. $$",
    "| The pair $[(x_n)_{n \\geq p}, (s_n)_{n \\geq p}]$ is called a **series of real numbers**.",
    "**Notation:** In the context of the preceding definition we denote",
    "$$ [(x_n)_{n \\geq p}, (s_n)_{n \\geq p}] \\overset{\\text{not}}{=} \\sum_{n=p}^{\\infty} x_n \\overset{\\text{not}}{=} \\sum_{n \\geq p} x_n \\overset{\\text{not}}{=} \\sum_n x_n. $$"
  ],
  2: [
    "# Terms, partial sums and the sum of a series",
    "[rem] In general $p = 0$ or $p = 1$, cases which we will consider in the definitions, propositions, etc.",
    "Let $\\sum\\limits_{n=0}^{\\infty} x_n$ be a series of real numbers ($s_n = x_0 + x_1 + \\dots + x_n$, $\\forall n \\in \\mathbb{N}$).",
    "[def] Terms, partial sums, sum:",
    "| 1. The terms of the sequence $(x_n)_n$ are called the **terms** of the series.",
    "| 2. The terms of the sequence $(s_n)_n$ are called the **partial sums** of the series $\\sum_n x_n$.",
    "| 3. If $\\exists\\, \\alpha \\in \\overline{\\mathbb{R}} \\overset{\\text{not}}{=} \\mathbb{R} \\cup \\{\\pm\\infty\\}$ such that $\\alpha = \\lim\\limits_{n\\to\\infty} s_n$, we say that $\\alpha$ is the **sum** of the series $\\sum_n x_n$, or $\\alpha = \\sum\\limits_{n=0}^{\\infty} x_n$.",
    "[rem] Note: $\\alpha = \\lim\\limits_{n\\to\\infty} s_n$."
  ],
  3: [
    "# Convergent and divergent series; the $n$-th term test",
    "[def] Convergent / divergent series (continued):",
    "| 4. We say that the series $\\sum\\limits_{n=0}^{\\infty} x_n$ is **convergent** if the sequence $(s_n)_{n \\geq 0}$ is convergent.",
    "| 5. We say that the series $\\sum\\limits_{n=0}^{\\infty} x_n$ is **divergent** if the sequence $(s_n)_{n \\geq 0}$ is divergent.",
    "[thm] Proposition: If $\\sum\\limits_{n=0}^{\\infty} x_n$ is convergent, then $\\lim\\limits_{n\\to\\infty} x_n = 0$.",
    "[thm] Corollary (Sufficient criterion of divergence): If $\\lim\\limits_{n\\to\\infty} x_n \\neq 0$, then $\\sum\\limits_{n=0}^{\\infty} x_n$ is divergent."
  ],
  4: [
    "# Terms tending to 0 is not enough; Exercise a)",
    "[rem] Using only the fact that $\\lim\\limits_{n\\to\\infty} x_n = 0$ we cannot establish the convergence of the series $\\sum_n x_n$. (We will see that the series $\\sum\\limits_{n=1}^{\\infty} \\frac{1}{n}$ is divergent and the series $\\sum\\limits_{n=0}^{\\infty} \\frac{1}{2^n}$ is convergent.)",
    "[ex] Exercise: Find the sum of each of the following series of real numbers and specify whether they are convergent.",
    "| a) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$",
    "[sol] $x_n = \\dfrac{1}{n(n+1)}$ $\\forall n \\in \\mathbb{N}^{\\ast}$.",
    "| $$ s_n = \\sum_{k=1}^{n} x_k = \\sum_{k=1}^{n} \\frac{1}{k(k+1)}, \\quad \\forall n \\in \\mathbb{N}^{\\ast} $$",
    "| In order to calculate the sum of the series we have to compute $\\lim\\limits_{n\\to\\infty} s_n$."
  ],
  5: [
    "# Exercise a) (continued): telescoping sum",
    "[sol] $$ \\begin{aligned} s_n = \\sum_{k=1}^{n} \\frac{1}{k(k+1)} &= \\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\dots + \\frac{1}{n(n+1)} \\\\ &= \\frac{1}{1} - \\frac{1}{2} + \\frac{1}{2} - \\frac{1}{3} + \\dots + \\frac{1}{n} - \\frac{1}{n+1} = 1 - \\frac{1}{n+1}, \\quad \\forall n \\in \\mathbb{N}^{\\ast} \\end{aligned} $$",
    "| $$ \\lim_{n\\to\\infty} s_n = \\lim_{n\\to\\infty} \\left(1 - \\frac{1}{n+1}\\right) = 1 $$",
    "| Hence $\\sum\\limits_{n=1}^{\\infty} x_n = 1$, i.e. $\\sum\\limits_{n=1}^{\\infty} x_n$ is convergent. $\\blacksquare$",
    "[rem] Note:",
    "| - $\\lim\\limits_{n\\to\\infty} s_n$ finite $\\to$ convergent;",
    "| - $\\lim\\limits_{n\\to\\infty} s_n$ infinite or does not exist $\\to$ divergent."
  ],
  6: [
    "# Exercise b): the geometric series",
    "[ex] b) $\\displaystyle\\sum_{n=0}^{\\infty} q^n$, $q \\in \\mathbb{R}$ ($0^0 = 1$ by convention).",
    "[sol] $x_n = q^n$ $\\forall n \\in \\mathbb{N}$.",
    "| $$ s_n = \\sum_{k=0}^{n} x_k = \\sum_{k=0}^{n} q^k, \\quad \\forall n \\in \\mathbb{N} $$",
    "| In order to calculate the sum of the series, we have to compute the limit.",
    "| **If $q = 1$**, then $s_n = n + 1$ $\\forall n \\in \\mathbb{N}$ and $\\lim\\limits_{n\\to\\infty} s_n = \\infty$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n = \\infty$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n$ is divergent.",
    "| Let us assume that $q \\in \\mathbb{R} \\setminus \\{1\\}$:",
    "| $$ s_n = 1 + q + q^2 + \\dots + q^n = 1 \\cdot \\frac{1 - q^{n+1}}{1 - q} = \\frac{1 - q^{n+1}}{1 - q}, \\quad \\forall n \\in \\mathbb{N} $$"
  ],
  7: [
    "# Geometric series (continued): the cases for $q$",
    "[sol] **If $q > 1$**, then $\\lim\\limits_{n\\to\\infty} q^{n+1} = \\infty$ and it follows that $\\lim\\limits_{n\\to\\infty} s_n = \\infty$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n = \\infty$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n$ is divergent.",
    "| **If $q \\in (-1, 1)$**, then $\\lim\\limits_{n\\to\\infty} q^{n+1} = 0$ and it follows that $\\lim\\limits_{n\\to\\infty} s_n = \\frac{1}{1-q}$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n = \\frac{1}{1-q}$, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n$ is convergent.",
    "| **If $q \\leq -1$**, then $\\lim\\limits_{n\\to\\infty} q^{n+1}$ does not exist and it follows that $\\lim\\limits_{n\\to\\infty} s_n$ does not exist, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n$ does not have a sum, i.e. $\\sum\\limits_{n=0}^{\\infty} x_n$ is divergent."
  ],
  8: [
    "# Reference series; Cauchy criterion for series",
    "[rem] In applications (exercises) we can use without any justification or proof the convergence (nature) of the following series of real numbers:",
    "| 1. **Geometric series:** $\\displaystyle\\sum_{n=0}^{\\infty} q^n$ is convergent if $q \\in (-1, 1)$ and divergent if $q \\in \\mathbb{R} \\setminus (-1, 1)$.",
    "| 2. **Generalised harmonic series:** $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{n^\\alpha}$ is convergent if $\\alpha > 1$ and divergent if $\\alpha \\leq 1$.",
    "[rem] $q$ and $\\alpha$ do not depend on $n$.",
    "[thm] Theorem (Cauchy criterion for series of real numbers): The following statements are equivalent:",
    "| 1. $\\sum\\limits_{n=0}^{\\infty} x_n$ is convergent;",
    "| 2. $\\forall \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\geq n_\\varepsilon$, and $\\forall r \\in \\mathbb{N}^{\\ast}$, we have $|x_{n+1} + x_{n+2} + \\dots + x_{n+r}| < \\varepsilon$, i.e. $|s_{n+r} - s_n| < \\varepsilon$.",
    "~ Corrected: the notes write $|s_{n+r} - s_r|$; the block $x_{n+1} + \\dots + x_{n+r}$ equals $s_{n+r} - s_n$."
  ],
  9: [
    "# Operations with series",
    "[thm] Proposition: Let $\\sum_n x_n$ and $\\sum_n y_n$ be two series of real numbers and let $\\alpha \\in \\mathbb{R}^{\\ast}$.",
    "| 1. If $\\sum_n x_n$ is convergent, then $\\sum_n (\\alpha x_n)$ is convergent. Moreover, $\\sum_n (\\alpha x_n) = \\alpha \\sum_n x_n$.",
    "| 2. If $\\sum_n x_n$ is divergent, then $\\sum_n \\alpha x_n$ is divergent.",
    "| 3. If $\\sum_n x_n$ and $\\sum_n y_n$ are convergent, then $\\sum_n (x_n + y_n)$ is convergent. Moreover, $\\sum_n (x_n + y_n) = \\sum_n x_n + \\sum_n y_n$.",
    "| 4. If $\\sum_n x_n$ is convergent and $\\sum_n y_n$ is divergent (or $\\sum_n x_n$ is divergent and $\\sum_n y_n$ is convergent), then $\\sum_n (x_n + y_n)$ is divergent."
  ],
  10: [
    "# Sum of two divergent series; the ratio criterion",
    "[thm] Proposition (continued):",
    "| 5. If $\\sum_n x_n$ and $\\sum_n y_n$ are divergent, then $\\sum_n (x_n + y_n)$ can be either convergent or divergent. (We cannot decide using only the divergence of $\\sum_n x_n$ and $\\sum_n y_n$.)",
    "## Convergence criteria for series with positive terms",
    "[thm] 1) Ratio criterion: Let $\\sum_n x_n$ with $x_n > 0$ $\\forall n \\in \\mathbb{N}$, such that $\\exists \\lim\\limits_{n\\to\\infty} \\dfrac{x_{n+1}}{x_n} \\overset{\\text{not}}{=} l \\in [0, \\infty]$.",
    "| a) If $l < 1$, then $\\sum_n x_n$ is convergent.",
    "| b) If $l > 1$, then $\\sum_n x_n$ is divergent.",
    "| c) If $l = 1$, then this criterion does not decide."
  ],
  11: [
    "# Root criterion; Raabe-Duhamel criterion",
    "[thm] 2) Root criterion: Let $\\sum_n x_n$ with $x_n \\geq 0$ $\\forall n \\in \\mathbb{N}$, such that $\\exists \\lim\\limits_{n\\to\\infty} \\sqrt[n]{x_n} \\overset{\\text{not}}{=} l \\in [0, \\infty]$.",
    "| a) If $l < 1$, then $\\sum_n x_n$ is convergent.",
    "| b) If $l > 1$, then $\\sum_n x_n$ is divergent.",
    "| c) If $l = 1$, then this criterion does not decide.",
    "[thm] 3) Raabe-Duhamel criterion: Let $\\sum_n x_n$ with $x_n > 0$ $\\forall n \\in \\mathbb{N}$, such that $\\exists \\lim\\limits_{n\\to\\infty} n\\left(\\dfrac{x_n}{x_{n+1}} - 1\\right) \\overset{\\text{not}}{=} l \\in \\overline{\\mathbb{R}}$.",
    "| a) If $l > 1$, then the series is convergent.",
    "| b) If $l < 1$, then the series is divergent.",
    "| c) If $l = 1$, then this criterion does not decide."
  ],
  12: [
    "# Condensation criterion; comparison with inequalities",
    "[thm] 4) Condensation criterion: Let $\\sum_n x_n$ with $x_n \\geq 0$ $\\forall n \\in \\mathbb{N}$. If $(x_n)_n$ is decreasing, then the series $\\sum_n x_n$ and $\\sum_n 2^n x_{2^n}$ have the same convergence (the same nature).",
    "[thm] 5) Comparison criterion with inequalities: Let $\\sum_n x_n$ and $\\sum_n y_n$ with $x_n \\geq 0$, $y_n \\geq 0$ $\\forall n \\in \\mathbb{N}$, such that $\\exists\\, n_0 \\in \\mathbb{N}$ with the property that $\\forall n \\in \\mathbb{N}$, $n \\geq n_0$, we have $x_n \\leq y_n$.",
    "| a) If $\\sum_n y_n$ is convergent, then $\\sum_n x_n$ is convergent.",
    "| b) If $\\sum_n x_n$ is divergent, then $\\sum_n y_n$ is divergent."
  ],
  13: [
    "# Comparison criterion with limits",
    "[thm] 6) Comparison criterion with limits: Let $\\sum_n x_n$ and $\\sum_n y_n$ with $x_n, y_n \\geq 0$ $\\forall n \\in \\mathbb{N}$, such that $\\exists \\lim\\limits_{n\\to\\infty} \\dfrac{x_n}{y_n} \\overset{\\text{not}}{=} l \\in [0, \\infty]$.",
    "| a) If $l \\in (0, \\infty)$, then $\\sum_n x_n$ has the same convergence as $\\sum_n y_n$ (written $\\sum_n x_n \\sim \\sum_n y_n$).",
    "| b) If $l = 0$ and $\\sum_n y_n$ is convergent, then $\\sum_n x_n$ is convergent.",
    "| c) If $l = \\infty$ and $\\sum_n y_n$ is divergent, then $\\sum_n x_n$ is divergent."
  ],
  14: [
    "# Absolute convergence; Abel-Dirichlet criterion I",
    "## Convergence criteria for series with arbitrary terms",
    "Let $\\sum_n x_n$ be a series of real numbers.",
    "[def] Absolutely convergent: We say that $\\sum_n x_n$ is **absolutely convergent** if $\\sum_n |x_n|$ is convergent.",
    "[thm] Theorem: If $\\sum_n x_n$ is absolutely convergent, then $\\sum_n x_n$ is convergent.",
    "[rem] The converse of this theorem is not true.",
    "[thm] 1) The Abel-Dirichlet criteria. I. Let $(a_n)_n \\subseteq \\mathbb{R}$, $(b_n)_n \\subseteq \\mathbb{R}$ such that:",
    "| i) $(a_n)_n$ is decreasing and $\\lim\\limits_{n\\to\\infty} a_n = 0$;",
    "| ii) $\\exists\\, M > 0$ such that $\\forall n \\in \\mathbb{N}$ we have $|b_0 + b_1 + \\dots + b_n| \\leq M$."
  ],
  15: [
    "# Abel-Dirichlet II; Leibniz criterion; Exercise",
    "[thm] Abel-Dirichlet I (continued): Then $\\sum_n a_n \\cdot b_n$ is convergent.",
    "[thm] Abel-Dirichlet II: Let $(a_n)_n \\subseteq \\mathbb{R}$ and $(b_n)_n \\subseteq \\mathbb{R}$ such that:",
    "| i) $(a_n)_n$ is monotonic and bounded;",
    "| ii) $\\sum_n b_n$ is convergent.",
    "| Then $\\sum_n a_n \\cdot b_n$ is convergent.",
    "[thm] 2) Leibniz criterion: Let $(a_n)_n \\subseteq [0, \\infty)$ be such that $(a_n)_n$ is decreasing and $\\lim\\limits_{n\\to\\infty} a_n = 0$. Then $\\sum_n (-1)^n a_n$ is convergent.",
    "[ex] Exercise: Study the convergence of the series",
    "| $$ \\sum_{n=1}^{\\infty} \\frac{1 \\cdot 4 \\cdot 7 \\cdots (3n+1)}{3 \\cdot 6 \\cdot 9 \\cdots (3n)} \\cdot \\frac{1}{2^n}. $$"
  ],
  16: [
    "# Exercise solution (ratio criterion); Exercise on $(-1)^n/n$",
    "[sol] $x_n = \\dfrac{1 \\cdot 4 \\cdot 7 \\cdots (3n+1)}{3 \\cdot 6 \\cdot 9 \\cdots (3n)} \\cdot \\dfrac{1}{2^n}$ $\\forall n \\in \\mathbb{N}^{\\ast}$.",
    "| $$ \\begin{aligned} \\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} &= \\lim_{n\\to\\infty} \\frac{1 \\cdot 4 \\cdots (3n+1)\\,[3(n+1)+1]}{3 \\cdot 6 \\cdots (3n)\\,[3(n+1)]} \\cdot \\frac{1}{2^{n+1}} \\cdot \\frac{3 \\cdot 6 \\cdots (3n)}{1 \\cdot 4 \\cdots (3n+1)} \\cdot \\frac{2^n}{1} \\\\ &= \\lim_{n\\to\\infty} \\left( \\frac{3n+4}{3n+3} \\cdot \\frac{1}{2} \\right) = \\frac{1}{2} < 1 \\end{aligned} $$",
    "| According to the Ratio Criterion, $\\sum_n x_n$ is convergent. $\\blacksquare$",
    "[ex] Exercise: Let $x_n = \\dfrac{(-1)^n}{n}$ $\\forall n \\in \\mathbb{N}^{\\ast}$. Show that:",
    "| a) $\\sum\\limits_{n=1}^{\\infty} x_n$ is convergent;",
    "| b) $\\sum\\limits_{n=1}^{\\infty} |x_n|$ is divergent."
  ],
  17: [
    "# Solution: the alternating harmonic series",
    "[sol] a) Let $a_n = \\dfrac{1}{n}$ $\\forall n \\in \\mathbb{N}^{\\ast}$. Then",
    "| - $(a_n)_n \\subseteq [0, \\infty)$,",
    "| - $(a_n)_n$ is decreasing,",
    "| - $\\lim\\limits_{n\\to\\infty} a_n = 0$,",
    "| so by the Leibniz criterion $\\sum\\limits_{n=1}^{\\infty} x_n = \\sum\\limits_{n=1}^{\\infty} (-1)^n a_n$ is convergent. $\\blacksquare$",
    "[sol] b) $\\sum\\limits_{n=1}^{\\infty} |x_n| = \\sum\\limits_{n=1}^{\\infty} \\frac{1}{n}$ is divergent (generalised harmonic series with $\\alpha = 1$). $\\blacksquare$",
    "~ Corrected: the notes write $\\sum \\frac{1}{\\infty}$ by a slip; the term is $\\frac{1}{n}$."
  ]
}
});
