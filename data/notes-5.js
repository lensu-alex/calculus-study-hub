// Plain-language explanations for Seminars 1-4 (writer 5).
// "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
s1: {
  1: [
    "**Method: the $\\varepsilon$-definition of a limit.** We must prove $\\frac{1}{n} \\to 0$ using nothing but the definition.",
    "Notation: $\\forall$ means \"for all\", $\\exists$ \"there exists\", s.t. \"such that\", $\\iff$ \"if and only if\". $\\mathbb{N}^\\ast = \\{1, 2, 3, \\dots\\}$ (natural numbers without 0). $[t]$ is the **integer part** of $t$ (the largest integer $\\le t$), e.g. $[3.7] = 3$.",
    "! $\\lim_{n\\to\\infty} x_n = l \\iff \\forall \\varepsilon > 0,\\ \\exists n_\\varepsilon \\in \\mathbb{N}$ s.t. $\\forall n \\ge n_\\varepsilon$: $|x_n - l| < \\varepsilon$. In words: however small a tolerance $\\varepsilon$ you pick, from some index on all terms are within $\\varepsilon$ of $l$.",
    "Step by step:",
    "- Fix any $\\varepsilon > 0$.",
    "- Work backwards from what we want: $|\\frac{1}{n} - 0| < \\varepsilon \\iff \\frac{1}{n} < \\varepsilon \\iff n > \\frac{1}{\\varepsilon}$.",
    "- So we need an index bigger than $\\frac{1}{\\varepsilon}$. Take $n_\\varepsilon = [\\frac{1}{\\varepsilon}] + 1$; it is a natural number and $n_\\varepsilon > \\frac{1}{\\varepsilon}$.",
    "- Then every $n \\ge n_\\varepsilon$ also satisfies $n > \\frac{1}{\\varepsilon}$, i.e. $|x_n - 0| < \\varepsilon$. Done.",
    "Example: $\\varepsilon = 0.03$ gives $\\frac{1}{\\varepsilon} = 33.3$, $n_\\varepsilon = 34$; indeed $\\frac{1}{34} \\approx 0.029 < 0.03$."
  ],
  2: [
    "**Ratio criterion for sequences** (for terms that are all strictly positive). It decides where $x_n$ goes by looking at the ratio of consecutive terms.",
    "! If $x_n > 0$ and $\\frac{x_{n+1}}{x_n} \\to l$: $l < 1 \\Rightarrow x_n \\to 0$; $l > 1 \\Rightarrow x_n \\to \\infty$; $l = 1$: no conclusion, use another method.",
    "\"not.\" over the equals sign means \"we denote it by\". $[0,\\infty]$ is $[0,\\infty)$ with the value $\\infty$ added, because the ratio may also go to infinity.",
    "Intuition: if each term is about $l$ times the previous one, the sequence behaves like $l^n$.",
    "Exercise: $\\lim n a^n$ for $a > 0$. Set $x_n = n a^n$ and form $\\frac{x_{n+1}}{x_n} = \\frac{(n+1)a^{n+1}}{n a^n}$; the powers of $a$ cancel to a single $a$ (continued on the next page)."
  ],
  3: [
    "Continues the computation: $\\frac{x_{n+1}}{x_n} = \\frac{n+1}{n} \\cdot a \\to a$, since $\\frac{n+1}{n} \\to 1$.",
    "Apply the criterion with $l = a$:",
    "- $a \\in (0,1)$: $n a^n \\to 0$ (the exponential decay beats the factor $n$).",
    "- $a > 1$: $n a^n \\to \\infty$.",
    "- $a = 1$: the criterion is silent, so plug in $a = 1$ directly: $x_n = n \\cdot 1^n = n \\to +\\infty$.",
    "! When a criterion \"does not decide\", substitute the boundary value and compute by hand. This pattern repeats in every seminar."
  ],
  4: [
    "Summary of the last exercise: $\\lim n a^n = 0$ for $a \\in (0,1)$ and $= \\infty$ for $a \\in [1,\\infty)$ (the value $a = 1$ joins the $\\infty$ case).",
    "**Root criterion for sequences** ($x_n \\ge 0$): look at $\\sqrt[n]{x_n}$ instead of the ratio.",
    "! If $x_n \\ge 0$ and $\\sqrt[n]{x_n} \\to l$: $l < 1 \\Rightarrow x_n \\to 0$; $l > 1 \\Rightarrow x_n \\to +\\infty$; $l = 1$: undecided.",
    "It is the natural tool when $x_n$ is something raised to the power $n$, because the $n$-th root simply removes the power.",
    "New exercise: $\\lim \\left(\\frac{a n^2 + 5n + 3}{b n^2 + 3n + 2}\\right)^n$ with $a, b > 0$."
  ],
  5: [
    "**Method: root criterion.** $\\sqrt[n]{x_n} = \\frac{a n^2 + 5n + 3}{b n^2 + 3n + 2} \\to \\frac{a}{b}$ (ratio of the leading coefficients, since numerator and denominator have the same degree).",
    "- $a < b$: limit $0$. $a > b$: limit $\\infty$.",
    "- $a = b$: undecided. Then the base tends to 1 and the exponent to $\\infty$, the indeterminate form $1^\\infty$.",
    "Trick for $1^\\infty$: write the base as $1 + (\\text{something} \\to 0)$. Here add and subtract in the numerator: $a n^2 + 5n + 3 = (a n^2 + 3n + 2) + (2n + 1)$, so the base is $1 + \\frac{2n+1}{a n^2 + 3n + 2}$ (continued on the next page)."
  ],
  6: [
    "Finishing the $1^\\infty$ case. Raise $(1 + u_n)$ to $\\frac{1}{u_n}$ and compensate in the outer exponent: $(1 + u_n)^n = \\left[(1+u_n)^{1/u_n}\\right]^{u_n \\cdot n}$.",
    "! If $u_n \\to 0$ ($u_n \\ne 0$), then $(1 + u_n)^{1/u_n} \\to e$. So $(1+u_n)^{v_n} \\to e^{\\lim u_n v_n}$ when $u_n \\to 0$ and $u_n v_n$ has a limit.",
    "Here $u_n \\cdot n = \\frac{2n^2 + n}{a n^2 + 3n + 2} \\to \\frac{2}{a}$, so the limit is $e^{2/a}$. Final answer: $0$ if $a < b$, $\\infty$ if $a > b$, $e^{2/a}$ if $a = b$.",
    "**Proposition (ratio implies root).**",
    "! If $x_n > 0$ and $\\frac{x_{n+1}}{x_n} \\to l$, then also $\\sqrt[n]{x_n} \\to l$. Use it to compute $n$-th roots via an easier ratio.",
    "Exercise $\\lim \\sqrt[n]{n}$: take $x_n = n$; $\\frac{n+1}{n} \\to 1$, hence $\\sqrt[n]{n} \\to 1$. (Check: $\\sqrt[100]{100} \\approx 1.047$.)"
  ],
  7: [
    "**Cauchy sequences.** Two statements: Exc 1 (not solved in the notes) asks to show $x_n = \\frac{1}{2^2} + \\frac{2}{3^2} + \\dots + \\frac{n}{(n+1)^2}$ is not Cauchy; Exc 2 asks to show $x_n = \\sum_{k=1}^{n} \\frac{\\operatorname{arctg} k}{2^k}$ is Cauchy. In the notes the second term of Exc 1 is written $\\frac{1}{3^2}$; by the general term $\\frac{k}{(k+1)^2}$ it should be $\\frac{2}{3^2}$.",
    "Hint for Exc 1: each term $\\frac{k}{(k+1)^2} \\ge \\frac{1}{4k}$, so $x_{2n} - x_n \\ge \\frac{n}{4 \\cdot 2n} = \\frac{1}{8}$, which never gets small.",
    "$\\operatorname{arctg}$ is the inverse tangent ($\\arctan$); key fact: $0 < \\operatorname{arctg} k < \\frac{\\pi}{2}$. $\\sum_{k=1}^{n}$ means \"add the terms for $k = 1, \\dots, n$\".",
    "Start of the proof (method: bound $|x_m - x_n|$ for $m > n$): the first $n$ terms cancel, leaving only $\\frac{\\operatorname{arctg}(n+1)}{2^{n+1}} + \\dots + \\frac{\\operatorname{arctg} m}{2^m}$. Then use $|a + b| \\le |a| + |b|$ (triangle inequality). In the notes the second term is written $\\frac{\\operatorname{arctg} 2}{2}$; it should be $\\frac{\\operatorname{arctg} 2}{2^2}$."
  ],
  8: [
    "Continues the bound. Replace every $\\operatorname{arctg}$ by its upper bound $\\frac{\\pi}{2}$, then sum the geometric progression $\\frac{1}{2^{n+1}} + \\dots + \\frac{1}{2^m}$ (first term $\\frac{1}{2^{n+1}}$, ratio $\\frac12$, $m-n$ terms):",
    "$$\\frac{1}{2^{n+1}} \\cdot \\frac{1 - (1/2)^{m-n}}{1 - 1/2} \\le \\frac{1}{2^{n+1}} \\cdot 2$$",
    "So $|x_m - x_n| < \\frac{\\pi}{2^{n+1}}$ $(\\ast)$, a bound that depends only on the smaller index $n$.",
    "! $(x_n)$ is **Cauchy** $\\iff \\forall \\varepsilon > 0\\ \\exists n_\\varepsilon$ s.t. $\\forall m, n \\ge n_\\varepsilon$: $|x_m - x_n| < \\varepsilon$. Terms get arbitrarily close to *each other*. In $\\mathbb{R}$, Cauchy $\\iff$ convergent.",
    "Because of symmetry we may assume $m > n$."
  ],
  9: [
    "Conclusion. Since $\\frac{\\pi}{2^{n+1}} \\to 0$, for each $\\varepsilon > 0$ there is $n_\\varepsilon$ with $\\frac{\\pi}{2^{n+1}} < \\varepsilon$ for all $n \\ge n_\\varepsilon$. Then for $m > n \\ge n_\\varepsilon$: $|x_m - x_n| < \\frac{\\pi}{2^{n+1}} < \\varepsilon$. The case $m < n$ is the same with roles swapped (and $m = n$ is trivial).",
    "The notes write \"$n \\ge \\varepsilon$\" in the first line; it should be $n \\ge n_\\varepsilon$.",
    "! Standard method for \"show $\\sum_{k\\le n} c_k$ is Cauchy\": bound $|x_m - x_n|$ by a tail like $\\frac{C}{2^n}$ that tends to 0 and does not depend on $m$."
  ]
},
s2: {
  1: [
    "**lim sup and lim inf.** $\\overline{\\lim}\\, x_n$ (limit superior) is the largest limit point and $\\underline{\\lim}\\, x_n$ (limit inferior) the smallest. A **limit point** is the limit of some subsequence.",
    "! $\\lim x_n$ exists $\\iff \\overline{\\lim}\\, x_n = \\underline{\\lim}\\, x_n$ (and then all three are equal).",
    "**Method: split $n$ by residues.** The term has $(-1)^{n+1}$ (period 2) and $(-1)^{n(n+1)/2}$ (period 4), so look at $n = 4k, 4k+1, 4k+2, 4k+3$.",
    "- $n = 4k$: $(-1)^{4k+1} = -1$; exponent $\\frac{4k(4k+1)}{2} = 2k(4k+1)$ is even, so $+3$. $x_{4k} = 1 - 2 + 3 = 2$.",
    "- $n = 4k+1$: $(-1)^{4k+2} = +1$; exponent $(4k+1)(2k+1)$ is odd (product of odd numbers), so $-3$. $x_{4k+1} = 1 + 2 - 3 = 0$.",
    "Each subsequence is constant, so its limit is that constant."
  ],
  2: [
    "Continues with the other two residues.",
    "- $n = 4k+2$: $(-1)^{4k+3} = -1$; the exponent is $\\frac{(4k+2)(4k+3)}{2} = (2k+1)(4k+3)$, odd, so $-3$: $x_{4k+2} = 1 - 2 - 3 = -4$. The notes copy the wrong exponent here, $\\frac{(4k+3)(4k+4)}{2}$ (that one is even and belongs to the next case), but the value $-4$ is right.",
    "- $n = 4k+3$: $(-1)^{4k+4} = +1$; $\\frac{(4k+3)(4k+4)}{2} = (4k+3)(2k+2)$ is even, so $+3$: $x_{4k+3} = 6$.",
    "The four classes cover all of $\\mathbb{N}$ ($\\cup$ is union; $4\\mathbb{N}+1$ means numbers of the form $4k+1$), so the set of limit points is $L((x_n)_n) = \\{2, 0, -4, 6\\}$.",
    "Answer: $\\underline{\\lim}\\, x_n = -4$, $\\overline{\\lim}\\, x_n = 6$, they differ, so $\\nexists \\lim x_n$ ($\\nexists$ = \"does not exist\").",
    "! The subsequences you use must cover all indices; otherwise you might miss a limit point."
  ],
  3: [
    "Exercise 1b: $x_n = (1 + \\frac{1}{n})^n \\sin\\frac{n\\pi}{3}$. The first factor tends to $e \\approx 2.718$ along every subsequence, so only the sine matters. $\\sin\\frac{n\\pi}{3}$ depends on $n$ mod 3 (and on parity), so split by $3k, 3k+1, 3k+2$.",
    "- $n = 3k$: $\\sin(k\\pi) = 0$, so $x_{3k} \\to e \\cdot 0 = 0$.",
    "- $n = 3k+1$: use $\\sin(a + b) = \\sin a \\cos b + \\sin b \\cos a$ with $a = k\\pi$, $b = \\frac{\\pi}{3}$. Since $\\sin k\\pi = 0$ and $\\cos k\\pi = (-1)^k$: $\\sin(k\\pi + \\frac{\\pi}{3}) = (-1)^k \\frac{\\sqrt{3}}{2}$.",
    "- The sign $(-1)^k$ still alternates, so split again: $k = 2t$ gives $n = 6t+1$ and $x_{6t+1} \\to e\\frac{\\sqrt{3}}{2}$."
  ],
  4: [
    "Continues the case analysis.",
    "- $k = 2t+1$ ($n = 6t+4$): sign $-1$, so $x_{6t+4} \\to -e\\frac{\\sqrt{3}}{2}$.",
    "- $n = 3k+2$: $\\sin(k\\pi + \\frac{2\\pi}{3}) = (-1)^k \\sin\\frac{2\\pi}{3} = (-1)^k\\frac{\\sqrt{3}}{2}$. Then $k = 2t$ ($n = 6t+2$) gives $e\\frac{\\sqrt{3}}{2}$ and $k = 2t+1$ ($n = 6t+5$) gives $-e\\frac{\\sqrt{3}}{2}$.",
    "Remaining case: $n = 6t+3$ belongs to the $3k$ family (limit 0).",
    "! Values to know: $\\sin\\frac{\\pi}{3} = \\sin\\frac{2\\pi}{3} = \\frac{\\sqrt{3}}{2}$, $\\cos k\\pi = (-1)^k$, $\\sin k\\pi = 0$."
  ],
  5: [
    "Result of 1b: residues mod 6 cover $\\mathbb{N}^\\ast$, so $L = \\{-\\frac{\\sqrt3}{2}e, 0, \\frac{\\sqrt3}{2}e\\}$, $\\underline{\\lim} = -\\frac{\\sqrt3}{2}e$, $\\overline{\\lim} = \\frac{\\sqrt3}{2}e$; they differ, so no limit.",
    "Exercise 1c: $x_n = \\frac{n \\cos\\frac{n\\pi}{2}}{n^2+1}$. **Method: squeeze (sandwich) criterion.**",
    "- Since $-1 \\le \\cos \\le 1$ and $\\frac{n}{n^2+1} > 0$: $-\\frac{n}{n^2+1} \\le x_n \\le \\frac{n}{n^2+1}$.",
    "- Both bounds tend to 0 (degree 1 over degree 2).",
    "! Squeeze criterion: if $a_n \\le x_n \\le b_n$ and $a_n, b_n \\to l$, then $x_n \\to l$. Typical use: bounded factor ($\\sin$, $\\cos$, $(-1)^n$) times something that goes to 0."
  ],
  6: [
    "Conclusion of 1c: $x_n \\to 0$, so here $\\overline{\\lim} = \\underline{\\lim} = \\lim = 0$.",
    "Exercise 2: sum of $\\sum_{n\\ge1} \\frac{n}{(n+1)!}$. **Method: telescoping partial sums.**",
    "! A series $\\sum x_n$ converges to $S$ when its partial sums $s_n = x_1 + \\dots + x_n$ tend to $S$.",
    "- Trick: $k = (k+1) - 1$, so $\\frac{k}{(k+1)!} = \\frac{k+1}{(k+1)!} - \\frac{1}{(k+1)!} = \\frac{1}{k!} - \\frac{1}{(k+1)!}$ (since $(k+1)! = (k+1) \\cdot k!$).",
    "- Adding for $k = 1..n$, the middle terms cancel: $s_n = \\frac{1}{1!} - \\frac{1}{(n+1)!}$.",
    "- $s_n \\to 1$. Check: $s_3 = \\frac12 + \\frac{2}{6} + \\frac{3}{24} = 0.958$, and $1 - \\frac{1}{24} = 0.958$."
  ],
  7: [
    "So $\\sum x_n = 1$, a real number, which is exactly what \"convergent\" means.",
    "Exercise 3 lists four series whose **nature** (convergent or divergent) we must find; (b) and (c) depend on a parameter $a > 0$. Solutions follow on the next pages.",
    "! Reference series: the **geometric** series $\\sum q^n$ converges iff $|q| < 1$; the **generalised harmonic** series $\\sum \\frac{1}{n^\\alpha}$ converges iff $\\alpha > 1$."
  ],
  8: [
    "3a, **method: comparison criterion with inequalities.** $\\sqrt{n-1} < \\sqrt{n}$, so $x_n < y_n = \\frac{\\sqrt{n}}{n^2} = n^{-3/2}$.",
    "$\\sum n^{-3/2}$ converges ($\\alpha = \\frac32 > 1$), so the smaller series converges too. (For $n = 1$, $x_1 = 0$, so $x_n < y_n$ is really $\\le$; this does not matter.)",
    "! Comparison (inequalities): if $0 \\le x_n \\le y_n$, then $\\sum y_n$ conv. $\\Rightarrow \\sum x_n$ conv., and $\\sum x_n$ div. $\\Rightarrow \\sum y_n$ div.",
    "3b, **method: root criterion for series.** $\\sqrt[n]{x_n} = \\frac{a}{(\\sqrt[n]{n})^{1/n}} = \\frac{a}{n^{1/n^2}} \\to a$, because $n^{1/n^2} \\to 1$.",
    "! Root criterion (series, $x_n \\ge 0$): $\\sqrt[n]{x_n} \\to l$; $l < 1$ conv., $l > 1$ div., $l = 1$ undecided."
  ],
  9: [
    "3b cases: $a < 1$ convergent, $a > 1$ divergent.",
    "$a = 1$: $x_n = \\frac{1}{\\sqrt[n]{n}} \\to 1$ (we saw $\\sqrt[n]{n} \\to 1$ in Seminar 1).",
    "! **Sufficient criterion of divergence** (term test): if $x_n \\not\\to 0$, then $\\sum x_n$ diverges. (The converse is false: $\\frac1n \\to 0$ but $\\sum \\frac1n$ diverges.)",
    "Answer: convergent for $a \\in (0,1)$, divergent for $a \\in [1,\\infty)$."
  ],
  10: [
    "3c, **method: root criterion.** The $n$-th root cancels the power $n$: $\\sqrt[n]{x_n} = \\frac{a n^2 + 3n + 2}{2n^2 + n + 1} \\to \\frac{a}{2}$.",
    "- $a \\in (0,2)$: convergent. $a \\in (2,\\infty)$: divergent.",
    "- $a = 2$: undecided; compute $\\lim x_n$ directly (next page)."
  ],
  11: [
    "3c with $a = 2$: write the base as $1 + \\frac{2n+1}{2n^2+n+1}$ and use $(1+u_n)^{1/u_n} \\to e$, as in Seminar 1. The exponent becomes $\\frac{2n+1}{2n^2+n+1} \\cdot n = \\frac{2n^2+n}{2n^2+n+1} \\to 1$, so $x_n \\to e$.",
    "The notes write $2n^2+1$ in the numerator on the second line; it should be $2n^2+n$ (copied from the line above). The limit is 1 either way, and they write $e^{2/2} = e$.",
    "Since $x_n \\to e \\ne 0$, the **term test** gives divergence. Answer: convergent for $a \\in (0,2)$, divergent for $a \\ge 2$.",
    "3d starts: compare $x_n = \\frac{\\sqrt{n^2+1}}{\\sqrt{n^3+1}}$ with $y_n = \\frac{\\sqrt{n^2}}{\\sqrt{n^3}}$ (keep only the leading powers)."
  ],
  12: [
    "3d, **method: comparison criterion with limits.** $\\frac{x_n}{y_n} = \\sqrt{\\frac{n^5 + n^3}{n^5 + n^2}} \\to 1$, a finite positive number.",
    "! Comparison with limits: if $x_n, y_n > 0$ and $\\frac{x_n}{y_n} \\to l \\in (0,\\infty)$, then $\\sum x_n \\sim \\sum y_n$ (\"$\\sim$\" = same nature: both converge or both diverge).",
    "$\\sum y_n = \\sum \\frac{1}{\\sqrt{n}} = \\sum \\frac{1}{n^{1/2}}$ diverges ($\\alpha = \\frac12 \\le 1$), so $\\sum x_n$ diverges.",
    "Tip: to guess the comparison series, keep the highest power in numerator and denominator: $\\frac{n}{n^{3/2}} = n^{-1/2}$."
  ]
},
s3: {
  1: [
    "1a, **method: L'Hôpital's rule.** At $x = 0$ both $1 - \\cos x$ and $x^2$ are 0 (form $\\frac{0}{0}$), so differentiate top and bottom: $\\frac{\\sin x}{2x} \\to \\frac12$ because $\\frac{\\sin x}{x} \\to 1$.",
    "! L'Hôpital: if $\\frac{f}{g}$ is of the form $\\frac00$ or $\\frac{\\infty}{\\infty}$ and $\\frac{f'}{g'}$ has a limit, then $\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$.",
    "1b was not copied (\"Check Ioana's notes, I was at the board\"). Here is the standard solution of $\\sum (1 - \\cos\\frac1n) x^n$, $x > 0$:",
    "- Ratio criterion: $\\frac{x_{n+1}}{x_n} = \\frac{1 - \\cos\\frac{1}{n+1}}{1 - \\cos\\frac1n} \\cdot x \\to x$ (by 1a both factors behave like $\\frac{1}{2n^2}$ and $\\frac{1}{2(n+1)^2}$). So $x < 1$ conv., $x > 1$ div.",
    "- $x = 1$: by 1a, $\\frac{1 - \\cos\\frac1n}{1/n^2} \\to \\frac12$, so limit comparison with $\\sum \\frac{1}{n^2}$ gives convergence.",
    "- Answer: convergent for $x \\in (0,1]$, divergent for $x > 1$."
  ],
  2: [
    "2a, **method: comparison with a geometric series.** $2^n + 3^n > 3^n$, so $x_n = \\frac{1}{2^n + 3^n} < \\frac{1}{3^n} = (\\frac13)^n$.",
    "$\\sum (\\frac13)^n$ is geometric with ratio $q = \\frac13 < 1$, hence convergent; by comparison $\\sum x_n$ converges. (\"we denote\" in the notes means \"we deduce\".)",
    "! Dropping a positive term from a denominator makes the fraction bigger: a quick way to get an upper bound."
  ],
  3: [
    "2b: the general term has a product with a pattern, $7 \\cdot 13 \\cdot 19 \\cdots (6n+1)$ (step 6) over $8 \\cdot 13 \\cdot 18 \\cdots (5n+3)$ (step 5), times $x^n$. **Method: ratio criterion for series.**",
    "! Ratio criterion (series, $x_n > 0$): $\\frac{x_{n+1}}{x_n} \\to l$; $l < 1$ conv., $l > 1$ div., $l = 1$ undecided.",
    "For such products the ratio is easy: $x_{n+1}$ has exactly one extra factor on top, $6(n+1)+1 = 6n+7$, and one on the bottom, $5(n+1)+3 = 5n+8$; everything else cancels (the coloured strike-throughs). So $\\frac{x_{n+1}}{x_n} = \\frac{6n+7}{5n+8} \\cdot x \\to \\frac{6x}{5}$."
  ],
  4: [
    "Cases from the ratio criterion: $x \\in (0, \\frac56)$ convergent, $x > \\frac56$ divergent, $x = \\frac56$ undecided. (The notes write \"$x_n$ is conv.\" meaning the series $\\sum x_n$.)",
    "For $x = \\frac56$ use the finer **Raabe-Duhamel criterion**:",
    "! Raabe-Duhamel: if $x_n > 0$ and $n\\left(\\frac{x_n}{x_{n+1}} - 1\\right) \\to l$, then $l > 1 \\Rightarrow$ conv., $l < 1 \\Rightarrow$ div., $l = 1$ undecided. Note the ratio is upside down compared to the ratio test.",
    "Use it exactly when the ratio test gives 1, typically for products like this one."
  ],
  5: [
    "Raabe-Duhamel computation: $\\frac{x_n}{x_{n+1}} = \\frac{5n+8}{6n+7} \\cdot \\frac65 = \\frac{30n + 48}{30n + 35}$.",
    "Then $\\frac{30n+48}{30n+35} - 1 = \\frac{13}{30n+35}$ and $n \\cdot \\frac{13}{30n+35} \\to \\frac{13}{30}$. The notes write $30n + 45$ in the denominator; it should be $30n + 35$. The limit $\\frac{13}{30}$ is unaffected.",
    "$\\frac{13}{30} < 1$, so the series diverges at $x = \\frac56$.",
    "Answer 2b: convergent for $x \\in (0, \\frac56)$, divergent for $x \\ge \\frac56$."
  ],
  6: [
    "2c: $\\sum_{n\\ge2} \\frac{1}{n \\ln n}$. **Method: Cauchy condensation criterion.**",
    "! Condensation: if $(x_n)$ is positive and decreasing, then $\\sum x_n \\sim \\sum 2^n x_{2^n}$ (same nature).",
    "- $x_n$ decreases because $n \\ln n$ increases.",
    "- $2^n x_{2^n} = 2^n \\cdot \\frac{1}{2^n \\ln 2^n} = \\frac{1}{n \\ln 2}$, using $\\ln 2^n = n \\ln 2$.",
    "- $\\sum \\frac{1}{n \\ln 2} = \\frac{1}{\\ln 2} \\sum \\frac1n$ diverges (harmonic series, $\\alpha = 1$; a constant factor does not change the nature).",
    "Condensation is the tool for terms with $\\ln n$, because $\\ln 2^n = n \\ln 2$ turns logarithms into plain powers."
  ],
  7: [
    "So $\\sum \\frac{1}{n \\ln n}$ diverges (even though it is only slightly bigger than $\\sum \\frac1n$ divided by a slowly growing $\\ln n$).",
    "2d: $\\sum \\frac{a^n + n}{3^n + n^3}$, $a > 0$. **Method: split into two series.** $x_n = y_n + z_n$ with $y_n = \\frac{a^n}{3^n + n^3}$, $z_n = \\frac{n}{3^n + n^3}$.",
    "First $\\sum z_n$, by comparison with inequalities: dropping $3^n$ from the denominator, $z_n \\le \\frac{n}{n^3} = \\frac{1}{n^2} = t_n$."
  ],
  8: [
    "$\\sum \\frac{1}{n^2}$ converges, so $\\sum z_n$ converges.",
    "! convergent + convergent = convergent; convergent + divergent = divergent. So when $\\sum z_n$ converges, $\\sum x_n = \\sum (y_n + z_n)$ has the same nature as $\\sum y_n$.",
    "Now $\\sum y_n$, by **comparison with limits** against $p_n = \\frac{a^n}{3^n}$: $\\frac{y_n}{p_n} = \\frac{3^n}{3^n + n^3} = \\frac{1}{1 + n^3/3^n}$.",
    "$\\frac{n^3}{3^n} \\to 0$ by the ratio criterion for sequences (Seminar 1): ratio $\\frac{(n+1)^3}{n^3} \\cdot \\frac13 \\to \\frac13 < 1$."
  ],
  9: [
    "So $\\frac{y_n}{p_n} \\to 1 \\in (0,\\infty)$ and $\\sum y_n \\sim \\sum (\\frac{a}{3})^n$, a geometric series with $q = \\frac{a}{3}$.",
    "Answer 2d: convergent for $a \\in (0,3)$, divergent for $a \\in [3,\\infty)$.",
    "2e: $\\sum \\frac{\\sin\\frac{1}{n(n+1)}}{\\cos\\frac1n \\cos\\frac{1}{n+1}}$. **Method: telescoping.** Key observation: $\\frac{1}{n(n+1)} = \\frac1n - \\frac{1}{n+1}$, so the numerator is $\\sin(\\frac1n - \\frac{1}{n+1})$."
  ],
  10: [
    "Expand with $\\sin(a - b) = \\sin a \\cos b - \\sin b \\cos a$ and divide each piece by $\\cos a \\cos b$: $x_n = \\operatorname{tg}\\frac1n - \\operatorname{tg}\\frac{1}{n+1}$ ($\\operatorname{tg}$ = tangent, $\\tan$).",
    "Partial sums telescope: $s_n = \\operatorname{tg} 1 - \\operatorname{tg}\\frac{1}{n+1} \\to \\operatorname{tg} 1 - \\operatorname{tg} 0 = \\operatorname{tg} 1 \\approx 1.557$.",
    "So the series converges and its sum is $\\operatorname{tg} 1$.",
    "! When the term looks like $f(n) - f(n+1)$, the sum is $f(1) - \\lim f(n)$."
  ],
  11: [
    "2f: $\\sum \\frac{\\sin\\frac{1}{\\sqrt n}}{\\cos\\frac1n \\cos\\frac{1}{n+1}}$. **Method: comparison with limits** against $y_n = \\frac{1}{\\sqrt n}$.",
    "- First check positivity (needed for comparison tests): all arguments lie in $(0,1] \\subset (0,\\frac{\\pi}{2})$, where $\\sin$ and $\\cos$ are positive. (The notes write $[0,1]$; the arguments are never 0, but it makes no difference.)",
    "- $\\frac{x_n}{y_n} = \\frac{\\sin(1/\\sqrt n)}{1/\\sqrt n} \\cdot \\frac{1}{\\cos\\frac1n \\cos\\frac{1}{n+1}} \\to 1 \\cdot \\frac{1}{1 \\cdot 1} = 1$.",
    "! $\\lim_{x\\to0} \\frac{\\sin x}{x} = 1$, so $\\sin u_n$ behaves like $u_n$ when $u_n \\to 0$. Likewise $\\operatorname{tg} u_n \\approx u_n$ and $1 - \\cos u_n \\approx \\frac{u_n^2}{2}$."
  ],
  12: [
    "Conclusion of 2f: $\\sum x_n \\sim \\sum \\frac{1}{n^{1/2}}$, which diverges ($\\alpha = \\frac12 \\le 1$). So the series diverges.",
    "Compare with 2e: same denominator, but $\\sin\\frac{1}{n(n+1)} \\approx \\frac{1}{n^2}$ is small enough to converge, while $\\sin\\frac{1}{\\sqrt n} \\approx \\frac{1}{\\sqrt n}$ is not."
  ]
},
s4: {
  1: [
    "1a: $\\sum \\frac{x^n}{n\\sqrt{n+1}}$, $x > 0$. The sum index is written $x = 1$ in the notes; it should be $n = 1$. **Method: ratio criterion for series.**",
    "- $\\frac{x_{n+1}}{x_n} = \\frac{n\\sqrt{n+1}}{(n+1)\\sqrt{n+2}} \\cdot x$; both $\\frac{n}{n+1}$ and $\\sqrt{\\frac{n+1}{n+2}}$ tend to 1, so the limit is $x$.",
    "- $x \\in (0,1)$: convergent."
  ],
  2: [
    "- $x > 1$: divergent. $x = 1$: the ratio test is undecided.",
    "For $x = 1$, **comparison with limits** against $y_n = \\frac{1}{n\\sqrt n} = \\frac{1}{n^{3/2}}$: $\\frac{x_n}{y_n} = \\sqrt{\\frac{n}{n+1}} \\to 1$, and $\\sum n^{-3/2}$ converges ($\\alpha = \\frac32 > 1$). So it converges.",
    "Answer 1a: convergent for $x \\in (0,1]$, divergent for $x > 1$.",
    "! Pattern for $\\sum c_n x^n$ with $x > 0$: ratio (or root) test gives a threshold for $x$; at the threshold, compare $c_n$ with a harmonic series."
  ],
  3: [
    "1b: $\\sum \\frac{x^n}{n^2}$, $x \\in (-1,1)$. Terms can be negative, so first look at absolute values. **Method: absolute convergence.**",
    "- $|x_n| = \\frac{|x|^n}{n^2} < \\frac{1}{n^2}$ since $|x| < 1$. By comparison, $\\sum |x_n|$ converges.",
    "! If $\\sum |x_n|$ converges, then $\\sum x_n$ converges (it is **absolutely convergent**). The converse fails, e.g. $\\sum \\frac{(-1)^n}{n}$.",
    "(The same argument works for $x = \\pm1$ too, since $|x_n| = \\frac{1}{n^2}$.)"
  ],
  4: [
    "1c: $\\sum \\frac{\\cos(nx)}{n^\\lambda}$, $x \\in \\mathbb{R}$, $\\lambda > 0$. Signs change irregularly and $\\sum \\frac{1}{n^\\lambda}$ may diverge, so absolute convergence does not help. **Method: Abel-Dirichlet criterion (I).**",
    "! Abel-Dirichlet (I) (Dirichlet's test): if $(a_n)$ is decreasing with $a_n \\to 0$ and the partial sums of $\\sum b_n$ are bounded ($|b_1 + \\dots + b_n| \\le M$ for all $n$), then $\\sum a_n b_n$ converges.",
    "Here $a_n = \\frac{1}{n^\\lambda}$ (decreasing to 0 since $\\lambda > 0$) and $b_n = \\cos(nx)$. The remaining work is to find $M$; it may depend on $x$ but not on $n$."
  ],
  5: [
    "To add $\\cos x + \\cos 2x + \\dots + \\cos nx$, pass to complex numbers. Let $z = \\cos x + i\\sin x$ ($i^2 = -1$).",
    "! **De Moivre's formula:** $(\\cos x + i \\sin x)^n = \\cos(nx) + i \\sin(nx)$.",
    "- So $\\cos(kx)$ is the real part ($\\mathrm{Re}$) of $z^k$, and $b_1 + \\dots + b_n = \\mathrm{Re}(z + z^2 + \\dots + z^n)$.",
    "- If $z \\ne 1$, i.e. $x \\ne 2k\\pi$ ($\\mathbb{R} \\setminus A$ means \"real numbers not in $A$\", $\\mathbb{Z}$ the integers), the geometric sum is $\\frac{z^{n+1} - z}{z - 1}$.",
    "- Substitute $z^{n+1} = \\cos(n+1)x + i \\sin(n+1)x$."
  ],
  6: [
    "Group real and imaginary parts, then use the sum-to-product and double-angle formulas:",
    "- $\\cos A - \\cos B = -2\\sin\\frac{A+B}{2}\\sin\\frac{A-B}{2}$, $\\sin A - \\sin B = 2\\cos\\frac{A+B}{2}\\sin\\frac{A-B}{2}$ (with $A = (n+1)x$, $B = x$).",
    "- $\\cos x - 1 = -2\\sin^2\\frac x2$, $\\sin x = 2\\sin\\frac x2 \\cos\\frac x2$.",
    "Cancel the 2's and factor $-i$ from both top and bottom (the blue \"$-i$\" note), using $\\sin\\theta - i\\cos\\theta = -i(\\cos\\theta + i\\sin\\theta)$. The result is $\\frac{\\sin\\frac{nx}{2}}{\\sin\\frac x2} \\cdot \\frac{(\\cos\\frac x2 + i\\sin\\frac x2)^{n+2}}{\\cos\\frac x2 + i\\sin\\frac x2}$, which by De Moivre simplifies to the power $n+1$ (the red correction)."
  ],
  7: [
    "So $z + \\dots + z^n = \\frac{\\sin\\frac{nx}{2}}{\\sin\\frac x2}\\left(\\cos\\frac{(n+1)x}{2} + i \\sin\\frac{(n+1)x}{2}\\right)$, and taking the real part:",
    "$$\\cos x + \\cos 2x + \\dots + \\cos nx = \\frac{\\sin\\frac{nx}{2}\\cos\\frac{(n+1)x}{2}}{\\sin\\frac x2}$$",
    "Since $|\\sin| \\le 1$ and $|\\cos| \\le 1$, the absolute value is at most $\\frac{1}{|\\sin\\frac x2|}$, a bound that does not depend on $n$.",
    "! Worth remembering: $\\left|\\sum_{k=1}^{n} \\cos(kx)\\right| \\le \\frac{1}{|\\sin\\frac x2|}$ and $\\left|\\sum_{k=1}^{n} \\sin(kx)\\right| \\le \\frac{1}{|\\sin\\frac x2|}$ for $x \\ne 2k\\pi$."
  ],
  8: [
    "With $M = \\frac{1}{|\\sin\\frac x2|}$, Abel-Dirichlet (I) gives convergence for every $\\lambda > 0$ and every $x \\ne 2k\\pi$.",
    "Separate case $x = 2k\\pi$: then $\\cos(nx) = 1$ and the series is $\\sum \\frac{1}{n^\\lambda}$, convergent for $\\lambda > 1$ and divergent for $\\lambda \\in (0,1]$.",
    "Answer 1c: converges if $x \\notin 2\\pi\\mathbb{Z}$ (any $\\lambda > 0$); if $x \\in 2\\pi\\mathbb{Z}$, converges iff $\\lambda > 1$.",
    "! Always check the values excluded during a proof (here $z = 1$) separately."
  ],
  9: [
    "1d: $\\sum \\frac{\\cos n \\cdot \\cos\\frac1n}{n}$. **Method: Abel-Dirichlet criterion (II)** (Abel's test). Split as $a_n = \\cos\\frac1n$ and $b_n = \\frac{\\cos n}{n}$.",
    "- $a_n$ is bounded (between $-1$ and $1$).",
    "- $a_n$ is monotone: $\\frac1n$ decreases inside $(0,1] \\subset (0,\\frac\\pi2)$, where $\\cos$ is decreasing, so $\\cos\\frac1n$ increases (decreasing applied to decreasing gives increasing). $x \\mapsto \\cos x$ means \"the function sending $x$ to $\\cos x$\"."
  ],
  10: [
    "- $\\sum b_n = \\sum \\frac{\\cos n}{n}$ converges: it is exercise 1c with $x = 1$ (not a multiple of $2\\pi$) and $\\lambda = 1$.",
    "! Abel-Dirichlet (II) (Abel's test): if $(a_n)$ is monotone and bounded and $\\sum b_n$ converges, then $\\sum a_n b_n$ converges.",
    "So 1d converges. Difference between the two versions: (I) needs $a_n \\to 0$ but only bounded partial sums of $b_n$; (II) needs only $a_n$ bounded monotone but a convergent $\\sum b_n$.",
    "1e: $\\sum \\frac{(-1)^n\\sqrt n + 1}{n}$. **Method: split** into $\\frac{(-1)^n \\sqrt n}{n} + \\frac1n$."
  ],
  11: [
    "- $\\sum z_n = \\sum \\frac1n$ diverges (harmonic).",
    "- $y_n = (-1)^n a_n$ with $a_n = \\frac{1}{\\sqrt n}$, decreasing to 0, so $\\sum y_n$ converges by the **Leibniz criterion**.",
    "! Leibniz criterion: if $a_n \\ge 0$ is decreasing and $a_n \\to 0$, then the alternating series $\\sum (-1)^n a_n$ converges.",
    "- convergent + divergent = divergent, so $\\sum x_n$ diverges.",
    "Small slips in the notes: $y_n$ is written $(-1)\\cdot\\frac{\\sqrt n}{n}$, it should be $(-1)^n\\frac{\\sqrt n}{n}$; and $\\frac{\\sqrt n}{n}$ is written $\\frac{2}{\\sqrt n}$, it should be $\\frac{1}{\\sqrt n}$."
  ],
  12: [
    "Exercise 2: prove that $d_1(x,y) = |x_1 - y_1| + \\dots + |x_n - y_n|$ (the \"taxicab\" or Manhattan distance) makes $\\mathbb{R}^n$ a **metric space**. The notes write $(\\mathbb{R}, d_1)$ in the statement and $x = \\{x_1, \\dots, x_n\\}$ with set braces; it means $(\\mathbb{R}^n, d_1)$ and the ordered tuple $(x_1, \\dots, x_n)$.",
    "! A **metric** $d$ on a set $X$ satisfies, for all $x,y,z$: (1) $d(x,y) \\ge 0$; (2) $d(x,y) = 0 \\iff x = y$; (3) $d(x,y) = d(y,x)$ (symmetry); (4) $d(x,z) \\le d(x,y) + d(y,z)$ (triangle inequality).",
    "- (1): a sum of absolute values is $\\ge 0$.",
    "- (2): a sum of non-negative numbers is 0 only if every term is 0, so $x_i = y_i$ for each $i \\in \\overline{1,n}$ (notation for $\\{1, 2, \\dots, n\\}$).",
    "Example in $\\mathbb{R}^2$: $d_1((1,2),(4,0)) = 3 + 2 = 5$."
  ],
  13: [
    "- (3) Symmetry: $|x_i - y_i| = |y_i - x_i|$ term by term.",
    "- (4) Triangle inequality: add and subtract $y_i$ inside, $|x_i - z_i| = |(x_i - y_i) + (y_i - z_i)| \\le |x_i - y_i| + |y_i - z_i|$, then sum over $i$.",
    "All four axioms hold, so $(\\mathbb{R}^n, d_1)$ is a metric space.",
    "! Standard trick for the triangle inequality: insert $\\pm y$ and use $|a + b| \\le |a| + |b|$ for real numbers."
  ]
}
});
