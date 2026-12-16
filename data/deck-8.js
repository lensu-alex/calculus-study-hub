// Typed slides for Course 10 (writer 8). Format: tools/DECK-GUIDE.md
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c10: {
  1: [
    "# Functions of class $C^k$ and critical points",
    "[def] Class $C^k$: Let $p, q \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq D \\subset \\mathbb{R}^p$ with $D$ open, $k \\in \\mathbb{N}$ and $f: D \\to \\mathbb{R}^q$. We say that $f$ is **of class $C^k$** (on $D$) if $f$ admits all partial derivatives of order $k$ (on $D$) and these partial derivatives are continuous on $D$.",
    "[def] Critical point: Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $a \\in \\mathring{A}$ and $f: A \\to \\mathbb{R}$. We say that $a$ is a **critical point** of $f$ if $f$ is differentiable at $a$ and the differential $df(a): \\mathbb{R}^p \\to \\mathbb{R}$ has the property",
    "| $$ df(a)(u) = 0 \\quad \\forall u \\in \\mathbb{R}^p $$"
  ],
  2: [
    "# Critical points; local extremum points",
    "Equivalently (continuing the definition of a critical point):",
    "$$ a \\text{ is a critical point of } f \\iff f \\text{ is differentiable at } a \\text{ and } \\frac{\\partial f}{\\partial x_i}(a) = 0 \\quad \\forall i = \\overline{1,p}. $$",
    "[def] Local extremum points: Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $f: A \\to \\mathbb{R}$ and $a \\in A$. We say that $a$ is a local:",
    "| 1. **minimum point** of $f$ if $\\exists V \\in \\mathcal{V}_a$ such that $f(a) \\le f(x)$ for all $x \\in V \\cap A$;",
    "| 2. **maximum point** of $f$ if $\\exists V \\in \\mathcal{V}_a$ such that $f(a) \\ge f(x)$ for all $x \\in V \\cap A$;",
    "| 3. **extremum point** of $f$ if $a$ is a local minimum point or a local maximum point of $f$.",
    "~ $\\mathcal{V}_a$ denotes the set of neighbourhoods of $a$."
  ],
  3: [
    "# Fermat's theorem and the criterion of local extrema",
    "[thm] Fermat's Theorem: Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $f: A \\to \\mathbb{R}$ and $a \\in A$ such that:",
    "| 1. $a \\in \\mathring{A}$;",
    "| 2. $a$ is a local extremum point of $f$;",
    "| 3. $f$ is differentiable at $a$.",
    "| Then $a$ is a critical point of $f$.",
    "[thm] Criterion of local extrema: Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq D \\subset \\mathbb{R}^p$ with $D$ open, $f: D \\to \\mathbb{R}$ a function of class $C^2$ (on $D$) and $a \\in D$ a critical point of $f$. We denote by $Hf(a)$ the matrix defined on the next page."
  ],
  4: [
    "# The Hessian matrix and its leading minors",
    "$$ Hf(a) = \\begin{pmatrix} \\frac{\\partial^2 f}{\\partial x_1^2}(a) & \\frac{\\partial^2 f}{\\partial x_1 \\partial x_2}(a) & \\cdots & \\frac{\\partial^2 f}{\\partial x_1 \\partial x_p}(a) \\\\ \\vdots & \\vdots & & \\vdots \\\\ \\frac{\\partial^2 f}{\\partial x_p \\partial x_1}(a) & \\frac{\\partial^2 f}{\\partial x_p \\partial x_2}(a) & \\cdots & \\frac{\\partial^2 f}{\\partial x_p^2}(a) \\end{pmatrix} $$",
    "Let (the leading principal minors):",
    "$$ \\Delta_1 = \\frac{\\partial^2 f}{\\partial x_1^2}(a), \\qquad \\Delta_2 = \\begin{vmatrix} \\frac{\\partial^2 f}{\\partial x_1^2}(a) & \\frac{\\partial^2 f}{\\partial x_1 \\partial x_2}(a) \\\\ \\frac{\\partial^2 f}{\\partial x_2 \\partial x_1}(a) & \\frac{\\partial^2 f}{\\partial x_2^2}(a) \\end{vmatrix}, \\quad \\dots $$",
    "$$ \\Delta_p = \\begin{vmatrix} \\frac{\\partial^2 f}{\\partial x_1^2}(a) & \\cdots & \\frac{\\partial^2 f}{\\partial x_1 \\partial x_p}(a) \\\\ \\vdots & & \\vdots \\\\ \\frac{\\partial^2 f}{\\partial x_p \\partial x_1}(a) & \\cdots & \\frac{\\partial^2 f}{\\partial x_p^2}(a) \\end{vmatrix} = \\det(Hf(a)) $$"
  ],
  5: [
    "# Criterion of local extrema: the cases",
    "1. If $\\Delta_1 > 0, \\Delta_2 > 0, \\dots, \\Delta_p > 0$, i.e. $\\Delta_i > 0$ for all $i = \\overline{1,p}$, then $a$ is a **local minimum point** of $f$.",
    "2. If $\\Delta_1 < 0, \\Delta_2 > 0, \\dots, (-1)^p \\Delta_p > 0$, i.e. $(-1)^i \\Delta_i > 0$ for all $i = \\overline{1,p}$, then $a$ is a **local maximum point** of $f$.",
    "3. If $\\Delta_1 \\ge 0, \\Delta_2 \\ge 0, \\dots, \\Delta_p \\ge 0$, i.e. $\\Delta_i \\ge 0$ for all $i = \\overline{1,p}$,",
    "-- or $\\Delta_1 \\le 0, \\Delta_2 \\ge 0, \\dots, (-1)^p \\Delta_p \\ge 0$, i.e. $(-1)^i \\Delta_i \\ge 0$ for all $i = \\overline{1,p}$,",
    "~ Corrected: the notes write $\\Delta_1 \\ge 0$, $\\Delta_2 \\le 0$ in the second line; from $(-1)^i \\Delta_i \\ge 0$ it should be $\\Delta_1 \\le 0$, $\\Delta_2 \\ge 0$."
  ],
  6: [
    "# Criterion of local extrema (continued); an exercise",
    "-- and $\\exists i_0 \\in \\{1, 2, \\dots, p\\}$ such that $\\Delta_{i_0} = 0$, then this criterion **does not decide**.",
    "4. In all other cases, $a$ is **not** a local extremum point of $f$.",
    "[ex] **Exercise.** Let $f: \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = x^3 + 3xy^2 - 15x - 12y$. Find the local extremum points of $f$ and specify their nature.",
    "[sol] $\\mathbb{R}^2$ is an open set and $f$ is of class $C^2$ (on $\\mathbb{R}^2$). The critical points:",
    "| $$ \\begin{cases} \\frac{\\partial f}{\\partial x} = 0 \\\\ \\frac{\\partial f}{\\partial y} = 0 \\end{cases} \\iff \\begin{cases} 3x^2 + 3y^2 - 15 = 0 & \\mid :3 \\\\ 6xy - 12 = 0 & \\mid :6 \\end{cases} \\iff $$"
  ],
  7: [
    "# Exercise (continued): the critical points",
    "$$ \\begin{cases} x^2 + y^2 - 5 = 0 \\\\ xy = 2 \\end{cases} \\iff \\begin{cases} x^2 + \\frac{4}{x^2} - 5 = 0 \\\\ y = \\frac{2}{x} \\end{cases} $$",
    "We solve the equation $x^2 + \\frac{4}{x^2} - 5 = 0$ (multiply by $x^2$):",
    "$$ \\begin{aligned} &\\iff x^4 - 5x^2 + 4 = 0 \\iff x^4 - x^2 - 4x^2 + 4 = 0 \\\\ &\\iff (x^2 - 1)(x^2 - 4) = 0 \\iff (x-1)(x+1)(x-2)(x+2) = 0 \\end{aligned} $$",
    "Using $y = \\frac{2}{x}$: $x = \\pm 1 \\Rightarrow y = \\pm 2$ and $x = \\pm 2 \\Rightarrow y = \\pm 1$.",
    "The critical points of $f$ are $(1,2)$, $(-1,-2)$, $(2,1)$, $(-2,-1)$.",
    "## Second order partial derivatives",
    "$$ \\frac{\\partial^2 f}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right) = 6x, \\qquad \\frac{\\partial^2 f}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right) = 6x \\qquad \\forall (x,y) \\in \\mathbb{R}^2 $$"
  ],
  8: [
    "# Exercise (continued): the Hessian",
    "$$ \\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right) = 6y = \\frac{\\partial^2 f}{\\partial y \\partial x} \\quad \\text{(Schwarz's lemma)} $$",
    "$$ H_f(x,y) = \\begin{pmatrix} \\frac{\\partial^2 f}{\\partial x^2} & \\frac{\\partial^2 f}{\\partial x \\partial y} \\\\ \\frac{\\partial^2 f}{\\partial y \\partial x} & \\frac{\\partial^2 f}{\\partial y^2} \\end{pmatrix} = \\begin{pmatrix} 6x & 6y \\\\ 6y & 6x \\end{pmatrix} \\quad \\forall (x,y) \\in \\mathbb{R}^2 $$",
    "## At $(1,2)$",
    "$$ Hf(1,2) = \\begin{pmatrix} 6 & 12 \\\\ 12 & 6 \\end{pmatrix}, \\quad \\Delta_1 = 6 > 0, \\quad \\Delta_2 = \\begin{vmatrix} 6 & 12 \\\\ 12 & 6 \\end{vmatrix} = 36 - 144 = -108 < 0 $$",
    "$\\Rightarrow (1,2)$ is **not** a local extremum point of $f$.",
    "## At $(-1,-2)$",
    "$$ Hf(-1,-2) = \\begin{pmatrix} -6 & -12 \\\\ -12 & -6 \\end{pmatrix}, \\quad \\Delta_1 = -6 < 0, \\quad \\Delta_2 = 36 - 144 = -108 < 0 $$"
  ],
  9: [
    "# Exercise (continued): the local minimum and maximum",
    "$\\Rightarrow (-1,-2)$ is **not** a local extremum point of $f$.",
    "## At $(2,1)$",
    "$$ Hf(2,1) = \\begin{pmatrix} 12 & 6 \\\\ 6 & 12 \\end{pmatrix}, \\quad \\Delta_1 = 12 > 0, \\quad \\Delta_2 = 144 - 36 = 108 > 0 $$",
    "$\\Rightarrow (2,1)$ is a **local minimum point** of $f$.",
    "~ Corrected: the notes write $(1,2)$ here; the point being checked is $(2,1)$.",
    "## At $(-2,-1)$",
    "$$ Hf(-2,-1) = \\begin{pmatrix} -12 & -6 \\\\ -6 & -12 \\end{pmatrix}, \\quad \\Delta_1 = -12 < 0, \\quad \\Delta_2 = \\begin{vmatrix} -12 & -6 \\\\ -6 & -12 \\end{vmatrix} = 144 - 36 = 108 > 0 $$",
    "$\\Rightarrow (-2,-1)$ is a **local maximum point** of $f$. $\\blacksquare$"
  ],
  10: [
    "# Implicit Function Theorem (the particular case)",
    "[thm] Implicit Function Theorem (particular case): Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq D \\subset \\mathbb{R}^{p+1}$ with $D$ open, $(x^0, y^0) \\in D$, where $x^0 = (x_1^0, x_2^0, \\dots, x_p^0)$, and $F: D \\to \\mathbb{R}$ with the properties:",
    "| 1. $F(x^0, y^0) = 0$;",
    "| 2. $F$ is of class $C^1$ (on $D$);",
    "| 3. $\\frac{\\partial F}{\\partial y}(x^0, y^0) \\neq 0$.",
    "| Then there exist an open $U = \\mathring{U} \\in \\mathcal{V}_{x^0}$, an open $V = \\mathring{V} \\in \\mathcal{V}_{y^0}$ and a **unique** $f: U \\to V$ such that:",
    "| a) $f(x^0) = y^0$;",
    "| b) $F(x, f(x)) = 0$ for all $x = (x_1, x_2, \\dots, x_p) \\in U$;",
    "| c) $f$ is of class $C^1$ (on $U$) and (next page)"
  ],
  11: [
    "# The implicit function and its derivative",
    "$$ \\frac{\\partial f}{\\partial x_i}(x) = -\\frac{\\frac{\\partial F}{\\partial x_i}(x, f(x))}{\\frac{\\partial F}{\\partial y}(x, f(x))} \\qquad \\forall x \\in U, \\ \\forall i = \\overline{1,p} $$",
    "(the denominator is $\\neq 0$ on $U$).",
    "~ Corrected: the notes write $\\frac{\\partial f}{\\partial x_i}(a)$ on the left; it is $\\frac{\\partial f}{\\partial x_i}(x)$.",
    "[rem] In the context of the preceding theorem, if at 2) $F$ is of class $C^k$, then at c) $f$ is of class $C^k$ (here $k \\in \\mathbb{N}^\\ast$).",
    "[rem] Notation: the function $f$ from the Implicit Function Theorem (I.F.T.) is denoted by $y$.",
    "[def] Implicit function: The function $f$ (denoted $y$) from the I.F.T. is called the **implicit function associated to the equation** $F(x,y) = 0$.",
    "[ex] **Exercise.** Show that the equation $x^2 - 2xy + y^2 + x + y = 2$ defines, in a neighbourhood of $(1,1)$, the implicit (next page)"
  ],
  12: [
    "# Exercise: checking the hypotheses of the I.F.T.",
    "[ex] … function $y = y(x)$, and calculate $y'(1)$ $\\left(= \\frac{\\partial y}{\\partial x}(1)\\right)$.",
    "[sol] Let $D = \\mathbb{R}^2$ and $F: D \\to \\mathbb{R}$, $F(x,y) = x^2 - 2xy + y^2 + x + y - 2$. $D$ is open.",
    "| 1. $F(1,1) = 1 - 2 + 1 + 1 + 1 - 2 = 0$.",
    "| 2. For all $(x,y) \\in D$:",
    "| $$ \\frac{\\partial F}{\\partial x}(x,y) = 2x - 2y + 1, \\qquad \\frac{\\partial F}{\\partial y}(x,y) = -2x + 2y + 1. $$",
    "| $\\frac{\\partial F}{\\partial x}$ and $\\frac{\\partial F}{\\partial y}$ are continuous on $D$ (operations with elementary functions) and $D$ is open $\\Rightarrow F$ is of class $C^1$ (on $D$).",
    "| 3. $\\frac{\\partial F}{\\partial y}(1,1) = -2 + 2 + 1 = 1 \\neq 0$."
  ],
  13: [
    "# Exercise (continued): the implicit function $y(x)$",
    "From now on, $y$ is a **function**, not a variable.",
    "By the I.F.T. there exist open sets $U = \\mathring{U} \\in \\mathcal{V}_1$, $V = \\mathring{V} \\in \\mathcal{V}_1$ and a unique $y: U \\to V$ such that:",
    "- a) $y(1) = 1$;",
    "- b) $F(x, y(x)) = 0$ for all $x \\in U$;",
    "- c) $y$ is of class $C^1$ (on $U$) and",
    "$$ y'(x) = \\frac{\\partial y}{\\partial x}(x) = -\\frac{\\frac{\\partial F}{\\partial x}(x, y(x))}{\\frac{\\partial F}{\\partial y}(x, y(x))} \\qquad \\forall x \\in U. $$",
    "To find $y'(1)$ we have two methods.",
    "## Method I: using a) and c)",
    "$$ y'(x) = \\frac{\\partial y}{\\partial x}(x) = -\\frac{\\frac{\\partial F}{\\partial x}(x, y(x))}{\\frac{\\partial F}{\\partial y}(x, y(x))} = \\dots $$"
  ],
  14: [
    "# Exercise (continued): $y'(1)$ by two methods",
    "$$ \\dots = -\\frac{2x - 2y(x) + 1}{-2x + 2y(x) + 1} = \\frac{-2x + 2y(x) - 1}{-2x + 2y(x) + 1} \\quad \\forall x \\in U \\Rightarrow $$",
    "$$ y'(1) = \\frac{-2 \\cdot 1 + 2y(1) - 1}{-2 \\cdot 1 + 2y(1) + 1} \\overset{y(1) = 1}{=} \\frac{-2 + 2 - 1}{-2 + 2 + 1} = -1 $$",
    "## Method II: using a) and b)",
    "From b) we know that $F(x, y(x)) = 0$ for all $x \\in U$, hence",
    "$$ x^2 - 2x\\,y(x) + y^2(x) + x + y(x) - 2 = 0 \\quad \\forall x \\in U. \\qquad (\\ast) $$",
    "We differentiate the equality $(\\ast)$ with respect to $x$ and obtain:",
    "$$ \\begin{aligned} &2x - 2y(x) - 2x\\,y'(x) + 2y(x)\\,y'(x) + 1 + y'(x) = 0 \\\\ \\iff\\ &(-2x + 2y(x) + 1)\\,y'(x) = -2x + 2y(x) - 1 \\\\ \\iff\\ &y'(x) = \\frac{-2x + 2y(x) - 1}{-2x + 2y(x) + 1} \\quad \\forall x \\in U \\Rightarrow \\end{aligned} $$"
  ],
  15: [
    "# Method II (end); the I.F.T. in the general case",
    "$$ y'(1) = \\frac{-2 \\cdot 1 + 2y(1) - 1}{-2 \\cdot 1 + 2y(1) + 1} \\overset{y(1) = 1}{=} \\frac{-2 + 2 - 1}{-2 + 2 + 1} = -1 \\qquad \\blacksquare $$",
    "[thm] Implicit Function Theorem (general case): Let $p, q \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq D \\subset \\mathbb{R}^{p+q}$ with $D$ open, $(x^0, y^0) \\in D$, where",
    "| $$ x^0 = (x_1^0, x_2^0, \\dots, x_p^0), \\qquad y^0 = (y_1^0, y_2^0, \\dots, y_q^0), $$",
    "| and $F: D \\to \\mathbb{R}^q$, $F = (F_1, F_2, \\dots, F_q)$, with the properties (next page):"
  ],
  16: [
    "# General I.F.T.: hypotheses",
    "1. $F(x^0, y^0) = (0, 0, \\dots, 0) \\in \\mathbb{R}^q$ ($q$ components);",
    "2. $F$ is of class $C^1$ (on $D$);",
    "3. $\\frac{\\partial(F_1, F_2, \\dots, F_q)}{\\partial(y_1, y_2, \\dots, y_q)}(x^0, y^0) \\neq 0$, where the **Jacobian** is the notation",
    "$$ \\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)} = \\begin{vmatrix} \\frac{\\partial F_1}{\\partial y_1} & \\frac{\\partial F_1}{\\partial y_2} & \\cdots & \\frac{\\partial F_1}{\\partial y_q} \\\\ \\vdots & \\vdots & & \\vdots \\\\ \\frac{\\partial F_q}{\\partial y_1} & \\frac{\\partial F_q}{\\partial y_2} & \\cdots & \\frac{\\partial F_q}{\\partial y_q} \\end{vmatrix} $$",
    "~ The notes do not write \"$\\neq 0$\" in hypothesis 3; it is needed (it is the analogue of $\\frac{\\partial F}{\\partial y}(x^0, y^0) \\neq 0$ and it is the denominator on the next page).",
    "Then there exist an open $U = \\mathring{U} \\in \\mathcal{V}_{x^0}$, an open $V = \\mathring{V} \\in \\mathcal{V}_{y^0}$ and a unique $f: U \\to V$, $f = (f_1, \\dots, f_q)$, such that:",
    "- a) $f(x^0) = y^0$;"
  ],
  17: [
    "# General I.F.T.: conclusions",
    "- b) $F(x, f(x)) = (0, \\dots, 0) \\in \\mathbb{R}^q$ ($q$ components) for all $x \\in U$;",
    "- c) $f$ is of class $C^1$ (on $U$) (hence $f_1, f_2, \\dots, f_q$ are of class $C^1$ on $U$) and",
    "$$ \\frac{\\partial f_1}{\\partial x_i}(x) = -\\frac{\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(x_i, y_2, \\dots, y_q)}(x, f(x))}{\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)}(x, f(x))} \\qquad \\forall x \\in U, \\ \\forall i = \\overline{1,p} $$",
    "$$ \\vdots $$",
    "$$ \\frac{\\partial f_q}{\\partial x_i}(x) = -\\frac{\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_{q-1}, x_i)}(x, f(x))}{\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)}(x, f(x))} \\qquad \\forall x \\in U, \\ \\forall i = \\overline{1,p} $$",
    "[rem] In the numerator of $\\frac{\\partial f_j}{\\partial x_i}$, the variable $y_j$ is replaced by $x_i$ (Cramer's rule)."
  ],
  18: [
    "# Constrained extrema",
    "Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq E \\subset \\mathbb{R}^p$, $\\emptyset \\neq A \\subset E$, $a \\in A$ and $f: E \\to \\mathbb{R}$.",
    "[def] Local extrema relative to $A$: We say that $a$ is a local:",
    "| 1. **minimum point of $f$ relative to $A$** if $\\exists V \\in \\mathcal{V}_a$ such that $f(a) \\le f(x)$ for all $x \\in V \\cap A$;",
    "| 2. **maximum point of $f$ relative to $A$** if $\\exists V \\in \\mathcal{V}_a$ such that $f(a) \\ge f(x)$ for all $x \\in V \\cap A$;",
    "| 3. **extremum point of $f$ relative to $A$** if $a$ is a local minimum point or a local maximum point of $f$ relative to $A$.",
    "~ Corrected: the notes stop at \"local minimum point of $f$ relative to $A$\"; an extremum is a minimum **or** a maximum.",
    "[rem] If $A = E$, we omit the phrase \"relative to $A$\"."
  ],
  19: [
    "# Extrema subject to equations",
    "[def] Constrained extrema: The local extremum points of $f$ relative to $A$ are also called local extremum points of $f$ **constrained by $A$**.",
    "Let $k \\in \\mathbb{N}^\\ast$ with $1 \\le k < p$ and $g_1, g_2, \\dots, g_k: E \\to \\mathbb{R}$. We assume that",
    "$$ A = \\{x \\in E \\mid g_1(x) = \\dots = g_k(x) = 0\\}. $$",
    "[def] Extrema subject to constraints: The local extremum points of $f$ constrained by $A$ (with $A$ as above) are called local extremum points of $f$ **subject to** $g_1(x) = g_2(x) = \\dots = g_k(x) = 0$."
  ],
  20: [
    "# Lagrange's Multipliers Theorem",
    "We consider the system",
    "$$ (1) \\quad \\begin{cases} g_1(x) = 0 \\\\ g_2(x) = 0 \\\\ \\quad \\vdots \\\\ g_k(x) = 0 \\end{cases} $$",
    "In the sequel, we assume that $E$ is open.",
    "[thm] Lagrange's Multipliers Theorem: Let $a \\in A$. Assume that $\\exists V \\in \\mathcal{V}_a$, $V \\subset E$, such that $f, g_1, g_2, \\dots, g_k$ admit all partial derivatives (of order 1) on $V$ and these partial derivatives are continuous at $a$. Assume also that",
    "| $$ \\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right)_{1 \\le i \\le k,\\ 1 \\le j \\le p} = k. $$",
    "| If $a$ is a local extremum point of $f$ relative to $A$, then there exist $\\lambda_1, \\lambda_2, \\dots, \\lambda_k \\in \\mathbb{R}$ such that (next page)"
  ],
  21: [
    "# The Lagrangian and constrained critical points",
    "$$ (2) \\quad \\begin{cases} \\frac{\\partial L}{\\partial x_1}(a) = 0 \\\\ \\quad \\vdots \\\\ \\frac{\\partial L}{\\partial x_p}(a) = 0 \\end{cases} \\qquad \\text{where } L: E \\to \\mathbb{R}, \\ L(x) = f(x) + \\sum_{i=1}^{k} \\lambda_i g_i(x). $$",
    "~ Corrected: the notes end the system with $\\frac{\\partial L}{\\partial x_k}$; there is one equation for each variable, up to $x_p$.",
    "[def] Constrained critical point: 1) Any point $a \\in A$ (hence a solution of system (1)) such that",
    "| - $\\exists V \\in \\mathcal{V}_a$ on which $f, g_1, \\dots, g_k$ admit all partial derivatives (of order 1), continuous at $a$,",
    "| - $\\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right)_{1 \\le i \\le k;\\ 1 \\le j \\le p} = k$,",
    "| - $a$ is a solution of system (2) for some values $\\lambda_1, \\dots, \\lambda_k \\in \\mathbb{R}$,",
    "| is called a (next page)"
  ],
  22: [
    "# Lagrange multipliers and the Lagrangian",
    "[def] (continued): … **critical point of $f$ constrained by $A$** (or a critical point of $f$ relative to $A$, or a critical point of $f$ subject to $g_1(x) = g_2(x) = \\dots = g_k(x) = 0$).",
    "| 2) The values $\\lambda_1, \\lambda_2, \\dots, \\lambda_k$ from the preceding theorem are called **Lagrange's multipliers**.",
    "| 3) The function $L$ from the preceding theorem is called the **Lagrangian** of the extremum problem.",
    "[rem] The values $\\lambda_1, \\lambda_2, \\dots, \\lambda_k$ change together with the constrained critical point: each critical point comes with its own multipliers."
  ],
  23: [
    "# Algorithm for finding constrained critical points",
    "We assume that $f, g_1, \\dots, g_k$ are of class $C^1$ (on $E$).",
    "1. Define $L: E \\to \\mathbb{R}$, $L(x) = f(x) + \\sum_{i=1}^{k} \\lambda_i g_i(x)$, with $\\lambda_1, \\dots, \\lambda_k \\in \\mathbb{R}$ unknown.",
    "2. Solve the system",
    "$$ \\begin{cases} \\frac{\\partial L}{\\partial x_1}(x) = 0 \\\\ \\quad \\vdots \\\\ \\frac{\\partial L}{\\partial x_p}(x) = 0 \\\\ g_1(x) = 0 \\\\ \\quad \\vdots \\\\ g_k(x) = 0 \\end{cases} $$",
    "($p + k$ unknowns $x_1, \\dots, x_p, \\lambda_1, \\dots, \\lambda_k$ and $p + k$ equations)."
  ],
  24: [
    "# Algorithm (continued)",
    "3. If $(a_1, \\dots, a_p, \\lambda_1, \\dots, \\lambda_k)$ is a solution of the system from step 2 and",
    "$$ \\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a_1, \\dots, a_p)\\right)_{1 \\le i \\le k,\\ 1 \\le j \\le p} = k, $$",
    "then $(a_1, \\dots, a_p)$ is a critical point of $f$ relative to $A$.",
    "[rem] The local extremum points of $f$ relative to $A$ are found among these critical points of $f$ relative to $A$.",
    "In the sequel we give sufficient conditions for the critical points relative to $A$ to be local extremum points."
  ],
  25: [
    "# Sufficient conditions: the setting",
    "We assume that $E$ is open and $f, g_1, \\dots, g_k$ are of class $C^2$ (on $E$).",
    "Let $a \\in E$ be a critical point of $f$ relative to $A$. This means that:",
    "- $a$ is a solution of system (1),",
    "- $\\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right)_{1 \\le i \\le k,\\ 1 \\le j \\le p} = k$, and",
    "- there exist $\\lambda_1, \\lambda_2, \\dots, \\lambda_k \\in \\mathbb{R}$ such that $a$ is a solution of system (2).",
    "Of course $a = (a_1, a_2, \\dots, a_p) \\in A \\subset \\mathbb{R}^p$.",
    "Let $L: E \\to \\mathbb{R}$, $L(x) = f(x) + \\sum_{i=1}^{k} \\lambda_i g_i(x)$ (the function from system (2)).",
    "$f, g_1, \\dots, g_k$ are of class $C^2$ (on $E$) $\\Rightarrow$"
  ],
  26: [
    "# The second differential of the Lagrangian",
    "$\\Rightarrow L$ is of class $C^2$ (on $E$). We consider $d^2L(a): \\mathbb{R}^p \\times \\mathbb{R}^p \\to \\mathbb{R}$,",
    "$$ d^2L(a)(u,v) = \\sum_{i,j=1}^{p} \\frac{\\partial^2 L}{\\partial x_i \\partial x_j}(a)\\, u_i v_j. $$",
    "We have",
    "$$ d^2L(a)(u,u) = \\sum_{i,j=1}^{p} \\frac{\\partial^2 L}{\\partial x_i \\partial x_j}(a)\\, u_i u_j \\qquad \\forall u = (u_1, \\dots, u_p) \\in \\mathbb{R}^p. $$",
    "~ The notes write $v_i u_j$ in the first sum (the same thing, by Schwarz) and leave the second sum unfinished; completed here.",
    "We define $F(a): \\mathbb{R}^p \\to \\mathbb{R}$, $F(a)(u) = d^2L(a)(u,u)$. We can write",
    "$$ F(a) = \\sum_{i,j=1}^{p} \\frac{\\partial^2 L}{\\partial x_i \\partial x_j}(a)\\, dx_i\\, dx_j. $$",
    "We differentiate the equations of system (1) at the point $a$ and obtain (next page):"
  ],
  27: [
    "# Differentiating the constraints",
    "$$ \\begin{cases} \\frac{\\partial g_1}{\\partial x_1}(a)\\, dx_1 + \\dots + \\frac{\\partial g_1}{\\partial x_p}(a)\\, dx_p = 0 \\\\ \\quad \\vdots \\\\ \\frac{\\partial g_k}{\\partial x_1}(a)\\, dx_1 + \\dots + \\frac{\\partial g_k}{\\partial x_p}(a)\\, dx_p = 0 \\end{cases} $$",
    "Because the rank of the matrix of this system equals $k$ (more exactly $\\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right)_{1 \\le i \\le k,\\ 1 \\le j \\le p} = k$), we can write $k$ of the differentials in terms of the other $p - k$.",
    "We assume that",
    "$$ \\frac{\\partial(g_1, \\dots, g_k)}{\\partial(x_{p-k+1}, \\dots, x_p)}(a) \\neq 0. $$",
    "Hence we can write $dx_{p-k+1}, \\dots, dx_p$ in terms of $dx_1, \\dots, dx_{p-k}$."
  ],
  28: [
    "# The constrained quadratic form",
    "After this substitution, we define $F(a)_{\\text{constrained}}: \\mathbb{R}^{p-k} \\to \\mathbb{R}$,",
    "$$ F(a)_{\\text{constrained}} = \\sum_{i,j=1}^{p-k} A_{ij}\\, dx_i\\, dx_j, $$",
    "i.e.",
    "$$ F(a)_{\\text{constrained}}(u) = \\sum_{i,j=1}^{p-k} A_{ij}\\, u_i u_j \\qquad \\forall u = (u_1, \\dots, u_{p-k}) \\in \\mathbb{R}^{p-k}. $$",
    "~ Corrected: the notes write the upper limit of the sums as $p-1$ and $p$; both are $p-k$ (there are $p-k$ free differentials).",
    "More exactly: in the expression of $F(a)$ we replaced $dx_{p-k+1}, \\dots, dx_p$ by expressions in $dx_1, \\dots, dx_{p-k}$."
  ],
  29: [
    "# Sufficient conditions for constrained extrema",
    "[thm] Sufficient conditions:",
    "| 1. If $F(a)_{\\text{constrained}}(u) \\ge 0$ for all $u \\in \\mathbb{R}^{p-k}$ and $F(a)_{\\text{constrained}}(u) = 0$ if and only if $u = (0, 0, \\dots, 0) \\in \\mathbb{R}^{p-k}$ ($p-k$ components), then $a$ is a **local minimum point** of $f$ subject to $g_1(x) = g_2(x) = \\dots = g_k(x) = 0$.",
    "| 2. If $F(a)_{\\text{constrained}}(u) \\le 0$ for all $u \\in \\mathbb{R}^{p-k}$ and $F(a)_{\\text{constrained}}(u) = 0$ if and only if $u = (0, 0, \\dots, 0) \\in \\mathbb{R}^{p-k}$ ($p-k$ components), then $a$ is a **local maximum point** of $f$ subject to $g_1(x) = g_2(x) = \\dots = g_k(x) = 0$.",
    "[rem] In other words: positive definite constrained form $\\Rightarrow$ local minimum; negative definite $\\Rightarrow$ local maximum."
  ]
}
});
