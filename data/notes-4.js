// Plain-language explanations for course 7 and course 8. Writer 4.
// "text" paragraph, "- " bullet, "! " remember box, "$$...$$" display math line.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c7: {
  1: [
    "Setting: $A$ is a non-empty set ($A \\neq \\emptyset$), and for every $n \\in \\mathbb{N}$ we have a function $f_n : A \\to \\mathbb{R}$. Together they form a **sequence of functions** $(f_n)_n$. We ask when $f_n$ \"tends to\" a function $f$.",
    "- **Pointwise** ($f_n \\xrightarrow{p} f$): fix a point $x$; the numbers $f_1(x), f_2(x), \\dots$ form an ordinary sequence, and it must tend to $f(x)$. Here $\\forall$ means \"for all\", $\\exists$ \"there exists\", s.t. \"such that\".",
    "- **Uniform** ($f_n \\xrightarrow{u} f$): one single threshold $n_\\varepsilon$ must work for **all** $x$ at once.",
    "The only difference is the order of the quantifiers: in pointwise, $x$ is chosen first so $n_\\varepsilon$ may depend on $x$; in uniform, $n_\\varepsilon$ is chosen before $x$.",
    "! Uniform convergence $\\Rightarrow$ pointwise convergence (to the same $f$). The converse is false."
  ],
  2: [
    "The practical test for uniform convergence: look at the **largest gap** between $f_n$ and $f$ over the whole set.",
    "$$f_n \\xrightarrow{u} f \\iff \\lim_{n\\to\\infty} \\sup_{x\\in A} |f_n(x)-f(x)| = 0$$",
    "$\\sup$ (supremum) is the least upper bound, the \"maximum\" even when it is not attained. The notes call this sup the distance $d(f_n, f)$ between the two functions.",
    "! Method: first find the pointwise limit $f$, then compute or bound $\\sup_{x} |f_n(x) - f(x)|$ and check whether it goes to 0."
  ],
  3: [
    "Worked exercise. $f_n(x) = \\frac{x}{1+n^2x^2}$ on $[-1,1]$, with $n \\in \\mathbb{N}^\\ast$ ($\\mathbb{N}^\\ast$ = positive integers $1, 2, 3, \\dots$).",
    "**Pointwise:** fix $x$. If $x = 0$ every term is $0$. If $x \\neq 0$ the denominator grows like $n^2$, so the fraction goes to 0. So the pointwise limit is the zero function $f(x) = 0$.",
    "Example: at $x = 0.5$, $f_{10}(0.5) = \\frac{0.5}{1+25} \\approx 0.019$.",
    "**Uniform:** we need $\\sup_x |f_n(x) - 0| = \\sup_x \\frac{|x|}{1+n^2x^2}$. The notes show two ways to handle this sup: bound it (Version 1, next page) or compute it exactly (Version 2)."
  ],
  4: [
    "Continues the exercise. The diagram at the top is the general strategy:",
    "- if $\\sup \\leq a_n$ with $a_n \\to 0$, then the convergence **is** uniform;",
    "- if $\\sup \\geq b_n$ with $b_n$ **not** tending to 0 (e.g. $b_n = \\frac{1}{2}$), then it is **not** uniform.",
    "The notes write the second branch as \"$b_n \\to 0 \\Rightarrow$ uniform\"; that is a slip. A lower bound that tends to 0 tells you nothing; you need a lower bound that stays away from 0 to prove non-uniform convergence.",
    "The trick: $a^2 + b^2 \\geq 2ab$ (because $(a-b)^2 \\geq 0$). With $a = 1$, $b = n|x|$: $1 + n^2x^2 \\geq 2n|x|$, so $\\frac{|x|}{1+n^2x^2} \\leq \\frac{1}{2n}$ for every $x$.",
    "So the sup is at most $\\frac{1}{2n} \\to 0$, hence $f_n \\xrightarrow{u} 0$."
  ],
  5: [
    "Version 2: compute the sup exactly using the derivative (the usual high-school study of a function). The set $A$ at the top is just the set of values whose sup we want.",
    "Quotient rule: $f_n'(x) = \\frac{(1+n^2x^2) - x \\cdot 2n^2x}{(1+n^2x^2)^2} = \\frac{1-n^2x^2}{(1+n^2x^2)^2}$.",
    "It is zero when $n^2x^2 = 1$, i.e. at $x = \\pm \\frac{1}{n}$. These are the candidates for the max and min."
  ],
  6: [
    "Variation table: $f_n$ decreases on $[-1, -\\frac{1}{n}]$, increases on $[-\\frac{1}{n}, \\frac{1}{n}]$, decreases on $[\\frac{1}{n}, 1]$. The extreme values are $\\pm\\frac{1}{2n}$ (at $x = \\pm\\frac{1}{n}$) and $\\pm\\frac{1}{1+n^2}$ at the ends; since $\\frac{1}{1+n^2} \\leq \\frac{1}{2n}$, the largest $|f_n|$ is $\\frac{1}{2n}$.",
    "So $\\sup |f_n - f| = \\frac{1}{2n} \\to 0$: same answer as Version 1, now with equality.",
    "**Theorem (uniform limit of continuous functions is continuous).** If every $f_n$ is continuous at $a$ and $f_n \\xrightarrow{u} f$, then $f$ is continuous at $a$.",
    "The notes write \"$(X, d)$ a metric space\"; it should be $(Y, d)$, the space where the functions take values ($f_n : A \\to Y$). $(X, \\tau)$ is a topological space ($\\tau$ = its family of open sets).",
    "! Useful contrapositive: if all $f_n$ are continuous but the pointwise limit $f$ is **not**, the convergence cannot be uniform. Classic example: $x^n$ on $[0,1]$."
  ],
  7: [
    "**Dini's theorem**: a way to get uniform convergence for free. Hypotheses:",
    "- $A$ is **compact** (for subsets of $\\mathbb{R}$: closed and bounded, like $[a,b]$);",
    "- the sequence is **decreasing**: $f_{n+1}(x) \\leq f_n(x)$ at every point;",
    "- all $f_n$ and the limit $f$ are continuous;",
    "- $f_n \\to f$ pointwise.",
    "! Dini: compact domain + monotone sequence + continuous $f_n$ and $f$ + pointwise convergence $\\Rightarrow$ uniform convergence.",
    "Example: $f_n(x) = \\frac{x}{n}$ on $[0,1]$ decreases to $0$, everything is continuous, so the convergence is uniform (indeed $\\sup = \\frac{1}{n}$)."
  ],
  8: [
    "**Polya's theorem**: on a closed interval $[a,b]$, if each $f_n$ is **monotonic** (each function on its own is increasing or decreasing in $x$), the limit $f$ is continuous and $f_n \\to f$ pointwise, then the convergence is uniform.",
    "Note the difference from Dini: in Dini the sequence is monotone in $n$; in Polya each function is monotone in $x$, and the $f_n$ need not be continuous.",
    "**Swapping limit and derivative.** Hypotheses: $I$ is a bounded interval that is nondegenerate (has more than one point); the sequence $f_n(x_0)$ converges at **one** point $x_0$; each $f_n$ is differentiable; the derivatives $f_n'$ converge **uniformly** to some $g$. The conclusion is on the next page."
  ],
  9: [
    "Conclusion of the theorem: $f_n$ converges uniformly to a differentiable $f$, and $f' = g$, i.e. the limit of the derivatives is the derivative of the limit.",
    "The notes write $f'(x) = g'(x)$; it should be $f'(x) = g(x)$ (where $g$ is the uniform limit of $f_n'$).",
    "! $(\\lim f_n)' = \\lim f_n'$ when the **derivatives** converge uniformly (plus convergence at one point, on a bounded interval).",
    "**Series of functions.** Given functions $f_p, f_{p+1}, \\dots$, build the partial sums $s_n = f_p + f_{p+1} + \\dots + f_n$. The pair (terms, partial sums) is the series, written $\\sum_{n=p}^{\\infty} f_n$ or just $\\sum_n f_n$.",
    "Example: $f_n(x) = x^n$ gives $s_2(x) = 1 + x + x^2$ (with $p = 0$)."
  ],
  10: [
    "Usually the index starts at $p = 0$ or $p = 1$.",
    "A series of functions converges **pointwise** / **uniformly** exactly when its sequence of partial sums $(s_n)_n$ does. So everything from pages 1 to 9 applies to $s_n$.",
    "! $\\sum f_n$ converges uniformly $\\iff$ $(s_n)_n$ converges uniformly."
  ],
  11: [
    "**Absolutely convergent**: for each fixed $x$, the series of absolute values $\\sum_n |f_n(x)|$ converges (a series of ordinary numbers).",
    "If $\\sum f_n$ converges pointwise, its **sum** is the function $f(x) = \\lim_{n\\to\\infty} s_n(x)$, and by abuse of notation we also write it $\\sum_n f_n$.",
    "Example: $\\sum_{n\\geq 0} x^n$ converges pointwise on $(-1,1)$ and its sum is $\\frac{1}{1-x}$."
  ],
  12: [
    "**Continuity of the sum:** if every term $f_n$ is continuous at $a$ and the series converges uniformly, the sum is continuous at $a$. (It is page 6's theorem applied to $s_n$, which are continuous as finite sums.)",
    "**Weierstrass M-test:** find numbers $a_n$ with $|f_n(x)| \\leq a_n$ for **all** $x$, and with $\\sum a_n$ convergent. Then $\\sum f_n$ converges absolutely and uniformly.",
    "! Weierstrass: $|f_n(x)| \\leq a_n$ for all $x \\in A$ and $\\sum a_n < \\infty$ $\\Rightarrow$ $\\sum f_n$ converges uniformly and absolutely. The bound $a_n$ must not depend on $x$."
  ],
  13: [
    "The **set of convergence** $M$ of a series of functions: all points $x$ where the number series $\\sum f_n(x)$ converges.",
    "Exercise: show $\\sum_{n\\geq 1} \\frac{\\sin(nx)}{n^2+x^2}$ converges uniformly on $\\mathbb{R}$, using Weierstrass.",
    "- $|\\sin(nx)| \\leq 1$ and $n^2 + x^2 \\geq n^2$, so $|f_n(x)| \\leq \\frac{1}{n^2}$ for every $x$.",
    "- $\\sum \\frac{1}{n^2}$ converges: it is the generalized harmonic series $\\sum \\frac{1}{n^\\alpha}$ with $\\alpha = 2 > 1$.",
    "! $\\sum_{n\\geq 1} \\frac{1}{n^\\alpha}$ converges $\\iff$ $\\alpha > 1$. This is the usual comparison series for the M-test."
  ],
  14: [
    "End of the exercise: by Weierstrass the series converges uniformly (and absolutely).",
    "**Power series**: the special series of functions $\\sum a_n x^n$, an \"infinite polynomial\" with coefficients $a_n$. By convention $0^0 = 1$, so the first term at $x = 0$ is $a_0$.",
    "Examples: $\\sum x^n$ ($a_n = 1$), $\\sum \\frac{x^n}{n!}$ ($a_n = \\frac{1}{n!}$)."
  ],
  15: [
    "**Radius of convergence** (Cauchy-Hadamard formula):",
    "$$R = \\frac{1}{\\lim \\sqrt[n]{|a_n|}}, \\quad \\frac{1}{0} = \\infty, \\ \\frac{1}{\\infty} = 0$$",
    "In general the formula uses $\\limsup$ (the largest limit point), because the plain limit may not exist; the notes write \"lim\". When the limit exists, they agree.",
    "Example: $a_n = 2^n$ gives $\\sqrt[n]{2^n} = 2$, so $R = \\frac{1}{2}$."
  ],
  16: [
    "- The **interval of convergence** is $(-R, R)$ (open).",
    "- The **set of convergence** $M$ is where the power series really converges; it may or may not contain the endpoints $\\pm R$.",
    "Do not confuse the two: the interval is determined by $R$ alone; the set needs a check at the endpoints."
  ],
  17: [
    "How to compute $R$ in practice:",
    "- **Root test form:** if $\\lim \\sqrt[n]{|a_n|}$ exists in $[0, \\infty]$, $R$ is its inverse.",
    "- **Ratio test form:** if $\\lim \\frac{|a_{n+1}|}{|a_n|}$ exists in $[0,\\infty]$ (the notes write $[a, \\infty]$, a slip for $[0, \\infty]$), $R$ is its inverse.",
    "Example: $a_n = \\frac{1}{n!}$: $\\frac{|a_{n+1}|}{|a_n|} = \\frac{1}{n+1} \\to 0$, so $R = \\infty$.",
    "**Abel's first theorem:** inside $(-R, R)$ the series converges absolutely; outside $[-R, R]$ it diverges. At $x = \\pm R$ the theorem says nothing.",
    "! $|x| < R$: absolutely convergent. $|x| > R$: divergent. $|x| = R$: check by hand."
  ],
  18: [
    "**Corollary** (\"Collary\" in the notes): $(-R, R) \\subseteq M \\subseteq [-R, R]$.",
    "! Method for the set of convergence: (1) compute $R$; (2) $M$ contains $(-R,R)$; (3) test $x = R$ and $x = -R$ separately with number-series criteria.",
    "Exercise: $a_n = (-1)^n H_n$, where $H_n = 1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ (harmonic sums). The sign disappears in absolute value, and $\\frac{H_{n+1}}{H_n} = 1 + \\frac{1/(n+1)}{H_n}$ because $H_{n+1} = H_n + \\frac{1}{n+1}$."
  ],
  19: [
    "Continues the exercise. Since $H_n \\geq 1$, we get $0 < \\frac{1/(n+1)}{H_n} \\leq \\frac{1}{n+1} \\to 0$, so by the **squeeze criterion** (a sequence trapped between two sequences with the same limit has that limit) the extra term goes to 0.",
    "So $\\lim \\frac{|a_{n+1}|}{|a_n|} = 1$ and $R = 1$. Now check the endpoints $\\pm 1$."
  ],
  20: [
    "We know $(-1,1) \\subseteq M \\subseteq [-1,1]$.",
    "At $x = -1$: $(-1)^n \\cdot (-1)^n = 1$, so the series is $\\sum H_n$. Its terms go to $\\infty$, not to 0.",
    "! **Sufficient criterion of divergence**: if the terms $x_n$ do not tend to 0, then $\\sum x_n$ diverges.",
    "So $-1 \\notin M$. At $x = 1$ we get $\\sum (-1)^n H_n$; next page."
  ],
  21: [
    "At $x = 1$: $|(-1)^n H_n| = H_n \\to \\infty$, so the terms do not go to 0 and the series diverges by the same criterion. (The notes start this sum at $n = 0$; it should be $n = 1$, as $H_0$ is not defined. It does not change the conclusion.)",
    "So $1 \\notin M$ and the set of convergence is $M = (-1, 1)$.",
    "Remember that $H_n \\to \\infty$ (the harmonic series diverges), which is what \"see above\" refers to."
  ],
  22: [
    "**Abel's second theorem:** if $R > 0$, the sum $s(x) = \\sum a_n x^n$ is continuous on the whole set of convergence $M$, **including** an endpoint $\\pm R$ when the series converges there.",
    "! Abel II is the tool to extend a formula from $(-R,R)$ to an endpoint: if the series converges at $x = R$, then $s(R) = \\lim_{x \\to R,\\, x<R} s(x)$.",
    "**Term-by-term differentiation**: the statement continues on the next page."
  ],
  23: [
    "Differentiate each term: $(a_n x^n)' = n a_n x^{n-1}$. The $n = 0$ term is a constant and disappears, so the sum starts at $n = 1$; renaming $m = n - 1$ gives $\\sum_{n\\geq 0} (n+1) a_{n+1} x^n$.",
    "! The derived series has the **same radius** $R$, and inside $(-R,R)$: $s'(x) = \\sum_{n=1}^{\\infty} n a_n x^{n-1}$.",
    "Example: $s(x) = \\sum x^n = \\frac{1}{1-x}$ gives $\\sum_{n\\geq1} n x^{n-1} = \\frac{1}{(1-x)^2}$ on $(-1,1)$.",
    "Warning: the radius is the same, but the behaviour at the endpoints may change."
  ],
  24: [
    "**Term-by-term integration**: integrate each term, $\\int a_n x^n = \\frac{a_n}{n+1} x^{n+1}$. The new series $S(x) = \\sum \\frac{a_n}{n+1} x^{n+1}$ has the same radius $R$ and $S' = s$ on $(-R,R)$, i.e. $S$ is the primitive of $s$ with $S(0) = 0$.",
    "! $\\int_0^x \\sum a_n t^n \\, dt = \\sum \\frac{a_n}{n+1} x^{n+1}$ for $|x| < R$.",
    "Example: $\\sum x^n = \\frac{1}{1-x}$ integrates to $\\sum \\frac{x^{n+1}}{n+1} = -\\ln(1-x)$ on $(-1,1)$. Course 8 uses this idea to get the series of $\\arctan$."
  ]
},
c8: {
  1: [
    "Setting: $I$ is a nondegenerate interval (more than one point), $f \\in C^\\infty(I)$ means $f$ can be differentiated as many times as we like, and $a \\in I$. $f^{(n)}$ is the $n$-th derivative, $n! = 1 \\cdot 2 \\cdots n$.",
    "$$\\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!} (x-a)^n$$",
    "This power series (in $x - a$) is the **Taylor series of $f$ at $a$**. Its partial sums are the Taylor polynomials you already know.",
    "! The Taylor series converges at $x$ with sum $f(x)$ $\\iff$ $R_n(x) \\to 0$, where $R_n(x) = f(x) - T_n(x)$ is the remainder of the Taylor formula (Lagrange form). (\"reminder\" in the notes means remainder.)",
    "Having a Taylor series is not enough: it may converge to something other than $f$. You must show the remainder goes to 0."
  ],
  2: [
    "**MacLaurin series** = Taylor series at $a = 0$: $\\sum \\frac{f^{(n)}(0)}{n!} x^n$.",
    "Exercise: prove $e^x = \\sum_{n\\geq0} \\frac{x^n}{n!}$ for all real $x$.",
    "Every derivative of $e^x$ is $e^x$, so $f^{(n)}(0) = e^0 = 1$. Hence the MacLaurin series of $e^x$ is exactly $\\sum \\frac{x^n}{n!}$. It remains to show the remainder tends to 0."
  ],
  3: [
    "Continues the exercise. **Lagrange remainder**: for some $c$ between $0$ and $x$,",
    "$$R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!} x^{n+1}$$",
    "Here $f^{(n+1)}(c) = e^c$. Because $c$ lies between $0$ and $x$, $c \\leq |x|$, so $e^c \\leq e^{|x|}$ (exponential is increasing). This gives a bound that no longer depends on the unknown $c$:",
    "$$|R_n(x)| \\leq \\frac{e^{|x|}}{(n+1)!} |x|^{n+1}$$",
    "Showing $|R_n| \\to 0$ is enough, since $|y_n| \\to 0 \\iff y_n \\to 0$."
  ],
  4: [
    "Why the bound goes to 0: take $y_n = \\frac{e^{|x|}}{(n+1)!}|x|^{n+1}$ and look at the ratio $\\frac{y_{n+1}}{y_n} = \\frac{|x|}{n+2} \\to 0 < 1$.",
    "! **Ratio criterion for sequences** with positive terms: if $\\frac{y_{n+1}}{y_n} \\to l < 1$, then $y_n \\to 0$.",
    "Numbers: for $x = 3$, $\\frac{3^{11}}{11!} \\approx 0.0044$, and it keeps shrinking because factorials beat powers.",
    "Then squeeze: $0 \\leq |R_n(x)| \\leq y_n \\to 0$, so $R_n(x) \\to 0$."
  ],
  5: [
    "By the theorem of page 1, $e^x = \\sum \\frac{x^n}{n!}$ for every $x \\neq 0$. The case $x = 0$ is checked directly: both sides equal 1 (only the $n=0$ term is nonzero, using $0^0 = 1$).",
    "! $e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}$ for all $x \\in \\mathbb{R}$. For example $e = 1 + 1 + \\frac{1}{2} + \\frac{1}{6} + \\frac{1}{24} + \\dots \\approx 2.718$."
  ],
  6: [
    "**Geometric series**: $\\sum_{n\\geq0} x^n = \\frac{1}{1-x}$ for $|x| < 1$. New series come from substitution:",
    "- $x \\to -x$: $\\sum (-1)^n x^n = \\frac{1}{1+x}$ on $(-1,1)$;",
    "- then $x \\to x^2$: $\\sum (-1)^n x^{2n} = \\frac{1}{1+x^2}$ on $(-1,1)$.",
    "! Memorize $\\frac{1}{1-x} = \\sum x^n$ ($|x|<1$). Substitution, differentiation and integration of it give many other series without computing derivatives.",
    "Check at $x = 0.5$: $\\frac{1}{1+0.25} = 0.8$ and $1 - 0.25 + 0.0625 - \\dots = 0.8$."
  ],
  7: [
    "Exercise: the series of $\\arctan$ (written arctg in Romanian notation): $\\arctan x = \\sum \\frac{(-1)^n}{2n+1} x^{2n+1} = x - \\frac{x^3}{3} + \\frac{x^5}{5} - \\dots$",
    "Plan: $(\\arctan x)' = \\frac{1}{1+x^2}$, whose series we know from page 6. Integrate it term by term (course 7, page 24): $\\int x^{2n} = \\frac{x^{2n+1}}{2n+1}$.",
    "Integration gives the function only up to a constant $C$. Plugging in $x = 0$: $\\arctan 0 = 0$ and the series is $0$, so $C = 0$. (The notes write $c$ and then $C$ for the same constant.)",
    "! Method: to find the series of $f$, find the series of $f'$, integrate term by term, then fix the constant with $f(0)$."
  ],
  8: [
    "So far we have the formula on the open interval $(-1,1)$; call it (star). Now the endpoints.",
    "At $x = -1$: $(-1)^n(-1)^{2n+1} = (-1)^{n+1}$, giving $-1 + \\frac{1}{3} - \\frac{1}{5} + \\dots$, which converges by the **Leibniz criterion** (alternating signs, terms decreasing to 0).",
    "Since the series converges at $-1$, **Abel's second theorem** says the sum is continuous there: the sum at $-1$ equals the limit from the right of the sum, which is the limit of $\\arctan x$, which equals $\\arctan(-1)$ because $\\arctan$ is continuous. So the formula holds at $x = -1$ too."
  ],
  9: [
    "Same argument at $x = 1$: the series $1 - \\frac{1}{3} + \\frac{1}{5} - \\dots$ converges (Leibniz), and Abel II plus continuity of $\\arctan$ give equality at 1.",
    "The notes write the second limit as $x \\to 1$, $x > 1$; it should be $x < 1$ (we approach 1 from inside $(-1,1)$, as in the first limit on the page).",
    "! Conclusion: $\\arctan x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{2n+1} x^{2n+1}$ on $[-1,1]$. At $x=1$: $\\frac{\\pi}{4} = 1 - \\frac{1}{3} + \\frac{1}{5} - \\frac{1}{7} + \\dots$ (Leibniz's formula for $\\pi$).",
    "The final line in the notes drops the factor $x^{2n+1}$ inside the sum; it belongs there."
  ],
  10: [
    "New chapter: **differentiable functions of several variables**.",
    "$\\mathbb{R}^p$ is the set of $p$-tuples $(x_1, \\dots, x_p)$ of real numbers ($\\overline{1,p}$ means $i = 1, 2, \\dots, p$). Example: $\\mathbb{R}^2$ is the plane, $\\mathbb{R}^3$ space.",
    "Addition and scalar multiplication are done coordinate by coordinate: $(1,2) + (3,-1) = (4,1)$ and $2 \\cdot (1,2) = (2,4)$."
  ],
  11: [
    "Convention: a single letter $x$ stands for $(x_1, \\dots, x_p)$, $y$ for $(y_1, \\dots, y_p)$, and so on.",
    "**Euclidean norm** (length of a vector): $\\|x\\| = \\sqrt{x_1^2 + \\dots + x_p^2}$. Example: $\\|(3,4)\\| = 5$.",
    "Properties: it is never negative, it is 0 only for the zero vector, $\\|\\alpha x\\| = |\\alpha| \\|x\\|$, and the **triangle inequality** $\\|x+y\\| \\leq \\|x\\| + \\|y\\|$.",
    "The notes write $\\|x\\| > 0$ for all $x$; it should be $\\|x\\| \\geq 0$ (the zero vector has norm 0, as property 2 says)."
  ],
  12: [
    "The norm gives the usual distance: $d_2(x,y) = \\|x - y\\|$, e.g. $d_2((1,1),(4,5)) = \\|(-3,-4)\\| = 5$.",
    "Setting for the rest: $A \\subseteq \\mathbb{R}^p$, $a \\in \\mathring{A}$ ($\\mathring{A}$ = the interior of $A$: points with a small ball around them inside $A$), and $f : A \\to \\mathbb{R}^q$.",
    "A vector-valued $f$ is a list of $q$ real-valued **components**: $f = (f_1, \\dots, f_q)$. Example: $f(x,y) = (x+y, xy)$ has $f_1 = x+y$, $f_2 = xy$.",
    "The notes end with $f_1, \\dots, f_n$; it should be $f_1, \\dots, f_q$."
  ],
  13: [
    "**Partial derivative** w.r.t. $x_i$ at $a$: move only along the $i$-th axis and take the usual derivative.",
    "$$\\frac{\\partial f}{\\partial x_i}(a) = \\lim_{t\\to0} \\frac{f(a + t e_i) - f(a)}{t}$$",
    "$e_i$ is the unit vector with 1 in position $i$ and 0 elsewhere, e.g. in $\\mathbb{R}^3$, $e_2 = (0,1,0)$. The limit must exist in $\\mathbb{R}^q$.",
    "In practice: treat all other variables as constants and differentiate. For $f(x,y) = x^2y$: $\\frac{\\partial f}{\\partial x} = 2xy$, $\\frac{\\partial f}{\\partial y} = x^2$."
  ],
  14: [
    "**Differentiable at $a$**: $f$ is well approximated near $a$ by a **linear** map $T$, meaning $f(x) \\approx f(a) + T(x-a)$ with an error that is small even compared to $\\|x-a\\|$:",
    "$$\\lim_{x \\to a} \\frac{f(x) - f(a) - T(x-a)}{\\|x-a\\|} = 0_{\\mathbb{R}^q}$$",
    "Linear means $T(x+y) = T(x) + T(y)$ and $T(\\alpha x) = \\alpha T(x)$; such maps are exactly \"multiply by a matrix\".",
    "! If $T$ exists it is unique; it is called the **differential** of $f$ at $a$, written $df(a)$ or $f'(a)$.",
    "For $p = q = 1$ this is the usual derivative: $T(h) = f'(a) h$."
  ],
  15: [
    "Everything can be checked **one component at a time**:",
    "- $f$ is continuous at $c$ $\\iff$ every component $f_i$ is;",
    "- $f$ has a partial derivative w.r.t. $x_i$ $\\iff$ every component $f_j$ does, and then $\\frac{\\partial f}{\\partial x_i}(a)$ is the vector of the $\\frac{\\partial f_j}{\\partial x_i}(a)$.",
    "Example: $f(x,y) = (x+y, xy)$: $\\frac{\\partial f}{\\partial x} = (1, y)$."
  ],
  16: [
    "Also differentiability is component-wise, and $df(a) = (df_1(a), \\dots, df_q(a))$ (the notes write $df_2(a)$ as the last entry; it should be $df_q(a)$).",
    "! Differentiable at $a$ $\\Rightarrow$ continuous at $a$. The converse is false (e.g. $|x|$ at 0 is continuous but not differentiable).",
    "! Differentiable at $a$ $\\Rightarrow$ all partial derivatives exist at $a$, and $df(a)$ is given by the Jacobian matrix (next page).",
    "Careful: the converse of the last statement is false too: partial derivatives can exist without differentiability (see the exercise on pages 22 to 26)."
  ],
  17: [
    "The matrix of $df(a)$ is the **Jacobian matrix**: $q$ rows (one per component $f_j$), $p$ columns (one per variable $x_i$), entry $\\frac{\\partial f_j}{\\partial x_i}(a)$. Then $df(a)(u)$ = matrix times the column vector $u$.",
    "For a real-valued $f$ ($q = 1$) the matrix is a single row, the **gradient**, and",
    "$$df(a)(u) = \\frac{\\partial f}{\\partial x_1}(a) u_1 + \\dots + \\frac{\\partial f}{\\partial x_p}(a) u_p$$",
    "Example: $f(x,y) = x^2y$ at $a = (1,2)$: partials are $4$ and $1$, so $df(1,2)(u_1,u_2) = 4u_1 + u_2$."
  ],
  18: [
    "**A linear function is its own differential**: if $g$ is linear, $dg(a) = g$ at every point. (The notes name it $f$ in the hypothesis and $g$ in the conclusion; it is the same function.) Reason: $g(x) - g(a) - g(x-a) = 0$ exactly.",
    "The **projection** $pr_i(u) = u_i$ (pick out coordinate $i$) is linear, so $d\\,pr_i(a) = pr_i$.",
    "! Notation: $dx_i := pr_i$. So $dx_i(u) = u_i$. This is what gives meaning to the symbols $dx, dy, dz$."
  ],
  19: [
    "With this notation, for $f : A \\to \\mathbb{R}$ differentiable at $a$:",
    "$$df(a) = \\frac{\\partial f}{\\partial x_1}(a)\\, dx_1 + \\dots + \\frac{\\partial f}{\\partial x_p}(a)\\, dx_p$$",
    "(The notes write $\\frac{\\partial f}{\\partial f}$ in the first term; it should be $\\frac{\\partial f}{\\partial x_1}$.)",
    "**Differentiability criterion**: if all partial derivatives exist on a neighbourhood $V$ of $a$ ($\\mathcal{V}_a$ = the set of neighbourhoods of $a$) and are **continuous at $a$**, then $f$ is differentiable at $a$.",
    "! Standard method: compute the partials, observe they are continuous (elementary functions) on an open set, conclude $f$ is differentiable there."
  ],
  20: [
    "Exercise: $f(x,y,z) = x^2 + y^2 + z^2 + xy - x + 2z$.",
    "- $\\frac{\\partial f}{\\partial x} = 2x + y - 1$ (treat $y, z$ as constants);",
    "- $\\frac{\\partial f}{\\partial y} = 2y + x$;",
    "- $\\frac{\\partial f}{\\partial z} = 2z + 2$.",
    "They are polynomials, so continuous everywhere. $\\mathbb{R}^3$ is open, so it is a neighbourhood of each of its points, and the criterion gives: $f$ is differentiable on all of $\\mathbb{R}^3$."
  ],
  21: [
    "Evaluate the partials at $(1,2,3)$: $2+2-1 = 3$, $4+1 = 5$, $6+2 = 8$.",
    "So $df(1,2,3)(u,v,w) = 3u + 5v + 8w$, i.e.",
    "$$df(1,2,3) = 3\\,dx + 5\\,dy + 8\\,dz$$",
    "Meaning: near $(1,2,3)$, moving by a small $(u,v,w)$ changes $f$ by about $3u + 5v + 8w$. E.g. $(u,v,w) = (0.01, 0, 0)$ changes $f$ by about $0.03$."
  ],
  22: [
    "Exercise: $f(x,y) = \\frac{xy}{x^2+y^2}$ away from the origin, $f(0,0) = 0$. Study continuity, partial derivatives and differentiability. (Part b) should read $\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}$; the notes write $\\partial x$ twice.)",
    "a) Away from $(0,0)$, $f$ is a quotient of polynomials with nonzero denominator, so it is continuous there. The origin needs a separate check."
  ],
  23: [
    "Continuity at $(0,0)$: approach along the diagonal, $(x_n,y_n) = (\\frac{1}{n}, \\frac{1}{n}) \\to (0,0)$. Then $f(x_n,y_n) = \\frac{1/n^2}{2/n^2} = \\frac{1}{2}$, but $f(0,0) = 0$.",
    "! To show a function of two variables is **not** continuous at a point, find one sequence tending to that point along which $f$ does not tend to the function's value (or two sequences giving different limits).",
    "(The limit is written $x \\to \\infty$ in the notes; it is $n \\to \\infty$.)",
    "b) Away from the origin, use the quotient rule in $x$, treating $y$ as constant: $\\frac{\\partial f}{\\partial x} = \\frac{y(x^2+y^2) - xy \\cdot 2x}{(x^2+y^2)^2} = \\frac{y(y^2 - x^2)}{(x^2+y^2)^2}$."
  ],
  24: [
    "$\\frac{\\partial f}{\\partial y}$ by the quotient rule in $y$: $(xy)'_y = x$, so the numerator is $x(x^2+y^2) - xy \\cdot 2y$. The notes write $y(x^2+y^2)$ in front; it should be $x(x^2+y^2)$. Simplified: $\\frac{\\partial f}{\\partial y} = \\frac{x(x^2 - y^2)}{(x^2+y^2)^2}$ (by symmetry of $f$ in $x$ and $y$).",
    "At the origin the formula does not apply, so use the definition: $f(t, 0) = \\frac{0}{t^2} = 0$ for $t \\neq 0$, so the difference quotient is $\\frac{0-0}{t} = 0$ and $\\frac{\\partial f}{\\partial x}(0,0) = 0$.",
    "! At a special point (where $f$ is defined by a separate formula), compute partial derivatives from the definition with $f(a + te_i)$."
  ],
  25: [
    "Similarly $f(0,t) = 0$, so $\\frac{\\partial f}{\\partial y}(0,0) = 0$.",
    "Summary: both partial derivatives exist **everywhere**, including the origin, even though $f$ is not continuous at the origin. $\\frac{\\partial f}{\\partial y}$ is the same piecewise formula with $x(x^2+y^2) - xy \\cdot 2y$ on top (the notes leave it as dots)."
  ],
  26: [
    "c) Off the origin the partials are continuous (elementary functions) on the open set $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$, so by the criterion $f$ is differentiable there.",
    "At $(0,0)$: $f$ is not continuous, and differentiable implies continuous, so $f$ is **not** differentiable at $(0,0)$.",
    "! Lesson: existence of all partial derivatives does **not** imply differentiability, not even continuity. In one variable this cannot happen."
  ]
}
});
