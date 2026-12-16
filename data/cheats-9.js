// Formula sheet rows for Course 11 (writer 9): [what, meaning, docId, page, kind].
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  ["Lagrange function $L = f + \\lambda g$", "Candidates for extrema of $f$ on $\\{g = 0\\}$: solve $\\nabla L = 0$, $g = 0$; check $\\text{rank}(\\nabla g) =$ number of constraints.", "c11", 1, "m"],
  ["Second-order test on the constraint", "Fix $\\lambda$, write $d^2L$ at the point, eliminate increments with $dg = 0$; positive definite $\\Rightarrow$ min, negative definite $\\Rightarrow$ max.", "c11", 6, "m"],
  ["$\\|\\Delta\\| = \\max_i (x_i - x_{i-1})$", "Norm of a partition $a = x_0 \\le \\dots \\le x_n = b$: length of the longest piece.", "c11", 9, "d"],
  ["$\\sigma_\\Delta(f,\\xi) = \\sum f(\\xi_i)(x_i - x_{i-1})$", "Riemann sum, with intermediate points $\\xi_i \\in [x_{i-1}, x_i]$.", "c11", 9, "d"],
  ["$\\int_a^b f = \\lim_{\\|\\Delta\\|\\to 0} \\sigma_\\Delta(f,\\xi)$", "Riemann integrable: Riemann sums tend to one number $I$ for every choice of intermediate points.", "c11", 10, "d"],
  ["Continuous / monotonic $\\Rightarrow$ integrable $\\Rightarrow$ bounded", "Quick integrability facts on $[a,b]$.", "c11", 11, "t"],
  ["$f_n \\xrightarrow{u} f \\Rightarrow \\lim \\int_a^b f_n = \\int_a^b f$", "Limit and integral commute under uniform convergence (each $f_n$ integrable).", "c11", 11, "t"],
  ["Lebesgue negligible", "Coverable by countably many open intervals of total length $< \\varepsilon$ for every $\\varepsilon$; all countable sets are.", "c11", 13, "d"],
  ["Lebesgue criterion", "$f$ integrable on $[a,b]$ $\\iff$ $f$ bounded and $D_f$ (discontinuity set) negligible.", "c11", 14, "t"],
  ["$S_\\Delta(f) = \\sum M_i \\Delta x_i$, $s_\\Delta(f) = \\sum m_i \\Delta x_i$", "Upper and lower Darboux sums ($M_i$, $m_i$ = sup and inf of $f$ on the $i$-th piece).", "c11", 15, "d"],
  ["Darboux criterion", "$f$ integrable $\\iff$ $\\inf_\\Delta S_\\Delta = \\sup_\\Delta s_\\Delta$ $\\iff$ $\\forall\\varepsilon\\ \\exists\\Delta$: $S_\\Delta - s_\\Delta < \\varepsilon$.", "c11", 17, "t"],
  ["Showing non-integrability", "Find upper and lower Darboux integrals; if they differ (e.g. Dirichlet-type functions on $\\mathbb{Q}$ / irrationals), $f$ is not integrable.", "c11", 19, "m"],
  ["$\\int_a^b f = \\lim_{d\\to b^-} \\int_a^d f$", "Improper integral at $b$ (also $b = \\infty$); convergent if the limit is finite. Similarly at $a$, and a double independent limit on $(a,b)$.", "c11", 20, "d"],
  ["$\\int_1^\\infty \\frac{dx}{x^p}$", "Convergent $\\iff p > 1$ (value $\\frac{1}{p-1}$). Similarly $\\int_0^1 \\frac{dx}{x^p}$ convergent $\\iff p < 1$.", "c11", 31, "f"],
  ["Comparison with inequalities", "$0 \\le f \\le g$: $\\int g$ conv. $\\Rightarrow$ $\\int f$ conv.; $\\int f$ div. $\\Rightarrow$ $\\int g$ div.", "c11", 26, "t"],
  ["Comparison with limits", "$\\ell = \\lim f/g$: $\\ell \\in (0,\\infty)$ same nature; $\\ell = 0$ with $\\int g$ conv. gives conv.; $\\ell = \\infty$ with $\\int g$ div. gives div.", "c11", 27, "t"],
  ["Cauchy (integral) criterion", "$f \\ge 0$ decreasing: $\\int_a^\\infty f$ and $\\sum f(n)$ have the same nature.", "c11", 28, "t"],
  ["$\\Gamma(x) = \\int_0^\\infty t^{x-1}e^{-t}dt$", "$\\Gamma(1) = 1$, $\\Gamma(\\frac12) = \\sqrt\\pi$, $\\Gamma(x+1) = x\\Gamma(x)$, $\\Gamma(n+1) = n!$.", "c11", 29, "f"],
  ["$\\Gamma(x)\\Gamma(1-x) = \\frac{\\pi}{\\sin \\pi x}$", "Complement formula, $x \\in (0,1)$; e.g. $\\Gamma(\\frac14)\\Gamma(\\frac34) = \\pi\\sqrt2$.", "c11", 29, "f"],
  ["$B(x,y) = \\int_0^1 t^{x-1}(1-t)^{y-1}dt = \\frac{\\Gamma(x)\\Gamma(y)}{\\Gamma(x+y)}$", "Beta function; symmetric; trigonometric form $B(x,y) = 2\\int_0^{\\pi/2}\\sin^{2x-1}t\\cos^{2y-1}t\\,dt$.", "c11", 29, "f"],
  ["Integral via Beta", "Match $t^{x-1}(1-t)^{y-1}$ (or $\\sin^{2x-1}\\cos^{2y-1}$ on $[0,\\frac{\\pi}{2}]$, with the factor $\\frac12$), then use $B = \\Gamma\\Gamma/\\Gamma$.", "c11", 29, "m"]
]);
