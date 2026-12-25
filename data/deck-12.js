// Typed slides for Seminar 11 and Seminar 12 (writer 12).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
s11: {
  1: [
    "# Seminar 11, Exercise 1: statement",
    "**Exercise 1.** Let $f : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$f(x,y) = \\begin{cases} \\dfrac{x^8 y^7}{\\sqrt{x^{28} + y^{28}}}, & (x,y) \\ne (0,0) \\\\[2mm] 0, & (x,y) = (0,0) \\end{cases}$$",
    "a) Study the continuity of $f$.",
    "b) Calculate $\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$.",
    "c) Study the differentiability of $f$."
  ],
  2: [
    "# Exercise 1 a): continuity",
    "a) $f$ is continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions). We study the continuity at $(0,0)$.",
    "Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "$$\\begin{aligned} |f(x,y) - f(0,0)| &= \\left|\\frac{x^8 y^7}{\\sqrt{x^{28}+y^{28}}} - 0\\right| = |x| \\cdot \\underbrace{\\frac{|x^7|\\,|y^7|}{\\sqrt{x^{28}+y^{28}}}}_{\\le \\frac{1}{\\sqrt2}} \\\\ &\\le |x| \\cdot \\frac{1}{\\sqrt2} \\xrightarrow[(x,y)\\to(0,0)]{} 0 \\end{aligned}$$",
    "$\\Rightarrow f$ is continuous at $(0,0)$.",
    "[rem] Explanation of the bound:",
    "| $$\\begin{aligned} \\frac{x^{28}+y^{28}}{2} \\ge \\sqrt{x^{28}y^{28}} = x^{14}y^{14} &\\Rightarrow \\frac{\\sqrt{x^{28}+y^{28}}}{\\sqrt2} \\ge \\sqrt{x^{14}y^{14}} = |x^7 y^7| \\\\ &\\Rightarrow \\frac{|x^7 y^7|}{\\sqrt{x^{28}+y^{28}}} \\le \\frac{1}{\\sqrt2} \\end{aligned}$$"
  ],
  3: [
    "# Exercise 1 b): partial derivatives",
    "b) Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "$$\\frac{\\partial f}{\\partial x}(x,y) = \\left(\\frac{x^8y^7}{\\sqrt{x^{28}+y^{28}}}\\right)'_x = \\frac{8x^7y^7\\sqrt{x^{28}+y^{28}} - x^8y^7 \\cdot \\frac{1}{2\\sqrt{x^{28}+y^{28}}} \\cdot 28x^{27}}{x^{28}+y^{28}}$$",
    "$$\\frac{\\partial f}{\\partial y}(x,y) = \\left(\\frac{x^8y^7}{\\sqrt{x^{28}+y^{28}}}\\right)'_y = \\frac{7x^8y^6\\sqrt{x^{28}+y^{28}} - x^8y^7 \\cdot \\frac{1}{2\\sqrt{x^{28}+y^{28}}} \\cdot 28y^{27}}{x^{28}+y^{28}}$$",
    "At the origin, by definition ($e_1 = (1,0)$):",
    "$$\\begin{aligned} \\frac{\\partial f}{\\partial x}(0,0) &= \\lim_{t\\to0} \\frac{f((0,0)+te_1) - f(0,0)}{t} = \\lim_{t\\to0} \\frac{f(t,0) - f(0,0)}{t} \\\\ &= \\lim_{t\\to0} \\frac{f(t,0)}{t} = \\lim_{t\\to0} \\frac{\\frac{t^8 \\cdot 0^7}{\\sqrt{t^{28}+0^{28}}}}{t} = \\lim_{t\\to0} \\frac0t = 0 \\end{aligned}$$"
  ],
  4: [
    "# Exercise 1: $\\frac{\\partial f}{\\partial y}(0,0)$ and the start of c)",
    "With $e_2 = (0,1)$:",
    "$$\\begin{aligned} \\frac{\\partial f}{\\partial y}(0,0) &= \\lim_{t\\to0} \\frac{f((0,0)+te_2) - f(0,0)}{t} = \\lim_{t\\to0}\\frac{f(0,t)-f(0,0)}{t} \\\\ &= \\lim_{t\\to0}\\frac{f(0,t)}{t} = \\lim_{t\\to0}\\frac{\\frac{0^8 \\cdot t^7}{\\sqrt{0^{28}+t^{28}}}}{t} = \\lim_{t\\to0} 0 = 0 \\end{aligned}$$",
    "c) $\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions) and $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ is an open set $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "We need to study the differentiability at $(0,0)$.",
    "~ Corrected: the notes write $0^8 t^8$ in the numerator; the function has $y^7$, so it is $0^8 t^7$ (the value is 0 either way)."
  ],
  5: [
    "# Exercise 1 c): the candidate differential",
    "If $f$ were differentiable at $(0,0)$, then we would have $T = df(0,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$df(0,0)(u,v) = \\left(\\frac{\\partial f}{\\partial x}(0,0)\\ \\ \\frac{\\partial f}{\\partial y}(0,0)\\right)\\begin{pmatrix} u \\\\ v \\end{pmatrix} = 0 \\cdot u + 0 \\cdot v = 0.$$",
    "The limit to study:",
    "$$\\begin{aligned} &\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)((x,y)-(0,0))}{\\|(x,y)-(0,0)\\|} \\\\ &= \\lim_{(x,y)\\to(0,0)} \\frac{\\frac{x^8y^7}{\\sqrt{x^{28}+y^{28}}} - 0 - 0}{\\sqrt{x^2+y^2}} = \\lim_{(x,y)\\to(0,0)} \\frac{x^8y^7}{\\sqrt{x^{28}+y^{28}}\\,\\sqrt{x^2+y^2}} \\end{aligned}$$"
  ],
  6: [
    "# Exercise 1 c): not differentiable at $(0,0)$",
    "We choose $(x_n,y_n) = \\left(\\frac1n, \\frac1n\\right)$ for all $n \\in \\mathbb{N}^\\ast$. We have $\\lim_{n\\to\\infty}(x_n,y_n) \\overset{d_2}{=} (0,0)$ and",
    "$$\\begin{aligned} \\lim_{n\\to\\infty}\\frac{x_n^8y_n^7}{\\sqrt{x_n^{28}+y_n^{28}}\\sqrt{x_n^2+y_n^2}} &= \\lim_{n\\to\\infty}\\frac{\\left(\\frac1n\\right)^{15}}{\\sqrt{\\frac{2}{n^{28}}}\\sqrt{\\frac{2}{n^2}}} = \\lim_{n\\to\\infty}\\frac{\\left(\\frac1n\\right)^{15}}{\\frac{2}{n^{15}}} \\\\ &= \\lim_{n\\to\\infty}\\left(\\frac{1}{n^{15}} \\cdot \\frac{n^{15}}{2}\\right) = \\frac12 \\ne 0 \\end{aligned}$$",
    "Hence $\\displaystyle\\lim_{(x,y)\\to(0,0)}\\frac{x^8y^7}{\\sqrt{x^{28}+y^{28}}\\sqrt{x^2+y^2}} \\ne 0$, i.e. $f$ is not differentiable at $(0,0)$. $\\blacksquare$"
  ],
  7: [
    "# Exercise 2: a relation for $h = g(xy,\\ x^2+y^2-z^2)$",
    "**Exercise 2.** Let $g : \\mathbb{R}^2 \\to \\mathbb{R}$ be a differentiable function (on $\\mathbb{R}^2$) and $h : \\mathbb{R}^3 \\to \\mathbb{R}$, $h(x,y,z) = g(xy,\\ x^2+y^2-z^2)$. Show that $h$ is differentiable (on $\\mathbb{R}^3$) and",
    "$$xz\\,\\frac{\\partial h}{\\partial x}(x,y,z) - yz\\,\\frac{\\partial h}{\\partial y}(x,y,z) + (x^2-y^2)\\,\\frac{\\partial h}{\\partial z}(x,y,z) = 0 \\quad \\forall (x,y,z) \\in \\mathbb{R}^3.$$",
    "[sol] Let $f : \\mathbb{R}^3 \\to \\mathbb{R}^2$, $f(x,y,z) = (xy,\\ x^2+y^2-z^2)$. We have $h = g \\circ f$."
  ],
  8: [
    "# Exercise 2: the partial derivatives of $f$",
    "We consider $u, v : \\mathbb{R}^3 \\to \\mathbb{R}$, $u(x,y,z) = xy$, $v(x,y,z) = x^2+y^2-z^2$. We have $f = (u,v)$.",
    "$$\\frac{\\partial f}{\\partial x}(x,y,z) = \\left(\\frac{\\partial u}{\\partial x}(x,y,z),\\ \\frac{\\partial v}{\\partial x}(x,y,z)\\right) = (y,\\ 2x) \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$$",
    "$$\\frac{\\partial f}{\\partial y}(x,y,z) = (x,\\ 2y) \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$$",
    "$$\\frac{\\partial f}{\\partial z}(x,y,z) = (0,\\ -2z) \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$$"
  ],
  9: [
    "# Exercise 2: $h$ is differentiable",
    "$\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$, $\\dfrac{\\partial f}{\\partial z}$ are continuous on $\\mathbb{R}^3$ (operations with elementary functions) and $\\mathbb{R}^3$ is open $\\Rightarrow f$ is differentiable on $\\mathbb{R}^3$.",
    "$f$ is differentiable on $\\mathbb{R}^3$ and $g$ is differentiable on $\\mathbb{R}^2$ $\\Rightarrow h = g \\circ f$ is differentiable on $\\mathbb{R}^3$."
  ],
  10: [
    "# Exercise 2: the chain rule, $\\frac{\\partial h}{\\partial x}$",
    "@fig s11-composition Diagram: f = (u,v) sends (x,y,z) in R^3 to (u,v) in R^2, g sends it to R, and h = g o f goes directly",
    "Let $(x,y,z) \\in \\mathbb{R}^3$.",
    "$$\\begin{aligned} \\frac{\\partial h}{\\partial x}(x,y,z) &= \\frac{\\partial (g\\circ f)}{\\partial x}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(f(x,y,z)) \\cdot \\frac{\\partial u}{\\partial x}(x,y,z) + \\frac{\\partial g}{\\partial v}(f(x,y,z)) \\cdot \\frac{\\partial v}{\\partial x}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot y + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2) \\cdot 2x \\end{aligned}$$"
  ],
  11: [
    "# Exercise 2: $\\frac{\\partial h}{\\partial y}$ and $\\frac{\\partial h}{\\partial z}$",
    "$$\\begin{aligned} \\frac{\\partial h}{\\partial y}(x,y,z) &= \\frac{\\partial(g\\circ f)}{\\partial y}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(f(x,y,z)) \\cdot \\frac{\\partial u}{\\partial y}(x,y,z) + \\frac{\\partial g}{\\partial v}(f(x,y,z)) \\cdot \\frac{\\partial v}{\\partial y}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot x + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2) \\cdot 2y \\end{aligned}$$",
    "$$\\begin{aligned} \\frac{\\partial h}{\\partial z}(x,y,z) &= \\frac{\\partial(g\\circ f)}{\\partial z}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(f(x,y,z)) \\cdot \\frac{\\partial u}{\\partial z}(x,y,z) + \\frac{\\partial g}{\\partial v}(f(x,y,z)) \\cdot \\frac{\\partial v}{\\partial z}(x,y,z) \\\\ &= \\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot 0 + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2) \\cdot (-2z) \\end{aligned}$$",
    "~ Corrected: in the last line the notes write $x^2+y^2-z$ once; it is $x^2+y^2-z^2$."
  ],
  12: [
    "# Exercise 2: checking the relation",
    "$$\\begin{aligned} &xz\\,\\frac{\\partial h}{\\partial x}(x,y,z) - yz\\,\\frac{\\partial h}{\\partial y}(x,y,z) + (x^2-y^2)\\,\\frac{\\partial h}{\\partial z}(x,y,z) \\\\ &= xz\\left(\\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot y + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2) \\cdot 2x\\right) \\\\ &\\quad - yz\\left(\\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot x + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2) \\cdot 2y\\right) \\\\ &\\quad + (x^2-y^2)\\left(\\frac{\\partial g}{\\partial u}(xy,\\ x^2+y^2-z^2) \\cdot 0 + \\frac{\\partial g}{\\partial v}(xy,\\ x^2+y^2-z^2)(-2z)\\right) \\\\ &= \\dots = 0. \\ \\blacksquare \\end{aligned}$$",
    "~ Corrected: the notes write $\\frac{\\partial g}{\\partial u}(xz, \\dots)$ in several places; the first argument is $xy$ everywhere."
  ],
  13: [
    "# Exercise 3 a): critical points",
    "**Exercise 3.** Find the local extremum points of the functions $f$ and specify their nature, where:",
    "a) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = -x^4 - y^4 + 4xy$.",
    "[sol] $\\mathbb{R}^2$ is open and $f$ is of class $C^2$ (on $\\mathbb{R}^2$).",
    "| $$\\begin{cases} \\frac{\\partial f}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial f}{\\partial y} = 0 \\end{cases} \\iff \\begin{cases} -4x^3 + 4y = 0 \\mid :4 \\\\ -4y^3 + 4x = 0 \\mid :4 \\end{cases} \\iff \\begin{cases} y = x^3 \\\\ x(1-x^8) = 0 \\end{cases}$$",
    "| $$\\iff \\begin{cases} y = 0 \\\\ x = 0 \\end{cases} \\text{ or } \\begin{cases} y = 1 \\\\ x = 1 \\end{cases} \\text{ or } \\begin{cases} y = -1 \\\\ x = -1 \\end{cases}$$"
  ],
  14: [
    "# Exercise 3 a): second-order partial derivatives",
    "The critical points of $f$ are $(0,0)$, $(1,1)$ and $(-1,-1)$. For all $(x,y) \\in \\mathbb{R}^2$:",
    "$$\\frac{\\partial^2 f}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right) = -12x^2$$",
    "$$\\frac{\\partial^2 f}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right) = -12y^2$$",
    "$$\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right) = 4 \\underset{\\text{Schwarz Lemma}}{=} \\frac{\\partial^2 f}{\\partial y\\partial x}$$"
  ],
  15: [
    "# Exercise 3 a): the Hessian, the point $(0,0)$",
    "$$H_f(x,y) = \\begin{pmatrix} \\frac{\\partial^2 f}{\\partial x^2} & \\frac{\\partial^2 f}{\\partial x\\partial y} \\\\[1mm] \\frac{\\partial^2 f}{\\partial y\\partial x} & \\frac{\\partial^2 f}{\\partial y^2} \\end{pmatrix} = \\begin{pmatrix} -12x^2 & 4 \\\\ 4 & -12y^2 \\end{pmatrix} \\quad \\forall (x,y) \\in \\mathbb{R}^2$$",
    "$$H_f(0,0) = \\begin{pmatrix} 0 & 4 \\\\ 4 & 0 \\end{pmatrix}$$",
    "$$\\Delta_1 = 0, \\qquad \\Delta_2 = \\begin{vmatrix} 0 & 4 \\\\ 4 & 0 \\end{vmatrix} = -16 < 0$$",
    "$\\Rightarrow (0,0)$ is not a local extremum point of $f$."
  ],
  16: [
    "# Exercise 3 a): the points $(1,1)$ and $(-1,-1)$",
    "$$H_f(1,1) = \\begin{pmatrix} -12 & 4 \\\\ 4 & -12 \\end{pmatrix}$$",
    "$$\\Delta_1 = -12 < 0, \\qquad \\Delta_2 = \\begin{vmatrix} -12 & 4 \\\\ 4 & -12 \\end{vmatrix} = 144 - 16 = 128 > 0$$",
    "$\\Rightarrow (1,1)$ is a local maximum point of $f$.",
    "$$H_f(-1,-1) = \\begin{pmatrix} -12 & 4 \\\\ 4 & -12 \\end{pmatrix}$$",
    "$$\\Delta_1 = -12 < 0, \\qquad \\Delta_2 = \\begin{vmatrix} -12 & 4 \\\\ 4 & -12 \\end{vmatrix} = 144 - 16 = 128 > 0$$",
    "$\\Rightarrow (-1,-1)$ is a local maximum point of $f$. $\\blacksquare$"
  ],
  17: [
    "# Exercise 3 b) and c): statements, critical point of c)",
    "b) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = x^3 + 8y^3 - 2xy$.",
    "[sol] Solve at home! $\\blacksquare$",
    "c) $f : \\mathbb{R}^3 \\to \\mathbb{R}$, $f(x,y,z) = x^2 + y^2 + z^2 - xy + x - 2z$.",
    "[sol] $\\mathbb{R}^3$ is open and $f$ is of class $C^2$.",
    "| $$\\begin{cases} \\frac{\\partial f}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial f}{\\partial y} = 0 \\\\[1mm] \\frac{\\partial f}{\\partial z} = 0 \\end{cases} \\iff \\begin{cases} 2x - y + 1 = 0 \\\\ 2y - x = 0 \\\\ 2z - 2 = 0 \\end{cases} \\iff \\begin{cases} y = -\\frac13 \\\\ x = 2y \\\\ z = 1 \\end{cases} \\iff \\begin{cases} y = -\\frac13 \\\\ x = -\\frac23 \\\\ z = 1 \\end{cases}$$"
  ],
  18: [
    "# Exercise 3 c): second-order derivatives",
    "The only critical point of $f$ is $\\left(-\\frac23, -\\frac13, 1\\right)$. For all $(x,y,z) \\in \\mathbb{R}^3$:",
    "$$\\frac{\\partial^2 f}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right) = 2$$",
    "$$\\frac{\\partial^2 f}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right) = 2$$",
    "$$\\frac{\\partial^2 f}{\\partial z^2} = \\frac{\\partial}{\\partial z}\\left(\\frac{\\partial f}{\\partial z}\\right) = 2$$"
  ],
  19: [
    "# Exercise 3 c): mixed derivatives",
    "For all $(x,y,z) \\in \\mathbb{R}^3$, using the Schwarz Lemma for the second equality in each line:",
    "$$\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right) = -1 = \\frac{\\partial^2 f}{\\partial y\\partial x}$$",
    "$$\\frac{\\partial^2 f}{\\partial x\\partial z} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial z}\\right) = 0 = \\frac{\\partial^2 f}{\\partial z\\partial x}$$",
    "$$\\frac{\\partial^2 f}{\\partial y\\partial z} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial z}\\right) = 0 = \\frac{\\partial^2 f}{\\partial z\\partial y}$$"
  ],
  20: [
    "# Exercise 3 c): the Hessian and its minors",
    "$$H_f(x,y,z) = \\begin{pmatrix} \\frac{\\partial^2 f}{\\partial x^2} & \\frac{\\partial^2 f}{\\partial x\\partial y} & \\frac{\\partial^2 f}{\\partial x\\partial z} \\\\[1mm] \\frac{\\partial^2 f}{\\partial y\\partial x} & \\frac{\\partial^2 f}{\\partial y^2} & \\frac{\\partial^2 f}{\\partial y\\partial z} \\\\[1mm] \\frac{\\partial^2 f}{\\partial z\\partial x} & \\frac{\\partial^2 f}{\\partial z\\partial y} & \\frac{\\partial^2 f}{\\partial z^2} \\end{pmatrix} = \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix} \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$$",
    "$$H_f\\left(-\\tfrac23, -\\tfrac13, 1\\right) = \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}$$",
    "$$\\Delta_1 = 2 > 0, \\qquad \\Delta_2 = \\begin{vmatrix} 2 & -1 \\\\ -1 & 2 \\end{vmatrix} = 3 > 0, \\qquad \\Delta_3 = \\begin{vmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 2 \\end{vmatrix} = 8 - 2 = 6 > 0$$"
  ],
  21: [
    "# Exercise 3 c) conclusion; d) and e)",
    "Hence $\\left(-\\frac23, -\\frac13, 1\\right)$ is a local minimum point of $f$. $\\blacksquare$",
    "d) $f : (0,\\infty)^3 = (0,\\infty) \\times (0,\\infty) \\times (0,\\infty) \\to \\mathbb{R}$, $f(x,y,z) = \\dfrac1x + \\dfrac xy + \\dfrac yz + z$.",
    "[sol] Solve at home! $\\blacksquare$",
    "e) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = x^4 + y^4$.",
    "[sol] $\\mathbb{R}^2$ is open, $f$ is of class $C^2$."
  ],
  22: [
    "# Exercise 3 e): the critical point",
    "$$\\begin{cases} \\frac{\\partial f}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial f}{\\partial y} = 0 \\end{cases} \\iff \\begin{cases} 4x^3 = 0 \\\\ 4y^3 = 0 \\end{cases} \\iff \\begin{cases} x^3 = 0 \\\\ y^3 = 0 \\end{cases} \\iff (x,y) = (0,0)$$",
    "Hence, the only critical point of $f$ is $(0,0)$."
  ],
  23: [
    "# Exercise 3 e): second-order derivatives",
    "For all $(x,y) \\in \\mathbb{R}^2$:",
    "$$\\frac{\\partial^2 f}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right) = 12x^2$$",
    "$$\\frac{\\partial^2 f}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right) = 12y^2$$",
    "$$\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right) = 0 \\underset{\\text{Schwarz Lemma}}{=} \\frac{\\partial^2 f}{\\partial y\\partial x}$$"
  ],
  24: [
    "# Exercise 3 e): the criterion does not decide",
    "$$H_f(x,y) = \\begin{pmatrix} 12x^2 & 0 \\\\ 0 & 12y^2 \\end{pmatrix} \\quad \\forall (x,y) \\in \\mathbb{R}^2, \\qquad H_f(0,0) = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$$",
    "$$\\Delta_1 = 0, \\qquad \\Delta_2 = \\begin{vmatrix} 0 & 0 \\\\ 0 & 0 \\end{vmatrix} = 0$$",
    "$\\Rightarrow$ the criterion does not decide.",
    "We compare directly: $f(x,y) = x^4 + y^4 \\ge 0 = 0^4 + 0^4 = f(0,0)$ for all $(x,y) \\in \\mathbb{R}^2$",
    "$\\Rightarrow (0,0)$ is a global minimum point of $f$ $\\Rightarrow (0,0)$ is a local minimum point of $f$. $\\blacksquare$"
  ],
  25: [
    "# Exercise 3 f) and g): statements, critical point of g)",
    "f) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = -x^4 - y^4$.",
    "[sol] Solve at home! $\\blacksquare$",
    "g) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $f(x,y) = x^4 - y^4$.",
    "[sol] $\\mathbb{R}^2$ is open, $f$ is of class $C^2$ (on $\\mathbb{R}^2$).",
    "| $$\\begin{cases} \\frac{\\partial f}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial f}{\\partial y} = 0 \\end{cases} \\iff \\begin{cases} 4x^3 = 0 \\\\ -4y^3 = 0 \\end{cases} \\iff \\begin{cases} x^3 = 0 \\\\ y^3 = 0 \\end{cases} \\iff (x,y) = (0,0)$$",
    "| Hence, $(0,0)$ is the only critical point of $f$."
  ],
  26: [
    "# Exercise 3 g): the Hessian is zero at $(0,0)$",
    "For all $(x,y) \\in \\mathbb{R}^2$:",
    "$$\\frac{\\partial^2 f}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial x}\\right) = 12x^2, \\qquad \\frac{\\partial^2 f}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial f}{\\partial y}\\right) = -12y^2$$",
    "$$\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial f}{\\partial y}\\right) = 0 \\underset{\\text{Schwarz Lemma}}{=} \\frac{\\partial^2 f}{\\partial y\\partial x}$$",
    "$$H_f(x,y) = \\begin{pmatrix} 12x^2 & 0 \\\\ 0 & -12y^2 \\end{pmatrix} \\quad \\forall (x,y) \\in \\mathbb{R}^2, \\qquad H_f(0,0) = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$$",
    "~ Corrected: the notes put $H_f(x,y)$ between vertical bars (a determinant); the Hessian is a matrix."
  ],
  27: [
    "# Exercise 3 g): $(0,0)$ is not an extremum",
    "$$\\Delta_1 = 0, \\qquad \\Delta_2 = \\begin{vmatrix} 0 & 0 \\\\ 0 & 0 \\end{vmatrix} = 0 \\quad \\Rightarrow \\text{ the criterion does not decide.}$$",
    "We compare $f(x,y) = x^4 - y^4$ with $f(0,0) = 0^4 - 0^4 = 0$.",
    "@fig s11-disc Any disc around the origin contains points of the x-axis, where f is positive, and points of the y-axis, where f is negative",
    "$$f(x,0) = x^4 - 0^4 = x^4 > 0 = f(0,0) \\quad \\forall x \\in \\mathbb{R}^\\ast$$",
    "$$f(0,y) = 0^4 - y^4 = -y^4 < 0 = f(0,0) \\quad \\forall y \\in \\mathbb{R}^\\ast$$",
    "$\\Rightarrow (0,0)$ is not a local extremum point of $f$. $\\blacksquare$",
    "~ Corrected: the notes use the same index for both minors; they are $\\Delta_1$ and $\\Delta_2$."
  ]
},
s12: {
  1: [
    "# Seminar 12, Exercise 1: an implicit function $z = z(x,y)$",
    "**Exercise 1.** Show that the equation $x\\cos y + y\\cos z + z\\cos x = 1$ defines in a neighbourhood of $(1,0,0)$ the unique implicit function $z = z(x,y)$ and determine $\\dfrac{\\partial z}{\\partial x}(1,0)$, $\\dfrac{\\partial z}{\\partial y}(1,0)$ and $dz(1,0)$.",
    "[sol] Let $D = \\mathbb{R}^3$; $D$ is open. Let $F : D \\to \\mathbb{R}$, $F(x,y,z) = x\\cos y + y\\cos z + z\\cos x - 1$.",
    "| 1. $F(1,0,0) = 1\\cos0 + 0\\cos0 + 0\\cos1 - 1 = 1 - 1 = 0$.",
    "| 2. For all $(x,y,z) \\in \\mathbb{R}^3$:",
    "| $$\\begin{aligned} \\frac{\\partial F}{\\partial x}(x,y,z) &= \\cos y - z\\sin x \\\\ \\frac{\\partial F}{\\partial y}(x,y,z) &= -x\\sin y + \\cos z \\\\ \\frac{\\partial F}{\\partial z}(x,y,z) &= -y\\sin z + \\cos x \\end{aligned}$$",
    "| $\\dfrac{\\partial F}{\\partial x}$, $\\dfrac{\\partial F}{\\partial y}$, $\\dfrac{\\partial F}{\\partial z}$ are continuous on $\\mathbb{R}^3$ and $\\mathbb{R}^3$ is open $\\Rightarrow F$ is of class $C^1$ (on $\\mathbb{R}^3$)."
  ],
  2: [
    "# Exercise 1: applying the Implicit Function Theorem",
    "3) $\\dfrac{\\partial F}{\\partial z}(1,0,0) = -0\\sin0 + \\cos1 = \\cos1 \\ne 0$.",
    "By the I.F.T. there exist an open neighbourhood $U = \\mathring{U} \\in \\mathcal{V}_{(1,0)}$, an open neighbourhood $V = \\mathring{V} \\in \\mathcal{V}_0$ and a function $z : U \\to V$ such that:",
    "a) $z(1,0) = 0$;",
    "b) $F(x,y,z(x,y)) = 0 \\quad \\forall (x,y) \\in U$;",
    "c) $z$ is of class $C^1$ (on $U$) and",
    "$$\\frac{\\partial z}{\\partial x}(x,y) = -\\frac{\\frac{\\partial F}{\\partial x}(x,y,z(x,y))}{\\frac{\\partial F}{\\partial z}(x,y,z(x,y))}, \\qquad \\frac{\\partial z}{\\partial y}(x,y) = -\\frac{\\frac{\\partial F}{\\partial y}(x,y,z(x,y))}{\\frac{\\partial F}{\\partial z}(x,y,z(x,y))} \\quad \\forall (x,y) \\in U.$$",
    "In order to calculate $\\dfrac{\\partial z}{\\partial x}(1,0)$ and $\\dfrac{\\partial z}{\\partial y}(1,0)$ we will use two methods."
  ],
  3: [
    "# Exercise 1, method I: using a) and c)",
    "$$\\frac{\\partial z}{\\partial x}(x,y) = -\\frac{\\frac{\\partial F}{\\partial x}(x,y,z(x,y))}{\\frac{\\partial F}{\\partial z}(x,y,z(x,y))} = -\\frac{\\cos y - z(x,y)\\sin x}{-y\\sin z(x,y) + \\cos x} \\quad \\forall (x,y) \\in U$$",
    "$$\\Rightarrow \\frac{\\partial z}{\\partial x}(1,0) = -\\frac{\\cos0 - z(1,0)\\sin1}{-0\\sin z(1,0) + \\cos1} \\overset{a)}{=} -\\frac{1-0}{0+\\cos1} = -\\frac{1}{\\cos1}$$",
    "$$\\frac{\\partial z}{\\partial y}(x,y) = -\\frac{\\frac{\\partial F}{\\partial y}(x,y,z(x,y))}{\\frac{\\partial F}{\\partial z}(x,y,z(x,y))} = -\\frac{-x\\sin y + \\cos z(x,y)}{-y\\sin z(x,y) + \\cos x} \\quad \\forall (x,y) \\in U$$",
    "$$\\Rightarrow \\frac{\\partial z}{\\partial y}(1,0) = -\\frac{-1\\cdot\\sin0 + \\cos z(1,0)}{-0\\sin z(1,0)+\\cos1} \\overset{a)}{=} -\\frac{0+1}{0+\\cos1} = -\\frac{1}{\\cos1}$$"
  ],
  4: [
    "# Exercise 1: $dz(1,0)$; method II",
    "$z$ is of class $C^1$ (on $U$) $\\Rightarrow z$ is differentiable (on $U$) $\\Rightarrow z$ is differentiable at $(1,0)$ and $dz(1,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$dz(1,0)(u,v) = \\Big(\\underbrace{\\tfrac{\\partial z}{\\partial x}(1,0)}_{-\\frac{1}{\\cos1}}\\ \\ \\underbrace{\\tfrac{\\partial z}{\\partial y}(1,0)}_{-\\frac{1}{\\cos1}}\\Big)\\begin{pmatrix} u \\\\ v \\end{pmatrix} = -\\frac{1}{\\cos1}\\cdot u - \\frac{1}{\\cos1}\\cdot v,$$",
    "i.e. $dz(1,0) = -\\dfrac{1}{\\cos1}\\,dx - \\dfrac{1}{\\cos1}\\,dy$.",
    "## II. Using a) and b)",
    "According to b) we have $F(x,y,z(x,y)) = 0$ for all $(x,y) \\in U$, that is",
    "$$x\\cos y + y\\cos z(x,y) + z(x,y)\\cos x - 1 = 0 \\quad \\forall (x,y) \\in U \\qquad (\\ast)$$",
    "We differentiate the relation $(\\ast)$ partially with respect to $x$ and obtain:",
    "$$\\begin{aligned} &\\cos y + y(-\\sin z(x,y))\\cdot\\frac{\\partial z}{\\partial x}(x,y) + \\frac{\\partial z}{\\partial x}(x,y)\\cos x \\\\ &\\quad + z(x,y)(-\\sin x) = 0 \\quad \\forall (x,y) \\in U \\end{aligned}$$"
  ],
  5: [
    "# Exercise 1, method II (continued)",
    "$$\\iff \\frac{\\partial z}{\\partial x}(x,y)\\,\\big(-y\\sin z(x,y) + \\cos x\\big) = -\\cos y + z(x,y)\\sin x \\quad \\forall (x,y) \\in U$$",
    "$$\\iff \\frac{\\partial z}{\\partial x}(x,y) = \\frac{-\\cos y + z(x,y)\\sin x}{-y\\sin z(x,y)+\\cos x} \\quad \\forall (x,y) \\in U$$",
    "$$\\Rightarrow \\frac{\\partial z}{\\partial x}(1,0) = \\frac{-\\cos0 + z(1,0)\\sin1}{-0\\sin z(1,0)+\\cos1} \\overset{a)}{=} -\\frac{1}{\\cos1}$$",
    "We differentiate the relation $(\\ast)$ partially with respect to $y$ and obtain:",
    "$$-x\\sin y + \\cos z(x,y) + y(-\\sin z(x,y))\\cdot\\frac{\\partial z}{\\partial y}(x,y) + \\frac{\\partial z}{\\partial y}(x,y)\\cos x = 0 \\quad \\forall (x,y) \\in U$$",
    "$$\\iff \\frac{\\partial z}{\\partial y}(x,y)\\,\\big(-y\\sin z(x,y)+\\cos x\\big) = x\\sin y - \\cos z(x,y) \\quad \\forall (x,y) \\in U$$",
    "$$\\iff \\frac{\\partial z}{\\partial y}(x,y) = \\frac{x\\sin y - \\cos z(x,y)}{-y\\sin z(x,y)+\\cos x} \\quad \\forall (x,y) \\in U$$"
  ],
  6: [
    "# Exercise 1: end; Exercise 2: statement",
    "$$\\Rightarrow \\frac{\\partial z}{\\partial y}(1,0) = \\frac{1\\sin0 - \\cos z(1,0)}{-0\\sin z(1,0)+\\cos1} \\overset{a)}{=} \\frac{0-1}{0+\\cos1} = -\\frac{1}{\\cos1}$$",
    "In order to compute $dz(1,0)$ we proceed as in part I. $\\blacksquare$",
    "**Exercise 2.** Let $f : \\mathbb{R}^3 \\to \\mathbb{R}$, $f(x,y,z) = xy + xz + yz$. Find the local extremum points of $f$ subject to $-x+y+z = 1$ and $x - z = 0$.",
    "[sol] Let $E = \\mathbb{R}^3$; $E$ is open. Let $g_1, g_2 : E \\to \\mathbb{R}$, $g_1(x,y,z) = -x+y+z-1$, $g_2(x,y,z) = x-z$.",
    "| Let $A = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid g_1(x,y,z) = g_2(x,y,z) = 0\\}$.",
    "| We determine the critical (stationary) points of $f$ conditioned by $A$.",
    "| $f, g_1, g_2$ are of class $C^2$ (on $E$)."
  ],
  7: [
    "# Exercise 2: the Lagrange system",
    "Let $L : E \\to \\mathbb{R}$,",
    "$$\\begin{aligned} L(x,y,z) &= f(x,y,z) + \\lambda g_1(x,y,z) + \\mu g_2(x,y,z) \\\\ &= xy+xz+yz+\\lambda(-x+y+z-1)+\\mu(x-z). \\end{aligned}$$",
    "$$\\begin{cases} \\frac{\\partial L}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial y} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial z} = 0 \\\\[1mm] g_1(x,y,z) = 0 \\\\ g_2(x,y,z) = 0 \\end{cases} \\iff \\begin{cases} y+z-\\lambda+\\mu = 0 \\\\ x+z+\\lambda = 0 \\\\ x+y+\\lambda-\\mu = 0 \\\\ -x+y+z-1 = 0 \\iff y = 1 \\\\ x-z = 0 \\iff x = z \\end{cases}$$",
    "By adding the first and third equations we obtain $x + 2y + z = 0$; with $z = x$: $2x + 2y = 0 \\iff x = -1$.",
    "$z = x \\Rightarrow z = -1$ (since $x = -1$)."
  ],
  8: [
    "# Exercise 2: multipliers, rank condition",
    "From the second equation we have: $-2+\\lambda = 0 \\iff \\lambda = 2$.",
    "From the first equation we have: $1-1-2+\\mu = 0 \\iff \\mu = 2$.",
    "$$\\operatorname{rank}\\begin{pmatrix} \\frac{\\partial g_1}{\\partial x} & \\frac{\\partial g_1}{\\partial y} & \\frac{\\partial g_1}{\\partial z} \\\\[1mm] \\frac{\\partial g_2}{\\partial x} & \\frac{\\partial g_2}{\\partial y} & \\frac{\\partial g_2}{\\partial z} \\end{pmatrix} = \\operatorname{rank}\\begin{pmatrix} -1 & 1 & 1 \\\\ 1 & 0 & -1 \\end{pmatrix} = 2$$",
    "for all $(x,y,z) \\in \\mathbb{R}^3 \\supset A \\ni (-1,1,-1)$, because the minor $\\begin{vmatrix} 1 & 1 \\\\ 0 & -1 \\end{vmatrix} \\ne 0$ (columns 2 and 3).",
    "The only critical point of $f$ constrained by $g_1(x,y,z) = 0$ and $g_2(x,y,z) = 0$ is $(-1,1,-1)$.",
    "We have $L(x,y,z) = xy+xz+yz+2(-x+y+z-1)+2(x-z) \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$.",
    "$$\\frac{\\partial^2 L}{\\partial x^2} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial L}{\\partial x}\\right) = 0 \\quad \\forall (x,y,z) \\in \\mathbb{R}^3$$"
  ],
  9: [
    "# Exercise 2: second-order derivatives of $L$",
    "For all $(x,y,z) \\in \\mathbb{R}^3$, using the Schwarz Lemma for the mixed ones:",
    "$$\\frac{\\partial^2 L}{\\partial y^2} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial L}{\\partial y}\\right) = 0, \\qquad \\frac{\\partial^2 L}{\\partial z^2} = \\frac{\\partial}{\\partial z}\\left(\\frac{\\partial L}{\\partial z}\\right) = 0$$",
    "$$\\frac{\\partial^2 L}{\\partial x\\partial y} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial L}{\\partial y}\\right) = 1 = \\frac{\\partial^2 L}{\\partial y\\partial x}$$",
    "$$\\frac{\\partial^2 L}{\\partial x\\partial z} = \\frac{\\partial}{\\partial x}\\left(\\frac{\\partial L}{\\partial z}\\right) = 1 = \\frac{\\partial^2 L}{\\partial z\\partial x}$$",
    "$$\\frac{\\partial^2 L}{\\partial y\\partial z} = \\frac{\\partial}{\\partial y}\\left(\\frac{\\partial L}{\\partial z}\\right) = 1 = \\frac{\\partial^2 L}{\\partial z\\partial y}$$",
    "Let $F(-1,1,-1) : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "$$\\begin{aligned} F(-1,1,-1)(u,v,w) &= d^2L(-1,1,-1)(u,v,w)^2 \\\\ &= d^2L(-1,1,-1)\\big((u,v,w),(u,v,w)\\big) \\\\ &= \\frac{\\partial^2 L}{\\partial x^2}(-1,1,-1)u^2 + \\frac{\\partial^2 L}{\\partial y^2}(-1,1,-1)v^2 \\\\ &\\quad + \\frac{\\partial^2 L}{\\partial z^2}(-1,1,-1)w^2 + \\dots \\end{aligned}$$",
    "~ The formula continues on the next page."
  ],
  10: [
    "# Exercise 2: differentiating the constraints",
    "$$\\begin{aligned} &+ 2\\frac{\\partial^2 L}{\\partial x\\partial y}(-1,1,-1)uv + 2\\frac{\\partial^2 L}{\\partial x\\partial z}(-1,1,-1)uw + 2\\frac{\\partial^2 L}{\\partial y\\partial z}(-1,1,-1)vw \\\\ &= 2(uv+uw+vw). \\end{aligned}$$",
    "We can write $F(-1,1,-1) = 2(dx\\,dy + dx\\,dz + dy\\,dz)$.",
    "We differentiate at $(x,y,z)$ the constraints",
    "$$\\begin{cases} g_1(x,y,z) = 0 \\\\ g_2(x,y,z) = 0 \\end{cases} \\left(\\iff \\begin{cases} -x+y+z-1 = 0 \\\\ x-z = 0 \\end{cases}\\right)$$",
    "and obtain",
    "$$\\begin{cases} -1\\,dx+1\\,dy+1\\,dz = 0 \\\\ 1\\,dx+0\\,dy-1\\,dz = 0 \\end{cases}$$",
    "At the point $(-1,1,-1)$ the preceding system becomes",
    "$$\\begin{cases} -1\\,dx+1\\,dy+1\\,dz = 0 \\\\ 1\\,dx+0\\,dy-1\\,dz = 0. \\end{cases}$$"
  ],
  11: [
    "# Exercise 2: the constrained form decides",
    "We have:",
    "$$\\begin{cases} -dx+dy+dz = 0 \\\\ dx-dz = 0 \\end{cases} \\iff \\begin{cases} dy = 0 \\\\ dz = dx. \\end{cases}$$",
    "We define $F(-1,1,-1)_{\\text{constrained}} : \\mathbb{R}^{3-2} = \\mathbb{R} \\to \\mathbb{R}$,",
    "$$F(-1,1,-1)_{\\text{constrained}} = 2\\big(dx\\cdot0+(dx)^2+0\\,dx\\big) = 2(dx)^2,$$",
    "i.e. $F(-1,1,-1)_{\\text{constrained}}(u) = 2u^2 \\quad \\forall u \\in \\mathbb{R}$.",
    "We have:",
    "1. $F(-1,1,-1)_{\\text{constrained}}(u) \\ge 0 \\quad \\forall u \\in \\mathbb{R}$.",
    "2. $F(-1,1,-1)_{\\text{constrained}}(u) = 0 \\iff 2u^2 = 0 \\iff u = 0$.",
    "Hence $(-1,1,-1)$ is a local minimum point of $f$ constrained by $A$. $\\blacksquare$"
  ],
  12: [
    "# Exercise 3: extrema of $x+y+z$ on a sphere",
    "**Exercise 3.** Let $f : \\mathbb{R}^3 \\to \\mathbb{R}$, $f(x,y,z) = x+y+z$. Determine the global extremum points of $f$ when its variables satisfy $x^2+y^2+z^2 = 3$.",
    "[sol] Let $g : \\mathbb{R}^3 \\to \\mathbb{R}$, $g(x,y,z) = x^2+y^2+z^2-3$ and",
    "| $$A = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid g(x,y,z) = 0\\} = \\operatorname{Fr}\\big(B((0,0,0),\\sqrt3)\\big) = \\partial B((0,0,0),\\sqrt3).$$",
    "| - $A = g^{-1}(\\{0\\})$, $g$ is continuous (on $\\mathbb{R}^3$) and $\\{0\\}$ is closed $\\Rightarrow A$ is closed.",
    "| - $A \\subset B((0,0,0),2) \\Rightarrow A$ is bounded.",
    "| - $A \\subset \\mathbb{R}^3$ is bounded and closed $\\Rightarrow A$ is compact.",
    "| $A$ is compact and $f$ is continuous on $\\mathbb{R}^3 \\supset A$ $\\Rightarrow f|_A$ is bounded and attains its bounds."
  ],
  13: [
    "# Exercise 3: the Lagrange system",
    "$\\mathbb{R}^3$ is open; $f, g$ are of class $C^2$ (on $\\mathbb{R}^3$). Let $L : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "$$L(x,y,z) = f(x,y,z)+\\lambda g(x,y,z) = x+y+z+\\lambda(x^2+y^2+z^2-3).$$",
    "$$\\begin{cases} \\frac{\\partial L}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial y} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial z} = 0 \\\\[1mm] g(x,y,z) = 0 \\end{cases} \\iff \\begin{cases} 1+2\\lambda x = 0 \\\\ 1+2\\lambda y = 0 \\\\ 1+2\\lambda z = 0 \\\\ x^2+y^2+z^2 = 3 \\end{cases} \\iff \\begin{cases} x = -\\frac{1}{2\\lambda} \\\\ y = -\\frac{1}{2\\lambda} \\\\ z = -\\frac{1}{2\\lambda} \\\\ \\frac{3}{4\\lambda^2} = 3 \\end{cases}$$",
    "$$\\frac{3}{4\\lambda^2} = 3 \\mid :3 \\iff 4\\lambda^2 = 1 \\iff \\lambda = \\pm\\frac12$$",
    "If $\\lambda = \\frac12$, then $(x,y,z) = (-1,-1,-1)$. If $\\lambda = -\\frac12$, then $(x,y,z) = (1,1,1)$.",
    "$$\\operatorname{rank}\\left(\\frac{\\partial g}{\\partial x}\\ \\ \\frac{\\partial g}{\\partial y}\\ \\ \\frac{\\partial g}{\\partial z}\\right) = \\operatorname{rank}(2x\\ \\ 2y\\ \\ 2z) = 1$$",
    "for all $(x,y,z) \\in A \\supset \\{(-1,-1,-1),(1,1,1)\\}$.",
    "~ Corrected: the notes leave out the $-3$ in the formula of $L$ (it does not change the derivatives)."
  ],
  14: [
    "# Exercise 3: conclusion; Exercise 4: statement",
    "The critical points of $f$ constrained by $g(x,y,z) = 0$ are $(-1,-1,-1)$ and $(1,1,1)$.",
    "$f(-1,-1,-1) = -3$ and $f(1,1,1) = 3$ $\\Rightarrow$ the global maximum point of $f|_A$ is $(1,1,1)$ and the global minimum point of $f|_A$ is $(-1,-1,-1)$. $\\blacksquare$",
    "**Exercise 4.** Let $f : \\mathbb{R}^3 \\to \\mathbb{R}$, $f(x,y,z) = 2x^2+y^2+3z^2$. Find the extreme values of $f|_{\\overline{B}((0,0,0),1)}$, where",
    "$$\\overline{B}((0,0,0),1) = B[(0,0,0),1] = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid x^2+y^2+z^2 \\le 1\\}.$$",
    "@fig s12-ball The closed unit ball: a possible extremum point can lie inside the ball or on its surface",
    "~ Corrected: the notes write $f : \\mathbb{R}^2 \\to \\mathbb{R}$; the function has three variables."
  ],
  15: [
    "# Exercise 4: existence; the inside of the ball",
    "$\\overline{B}((0,0,0),1)$ is compact (closed and bounded) and $f$ is continuous on $\\mathbb{R}^3 \\supset \\overline{B}((0,0,0),1)$ $\\Rightarrow f|_{\\overline{B}((0,0,0),1)}$ is bounded and attains its bounds.",
    "We look for the possible global extremum points of $f|_{\\overline{B}((0,0,0),1)}$ which are placed in $B((0,0,0),1)$.",
    "We recall that $B((0,0,0),1) = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid x^2+y^2+z^2 < 1\\}$.",
    "$B((0,0,0),1)$ is open.",
    "We denote $h = f|_{B((0,0,0),1)}$. $h$ is of class $C^2$ (on $B((0,0,0),1)$)."
  ],
  16: [
    "# Exercise 4: critical points inside; the boundary",
    "$$\\begin{cases} \\frac{\\partial h}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial h}{\\partial y} = 0 \\\\[1mm] \\frac{\\partial h}{\\partial z} = 0 \\end{cases} \\iff \\begin{cases} 4x = 0 \\\\ 2y = 0 \\\\ 6z = 0 \\end{cases} \\iff \\begin{cases} x = 0 \\\\ y = 0 \\\\ z = 0 \\end{cases}$$",
    "The only critical point of $h$ is $(0,0,0)$. Hence the only possible global extremum point of $f|_{\\overline{B}((0,0,0),1)}$ placed in $B((0,0,0),1)$ is $(0,0,0)$.",
    "We look for the possible global extremum points of $f|_{\\overline{B}((0,0,0),1)}$ which are placed in $\\operatorname{Fr}\\big(\\overline{B}((0,0,0),1)\\big) = \\partial\\overline{B}((0,0,0),1)$.",
    "We recall that $\\operatorname{Fr}\\big(\\overline{B}((0,0,0),1)\\big) = \\partial\\overline{B}((0,0,0),1) = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid x^2+y^2+z^2 = 1\\}$.",
    "Let $g : \\mathbb{R}^3 \\to \\mathbb{R}$, $g(x,y,z) = x^2+y^2+z^2-1$ and",
    "$$A = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid g(x,y,z) = 0\\} = \\operatorname{Fr}\\big(\\overline{B}((0,0,0),1)\\big) = \\partial\\overline{B}((0,0,0),1).$$"
  ],
  17: [
    "# Exercise 4: Lagrange on the boundary",
    "$\\mathbb{R}^3$ is open; $f, g$ are of class $C^2$ (on $\\mathbb{R}^3$). Let $L : \\mathbb{R}^3 \\to \\mathbb{R}$,",
    "$$L(x,y,z) = f(x,y,z)+\\lambda g(x,y,z) = 2x^2+y^2+3z^2+\\lambda(x^2+y^2+z^2-1).$$",
    "$$\\begin{cases} \\frac{\\partial L}{\\partial x} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial y} = 0 \\\\[1mm] \\frac{\\partial L}{\\partial z} = 0 \\\\[1mm] g(x,y,z) = 0 \\end{cases} \\iff \\begin{cases} 4x+2\\lambda x = 0 \\mid :2 \\\\ 2y+2\\lambda y = 0 \\mid :2 \\\\ 6z+2\\lambda z = 0 \\mid :2 \\\\ x^2+y^2+z^2 = 1 \\end{cases} \\iff \\begin{cases} x(2+\\lambda) = 0 \\\\ y(1+\\lambda) = 0 \\\\ z(3+\\lambda) = 0 \\\\ x^2+y^2+z^2 = 1 \\end{cases}$$",
    "We have the solutions (next page)."
  ],
  18: [
    "# Exercise 4: the critical points on the boundary",
    "I. $\\lambda = -2 \\Rightarrow (x,y,z) = (\\pm1,0,0)$.",
    "II. $\\lambda = -1 \\Rightarrow (x,y,z) = (0,\\pm1,0)$.",
    "III. $\\lambda = -3 \\Rightarrow (x,y,z) = (0,0,\\pm1)$.",
    "$$\\operatorname{rank}\\left(\\frac{\\partial g}{\\partial x}\\ \\ \\frac{\\partial g}{\\partial y}\\ \\ \\frac{\\partial g}{\\partial z}\\right) = \\operatorname{rank}(2x\\ \\ 2y\\ \\ 2z) = 1$$",
    "for all $(x,y,z) \\in A \\supset \\{(\\pm1,0,0),(0,\\pm1,0),(0,0,\\pm1)\\}$.",
    "The critical points of $f$ constrained by $g(x,y,z) = 0$ are $(\\pm1,0,0)$, $(0,\\pm1,0)$, $(0,0,\\pm1)$.",
    "Hence the possible global extremum points of $f|_{\\overline{B}((0,0,0),1)}$, placed in $\\operatorname{Fr}\\big(\\overline{B}((0,0,0),1)\\big) = \\partial\\overline{B}((0,0,0),1)$, are: $(\\pm1,0,0)$, $(0,\\pm1,0)$, $(0,0,\\pm1)$.",
    "$f(0,0,0) = 0$.",
    "$f(\\pm1,0,0) = 2$."
  ],
  19: [
    "# Exercise 4: conclusion",
    "$f(0,\\pm1,0) = 1$.",
    "$f(0,0,\\pm1) = 3$.",
    "Therefore, the maximum value of $f|_{\\overline{B}((0,0,0),1)}$ is $3$ and the minimum value of $f|_{\\overline{B}((0,0,0),1)}$ is $0$. $\\blacksquare$"
  ]
}
});
