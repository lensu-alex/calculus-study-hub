// Typed slides for Course 9 (writer 7). Format: tools/DECK-GUIDE.md
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c9: {
  1: [
    "# Exercise: differentiable, but the partial derivatives are not continuous",
    "[ex] **Exercise.** Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$ f(x,y) = \\begin{cases} xy\\sin\\dfrac{1}{x^2+y^2}, & (x,y) \\neq (0,0) \\\\ 0, & (x,y) = (0,0). \\end{cases} $$",
    "1. a) Study the continuity of $f$.",
    "2. b) Find $\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$ and prove that $\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$ are not continuous at $(0,0)$.",
    "3. c) Show that $f$ is differentiable on $\\mathbb{R}^2$."
  ],
  2: [
    "# Solution: a) continuity, b) $\\partial f / \\partial x$",
    "[sol] **a)** $f$ is continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions).",
    "| Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "| $$ |f(x,y) - f(0,0)| = \\left|xy\\sin\\frac{1}{x^2+y^2} - 0\\right| = |xy| \\cdot \\underbrace{\\left|\\sin\\frac{1}{x^2+y^2}\\right|}_{\\leq 1} \\leq |xy| \\xrightarrow[(x,y)\\to(0,0)]{} 0 $$",
    "| $\\Rightarrow f$ is continuous at $(0,0)$.",
    "[sol] **b)** Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "| $$ \\begin{aligned} \\frac{\\partial f}{\\partial x}(x,y) &= \\left(xy\\sin\\frac{1}{x^2+y^2}\\right)'_x = y\\sin\\frac{1}{x^2+y^2} + xy\\cos\\frac{1}{x^2+y^2}\\cdot\\frac{-2x}{(x^2+y^2)^2} \\\\ &= y\\sin\\frac{1}{x^2+y^2} - \\frac{2x^2y}{(x^2+y^2)^2}\\cos\\frac{1}{x^2+y^2}. \\end{aligned} $$"
  ],
  3: [
    "# b) $\\partial f/\\partial y$, and $\\frac{\\partial f}{\\partial x}(0,0)$ from the definition",
    "$$ \\frac{\\partial f}{\\partial y}(x,y) = x\\sin\\frac{1}{x^2+y^2} - \\frac{2xy^2}{(x^2+y^2)^2}\\cos\\frac{1}{x^2+y^2}, $$",
    "because $f(x,y) = f(y,x)$ for all $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "~ Corrected: the notes write $\\frac{xy^2}{x^2+y^2}$ in the second term; by symmetry it is $\\frac{2xy^2}{(x^2+y^2)^2}$.",
    "At the origin, with $e_1 = (1,0)$:",
    "$$ \\begin{aligned} \\frac{\\partial f}{\\partial x}(0,0) &= \\lim_{t\\to0}\\frac{f[(0,0) + t e_1] - f(0,0)}{t} = \\lim_{t\\to0}\\frac{f(t,0) - f(0,0)}{t} \\\\ &= \\lim_{t\\to0}\\frac{t\\cdot 0\\cdot\\sin\\frac{1}{t^2+0^2} - 0}{t} = \\lim_{t\\to0}\\frac{0-0}{t} = 0. \\end{aligned} $$"
  ],
  4: [
    "# b) $\\frac{\\partial f}{\\partial y}(0,0)$ and the formula for $\\partial f/\\partial x$",
    "With $e_2 = (0,1)$:",
    "$$ \\begin{aligned} \\frac{\\partial f}{\\partial y}(0,0) &= \\lim_{t\\to0}\\frac{f[(0,0) + t e_2] - f(0,0)}{t} = \\lim_{t\\to0}\\frac{f(0,t) - f(0,0)}{t} \\\\ &= \\lim_{t\\to0}\\frac{0\\cdot t\\cdot\\sin\\frac{1}{0^2+t^2} - 0}{t} = \\lim_{t\\to0}\\frac{0-0}{t} = 0. \\end{aligned} $$",
    "We obtained:",
    "$$ \\frac{\\partial f}{\\partial x}(x,y) = \\begin{cases} y\\sin\\dfrac{1}{x^2+y^2} - \\dfrac{2x^2y}{(x^2+y^2)^2}\\cos\\dfrac{1}{x^2+y^2}, & (x,y) \\neq (0,0) \\\\ 0, & (x,y) = (0,0). \\end{cases} $$"
  ],
  5: [
    "# b) $\\partial f/\\partial x$ is not continuous at $(0,0)$",
    "And $\\frac{\\partial f}{\\partial y}$ has the analogous two-case formula. Goal: a sequence with",
    "$$ (x_n,y_n) \\xrightarrow[n\\to\\infty]{d_2} (0,0) \\quad\\text{but}\\quad \\frac{\\partial f}{\\partial x}(x_n,y_n) \\not\\to \\frac{\\partial f}{\\partial x}(0,0) = 0. $$",
    "We choose $(x_n,y_n) = \\left(\\dfrac{1}{2\\sqrt{n\\pi}}, \\dfrac{1}{2\\sqrt{n\\pi}}\\right)$ for all $n \\in \\mathbb{N}^\\ast$. Then $\\lim_{n\\to\\infty}(x_n,y_n) = (0,0)$ and",
    "$$ \\begin{aligned} \\lim_{n\\to\\infty}\\frac{\\partial f}{\\partial x}(x_n,y_n) &= \\lim_{n\\to\\infty}\\left(y_n\\sin\\frac{1}{x_n^2+y_n^2} - \\frac{2x_n^2y_n}{(x_n^2+y_n^2)^2}\\cos\\frac{1}{x_n^2+y_n^2}\\right) \\\\ &= \\lim_{n\\to\\infty}\\left(\\frac{1}{2\\sqrt{n\\pi}}\\underbrace{\\sin(2n\\pi)}_{0} - \\frac{2\\cdot\\frac{1}{4n\\pi}\\cdot\\frac{1}{2\\sqrt{n\\pi}}}{\\left(\\frac{1}{4n\\pi}+\\frac{1}{4n\\pi}\\right)^2}\\underbrace{\\cos(2n\\pi)}_{1}\\right) \\\\ &= \\lim_{n\\to\\infty}\\left(0 - \\frac{1}{4n\\pi\\sqrt{n\\pi}}\\cdot\\frac{4n^2\\pi^2}{1}\\right) = -\\infty \\neq \\frac{\\partial f}{\\partial x}(0,0). \\end{aligned} $$"
  ],
  6: [
    "# b) conclusion; c) differentiability off the origin",
    "Hence $\\frac{\\partial f}{\\partial x}$ is not continuous at $(0,0)$.",
    "Similarly (with the same sequence $((x_n,y_n))_n$ as above) we can prove that $\\frac{\\partial f}{\\partial y}$ is not continuous at $(0,0)$.",
    "[sol] **c)** $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2\\setminus\\{(0,0)\\}$ (operations with elementary functions) and $\\mathbb{R}^2\\setminus\\{(0,0)\\}$ is open",
    "| $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2 \\setminus\\{(0,0)\\}$.",
    "We study the differentiability of $f$ at $(0,0)$."
  ],
  7: [
    "# c) Differentiability at $(0,0)$",
    "If $f$ were differentiable at $(0,0)$, then $T = df(0,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$ df(0,0)(u,v) = \\left(\\frac{\\partial f}{\\partial x}(0,0)\\ \\ \\frac{\\partial f}{\\partial y}(0,0)\\right)\\begin{pmatrix}u\\\\v\\end{pmatrix} = 0\\cdot u + 0\\cdot v = 0. $$",
    "$$ \\begin{aligned} &\\lim_{(x,y)\\to(0,0)}\\frac{f(x,y) - f(0,0) - df(0,0)[(x,y)-(0,0)]}{\\|(x,y)-(0,0)\\|} = \\lim_{(x,y)\\to(0,0)}\\frac{xy\\sin\\frac{1}{x^2+y^2} - 0 - 0}{\\sqrt{x^2+y^2}} \\\\ &= \\lim_{(x,y)\\to(0,0)}\\frac{xy}{\\sqrt{x^2+y^2}}\\cdot\\sin\\frac{1}{x^2+y^2}. \\end{aligned} $$",
    "~ Corrected: the notes write $\\sin\\frac{1}{\\sqrt{x^2+y^2}}$ in the last line; the factor stays $\\sin\\frac{1}{x^2+y^2}$.",
    "Let $(x,y) \\in \\mathbb{R}^2\\setminus\\{(0,0)\\}$:",
    "$$ \\left|\\frac{xy}{\\sqrt{x^2+y^2}}\\sin\\frac{1}{x^2+y^2} - 0\\right| = \\frac{|xy|}{\\sqrt{x^2+y^2}}\\cdot\\underbrace{\\left|\\sin\\frac{1}{x^2+y^2}\\right|}_{\\leq 1} \\leq \\ldots $$"
  ],
  8: [
    "# c) $f$ is differentiable at $(0,0)$ (continued)",
    "$$ \\ldots \\leq |x|\\cdot\\underbrace{\\frac{|y|}{\\sqrt{x^2+y^2}}}_{\\leq 1} \\leq |x| \\xrightarrow[(x,y)\\to(0,0)]{} 0. $$",
    "[rem] Explanation: $\\sqrt{x^2+y^2} \\geq \\sqrt{y^2} = |y|$; dividing by $\\sqrt{x^2+y^2}$ gives $\\dfrac{|y|}{\\sqrt{x^2+y^2}} \\leq 1$.",
    "Hence $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{xy}{\\sqrt{x^2+y^2}}\\sin\\frac{1}{x^2+y^2} = 0$, i.e.",
    "$$ \\lim_{(x,y)\\to(0,0)}\\frac{f(x,y) - f(0,0) - df(0,0)((x,y)-(0,0))}{\\|(x,y)-(0,0)\\|} = 0, $$",
    "i.e. $f$ is differentiable at $(0,0)$. $\\blacksquare$"
  ],
  9: [
    "# Differentiability of the composition of functions",
    "[thm] Theorem: Let $p,q,r \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $\\emptyset \\neq B \\subset \\mathbb{R}^q$,",
    "| - $f : A \\to B$, $f = (f_1, f_2, \\ldots, f_q)$, $a \\in \\mathring{A}$ such that $f(a) \\in \\mathring{B}$,",
    "| - $g : B \\to \\mathbb{R}^r$, $g = (g_1, g_2, \\ldots, g_r)$, and",
    "| - $h : A \\to \\mathbb{R}^r$, $h = g\\circ f = (h_1, h_2, \\ldots, h_r) = ((g\\circ f)_1, (g\\circ f)_2, \\ldots, (g\\circ f)_r)$.",
    "| If $f$ is differentiable at $a$ and $g$ is differentiable at $f(a)$, then: (continued on the next page)"
  ],
  10: [
    "# The chain rule",
    "[thm] (continued)",
    "| 1. $h = g\\circ f$ is differentiable at $a$ and $dh(a) = d(g\\circ f)(a) = dg(f(a)) \\circ df(a)$;",
    "| 2. $\\displaystyle\\frac{\\partial h_i}{\\partial x_k}(a) = \\sum_{l=1}^{q}\\frac{\\partial g_i}{\\partial y_l}(f(a))\\cdot\\frac{\\partial f_l}{\\partial x_k}(a)$ for all $i = \\overline{1,r}$, $k = \\overline{1,p}$.",
    "~ Corrected: the notes write $\\frac{\\partial f_l}{\\partial f x_k}$ and $\\forall j$; meant are $\\frac{\\partial f_l}{\\partial x_k}$ and $\\forall i$.",
    "## Explanations",
    "1) The functions and their differentials:",
    "$$ A \\subset \\mathbb{R}^p \\xrightarrow{\\ f\\ } B \\subset \\mathbb{R}^q \\xrightarrow{\\ g\\ } \\mathbb{R}^r, \\qquad h = g\\circ f $$",
    "$$ \\mathbb{R}^p \\xrightarrow{\\ df(a)\\ } \\mathbb{R}^q \\xrightarrow{\\ dg(f(a))\\ } \\mathbb{R}^r, \\qquad dh(a) = dg(f(a))\\circ df(a) $$"
  ],
  11: [
    "# Variables in the chain rule; an exercise",
    "2) Names of the variables:",
    "$$ \\underset{(x_1,\\ldots,x_p)}{A \\subset \\mathbb{R}^p} \\xrightarrow{\\ f = (f_1,\\ldots,f_q)\\ } \\underset{(y_1,\\ldots,y_q)}{B \\subset \\mathbb{R}^q} \\xrightarrow{\\ g = (g_1,\\ldots,g_r)\\ } \\mathbb{R}^r $$",
    "$$ h = g\\circ f = (h_1, h_2, \\ldots, h_r) = ((g\\circ f)_1, \\ldots, (g\\circ f)_r) $$",
    "[ex] **Exercise.** Let $g : \\mathbb{R}^3 \\to \\mathbb{R}$ be a differentiable function and $h : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "| $$ h(x,y,z) = g(xyz,\\ x^2+y^2+z^2,\\ x^2+yz). $$",
    "| Show that $h$ is differentiable and calculate $\\dfrac{\\partial h}{\\partial x}$, $\\dfrac{\\partial h}{\\partial y}$, $\\dfrac{\\partial h}{\\partial z}$."
  ],
  12: [
    "# Solution: write $h = g\\circ f$",
    "[sol] Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^3$, $f(x,y,z) = (xyz,\\ x^2+y^2+z^2,\\ x^2+yz)$.",
    "| We have $f = (f_1, f_2, f_3)$, where $f_1, f_2, f_3 : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "| $$ f_1(x,y,z) = xyz, \\qquad f_2(x,y,z) = x^2+y^2+z^2, \\qquad f_3(x,y,z) = x^2+yz. $$",
    "| We have $h = g\\circ f$:",
    "| $$ \\mathbb{R}^3 \\xrightarrow{\\ f\\ } \\mathbb{R}^3 \\xrightarrow{\\ g\\ } \\mathbb{R}, \\qquad h = g\\circ f. $$"
  ],
  13: [
    "# Solution: $f$ is differentiable",
    "$$ \\frac{\\partial f}{\\partial x}(x,y,z) = \\left(\\frac{\\partial f_1}{\\partial x}(x,y,z),\\ \\frac{\\partial f_2}{\\partial x}(x,y,z),\\ \\frac{\\partial f_3}{\\partial x}(x,y,z)\\right) = (yz,\\ 2x,\\ 2x) \\quad \\forall (x,y,z)\\in\\mathbb{R}^3 $$",
    "$$ \\frac{\\partial f}{\\partial y}(x,y,z) = (xz,\\ 2y,\\ z) \\in \\mathbb{R}^3 $$",
    "$$ \\frac{\\partial f}{\\partial z}(x,y,z) = (xy,\\ 2z,\\ y) \\in \\mathbb{R}^3 $$",
    "- $\\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z}$ are continuous on $\\mathbb{R}^3$ (operations with elementary functions),",
    "- $\\mathbb{R}^3$ is open,",
    "$\\Rightarrow f$ is differentiable on $\\mathbb{R}^3$."
  ],
  14: [
    "# Solution: $h$ is differentiable; $\\partial h/\\partial x$",
    "$f$ differentiable on $\\mathbb{R}^3$ and $g$ differentiable on $\\mathbb{R}^3$ $\\Rightarrow h = g\\circ f$ is differentiable on $\\mathbb{R}^3$.",
    "$$ \\underset{(x,y,z)}{\\mathbb{R}^3} \\xrightarrow{\\ f = (f_1,f_2,f_3)\\ } \\underset{(u,v,w)}{\\mathbb{R}^3} \\xrightarrow{\\ g\\ } \\mathbb{R}, \\qquad h = g\\circ f $$",
    "$$ \\begin{aligned} \\frac{\\partial h}{\\partial x}(x,y,z) = \\frac{\\partial(g\\circ f)}{\\partial x}(x,y,z) &= \\frac{\\partial g}{\\partial u}(f(x,y,z))\\cdot\\frac{\\partial f_1}{\\partial x}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial v}(f(x,y,z))\\cdot\\frac{\\partial f_2}{\\partial x}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial w}(f(x,y,z))\\cdot\\frac{\\partial f_3}{\\partial x}(x,y,z) \\end{aligned} $$"
  ],
  15: [
    "# Solution: $\\partial h/\\partial x$ (continued), $\\partial h/\\partial y$",
    "$$ \\begin{aligned} \\frac{\\partial h}{\\partial x}(x,y,z) &= \\frac{\\partial g}{\\partial u}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot yz \\\\ &+ \\frac{\\partial g}{\\partial v}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot 2x \\\\ &+ \\frac{\\partial g}{\\partial w}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot 2x \\qquad \\forall (x,y,z)\\in\\mathbb{R}^3 \\end{aligned} $$",
    "$$ \\begin{aligned} \\frac{\\partial h}{\\partial y}(x,y,z) = \\frac{\\partial(g\\circ f)}{\\partial y}(x,y,z) &= \\frac{\\partial g}{\\partial u}(f(x,y,z))\\cdot\\frac{\\partial f_1}{\\partial y}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial v}(f(x,y,z))\\cdot\\frac{\\partial f_2}{\\partial y}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial w}(f(x,y,z))\\cdot\\frac{\\partial f_3}{\\partial y}(x,y,z) = \\ldots \\end{aligned} $$"
  ],
  16: [
    "# Solution: $\\partial h/\\partial y$ (continued), $\\partial h/\\partial z$",
    "$$ \\begin{aligned} \\ldots &= \\frac{\\partial g}{\\partial u}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot xz \\\\ &+ \\frac{\\partial g}{\\partial v}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot 2y \\\\ &+ \\frac{\\partial g}{\\partial w}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot z \\qquad \\forall (x,y,z)\\in\\mathbb{R}^3 \\end{aligned} $$",
    "~ Corrected: the notes write $\\cdot\\, 2z$ in the last term; $\\frac{\\partial f_3}{\\partial y} = \\frac{\\partial}{\\partial y}(x^2+yz) = z$.",
    "$$ \\begin{aligned} \\frac{\\partial h}{\\partial z}(x,y,z) = \\frac{\\partial(g\\circ f)}{\\partial z}(x,y,z) &= \\frac{\\partial g}{\\partial u}(f(x,y,z))\\cdot\\frac{\\partial f_1}{\\partial z}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial v}(f(x,y,z))\\cdot\\frac{\\partial f_2}{\\partial z}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial w}(f(x,y,z))\\cdot\\frac{\\partial f_3}{\\partial z}(x,y,z) = \\ldots \\end{aligned} $$",
    "~ The notes write $\\partial(h\\circ f)$ here; meant is $\\partial(g\\circ f)$."
  ],
  17: [
    "# Solution: $\\partial h/\\partial z$ (continued); notation $f = (u,v,w)$",
    "$$ \\begin{aligned} \\ldots &= \\frac{\\partial g}{\\partial u}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot xy \\\\ &+ \\frac{\\partial g}{\\partial v}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot 2z \\\\ &+ \\frac{\\partial g}{\\partial w}(xyz, x^2+y^2+z^2, x^2+yz)\\cdot y \\qquad \\forall (x,y,z)\\in\\mathbb{R}^3. \\ \\blacksquare \\end{aligned} $$",
    "[rem] **Observation.** In the previous exercise we can denote $f = (u,v,w)$, where $u, v, w : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "| $$ u(x,y,z) = xyz, \\qquad v(x,y,z) = x^2+y^2+z^2, \\qquad w(x,y,z) = x^2+yz, $$",
    "| i.e. $u = f_1$, $v = f_2$, $w = f_3$:",
    "| $$ \\underset{(x,y,z)}{\\mathbb{R}^3} \\xrightarrow{\\ f = (u,v,w)\\ } \\underset{(u,v,w)}{\\mathbb{R}^3} \\xrightarrow{\\ g\\ } \\mathbb{R}, \\qquad h = g\\circ f. $$"
  ],
  18: [
    "# The chain rule, short form",
    "$$ \\begin{aligned} \\frac{\\partial h}{\\partial x}(x,y,z) &= \\frac{\\partial g}{\\partial u}(f(x,y,z))\\cdot\\frac{\\partial u}{\\partial x}(x,y,z) + \\frac{\\partial g}{\\partial v}(f(x,y,z))\\cdot\\frac{\\partial v}{\\partial x}(x,y,z) \\\\ &+ \\frac{\\partial g}{\\partial w}(f(x,y,z))\\cdot\\frac{\\partial w}{\\partial x}(x,y,z) = \\ldots \\qquad \\forall (x,y,z)\\in\\mathbb{R}^3 \\end{aligned} $$",
    "$$ \\frac{\\partial h}{\\partial y}(x,y,z) = \\ldots, \\qquad \\frac{\\partial h}{\\partial z}(x,y,z) = \\ldots \\qquad \\forall (x,y,z)\\in\\mathbb{R}^3 $$",
    "Hence, we can write shortly:",
    "$$ h = g(u,v,w) \\Rightarrow \\frac{\\partial h}{\\partial x} = \\frac{\\partial g}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x} + \\frac{\\partial g}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x} + \\frac{\\partial g}{\\partial w}\\cdot\\frac{\\partial w}{\\partial x} \\quad\\text{etc.} $$"
  ],
  19: [
    "# Partial derivatives and differentials of higher order",
    "[def] Partial derivative of order 2: Let $p,q \\in \\mathbb{N}^\\ast$, $i,j \\in \\{1,2,\\ldots,p\\}$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $a \\in \\mathring{A}$, $f : A \\to \\mathbb{R}^q$.",
    "| We assume that $\\exists\\, V \\in \\mathcal{V}_a$, $V \\subset \\mathring{A}$, such that $f$ admits the partial derivative $\\frac{\\partial f}{\\partial x_j}$ on $V$.",
    "| If the function $\\dfrac{\\partial f}{\\partial x_j} : V \\to \\mathbb{R}^q$ has a partial derivative with respect to the variable $x_i$ (continued on the next page)"
  ],
  20: [
    "# Partial derivatives of order 2: notation",
    "[def] (continued) at the point $a$, this partial derivative is called the **partial derivative of order 2 with respect to the variables $x_i$ and $x_j$** at the point $a$.",
    "[def] Notation: In the context of the preceding definition, the partial derivative of order 2 with respect to $x_i$ and $x_j$ at $a$ is denoted by",
    "| - $\\displaystyle\\frac{\\partial^2 f}{\\partial x_i^2}(a) = \\frac{\\partial}{\\partial x_i}\\left(\\frac{\\partial f}{\\partial x_i}\\right)(a)$, if $i = j$;",
    "| - $\\displaystyle\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a) = \\frac{\\partial}{\\partial x_i}\\left(\\frac{\\partial f}{\\partial x_j}\\right)(a)$, if $i \\neq j$."
  ],
  21: [
    "# Mixed partial derivatives; the Schwarz lemma",
    "[rem] In the context of the preceding definition and notation, in general",
    "| $$ \\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a) \\neq \\frac{\\partial^2 f}{\\partial x_j\\partial x_i}(a). $$",
    "[thm] Lemma (Schwarz Lemma): Let $p,q \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $a \\in \\mathring{A}$, $i,j \\in \\{1,\\ldots,p\\}$, $i \\neq j$, and $f : A \\to \\mathbb{R}^q$.",
    "| If $\\exists\\, V \\in \\mathcal{V}_a$, $V \\subset \\mathring{A}$, such that $f$ admits the partial derivatives $\\frac{\\partial f}{\\partial x_i}$, $\\frac{\\partial f}{\\partial x_j}$ and (continued on the next page)",
    "~ Corrected: the notes write $f : A \\to \\mathbb{R}^p$; the codomain is $\\mathbb{R}^q$."
  ],
  22: [
    "# Schwarz lemma (end); the differential of order 2",
    "[thm] (continued) $\\dfrac{\\partial^2 f}{\\partial x_i\\partial x_j} : V \\to \\mathbb{R}^q$ on $V$, continuous at $a$, then $f$ admits the partial derivative $\\dfrac{\\partial^2 f}{\\partial x_j\\partial x_i}(a)$ and",
    "| $$ \\frac{\\partial^2 f}{\\partial x_j\\partial x_i}(a) = \\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a). $$",
    "~ Corrected: the notes say $f$ admits $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)$; the new derivative obtained is $\\frac{\\partial^2 f}{\\partial x_j \\partial x_i}(a)$.",
    "Let $p \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq A \\subset \\mathbb{R}^p$, $a \\in \\mathring{A}$ and $f : A \\to \\mathbb{R}$.",
    "[def] Differential of order 2: We assume that $\\exists\\, V \\in \\mathcal{V}_a$, $V \\subset \\mathring{A}$, such that $f$ admits all partial derivatives of order 2 on $V$ and they are continuous at $a$. We define the differential of order 2 of $f$ at $a$ by $d^2f(a) : \\mathbb{R}^p \\times \\mathbb{R}^p \\to \\mathbb{R}$, (continued on the next page)"
  ],
  23: [
    "# Differentials of order 2 and 3",
    "[def] (continued)",
    "| $$ d^2f(a)(u,v) = \\sum_{i,j=1}^{p}\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)\\, u_i v_j, \\qquad u = (u_1,\\ldots,u_p),\\ v = (v_1,\\ldots,v_p). $$",
    "~ Corrected: the notes write $u_i v_i$; the sum runs over $i$ and $j$, so it is $u_i v_j$.",
    "[def] Differential of order 3: We assume that $\\exists\\, V \\in \\mathcal{V}_a$, $V \\subset \\mathring{A}$, such that $f$ admits all partial derivatives of order 3 on $V$ and they are continuous at $a$. We define the differential of order 3 of $f$ at $a$ by $d^3f(a) : \\mathbb{R}^p\\times\\mathbb{R}^p\\times\\mathbb{R}^p \\to \\mathbb{R}$,",
    "| $$ d^3f(a)(u,v,w) = \\sum_{i,j,k=1}^{p}\\frac{\\partial^3 f}{\\partial x_i\\partial x_j\\partial x_k}(a)\\cdot u_i v_j w_k. $$"
  ],
  24: [
    "# Higher differentials; $d^2f(a)(u)^2$ for two variables",
    "Similarly, we can define $d^nf(a)$ for all $n \\in \\mathbb{N}$, $n \\geq 4$.",
    "[def] Notations: In the context from above, we denote",
    "| - $d^2f(a)(u)^2 = d^2f(a)(u,u)$,",
    "| - $d^3f(a)(u)^3 = d^3f(a)(u,u,u)$, etc.",
    "[rem] If $p = 2$ and $u = (u_1,u_2)\\in\\mathbb{R}^2$, then",
    "| $$ d^2f(a)(u)^2 = \\frac{\\partial^2 f}{\\partial x^2}(a)\\,u_1^2 + 2\\frac{\\partial^2 f}{\\partial x\\partial y}(a)\\,u_1u_2 + \\frac{\\partial^2 f}{\\partial y^2}(a)\\,u_2^2, $$",
    "| where $2\\frac{\\partial^2 f}{\\partial x\\partial y}(a)u_1u_2 = \\frac{\\partial^2 f}{\\partial x\\partial y}(a)u_1u_2 + \\frac{\\partial^2 f}{\\partial y\\partial x}(a)u_2u_1$ (Schwarz)."
  ],
  25: [
    "# $d^3f(a)(u)^3$, $d^kf(a)(u)^k$; Taylor's theorem",
    "$$ d^3f(a)(u)^3 = \\frac{\\partial^3 f}{\\partial x^3}(a)u_1^3 + 3\\frac{\\partial^3 f}{\\partial x^2\\partial y}(a)u_1^2u_2 + 3\\frac{\\partial^3 f}{\\partial x\\partial y^2}(a)u_1u_2^2 + \\frac{\\partial^3 f}{\\partial y^3}(a)u_2^3 $$",
    "$$ d^kf(a)(u)^k = \\frac{\\partial^k f}{\\partial x^k}(a)u_1^k + \\ldots + C_k^i\\frac{\\partial^k f}{\\partial x^{k-i}\\partial y^i}(a)u_1^{k-i}u_2^{i} + \\ldots + \\frac{\\partial^k f}{\\partial y^k}(a)u_2^k \\quad\\text{etc.} $$",
    "~ Corrected: the notes write $\\frac{\\partial^3 f}{\\partial x^2}$, $\\frac{\\partial y^3 f}{\\partial x^2\\partial y}$ and $u_2^k$ in the general term; meant are $\\frac{\\partial^3 f}{\\partial x^3}$, $\\frac{\\partial^3 f}{\\partial x^2\\partial y}$ and $u_2^i$.",
    "[thm] Theorem (Taylor formula with Lagrange remainder): Let $p,q \\in \\mathbb{N}^\\ast$, $\\emptyset \\neq D \\subset \\mathbb{R}^p$ an open and convex set (i.e. $\\forall x,y \\in D$, $\\forall t \\in [0,1]$: $(1-t)x + ty \\in D$), (continued on the next page)"
  ],
  26: [
    "# Taylor formula with Lagrange remainder",
    "[thm] (continued) $n \\in \\mathbb{N}$, $a \\in D$ and $f : D \\to \\mathbb{R}^q$ a function which admits all partial derivatives of order $n+1$ on $D$. We assume these partial derivatives (of order $n+1$) are continuous on $D$.",
    "| Then for any $x \\in D$, $x \\neq a$, there exists $c \\in (a,x) \\overset{\\text{def}}{=} \\{(1-t)a + tx \\mid t \\in (0,1)\\}$ such that",
    "| $$ f(x) = \\underbrace{f(a) + \\frac{1}{1!}df(a)(x-a) + \\frac{1}{2!}d^2f(a)(x-a)^2 + \\ldots + \\frac{1}{n!}d^nf(a)(x-a)^n}_{T_n(x)} + \\underbrace{\\frac{1}{(n+1)!}d^{n+1}f(c)(x-a)^{n+1}}_{R_n(x)} $$",
    "| - $T_n(x)$ = the Taylor polynomial of order $n$;",
    "| - $R_n(x)$ = the Lagrange remainder of order $n$.",
    "~ Corrected: the notes write $c \\in (0,x)$; the segment is $(a,x)$."
  ],
  27: [
    "# Exercise: $f(x,y) = x^2+xy+y^2$",
    "[rem] The point $c$ from the preceding theorem depends on $f$, $a$, $n$ and $x$.",
    "[ex] **Exercise.** Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = x^2+xy+y^2$.",
    "| a) Compute the partial derivatives of order 2 of $f$.",
    "[sol] $\\dfrac{\\partial f}{\\partial x}(x,y) = 2x+y$, $\\dfrac{\\partial f}{\\partial y}(x,y) = x+2y$ for all $(x,y)\\in\\mathbb{R}^2$.",
    "| $$ \\frac{\\partial^2 f}{\\partial x^2}(x,y) = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right)(x,y) = 2, \\qquad \\frac{\\partial^2 f}{\\partial y^2}(x,y) = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right)(x,y) = 2, $$",
    "| $$ \\frac{\\partial^2 f}{\\partial x\\partial y}(x,y) = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right)(x,y) = 1 \\overset{\\text{Schwarz}}{=} \\frac{\\partial^2 f}{\\partial y\\partial x}(x,y) \\qquad \\forall (x,y)\\in\\mathbb{R}^2. $$"
  ],
  28: [
    "# Exercise: b) the differential at $(1,2)$",
    "[ex] b) Find $df(1,2)$ and $d^2f(1,2)$.",
    "[sol] - $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2$ (operations with elementary functions),",
    "| - $\\mathbb{R}^2$ is open,",
    "| $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2$ $\\Rightarrow f$ is differentiable at $(1,2)$.",
    "| $$ df(1,2) : \\mathbb{R}^2\\to\\mathbb{R}, \\quad df(1,2)(u,v) = \\left(\\frac{\\partial f}{\\partial x}(1,2)\\ \\ \\frac{\\partial f}{\\partial y}(1,2)\\right)\\begin{pmatrix}u\\\\v\\end{pmatrix} = 4u + 5v, $$",
    "| $$ df(1,2) = 4\\,dx + 5\\,dy. $$",
    "| We remark that all partial derivatives of order 2 are continuous on $\\mathbb{R}^2$ (operations with elementary functions)."
  ],
  29: [
    "# Exercise: $d^2f(1,2)$; c) the Taylor polynomial",
    "$d^2f(1,2) : \\mathbb{R}^2\\times\\mathbb{R}^2 \\to \\mathbb{R}$, for $t = (t_1,t_2)$, $w = (w_1,w_2)$:",
    "$$ \\begin{aligned} d^2f(1,2)(t,w) &= \\underbrace{\\frac{\\partial^2 f}{\\partial x^2}(1,2)}_{2}t_1w_1 + \\underbrace{\\frac{\\partial^2 f}{\\partial x\\partial y}(1,2)}_{1}t_1w_2 + \\underbrace{\\frac{\\partial^2 f}{\\partial y\\partial x}(1,2)}_{1}t_2w_1 + \\underbrace{\\frac{\\partial^2 f}{\\partial y^2}(1,2)}_{2}t_2w_2 \\\\ &= 2t_1w_1 + t_1w_2 + t_2w_1 + 2t_2w_2. \\end{aligned} $$",
    "[ex] c) Find the Taylor polynomial of order 2 associated to $(1,2)$.",
    "[sol] $$ T_2(x,y) = f(1,2) + \\frac{1}{1!}df(1,2)((x,y)-(1,2)) + \\frac{1}{2!}d^2f(1,2)((x,y)-(1,2))^2 = \\ldots $$"
  ],
  30: [
    "# Exercise: the Taylor polynomial (continued)",
    "$$ \\begin{aligned} T_2(x,y) &= (1^2 + 1\\cdot 2 + 2^2) + \\frac{1}{1!}\\big(4(x-1) + 5(y-2)\\big) \\\\ &+ \\frac{1}{2!}\\big(2(x-1)^2 + 2(x-1)(y-2) + 2(y-2)^2\\big) \\qquad \\forall (x,y)\\in\\mathbb{R}^2. \\ \\blacksquare \\end{aligned} $$",
    "~ The notes write $\\forall (x,y)\\in\\mathbb{R}^2\\setminus\\{(1,2)\\}$; the polynomial is defined on all of $\\mathbb{R}^2$ (and here it equals $f$)."
  ]
}
});
