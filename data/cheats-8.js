// Formula sheet rows for Course 10 (writer 8): [what, meaning, docId, page, kind].
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  ["Class $C^k$", "All partial derivatives of order $k$ exist and are continuous on the open set $D$.", "c10", 1, "d"],
  ["Critical point", "$f$ differentiable at the interior point $a$ and $\\frac{\\partial f}{\\partial x_i}(a) = 0$ for all $i$.", "c10", 2, "d"],
  ["Fermat in $\\mathbb{R}^p$", "Interior local extremum + differentiable $\\Rightarrow$ critical point. The converse is false (saddles).", "c10", 3, "t"],
  ["$Hf(a) = \\left(\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)\\right)$", "Hessian matrix; $\\Delta_1, \\dots, \\Delta_p$ are its leading principal minors, $\\Delta_p = \\det Hf(a)$.", "c10", 4, "d"],
  ["Sylvester: $\\Delta_i > 0$ $\\forall i$", "Critical point of a $C^2$ function is a local minimum.", "c10", 5, "t"],
  ["Sylvester: $(-1)^i \\Delta_i > 0$ $\\forall i$", "Local maximum ($\\Delta_1 < 0$, $\\Delta_2 > 0$, $\\Delta_3 < 0$, …).", "c10", 5, "t"],
  ["Undecided / saddle", "Same patterns with $\\ge$ and some $\\Delta_{i_0} = 0$: the criterion does not decide. Any other pattern: not an extremum (in $\\mathbb{R}^2$: $\\Delta_2 < 0$).", "c10", 6, "t"],
  ["Local extrema of $f(x,y)$", "Justify $C^2$; solve $f_x = f_y = 0$; at each critical point compute $\\Delta_1 = f_{xx}$, $\\Delta_2 = f_{xx}f_{yy} - f_{xy}^2$; conclude with Sylvester.", "c10", 6, "m"],
  ["Implicit Function Theorem", "$F(x^0, y^0) = 0$, $F \\in C^1$, $F_y(x^0, y^0) \\neq 0$ $\\Rightarrow$ near $x^0$ a unique $C^1$ function $y(x)$ with $y(x^0) = y^0$ and $F(x, y(x)) = 0$.", "c10", 10, "t"],
  ["$\\frac{\\partial y}{\\partial x_i} = -\\frac{F_{x_i}(x, y(x))}{F_y(x, y(x))}$", "Partial derivatives of the implicit function.", "c10", 11, "f"],
  ["$y'(x^0)$ of an implicit function", "Check the 3 hypotheses at $(x^0, y^0)$; then either use $-F_x/F_y$ or differentiate $F(x, y(x)) = 0$ (chain rule) and solve for $y'$.", "c10", 13, "m"],
  ["$\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)} \\neq 0$", "Jacobian condition of the general I.F.T. (q equations, q unknown functions).", "c10", 16, "t"],
  ["Extremum relative to $A$", "Compare $f(a)$ only with $f(x)$ for $x \\in V \\cap A$ (points of the constraint set near $a$).", "c10", 18, "d"],
  ["$L(x) = f(x) + \\sum_{i=1}^{k} \\lambda_i g_i(x)$", "Lagrangian; the $\\lambda_i$ are the Lagrange multipliers.", "c10", 21, "f"],
  ["Lagrange multipliers theorem", "Constrained extremum + rank $\\left(\\frac{\\partial g_i}{\\partial x_j}(a)\\right) = k$ $\\Rightarrow$ $\\exists \\lambda_i$ with $\\frac{\\partial L}{\\partial x_j}(a) = 0$ for all $j$.", "c10", 20, "t"],
  ["Constrained critical points", "Solve $L_{x_1} = \\dots = L_{x_p} = 0$, $g_1 = \\dots = g_k = 0$ ($p + k$ unknowns); keep solutions with full rank $k$.", "c10", 23, "m"],
  ["Nature of a constrained critical point", "Fix its $\\lambda$'s; write $d^2L(a)$; differentiate the constraints, eliminate $k$ differentials; positive definite $\\Rightarrow$ min, negative definite $\\Rightarrow$ max.", "c10", 29, "m"]
]);
