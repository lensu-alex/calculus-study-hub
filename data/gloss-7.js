// Glossary for Course 9 (writer 7).
window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([
  ["chain rule", "differentiation of a composition", "For $h = g\\circ f$: $dh(a) = dg(f(a))\\circ df(a)$; in coordinates, sum over the intermediate variables of (derivative of $g$) times (derivative of the inner function).", "n"],
  ["composition|$g \\circ f$", "composition of functions $g\\circ f$", "First apply $f$, then $g$: $(g\\circ f)(x) = g(f(x))$."],
  ["partial derivative of order 2|second-order partial derivative", "$\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}$", "The partial derivative in $x_i$ of the partial derivative $\\frac{\\partial f}{\\partial x_j}$.", "n", "(order 2|second[- ]order)"],
  ["mixed partial derivative", "$\\frac{\\partial^2 f}{\\partial x\\partial y}$, $\\frac{\\partial^2 f}{\\partial y\\partial x}$", "A second-order partial derivative taken with respect to two different variables.", "n"],
  ["Schwarz lemma|Schwarz", "Schwarz lemma (symmetry of mixed partials)", "If a mixed second partial derivative is continuous at $a$, the two mixed partials are equal at $a$.", "n"],
  ["superior order", "higher order", "The notes say \"partial derivatives of superior order\" for derivatives of order 2, 3, …"],
  ["differential of order 2|$d^2f$", "$d^2f(a)$", "The bilinear map $(u,v) \\mapsto \\sum_{i,j}\\frac{\\partial^2 f}{\\partial x_i\\partial x_j}(a)u_iv_j$ (the Hessian form).", "n"],
  ["Hessian matrix|Hessian", "Hessian matrix $H = (f_{x_ix_j}(a))$", "The matrix of all second-order partial derivatives at $a$; symmetric when Schwarz applies.", "n"],
  ["convex set|convex", "convex set", "A set that contains the whole segment between any two of its points: $(1-t)x + ty \\in D$ for $t \\in [0,1]$.", "n"],
  ["Taylor formula in several variables", "Taylor formula in $\\mathbb{R}^p$", "$f(x) = f(a) + df(a)(x-a) + \\frac{1}{2!}d^2f(a)(x-a)^2 + \\ldots$ plus a Lagrange remainder at a point $c$ on the segment $(a,x)$.", "n"],
  ["Lagrange remainder|reminder", "Lagrange remainder $R_n$", "The last term $\\frac{1}{(n+1)!}d^{n+1}f(c)(x-a)^{n+1}$ of the Taylor formula. The notes spell it \"reminder\"."],
  ["neighbourhood|$\\mathcal{V}_a$", "the set of neighbourhoods of $a$, $\\mathcal{V}_a$", "$V \\in \\mathcal{V}_a$ means $V$ contains a ball around $a$.", "n"],
  ["$C_k^i$|binomial coefficient", "binomial coefficient $C_k^i = \\frac{k!}{i!(k-i)!}$", "\"k choose i\"; the coefficients in $d^kf(a)(u)^k$ for two variables.", "n"]
]);
