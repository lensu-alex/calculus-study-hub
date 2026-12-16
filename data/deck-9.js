// Typed slides for Course 11 (writer 9). Format: tools/DECK-GUIDE.md
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c11: {
  1: [
    "# Exercise: constrained extrema of $xy + yz + xz$",
    "[ex] **Exercise.** Let $f:(0,\\infty)^3 \\to \\mathbb{R}$, $f(x,y,z) = xy + yz + xz$. Find the local extremum points of $f$ subject to $xyz = 1$.",
    "[sol] Let $E = (0,\\infty)^3$,",
    "| $$ g: E \\to \\mathbb{R}, \\quad g(x,y,z) = xyz - 1 $$",
    "| and $A = \\{(x,y,z) \\in E \\mid g(x,y,z) = 0\\}$.",
    "| $E$ is open and $f, g$ are of class $C^2$. Let $L: E \\to \\mathbb{R}$,",
    "| $$ \\begin{aligned} L(x,y,z) &= f(x,y,z) + \\lambda\\, g(x,y,z) \\\\ &= xy + yz + xz + \\lambda(xyz - 1). \\end{aligned} $$",
    "| We find the critical points of $f$ constrained by $A$."
  ],
  2: [
    "# The Lagrange system",
    "$$ \\begin{cases} \\dfrac{\\partial L}{\\partial x} = 0 \\\\[4pt] \\dfrac{\\partial L}{\\partial y} = 0 \\\\[4pt] \\dfrac{\\partial L}{\\partial z} = 0 \\\\[4pt] g(x,y,z) = 0 \\end{cases} \\iff \\begin{cases} y + z + \\lambda yz = 0 \\\\ x + z + \\lambda xz = 0 \\\\ y + x + \\lambda xy = 0 \\\\ xyz = 1 \\end{cases} $$",
    "We subtract the first equation from the second and obtain:",
    "$$ x - y + \\lambda z(x - y) = 0 \\iff (x - y)(1 + \\lambda z) = 0. $$",
    "We have two cases.",
    "## Case I: $x = y$",
    "From the third equation:",
    "$$ 2x + \\lambda x^2 = 0 \\iff x(2 + \\lambda x) = 0 \\iff x = -\\frac{2}{\\lambda} \\quad (\\text{since } x \\in (0,\\infty)). $$"
  ],
  3: [
    "# Case I gives $(1,1,1)$; case II is impossible",
    "$$ y = x \\Rightarrow y = -\\frac{2}{\\lambda}. $$",
    "From the first equation:",
    "$$ -\\frac{2}{\\lambda} + z + \\lambda z \\cdot \\left(-\\frac{2}{\\lambda}\\right) = 0 \\iff -z = \\frac{2}{\\lambda} \\iff z = -\\frac{2}{\\lambda}. $$",
    "From the last equation:",
    "$$ -\\frac{8}{\\lambda^3} = 1 \\iff \\lambda^3 = -8 \\iff \\lambda = -2. $$",
    "Hence $(x,y,z) = (1,1,1)$.",
    "## Case II: $1 + \\lambda z = 0 \\iff z = -\\frac{1}{\\lambda}$",
    "From the first equation:",
    "$$ y - \\frac{1}{\\lambda} - \\lambda y \\cdot \\frac{1}{\\lambda} = 0 \\iff -\\frac{1}{\\lambda} = 0, $$",
    "which is a contradiction."
  ],
  4: [
    "# Rank condition and second derivatives",
    "$$ \\text{rank}\\begin{pmatrix} \\dfrac{\\partial g}{\\partial x} & \\dfrac{\\partial g}{\\partial y} & \\dfrac{\\partial g}{\\partial z} \\end{pmatrix} = \\text{rank}\\begin{pmatrix} yz & xz & xy \\end{pmatrix} = 1 \\quad \\forall (x,y,z) \\in E \\supset A, $$",
    "and $(1,1,1) \\in A$.",
    "[rem] The rank must equal the number of constraints (here only one: $g$).",
    "Therefore $(1,1,1)$ is the only critical point of $f$ subject to $g(x,y,z) = 0$. In this case ($\\lambda = -2$) we have $L: E \\to \\mathbb{R}$,",
    "$$ L(x,y,z) = xy + yz + xz - 2(xyz - 1). $$",
    "$$ \\frac{\\partial^2 L}{\\partial x^2} = \\frac{\\partial^2 L}{\\partial y^2} = \\frac{\\partial^2 L}{\\partial z^2} = 0 \\quad \\forall (x,y,z) \\in E $$",
    "$$ \\frac{\\partial^2 L}{\\partial x \\partial y} = 1 - 2z = \\frac{\\partial^2 L}{\\partial y \\partial x} \\quad \\forall (x,y,z) \\in E \\quad (\\text{Schwarz lemma}) $$",
    "~ Corrected: the notes write the row as $(xy\\ \\ xz\\ \\ xy)$; the partial derivatives of $g$ are $(yz,\\ xz,\\ xy)$."
  ],
  5: [
    "# The second differential $d^2L(1,1,1)$",
    "$$ \\frac{\\partial^2 L}{\\partial x \\partial z} = 1 - 2y = \\frac{\\partial^2 L}{\\partial z \\partial x}, \\qquad \\frac{\\partial^2 L}{\\partial y \\partial z} = 1 - 2x = \\frac{\\partial^2 L}{\\partial z \\partial y} \\quad \\forall (x,y,z) \\in E $$",
    "(both by the Schwarz lemma).",
    "Let $F(1,1,1): \\mathbb{R}^3 \\to \\mathbb{R}$, $F(1,1,1)(u) = d^2L(1,1,1)(u)^2$. We can write",
    "$$ \\begin{aligned} F(1,1,1) = {} & \\underbrace{L_{xx}}_{0}\\,dx^2 + \\underbrace{L_{yy}}_{0}\\,dy^2 + \\underbrace{L_{zz}}_{0}\\,dz^2 \\\\ & + 2\\Big(\\underbrace{L_{xy}}_{-1}\\,dx\\,dy + \\underbrace{L_{xz}}_{-1}\\,dx\\,dz + \\underbrace{L_{yz}}_{-1}\\,dy\\,dz\\Big), \\end{aligned} $$",
    "where all second derivatives are taken at $(1,1,1)$.",
    "~ Corrected: the notes write $\\frac{\\partial^2 L}{\\partial z \\partial z}$ for the symmetric partner of $\\frac{\\partial^2 L}{\\partial y \\partial z}$; it is $\\frac{\\partial^2 L}{\\partial z \\partial y}$."
  ],
  6: [
    "# Restricting to the constraint",
    "$$ F(1,1,1) = -2(dx\\,dy + dx\\,dz + dy\\,dz). $$",
    "We have $g(x,y,z) = 0 \\iff xyz - 1 = 0$. We differentiate the last equation and obtain:",
    "$$ yz\\,dx + xz\\,dy + xy\\,dz = 0. $$",
    "At $(1,1,1)$ the last equation becomes:",
    "$$ dx + dy + dz = 0 \\iff dz = -dx - dy. $$",
    "Let $F(1,1,1)_{\\text{constrained}}: \\mathbb{R}^{3-1} = \\mathbb{R}^2 \\to \\mathbb{R}$:",
    "$$ \\begin{aligned} F(1,1,1) &= -2\\big(dx\\,dy + dx(-dx - dy) + dy(-dx - dy)\\big) \\\\ &= -2\\big[dx\\,dy - (dx)^2 - dx\\,dy - dy\\,dx - (dy)^2\\big] \\\\ &= 2(dx)^2 + 2\\,dx\\,dy + 2(dy)^2 \\qquad (dx\\,dy = dy\\,dx) \\\\ &= (dx)^2 + (dy)^2 + (dx + dy)^2. \\end{aligned} $$"
  ],
  7: [
    "# $(1,1,1)$ is a constrained local minimum",
    "$$ F(1,1,1)_{\\text{constrained}}(u_1,u_2) = u_1^2 + u_2^2 + (u_1 + u_2)^2. $$",
    "Hence:",
    "1. $F(1,1,1)_{\\text{constrained}}(u_1,u_2) \\ge 0$ for all $(u_1,u_2) \\in \\mathbb{R}^2$;",
    "2. $F(1,1,1)_{\\text{constrained}}(u_1,u_2) = 0 \\iff u_1^2 + u_2^2 + (u_1+u_2)^2 = 0 \\iff u_1 = 0$ and $u_2 = 0 \\iff (u_1,u_2) = (0,0)$.",
    "So the constrained form is positive definite.",
    "[thm] Conclusion: $(1,1,1)$ is a local minimum point of $f$ constrained by $A$. $\\blacksquare$",
    "~ Corrected: the notes write $(u_1, u_2)^2$ in the first line; it is $(u_1 + u_2)^2$."
  ],
  8: [
    "# Integrable functions",
    "Let $a, b \\in \\mathbb{R}$, $a \\le b$, and $f:[a,b] \\to \\mathbb{R}$.",
    "[def] Partition: a set of points",
    "| $$ \\Delta: a = x_0 \\le x_1 \\le \\dots \\le x_n = b, \\quad n \\in \\mathbb{N}, $$",
    "| is called a **partition** of the interval $[a,b]$.",
    "[def] Notation: $\\mathcal{D}([a,b]) = \\{\\Delta \\mid \\Delta \\text{ is a partition of the interval } [a,b]\\}$."
  ],
  9: [
    "# Norm, intermediate points, Riemann sums",
    "[def] Let $\\Delta: a = x_0 \\le x_1 \\le \\dots \\le x_n = b$ be a partition of $[a,b]$.",
    "| 1. The number $\\|\\Delta\\| = \\max\\{x_i - x_{i-1} \\mid i = \\overline{1,n}\\}$ is called the **norm** of $\\Delta$.",
    "| 2. A system of points $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ is called a **system of intermediate points** associated to $\\Delta$ if $\\xi_i \\in [x_{i-1}, x_i]$ for all $i = \\overline{1,n}$.",
    "[def] Riemann sum: let $\\Delta$ be a partition of $[a,b]$ and $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ a system of intermediate points associated to $\\Delta$. The sum",
    "| $$ \\sigma_\\Delta(f,\\xi) = \\sum_{i=1}^{n} f(\\xi_i)(x_i - x_{i-1}) $$",
    "| is called the **Riemann sum** associated to $f$, $\\Delta$ and $\\xi$."
  ],
  10: [
    "# The Riemann integral",
    "[def] Integrable function: $f$ is **integrable** (on $[a,b]$) if $\\exists I \\in \\mathbb{R}$ such that $\\forall \\varepsilon > 0$, $\\exists \\delta_\\varepsilon > 0$ with the property that for every $\\Delta \\in \\mathcal{D}([a,b])$ with $\\|\\Delta\\| < \\delta_\\varepsilon$ and every system of intermediate points $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ associated to $\\Delta$, we have",
    "| $$ |I - \\sigma_\\Delta(f,\\xi)| < \\varepsilon. $$",
    "[rem] The real number $I$ from the definition, if it exists, is unique.",
    "[def] Notation: this number $I$ is denoted $\\displaystyle\\int_a^b f(x)\\,dx$."
  ],
  11: [
    "# Integrability theorems",
    "[thm] Theorem: if $f$ is continuous on $[a,b]$, then $f$ is integrable on $[a,b]$.",
    "[thm] Theorem: if $f$ is monotonic on $[a,b]$, then $f$ is integrable on $[a,b]$.",
    "[thm] Theorem: if $f$ is integrable on $[a,b]$, then $f$ is bounded on $[a,b]$.",
    "[thm] Theorem (permutation of the limit with the integral): let $(f_n)_n$ be a sequence of functions $f_n:[a,b] \\to \\mathbb{R}$, $n \\in \\mathbb{N}$, and $f:[a,b] \\to \\mathbb{R}$ such that:",
    "| 1. $f_n$ is integrable on $[a,b]$ for all $n \\in \\mathbb{N}$;",
    "| 2. $f_n \\xrightarrow[n\\to\\infty]{u} f$ (uniformly).",
    "| Then $f$ is integrable on $[a,b]$ and (next page) $\\lim\\limits_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x)\\,dx$."
  ],
  12: [
    "# Limit of integrals: an exercise",
    "$$ \\lim_{n\\to\\infty} \\int_a^b f_n(x)\\,dx = \\int_a^b f(x)\\,dx $$",
    "[ex] **Exercise.** Find $\\displaystyle\\lim_{n\\to\\infty} \\int_{1/2}^{1} \\frac{(1+x)^n}{e^{2nx}}\\,dx$.",
    "[sol] Let $f_n:[\\frac12, 1] \\to \\mathbb{R}$, $f_n(x) = \\dfrac{(1+x)^n}{e^{2nx}}$, $n \\in \\mathbb{N}^\\ast$.",
    "| We know (see Seminar 7 or 8) that $f_n \\xrightarrow[n\\to\\infty]{u} f$, where $f:[\\frac12,1] \\to \\mathbb{R}$, $f(x) = 0$.",
    "| $f_n$ is continuous on $[\\frac12,1]$ for all $n$ $\\Rightarrow$ $f_n$ is integrable on $[\\frac12,1]$ for all $n$.",
    "| By the theorem of permutation of the limit with the integral, $f$ is integrable and",
    "| $$ \\lim_{n\\to\\infty} \\int_{1/2}^{1} f_n(x)\\,dx = \\int_{1/2}^{1} 0\\,dx = 0. \\quad \\blacksquare $$"
  ],
  13: [
    "# Lebesgue negligible sets",
    "[def] Lebesgue negligible set: a set $A \\subset \\mathbb{R}$ is called **Lebesgue negligible** if $\\forall \\varepsilon > 0$, $\\exists (I_n)_n$ a sequence of open bounded intervals such that:",
    "| 1. $A \\subset \\bigcup_{n=0}^{\\infty} I_n$;",
    "| 2. $\\sum_{n=0}^{\\infty} \\ell(I_n) < \\varepsilon$, where $\\ell(I_n)$ is the length of $I_n$ (more exactly, $\\ell((c,d)) = d - c$ for $c, d \\in \\mathbb{R}$, $c \\le d$).",
    "[rem] Observations:",
    "| 1. Any at most countable set $A \\subset \\mathbb{R}$ is Lebesgue negligible.",
    "| 2. Any subset of a Lebesgue negligible set is Lebesgue negligible.",
    "| 3. Any at most countable union of Lebesgue negligible sets is Lebesgue negligible.",
    "~ Corrected: the notes write $\\ell((c,d)) = d = c$; the length is $d - c$."
  ],
  14: [
    "# Lebesgue criterion of integrability",
    "[def] Notation: $D_f = \\{x \\in [a,b] \\mid f \\text{ is not continuous at } x\\}$ (the set of discontinuity points).",
    "[thm] Theorem (Lebesgue criterion of integration): the following are equivalent:",
    "| 1. $f$ is integrable;",
    "| 2. $f$ is bounded and $D_f$ is Lebesgue negligible.",
    "[ex] **Exercise.** Let $f:[0,1] \\to \\mathbb{R}$, $f(x) = \\begin{cases} \\sin\\frac1x, & x \\in (0,1] \\\\ 15, & x = 0 \\end{cases}$. Show that $f$ is integrable.",
    "[sol] $|f(x)| \\le 15$ for all $x \\in [0,1]$ $\\Rightarrow$ $f$ is bounded.",
    "| $D_f \\subset \\{0\\}$ ($f$ is continuous on $(0,1]$), and $\\{0\\}$ is finite $\\Rightarrow$ $\\{0\\}$ is Lebesgue negligible (continued on the next page)."
  ],
  15: [
    "# Darboux sums",
    "[sol] $\\Rightarrow D_f$ is Lebesgue negligible (a subset of a negligible set). By the Lebesgue criterion of integration, it follows that $f$ is integrable. $\\blacksquare$",
    "In the sequel we assume that $f$ is bounded. Let $\\Delta: a = x_0 \\le x_1 \\le \\dots \\le x_n = b$ be a partition of $[a,b]$ and",
    "$$ M_i = \\sup\\{f(x) \\mid x \\in [x_{i-1}, x_i]\\}, \\qquad m_i = \\inf\\{f(x) \\mid x \\in [x_{i-1}, x_i]\\}, \\qquad i = \\overline{1,n}. $$",
    "[def] Darboux sums:",
    "| 1. $S_\\Delta(f) = \\sum_{i=1}^{n} M_i(x_i - x_{i-1})$ (**upper Darboux sum** associated to $f$ and $\\Delta$);",
    "| 2. $s_\\Delta(f) = \\sum_{i=1}^{n} m_i(x_i - x_{i-1})$ (**lower Darboux sum** associated to $f$ and $\\Delta$)."
  ],
  16: [
    "# Upper and lower Darboux integrals",
    "[def] Darboux integrals:",
    "| 1. $\\displaystyle\\overline{\\int_a^b} f(x)\\,dx = \\inf\\{S_\\Delta(f) \\mid \\Delta \\in \\mathcal{D}([a,b])\\}$ (**upper Darboux integral** of $f$);",
    "| 2. $\\displaystyle\\underline{\\int_a^b} f(x)\\,dx = \\sup\\{s_\\Delta(f) \\mid \\Delta \\in \\mathcal{D}([a,b])\\}$ (**lower Darboux integral** of $f$).",
    "[rem] Observations:",
    "| 1. $s_\\Delta(f) \\le S_\\Delta(f)$ for all $\\Delta \\in \\mathcal{D}([a,b])$;",
    "| 2. $\\displaystyle\\underline{\\int_a^b} f(x)\\,dx \\le \\overline{\\int_a^b} f(x)\\,dx$."
  ],
  17: [
    "# Darboux criterion of integrability",
    "[thm] Theorem (Darboux criterion of integration): the following are equivalent:",
    "| 1. $f$ is integrable on $[a,b]$;",
    "| 2. $\\overline{\\int_a^b} f(x)\\,dx = \\underline{\\int_a^b} f(x)\\,dx$, in which case $\\int_a^b f(x)\\,dx = \\overline{\\int_a^b} f(x)\\,dx = \\underline{\\int_a^b} f(x)\\,dx$;",
    "| 3. $\\forall \\varepsilon > 0$, $\\exists \\Delta_\\varepsilon \\in \\mathcal{D}([a,b])$ such that $S_{\\Delta_\\varepsilon}(f) - s_{\\Delta_\\varepsilon}(f) < \\varepsilon$;",
    "| 4. $\\forall \\varepsilon > 0$, $\\exists \\delta_\\varepsilon > 0$ such that for every $\\Delta \\in \\mathcal{D}([a,b])$ with $\\|\\Delta\\| < \\delta_\\varepsilon$ we have $S_\\Delta(f) - s_\\Delta(f) < \\varepsilon$.",
    "[ex] **Exercise.** Let $f:[0,1] \\to \\mathbb{R}$, $f(x) = \\begin{cases} 1, & x \\in [0,1] \\cap \\mathbb{Q} \\\\ -1, & x \\in [0,1] \\setminus \\mathbb{Q} \\end{cases}$. Calculate $\\overline{\\int_0^1} f(x)\\,dx$, $\\underline{\\int_0^1} f(x)\\,dx$ and specify if $f$ is integrable."
  ],
  18: [
    "# Computing the Darboux sums",
    "[sol] Let $\\Delta: 0 = x_0 \\le x_1 \\le \\dots \\le x_n = 1$ be a partition of $[0,1]$, and",
    "| $M_i = \\sup\\{f(x) \\mid x \\in [x_{i-1}, x_i]\\}$, $m_i = \\inf\\{f(x) \\mid x \\in [x_{i-1}, x_i]\\}$, $i = \\overline{1,n}$.",
    "| Every interval $[x_{i-1}, x_i]$ with $x_{i-1} < x_i$ contains both rationals and irrationals, so there $M_i = 1$ and $m_i = -1$; terms with $x_{i-1} = x_i$ are $0$.",
    "| $$ \\begin{aligned} S_\\Delta(f) &= \\sum_{i=1}^{n} M_i(x_i - x_{i-1}) = \\sum_{\\substack{i=1 \\\\ x_{i-1} < x_i}}^{n} M_i(x_i - x_{i-1}) = \\sum_{\\substack{i=1 \\\\ x_{i-1} < x_i}}^{n} 1\\cdot(x_i - x_{i-1}) = \\sum_{i=1}^{n} 1\\cdot(x_i - x_{i-1}) \\\\ &= (x_1 - x_0) + (x_2 - x_1) + \\dots + (x_n - x_{n-1}) = x_n - x_0 = 1 - 0 = 1. \\end{aligned} $$",
    "| $$ s_\\Delta(f) = \\sum_{i=1}^{n} m_i(x_i - x_{i-1}) = \\sum_{\\substack{i=1 \\\\ x_{i-1} < x_i}}^{n} m_i(x_i - x_{i-1}) = \\sum_{\\substack{i=1 \\\\ x_{i-1} < x_i}}^{n} (-1)(x_i - x_{i-1}) = \\sum_{i=1}^{n} (-1)(x_i - x_{i-1}) = \\dots $$"
  ],
  19: [
    "# $f$ is not integrable",
    "$$ \\dots = (-1)\\big[(x_1 - x_0) + (x_2 - x_1) + \\dots + (x_n - x_{n-1})\\big] = (-1)(1 - 0) = -1. $$",
    "Hence",
    "$$ \\overline{\\int_0^1} f(x)\\,dx = \\inf\\{S_\\Delta(f) \\mid \\Delta \\in \\mathcal{D}([0,1])\\} = \\inf\\{1\\} = 1, $$",
    "$$ \\underline{\\int_0^1} f(x)\\,dx = \\sup\\{s_\\Delta(f) \\mid \\Delta \\in \\mathcal{D}([0,1])\\} = \\sup\\{-1\\} = -1. $$",
    "[thm] $\\overline{\\int_0^1} f(x)\\,dx \\ne \\underline{\\int_0^1} f(x)\\,dx$ $\\Rightarrow$ $f$ is not integrable (Darboux criterion)."
  ],
  20: [
    "# Improper integrals",
    "Motivation: $f:[1,\\infty) \\to \\mathbb{R}$, $f(x) = \\dfrac{1}{x^2}$. What is $\\displaystyle\\int_1^\\infty f(x)\\,dx$?",
    "@scan 0.33 0.52",
    "The area under the graph of $1/x^2$ to the right of $x = 1$.",
    "## I. Integrals on $[a,b)$",
    "Let $-\\infty < a < b \\le \\infty$ and $f:[a,b) \\to \\mathbb{R}$ a function which is integrable on any interval $[a,d]$, $a < d < b$.",
    "[def] Improper integral: if $\\exists \\displaystyle\\lim_{\\substack{d\\to b \\\\ d<b}} \\int_a^d f(x)\\,dx \\in \\overline{\\mathbb{R}}$, its value is called the **improper integral** of $f$ on $[a,b)$ and is denoted $\\displaystyle\\int_a^b f(x)\\,dx$.",
    "~ Corrected: the notes write $f:[s,\\infty)$ and $f:[a,b]$; meant $[1,\\infty)$ and $[a,b)$ ($b$ may be $\\infty$)."
  ],
  21: [
    "# Convergent and divergent improper integrals",
    "[def] 1. The improper integral $\\int_a^b f(x)\\,dx$ (from above) is **convergent** if $\\displaystyle\\lim_{\\substack{d\\to b \\\\ d<b}} \\int_a^d f(x)\\,dx$ is finite.",
    "| 2. The improper integral $\\int_a^b f(x)\\,dx$ (from above) is **divergent** if it is not convergent.",
    "## II. Integrals on $(a,b]$",
    "Let $-\\infty \\le a < b < \\infty$ and $f:(a,b] \\to \\mathbb{R}$ a function which is integrable on any interval $[c,b]$, $a < c < b$.",
    "[def] If $\\exists \\displaystyle\\lim_{\\substack{c\\to a \\\\ c>a}} \\int_c^b f(x)\\,dx \\in \\overline{\\mathbb{R}}$, its value is called the **improper integral** of $f$ on $(a,b]$ and is denoted $\\displaystyle\\int_a^b f(x)\\,dx$."
  ],
  22: [
    "# Type II convergence; type III: integrals on $(a,b)$",
    "[def] 1. The improper integral $\\int_a^b f(x)\\,dx$ is **convergent** if $\\displaystyle\\lim_{\\substack{c\\to a \\\\ c>a}} \\int_c^b f(x)\\,dx$ is finite.",
    "| 2. The improper integral $\\int_a^b f(x)\\,dx$ is **divergent** if it is not convergent.",
    "## III. Integrals on $(a,b)$",
    "Let $-\\infty \\le a < b \\le \\infty$ and $f:(a,b) \\to \\mathbb{R}$ a function which is integrable on any interval $[c,d]$, $a < c < d < b$.",
    "[def] If $\\exists \\displaystyle\\lim_{\\substack{c\\to a,\\ c>a \\\\ d\\to b,\\ d<b}} \\int_c^d f(x)\\,dx \\in \\overline{\\mathbb{R}}$ (continued on the next page)",
    "~ Corrected: under the limit the notes write $d > a$; meant $d < b$. The notes say \"from above\" also for type II, where the problem is at the lower end $a$."
  ],
  23: [
    "# Improper integral on $(a,b)$ (continued)",
    "[def] its value is called the **improper integral** of $f$ on $(a,b)$ and it is denoted $\\displaystyle\\int_a^b f(x)\\,dx$.",
    "[def] 1. The improper integral $\\int_a^b f(x)\\,dx$ is **convergent** if $\\displaystyle\\lim_{\\substack{c\\to a,\\ c>a \\\\ d\\to b,\\ d<b}} \\int_c^d f(x)\\,dx$ is finite.",
    "| 2. The improper integral $\\int_a^b f(x)\\,dx$ is **divergent** if it is not convergent."
  ],
  24: [
    "# Two independent limits vs the symmetric limit",
    "[rem] In the context from above, in general,",
    "| $$ \\lim_{\\substack{c\\to-\\infty \\\\ d\\to\\infty}} \\int_c^d f(x)\\,dx \\ne \\lim_{r\\to\\infty} \\int_{-r}^{r} f(x)\\,dx. $$",
    "| It is possible for $\\lim\\limits_{r\\to\\infty} \\int_{-r}^{r} f(x)\\,dx$ to exist and for $\\lim\\limits_{c\\to-\\infty,\\ d\\to\\infty} \\int_c^d f(x)\\,dx$ not to exist.",
    "[thm] If $\\exists \\lim\\limits_{c\\to-\\infty,\\ d\\to\\infty} \\int_c^d f(x)\\,dx$, then $\\exists \\lim\\limits_{r\\to\\infty} \\int_{-r}^{r} f(x)\\,dx$ and",
    "| $$ \\lim_{r\\to\\infty} \\int_{-r}^{r} f(x)\\,dx = \\lim_{\\substack{c\\to-\\infty \\\\ d\\to\\infty}} \\int_c^d f(x)\\,dx. $$"
  ],
  25: [
    "# Splitting an improper integral",
    "[thm] Proposition: let $-\\infty \\le a < b \\le \\infty$ and $f:(a,b) \\to \\mathbb{R}$ a function which is integrable on any interval $[c,d]$, $a < c < d < b$. If $\\exists \\alpha \\in (a,b)$ such that the sum of the improper integrals $\\int_a^\\alpha f(x)\\,dx + \\int_\\alpha^b f(x)\\,dx$ can be calculated, then",
    "| $$ \\int_a^b f(x)\\,dx = \\int_a^\\alpha f(x)\\,dx + \\int_\\alpha^b f(x)\\,dx. $$",
    "[def] Let $a, b \\in \\mathbb{R}$, $a < b$ and $\\alpha \\in (a,b)$. Let $f:[a,b] \\setminus \\{\\alpha\\} \\to \\mathbb{R}$ such that the sum of the improper integrals $\\int_a^\\alpha f(x)\\,dx + \\int_\\alpha^b f(x)\\,dx$ can be calculated (continued on the next page).",
    "~ Corrected: the notes write $[a,b] \\setminus \\{a\\}$; the excluded point is $\\alpha$."
  ],
  26: [
    "# Criteria of convergence for improper integrals",
    "[def] (continued) We define $\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^\\alpha f(x)\\,dx + \\int_\\alpha^b f(x)\\,dx$.",
    "We give the criteria only for functions defined on $[a,\\infty)$, with $a \\in \\mathbb{R}$.",
    "[thm] 1) Comparison criterion with inequalities: let $f, g:[a,\\infty) \\to [0,\\infty)$ be two functions which are integrable on any interval $[a,d]$, $a < d\\ (< \\infty)$, such that $0 \\le f(x) \\le g(x)$ for all $x \\in [a,\\infty)$.",
    "| 1. If $\\int_a^\\infty g(x)\\,dx$ is convergent, then $\\int_a^\\infty f(x)\\,dx$ is convergent.",
    "| 2. If $\\int_a^\\infty f(x)\\,dx$ is divergent, then $\\int_a^\\infty g(x)\\,dx$ is divergent."
  ],
  27: [
    "# Comparison criterion with limits",
    "[thm] 2) Comparison criterion with limits: let $f, g:[a,\\infty) \\to [0,\\infty)$ be two functions which are integrable on any interval $[a,d]$, $a < d\\ (< \\infty)$, such that $g(x) > 0$ for all $x \\in [a,\\infty)$ and",
    "| $$ \\exists \\lim_{x\\to\\infty} \\frac{f(x)}{g(x)} = \\ell \\in [0,\\infty]. $$",
    "| 1. If $\\ell \\in (0,\\infty)$, then $\\int_a^\\infty f(x)\\,dx$ and $\\int_a^\\infty g(x)\\,dx$ have the same nature (i.e. they are both convergent or both divergent).",
    "| 2. If $\\ell = 0$ and $\\int_a^\\infty g(x)\\,dx$ is convergent, then $\\int_a^\\infty f(x)\\,dx$ is convergent.",
    "| 3. If $\\ell = \\infty$ and $\\int_a^\\infty g(x)\\,dx$ is divergent, then $\\int_a^\\infty f(x)\\,dx$ is divergent."
  ],
  28: [
    "# Cauchy criterion; Gamma and Beta functions",
    "[thm] 3) Cauchy criterion: let $f:[a,\\infty) \\to [0,\\infty)$ be a decreasing function (so $f$ is integrable on any interval $[a,d]$, $a < d\\ (<\\infty)$, being monotonic). The following are equivalent:",
    "| 1. $\\int_a^\\infty f(x)\\,dx$ is convergent;",
    "| 2. $\\sum_{n=p}^{\\infty} f(n)$ is convergent, where $p \\in [a,\\infty) \\cap \\mathbb{N}$.",
    "## Gamma ($\\Gamma$) and Beta ($B$) functions",
    "[def] 1. $\\Gamma:(0,\\infty) \\to (0,\\infty)$, $\\displaystyle\\Gamma(x) = \\int_0^\\infty t^{x-1} e^{-t}\\,dt$ (**Gamma function**);",
    "| 2. $B:(0,\\infty)\\times(0,\\infty) \\to (0,\\infty)$, $\\displaystyle B(x,y) = \\int_0^1 t^{x-1}(1-t)^{y-1}\\,dt$ (**Beta function**).",
    "~ Corrected: in i) the notes write $\\int_d^b f(x)$; the criterion is about $\\int_a^\\infty f(x)\\,dx$."
  ],
  29: [
    "# Properties of $\\Gamma$ and $B$",
    "[thm] Properties:",
    "| 1. $\\Gamma(1) = 1$",
    "| 2. $\\Gamma(\\frac12) = \\sqrt{\\pi}$",
    "| 3. $\\Gamma(1 + x) = x\\,\\Gamma(x)$ for all $x \\in (0,\\infty)$. In particular, $\\Gamma(1 + n) = n!$ for all $n \\in \\mathbb{N}$.",
    "| 4. $\\Gamma(x)\\cdot\\Gamma(1 - x) = \\dfrac{\\pi}{\\sin(\\pi x)}$ for all $x \\in (0,1)$",
    "| 5. $B(x,y) = \\dfrac{\\Gamma(x)\\cdot\\Gamma(y)}{\\Gamma(x+y)}$ for all $x, y \\in (0,\\infty)$",
    "| 6. $B(x,y) = B(y,x)$ for all $(x,y) \\in (0,\\infty)^2$",
    "| 7. $B(x,y) = 2\\displaystyle\\int_0^{\\pi/2} (\\sin t)^{2x-1}(\\cos t)^{2y-1}\\,dt$",
    "~ Corrected: the notes write $\\Gamma(1+n) = n!$ for $n \\in (0,\\infty)$; factorials need $n \\in \\mathbb{N}$."
  ],
  30: [
    "# Exercises: computing and testing improper integrals",
    "[ex] **Exercise.** Calculate $\\displaystyle\\int_1^\\infty \\frac{1}{x^2}\\,dx$.",
    "[sol] $$ \\int_1^\\infty \\frac{1}{x^2}\\,dx = \\lim_{d\\to\\infty} \\int_1^d x^{-2}\\,dx = \\lim_{d\\to\\infty} \\left(-\\frac1x \\Big|_1^d\\right) = \\lim_{d\\to\\infty}\\left(-\\frac1d + \\frac11\\right) = 1. \\quad \\blacksquare $$",
    "[ex] **Exercise.** Study the convergence of the improper integral $\\displaystyle\\int_1^\\infty \\frac{1}{\\sqrt{x} + 1}\\,dx$.",
    "[sol] Let $f:[1,\\infty) \\to [0,\\infty)$, $f(x) = \\dfrac{1}{\\sqrt x + 1}$, and $g:[1,\\infty) \\to [0,\\infty)$, $g(x) = \\dfrac{1}{\\sqrt x}$.",
    "| We have $g(x) > 0$ for all $x \\in [1,\\infty)$ and",
    "| $$ \\lim_{x\\to\\infty} \\frac{f(x)}{g(x)} = \\lim_{x\\to\\infty} \\frac{\\sqrt x}{\\sqrt x + 1} = 1 \\in (0,\\infty). $$"
  ],
  31: [
    "# The integral diverges",
    "[sol] By the comparison criterion with limits, it follows that $\\int_1^\\infty f(x)\\,dx \\sim \\int_1^\\infty g(x)\\,dx$ (same nature).",
    "| $$ \\int_1^\\infty g(x)\\,dx = \\lim_{d\\to\\infty} \\int_1^d \\frac{1}{\\sqrt x}\\,dx = \\lim_{d\\to\\infty}\\left(2\\sqrt x \\Big|_1^d\\right) = \\lim_{d\\to\\infty}(2\\sqrt d - 2\\sqrt 1) = \\infty. $$",
    "| Hence $\\int_1^\\infty g(x)\\,dx$ is divergent.",
    "| Therefore $\\int_1^\\infty f(x)\\,dx$ is divergent. $\\blacksquare$"
  ]
}
});
