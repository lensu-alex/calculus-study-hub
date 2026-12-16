// Plain-language explanations for Course 9 (writer 7).
// One entry per page: "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c9: {
  1: [
    "Course 9 opens with a famous counterexample, a twin of the last exercise of Course 8 ($\\frac{xy}{x^2+y^2}$). There the function was not even continuous at the origin. Here the factor $\\sin\\frac{1}{x^2+y^2}$ wiggles wildly near $(0,0)$ but stays between $-1$ and $1$.",
    "The three questions build the point of the exercise: $f$ turns out to be **differentiable** at $(0,0)$, even though its partial derivatives are **not continuous** there.",
    "! Continuous partial derivatives are a *sufficient* condition for differentiability (the criterion from Course 8), not a necessary one."
  ],
  2: [
    "a) Away from the origin $f$ is built from continuous elementary functions with $x^2+y^2 \\neq 0$, so it is continuous there.",
    "At the origin we bound: $|\\sin(\\ldots)| \\leq 1$, so $|f(x,y) - 0| \\leq |xy|$, and $|xy| \\to 0$. This is the squeeze (sandwich) argument.",
    "! Standard trick: a bounded factor ($\\sin$, $\\cos$ of anything) times something that tends to 0 tends to 0.",
    "b) For $(x,y) \\neq (0,0)$, $\\frac{\\partial f}{\\partial x}$ is an ordinary derivative in $x$ with $y$ treated as a constant: product rule for $x \\cdot (y \\sin\\ldots)$, then the chain rule for $\\sin\\frac{1}{x^2+y^2}$, using $\\left(\\frac{1}{x^2+y^2}\\right)'_x = \\frac{-2x}{(x^2+y^2)^2}$."
  ],
  3: [
    "Because $f(x,y) = f(y,x)$ (swapping $x$ and $y$ does not change $f$), $\\frac{\\partial f}{\\partial y}$ is obtained from $\\frac{\\partial f}{\\partial x}$ by swapping the letters.",
    "The notes drop a factor here: the correct formula is $\\frac{\\partial f}{\\partial y} = x\\sin\\frac{1}{x^2+y^2} - \\frac{2xy^2}{(x^2+y^2)^2}\\cos\\frac{1}{x^2+y^2}$ (they write $\\frac{xy^2}{x^2+y^2}$).",
    "At the origin the formula cannot be used (it divides by 0), so we go back to the **definition**: $\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to 0}\\frac{f(t,0) - f(0,0)}{t}$, with $e_1 = (1,0)$ the direction of the $x$-axis.",
    "On the $x$-axis $f(t,0) = 0$, so the quotient is 0 and the limit is 0."
  ],
  4: [
    "The same computation along the $y$-axis ($e_2 = (0,1)$) gives $\\frac{\\partial f}{\\partial y}(0,0) = 0$.",
    "The page then records $\\frac{\\partial f}{\\partial x}$ as a two-case function: the formula off the origin, 0 at the origin.",
    "! At a point where a piecewise function changes formula, compute partial derivatives with the limit definition, never by plugging into the formula."
  ],
  5: [
    "To show $\\frac{\\partial f}{\\partial x}$ is not continuous at $(0,0)$ we use the **sequence criterion**: find points $(x_n,y_n) \\to (0,0)$ for which $\\frac{\\partial f}{\\partial x}(x_n,y_n)$ does not tend to $\\frac{\\partial f}{\\partial x}(0,0) = 0$.",
    "The clever choice $x_n = y_n = \\frac{1}{2\\sqrt{n\\pi}}$ makes $x_n^2 + y_n^2 = \\frac{1}{2n\\pi}$, so $\\frac{1}{x_n^2+y_n^2} = 2n\\pi$: then $\\sin(2n\\pi) = 0$ and $\\cos(2n\\pi) = 1$.",
    "The first term vanishes and the second equals $\\frac{2x_n^2y_n}{(x_n^2+y_n^2)^2} = \\sqrt{n\\pi}$, so the values are $-\\sqrt{n\\pi} \\to -\\infty$, certainly not 0.",
    "$\\xrightarrow{d_2}$ means convergence in the Euclidean distance on $\\mathbb{R}^2$."
  ],
  6: [
    "So $\\frac{\\partial f}{\\partial x}$ is not continuous at the origin, and by the symmetry $f(x,y) = f(y,x)$ the same holds for $\\frac{\\partial f}{\\partial y}$.",
    "c) Off the origin the partial derivatives are continuous on the **open** set $\\mathbb{R}^2 \\setminus\\{(0,0)\\}$, so the criterion from Course 8 gives differentiability there.",
    "At the origin the criterion does not apply (partials not continuous), so we must check the **definition** of differentiability directly."
  ],
  7: [
    "If $f$ were differentiable at $(0,0)$, its differential would be the linear map built from the partial derivatives: $df(0,0)(u,v) = 0\\cdot u + 0 \\cdot v = 0$.",
    "! $f$ is differentiable at $a$ iff $\\lim_{x\\to a}\\frac{f(x) - f(a) - df(a)(x-a)}{\\|x - a\\|} = 0$, where $df(a)$ is given by the partial derivatives at $a$.",
    "Here the quotient is $\\frac{xy\\sin\\frac{1}{x^2+y^2}}{\\sqrt{x^2+y^2}}$. In the middle line the notes write $\\sin\\frac{1}{\\sqrt{x^2+y^2}}$; it should stay $\\sin\\frac{1}{x^2+y^2}$ (the bound that follows does not care).",
    "We bound its absolute value using $|\\sin| \\leq 1$."
  ],
  8: [
    "Key inequality: $\\frac{|y|}{\\sqrt{x^2+y^2}} \\leq 1$, because $\\sqrt{x^2+y^2} \\geq \\sqrt{y^2} = |y|$. So the quotient is at most $|x|$, which tends to 0.",
    "Therefore the limit in the definition is 0 and $f$ **is differentiable at $(0,0)$**, with $df(0,0) = 0$.",
    "! Summary of the exercise: continuous, differentiable everywhere, partial derivatives exist everywhere, but they are not continuous at $(0,0)$. So \"differentiable\" does not imply \"of class $C^1$\"."
  ],
  9: [
    "New topic: the **chain rule** for functions of several variables. We compose $f$ (from $A \\subset \\mathbb{R}^p$ into $B \\subset \\mathbb{R}^q$) with $g$ (from $B$ into $\\mathbb{R}^r$).",
    "$f = (f_1, \\ldots, f_q)$ means $f$ has $q$ real-valued components; similarly $g$ has $r$ components and so does $h = g \\circ f$.",
    "The conditions $a \\in \\mathring{A}$ and $f(a) \\in \\mathring{B}$ (interior points) make sure we can move a little in every direction around $a$ and $f(a)$."
  ],
  10: [
    "1) The differential of a composition is the composition of the differentials: $d(g\\circ f)(a) = dg(f(a)) \\circ df(a)$. Same idea as $(g\\circ f)'(a) = g'(f(a)) \\cdot f'(a)$ in one variable.",
    "2) In coordinates: $\\frac{\\partial h_i}{\\partial x_k}(a) = \\sum_{l=1}^{q}\\frac{\\partial g_i}{\\partial y_l}(f(a))\\cdot\\frac{\\partial f_l}{\\partial x_k}(a)$. In matrix language: the Jacobian matrix of $h$ is the product of the Jacobian of $g$ (at $f(a)$) and the Jacobian of $f$ (at $a$).",
    "The notes write $\\frac{\\partial f_l}{\\partial f x_k}$ and \"$\\forall j$\"; meant are $\\frac{\\partial f_l}{\\partial x_k}$ and $\\forall i = \\overline{1,r}$.",
    "! To differentiate $h$ in $x_k$: go through every intermediate variable $y_l$, multiply \"how $g$ changes with $y_l$\" by \"how $y_l$ changes with $x_k$\", and add up."
  ],
  11: [
    "The diagram names the variables: $(x_1, \\ldots, x_p)$ live in $A$, $(y_1, \\ldots, y_q)$ in $B$. Each $y_l = f_l(x_1,\\ldots,x_p)$.",
    "Worked exercise: $h(x,y,z) = g(xyz,\\ x^2+y^2+z^2,\\ x^2+yz)$ with $g$ an unknown differentiable function. We cannot compute numbers, only express $h$'s partial derivatives through $g$'s.",
    "! Typical exam type: \"$h = g(u(x,y,\\ldots), v(x,y,\\ldots), \\ldots)$, show $h$ is differentiable and compute its partial derivatives\"."
  ],
  12: [
    "Step 1: package the inside expressions as one vector function $f = (f_1, f_2, f_3) : \\mathbb{R}^3 \\to \\mathbb{R}^3$. Then $h = g \\circ f$.",
    "Each $f_i$ is a polynomial, which will make differentiability of $f$ easy."
  ],
  13: [
    "Step 2: partial derivatives of $f$, component by component. For example $\\frac{\\partial f}{\\partial x} = (yz, 2x, 2x)$: derivative of $xyz$, of $x^2+y^2+z^2$ and of $x^2+yz$ with respect to $x$.",
    "All of them are polynomials, hence continuous on the open set $\\mathbb{R}^3$, so $f$ is differentiable on $\\mathbb{R}^3$ (criterion from Course 8)."
  ],
  14: [
    "Step 3: $f$ differentiable and $g$ differentiable $\\Rightarrow$ $h = g\\circ f$ differentiable (theorem, part 1).",
    "Step 4: the chain rule (part 2). Name the variables of $g$ as $(u,v,w)$. Then $\\frac{\\partial h}{\\partial x}$ has three terms, one per variable of $g$:",
    "$$\\frac{\\partial h}{\\partial x} = \\frac{\\partial g}{\\partial u}(f)\\,\\frac{\\partial f_1}{\\partial x} + \\frac{\\partial g}{\\partial v}(f)\\,\\frac{\\partial f_2}{\\partial x} + \\frac{\\partial g}{\\partial w}(f)\\,\\frac{\\partial f_3}{\\partial x}$$",
    "The circled letters pair up: $u$ goes with $f_1$, $v$ with $f_2$, $w$ with $f_3$."
  ],
  15: [
    "Plugging in from page 13: $\\frac{\\partial h}{\\partial x} = g_u \\cdot yz + g_v \\cdot 2x + g_w \\cdot 2x$, where $g_u, g_v, g_w$ are evaluated at $(xyz, x^2+y^2+z^2, x^2+yz)$.",
    "! The partial derivatives of $g$ are evaluated at the **inner point** $f(x,y,z)$, not at $(x,y,z)$.",
    "The same pattern starts for $\\frac{\\partial h}{\\partial y}$."
  ],
  16: [
    "$\\frac{\\partial h}{\\partial y}$ uses $\\frac{\\partial f}{\\partial y} = (xz, 2y, z)$. The notes write the last factor as $2z$; it should be $z$, since $\\frac{\\partial}{\\partial y}(x^2 + yz) = z$. So $\\frac{\\partial h}{\\partial y} = g_u\\cdot xz + g_v \\cdot 2y + g_w \\cdot z$.",
    "For $\\frac{\\partial h}{\\partial z}$ the notes write $\\frac{\\partial(h\\circ f)}{\\partial z}$, meaning $\\frac{\\partial(g\\circ f)}{\\partial z}$."
  ],
  17: [
    "$\\frac{\\partial h}{\\partial z}$ uses $\\frac{\\partial f}{\\partial z} = (xy, 2z, y)$: $g_u\\cdot xy + g_v \\cdot 2z + g_w \\cdot y$.",
    "Observation: instead of $f_1, f_2, f_3$ one usually writes $u, v, w$ for the inside functions: $u = xyz$, $v = x^2+y^2+z^2$, $w = x^2+yz$. The same letters then name both the variables of $g$ and the inner functions."
  ],
  18: [
    "With that notation the chain rule takes the short, easy-to-remember form",
    "$$\\frac{\\partial h}{\\partial x} = \\frac{\\partial g}{\\partial u}\\frac{\\partial u}{\\partial x} + \\frac{\\partial g}{\\partial v}\\frac{\\partial v}{\\partial x} + \\frac{\\partial g}{\\partial w}\\frac{\\partial w}{\\partial x},$$",
    "and the same for $y$ and $z$.",
    "! Short chain rule: $h = g(u,v,w)$ $\\Rightarrow$ $h_x = g_u u_x + g_v v_x + g_w w_x$ (with $g_u, g_v, g_w$ evaluated at $(u,v,w)$)."
  ],
  19: [
    "New topic: derivatives of **higher order**. \"Superior order\" means higher order.",
    "$\\mathcal{V}_a$ is the set of neighbourhoods of $a$. The setting: $f$ has the partial derivative $\\frac{\\partial f}{\\partial x_j}$ at every point of a neighbourhood $V$ of $a$, so $\\frac{\\partial f}{\\partial x_j}$ is itself a function on $V$ and we can differentiate it again, now with respect to $x_i$."
  ],
  20: [
    "The result is the **partial derivative of order 2** with respect to $x_i$ and $x_j$.",
    "! Notation: $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j} = \\frac{\\partial}{\\partial x_i}\\left(\\frac{\\partial f}{\\partial x_j}\\right)$: first differentiate in $x_j$ (the variable on the right), then in $x_i$. For $i = j$ write $\\frac{\\partial^2 f}{\\partial x_i^2}$.",
    "Example: $f = x^3y$: $\\frac{\\partial f}{\\partial y} = x^3$, so $\\frac{\\partial^2 f}{\\partial x \\partial y} = 3x^2$; also $\\frac{\\partial^2 f}{\\partial x^2} = 6xy$, $\\frac{\\partial^2 f}{\\partial y^2} = 0$."
  ],
  21: [
    "In general the order of differentiation matters: the two **mixed** partial derivatives $\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)$ and $\\frac{\\partial^2 f}{\\partial x_j \\partial x_i}(a)$ can be different (classic example: $f = \\frac{xy(x^2-y^2)}{x^2+y^2}$ at the origin gives $1$ and $-1$).",
    "The **Schwarz lemma** gives a condition under which they are equal. The notes write $f : A \\to \\mathbb{R}^p$; the codomain should be $\\mathbb{R}^q$."
  ],
  22: [
    "Schwarz lemma: if $\\frac{\\partial f}{\\partial x_i}$, $\\frac{\\partial f}{\\partial x_j}$ exist near $a$, and one mixed derivative $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}$ exists near $a$ and is continuous at $a$, then the other mixed derivative $\\frac{\\partial^2 f}{\\partial x_j\\partial x_i}(a)$ exists and the two are equal. (The notes name the wrong one as \"admitted\"; the new one is $\\frac{\\partial^2 f}{\\partial x_j \\partial x_i}(a)$.)",
    "! Schwarz: continuous mixed partials $\\Rightarrow$ $\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}$. For elementary functions (polynomials, $e^x$, $\\sin$ …) on open sets this always holds.",
    "Next: the **differential of order 2**, defined for real-valued $f$ whose second partial derivatives are continuous at $a$."
  ],
  23: [
    "$d^2f(a)$ takes two vectors $u, v \\in \\mathbb{R}^p$ and returns $\\sum_{i,j}\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)\\,u_i v_j$. The notes write $u_i v_i$; it must be $u_i v_j$.",
    "It is the bilinear form of the **Hessian matrix** $H = \\left(\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)\\right)_{i,j}$: $d^2f(a)(u,v) = u^T H v$.",
    "The differential of order 3 works the same way with three vectors and triple sums of third partial derivatives. (\"of a at a\" means \"of f at a\".)"
  ],
  24: [
    "When both arguments are the same vector we write $d^2f(a)(u)^2 = d^2f(a)(u,u)$; similarly $d^3f(a)(u)^3$.",
    "For two variables ($p = 2$), by Schwarz the two mixed terms merge:",
    "$$d^2f(a)(u)^2 = \\frac{\\partial^2 f}{\\partial x^2}(a)u_1^2 + 2\\frac{\\partial^2 f}{\\partial x\\partial y}(a)u_1u_2 + \\frac{\\partial^2 f}{\\partial y^2}(a)u_2^2$$",
    "(the notes write $\\frac{\\partial^2 f}{\\partial y}$ for the last one; meant is $\\frac{\\partial^2 f}{\\partial y^2}$).",
    "! It looks like $(a+b)^2 = a^2 + 2ab + b^2$: think of $\\left(u_1\\frac{\\partial}{\\partial x} + u_2\\frac{\\partial}{\\partial y}\\right)^2 f$."
  ],
  25: [
    "The binomial pattern continues: $d^3f(a)(u)^3 = f_{xxx}u_1^3 + 3f_{xxy}u_1^2u_2 + 3f_{xyy}u_1u_2^2 + f_{yyy}u_2^3$ (coefficients 1, 3, 3, 1). The notes write $\\frac{\\partial^3 f}{\\partial x^2}$ and $\\frac{\\partial y^3 f}{\\ldots}$; meant are $\\frac{\\partial^3 f}{\\partial x^3}$ and $\\frac{\\partial^3 f}{\\partial x^2 \\partial y}$.",
    "General term of $d^kf(a)(u)^k$: $C_k^i\\frac{\\partial^k f}{\\partial x^{k-i}\\partial y^i}(a)\\,u_1^{k-i}u_2^{i}$ (the notes write $u_2^k$; it should be $u_2^i$). $C_k^i$ is the binomial coefficient \"k choose i\".",
    "Then the **Taylor formula** in several variables. It needs an open **convex** set $D$: with any two points it contains the whole segment between them."
  ],
  26: [
    "Taylor formula: if all partial derivatives of order $n+1$ are continuous on $D$, then for $x \\neq a$ there is a point $c$ on the open segment between $a$ and $x$ with",
    "$$f(x) = f(a) + \\frac{1}{1!}df(a)(x-a) + \\ldots + \\frac{1}{n!}d^nf(a)(x-a)^n + \\frac{1}{(n+1)!}d^{n+1}f(c)(x-a)^{n+1}.$$",
    "The segment is $(a,x) = \\{(1-t)a + tx \\mid t\\in(0,1)\\}$; the notes write $(0,x)$, it should be $(a,x)$. The last term is the Lagrange remainder $R_n(x)$, the rest is the Taylor polynomial $T_n(x)$. (In the notes \"reminder\" means remainder.)",
    "! Same shape as the one-variable Taylor formula of Course 6, with $f^{(k)}(a)(x-a)^k$ replaced by $d^kf(a)(x-a)^k$. For a real-valued $f$ this is fine; for $q > 1$ it is used component by component."
  ],
  27: [
    "$c$ depends on everything ($f$, $a$, $n$ and $x$); the theorem only says it exists.",
    "Worked exercise $f = x^2 + xy + y^2$. First partials: $2x + y$ and $x + 2y$. Second partials: $f_{xx} = 2$, $f_{yy} = 2$, $f_{xy} = f_{yx} = 1$.",
    "The equality of the mixed ones is guaranteed by Schwarz (they are continuous), and here you can also check it directly."
  ],
  28: [
    "b) The partial derivatives are continuous on the open set $\\mathbb{R}^2$, so $f$ is differentiable everywhere, in particular at $(1,2)$.",
    "$\\frac{\\partial f}{\\partial x}(1,2) = 2+2 = 4$ and $\\frac{\\partial f}{\\partial y}(1,2) = 1 + 4 = 5$, so $df(1,2)(u,v) = 4u + 5v$, written $df(1,2) = 4\\,dx + 5\\,dy$.",
    "The second partial derivatives are constants, hence continuous, so $d^2f(1,2)$ exists."
  ],
  29: [
    "$d^2f(1,2)(t,w) = 2t_1w_1 + t_1w_2 + t_2w_1 + 2t_2w_2$: one term per pair $(i,j)$, coefficients from the Hessian $\\begin{pmatrix}2 & 1\\\\ 1 & 2\\end{pmatrix}$.",
    "c) The Taylor polynomial of order 2 at $(1,2)$: $T_2 = f(1,2) + df(1,2)((x,y)-(1,2)) + \\frac{1}{2}d^2f(1,2)((x,y)-(1,2))^2$, where the vector plugged in is $(x-1, y-2)$."
  ],
  30: [
    "Result: $T_2(x,y) = 7 + 4(x-1) + 5(y-2) + (x-1)^2 + (x-1)(y-2) + (y-2)^2$.",
    "Expanding gives back exactly $x^2 + xy + y^2$: a polynomial of degree 2 equals its own Taylor polynomial of order 2 (the remainder involves third derivatives, which are 0).",
    "The notes add \"$\\forall (x,y) \\in \\mathbb{R}^2\\setminus\\{(1,2)\\}$\" (from the theorem's $x \\neq a$); the polynomial is of course defined on all of $\\mathbb{R}^2$.",
    "! Taylor polynomial of order 2 at $(a,b)$: $f(a,b) + f_x h + f_y k + \\frac12(f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2)$ with $h = x-a$, $k = y-b$."
  ]
}
});
