// Plain-language explanations for Course 5 and Course 6 (writer 3).
// One entry per page: "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c5: {
  1: [
    "Course 5 opens with a worked exercise: the **topological analysis** of a set means finding its interior, derived set (limit points), closure, boundary and isolated points. Here $A = [0,2) \\cup \\{3,4\\}$: a half-open interval plus two lonely points.",
    "Symbols: $\\exists$ \"there exists\", s.t. \"such that\", $\\mathring{A}$ the **interior** of A, $B(x,r) = (x-r, x+r)$ the open ball (on the real line, an open interval) of radius $r$ around $x$.",
    "! $x \\in \\mathring{A}$ exactly when some small interval $(x-r, x+r)$ fits completely inside A.",
    "Strategy: the interior is always inside A, and $(0,2)$ is an open set inside A, so $(0,2) \\subseteq \\mathring{A} \\subseteq A$. Only the points $0, 3, 4$ remain to be checked one by one."
  ],
  2: [
    "Continues the interior. Any interval around 0 contains negative numbers, which are not in A, so $0 \\notin \\mathring{A}$. Around 3, any interval contains numbers like $3.001$ that are not in A, so $3 \\notin \\mathring{A}$; the same for 4.",
    "! Result: $\\mathring{A} = (0,2)$.",
    "Next: the **derived set** $A'$ (the set of limit points, also called accumulation points). $\\forall$ means \"for all\", $\\setminus$ is set difference, $\\emptyset$ the empty set.",
    "! $x \\in A'$ when every interval around $x$ contains a point of A **different from x itself**: $\\forall r > 0$, $(x-r, x+r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset$.",
    "First case: points outside A (other than 2, which needs separate treatment)."
  ],
  3: [
    "A point outside $[0,2]$ and different from 3 and 4 has a small interval around it that misses A completely, so it is not a limit point.",
    "Every $x \\in [0,2]$ (including the endpoints 0 and 2) has points of A as close as you like, so $[0,2] \\subseteq A'$. Note that $2 \\notin A$ but $2 \\in A'$: a limit point does not have to belong to the set.",
    "3 and 4 are in A, but a small interval like $(2.9, 3.1)$ contains no **other** point of A, so they are not limit points.",
    "! $A' = [0,2]$."
  ],
  4: [
    "The last three items follow from the first two with formulas:",
    "- **Closure**: $\\overline{A} = A \\cup A' = [0,2] \\cup \\{3,4\\}$ (the smallest closed set containing A).",
    "- **Boundary** (Fr = frontier, also written $\\partial A$): $\\partial A = \\overline{A} \\setminus \\mathring{A} = \\{0,2,3,4\\}$.",
    "- **Isolated points**: $\\text{Iso}(A) = A \\setminus A' = \\{3,4\\}$, points of A that are not limit points.",
    "! Order to compute: $\\mathring{A}$ and $A'$ by hand, then $\\overline{A} = A \\cup A'$, $\\partial A = \\overline{A} \\setminus \\mathring{A}$, $\\text{Iso}(A) = A \\setminus A'$."
  ],
  5: [
    "Now the theory continues in $\\mathbb{R}^n$ ($n$-tuples of reals, $\\mathbb{N}^{\\ast} = \\{1,2,\\dots\\}$). The standard distance is the **Euclidean distance** $d_2$, the usual \"straight-line\" distance.",
    "$$d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}$$",
    "Example in $\\mathbb{R}^2$: $d_2((0,0),(3,4)) = \\sqrt{9+16} = 5$.",
    "! A set $A \\subseteq \\mathbb{R}^n$ is **bounded** if it fits inside a box $[a_1,b_1] \\times \\dots \\times [a_n,b_n]$; equivalently, inside some ball $B(x,r)$.",
    "($\\times$ is the Cartesian product: a box in $\\mathbb{R}^2$ is a rectangle.)"
  ],
  6: [
    "! **Heine-Borel theorem**: in $\\mathbb{R}^n$, a set is **compact** if and only if it is **closed and bounded**.",
    "This turns the abstract definition of compactness into two easy checks. Examples in $\\mathbb{R}$:",
    "- $\\mathbb{N}$ is not bounded, so not compact.",
    "- $(0,1]$ is not closed (its closure $[0,1]$ is bigger: it adds 0), so not compact.",
    "- $[0,1] \\cup \\{2\\}$ lies in $[0,2]$ (bounded) and equals its own closure (closed), so it is compact.",
    "To show a set is not closed, find a limit point outside it; to show closed, check $\\overline{K} = K$."
  ],
  7: [
    "New chapter: **the limit of a function at a point**, first in the most general setting, topological spaces $(X, \\tau)$ ($\\tau$ is the family of open sets).",
    "$\\mathcal{V}_a$ denotes the set of **neighbourhoods** of $a$ (sets containing an open set around $a$). The point $a$ must be in $A'$, a limit point of the domain, so that we can approach it from inside A.",
    "! $\\lim_{x\\to a} f(x) = l$ means: for every neighbourhood $W$ of $l$ there is a neighbourhood $V$ of $a$ such that $f$ sends every $x \\in V \\cap A$, $x \\neq a$, into $W$.",
    "In words: you can make $f(x)$ as close to $l$ as you want by taking $x$ close enough to $a$ (but not equal to a). The value $f(a)$ plays no role.",
    "In weird topologies a function may have several limits; in a **separated** (Hausdorff) space, where distinct points have disjoint neighbourhoods, the limit is unique. All metric spaces, including $\\mathbb{R}$, are separated."
  ],
  8: [
    "! **Sequential characterisation** (metric spaces): $\\lim_{x\\to a} f(x) = l$ iff for every sequence $x_n \\to a$ with $x_n \\neq a$, $f(x_n) \\to l$.",
    "This is the standard tool to show a limit does **not** exist: find two sequences $x_n \\to a$, $y_n \\to a$ with $f(x_n)$ and $f(y_n)$ going to different values. Example: $\\sin\\frac{1}{x}$ at 0 with $x_n = \\frac{1}{2n\\pi}$ (values 0) and $y_n = \\frac{1}{2n\\pi + \\pi/2}$ (values 1).",
    "Then the **extended real line** $\\overline{\\mathbb{R}} = \\mathbb{R} \\cup \\{\\pm\\infty\\}$. The function $\\varphi(x) = \\frac{x}{1+|x|}$ squeezes all of $\\mathbb{R}$ into $(-1,1)$, and $\\pm\\infty$ go to $\\pm 1$. E.g. $\\varphi(1) = \\frac{1}{2}$, $\\varphi(-3) = -\\frac{3}{4}$. Continued on the next page."
  ],
  9: [
    "With $\\varphi$, define the distance on $\\overline{\\mathbb{R}}$ as $\\overline{d}(x,y) = |\\varphi(x) - \\varphi(y)|$ (the notes put a bar on one $\\varphi$ only; it is the same function). This makes $\\pm\\infty$ ordinary points of a metric space, so limits at infinity and infinite limits fit the same definition.",
    "Then the **remarkable limits**, all at $x \\to 0$ unless stated (tg = tan, arctg = arctan):",
    "$$\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\lim_{x\\to 0}\\frac{\\tan x}{x} = \\lim_{x\\to 0}\\frac{\\arcsin x}{x} = \\lim_{x\\to 0}\\frac{\\arctan x}{x} = \\lim_{x\\to 0}\\frac{\\ln(1+x)}{x} = 1$$",
    "$$\\lim_{x\\to 0}(1+x)^{1/x} = \\lim_{x\\to\\infty}\\left(1+\\tfrac{1}{x}\\right)^{x} = e, \\quad \\lim_{x\\to 0}\\frac{a^x-1}{x} = \\ln a, \\quad \\lim_{x\\to 0}\\frac{(1+x)^r-1}{x} = r$$",
    "! They stay true if $x$ is replaced by any expression $u(x) \\to 0$. Example: $\\frac{\\sin 3x}{x} = 3 \\cdot \\frac{\\sin 3x}{3x} \\to 3$; $\\frac{e^{2x}-1}{x} \\to 2$.",
    "The notes number two limits \"3)\" and skip 4; the list has nine limits."
  ],
  10: [
    "New chapter: **continuous functions**. First, how a subset inherits structure.",
    "- **Induced topology**: the open sets of $A$ are the traces $D \\cap A$ of open sets $D$ of $X$. Example: in $A = [0,1]$, the set $[0, \\frac{1}{2}) = (-1, \\frac{1}{2}) \\cap [0,1]$ is open in A, even though it is not open in $\\mathbb{R}$.",
    "- **Induced metric**: on $A \\subseteq X$, just measure distances with the same $d$.",
    "This lets us talk about continuity of functions defined only on a subset A."
  ],
  11: [
    "The induced metric $d_A$ is usually still written $d$.",
    "! $f$ is **continuous at $a$** ($a \\in A$) if for every neighbourhood $W$ of $f(a)$ there is a neighbourhood $V$ of $a$ with $f(V \\cap A) \\subseteq W$.",
    "Compare with the limit: here $a$ must be in the domain and $x = a$ is allowed, so the target is $f(a)$ itself.",
    "$f$ is continuous on A if it is continuous at every point of A."
  ],
  12: [
    "Basic examples: the identity $1_A(x) = x$ and constant functions $f(x) = y_0$ are continuous. (The notes write $\\emptyset = A$, it should be $\\emptyset \\neq A$: A is non-empty.)",
    "! **Composition**: if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g \\circ f$ ($x \\mapsto g(f(x))$) is continuous at $a$.",
    "Example: $x \\mapsto \\sin(x^2)$ is continuous because $x^2$ and $\\sin$ are."
  ],
  13: [
    "Concrete versions of continuity, with $\\varepsilon$ (how close the outputs must be) and $\\delta$ (how close the inputs must be).",
    "- For real-valued $f$: $|f(x) - f(a)| < \\varepsilon$ for all $x$ in some neighbourhood of $a$.",
    "! In metric spaces: $f$ is continuous at $a$ iff $\\forall \\varepsilon > 0\\ \\exists \\delta_\\varepsilon > 0$ such that $d_1(x,a) < \\delta_\\varepsilon \\Rightarrow d_2(f(x), f(a)) < \\varepsilon$.",
    "($\\Rightarrow$ reads \"implies\". The subscript in $\\delta_\\varepsilon$ reminds you that $\\delta$ depends on $\\varepsilon$.)"
  ],
  14: [
    "3) On $\\mathbb{R}$ this is the familiar definition: $|x - a| < \\delta \\Rightarrow |f(x) - f(a)| < \\varepsilon$. Example: $f(x) = 2x$; given $\\varepsilon$, take $\\delta = \\varepsilon/2$, since $|2x - 2a| = 2|x-a| < \\varepsilon$.",
    "4) If $+\\infty$ belongs to the domain (a subset of $\\overline{\\mathbb{R}}$), \"close to $+\\infty$\" means \"$x > \\delta$\" (large). Continuity at $+\\infty$ with a finite value says $f(x) \\to f(+\\infty)$ as $x \\to \\infty$.",
    "5) If $f(+\\infty) = +\\infty$, \"close to $+\\infty$\" for the values means $f(x) > \\varepsilon$.",
    "In item 5 the notes write $A \\subset \\mathbb{R}$ and $f : A \\to \\mathbb{R}$; for $+\\infty \\in A$ and $f(+\\infty) = +\\infty$ it should be $A \\subseteq \\overline{\\mathbb{R}}$ and $f : A \\to \\overline{\\mathbb{R}}$. Items 3 and 5 say \"if\", but they are \"if and only if\" like item 4."
  ],
  15: [
    "Equivalent ways to say \"$f : X \\to Y$ is continuous everywhere\" ($f^{-1}(D)$ is the preimage: all $x$ with $f(x) \\in D$; $\\complement F$ is the complement):",
    "! $f$ is continuous $\\iff$ the preimage of every open set is open $\\iff$ the preimage of every closed set is closed.",
    "- also $\\iff$ $\\overline{f^{-1}(B)} \\subseteq f^{-1}(\\overline{B})$ for all $B \\subseteq Y$, and $\\iff$ $f(\\overline{A}) \\subseteq \\overline{f(A)}$ for all $A \\subseteq X$.",
    "Use: $\\{x : x^2 + 1 > 3\\}$ is open because it is the preimage of the open set $(3, \\infty)$ under the continuous $x^2 + 1$. Careful: images of open sets need not be open (e.g. $x^2$ maps $(-1,1)$ to $[0,1)$)."
  ],
  16: [
    "! A continuous function maps **compact sets to compact sets**.",
    "! **Sequential continuity** (metric spaces): $f$ is continuous at $a$ iff $x_n \\to a$ implies $f(x_n) \\to f(a)$, for every sequence in A.",
    "To prove a function is **discontinuous** at $a$, one sequence $x_n \\to a$ with $f(x_n) \\not\\to f(a)$ is enough.",
    "The last proposition (finished on the next page) links continuity to limits at points $a \\in A \\cap A'$, points of the domain that are also limit points of it."
  ],
  17: [
    "! For $a \\in A \\cap A'$: $f$ is continuous at $a$ iff $\\lim_{x\\to a} f(x) = f(a)$. (At an isolated point every function is automatically continuous.)",
    "! **Weierstrass theorem**: a continuous real function on a non-empty compact set $K$ attains a maximum and a minimum: there are $x^{\\ast}, x_{\\ast} \\in K$ with $f(x^{\\ast}) = \\max f$ and $f(x_{\\ast}) = \\min f$.",
    "Example: $f(x) = x^2$ on $[-1,2]$ has max 4 (at 2) and min 0 (at 0). On $(0,1)$ (not compact), $f(x) = x$ has neither max nor min.",
    "Then sums, products, scalar multiples $\\alpha f$ and $|f|$ of continuous functions are continuous. The notes write $(f+g)(x) = f(x)$; it should be $(f+g)(x) = f(x) + g(x)$."
  ],
  18: [
    "Finishes the list: if $f$ never vanishes, $\\frac{1}{f}$ is also continuous at $a$.",
    "So polynomials, rational functions (where the denominator is not 0) and combinations of continuous functions are continuous.",
    "! Convention: unless told otherwise, $\\mathbb{R}^n$ uses the Euclidean distance $d_2$; on $\\mathbb{R}$ this is just $d(x,y) = |x - y|$."
  ],
  19: [
    "New chapter: **differentiable functions** of one real variable. We need $a \\in A \\cap A'$ so that $x$ can approach $a$ inside the domain.",
    "! $f$ **has a derivative** at $a$ if the limit of the difference quotient exists in $\\overline{\\mathbb{R}}$ (it may be $\\pm\\infty$); $f$ is **differentiable** at $a$ if this limit exists and is **finite**.",
    "$$f'(a) = \\lim_{x\\to a} \\frac{f(x) - f(a)}{x - a}$$",
    "Example: $f(x) = x^2$ at $a = 3$: $\\frac{x^2 - 9}{x - 3} = x + 3 \\to 6$, so $f'(3) = 6$. And $\\sqrt[3]{x}$ at 0 has derivative $+\\infty$, so it has a derivative there but is not differentiable."
  ],
  20: [
    "If $f$ is differentiable at every point of a set $B$, the derivative becomes a new function $f' : B \\to \\mathbb{R}$.",
    "! Differentiable at $a$ $\\Rightarrow$ continuous at $a$.",
    "! The converse is false: $f(x) = |x|$ is continuous at 0 but not differentiable (the quotient is $1$ from the right, $-1$ from the left)."
  ],
  21: [
    "Sums, scalar multiples, products and reciprocals (when $f \\neq 0$) of functions differentiable at $a$ are differentiable at $a$. The formulas come on the next page.",
    "The notes write $\\emptyset = A$; it should be $\\emptyset \\neq A$."
  ],
  22: [
    "! The derivative rules:",
    "$$(f+g)' = f' + g', \\quad (\\alpha f)' = \\alpha f', \\quad (fg)' = f'g + fg'$$",
    "$$\\left(\\frac{1}{f}\\right)' = -\\frac{f'}{f^2}, \\quad \\left(\\frac{f}{g}\\right)' = \\frac{f'g - fg'}{g^2}$$",
    "Two slips in the notes: ii) should read $(\\alpha f)'(a) = \\alpha f'(a)$ (the prime is missing), and in v) the denominator is $g^2(a)$, not $f^2(a)$.",
    "Example: $\\left(\\frac{x}{x^2+1}\\right)' = \\frac{(x^2+1) - x \\cdot 2x}{(x^2+1)^2} = \\frac{1 - x^2}{(x^2+1)^2}$."
  ]
},
c6: {
  1: [
    "Course 6 continues differentiation.",
    "! **Chain rule**: if $f$ is differentiable at $a$ and $g$ at $f(a)$, then $(g \\circ f)'(a) = g'(f(a)) \\cdot f'(a)$.",
    "Example: $(\\sin x^2)' = \\cos(x^2) \\cdot 2x$.",
    "! **Local minimum** point: $f(a) \\le f(x)$ for all $x$ of the domain near $a$ (in some neighbourhood $V \\in \\mathcal{V}_a$); **local maximum**: $f(a) \\ge f(x)$ near $a$. (The notes write \"local minimum point of A\"; it should be \"of f\".)"
  ],
  2: [
    "A **local extremum** is a local minimum or a local maximum.",
    "! **Fermat's theorem**: if $a$ is an **interior** point of the domain, a local extremum of $f$, and $f$ is differentiable at $a$, then $f'(a) = 0$.",
    "So candidates for extrema inside an interval are the zeros of $f'$ (critical points). The interior condition matters: $f(x) = x$ on $[0,1]$ has a minimum at 0 but $f'(0) = 1$.",
    "The converse fails: $f(x) = x^3$ has $f'(0) = 0$ but no extremum at 0."
  ],
  3: [
    "! **Rolle**: $f$ continuous on $[a,b]$, differentiable on $(a,b)$, $f(a) = f(b)$ $\\Rightarrow$ some $c \\in (a,b)$ has $f'(c) = 0$ (a horizontal tangent).",
    "Example: $f(x) = x^2 - 2x$ on $[0,2]$: $f(0) = f(2) = 0$ and $f'(x) = 2x - 2 = 0$ at $c = 1$.",
    "! **Lagrange (mean value theorem)**: $f$ continuous on $[a,b]$, differentiable on $(a,b)$ $\\Rightarrow$ some $c \\in (a,b)$ has",
    "$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$",
    "The tangent at $c$ is parallel to the chord. Example: $f(x) = x^2$ on $[0,2]$: slope of chord $= \\frac{4-0}{2} = 2 = 2c$, so $c = 1$."
  ],
  4: [
    "Consequences of Lagrange on an interval $I$ with more than one point (\"nondegenerate\"):",
    "! $f' = 0$ on $I$ $\\iff$ $f$ constant; $f' \\ge 0$ $\\iff$ $f$ increasing; $f' \\le 0$ $\\iff$ $f$ decreasing.",
    "- $f' > 0$ $\\Rightarrow$ strictly increasing, but not conversely: $x^3$ is strictly increasing yet $f'(0) = 0$. Same for $f' < 0$.",
    "The interval matters: $f(x) = \\frac{1}{x}$ has $f' < 0$ on $\\mathbb{R} \\setminus \\{0\\}$ but is not decreasing there ($f(-1) < f(1)$)."
  ],
  5: [
    "! **Derivative from the limit of $f'$**: if $f$ is continuous at $a$, differentiable around it, and $\\lim_{x\\to a} f'(x) = l$, then $f'(a) = l$ (it may be infinite, then f only \"has a derivative\").",
    "Useful for piecewise functions: check continuity at the junction, then compare the limits of $f'$ from each side.",
    "! **Cauchy's theorem**: $f, g$ continuous on $[a,b]$, differentiable on $(a,b)$ $\\Rightarrow$ some $c \\in (a,b)$ has $f'(c)(g(b) - g(a)) = g'(c)(f(b) - f(a))$.",
    "With $g(x) = x$ this is exactly Lagrange's theorem."
  ],
  6: [
    "**Darboux's theorem** as stated in the class: for a differentiable $f$ on an interval, $f$ maps intervals to intervals. The classic Darboux theorem is about the **derivative**: $f'(J)$ is an interval, i.e. a derivative has the intermediate value property even if it is not continuous. The notes write $f(J)$, which is true but weaker (it holds for every continuous function); most likely $f'(J)$ was meant.",
    "Consequence: a derivative cannot jump; e.g. a function with a jump discontinuity is never a derivative.",
    "Then **L'Hospital's theorem** (continued on the next page), for limits of type $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$. Condition 1 should read $\\lim f(x) = \\lim g(x) = 0$ (the \"= 0\" is missing in the notes); the \"resp.\" variant is the $\\frac{\\infty}{\\infty}$ case."
  ],
  7: [
    "Rest of L'Hospital: if $f, g$ are differentiable near $x_0$ with $g' \\neq 0$, and $\\frac{f'}{g'} \\to l$, then $g \\neq 0$ near $x_0$ and",
    "$$\\lim_{x\\to x_0} \\frac{f(x)}{g(x)} = \\lim_{x\\to x_0} \\frac{f'(x)}{g'(x)} = l$$",
    "! Check the type $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ first, and that $\\lim \\frac{f'}{g'}$ exists.",
    "Example: $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\lim \\frac{\\sin x}{2x} = \\frac{1}{2}$. And $\\lim_{x\\to\\infty} \\frac{\\ln x}{x} = \\lim \\frac{1/x}{1} = 0$."
  ],
  8: [
    "**Second derivative**: if $f$ is differentiable near $a$ and $f'$ is itself differentiable at $a$, then $f''(a) = (f')'(a)$, also written $f^{(2)}(a)$. (The notes say \"the derivative of $f'(a)$\"; they mean the derivative of the function $f'$ at a.)",
    "Example: $f(x) = x^3$: $f'(x) = 3x^2$, $f''(x) = 6x$, so $f''(2) = 12$.",
    "If this works at every point of $B$, we get the function $f'' : B \\to \\mathbb{R}$."
  ],
  9: [
    "In the same way $f''' = f^{(3)}$, and in general $f^{(n)}$, the n-th derivative.",
    "! $f$ is of **class $C^n$** on $I$ if it is $n$ times differentiable and $f^{(n)}$ is continuous. $C^n(I)$ is the set of all such functions; $C^0(I) = C(I)$ is the set of continuous functions.",
    "Example: $f(x) = x|x|$ has $f'(x) = 2|x|$, which is continuous but not differentiable at 0, so $f \\in C^1(\\mathbb{R})$ but $f \\notin C^2(\\mathbb{R})$."
  ],
  10: [
    "$C^\\infty(I)$: functions with derivatives of all orders, e.g. polynomials, $e^x$, $\\sin x$.",
    "Then the statement of **Taylor's formula with Lagrange remainder** (formula on the next page): if $f$ is $n+1$ times differentiable on $I$, then for each $x \\neq a$ there is a point $c$ strictly between $a$ and $x$ that makes the formula exact."
  ],
  11: [
    "! **Taylor's formula**: $f(x) = T_n(x) + R_n(x)$ with",
    "$$T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k, \\qquad R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$$",
    "$T_n$ is the Taylor polynomial of order n, $R_n$ the Lagrange remainder (the notes spell it \"reminder\"). $c$ depends on $n, x, a, f$.",
    "Example: $e^x$ at $a = 0$, $n = 2$: $T_2(x) = 1 + x + \\frac{x^2}{2}$, and $R_2(x) = \\frac{e^c}{6}x^3$. For $x = 0.1$: $T_2 = 1.105$, true value $1.10517\\ldots$",
    "! An **antiderivative** (primitive) of $f$ on $I$ is a differentiable $F$ with $F' = f$. The notes write \"I is an antiderivative\"; it should be **F**. Example: $F(x) = x^3/3$ is an antiderivative of $x^2$."
  ],
  12: [
    "New chapter: **uniformly continuous** (u.c.) functions.",
    "! $f$ is u.c. on A if $\\forall \\varepsilon > 0\\ \\exists \\delta_\\varepsilon > 0$ such that for **all** $x, y \\in A$: $d_1(x,y) < \\delta_\\varepsilon \\Rightarrow d_2(f(x), f(y)) < \\varepsilon$.",
    "Difference from continuity: in ordinary continuity $\\delta$ may depend on the point $a$; in uniform continuity one $\\delta$ works everywhere at once.",
    "! Uniformly continuous $\\Rightarrow$ continuous."
  ],
  13: [
    "The converse is false: $f(x) = x^2$ on $\\mathbb{R}$ is continuous but not u.c. (and $\\frac{1}{x}$ on $(0,1)$ too).",
    "! **Cantor's theorem** (unnamed in the notes): continuous on a **compact** set $\\Rightarrow$ uniformly continuous. So every continuous function on $[a,b]$ is u.c.",
    "Sequential criterion: $f$ is u.c. iff whenever $d_1(x_n, y_n) \\to 0$, also $d_2(f(x_n), f(y_n)) \\to 0$. The notes write $d_2(x_n, y_n)$ in the conclusion; it should be $d_2(f(x_n), f(y_n))$."
  ],
  14: [
    "On $\\mathbb{R}$ the criterion reads: $x_n - y_n \\to 0 \\Rightarrow f(x_n) - f(y_n) \\to 0$.",
    "! To show $f$ is **not** u.c.: find $x_n - y_n \\to 0$ with $f(x_n) - f(y_n) \\not\\to 0$. For $x^2$: $x_n = n + \\frac{1}{n}$, $y_n = n$ give $x_n^2 - y_n^2 = 2 + \\frac{1}{n^2} \\to 2$.",
    "! **Bounded derivative $\\Rightarrow$ u.c.**: if $|f'(x)| \\le M$ on an interval, Lagrange gives $|f(x) - f(y)| \\le M|x - y|$, so $\\delta = \\varepsilon/M$ works. Example: $\\sin x$ ($|\\cos x| \\le 1$) and $\\arctan x$ are u.c. on $\\mathbb{R}$."
  ],
  15: [
    "Splitting: $f$ is u.c. on A iff it is u.c. on the left part $A \\cap (-\\infty, a]$ and on the right part $A \\cap [a, \\infty)$ for some $a \\in A$. ($f|_B$ means f restricted to B. The notes end with \"is $[a,\\infty)$\"; it should be \"is u.c.\")",
    "Typical use: $\\sqrt{x}$ on $[0,\\infty)$ is u.c. on $[0,1]$ (compact, Cantor) and on $[1,\\infty)$ (derivative $\\frac{1}{2\\sqrt{x}} \\le \\frac{1}{2}$), hence on all of $[0,\\infty)$.",
    "! On $(a,b]$: $f$ is u.c. iff it extends to a continuous function on $[a,b]$, in practice iff $f$ is continuous and $\\lim_{x\\to a^+} f(x)$ exists and is finite.",
    "Example: $\\frac{\\sin x}{x}$ on $(0,1]$ is u.c. (limit 1 at 0); $\\frac{1}{x}$ on $(0,1]$ is not (limit $+\\infty$)."
  ],
  16: [
    "! A **Cauchy sequence** in a metric space: terms get arbitrarily close to **each other**: $\\forall \\varepsilon > 0\\ \\exists n_\\varepsilon$ with $d(x_m, x_n) < \\varepsilon$ for all $m, n \\ge n_\\varepsilon$.",
    "\"Syntagm\" just means \"phrase\": \"with respect to d\" and \"in the metric space (X,d)\" say the same.",
    "The proposition (ending on the next page) says that **uniformly continuous** functions map Cauchy sequences to Cauchy sequences. In the notes the hypothesis \"f u.c.\" is missing and $(x_n)_n \\subset X$ should be $(x_n)_n \\subset A$. Without u.c. it fails: $x_n = \\frac{1}{n}$ is Cauchy in $(0,1]$, but $f(x) = \\frac{1}{x}$ gives $f(x_n) = n$, not Cauchy."
  ],
  17: [
    "Conclusion: $(f(x_n))_n$ is Cauchy in $Y$.",
    "New chapter: **sequences of functions** $f_n : A \\to Y$, e.g. $f_n(x) = x^n$ on $[0,1]$.",
    "! **Pointwise convergence** $f_n \\to f$: for each fixed $x$, the number sequence $f_n(x)$ tends to $f(x)$. The index $n_{\\varepsilon,x}$ may depend on both $\\varepsilon$ and the point $x$.",
    "Example: $x^n$ on $[0,1]$ converges pointwise to $f(x) = 0$ for $x < 1$ and $f(1) = 1$."
  ],
  18: [
    "! **Uniform convergence** $f_n \\xrightarrow{u} f$: one $n_\\varepsilon$ works for all $x \\in A$ simultaneously: $d(f_n(x), f(x)) < \\varepsilon$ for all $n \\ge n_\\varepsilon$ and all $x$. (The notes write $\\forall n \\in \\mathbb{N}$; it should be $\\forall n \\ge n_\\varepsilon$.)",
    "Notation: $\\xrightarrow{p}$ for pointwise, $\\xrightarrow{u}$ for uniform.",
    "! Uniform $\\Rightarrow$ pointwise."
  ],
  19: [
    "The converse is false: $x^n$ on $[0,1)$ tends pointwise to 0, but not uniformly, since $\\sup_{x\\in[0,1)} x^n = 1$ for every n.",
    "! **Sup criterion**: $f_n \\xrightarrow{u} f$ iff $\\sup_{x \\in A} d(f_n(x), f(x)) \\to 0$.",
    "Method: (1) find the pointwise limit $f$; (2) compute $s_n = \\sup_x |f_n(x) - f(x)|$ (often with derivatives); (3) check if $s_n \\to 0$. Example: $f_n(x) = \\frac{x}{n}$ on $[0,1]$: $s_n = \\frac{1}{n} \\to 0$, uniform."
  ]
}
});
