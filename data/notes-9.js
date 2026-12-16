// Plain-language explanations for Course 11 (writer 9).
// One entry per page: "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c11: {
  1: [
    "Course 11 starts by finishing the topic of Course 10: **extrema with a constraint** (also called conditional or constrained extrema). We do not look for the smallest value of $f$ everywhere, only among points that satisfy the condition $xyz = 1$.",
    "Write the constraint as $g = 0$ with $g(x,y,z) = xyz - 1$; the allowed points form the set $A$. $(0,\\infty)^3$ means all triples of positive numbers.",
    "! Method of **Lagrange multipliers**: build $L = f + \\lambda g$ (the Lagrange function, $\\lambda$ is an unknown number called the multiplier) and solve $\\nabla L = 0$ together with $g = 0$.",
    "The conditions \"E open, $f, g$ of class $C^2$\" (twice differentiable with continuous second derivatives) are what the theorem needs."
  ],
  2: [
    "The system has 4 equations and 4 unknowns $x, y, z, \\lambda$: three partial derivatives of $L$ set to 0, plus the constraint itself.",
    "A typical trick for symmetric systems: subtract two equations. Here eq.2 minus eq.1 factors as $(x-y)(1 + \\lambda z) = 0$, so either $x = y$ or $1 + \\lambda z = 0$.",
    "In case I, $x \\ne 0$ because $x > 0$, so we may divide by $x$: $2 + \\lambda x = 0$, i.e. $x = -2/\\lambda$ (this forces $\\lambda < 0$)."
  ],
  3: [
    "Case I continued: all three coordinates turn out equal to $-2/\\lambda$. Putting them into $xyz = 1$ gives $(-2/\\lambda)^3 = 1$, so $\\lambda = -2$ and $x = y = z = 1$.",
    "Case II: substituting $z = -1/\\lambda$ into the first equation, the $y$ terms cancel and we are left with $-1/\\lambda = 0$, i.e. $z = 0$. Impossible: $1/\\lambda$ is never 0 (and $z$ must be positive).",
    "! The only candidate is $(1,1,1)$ with multiplier $\\lambda = -2$. Quick check: $f(1,1,1) = 3$."
  ],
  4: [
    "Before trusting a Lagrange candidate, check the **rank condition**: the Jacobian matrix of the constraints (here the single row $(g_x, g_y, g_z) = (yz, xz, xy)$) must have rank equal to the number of constraints. On $E$ all entries are positive, so the rank is 1.",
    "The notes write the row as $(xy, xz, xy)$; it should be $(yz, xz, xy)$. The conclusion (rank 1) is the same.",
    "Now the second-order test. Fix $\\lambda = -2$ in $L$ and compute the second partial derivatives. The pure ones are 0 because $L$ has no $x^2, y^2, z^2$ terms.",
    "! **Schwarz lemma** (Schwarz's theorem): for $C^2$ functions the mixed partial derivatives do not depend on the order: $L_{xy} = L_{yx}$."
  ],
  5: [
    "The other mixed derivatives: $L_{xz} = 1 - 2y$ and $L_{yz} = 1 - 2x$. At $(1,1,1)$ every mixed derivative equals $1 - 2 = -1$. (The notes write $\\partial z \\partial z$ where $\\partial z \\partial y$ is meant.)",
    "$d^2L(1,1,1)$ is the **second differential**: a quadratic form in the increments $dx, dy, dz$:",
    "$$ d^2L = L_{xx}dx^2 + L_{yy}dy^2 + L_{zz}dz^2 + 2(L_{xy}dx\\,dy + L_{xz}dx\\,dz + L_{yz}dy\\,dz). $$",
    "Its sign decides the type of extremum, but only in directions allowed by the constraint (next page)."
  ],
  6: [
    "Here $d^2L(1,1,1) = -2(dx\\,dy + dx\\,dz + dy\\,dz)$, which is not positive or negative for all increments (it is an indefinite form). That is why we restrict it to the constraint.",
    "! Differentiate the constraint: $dg = g_x dx + g_y dy + g_z dz = 0$. At $(1,1,1)$ this is $dx + dy + dz = 0$, so $dz = -dx - dy$. Substituting leaves a form in 2 variables ($3$ variables minus $1$ constraint).",
    "After expanding: $2dx^2 + 2dx\\,dy + 2dy^2$, which the notes rewrite as a sum of squares $dx^2 + dy^2 + (dx + dy)^2$, making the sign obvious."
  ],
  7: [
    "With $u_1 = dx$, $u_2 = dy$, the restricted form is $u_1^2 + u_2^2 + (u_1 + u_2)^2$. (The notes write $(u_1, u_2)^2$ in the first line, meaning $(u_1 + u_2)^2$.)",
    "It is $\\ge 0$ and equals 0 only at $(0,0)$: the restricted form is **positive definite**.",
    "! Rule: restricted $d^2L$ positive definite $\\Rightarrow$ constrained local minimum; negative definite $\\Rightarrow$ constrained local maximum.",
    "So $(1,1,1)$ is a local minimum of $xy + yz + xz$ on the surface $xyz = 1$, with value 3. (This matches AM-GM: $xy + yz + xz \\ge 3\\sqrt[3]{(xyz)^2} = 3$.)"
  ],
  8: [
    "New chapter: the **Riemann integral** (the definite integral $\\int_a^b f$ from high school, now defined precisely).",
    "! A **partition** of $[a,b]$ is a finite list of points $a = x_0 \\le x_1 \\le \\dots \\le x_n = b$ that cuts the interval into pieces $[x_{i-1}, x_i]$.",
    "Example: $0 \\le 0.5 \\le 1$ is a partition of $[0,1]$ into two pieces. $\\mathcal{D}([a,b])$ is the set of all partitions."
  ],
  9: [
    "The **norm** $\\|\\Delta\\|$ is the length of the longest piece: it measures how fine the partition is. For $0 \\le 0.2 \\le 1$ the norm is $0.8$.",
    "Intermediate points: pick one point $\\xi_i$ (the Greek letter xi) in each piece.",
    "! **Riemann sum**: $\\sigma_\\Delta(f,\\xi) = \\sum f(\\xi_i)(x_i - x_{i-1})$, the total area of rectangles of height $f(\\xi_i)$ and width $x_i - x_{i-1}$. $\\sigma$ is the Greek letter sigma.",
    "Example: $f(x) = x^2$ on $[0,1]$, $\\Delta: 0 \\le 0.5 \\le 1$, $\\xi = (0.5, 1)$ gives $0.25 \\cdot 0.5 + 1 \\cdot 0.5 = 0.625$."
  ],
  10: [
    "! $f$ is **integrable** (Riemann integrable) when its Riemann sums get as close as we want to one number $I$, as soon as the partition is fine enough, no matter which intermediate points we pick. That number is $\\int_a^b f(x)\\,dx$.",
    "In symbols: for every tolerance $\\varepsilon$ there is a fineness $\\delta_\\varepsilon$ such that $\\|\\Delta\\| < \\delta_\\varepsilon$ implies $|I - \\sigma_\\Delta(f,\\xi)| < \\varepsilon$.",
    "The limit, if it exists, is unique (like the limit of a sequence)."
  ],
  11: [
    "Three quick tests:",
    "- continuous on $[a,b]$ $\\Rightarrow$ integrable;",
    "- monotonic on $[a,b]$ $\\Rightarrow$ integrable (even with jumps);",
    "- integrable $\\Rightarrow$ bounded. Contrapositive: an unbounded function on $[a,b]$ is NOT Riemann integrable (e.g. $1/x$ on $(0,1]$ extended by $f(0) = 0$).",
    "! **Limit and integral can be swapped under uniform convergence**: if every $f_n$ is integrable and $f_n \\to f$ uniformly, then $f$ is integrable and $\\lim \\int_a^b f_n = \\int_a^b f$. Pointwise convergence is not enough."
  ],
  12: [
    "The theorem continues at the top: the limit of the integrals equals the integral of the limit.",
    "Exercise: the sequence $f_n(x) = \\left(\\frac{1+x}{e^{2x}}\\right)^n$ converges uniformly to 0 on $[\\frac12, 1]$ (done in the seminar on function sequences). Reason: $h(x) = (1+x)e^{-2x}$ is decreasing there with maximum $h(\\frac12) = 1.5/e \\approx 0.55 < 1$, so $\\sup|f_n| = 0.55^n \\to 0$.",
    "Each $f_n$ is continuous, hence integrable, so we may swap: the limit is $\\int_{1/2}^1 0\\,dx = 0$. (The notes write \"continuous on $[a,b]$\", meaning $[\\frac12, 1]$.)"
  ],
  13: [
    "! A set is **Lebesgue negligible** (has measure zero) if it can be covered by countably many open intervals of total length as small as we like.",
    "Example: $\\{0\\}$ is covered by the single interval $(-\\varepsilon/3, \\varepsilon/3)$, of length $\\frac{2\\varepsilon}{3} < \\varepsilon$, so $\\{0\\}$ is negligible.",
    "- at most countable sets (finite sets, $\\mathbb{N}$, $\\mathbb{Q}$) are negligible;",
    "- subsets of negligible sets are negligible;",
    "- countable unions of negligible sets are negligible.",
    "Intervals $[a,b]$ with $a < b$ are NOT negligible. The notes write $\\ell((c,d)) = d = c$; the length is $d - c$."
  ],
  14: [
    "$D_f$ is the set of points where $f$ is discontinuous.",
    "! **Lebesgue criterion**: $f$ is Riemann integrable on $[a,b]$ $\\iff$ $f$ is bounded and $D_f$ is Lebesgue negligible. In words: bounded, with \"few\" discontinuities.",
    "Exercise: $\\sin\\frac1x$ oscillates wildly near 0 and has no limit at 0, so $f$ is discontinuous at 0 whatever value $f(0)$ gets. Elsewhere it is continuous (a composition of continuous functions). Bounded by 15 since $|\\sin| \\le 1$."
  ],
  15: [
    "End of the exercise: $D_f = \\{0\\}$ is finite, hence negligible, so $f$ is integrable even though it is not continuous and not monotonic.",
    "Next: **Darboux sums**, a second way to describe integrability, for bounded $f$. On each piece take $M_i$ = the supremum (least upper bound) and $m_i$ = the infimum (greatest lower bound) of $f$.",
    "! Upper sum $S_\\Delta(f) = \\sum M_i(x_i - x_{i-1})$ (rectangles above the graph), lower sum $s_\\Delta(f) = \\sum m_i(x_i - x_{i-1})$ (rectangles below).",
    "Example: $f(x) = x$ on $[0,1]$, $\\Delta: 0 \\le 0.5 \\le 1$: $S = 0.5\\cdot0.5 + 1\\cdot0.5 = 0.75$, $s = 0 + 0.5\\cdot0.5 = 0.25$."
  ],
  16: [
    "! **Upper Darboux integral** = the infimum of all upper sums; **lower Darboux integral** = the supremum of all lower sums. Written with a bar above / below the integral sign.",
    "Every lower sum is at most every upper sum, so the lower integral is at most the upper integral.",
    "For $f(x) = x$ on $[0,1]$ both equal $\\frac12$."
  ],
  17: [
    "! **Darboux criterion**: $f$ (bounded) is integrable $\\iff$ upper integral = lower integral (and then that common value is $\\int_a^b f$) $\\iff$ for each $\\varepsilon$ some partition has $S_\\Delta - s_\\Delta < \\varepsilon$ $\\iff$ all fine enough partitions have $S_\\Delta - s_\\Delta < \\varepsilon$.",
    "The exercise is a **Dirichlet-type function**: 1 at rational points, $-1$ at irrational points. $\\mathbb{Q}$ is the set of rational numbers."
  ],
  18: [
    "Key fact: every interval of positive length contains both rational and irrational numbers (density of $\\mathbb{Q}$ and of $\\mathbb{R} \\setminus \\mathbb{Q}$). So on every real piece, $\\sup f = 1$ and $\\inf f = -1$.",
    "Pieces with $x_{i-1} = x_i$ have width 0 and contribute nothing, which is why the notes first restrict the sum to $x_{i-1} < x_i$.",
    "The widths add up to the whole length (a **telescoping sum**): $\\sum (x_i - x_{i-1}) = x_n - x_0 = 1$. So $S_\\Delta(f) = 1$ for every partition."
  ],
  19: [
    "Similarly $s_\\Delta(f) = -1$ for every partition.",
    "! So the upper integral is 1 and the lower integral is $-1$. They differ, so by the Darboux criterion $f$ is **not integrable**.",
    "Lebesgue's criterion agrees: this $f$ is discontinuous at every point of $[0,1]$, and $[0,1]$ is not negligible."
  ],
  20: [
    "New topic: **improper integrals**, i.e. integrals over unbounded intervals or of functions that blow up at an endpoint. The Riemann integral only handles bounded $f$ on bounded $[a,b]$.",
    "Idea from the picture: the area under $1/x^2$ from 1 to $\\infty$ is the limit of the areas from 1 to $d$ as $d \\to \\infty$.",
    "! Type I: $f$ on $[a,b)$ (problem at $b$, possibly $b = \\infty$): $\\int_a^b f = \\lim_{d \\to b,\\ d<b} \\int_a^d f$, when this limit exists in $\\overline{\\mathbb{R}} = \\mathbb{R} \\cup \\{\\pm\\infty\\}$.",
    "The notes write $[s,\\infty)$ and $f:[a,b]$; meant $[1,\\infty)$ and $[a,b)$."
  ],
  21: [
    "! **Convergent** improper integral: the limit exists and is finite. **Divergent**: otherwise (limit infinite or nonexistent).",
    "Example: $\\int_1^\\infty \\frac{dx}{x} = \\lim (\\ln d) = \\infty$: the integral exists in $\\overline{\\mathbb{R}}$ but is divergent.",
    "Type II: $f$ on $(a,b]$ (problem at $a$, possibly $a = -\\infty$): $\\int_a^b f = \\lim_{c \\to a,\\ c>a} \\int_c^b f$. The notes keep saying \"from above\"; for type II the problem is at the lower end."
  ],
  22: [
    "Type II convergence: same rule, the limit must be finite. Example: $\\int_0^1 \\frac{dx}{\\sqrt x} = \\lim_{c \\to 0^+} (2 - 2\\sqrt c) = 2$, convergent.",
    "! Type III: $f$ on $(a,b)$, problems at both ends: take a **double limit** $c \\to a$ and $d \\to b$ independently.",
    "Under the limit the notes write $d > a$; it should be $d < b$."
  ],
  23: [
    "End of type III: the value is the double limit, and the integral is convergent when that limit is finite.",
    "Example: $\\int_{-\\infty}^{\\infty} \\frac{dx}{1+x^2} = \\lim (\\arctan d - \\arctan c) = \\frac{\\pi}{2} - (-\\frac{\\pi}{2}) = \\pi$."
  ],
  24: [
    "Warning about $\\int_{-\\infty}^{\\infty}$: the two ends must go to infinity independently. Moving them together ($\\int_{-r}^r$, the symmetric limit) can hide divergence.",
    "Example: $f(x) = x$. $\\int_{-r}^r x\\,dx = 0$ for all $r$, so the symmetric limit is 0, but $\\int_c^d x\\,dx = \\frac{d^2 - c^2}{2}$ has no limit as $c \\to -\\infty$, $d \\to \\infty$ independently. So $\\int_{-\\infty}^\\infty x\\,dx$ does not exist.",
    "! If the double limit exists, the symmetric limit exists too and they are equal (not the other way round). The last line of the notes lacks $\\int_c^d$ in the right-hand limit."
  ],
  25: [
    "! To compute an integral with problems at both ends, split it at any point $\\alpha$ inside: $\\int_a^b = \\int_a^\\alpha + \\int_\\alpha^b$, provided the sum makes sense (not $\\infty - \\infty$).",
    "\"Can be calculated\" means: both pieces exist in $\\overline{\\mathbb{R}}$ and their sum is not of the form $\\infty + (-\\infty)$.",
    "The same idea defines integrals with a bad point $\\alpha$ inside $[a,b]$, e.g. $\\int_{-1}^1 \\frac{dx}{\\sqrt{|x|}} = 2 + 2 = 4$. (The notes write $[a,b] \\setminus \\{a\\}$; the excluded point is $\\alpha$.)"
  ],
  26: [
    "Most improper integrals cannot be computed exactly, so we need tests that decide convergence without computing. The criteria are stated for $[a,\\infty)$ and nonnegative functions; the other types work the same way.",
    "! **Comparison with inequalities**: if $0 \\le f \\le g$, then $\\int g$ convergent $\\Rightarrow$ $\\int f$ convergent, and $\\int f$ divergent $\\Rightarrow$ $\\int g$ divergent. (Smaller than finite is finite; bigger than infinite is infinite.)",
    "Example: $0 \\le \\frac{\\sin^2 x}{x^2} \\le \\frac{1}{x^2}$ on $[1,\\infty)$ and $\\int_1^\\infty \\frac{dx}{x^2} = 1$, so $\\int_1^\\infty \\frac{\\sin^2 x}{x^2}dx$ converges."
  ],
  27: [
    "! **Comparison with limits**: compute $\\ell = \\lim_{x\\to\\infty} \\frac{f(x)}{g(x)}$.",
    "- $0 < \\ell < \\infty$: $f$ and $g$ behave alike at infinity; same nature.",
    "- $\\ell = 0$: $f$ is much smaller; $\\int g$ convergent gives $\\int f$ convergent.",
    "- $\\ell = \\infty$: $f$ is much bigger; $\\int g$ divergent gives $\\int f$ divergent.",
    "Standard comparison functions: $g(x) = \\frac{1}{x^p}$, with $\\int_1^\\infty \\frac{dx}{x^p}$ convergent $\\iff p > 1$."
  ],
  28: [
    "! **Cauchy criterion** (the integral test): for $f \\ge 0$ decreasing, $\\int_a^\\infty f(x)\\,dx$ and the series $\\sum f(n)$ converge or diverge together. A decreasing function is monotonic, hence integrable on every $[a,d]$.",
    "Example: $\\sum \\frac{1}{n^2}$ converges because $\\int_1^\\infty \\frac{dx}{x^2}$ converges; $\\sum \\frac1n$ diverges because $\\int_1^\\infty \\frac{dx}{x}$ diverges. (The notes write $\\int_d^b f$ in i); it is $\\int_a^\\infty f$.)",
    "! **Gamma function** $\\Gamma(x) = \\int_0^\\infty t^{x-1}e^{-t}dt$ and **Beta function** $B(x,y) = \\int_0^1 t^{x-1}(1-t)^{y-1}dt$, both improper integrals that converge for $x, y > 0$."
  ],
  29: [
    "The properties you will use to compute integrals:",
    "- $\\Gamma(1) = 1$, $\\Gamma(\\frac12) = \\sqrt{\\pi}$;",
    "- $\\Gamma(x+1) = x\\Gamma(x)$, so $\\Gamma(n+1) = n!$ (Gamma extends the factorial). E.g. $\\Gamma(\\frac52) = \\frac32\\cdot\\frac12\\sqrt\\pi = \\frac{3\\sqrt\\pi}{4}$;",
    "- complement formula $\\Gamma(x)\\Gamma(1-x) = \\frac{\\pi}{\\sin \\pi x}$, e.g. $\\Gamma(\\frac14)\\Gamma(\\frac34) = \\pi\\sqrt2$;",
    "- $B(x,y) = \\frac{\\Gamma(x)\\Gamma(y)}{\\Gamma(x+y)}$, symmetric in $x, y$;",
    "- trigonometric form $B(x,y) = 2\\int_0^{\\pi/2}\\sin^{2x-1}t\\cos^{2y-1}t\\,dt$.",
    "! Exam pattern: rewrite an integral as a Beta function, then use $B = \\Gamma\\Gamma/\\Gamma$. Example: $\\int_0^1 \\sqrt{t}\\,(1-t)\\,dt = B(\\frac32, 2) = \\frac{4}{15}$. (The notes write $n \\in (0,\\infty)$ for $\\Gamma(1+n) = n!$; it is $n \\in \\mathbb{N}$.)"
  ],
  30: [
    "First exercise: straight from the definition. Antiderivative of $x^{-2}$ is $-\\frac1x$; as $d \\to \\infty$, $-\\frac1d \\to 0$, so the integral is 1. The area under $1/x^2$ from 1 to infinity is finite.",
    "Second exercise: we cannot easily compute $\\int \\frac{dx}{\\sqrt x + 1}$ in the limit, so compare. For large $x$, $\\sqrt x + 1 \\approx \\sqrt x$, so compare with $g = \\frac{1}{\\sqrt x}$.",
    "! Recipe: guess $g$ by keeping the dominant term, check $\\lim f/g \\in (0,\\infty)$, then decide $\\int g$."
  ],
  31: [
    "$\\int_1^\\infty \\frac{dx}{\\sqrt x}$ diverges ($p = \\frac12 \\le 1$), so $\\int_1^\\infty \\frac{dx}{\\sqrt x + 1}$ diverges too. The symbol $\\sim$ here means \"have the same nature\".",
    "! $\\int_1^\\infty \\frac{dx}{x^p}$: convergent for $p > 1$ (value $\\frac{1}{p-1}$), divergent for $p \\le 1$. Remember this; almost every comparison uses it."
  ]
}
});
