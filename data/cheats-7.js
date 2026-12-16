// Formula sheet rows for Course 9 (writer 7): [what, meaning, docId, page, kind].
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  ["Differentiable $\\not\\Rightarrow C^1$", "$xy\\sin\\frac{1}{x^2+y^2}$ (0 at the origin) is differentiable at $(0,0)$ but its partial derivatives are not continuous there.", "c9", 8, "t"],
  ["Is $f$ differentiable at $a$? (piecewise $f$)", "Partial derivatives at $a$ by the limit definition, $df(a)$ from them, then show $\\frac{f(x)-f(a)-df(a)(x-a)}{\\|x-a\\|} \\to 0$ by bounding (e.g. $\\frac{|y|}{\\sqrt{x^2+y^2}} \\leq 1$, $|\\sin| \\leq 1$).", "c9", 7, "m"],
  ["Partial derivative not continuous at $a$", "Pick $(x_n,y_n) \\to a$ making the formula simple (e.g. $\\frac{1}{x_n^2+y_n^2} = 2n\\pi$) and show the values do not tend to the value at $a$.", "c9", 5, "m"],
  ["$d(g\\circ f)(a) = dg(f(a))\\circ df(a)$", "Chain rule: the differential of a composition is the composition of the differentials (Jacobian matrices multiply).", "c9", 10, "t"],
  ["$\\frac{\\partial h_i}{\\partial x_k}(a) = \\sum_{l=1}^{q}\\frac{\\partial g_i}{\\partial y_l}(f(a))\\frac{\\partial f_l}{\\partial x_k}(a)$", "Chain rule in coordinates for $h = g\\circ f$.", "c9", 10, "f"],
  ["$h = g(u,v,w)$: $h_x = g_u u_x + g_v v_x + g_w w_x$", "Short chain rule; $g_u, g_v, g_w$ evaluated at $(u,v,w)$, not at $(x,y,z)$.", "c9", 18, "f"],
  ["Show $h = g(\\ldots)$ differentiable, find $h_x, h_y, h_z$", "$f$ = vector of inner expressions; continuous partials on an open set $\\Rightarrow f$ differentiable; $h = g\\circ f$ differentiable; chain rule term by term.", "c9", 12, "m"],
  ["$\\frac{\\partial^2 f}{\\partial x_i\\partial x_j} = \\frac{\\partial}{\\partial x_i}\\left(\\frac{\\partial f}{\\partial x_j}\\right)$", "Partial derivative of order 2: differentiate first in $x_j$, then in $x_i$; $\\frac{\\partial^2 f}{\\partial x_i^2}$ when $i = j$.", "c9", 20, "d"],
  ["Schwarz lemma", "If a mixed partial $\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}$ exists near $a$ and is continuous at $a$, then $\\frac{\\partial^2 f}{\\partial x_j\\partial x_i}(a) = \\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)$.", "c9", 22, "t"],
  ["$d^2f(a)(u,v) = \\sum_{i,j}\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)u_iv_j$", "Differential of order 2: the bilinear form of the Hessian matrix, $u^T H v$.", "c9", 23, "d"],
  ["$d^2f(a)(u)^2 = f_{xx}u_1^2 + 2f_{xy}u_1u_2 + f_{yy}u_2^2$", "For two variables (Schwarz merges the mixed terms).", "c9", 24, "f"],
  ["$d^3f(a)(u)^3 = f_{xxx}u_1^3 + 3f_{xxy}u_1^2u_2 + 3f_{xyy}u_1u_2^2 + f_{yyy}u_2^3$", "For two variables; in general the coefficients of $d^kf(a)(u)^k$ are $C_k^i$.", "c9", 25, "f"],
  ["Convex set", "$D$ with $(1-t)x + ty \\in D$ for all $x, y \\in D$, $t\\in[0,1]$.", "c9", 25, "d"],
  ["Taylor formula in $\\mathbb{R}^p$", "$f(x) = \\sum_{k=0}^{n}\\frac{1}{k!}d^kf(a)(x-a)^k + \\frac{1}{(n+1)!}d^{n+1}f(c)(x-a)^{n+1}$, $c$ on the segment $(a,x)$; $D$ open convex, partials of order $n+1$ continuous.", "c9", 26, "t"],
  ["$T_2(x,y)$ at $(a,b)$", "$f + f_xh + f_yk + \\frac12(f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2)$, $h = x-a$, $k = y-b$, all derivatives at $(a,b)$.", "c9", 29, "f"],
  ["Taylor polynomial of order 2", "Compute $f$, the first and second partials at the point, then plug into $T_2$; for a degree-2 polynomial $T_2 = f$.", "c9", 30, "m"]
]);
