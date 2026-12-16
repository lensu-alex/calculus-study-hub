// Glossary for Course 10 (writer 8).
window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([
  ["class C^k|$C^k$", "of class $C^k$", "All partial derivatives of order $k$ exist and are continuous.", "n"],
  ["critical point|stationary point", "critical point", "An interior point where $f$ is differentiable and all first partial derivatives are 0. Candidates for local extrema.", "n"],
  ["local extremum|local minimum|local maximum", "local extremum point", "A point where $f$ is smallest (minimum) or largest (maximum) compared with all nearby points of the domain.", "n"],
  ["saddle point", "saddle point", "A critical point that is not a local extremum, e.g. $(0,0)$ for $x^2 - y^2$.", "n"],
  ["Hessian|$Hf(a)$", "Hessian matrix $Hf(a)$", "The matrix of second partial derivatives $\\frac{\\partial^2 f}{\\partial x_i \\partial x_j}(a)$; symmetric for $C^2$ functions.", "n"],
  ["leading principal minor|$\\Delta_i$", "leading principal minors $\\Delta_1, \\dots, \\Delta_p$", "Determinants of the top-left $1 \\times 1$, $2 \\times 2$, … corners of the Hessian.", "n"],
  ["Sylvester's criterion|criterion of local extrema", "Sylvester's criterion", "All minors positive: local minimum; signs alternating starting with minus: local maximum.", "n"],
  ["Fermat's theorem", "Fermat's theorem (several variables)", "At an interior local extremum where $f$ is differentiable, all partial derivatives vanish.", "n"],
  ["Schwarz's lemma|Schwarz lemma", "Schwarz's lemma", "For $C^2$ functions the mixed partial derivatives are equal: $f_{xy} = f_{yx}$.", "n"],
  ["Implicit Function Theorem|I.F.T.|IFT", "Implicit Function Theorem", "Gives conditions ($F = 0$ at the point, $F \\in C^1$, $F_y \\neq 0$) under which $F(x,y) = 0$ defines $y$ as a unique $C^1$ function of $x$ near a point.", "", "\\b(Implicit Function Theorem|I\\.F\\.T\\.?|IFT)\\b"],
  ["implicit function", "implicit function", "The function $y = y(x)$ defined by an equation $F(x, y) = 0$ through the I.F.T.", "n"],
  ["Jacobian|Jacobian determinant", "Jacobian $\\frac{\\partial(F_1, \\dots, F_q)}{\\partial(y_1, \\dots, y_q)}$", "The determinant of the partial derivatives of $F_1, \\dots, F_q$ with respect to $y_1, \\dots, y_q$.", "n"],
  ["constrained extremum|relative extremum|conditional extremum", "constrained (relative) extremum", "An extremum of $f$ when only the points of a set A (usually given by equations $g_i = 0$) are compared.", "n"],
  ["constraint", "constraint $g_i(x) = 0$", "An equation the points must satisfy; the constraint set is $A = \\{x : g_1(x) = \\dots = g_k(x) = 0\\}$.", "n"],
  ["Lagrange multiplier|Lagrange's multipliers", "Lagrange multipliers $\\lambda_1, \\dots, \\lambda_k$", "The extra unknowns, one per constraint, in the Lagrangian.", "n"],
  ["Lagrangian", "Lagrangian $L = f + \\sum \\lambda_i g_i$", "The function whose partial derivatives vanish at constrained critical points.", "n"],
  ["rank", "rank of a matrix", "The maximum number of linearly independent rows; the condition rank $\\left(\\frac{\\partial g_i}{\\partial x_j}\\right) = k$ means the constraints are independent.", "n"],
  ["second differential|$d^2L(a)$", "second differential $d^2 L(a)$", "The quadratic form $\\sum L_{x_i x_j}(a)\\, dx_i\\, dx_j$ given by the Hessian of $L$.", "n"],
  ["positive definite|negative definite", "positive / negative definite form", "A quadratic form that is $> 0$ (resp. $< 0$) for every nonzero vector.", "n"]
]);
