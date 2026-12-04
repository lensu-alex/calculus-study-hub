// Plain-language explanations for Seminars 5-8 (writer 6).
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
s5: {
  1: [
    "Seminar 5 works with **metrics on $\\mathbb{R}^n$** (ways to measure the distance between two vectors) and with convergence of sequences of vectors.",
    "Notation: $\\mathbb{N}^\\ast = \\{1, 2, 3, \\dots\\}$; $\\mathbb{R}^n$ is the set of $n$-tuples $x = (x_1, \\dots, x_n)$; $i = \\overline{1,n}$ means \"$i$ runs over $1, 2, \\dots, n$\"; $\\forall$ means \"for all\".",
    "$d_1(x,y) = \\sum_{i=1}^{n} |x_i - y_i|$ is the **taxicab (Manhattan) distance**: add the differences coordinate by coordinate. Example in $\\mathbb{R}^2$: $d_1((1,2),(4,0)) = 3 + 2 = 5$.",
    "A sequence of vectors is written $(x^k)_k$: the upper index $k$ is the position in the sequence (not a power), the lower index $i$ is the coordinate. So $x_i^k$ is coordinate $i$ of the $k$-th vector.",
    "! Claim of Exercise 1: $x^k \\to x$ in $d_1$ $\\iff$ every coordinate converges, $x_i^k \\to x_i$ for each $i$. Convergence of vectors = convergence coordinate by coordinate."
  ],
  2: [
    "Method: prove the equivalence in two directions. First i) $\\Rightarrow$ ii) ($\\Rightarrow$ reads \"implies\").",
    "Step 1, unpack the hypothesis. $x^k \\to x$ in a metric $d$ means the real numbers $d(x^k, x) \\to 0$. Writing the $\\varepsilon$ definition: for every $\\varepsilon > 0$ there exists ($\\exists$) a rank $k_\\varepsilon$ after which $\\sum_{i} |x_i^k - x_i| < \\varepsilon$. This is labelled (*).",
    "Step 2, write what must be shown: for each coordinate $i$ and each $\\varepsilon > 0$ find a rank $k_\\varepsilon^i$ after which $|x_i^k - x_i| < \\varepsilon$.",
    "! In a metric space: $\\lim_{k\\to\\infty} x^k = x \\iff \\lim_{k\\to\\infty} d(x^k, x) = 0$, i.e. $\\forall \\varepsilon > 0\\ \\exists k_\\varepsilon\\ \\forall k \\ge k_\\varepsilon : d(x^k, x) < \\varepsilon$."
  ],
  3: [
    "Continues the proof from the previous page: now the actual choice of rank.",
    "Fix $i$ and $\\varepsilon$. From (*) we get $k_\\varepsilon$ such that the whole sum is $< \\varepsilon$. Take the same rank: $k_\\varepsilon^i = k_\\varepsilon$.",
    "Why it works: one term of a sum of non-negative numbers is at most the whole sum, so $|x_i^k - x_i| \\le \\sum_{j} |x_j^k - x_j| < \\varepsilon$.",
    "Example: $x^k = \\left(\\frac{1}{k}, \\frac{k}{k+1}\\right)$. Coordinates: $\\frac{1}{k} \\to 0$ and $\\frac{k}{k+1} \\to 1$, so $x^k \\to (0,1)$ in $d_1$. Check with $k = 9$: $d_1 = \\frac{1}{9} + \\frac{1}{10} \\approx 0.21$, getting smaller."
  ],
  4: [
    "Second direction, ii) $\\Rightarrow$ i): now each coordinate converges and we must show the sum $d_1(x^k, x)$ goes to 0.",
    "The trick is in (**): since $\\varepsilon$ is arbitrary, the definition of $x_i^k \\to x_i$ can be used with $\\frac{\\varepsilon}{n}$ instead of $\\varepsilon$. Each coordinate gets its own rank $k_\\varepsilon^i$ after which $|x_i^k - x_i| < \\frac{\\varepsilon}{n}$.",
    "Why $\\frac{\\varepsilon}{n}$: there are $n$ terms in the sum, and $n$ pieces of size $\\frac{\\varepsilon}{n}$ add up to exactly $\\varepsilon$.",
    "Small slips in the notes: \"$\\lim x_k^i$\" should be $\\lim x^k$, and \"$k_\\varepsilon \\subset \\mathbb{N}$\" should be $k_\\varepsilon \\in \\mathbb{N}$."
  ],
  5: [
    "Finishes ii) $\\Rightarrow$ i).",
    "Each coordinate has its own rank $k_\\varepsilon^1, \\dots, k_\\varepsilon^n$. To make **all** $n$ inequalities true at once, take the largest: $k_\\varepsilon = \\max\\{k_\\varepsilon^1, \\dots, k_\\varepsilon^n\\}$. Then for $k \\ge k_\\varepsilon$ every term is $< \\frac{\\varepsilon}{n}$, so the sum is $< n \\cdot \\frac{\\varepsilon}{n} = \\varepsilon$.",
    "! Standard method: to make finitely many \"eventually true\" conditions hold together, take the **maximum of the ranks**. Combine it with the $\\frac{\\varepsilon}{n}$ trick when adding $n$ small terms.",
    "The notes write \"$|x_i^\\varepsilon - x_i|$\" and \"$k \\ge k_i^\\varepsilon$\"; it should be $|x_i^k - x_i|$ and $k \\ge k_\\varepsilon^i$. The red square marks the end of the proof (QED)."
  ],
  6: [
    "A tool needed for the next exercises.",
    "! **Cauchy-Buniakowski-Schwarz (CBS)**: for real numbers $a_1, \\dots, a_n, b_1, \\dots, b_n$: $\\left(\\sum a_i b_i\\right)^2 \\le \\left(\\sum a_i^2\\right)\\left(\\sum b_i^2\\right)$, equivalently $\\left|\\sum a_i b_i\\right| \\le \\sqrt{\\sum a_i^2}\\sqrt{\\sum b_i^2}$.",
    "The second form comes from taking square roots of both (non-negative) sides.",
    "Check with numbers: $a = (1,2)$, $b = (3,4)$: $(3 + 8)^2 = 121 \\le (1+4)(9+16) = 125$. True.",
    "In vector language: $|a \\cdot b| \\le \\|a\\| \\, \\|b\\|$ (the dot product is at most the product of lengths)."
  ],
  7: [
    "Exercise 2: show $d_2(x,y) = \\sqrt{\\sum (x_i - y_i)^2}$ (the usual **Euclidean distance**) is a metric. Example: $d_2((0,0),(3,4)) = \\sqrt{9 + 16} = 5$.",
    "! A metric must satisfy four axioms: 1) $d(x,y) \\ge 0$; 2) $d(x,y) = 0 \\iff x = y$; 3) symmetry $d(x,y) = d(y,x)$; 4) triangle inequality $d(x,z) \\le d(x,y) + d(y,z)$.",
    "Axiom 1: a square root is always $\\ge 0$.",
    "Axiom 2: the root is 0 only if the sum under it is 0, and a sum of squares (each $\\ge 0$) is 0 only if every square is 0, so $x_i = y_i$ for all $i$, i.e. $x = y$. The $\\iff$ (\"if and only if\") chain proves both directions at once."
  ],
  8: [
    "Axiom 3 (symmetry): $(x_i - y_i)^2 = (y_i - x_i)^2$. The notes end with \"$d_2(\\gamma, y)$\"; it should read $d_2(y, x)$.",
    "Axiom 4 (triangle inequality), the hard part. Steps:",
    "- Insert $y$: $x_i - z_i = (x_i - y_i) + (y_i - z_i)$ and expand the square $(A + B)^2 = A^2 + 2AB + B^2$. (The notes forget the square on $(x_i - y_i + y_i - z_i)$ in the second expression.)",
    "- Split the sum into three sums.",
    "- Bound the middle sum with **CBS** (page 6), taking $a_i = x_i - y_i$, $b_i = y_i - z_i$.",
    "- Now the expression under the root is $A^2 + 2AB + B^2 = (A + B)^2$ with $A = \\sqrt{\\sum (x_i - y_i)^2}$, $B = \\sqrt{\\sum (y_i - z_i)^2}$.",
    "! Method for the triangle inequality of $d_2$: add and subtract $y_i$, expand, apply CBS to the cross term, recognise a perfect square."
  ],
  9: [
    "End of Exercise 2: $\\sqrt{(A+B)^2} = A + B = d_2(x,y) + d_2(y,z)$, so all four axioms hold and $(\\mathbb{R}^n, d_2)$ is a metric space.",
    "Exercise 3 asks for constants $a, b > 0$ with $a \\cdot d_1 \\le d_2 \\le b \\cdot d_1$. The notes write \"$d_1 \\overset{not}{=} d$\" (\"not\" = notation); from the solution, the metric in the middle is $d_2$.",
    "! Two metrics with $a \\cdot d \\le d' \\le b \\cdot d$ are called **(Lipschitz) equivalent**. Equivalent metrics have the same convergent sequences."
  ],
  10: [
    "Left inequality, using CBS with $a_i = |x_i - y_i|$ and $b_i = 1$: $\\sum |x_i - y_i| \\cdot 1 \\le \\sqrt{\\sum |x_i - y_i|^2}\\sqrt{\\sum 1^2} = d_2 \\cdot \\sqrt{n}$. Dividing by $\\sqrt{n}$: $a = \\frac{1}{\\sqrt{n}}$.",
    "Right inequality: for non-negative numbers $t_i$, $\\sum t_i^2 \\le \\left(\\sum t_i\\right)^2$ because expanding the right side gives the squares plus non-negative cross terms. With $t_i = |x_i - y_i|$ and a square root: $d_2 \\le d_1$, so $b = 1$.",
    "The notes write $\\left[\\sum (x_i - y_i)\\right]^2$ without absolute values; it needs $\\left[\\sum |x_i - y_i|\\right]^2$ (otherwise terms could cancel).",
    "Check: $x = (0,0)$, $y = (3,4)$: $d_1 = 7$, $d_2 = 5$, and $\\frac{7}{\\sqrt{2}} \\approx 4.95 \\le 5 \\le 7$.",
    "! $\\frac{1}{\\sqrt{n}} d_1 \\le d_2 \\le d_1$ on $\\mathbb{R}^n$."
  ],
  11: [
    "Exercise 4: same question for $d_\\infty(x,y) = \\max_i |x_i - y_i|$ (the **max / Chebyshev distance**: the largest coordinate difference). Example: $d_\\infty((0,0),(3,4)) = 4$.",
    "Left inequality: each term $|x_i - y_i|$ is at most the maximum, so the sum of $n$ terms is at most $n$ times the maximum: $d_1 \\le n \\cdot d_\\infty$, hence $a = \\frac{1}{n}$.",
    "Method: bound every term of a sum by the largest term."
  ],
  12: [
    "Right inequality: the maximum is one of the terms, so it is at most the sum of all (non-negative) terms: $d_\\infty \\le d_1$, $b = 1$.",
    "! $\\frac{1}{n} d_1 \\le d_\\infty \\le d_1$ on $\\mathbb{R}^n$.",
    "**Observation** (the conclusion of the seminar): because $d_1, d_2, d_\\infty$ are all equivalent, a sequence in $\\mathbb{R}^n$ converges in one of them iff it converges in all of them, iff each coordinate converges.",
    "! To compute a limit of vectors in $\\mathbb{R}^n$ (with $d_1$, $d_2$ or $d_\\infty$), compute the limit of each coordinate separately."
  ],
  13: [
    "Example of the method: $\\frac{1}{k} \\to 0$, $\\frac{k}{k+1} \\to 1$, $\\frac{k^2}{2k^2+1} \\to \\frac{1}{2}$ (divide numerator and denominator by $k^2$). So the sequence of vectors converges to $\\left(0, 1, \\frac{1}{2}\\right)$ in $d_2$ (and in $d_1$, $d_\\infty$ too).",
    "The rest of the page is blank."
  ]
},
s6: {
  1: [
    "Seminar 6 is about the **topological analysis** of a set: find its interior, closure, accumulation points, boundary and isolated points.",
    "! For $A \\subseteq \\mathbb{R}$ (or a metric space): **interior** $\\mathring{A}$ = points with a whole small interval (ball) around them inside $A$. **Closure** $\\overline{A}$ = points where every interval around them meets $A$. **Accumulation points** $A'$ = points where every interval around them meets $A$ at a point other than themselves. **Boundary** $\\text{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A}$. **Isolated points** $\\text{Iso}(A) = A \\setminus A'$ (here written $\\overline{A} \\setminus A'$, which gives the same set).",
    "Method used for the interior (\"squeeze\"): find an open set inside $A$ (it is automatically inside $\\mathring{A}$), use $\\mathring{A} \\subseteq A$, then test the few leftover points one by one.",
    "Here: $(0,1)$ is open and inside $A$, so $(0,1) \\subseteq \\mathring{A} \\subseteq (0,1) \\cup \\{2\\}$. Only the point 2 is undecided."
  ],
  2: [
    "Is 2 interior? Any interval $(2 - r, 2 + r)$ contains numbers like $2 + \\frac{r}{2}$ that are not in $A$, so no. Hence $\\mathring{A} = (0,1)$.",
    "Closure: add the endpoints 0 and 1 (you can get as close as you like to them from inside $(0,1)$), keep 2. So $\\overline{A} = [0,1] \\cup \\{2\\}$.",
    "Accumulation points: $A' \\subseteq \\overline{A}$ always, so only test points of $[0,1] \\cup \\{2\\}$. Every interval around a point of $[0,1]$ contains other points of $(0,1)$, so $[0,1] \\subseteq A'$.",
    "$\\emptyset$ is the empty set; $A \\setminus \\{x\\}$ is \"$A$ without the point $x$\"."
  ],
  3: [
    "For 2: the interval $(2 - r, 2 + r)$ with $r = \\frac{1}{2}$ is $(1.5, 2.5)$, which does not meet $(0,1)$. So 2 is not an accumulation point and $A' = [0,1]$.",
    "Boundary: $\\overline{A} \\setminus \\mathring{A} = ([0,1] \\cup \\{2\\}) \\setminus (0,1) = \\{0, 1, 2\\}$. Isolated points: $\\{2\\}$ (a point of $A$ with nothing of $A$ near it).",
    "Part b) $A = \\mathbb{N}$. Interior is empty: any interval $(x - r, x + r)$ contains non-integers (e.g. irrationals), so it never fits inside $\\mathbb{N}$.",
    "! A set with \"gaps everywhere\" (like $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{Q}$, or a sequence of points) has empty interior in $\\mathbb{R}$."
  ],
  4: [
    "Continues part b). Accumulation points of $\\mathbb{N}$:",
    "- If $x \\notin \\mathbb{N}$, take $r$ smaller than the distance to the nearest natural number: the interval contains no natural number.",
    "- If $x \\in \\mathbb{N}$, take $r = \\frac{1}{2}$: the interval contains only $x$ itself from $\\mathbb{N}$, and $x$ does not count.",
    "So $A' = \\emptyset$: the naturals are spread out with gaps of 1, nothing piles up anywhere."
  ],
  5: [
    "End of b): $\\overline{A} = A \\cup A' = \\mathbb{N}$ (so $\\mathbb{N}$ is closed), $\\partial A = \\mathbb{N} \\setminus \\emptyset = \\mathbb{N}$, and every natural number is isolated.",
    "! Useful formula: $\\overline{A} = A \\cup A'$.",
    "Part c) $A = \\{1, \\frac{1}{2}, \\frac{1}{3}, \\dots\\}$. Interior is empty for the same reason as $\\mathbb{N}$: an interval around $\\frac{1}{n}$ contains numbers that are not of the form $\\frac{1}{m}$."
  ],
  6: [
    "Accumulation points via sequences: $x \\in A' \\iff$ there is a sequence in $A \\setminus \\{x\\}$ converging to $x$.",
    "The sequence $\\frac{1}{k} \\to 0$ and $0 \\notin A$, so $0 \\in A'$. A point $\\frac{1}{n}$ is **not** in $A'$: its neighbours $\\frac{1}{n+1}$ and $\\frac{1}{n-1}$ are at a fixed positive distance, so a small interval around it contains no other point of $A$.",
    "The notes say the limit could be \"every element in $A$ (the constant sequences)\". That is a slip: constant sequences are not in $A \\setminus \\{x\\}$, so they do not count. The conclusion $A' = \\{0\\}$ is correct.",
    "Then $\\overline{A} = A \\cup \\{0\\}$, $\\partial A = \\overline{A} \\setminus \\emptyset = A \\cup \\{0\\}$, $\\text{Iso}(A) = A$. (The notes write \"$\\{\\frac{1}{n}\\} \\mid 0\\}$\" for the last one; they mean $\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\}$.)",
    "! $\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\}$: $\\mathring{A} = \\emptyset$, $A' = \\{0\\}$, $\\overline{A} = A \\cup \\{0\\}$, every point of $A$ is isolated. A classic exam set."
  ],
  7: [
    "Now in the plane with the Euclidean distance $d_2$ (\"not\" above the equals sign means \"notation\": $d_2$ is written $d$).",
    "The **open ball** $B(p, r)$ = points at distance $< r$ from $p$. Squaring both sides (both are $\\ge 0$) gives $(z - x)^2 + (t - y)^2 < r^2$: the inside of a circle.",
    "! In $(\\mathbb{R}^2, d_2)$ the open ball $B((x,y), r)$ is the **open disk** of centre $(x,y)$ and radius $r$ (circle not included)."
  ],
  8: [
    "The **closed ball** $B[p, r]$ uses $\\le r$: the disk together with its circle. Here it equals the closure of the open ball.",
    "Example: $B[(0,0), 1]$ contains $(1, 0)$, but $B((0,0), 1)$ does not.",
    "In the analysis of sets in $\\mathbb{R}^2$ the definitions are the same as in $\\mathbb{R}$, with intervals $(x - r, x + r)$ replaced by disks $B((x,y), r)$."
  ],
  9: [
    "Exercise 2. $A$ = the upper half of the open disk of radius 2 centred at the origin, **including** the part of the x-axis $-2 < x < 2$ (because $y \\ge 0$), plus the lonely point $(4,3)$. The arc $x^2 + y^2 = 4$ is not included.",
    "Interior, same squeeze method as Exercise 1: the open half-disk $\\{x^2 + y^2 < 4, y > 0\\}$ is open and inside $A$, so it lies in $\\mathring{A}$.",
    "! A set given by **strict** inequalities of continuous functions ($<$, $>$) is open; by non-strict ones ($\\le$, $\\ge$, $=$) is closed."
  ],
  10: [
    "Undecided points: the diameter $\\{(x, 0) : -2 < x < 2\\}$ and $(4,3)$. (The notes write $(3,4)$ twice on this page; it should be $(4,3)$.)",
    "- $(4,3)$: every disk around it contains points not in $A$, so it is not interior.",
    "- $(x, 0)$: every disk around it contains points with $y < 0$, which are not in $A$, so it is not interior."
  ],
  11: [
    "So $\\mathring{A}$ = the open upper half-disk $\\{x^2 + y^2 < 4, y > 0\\}$.",
    "Closure, squeeze method again: the closure is the smallest closed set containing $A$. The set $C = \\{x^2 + y^2 \\le 4, y \\ge 0\\} \\cup \\{(4,3)\\}$ is closed and contains $A$, so $\\overline{A} \\subseteq C$; also $A \\subseteq \\overline{A}$.",
    "! If $F$ is closed and $A \\subseteq F$ then $\\overline{A} \\subseteq F$. If $D$ is open and $D \\subseteq A$ then $D \\subseteq \\mathring{A}$.",
    "The last line of the page drops the point $(4,3)$ from the upper bound; it should be $\\{x^2 + y^2 \\le 4, y \\ge 0\\} \\cup \\{(4,3)\\}$."
  ],
  12: [
    "Only the arc $x^2 + y^2 = 4$, $y \\ge 0$ (including $(\\pm 2, 0)$) is undecided. Any disk around a point of the arc reaches inside the half-disk, so it meets $A$: the arc belongs to $\\overline{A}$.",
    "Correct answer: $\\overline{A} = \\{x^2 + y^2 \\le 4, y \\ge 0\\} \\cup \\{(4,3)\\}$. The notes forget \"$\\cup \\{(4,3)\\}$\" in the conclusion, but use the right set two lines later.",
    "Accumulation points: start from $A' \\subseteq \\overline{A}$ and test the candidates."
  ],
  13: [
    "$(4,3)$: the disk of radius 1 around it contains no other point of $A$ (the half-disk is far away), so $(4,3) \\notin A'$.",
    "Every point of the closed half-disk (interior points, points of the diameter, of the arc, the corners $(\\pm 2, 0)$) has points of $A$ other than itself in every disk around it, so all of them are accumulation points."
  ],
  14: [
    "So $A'$ = the closed half-disk $\\{x^2 + y^2 \\le 4, y \\ge 0\\}$.",
    "Boundary $= \\overline{A} \\setminus \\mathring{A}$: from the closed half-disk plus $(4,3)$ remove the **open** half-disk ($y > 0$). The notes write the removed set with $y \\ge 0$ and $\\cup \\{(4,3)\\}$, which is a slip; the final answer is right: the arc, the diameter $\\{y = 0, -2 < x < 2\\}$ (together with the arc's endpoints) and the point $(4,3)$.",
    "Isolated points: $\\{(4,3)\\}$.",
    "! Checklist for a topological analysis: draw the set, find $\\mathring{A}$ and $\\overline{A}$ by squeezing between known open/closed sets, find $A'$ inside $\\overline{A}$, then $\\partial A = \\overline{A} \\setminus \\mathring{A}$ and $\\text{Iso}(A) = A \\setminus A'$."
  ]
},
s7: {
  1: [
    "Seminar 7 is about **uniform continuity** (u.c.): one $\\delta$ that works for every point at once.",
    "! $f : A \\to \\mathbb{R}$ is **uniformly continuous** if $\\forall \\varepsilon > 0\\ \\exists \\delta > 0$ such that $\\forall x, y \\in A$ with $|x - y| < \\delta$: $|f(x) - f(y)| < \\varepsilon$. Plain continuity lets $\\delta$ depend on the point; u.c. does not.",
    "Step 1, continuity. Away from 0, $f$ is built from elementary functions ($x$, $\\frac{1}{x}$, $\\sin$) by products and composition, so it is continuous on $\\mathbb{R}^\\ast = \\mathbb{R} \\setminus \\{0\\}$.",
    "At 0: $x \\to 0$ and $\\sin\\frac{1}{x}$ stays between $-1$ and $1$. \"$0 \\cdot$ bounded $= 0$\": $|x \\sin\\frac{1}{x}| \\le |x| \\to 0$. So the limit is $0 = f(0)$ and $f$ is continuous at 0.",
    "! Rule: (sequence or function tending to 0) $\\times$ (bounded) $\\to 0$."
  ],
  2: [
    "Step 2, uniform continuity, split $\\mathbb{R}$ into pieces.",
    "- On $|x| \\ge 1$: compute $f'$ (product rule plus chain rule: $(\\sin\\frac{1}{x})' = \\cos\\frac{1}{x} \\cdot (-\\frac{1}{x^2})$) and bound it with the triangle inequality: $|f'(x)| \\le 1 + \\frac{1}{|x|} \\le 2$.",
    "! **Bounded derivative criterion**: if $f$ is differentiable on an interval $I$ and $|f'(x)| \\le M$ there, then $|f(x) - f(y)| \\le M|x - y|$ (mean value theorem), so $f$ is u.c. on $I$ (take $\\delta = \\frac{\\varepsilon}{M}$).",
    "- On $[-1,1]$: it is closed and bounded, hence **compact**, and $f$ is continuous there.",
    "! **Cantor (Heine) theorem**: a continuous function on a compact set is uniformly continuous. (The notes write $\\iff$; only $\\Rightarrow$ is meant.)"
  ],
  3: [
    "Step 3, glue the pieces.",
    "! **Gluing property**: if $f$ is u.c. on $A \\cap (-\\infty, a]$ and on $A \\cap [a, \\infty)$, then $f$ is u.c. on $A$. The pieces must share the point $a$.",
    "First glue $(-\\infty,-1]$ and $[-1,1]$ at $a = -1$, then $(-\\infty,1]$ and $[1,\\infty)$ at $a = 1$. Conclusion: $x \\sin\\frac{1}{x}$ is u.c. on all of $\\mathbb{R}$.",
    "Exercise 2 sets up a function that is u.c. on two pieces but not on their union: here the pieces do **not** share a point, so gluing does not apply. $A = \\{2, 3, 4, \\dots\\}$, $B = \\{2.5, 3.33\\ldots, 4.25, \\dots\\}$: each $k + \\frac{1}{k}$ sits just right of $k$."
  ],
  4: [
    "! **Sequential criterion for u.c.**: $f$ is u.c. on $A$ $\\iff$ for all sequences $(x_n), (y_n)$ in $A$ with $x_n - y_n \\to 0$ we have $f(x_n) - f(y_n) \\to 0$.",
    "a) On $A$ the function is the constant 1, so $f(x_n) - f(y_n) = 0$ always. A constant function is u.c.",
    "b) Same on $B$ (constant 2). $f|_A$ means \"$f$ restricted to $A$\"."
  ],
  5: [
    "c) **Method to show a function is NOT u.c.**: find two sequences that get closer and closer ($x_n - y_n \\to 0$) while their images stay apart ($f(x_n) - f(y_n) \\not\\to 0$).",
    "Take $x_n = n \\in A$ and $y_n = n + \\frac{1}{n} \\in B$ (the notes write \"$n \\cdot \\frac{1}{n}$\", it should be $n + \\frac{1}{n}$; also $n \\ge 2$ is needed so that the terms are in $A$ and $B$).",
    "$x_n - y_n = -\\frac{1}{n} \\to 0$ but $f(x_n) - f(y_n) = 1 - 2 = -1$. So $f$ is not u.c. on $A \\cup B$, even though it is u.c. on each part."
  ],
  6: [
    "Exercise 3a, same three-step method as Exercise 1: bounded derivative on one piece, Cantor on a compact piece, glue.",
    "On $[1,\\infty)$: $f'(x) = \\frac{1}{2\\sqrt{x}} \\le \\frac{1}{2}$, so $f$ is u.c. there.",
    "Near 0 the derivative blows up ($\\frac{1}{2\\sqrt{x}} \\to \\infty$), so the derivative criterion fails on $[0,1]$. Use compactness instead: $[0,1]$ is closed and bounded, $\\sqrt{x}$ is continuous, so it is u.c. on $[0,1]$.",
    "! A function with unbounded derivative can still be u.c. ($\\sqrt{x}$ is the standard example); the derivative criterion is sufficient, not necessary."
  ],
  7: [
    "Glue at $a = 1$: $\\sqrt{x}$ is u.c. on $[0,\\infty)$.",
    "b) $\\frac{1}{x}$ on $[1,2)$: $|f'(x)| = \\frac{1}{x^2} \\le 1$, so u.c. (The notes write the domain as $[1,2]$ and $(1,2]$ in places; it is $[1,2)$ throughout.)",
    "c) $\\frac{1}{x}$ on $(0,\\infty)$: near 0 the graph becomes vertical. Use the sequential method with $x_n = \\frac{1}{n}$, $y_n = \\frac{1}{n+1}$, two points that crowd towards 0: $x_n - y_n = \\frac{1}{n(n+1)} \\to 0$."
  ],
  8: [
    "Their images: $f(x_n) = n$, $f(y_n) = n + 1$, difference $-1 \\not\\to 0$. So $\\frac{1}{x}$ is not u.c. on $(0,\\infty)$.",
    "Compare b) and c): the same formula is u.c. on $[1,2)$ but not on $(0,\\infty)$. Uniform continuity depends on the domain.",
    "Exercise 4: $\\ln x$ on $(a,\\infty)$ with $a \\ge 0$. \"$\\Leftarrow$\" (if $a > 0$ then u.c.): $|f'(x)| = \\frac{1}{x} < \\frac{1}{a}$, a bounded derivative, so u.c."
  ],
  9: [
    "\"$\\Rightarrow$\" (if u.c. then $a > 0$), by contradiction (\"by absurdity\"). The first line should read \"we assume $f$ is u.c. and prove $a > 0$\". Suppose $a \\le 0$; since $a \\ge 0$, $a = 0$, so the domain is $(0,\\infty)$.",
    "Sequences $x_n = \\frac{1}{n}$, $y_n = \\frac{2}{n}$: $x_n - y_n = -\\frac{1}{n} \\to 0$, but $\\ln x_n - \\ln y_n = \\ln\\frac{x_n}{y_n} = \\ln\\frac{1}{2} \\ne 0$ for every $n$.",
    "So $\\ln$ is not u.c. on $(0,\\infty)$, contradicting the assumption.",
    "Tip: for $\\ln$, choose sequences with a **constant ratio** $\\frac{x_n}{y_n}$; for $\\frac{1}{x}$, choose sequences whose reciprocals differ by a constant."
  ],
  10: [
    "End of Exercise 4: $a > 0$.",
    "The next exercise is numbered 4 again in the notes (it is the fifth one). $f(x) = \\sin\\frac{1}{x}$ on the bounded interval $(0, \\frac{2}{\\pi})$.",
    "! **Extension theorem**: if $f$ is u.c. on a bounded open interval $(a,b)$, it extends to a continuous function $\\tilde{f}$ on $[a,b]$. In particular the one-sided limits at $a$ and $b$ exist and are finite.",
    "Method: assume u.c., extend, and get that $\\lim_{x\\to 0^+} \\sin\\frac{1}{x}$ must exist. Then show it does not. (The notes write $\\tilde{f}|_{[0,\\frac{2}{\\pi}]} = f$; the restriction is to the open interval $(0, \\frac{2}{\\pi})$.)"
  ],
  11: [
    "**Two-sequence method for a limit that does not exist**: find $x_n \\to 0$ and $y_n \\to 0$ with $f(x_n)$ and $f(y_n)$ tending to different values.",
    "$\\frac{1}{x_n} = 2n\\pi$ gives $\\sin = 0$; $\\frac{1}{y_n} = 2n\\pi + \\frac{\\pi}{2}$ gives $\\sin = 1$. Both sequences tend to 0, so the limit of $\\sin\\frac{1}{x}$ at $0^+$ does not exist. Contradiction, so $f$ is not u.c.",
    "You could also apply the sequential criterion directly to the same $x_n, y_n$: $x_n - y_n \\to 0$ but $f(x_n) - f(y_n) = -1$.",
    "The notes write \"$x > \\infty$\" under one limit; it is $x > 0$."
  ],
  12: [
    "Exercise 5, a theory exercise in general metric spaces $(X, d_1)$, $(Y, d_2)$.",
    "! A sequence is **Cauchy** if its terms get arbitrarily close to each other: $\\forall \\varepsilon > 0\\ \\exists n_\\varepsilon$ with $d(x_n, x_m) < \\varepsilon$ for all $n, m \\ge n_\\varepsilon$.",
    "Method (as in Seminar 5): write out the hypotheses as $\\varepsilon$-statements, label them (1) u.c. and (2) Cauchy, then write the goal."
  ],
  13: [
    "Goal: for every $\\varepsilon$ find a rank $n_\\varepsilon^2$ after which $d_2(f(x_n), f(x_m)) < \\varepsilon$.",
    "Strategy: work backwards. To get images closer than $\\varepsilon$, (1) says it is enough to have the points closer than $\\delta_\\varepsilon$. This is labelled (3)."
  ],
  14: [
    "Now use (2) with $\\delta_\\varepsilon$ in the role of $\\varepsilon$ (allowed, since (2) holds for every positive number): after rank $n_{\\delta_\\varepsilon}^1$ the terms are closer than $\\delta_\\varepsilon$. This is (4).",
    "Choose $n_\\varepsilon^2 = n_{\\delta_\\varepsilon}^1$. For $n, m$ past it: $d_1(x_n, x_m) < \\delta_\\varepsilon$ by (4) (the notes say \"by (3)\"; it is (4)), so $d_2(f(x_n), f(x_m)) < \\varepsilon$ by (3).",
    "! Uniformly continuous functions map Cauchy sequences to Cauchy sequences. (Plain continuity is not enough: $\\frac{1}{x}$ on $(0,1)$ maps the Cauchy sequence $\\frac{1}{n}$ to $n$, which is not Cauchy.)"
  ],
  15: [
    "Conclusion of Exercise 5: $(f(x_n))_n$ is Cauchy in $(Y, d_2)$. The rest of the page is blank."
  ]
},
s8: {
  1: [
    "Seminar 8: **sequences of functions** $f_n$ and two ways they can converge.",
    "! **Pointwise convergence** ($f_n \\xrightarrow{p} f$): for each fixed $x$, the number sequence $f_n(x) \\to f(x)$. **Uniform convergence** ($f_n \\xrightarrow{u} f$): $\\sup_{x} |f_n(x) - f(x)| \\to 0$, i.e. the largest gap over the whole domain goes to 0.",
    "! Method for every exercise: (1) P.C.: fix $x$, compute $\\lim_{n\\to\\infty} f_n(x)$; this gives the candidate $f$. (2) U.C.: compute (or bound) $M_n = \\sup_x |f_n(x) - f(x)|$ and check whether $M_n \\to 0$.",
    "a) Fix $x \\ge 0$: the numerator stays $x$, the denominator $x + n \\to \\infty$, so $f_n(x) \\to 0$. Example: $f_n(5) = \\frac{5}{5+n}$: $\\frac{5}{6}, \\frac{5}{7}, \\dots \\to 0$."
  ],
  2: [
    "U.C. for a): to show the sup does **not** go to 0 it is enough to find one point per $n$ where the gap is large. Choose $x = n$ (it moves with $n$): $f_n(n) = \\frac{n}{2n} = \\frac{1}{2}$. So $M_n \\ge \\frac{1}{2}$ for every $n$ and there is no uniform convergence.",
    "! To disprove uniform convergence: find points $x_n$ in the domain with $|f_n(x_n) - f(x_n)| \\ge c > 0$ for all $n$.",
    "b) Same formula, but on the bounded interval $[2,3]$. Pointwise limit is again $f = 0$. Now the domain cannot run off to infinity, which changes the answer for uniform convergence."
  ],
  3: [
    "To compute the sup exactly, study monotonicity with the derivative (quotient rule $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$): $f_n'(x) = \\frac{n}{(x+n)^2} > 0$, so $f_n$ is increasing on $[2,3]$ and its maximum is at the right end: $f_n(3) = \\frac{3}{3+n}$.",
    "$M_n = \\frac{3}{3+n} \\to 0$, so $f_n \\xrightarrow{u} 0$ on $[2,3]$.",
    "! Method for the sup: if $f_n - f$ has constant sign, study it with a derivative and a **monotonicity table**; the sup is at an endpoint or at a critical point (or a limit at $\\infty$).",
    "\"s.t. $\\nearrow$\" in the notes means \"strictly increasing\"."
  ],
  4: [
    "End of b): uniform convergence on $[2,3]$, while a) failed on $[0,\\infty)$.",
    "c) $f_n(x) = \\sqrt{x^2 + \\frac{1}{n}}$. Pointwise: $\\frac{1}{n} \\to 0$ and the square root is continuous, so $f_n(x) \\to \\sqrt{x^2} = |x| = x$ (since $x \\ge 0$).",
    "U.C.: the difference $\\sqrt{x^2 + \\frac{1}{n}} - x$ is simplified by **multiplying by the conjugate** $\\sqrt{x^2 + \\frac{1}{n}} + x$: $(\\sqrt{A} - B)(\\sqrt{A} + B) = A - B^2$. The result is $\\frac{1}{n(\\sqrt{x^2 + 1/n} + x)}$.",
    "The denominator grows with $x$, so the fraction is largest at $x = 0$."
  ],
  5: [
    "At $x = 0$: $M_n = \\frac{1}{n \\cdot \\frac{1}{\\sqrt{n}}} = \\frac{1}{\\sqrt{n}} \\to 0$. So $f_n \\xrightarrow{u} f(x) = x$ on $[0,\\infty)$. Check: $n = 100$ gives $M_{100} = 0.1$.",
    "! Conjugate trick: $\\sqrt{a} - \\sqrt{b} = \\frac{a - b}{\\sqrt{a} + \\sqrt{b}}$. Very common in limits and sup computations.",
    "d) $f_n(x) = \\frac{n}{n+x}$: for fixed $x$, $f_n(x) \\to 1$, so $f = 1$. The difference is $|f_n(x) - 1| = \\frac{x}{n+x}$."
  ],
  6: [
    "$g_n(x) = \\frac{x}{n+x}$ is increasing (the derivative is $\\frac{n}{(n+x)^2}$; the notes write $\\frac{n}{n+x^2}$, a slip in the denominator, but the sign $\\ge 0$ is right). On $[0,\\infty)$ it tends to 1 as $x \\to \\infty$, so $\\sup g_n = 1$ for every $n$: not uniform.",
    "e) $f_n(x) = x^n$ on $[0,1]$: for $0 \\le x < 1$, $x^n \\to 0$ (e.g. $0.9^{50} \\approx 0.005$); at $x = 1$, $1^n = 1$. The notes fix $x \\in (0,1]$; $x = 0$ also gives 0."
  ],
  7: [
    "The limit $f$ jumps from 0 to 1 at $x = 1$, so it is not continuous, while every $f_n = x^n$ is continuous.",
    "! **Theorem**: a uniform limit of continuous functions is continuous. Contrapositive (used here): if all $f_n$ are continuous and the pointwise limit is not, the convergence is not uniform.",
    "f) Rewrite $\\frac{(1+x)^n}{e^{2nx}} = \\left(\\frac{1+x}{e^{2x}}\\right)^n = g(x)^n$. Idea: if $0 < g(x) < 1$ then $g(x)^n \\to 0$ (a geometric sequence $q^n$ with $|q| < 1$)."
  ],
  8: [
    "Show $g(x) < 1$, i.e. $1 + x < e^{2x}$, by studying $h(x) = e^{2x} - x - 1$: $h'(x) = 2e^{2x} - 1 > 0$, so $h$ is increasing and its minimum is $h(\\frac{1}{2}) = e - \\frac{3}{2} \\approx 1.22 > 0$. (The notes write the domain of $h$ as $[\\frac{1}{2}, 2]$; it should be $[\\frac{1}{2}, 1]$.)",
    "! Method to prove an inequality $A(x) < B(x)$ on an interval: study $h = B - A$ with its derivative and show its minimum is positive.",
    "So $0 < g(x) < 1$ and $f_n(x) = g(x)^n \\to 0$ for every $x$: pointwise limit $f = 0$."
  ],
  9: [
    "The uniform part of f) was skipped in the notes (\"I was at the table\": the note-taker was solving at the board). It works like this: $g'(x) = \\frac{e^{2x} - 2(1+x)e^{2x}}{e^{4x}} = -\\frac{1 + 2x}{e^{2x}} < 0$, so $g$ is decreasing and its max is $g(\\frac{1}{2}) = \\frac{3}{2e} \\approx 0.55$. Then $M_n = \\left(\\frac{3}{2e}\\right)^n \\to 0$: **uniform** convergence.",
    "g) $(\\cos x)^n$ on $[\\frac{1}{2}, \\frac{\\pi}{2}]$: here $0 \\le \\cos x \\le \\cos\\frac{1}{2} \\approx 0.878 < 1$, so $(\\cos x)^n \\to 0$ for each $x$."
  ],
  10: [
    "The notes prove uniform convergence with a theorem instead of computing the sup.",
    "! **Pólya's theorem**: if $f_n \\xrightarrow{p} f$ on a closed bounded interval $[a,b]$, $f$ is continuous, and each $f_n$ is monotone (in $x$), then $f_n \\xrightarrow{u} f$.",
    "Checks: I) $[\\frac{1}{2}, \\frac{\\pi}{2}]$ is closed and bounded; II) $f = 0$ is continuous; III) pointwise convergence (previous page); IV) $\\cos$ is decreasing with values in $[0,1)$, and $t \\mapsto t^n$ is increasing for $t \\ge 0$, so $(\\cos x)^n$ is decreasing.",
    "Direct check, same result: $\\sup |f_n| = (\\cos\\frac{1}{2})^n \\approx 0.878^n \\to 0$.",
    "Related: **Dini's theorem** (monotone in $n$, continuous $f_n$ and $f$, compact domain $\\Rightarrow$ uniform) would also apply here, since $(\\cos x)^n$ decreases in $n$."
  ],
  11: [
    "Exercise 2 studies $f_n$ and also the derivatives $f_n'$.",
    "Pointwise for $f_n = \\frac{\\cos nx}{n}$: the numerator is trapped in $[-1,1]$, so $f_n(x)$ is trapped between $-\\frac{1}{n}$ and $\\frac{1}{n}$, both $\\to 0$.",
    "! **Squeeze (sandwich) criterion**: if $a_n \\le b_n \\le c_n$ and $a_n, c_n \\to L$, then $b_n \\to L$.",
    "The notes write $x \\in [0, \\frac{\\pi}{2}]$ in one line; the domain is $[0, \\pi]$."
  ],
  12: [
    "The \"u\" over the first arrow on this page should be \"p\": this line concludes the pointwise part.",
    "Uniform: the bound $\\frac{1}{n}$ does not depend on $x$, so $M_n \\le \\frac{1}{n} \\to 0$ and $f_n \\xrightarrow{u} 0$.",
    "! If $|f_n(x) - f(x)| \\le a_n$ for all $x$, with $a_n \\to 0$ independent of $x$, the convergence is uniform.",
    "Derivatives (chain rule): $(\\cos nx)' = -n \\sin nx$, so $f_n'(x) = -\\sin nx$."
  ],
  13: [
    "$(-\\sin nx)$ does not converge at $x = \\frac{\\pi}{2}$: along $n = 4k$ the values are $0$, along $n = 4k+1$ they are $-1$. Two subsequences with different limits, so the sequence diverges.",
    "! Two **subsequences** with different limits $\\Rightarrow$ the sequence has no limit. No pointwise convergence $\\Rightarrow$ no uniform convergence.",
    "Lesson: $f_n \\xrightarrow{u} f$ does **not** imply $f_n' \\to f'$. Derivatives can oscillate wildly even when the functions flatten out.",
    "Homework b), solution sketch ($\\text{arctg}$ = $\\arctan$, values in $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$): $|f_n(x)| \\le \\frac{\\pi}{2n} \\to 0$, so $f_n \\xrightarrow{u} 0$ on $\\mathbb{R}$. $f_n'(x) = \\frac{1}{1 + n^2x^2}$ tends to 0 for $x \\ne 0$ and to 1 at $x = 0$; the limit is discontinuous, so $(f_n')$ converges pointwise but not uniformly."
  ]
},
});
