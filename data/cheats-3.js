// Formula sheet rows for Course 5 and Course 6 (writer 3): [what, meaning, docId, page, kind].
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  // Course 5
  ["Topological analysis", "Find $\\mathring{A}$ and $A'$ point by point (test interior points, endpoints, lonely points), then $\\overline{A} = A \\cup A'$, $\\partial A = \\overline{A} \\setminus \\mathring{A}$, $\\text{Iso}(A) = A \\setminus A'$.", "c5", 4, "m"],
  ["$d_2(x,y) = \\sqrt{\\sum_{i=1}^{n}(x_i - y_i)^2}$", "Euclidean distance on $\\mathbb{R}^n$; on $\\mathbb{R}$ it is $|x - y|$.", "c5", 5, "f"],
  ["Heine-Borel", "In $\\mathbb{R}^n$: compact $\\iff$ closed and bounded.", "c5", 6, "t"],
  ["Is K compact?", "Not bounded $\\Rightarrow$ not compact; $\\overline{K} \\neq K$ $\\Rightarrow$ not closed, not compact; bounded and $\\overline{K} = K$ $\\Rightarrow$ compact.", "c5", 6, "m"],
  ["$\\lim_{x\\to a} f(x) = l$", "$\\forall W \\in \\mathcal{V}_l\\ \\exists V \\in \\mathcal{V}_a$: $f((V \\cap A) \\setminus \\{a\\}) \\subseteq W$; needs $a \\in A'$.", "c5", 7, "d"],
  ["Limit does not exist", "Find $x_n \\to a$, $y_n \\to a$ ($\\neq a$) with $f(x_n)$, $f(y_n)$ tending to different values.", "c5", 8, "m"],
  ["$\\frac{\\sin x}{x}, \\frac{\\tan x}{x}, \\frac{\\arcsin x}{x}, \\frac{\\arctan x}{x}, \\frac{\\ln(1+x)}{x} \\to 1$", "Remarkable limits at $x \\to 0$; $x$ may be replaced by any $u(x) \\to 0$.", "c5", 9, "f"],
  ["$(1+x)^{1/x} \\to e$, $\\left(1+\\frac{1}{x}\\right)^x \\to e$", "At $x \\to 0$ and $x \\to \\infty$ respectively.", "c5", 9, "f"],
  ["$\\frac{a^x - 1}{x} \\to \\ln a$, $\\frac{(1+x)^r - 1}{x} \\to r$", "At $x \\to 0$, for $a > 0$ and $r \\in \\mathbb{R}$.", "c5", 9, "f"],
  ["Continuity at a ($\\varepsilon$-$\\delta$)", "$\\forall \\varepsilon > 0\\ \\exists \\delta > 0$: $d_1(x,a) < \\delta \\Rightarrow d_2(f(x),f(a)) < \\varepsilon$.", "c5", 13, "d"],
  ["Continuous on X", "$\\iff$ preimage of every open set is open $\\iff$ preimage of every closed set is closed.", "c5", 15, "t"],
  ["Sequential continuity", "f continuous at a $\\iff$ $x_n \\to a \\Rightarrow f(x_n) \\to f(a)$; one bad sequence proves discontinuity.", "c5", 16, "t"],
  ["Weierstrass", "Continuous $f : K \\to \\mathbb{R}$, K compact non-empty, attains max and min.", "c5", 17, "t"],
  ["$f'(a) = \\lim_{x\\to a}\\frac{f(x)-f(a)}{x-a}$", "Derivative; differentiable means this limit is finite. Differentiable $\\Rightarrow$ continuous.", "c5", 19, "d"],
  ["$(fg)' = f'g + fg'$, $\\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$", "Product and quotient rules; also $\\left(\\frac{1}{f}\\right)' = -\\frac{f'}{f^2}$.", "c5", 22, "f"],
  // Course 6
  ["$(g \\circ f)'(a) = g'(f(a)) \\cdot f'(a)$", "Chain rule.", "c6", 1, "f"],
  ["Fermat", "Interior local extremum, f differentiable $\\Rightarrow$ $f'(a) = 0$.", "c6", 2, "t"],
  ["Rolle", "Continuous on $[a,b]$, differentiable on $(a,b)$, $f(a) = f(b)$ $\\Rightarrow$ $\\exists c \\in (a,b)$, $f'(c) = 0$.", "c6", 3, "t"],
  ["$f'(c) = \\frac{f(b)-f(a)}{b-a}$", "Lagrange's mean value theorem, same hypotheses as Rolle without $f(a) = f(b)$.", "c6", 3, "t"],
  ["Monotonicity on an interval", "$f' \\ge 0 \\iff$ increasing, $f' \\le 0 \\iff$ decreasing, $f' = 0 \\iff$ constant; $f' > 0 \\Rightarrow$ strictly increasing.", "c6", 4, "t"],
  ["$f'(c)(g(b)-g(a)) = g'(c)(f(b)-f(a))$", "Cauchy's mean value theorem.", "c6", 5, "t"],
  ["$\\lim \\frac{f}{g} = \\lim \\frac{f'}{g'}$", "L'Hospital: for $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, if the right-hand limit exists and $g' \\neq 0$ near $x_0$.", "c6", 7, "m"],
  ["$C^n(I)$", "n times differentiable with continuous $f^{(n)}$; $C^0 = C(I)$ continuous, $C^\\infty$ all orders.", "c6", 9, "d"],
  ["$f(x) = \\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k + \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$", "Taylor's formula with Lagrange remainder, c between a and x.", "c6", 11, "f"],
  ["Uniform continuity", "$\\forall \\varepsilon\\ \\exists \\delta$ (same for all points): $d(x,y) < \\delta \\Rightarrow d(f(x),f(y)) < \\varepsilon$.", "c6", 12, "d"],
  ["Is f uniformly continuous?", "Yes if: continuous on a compact set; $|f'| \\le M$ on an interval; on $(a,b]$ with a finite limit at a. No if some $x_n - y_n \\to 0$ has $f(x_n) - f(y_n) \\not\\to 0$.", "c6", 14, "m"],
  ["Uniform convergence test", "Find the pointwise limit f, compute $s_n = \\sup_x |f_n(x) - f(x)|$; uniform iff $s_n \\to 0$.", "c6", 19, "m"]
]);
