// Plain-language explanations for Course 1 (sequences) and Course 2 (series), writer 1.
// Lines: "text" paragraph, "- " bullet, "! " remember box, "    " monospace.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c1: {
  1: [
    "A **sequence of real numbers** is just a function that gives a real number for each index $n$. Instead of writing $f(n)$ we write $x_n$, and the whole sequence is $(x_n)_{n \\in A}$, or shortly $(x_n)_n$.",
    "- Symbols: $\\emptyset$ is the empty set, $\\subseteq$ \"is a subset of\", $\\exists$ \"there exists\", $\\forall$ \"for all\", $\\in$ \"belongs to\". $\\mathbb{N} = \\{0,1,2,\\dots\\}$ and $\\mathbb{N}^{\\ast} = \\{1,2,3,\\dots\\}$ (naturals without 0).",
    "- The index set $A$ is a nonempty **countable** subset of $\\mathbb{N}$: it can be put in a bijection (one-to-one and onto correspondence) with $\\mathbb{N}$. In this course countable means infinite, so a sequence never ends.",
    "- In practice $A = \\mathbb{N}$ (start at $x_0$) or $A = \\mathbb{N}^{\\ast}$ (start at $x_1$).",
    "Example: $x_n = \\frac{1}{n}$, $n \\geq 1$, is the sequence $1, \\frac{1}{2}, \\frac{1}{3}, \\dots$",
    "! A sequence is a function $f: A \\to \\mathbb{R}$ with $A \\subseteq \\mathbb{N}$ infinite; $x_n = f(n)$."
  ],
  2: [
    "The key definition of the course: what it means that $x_n$ **tends to** $l$.",
    "$\\lim_{n\\to\\infty} x_n = l$ means: whatever small tolerance $\\varepsilon > 0$ you choose, from some index $n_\\varepsilon$ on, every term is within $\\varepsilon$ of $l$.",
    "The chain of $\\iff$ (\"if and only if\", equivalent statements) just unpacks the absolute value: $|x_n - l| < \\varepsilon$ means $x_n$ lies in the open interval $(l - \\varepsilon, l + \\varepsilon)$, as in the drawing.",
    "Example: $x_n = \\frac{1}{n}$, $l = 0$, $\\varepsilon = 0.01$. Then $|x_n - 0| = \\frac{1}{n} < 0.01$ as soon as $n > 100$, so $n_\\varepsilon = 101$ works.",
    "! $\\lim x_n = l \\iff \\forall \\varepsilon > 0,\\ \\exists\\, n_\\varepsilon \\in \\mathbb{N},\\ \\forall n \\geq n_\\varepsilon: |x_n - l| < \\varepsilon$."
  ],
  3: [
    "Limits can also be infinite. $\\lim x_n = +\\infty$ means: for every bound $\\varepsilon > 0$ (think of it as a big number), from some index on all terms are **bigger** than $\\varepsilon$. For $-\\infty$, all terms are eventually **smaller** than $-\\varepsilon$.",
    "Example: $x_n = n^2$ tends to $+\\infty$: for $\\varepsilon = 100$, all $n \\geq 11$ give $x_n > 100$.",
    "- The limit, when it exists, is **unique**.",
    "- **Convergent** = has a **finite** limit $l \\in \\mathbb{R}$.",
    "- **Divergent** = not convergent: either the limit does not exist ($\\nexists$ means \"does not exist\"), or it is $\\pm\\infty$.",
    "! A sequence with limit $+\\infty$ is called divergent, not convergent. Convergent always means a finite limit."
  ],
  4: [
    "The diagram sorts all sequences: with a finite limit (convergent), with an infinite limit (divergent), and with no limit at all (divergent, e.g. $(-1)^n$, which jumps between $1$ and $-1$).",
    "**Squeeze criterion** (sandwich theorem): if from some index $n_0$ on $x_n \\leq y_n \\leq z_n$, and the outer sequences $x_n$, $z_n$ have the same limit $l$, then the middle one $y_n$ also tends to $l$.",
    "$\\overline{\\mathbb{R}} = \\mathbb{R} \\cup \\{\\pm\\infty\\}$ is the **extended real line**, so $l$ may also be $\\pm\\infty$.",
    "Example: $-\\frac{1}{n} \\leq \\frac{\\sin n}{n} \\leq \\frac{1}{n}$ and both bounds go to $0$, so $\\frac{\\sin n}{n} \\to 0$.",
    "! Squeeze: $x_n \\leq y_n \\leq z_n$ (from some $n_0$) and $\\lim x_n = \\lim z_n = l \\Rightarrow \\lim y_n = l$."
  ],
  5: [
    "Limits behave well with arithmetic, as long as the limits $x$, $y$ are **finite**:",
    "- the limit of a sum is the sum of the limits, a constant factor comes out, the limit of a product is the product, and the limit of a quotient is the quotient if $y \\neq 0$.",
    "Example: $x_n = 2 + \\frac{1}{n} \\to 2$ and $y_n = 3 - \\frac{1}{n} \\to 3$, so $x_n y_n \\to 6$ and $\\frac{x_n}{y_n} \\to \\frac{2}{3}$.",
    "Second proposition: if $x_n \\to x$ then $|x_n| \\to |x|$ (the converse is false: $(-1)^n$ has $|x_n| \\to 1$ but no limit).",
    "The notes write point 2 as \"$\\lim x_n = x \\iff \\lim |x_n| = 0$\", which is wrong. It should be: $\\lim x_n = 0 \\iff \\lim |x_n| = 0$. This is the version used later (Course 1, page 8).",
    "! $\\lim x_n = 0 \\iff \\lim |x_n| = 0$. This is a quick way to show a sequence tends to 0."
  ],
  6: [
    "Point 3 of the previous proposition: **bounded times null is null**. If $y_n$ stays bounded (\"mărginit\" is the Romanian word) and $x_n \\to 0$, then $x_n y_n \\to 0$. Example: $\\frac{1}{n} \\cdot \\cos n \\to 0$.",
    "Definitions of the shape of a sequence:",
    "- **increasing**: $x_n \\leq x_{n+1}$ for all $n$; **strictly** increasing with $<$.",
    "- **decreasing**: $x_n \\geq x_{n+1}$; strictly with $>$.",
    "- **monotonic**: increasing or decreasing.",
    "- **bounded**: all terms lie between two fixed numbers $a$ and $b$.",
    "The proposition: bounded is the same as $|x_n| \\leq M$ for a single $M > 0$ (take $M = \\max(|a|, |b|)$).",
    "! Bounded $\\iff \\exists\\, M > 0$ with $|x_n| \\leq M$ for all $n$. If $(y_n)$ is bounded and $x_n \\to 0$, then $x_n y_n \\to 0$."
  ],
  7: [
    "**Weierstrass criterion**: a sequence that is both **monotonic** and **bounded** is convergent. Example: $x_n = 1 - \\frac{1}{n}$ is increasing and between $0$ and $1$, so it converges (to $1$).",
    "The converse is false: a convergent sequence need not be monotonic. The notes say \"not bounded or monotonic\", but a convergent sequence is **always bounded** (the next proposition says exactly that), so only \"not monotonic\" is possible. The exercise below is such an example.",
    "**Exercise** $x_n = \\frac{(-1)^n}{n}$: $-1, \\frac{1}{2}, -\\frac{1}{3}, \\frac{1}{4}, \\dots$. Part a) splits into even indices $2k$ (positive terms $\\frac{1}{2k}$) and odd indices $2k+1$ (negative terms $-\\frac{1}{2k+1}$). The solution continues on the next page.",
    "! Weierstrass: monotonic + bounded $\\Rightarrow$ convergent. Convergent $\\Rightarrow$ bounded. Convergent does **not** imply monotonic."
  ],
  8: [
    "End of the exercise. a) The terms go down from $x_{2k}$ to $x_{2k+1}$ and up again to $x_{2k+2}$, so the sequence is neither increasing nor decreasing: **not monotonic**.",
    "b) $|x_n| = \\frac{1}{n} \\to 0$, so by the rule $\\lim |x_n| = 0 \\iff \\lim x_n = 0$ we get $x_n \\to 0$: convergent, although not monotonic.",
    "**Cauchy sequence**: the terms get arbitrarily close **to each other** (not to a known limit). For each $\\varepsilon > 0$ there is an index after which any two terms $x_m$, $x_n$ differ by less than $\\varepsilon$.",
    "! Cauchy: $\\forall \\varepsilon > 0,\\ \\exists\\, n_\\varepsilon,\\ \\forall m, n \\geq n_\\varepsilon: |x_m - x_n| < \\varepsilon$."
  ],
  9: [
    "**Theorem**: in $\\mathbb{R}$, convergent $\\iff$ Cauchy. This is useful because you can prove convergence (or non-convergence) without knowing the limit. Cauchy sequences are also called **fundamental** sequences.",
    "**Exercise**: $x_n = 1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ (the harmonic sums) does not converge. Plan: show it is **not** Cauchy.",
    "To negate the definition, swap $\\forall \\leftrightarrow \\exists$ and reverse the final inequality: there is one bad tolerance $\\varepsilon_0$ such that, however far you go ($k$), you can find two indices $m_k, n_k \\geq k$ whose terms differ by at least $\\varepsilon_0$.",
    "! Not Cauchy: $\\exists\\, \\varepsilon_0 > 0,\\ \\forall k,\\ \\exists\\, m_k, n_k \\geq k: |x_{m_k} - x_{n_k}| \\geq \\varepsilon_0$."
  ],
  10: [
    "Continuation of the harmonic sums proof. The top lines are the rough work that finds the right choice.",
    "- For $m > n$, $x_m - x_n = \\frac{1}{n+1} + \\dots + \\frac{1}{m}$ has $m - n$ terms, each at least $\\frac{1}{m}$, so it is $\\geq \\frac{m-n}{m}$. With $m = 2n$ this is $\\frac{1}{2}$.",
    "- So take $\\varepsilon_0 = \\frac{1}{2}$, $n_k = k+1$ and $m_k = 2(k+1)$ (both $\\geq k$). The difference $\\frac{1}{k+2} + \\dots + \\frac{1}{2k+2}$ has $k+1$ terms, each $\\geq \\frac{1}{2(k+1)}$, so it is $\\geq \\frac{1}{2}$.",
    "Small check, $k = 1$: $x_4 - x_2 = \\frac{1}{3} + \\frac{1}{4} = \\frac{7}{12} \\geq \\frac{1}{2}$.",
    "So the sequence is not Cauchy, hence not convergent. In fact it tends to $+\\infty$ (the harmonic series diverges, see Course 2).",
    "! $1 + \\frac{1}{2} + \\dots + \\frac{1}{n} \\to \\infty$; proof: $x_{2n} - x_n \\geq \\frac{1}{2}$ for every $n$."
  ],
  11: [
    "New topic: **limit superior and limit inferior**.",
    "A **subsequence** $(x_{n_k})_k$ keeps only some of the terms, in order (indices $n_1 < n_2 < \\dots$). Example: the even terms $x_0, x_2, x_4, \\dots$",
    "A **limit point** of $(x_n)$ is a limit (possibly $\\pm\\infty$) of some subsequence. $L((x_n)_n)$ is the set of all limit points. Example: for $(-1)^n$, $L = \\{-1, 1\\}$.",
    "**Cesàro lemma** (often called Bolzano-Weierstrass): every bounded sequence has a convergent subsequence. Example: $(-1)^n$ is bounded and the even terms converge to $1$.",
    "The set $L$ always has a greatest and a smallest element (possibly infinite).",
    "! Cesàro lemma: bounded $\\Rightarrow$ there is a convergent subsequence."
  ],
  12: [
    "- $\\limsup x_n$ (also $\\overline{\\lim}\\, x_n$) = the **greatest** limit point.",
    "- $\\liminf x_n$ (also $\\underline{\\lim}\\, x_n$) = the **smallest** limit point.",
    "Always $\\liminf \\leq \\limsup$, and the sequence has a limit exactly when they are equal; then all three coincide.",
    "Example: $(-1)^n$ has $\\limsup = 1$, $\\liminf = -1$, different, so no limit.",
    "The exercise: find them for $x_n = \\frac{1+(-1)^n}{2} + (-1)^n \\frac{n}{2n+1}$. The standard method: split into even and odd indices (solution on the next page).",
    "! $(x_n)$ has a limit $\\iff \\limsup x_n = \\liminf x_n$, and then $\\lim x_n$ is that common value."
  ],
  13: [
    "Solution of the exercise. For even $n = 2k$: $(-1)^{2k} = 1$, so $x_{2k} = 1 + \\frac{2k}{4k+1} \\to 1 + \\frac{1}{2} = \\frac{3}{2}$.",
    "For odd $n = 2k+1$: $(-1)^{2k+1} = -1$, so $x_{2k+1} = 0 - \\frac{2k+1}{4k+3} \\to -\\frac{1}{2}$.",
    "Every natural number is even or odd ($\\mathbb{N} = 2\\mathbb{N} \\cup (2\\mathbb{N}+1)$), so these are the only limit points: $L = \\{-\\frac{1}{2}, \\frac{3}{2}\\}$.",
    "The notes write $\\liminf x_n = \\frac{1}{2}$; it should be $-\\frac{1}{2}$, the smallest element of $L$. So $\\limsup = \\frac{3}{2} \\neq -\\frac{1}{2} = \\liminf$, and $\\lim x_n$ does **not** exist.",
    "! Method: if the sequence behaves differently on even and odd indices, compute the limit of each subsequence; these give $L$, then $\\limsup = \\max L$, $\\liminf = \\min L$."
  ]
},
c2: {
  1: [
    "A **series** is an infinite sum $x_p + x_{p+1} + x_{p+2} + \\dots$. Formally it is the pair made of the terms $(x_n)$ and the **partial sums** $s_n = \\sum_{k=p}^{n} x_k$ (the sum of the terms up to index $n$).",
    "- $\\sum_{k=p}^{n} x_k$ (capital sigma) means \"add $x_k$ for $k$ from $p$ to $n$\".",
    "- The series is written $\\sum_{n=p}^{\\infty} x_n$, or $\\sum_{n \\geq p} x_n$, or just $\\sum_n x_n$.",
    "Example: for $x_n = \\frac{1}{2^n}$, $p = 0$: $s_0 = 1$, $s_1 = 1.5$, $s_2 = 1.75$, $s_3 = 1.875$.",
    "! A series $\\sum x_n$ is studied through its partial sums $s_n = x_p + \\dots + x_n$."
  ],
  2: [
    "Usually the start index is $p = 0$ or $p = 1$.",
    "- **terms** of the series: the $x_n$; **partial sums**: the $s_n$.",
    "- If $\\lim s_n = \\alpha$ exists (finite or $\\pm\\infty$), $\\alpha$ is the **sum** of the series, written $\\sum_{n=0}^{\\infty} x_n = \\alpha$.",
    "Example: $\\sum_{n\\geq 0} 1$ has $s_n = n+1 \\to \\infty$, so its sum is $+\\infty$.",
    "! The sum of a series is $\\lim_{n\\to\\infty} s_n$, the limit of the partial sums."
  ],
  3: [
    "- **Convergent series**: $(s_n)$ converges (finite sum). **Divergent**: $(s_n)$ diverges (infinite limit or no limit).",
    "**$n$-th term test**: if $\\sum x_n$ converges, then $x_n \\to 0$. Reason: $x_n = s_n - s_{n-1}$ and both partial sums tend to the same finite sum.",
    "Its contrapositive is a quick **divergence test**: if $x_n \\not\\to 0$, the series diverges. Example: $\\sum \\frac{n}{n+1}$ diverges because $\\frac{n}{n+1} \\to 1 \\neq 0$.",
    "! $\\sum x_n$ convergent $\\Rightarrow \\lim x_n = 0$. So $\\lim x_n \\neq 0 \\Rightarrow \\sum x_n$ divergent."
  ],
  4: [
    "Warning: $x_n \\to 0$ is **not enough** for convergence. Both $\\frac{1}{n}$ and $\\frac{1}{2^n}$ tend to 0, but $\\sum \\frac{1}{n}$ diverges while $\\sum \\frac{1}{2^n}$ converges (to 2).",
    "**Exercise a)** $\\sum_{n\\geq 1} \\frac{1}{n(n+1)}$. To find a sum you must compute the partial sums $s_n$ in closed form and then their limit (next page).",
    "! $x_n \\to 0$ is necessary but not sufficient for $\\sum x_n$ to converge."
  ],
  5: [
    "**Telescoping**: $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, so in $s_n$ the middle terms cancel in pairs and only the first and last survive: $s_n = 1 - \\frac{1}{n+1}$.",
    "Check $n = 3$: $\\frac{1}{2} + \\frac{1}{6} + \\frac{1}{12} = \\frac{3}{4} = 1 - \\frac{1}{4}$.",
    "Then $s_n \\to 1$, so the series converges and its sum is $1$.",
    "The yellow box: finite $\\lim s_n$ means convergent; infinite or non-existent $\\lim s_n$ means divergent.",
    "! Method (telescoping): split the term as $a_k - a_{k+1}$; then $s_n = a_1 - a_{n+1}$ and the sum is $a_1 - \\lim a_{n+1}$."
  ],
  6: [
    "**Exercise b), the geometric series** $\\sum_{n\\geq 0} q^n = 1 + q + q^2 + \\dots$ (with the convention $0^0 = 1$, so the first term is always 1).",
    "- If $q = 1$: every term is 1, $s_n = n+1 \\to \\infty$, divergent.",
    "- If $q \\neq 1$ ($\\mathbb{R} \\setminus \\{1\\}$ means all reals except 1): the classic formula $s_n = \\frac{1 - q^{n+1}}{1 - q}$. Check $q = 2$, $n = 2$: $1 + 2 + 4 = 7 = \\frac{1-8}{1-2}$.",
    "The behaviour of $q^{n+1}$ decides everything (next page).",
    "! $1 + q + \\dots + q^n = \\frac{1 - q^{n+1}}{1 - q}$ for $q \\neq 1$."
  ],
  7: [
    "Continuation: the remaining cases for $q$.",
    "- $q > 1$: $q^{n+1} \\to \\infty$, so $s_n \\to \\infty$: divergent.",
    "- $-1 < q < 1$: $q^{n+1} \\to 0$, so $s_n \\to \\frac{1}{1-q}$: convergent. Example: $q = \\frac{1}{2}$ gives sum $2$; $q = -\\frac{1}{2}$ gives $\\frac{2}{3}$.",
    "- $q \\leq -1$: $q^{n+1}$ oscillates (e.g. $q = -1$: partial sums $1, 0, 1, 0, \\dots$), no limit: divergent.",
    "! $\\sum_{n\\geq 0} q^n = \\frac{1}{1-q}$ if $|q| < 1$; divergent if $|q| \\geq 1$."
  ],
  8: [
    "Two **reference series** you may use in exercises without proof:",
    "- **Geometric**: $\\sum q^n$ converges iff $q \\in (-1, 1)$.",
    "- **Generalised harmonic** ($p$-series): $\\sum_{n\\geq1} \\frac{1}{n^\\alpha}$ converges iff $\\alpha > 1$. Example: $\\sum \\frac{1}{n^2}$ converges, $\\sum \\frac{1}{\\sqrt{n}}$ ($\\alpha = \\frac{1}{2}$) diverges, $\\sum \\frac{1}{n}$ ($\\alpha = 1$) diverges.",
    "$q$ and $\\alpha$ are fixed numbers: they must not depend on $n$.",
    "**Cauchy criterion for series**: the series converges iff any block of consecutive terms far enough out has a tiny sum. The block $x_{n+1} + \\dots + x_{n+r}$ equals $s_{n+r} - s_n$; the notes write $s_{n+r} - s_r$, which should be $s_{n+r} - s_n$. It is just the Cauchy criterion applied to $(s_n)$.",
    "! Geometric: conv. iff $|q| < 1$. Harmonic $\\sum \\frac{1}{n^\\alpha}$: conv. iff $\\alpha > 1$."
  ],
  9: [
    "Rules for combining series. Here $\\alpha \\in \\mathbb{R}^{\\ast}$ means a nonzero real number.",
    "- Multiplying by a nonzero constant does not change convergence, and the sum is multiplied too: $\\sum 3 \\cdot \\frac{1}{2^n} = 3 \\cdot 2 = 6$.",
    "- convergent + convergent = convergent, and the sums add.",
    "- convergent + divergent = divergent. Example: $\\sum (\\frac{1}{2^n} + \\frac{1}{n})$ diverges.",
    "! conv + conv = conv (sums add); conv + div = div; $\\alpha \\neq 0$ times a series keeps its nature."
  ],
  10: [
    "- divergent + divergent can be anything. Example: $\\sum 1$ and $\\sum (-1)$ both diverge, but their sum $\\sum 0$ converges; $\\sum 1 + \\sum 1 = \\sum 2$ diverges.",
    "Now **tests for series with positive terms**.",
    "**Ratio criterion** (d'Alembert): compute $l = \\lim \\frac{x_{n+1}}{x_n}$. If $l < 1$ convergent, if $l > 1$ divergent, if $l = 1$ no conclusion (try another test).",
    "Example: $x_n = \\frac{n}{2^n}$: $\\frac{x_{n+1}}{x_n} = \\frac{n+1}{2n} \\to \\frac{1}{2} < 1$, convergent.",
    "Good for terms with factorials, powers $a^n$ or long products.",
    "! Ratio test: $l = \\lim \\frac{x_{n+1}}{x_n}$; $l < 1$ conv., $l > 1$ div., $l = 1$ undecided."
  ],
  11: [
    "**Root criterion** (Cauchy): $l = \\lim \\sqrt[n]{x_n}$ (the $n$-th root), same conclusions as the ratio test. Good when the term is a power with exponent $n$. Example: $x_n = \\left(\\frac{n}{2n+1}\\right)^n$: $\\sqrt[n]{x_n} = \\frac{n}{2n+1} \\to \\frac{1}{2} < 1$, convergent.",
    "**Raabe-Duhamel**: used when the ratio test gives $l = 1$. Compute $l = \\lim n\\left(\\frac{x_n}{x_{n+1}} - 1\\right)$. Note the fraction is **upside down** compared to the ratio test, and the inequalities are reversed: $l > 1$ convergent, $l < 1$ divergent.",
    "Example: $x_n = \\frac{1}{n^2}$: $n\\left(\\frac{(n+1)^2}{n^2} - 1\\right) = \\frac{2n+1}{n} \\to 2 > 1$, convergent.",
    "! Root: $\\lim \\sqrt[n]{x_n} < 1$ conv., $> 1$ div. Raabe-Duhamel: $\\lim n(\\frac{x_n}{x_{n+1}} - 1) > 1$ conv., $< 1$ div."
  ],
  12: [
    "**Condensation criterion** (Cauchy): if $x_n \\geq 0$ is **decreasing**, then $\\sum x_n$ and $\\sum 2^n x_{2^n}$ have the same nature (both converge or both diverge). The notes write $x_2^n$, meaning $x_{2^n}$.",
    "Example: $x_n = \\frac{1}{n}$: $2^n \\cdot \\frac{1}{2^n} = 1$, and $\\sum 1$ diverges, so the harmonic series diverges.",
    "**Comparison with inequalities**: if $0 \\leq x_n \\leq y_n$ from some $n_0$ on, the bigger series controls the smaller one: $\\sum y_n$ conv. $\\Rightarrow \\sum x_n$ conv.; $\\sum x_n$ div. $\\Rightarrow \\sum y_n$ div.",
    "Example: $\\frac{1}{n^2 + 1} \\leq \\frac{1}{n^2}$ and $\\sum \\frac{1}{n^2}$ converges, so $\\sum \\frac{1}{n^2+1}$ converges.",
    "! Comparison: $0 \\leq x_n \\leq y_n$: big converges $\\Rightarrow$ small converges; small diverges $\\Rightarrow$ big diverges."
  ],
  13: [
    "**Comparison with limits**: compute $l = \\lim \\frac{x_n}{y_n}$.",
    "- $0 < l < \\infty$: same nature ($\\sim$ here means \"behave the same\"). This is the most used one: compare with a geometric or harmonic series.",
    "- $l = 0$ ($x_n$ much smaller) and $\\sum y_n$ converges $\\Rightarrow \\sum x_n$ converges.",
    "- $l = \\infty$ ($x_n$ much bigger) and $\\sum y_n$ diverges $\\Rightarrow \\sum x_n$ diverges.",
    "Example: $x_n = \\frac{n+1}{n^3}$, $y_n = \\frac{1}{n^2}$: $\\frac{x_n}{y_n} = \\frac{n+1}{n} \\to 1 \\in (0, \\infty)$, and $\\sum \\frac{1}{n^2}$ converges, so $\\sum x_n$ converges.",
    "! Limit comparison: $\\lim \\frac{x_n}{y_n} = l \\in (0,\\infty) \\Rightarrow \\sum x_n$ and $\\sum y_n$ have the same nature."
  ],
  14: [
    "Now **series with arbitrary terms** (signs may change).",
    "**Absolutely convergent**: $\\sum |x_n|$ converges. **Theorem**: absolutely convergent $\\Rightarrow$ convergent. The converse is false (example on page 16-17: $\\sum \\frac{(-1)^n}{n}$).",
    "Example: $\\sum \\frac{(-1)^n}{2^n}$: $\\sum \\frac{1}{2^n}$ converges, so the series converges absolutely, hence converges.",
    "**Abel-Dirichlet criterion I** (usually called the Dirichlet test): if $a_n$ decreases to 0 and the partial sums of $b_n$ stay bounded, then $\\sum a_n b_n$ converges. The conclusion is on the next page.",
    "! $\\sum |x_n|$ convergent $\\Rightarrow \\sum x_n$ convergent (not conversely)."
  ],
  15: [
    "End of criterion I: then $\\sum a_n b_n$ converges. Example: $a_n = \\frac{1}{n}$, $b_n = (-1)^n$ (partial sums are $-1$ or $0$, bounded).",
    "**Criterion II** (usually called the Abel test): $a_n$ monotonic and bounded, $\\sum b_n$ convergent $\\Rightarrow \\sum a_n b_n$ convergent.",
    "**Leibniz criterion** (alternating series): if $a_n \\geq 0$ decreases to 0, then $\\sum (-1)^n a_n$ converges. It is criterion I with $b_n = (-1)^n$.",
    "Exercise: $\\sum \\frac{1 \\cdot 4 \\cdot 7 \\cdots (3n+1)}{3 \\cdot 6 \\cdot 9 \\cdots (3n)} \\cdot \\frac{1}{2^n}$. Long products suggest the ratio test (next page).",
    "! Leibniz: $a_n \\geq 0$, decreasing, $a_n \\to 0 \\Rightarrow \\sum (-1)^n a_n$ converges."
  ],
  16: [
    "Solution with the ratio test. Going from $x_n$ to $x_{n+1}$ adds one factor on top, $3(n+1)+1 = 3n+4$, one on the bottom, $3(n+1) = 3n+3$, and one more $\\frac{1}{2}$. Everything else cancels (the coloured strike-throughs).",
    "So $\\frac{x_{n+1}}{x_n} = \\frac{3n+4}{3n+3} \\cdot \\frac{1}{2} \\to \\frac{1}{2} < 1$: convergent.",
    "New exercise: $x_n = \\frac{(-1)^n}{n}$. Show $\\sum x_n$ converges but $\\sum |x_n|$ diverges, i.e. it converges but **not absolutely** (such series are called conditionally convergent).",
    "! Method for products like $1 \\cdot 4 \\cdots (3n+1)$: write $\\frac{x_{n+1}}{x_n}$, only the new last factors survive."
  ],
  17: [
    "a) $a_n = \\frac{1}{n}$ is nonnegative, decreasing and tends to 0, so by Leibniz $\\sum \\frac{(-1)^n}{n}$ converges (its sum is $-\\ln 2$, not needed here).",
    "b) $|x_n| = \\frac{1}{n}$, and $\\sum \\frac{1}{n}$ is the harmonic series ($\\alpha = 1$), divergent. The notes write $\\frac{1}{\\infty}$ by a slip; it is $\\frac{1}{n}$.",
    "This is the standard example that the converse of \"absolutely convergent $\\Rightarrow$ convergent\" fails.",
    "! $\\sum \\frac{(-1)^n}{n}$ converges, but not absolutely."
  ]
}
});
