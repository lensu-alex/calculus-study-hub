// Plain-language explanations for Course 10 (writer 8).
// One entry per page: "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c10: {
  1: [
    "Course 10 is about **extrema of functions of several variables**: where a function $f(x_1, \\dots, x_p)$ has local minima and maxima, with and without constraints.",
    "First a definition we need: $f$ is **of class $C^k$** when all its partial derivatives of order $k$ exist and are continuous. Polynomials, $e^x$, $\\sin$ and their sums, products and compositions are $C^k$ for every $k$ on open sets where they are defined.",
    "! $a$ is a **critical point** of $f$ when $f$ is differentiable at $a$ and its differential is the zero map: $df(a)(u) = 0$ for every direction $u$.",
    "$\\mathring{A}$ is the interior of A: critical points are only defined at interior points, where you can move a little in every direction."
  ],
  2: [
    "The differential $df(a)(u) = \\sum_i \\frac{\\partial f}{\\partial x_i}(a) u_i$ is zero for every $u$ exactly when every partial derivative is zero. This is how you actually find critical points:",
    "! Critical points: solve the system $\\frac{\\partial f}{\\partial x_1} = 0, \\dots, \\frac{\\partial f}{\\partial x_p} = 0$. The notation $i = \\overline{1,p}$ means $i = 1, 2, \\dots, p$.",
    "Local minimum / maximum: same idea as in one variable. $\\mathcal{V}_a$ is the set of neighbourhoods of $a$; $a$ is a local minimum if $f(a) \\le f(x)$ for all $x$ of $A$ close enough to $a$.",
    "Example: $f(x,y) = x^2 + y^2$ has a local (even global) minimum at $(0,0)$: $f(0,0) = 0 \\le x^2 + y^2$."
  ],
  3: [
    "**Fermat's theorem** in $\\mathbb{R}^p$: at an interior local extremum where $f$ is differentiable, all partial derivatives vanish. So extremum $\\Rightarrow$ critical point, and the candidates for extrema are the critical points.",
    "! The converse is false: $f(x,y) = x^2 - y^2$ has the critical point $(0,0)$ but no extremum there (a saddle: up along the x-axis, down along the y-axis).",
    "To decide what a critical point is, the course uses the second derivatives, collected in the **Hessian matrix** $Hf(a)$ (next page). This needs $f$ of class $C^2$ on an open set $D$."
  ],
  4: [
    "The **Hessian** $Hf(a)$ is the $p \\times p$ matrix of all second partial derivatives at $a$: entry $(i,j)$ is $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)$. For $C^2$ functions it is symmetric (Schwarz's lemma: mixed derivatives are equal).",
    "$\\Delta_1, \\Delta_2, \\dots, \\Delta_p$ are the **leading principal minors**: the determinants of the top-left $1 \\times 1$, $2 \\times 2$, … corners; $\\Delta_p$ is the determinant of the whole matrix.",
    "For two variables:",
    "$$ \\Delta_1 = f_{xx}(a), \\qquad \\Delta_2 = f_{xx}(a) f_{yy}(a) - f_{xy}(a)^2. $$"
  ],
  5: [
    "This is **Sylvester's criterion**, the test you use in every exercise:",
    "! All minors positive ($\\Delta_1 > 0, \\Delta_2 > 0, \\dots$) $\\Rightarrow$ local **minimum**.",
    "! Signs alternate starting with minus ($\\Delta_1 < 0, \\Delta_2 > 0, \\Delta_3 < 0, \\dots$) $\\Rightarrow$ local **maximum**.",
    "Memory trick: in one variable, $f'' > 0$ is a minimum and $f'' < 0$ a maximum; $\\Delta_1$ plays the role of $f''$.",
    "Case 3 (continued on the next page) is the undecided case: the same sign patterns but with $\\ge$, and some minor equal to 0.",
    "The notes write the second pattern of case 3 as $\\Delta_1 \\ge 0, \\Delta_2 \\le 0$; from $(-1)^i \\Delta_i \\ge 0$ it should be $\\Delta_1 \\le 0, \\Delta_2 \\ge 0, \\dots$."
  ],
  6: [
    "If a minor is 0 and the others fit one of the patterns (with $\\ge$), the test **does not decide**: you must study $f$ near $a$ directly.",
    "! Any other sign pattern (for example $\\Delta_2 < 0$ in two variables) $\\Rightarrow$ **not** an extremum (a saddle point).",
    "The worked exercise: $f(x,y) = x^3 + 3xy^2 - 15x - 12y$. The method is always the same:",
    "- 1) say $f$ is $C^2$ on an open set (here a polynomial on $\\mathbb{R}^2$);",
    "- 2) solve $f_x = 0$, $f_y = 0$ for the critical points;",
    "- 3) compute the Hessian at each critical point and apply Sylvester.",
    "Here $f_x = 3x^2 + 3y^2 - 15$ and $f_y = 6xy - 12$; dividing by 3 and 6 simplifies the system."
  ],
  7: [
    "Solving $x^2 + y^2 = 5$, $xy = 2$: substitute $y = 2/x$ (allowed, since $x = 0$ would give $xy = 0 \\neq 2$). Multiplying by $x^2$ gives a **biquadratic** equation $x^4 - 5x^2 + 4 = 0$, which factors as $(x^2 - 1)(x^2 - 4) = 0$.",
    "! Four critical points: $(1,2), (-1,-2), (2,1), (-2,-1)$. Always get $y$ from $y = 2/x$, so the signs match.",
    "Then the second derivatives: $f_{xx} = 6x$ and $f_{yy} = 6x$ (both equal $6x$, since $f_y = 6xy - 12$ differentiated in $y$ gives $6x$)."
  ],
  8: [
    "The mixed derivative is $f_{xy} = 6y$; by **Schwarz's lemma** ($f$ is $C^2$) $f_{yx}$ is the same, so the Hessian is symmetric: $H_f(x,y) = \\begin{pmatrix} 6x & 6y \\\\ 6y & 6x \\end{pmatrix}$.",
    "At $(1,2)$: $\\Delta_2 = 36 - 144 = -108 < 0$. A negative $\\Delta_2$ in two variables always means a saddle, whatever $\\Delta_1$ is.",
    "! In two variables: $\\Delta_2 < 0 \\Rightarrow$ no extremum (saddle point).",
    "At $(-1,-2)$ the same thing happens: $\\Delta_2 = -108 < 0$."
  ],
  9: [
    "So $(1,2)$ and $(-1,-2)$ are saddle points.",
    "At $(2,1)$: $\\Delta_1 = 12 > 0$, $\\Delta_2 = 108 > 0$: **local minimum**, with value $f(2,1) = 8 + 6 - 30 - 12 = -28$. The notes write \"(1,2) is a local minimum\" here: it should be **(2,1)**.",
    "At $(-2,-1)$: $\\Delta_1 = -12 < 0$, $\\Delta_2 = 108 > 0$: **local maximum**, value $f(-2,-1) = 28$. (The notes write \"$108 > 1$\"; they mean $> 0$.)",
    "! Answer: local minimum $(2,1)$, local maximum $(-2,-1)$, saddles $(1,2)$ and $(-1,-2)$."
  ],
  10: [
    "New topic: the **Implicit Function Theorem** (I.F.T.). Question: when does an equation $F(x, y) = 0$ define $y$ as a function of $x$ near a point?",
    "Example: $x^2 + y^2 = 1$. Near $(0,1)$ you can solve $y = \\sqrt{1 - x^2}$; near $(1,0)$ you cannot (two values of $y$ for each $x < 1$). The difference: $\\frac{\\partial F}{\\partial y} = 2y$ is $\\neq 0$ at $(0,1)$ but $= 0$ at $(1,0)$.",
    "! Hypotheses of the I.F.T.: 1) $F(x^0, y^0) = 0$; 2) $F$ is $C^1$; 3) $\\frac{\\partial F}{\\partial y}(x^0, y^0) \\neq 0$.",
    "Conclusion: near $x^0$ there is a **unique** function $f$ with $f(x^0) = y^0$ and $F(x, f(x)) = 0$, and it is $C^1$. $\\exists!$ means \"there exists a unique\". $U = \\mathring{U}$ just says U is open."
  ],
  11: [
    "! Derivative of the implicit function: $\\frac{\\partial f}{\\partial x_i}(x) = -\\frac{F_{x_i}(x, f(x))}{F_y(x, f(x))}$.",
    "You do not need a formula for $f$ itself to get its derivatives. (The notes write $(a)$ on the left; it should be $(x)$.)",
    "If $F$ is $C^k$, the implicit function is $C^k$ too.",
    "Notation: the implicit function is usually called $y$, so we write $y = y(x)$ and $y'(x)$.",
    "The exercise asks to show $x^2 - 2xy + y^2 + x + y = 2$ defines $y = y(x)$ near $(1,1)$ and to find $y'(1)$."
  ],
  12: [
    "First move everything to one side: $F(x,y) = x^2 - 2xy + y^2 + x + y - 2$. Then check the three hypotheses in order:",
    "- 1) $F(1,1) = 0$: the point is on the curve;",
    "- 2) the partial derivatives $F_x = 2x - 2y + 1$, $F_y = -2x + 2y + 1$ are continuous (polynomials), so $F$ is $C^1$;",
    "- 3) $F_y(1,1) = 1 \\neq 0$.",
    "! In an exam, write all three checks explicitly; they are worth points."
  ],
  13: [
    "Now $y$ means the implicit function, so $y(x)$ is a number depending on $x$.",
    "The I.F.T. gives: a) $y(1) = 1$, b) $F(x, y(x)) = 0$ near 1, c) the derivative formula.",
    "! Two ways to get $y'(1)$: **Method I**: plug into the formula $y' = -F_x / F_y$. **Method II**: differentiate the identity $F(x, y(x)) = 0$ with respect to $x$ (chain rule) and solve for $y'$.",
    "Method I starts here and is finished on the next page."
  ],
  14: [
    "Method I: $y'(x) = -\\frac{2x - 2y + 1}{-2x + 2y + 1}$; at $x = 1$, $y(1) = 1$ gives $y'(1) = -\\frac{1}{1} = -1$.",
    "Method II: in $x^2 - 2x\\,y(x) + y(x)^2 + x + y(x) - 2 = 0$ differentiate term by term. Careful with products and the chain rule:",
    "- $(2x\\,y(x))' = 2y(x) + 2x\\,y'(x)$;",
    "- $(y(x)^2)' = 2y(x)\\,y'(x)$.",
    "Collect the terms with $y'(x)$ and solve. You get the same formula as Method I, as you should.",
    "! Method II (implicit differentiation) is often faster and is also how you get $y''$: differentiate once more."
  ],
  15: [
    "Both methods give $y'(1) = -1$.",
    "The **general I.F.T.**: now there are $q$ equations $F_1 = 0, \\dots, F_q = 0$ and $q$ unknowns $y_1, \\dots, y_q$ to be expressed as functions of $x = (x_1, \\dots, x_p)$.",
    "Example: two equations in $(x, y_1, y_2)$ describe a curve in space; near a good point you can write $y_1 = f_1(x)$, $y_2 = f_2(x)$."
  ],
  16: [
    "The hypotheses are the same as before, in vector form. The condition \"$F_y \\neq 0$\" becomes: the **Jacobian determinant** $\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)}$ (the determinant of the partial derivatives of the $F$'s with respect to the $y$'s) is $\\neq 0$ at $(x^0, y^0)$.",
    "The notes forget to write \"$\\neq 0$\" after the Jacobian in hypothesis 3; it is required (otherwise the formulas on the next page divide by 0).",
    "! General I.F.T.: $F(x^0, y^0) = 0$, $F$ of class $C^1$, $\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)}(x^0, y^0) \\neq 0$ $\\Rightarrow$ locally $y = f(x)$, unique and $C^1$."
  ],
  17: [
    "The partial derivatives of $f_1, \\dots, f_q$ come from **Cramer's rule**: to get $\\frac{\\partial f_j}{\\partial x_i}$, take the Jacobian with respect to the $y$'s and replace the column of $y_j$ by the column of $x_i$; divide by the full Jacobian and put a minus sign.",
    "In practice it is easier to differentiate the $q$ identities $F_m(x, f(x)) = 0$ with respect to $x_i$ and solve the resulting linear system for $\\frac{\\partial f_1}{\\partial x_i}, \\dots, \\frac{\\partial f_q}{\\partial x_i}$.",
    "For $q = 1$ this gives back the formula $-F_{x_i}/F_y$."
  ],
  18: [
    "New topic: **constrained extrema**. We look for extrema of $f$ not on the whole domain E but only on a subset A (for example a curve or a surface).",
    "! $a$ is a local minimum of $f$ **relative to A** if $f(a) \\le f(x)$ for all $x \\in A$ near $a$. Points outside A do not count.",
    "Example: $f(x,y) = x + y$ has no extremum on $\\mathbb{R}^2$, but on the circle $x^2 + y^2 = 2$ it has a maximum at $(1,1)$ and a minimum at $(-1,-1)$.",
    "The notes define \"extremum relative to A\" only as \"local minimum relative to A\"; it should be minimum **or** maximum."
  ],
  19: [
    "Usually A is described by equations, the **constraints**: $A = \\{x : g_1(x) = 0, \\dots, g_k(x) = 0\\}$, with fewer constraints than variables ($k < p$).",
    "We then say \"extrema of $f$ subject to $g_1 = \\dots = g_k = 0$\".",
    "Example: maximise $f(x,y,z) = xyz$ subject to $x + y + z - 3 = 0$: here $p = 3$, $k = 1$, $g_1(x,y,z) = x + y + z - 3$."
  ],
  20: [
    "System (1) is just the list of constraints.",
    "**Lagrange's Multipliers Theorem** is the constrained version of Fermat: at a constrained extremum (with the rank condition), there are numbers $\\lambda_1, \\dots, \\lambda_k$ such that the Lagrangian has all partial derivatives zero.",
    "The **rank condition** $\\text{rank}\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right) = k$ says the constraints are independent at $a$. With one constraint it just means $\\nabla g(a) \\neq 0$: not all partial derivatives of $g$ vanish at $a$."
  ],
  21: [
    "! The **Lagrangian**: $L(x) = f(x) + \\lambda_1 g_1(x) + \\dots + \\lambda_k g_k(x)$. At a constrained extremum: $\\frac{\\partial L}{\\partial x_j}(a) = 0$ for $j = 1, \\dots, p$.",
    "The notes end system (2) with $\\frac{\\partial L}{\\partial x_k}$; it should be $\\frac{\\partial L}{\\partial x_p}$ (one equation per variable).",
    "A **critical point of f constrained by A** is a point of A that satisfies the rank condition and system (2) for some multipliers. These are the candidates for constrained extrema, just as critical points were the candidates for free extrema."
  ],
  22: [
    "Names to remember: the $\\lambda_i$ are **Lagrange multipliers**, $L$ is the **Lagrangian**.",
    "Each constrained critical point comes with its own values of $\\lambda_1, \\dots, \\lambda_k$; when you test a point later, use **its** multipliers in $L$.",
    "Geometric meaning (one constraint): at the extremum, $\\nabla f = -\\lambda \\nabla g$, i.e. the gradient of f is perpendicular to the constraint curve."
  ],
  23: [
    "! Algorithm: 1) write $L = f + \\sum \\lambda_i g_i$; 2) solve the system $L_{x_1} = 0, \\dots, L_{x_p} = 0, g_1 = 0, \\dots, g_k = 0$.",
    "Note that the constraints themselves are part of the system: $p + k$ equations for the $p + k$ unknowns $x_1, \\dots, x_p, \\lambda_1, \\dots, \\lambda_k$.",
    "Small example: $f(x,y) = x + y$, $g(x,y) = x^2 + y^2 - 2$. $L = x + y + \\lambda(x^2 + y^2 - 2)$: $1 + 2\\lambda x = 0$, $1 + 2\\lambda y = 0$, $x^2 + y^2 = 2$. So $x = y = -\\frac{1}{2\\lambda}$, $2x^2 = 2$: points $(1,1)$ with $\\lambda = -\\frac12$ and $(-1,-1)$ with $\\lambda = \\frac12$."
  ],
  24: [
    "Step 3: keep the solutions where the rank condition holds; their $x$-parts are the constrained critical points.",
    "! The constrained extrema are among the constrained critical points, but a critical point need not be an extremum. The next pages give a test (sufficient conditions) using second derivatives."
  ],
  25: [
    "Setting for the test: $f$ and all $g_i$ are $C^2$, and $a$ is a constrained critical point with its multipliers $\\lambda_1, \\dots, \\lambda_k$ fixed.",
    "With these fixed numbers, $L(x) = f(x) + \\sum \\lambda_i g_i(x)$ is an ordinary $C^2$ function of $x$, so we can take its second differential at $a$."
  ],
  26: [
    "The **second differential** $d^2L(a)$ is the quadratic form of the Hessian of L: $d^2L(a)(u,u) = \\sum_{i,j} L_{x_i x_j}(a) u_i u_j = u^T\\, HL(a)\\, u$.",
    "The notes leave the second sum unfinished; the missing part is $(a)\\, u_i u_j$.",
    "Writing it with $dx_i$ instead of $u_i$: for two variables, $d^2L(a) = L_{xx}\\, dx^2 + 2 L_{xy}\\, dx\\, dy + L_{yy}\\, dy^2$ (the mixed term appears twice).",
    "We only care about directions that stay on the constraint set, so next we differentiate the constraints."
  ],
  27: [
    "Differentiating each constraint at $a$ gives a linear equation in the differentials: $\\sum_j \\frac{\\partial g_i}{\\partial x_j}(a)\\, dx_j = 0$. These describe the directions tangent to A.",
    "Since the rank is $k$, you can solve for $k$ of the $dx$'s in terms of the other $p - k$ (here the last $k$, assuming the corresponding Jacobian is $\\neq 0$).",
    "Example: constraint $x^2 + y^2 = 2$ at $(1,1)$: $2x\\,dx + 2y\\,dy = 0$ gives $2\\,dx + 2\\,dy = 0$, so $dy = -dx$."
  ],
  28: [
    "Substitute these expressions into $d^2L(a)$: you get a quadratic form in only the $p - k$ free differentials, $F(a)_{\\text{constrained}}$.",
    "The notes write the sums up to $p - 1$ and $p$; both should go up to $p - k$.",
    "Example continued: $f = x + y$, $\\lambda = -\\frac12$ at $(1,1)$: $L_{xx} = L_{yy} = 2\\lambda = -1$, $L_{xy} = 0$, so $d^2L = -dx^2 - dy^2$, and with $dy = -dx$: $F_{\\text{constrained}} = -2\\,dx^2$."
  ],
  29: [
    "! If the constrained form is **positive definite** ($> 0$ for every $u \\neq 0$) $\\Rightarrow$ constrained local **minimum**; **negative definite** ($< 0$ for every $u \\neq 0$) $\\Rightarrow$ constrained local **maximum**.",
    "In the example, $-2\\,dx^2 < 0$ for $dx \\neq 0$, so $(1,1)$ is a local maximum of $x + y$ on the circle (value 2). At $(-1,-1)$, $\\lambda = \\frac12$ gives $+2\\,dx^2$: a local minimum (value $-2$).",
    "Note that you test the form only on the tangent directions, not on all of $\\mathbb{R}^p$: $d^2L(a)$ itself may be indefinite and the point can still be a constrained extremum."
  ]
}
});
