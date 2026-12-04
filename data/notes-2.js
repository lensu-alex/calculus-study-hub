// Plain-language explanations for courses 3 and 4 (writer 2).
// Lines: "text" paragraph, "- " bullet, "! " remember box. Math in $...$ (backslashes doubled).
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c3: {
  1: [
    "Course 3 starts **topology**: a way to talk about \"open sets\", \"closeness\" and limits without using distances.",
    "Notation: $X \\neq \\emptyset$ means $X$ is not the empty set. $\\mathcal{P}(X)$ is the **power set** of $X$, the set of all subsets of $X$ (\"$\\overset{def}{=}$\" means \"is defined as\"). $\\forall$ reads \"for all\". The notes write $\\subset$ for \"is a subset of\" (equality allowed).",
    "A **topology** $\\tau$ (Greek letter tau) on $X$ is a family of subsets of $X$ such that:",
    "- a) $\\emptyset$ and $X$ belong to $\\tau$;",
    "- b) the intersection of **two** (so of finitely many) members is a member;",
    "- c) the union of **any** family $(D_i)_{i \\in I}$ of members (finite or infinite, $I$ is any index set) is a member.",
    "! Topology on $X$: $\\tau \\subseteq \\mathcal{P}(X)$ with $\\emptyset, X \\in \\tau$, closed under finite intersections and arbitrary unions. The pair $(X,\\tau)$ is a **topological space**."
  ],
  2: [
    "Three examples of topologies.",
    "- 1) $\\tau = \\mathcal{P}(X)$, every subset is a member: the **discrete topology**. All three rules hold trivially.",
    "- 2) $\\tau = \\{\\emptyset, X\\}$, only the two forced members: the **trivial (indiscrete) topology**.",
    "- 3) On $\\mathbb{R}$: $\\emptyset$, $\\mathbb{R}$ and all half-lines $(-\\infty, a)$. The justification checks rules a), b), c) one by one.",
    "For rule b) it first handles the easy cases: if one set is $\\emptyset$ the intersection is $\\emptyset$; if one set is $\\mathbb{R}$ the intersection is the other set. Both are in $\\tau$.",
    "! To show a family is a topology, check the three axioms separately and split into cases (empty set, whole space, the \"typical\" sets)."
  ],
  3: [
    "Continues example 3 from the previous page.",
    "- Two half-lines: $(-\\infty,a_1) \\cap (-\\infty,a_2) = (-\\infty, \\min(a_1,a_2))$, again a half-line. E.g. $(-\\infty,3) \\cap (-\\infty,5) = (-\\infty,3)$.",
    "- Unions ($\\exists$ reads \"there exists\", s.t. = \"such that\"): if some $D_{i_0} = \\mathbb{R}$, the union is $\\mathbb{R}$; if all are empty, the union is $\\emptyset$.",
    "- Otherwise the union of half-lines $(-\\infty,a_i)$ is $(-\\infty, \\sup a_i)$, where $\\sup$ is the least upper bound. E.g. $\\bigcup_{n \\geq 1} (-\\infty, 1 - \\frac{1}{n}) = (-\\infty, 1)$.",
    "The notes skip two small cases: if the $a_i$ are unbounded above, $\\sup a_i = +\\infty$ and the union is $\\mathbb{R}$ (still in $\\tau$); and empty members of the family can simply be ignored."
  ],
  4: [
    "The basic vocabulary of a topological space $(X,\\tau)$.",
    "- **Open set**: a member of $\\tau$.",
    "- **Closed set**: its complement $\\complement F = X \\setminus F$ (everything in $X$ not in $F$) is open. Closed is NOT the opposite of open: $\\emptyset$ and $X$ are both open and closed.",
    "- **Compact set**: every cover of $K$ by open sets has a finite subcover. ($K \\subset \\bigcup_{i \\in I} D_i$; the notes forgot the $\\subset$ in the first union.)",
    "- **Neighbourhood** of $x$: a set $V$ that contains some open set $D$ with $x \\in D$.",
    "! $F$ closed $\\iff X \\setminus F$ open. $V$ is a neighbourhood of $x$ $\\iff \\exists D \\in \\tau$ with $x \\in D \\subset V$."
  ],
  5: [
    "$\\mathcal{V}_x$ is the set of **all neighbourhoods of $x$**.",
    "\"Topological analysis\" of a set $A$ means sorting the points of $X$ by how they sit relative to $A$. First two kinds:",
    "- **Interior point**: $A$ itself is a neighbourhood of $x$, i.e. some open set around $x$ fits inside $A$.",
    "- **Adherent point**: every neighbourhood of $x$ meets $A$.",
    "The notes write $V \\cap A = \\emptyset$ for adherent points; it should be $V \\cap A \\neq \\emptyset$ (every neighbourhood **does** meet $A$). The later proofs use $\\neq \\emptyset$.",
    "! $x$ interior to $A$: $A \\in \\mathcal{V}_x$. $x$ adherent to $A$: $\\forall V \\in \\mathcal{V}_x,\\ V \\cap A \\neq \\emptyset$."
  ],
  6: [
    "Three more kinds of points (continuing the definition):",
    "- **Accumulation point** (limit / cluster point): every neighbourhood of $x$ meets $A$ at a point **other than $x$** itself.",
    "- **Boundary point**: adherent but not interior (every neighbourhood touches $A$, but no neighbourhood fits inside $A$).",
    "- **Isolated point**: adherent but not accumulation. In practice: $x \\in A$ and some neighbourhood of $x$ meets $A$ only in $x$.",
    "Example in $\\mathbb{R}$ with $A = [0,1] \\cup \\{5\\}$: $0.5$ is interior, $0$ and $1$ are boundary and accumulation points, $5$ is isolated (and also a boundary point).",
    "! Boundary = adherent and not interior. Isolated = adherent and not accumulation."
  ],
  7: [
    "Names and symbols for the five sets of points:",
    "- $\\mathring{A}$: the **interior** (interior points).",
    "- $\\overline{A}$: the **closure** or adherence (adherent points).",
    "- $A'$: the **derived set** (accumulation points).",
    "- $\\operatorname{Fr}(A) = \\partial A$: the **boundary** (Romanian \"frontiera\").",
    "- $\\operatorname{Iso}(A) = {}'A$: the **isolated points**.",
    "! $\\mathring{A}$ interior, $\\overline{A}$ closure, $A'$ derived set, $\\partial A$ boundary, $\\operatorname{Iso}(A)$ isolated points."
  ],
  8: [
    "Limits of sequences, now with neighbourhoods instead of $\\varepsilon$.",
    "$l$ is a limit of $(x_n)_n$ if for **every** neighbourhood $V$ of $l$, from some index $n_V$ on, all terms lie in $V$. In words: the sequence eventually enters and stays in every neighbourhood of $l$.",
    "In $\\mathbb{R}$ with the usual open sets this is the familiar definition: take $V = (l - \\varepsilon, l + \\varepsilon)$.",
    "The observation only says that \"with respect to $\\tau$\" and \"in $(X,\\tau)$\" mean the same thing.",
    "! $\\lim x_n \\overset{\\tau}{=} l \\iff \\forall V \\in \\mathcal{V}_l,\\ \\exists n_V \\in \\mathbb{N},\\ \\forall n \\geq n_V:\\ x_n \\in V$."
  ],
  9: [
    "Example: in the trivial topology $\\{\\emptyset, X\\}$ (the notes write $X = \\emptyset$, it should be $X \\neq \\emptyset$) the only neighbourhood of any point is $X$. Every sequence is always in $X$, so **every** point is a limit of **every** sequence.",
    "So in a general topological space limits need not be unique.",
    "The fix is the **Hausdorff** (separated) property: any two **distinct** points $x \\neq y$ have disjoint neighbourhoods $U$, $V$ ($U \\cap V = \\emptyset$). The notes omit \"$x \\neq y$\"; without it the condition fails for $x = y$.",
    "! $(X,\\tau)$ is Hausdorff if $\\forall x \\neq y,\\ \\exists U \\in \\mathcal{V}_x, V \\in \\mathcal{V}_y$ with $U \\cap V = \\emptyset$."
  ],
  10: [
    "The proposition as written (\"in any topological space every sequence has at most one limit\") is false, the previous page just showed a counterexample. It should say: **in any Hausdorff space** a sequence has at most one limit.",
    "Why: if $l_1 \\neq l_2$ were both limits, take disjoint neighbourhoods $U$ of $l_1$ and $V$ of $l_2$; far enough, $x_n$ would be in both, impossible.",
    "Properties of the interior:",
    "- 1) $\\mathring{A} \\subset A$: an interior point has an open $D$ with $x \\in D \\subset A$, so $x \\in A$.",
    "- 2) $\\mathring{A}$ is the union of all open sets contained in $A$. Proof of \"$\\subset$\": an interior point lies in some open $D \\subset A$, so it lies in that union."
  ],
  11: [
    "Continues property 2: the reverse inclusion \"$\\supset$\". If $x$ is in some open $D \\subset A$, then $A$ is a neighbourhood of $x$, so $x$ is interior.",
    "- 3) $\\mathring{A}$ is open, because it is a union of open sets (axiom c).",
    "! $\\mathring{A} = \\bigcup_{D \\in \\tau,\\ D \\subset A} D$ is the **largest open set contained in $A$**.",
    "Example in $\\mathbb{R}$: the interior of $[0,1]$ is $(0,1)$."
  ],
  12: [
    "- 4) $A$ is open $\\iff A = \\mathring{A}$ ($\\iff$ reads \"if and only if\"). \"$\\Leftarrow$\": $\\mathring{A}$ is open and equals $A$. \"$\\Rightarrow$\": $A$ is an open set inside $A$, and $\\mathring{A}$ is the largest such, so $A \\subset \\mathring{A}$; with property 1 we get equality.",
    "- 5) Monotone: $A \\subset B \\Rightarrow \\mathring{A} \\subset \\mathring{B}$ (left as exercise). Hint: $\\mathring{A}$ is open and $\\mathring{A} \\subset A \\subset B$, so it is inside the largest open subset of $B$.",
    "! $A$ open $\\iff A = \\mathring{A}$."
  ],
  13: [
    "- 6 i) $\\mathring{A} \\cap \\mathring{B} = (A \\cap B)^\\circ$ (interior of the intersection).",
    "- 6 ii) The notes write $\\mathring{A} \\cup \\mathring{B} = (A \\cup B)^\\circ$, but only $\\mathring{A} \\cup \\mathring{B} \\subset (A \\cup B)^\\circ$ holds; the observation right below says the inclusion can be strict. Example: $A = [0,1]$, $B = [1,2]$: $\\mathring{A} \\cup \\mathring{B} = (0,1) \\cup (1,2)$ misses $1$, but $(A\\cup B)^\\circ = (0,2)$.",
    "Properties of the closure. 1) $A \\subset \\overline{A}$: if $x \\in A$, every neighbourhood of $x$ contains $x$, so it meets $A$.",
    "! Interior: $(A\\cap B)^\\circ = \\mathring{A} \\cap \\mathring{B}$, but $(A \\cup B)^\\circ \\supseteq \\mathring{A} \\cup \\mathring{B}$ (can be strict)."
  ],
  14: [
    "- 2) $\\overline{A}$ is the intersection of all closed sets $F$ that contain $A$. This page proves \"$\\subset$\" by contradiction (\"by absurdity\").",
    "Idea: suppose $x \\in \\overline{A}$ but $x \\notin F$ for some closed $F \\supset A$. Then $\\complement F$ is open and contains $x$, so it is a neighbourhood of $x$. Since $x$ is adherent, $\\complement F$ meets $A$. But $A \\subset F$, so $A$ cannot meet $\\complement F$. Contradiction."
  ],
  15: [
    "Continues property 2: the inclusion \"$\\supset$\", again by contradiction.",
    "Suppose $x$ lies in every closed $F \\supset A$, but $x \\notin \\overline{A}$. Then some neighbourhood $V_0$, hence some open $D_0 \\ni x$, misses $A$. So $A \\subset \\complement D_0$, and $\\complement D_0$ is closed. Then $x$ must be in $\\complement D_0$, contradicting $x \\in D_0$.",
    "! $\\overline{A} = \\bigcap_{F \\text{ closed},\\ F \\supseteq A} F$."
  ],
  16: [
    "- 3) $\\overline{A}$ is closed: its complement is (De Morgan: complement of an intersection = union of complements) a union of open sets, so open.",
    "! $\\overline{A}$ is the **smallest closed set containing $A$** (mirror image of the interior).",
    "- 4) $A$ closed $\\iff A = \\overline{A}$. \"$\\Leftarrow$\" is immediate since $\\overline{A}$ is closed. Example: $\\overline{(0,1)} = [0,1] \\neq (0,1)$, so $(0,1)$ is not closed."
  ],
  17: [
    "Finishes property 4 \"$\\Rightarrow$\": $A$ is a closed set containing $A$, and $\\overline{A}$ is the smallest such, so $\\overline{A} \\subset A$; with $A \\subset \\overline{A}$ we get equality. (The notes write \"$A \\supset A$\" as the reason $A$ contains itself.)",
    "- 5) $A \\subset B \\Rightarrow \\overline{A} \\subset \\overline{B}$ (exercise: $\\overline{B}$ is closed and contains $A$).",
    "- 6 i) $\\overline{A} \\cup \\overline{B} = \\overline{A \\cup B}$.",
    "- 6 ii) The notes write $\\overline{A} \\cap \\overline{B} = \\overline{A \\cap B}$; only $\\overline{A \\cap B} \\subset \\overline{A} \\cap \\overline{B}$ holds (next page says it can be strict). Example: $A = (0,1)$, $B = (1,2)$: $\\overline{A \\cap B} = \\emptyset$ but $\\overline{A} \\cap \\overline{B} = \\{1\\}$.",
    "! $\\overline{A \\cup B} = \\overline{A} \\cup \\overline{B}$, but $\\overline{A \\cap B} \\subseteq \\overline{A} \\cap \\overline{B}$ (can be strict)."
  ],
  18: [
    "The observation confirms 6 ii) is only an inclusion.",
    "Duality between interior and closure ($\\complement$ = complement in $X$):",
    "- $\\complement \\overline{A} = (\\complement A)^\\circ$: the points NOT in the closure are exactly the interior points of the complement.",
    "- $\\complement \\mathring{A} = \\overline{\\complement A}$.",
    "Check in $\\mathbb{R}$ with $A = [0,1]$: $\\complement \\overline{A} = (-\\infty,0) \\cup (1,\\infty)$, which is the interior of $\\complement A = (-\\infty,0) \\cup (1,\\infty)$. ✓",
    "! $X \\setminus \\overline{A} = (X \\setminus A)^\\circ$ and $X \\setminus \\mathring{A} = \\overline{X \\setminus A}$."
  ]
},
c4: {
  1: [
    "Course 4 starts with properties of the **derived set** $A'$ (accumulation points), in a topological space $(X,\\tau)$.",
    "- 1) $A' \\subset \\overline{A}$: if every neighbourhood meets $A$ at a point other than $x$, then in particular every neighbourhood meets $A$.",
    "! Every accumulation point is an adherent point: $A' \\subseteq \\overline{A}$."
  ],
  2: [
    "- 2) $\\overline{A} = A \\cup A'$.",
    "\"$\\supset$\": both $A$ and $A'$ lie in $\\overline{A}$.",
    "\"$\\subset$\": take $x \\in \\overline{A}$. If $x \\in A$, done. If $x \\notin A$, every neighbourhood meets $A$, and since $x \\notin A$ the meeting point is not $x$, so $x \\in A'$. (The notes write \"$V \\cap \\neq \\emptyset$\", meaning $V \\cap A \\neq \\emptyset$.)",
    "Example: $A = \\{\\frac{1}{n} \\mid n \\geq 1\\}$ in $\\mathbb{R}$: $A' = \\{0\\}$, so $\\overline{A} = A \\cup \\{0\\}$.",
    "! $\\overline{A} = A \\cup A'$."
  ],
  3: [
    "Now **metric spaces**: sets with a distance.",
    "$X \\times X$ is the set of pairs $(x,y)$. A **metric** $d$ gives each pair a real number and must satisfy:",
    "- 1) $d(x,y) \\geq 0$ (non-negative);",
    "- 2) $d(x,y) = 0 \\iff x = y$;",
    "- 3) $d(x,y) = d(y,x)$ (symmetric);",
    "- 4) $d(x,z) \\leq d(x,y) + d(y,z)$, the **triangle inequality** (a detour through $y$ is never shorter).",
    "! Metric: $d \\geq 0$, $d(x,y)=0 \\iff x=y$, symmetry, triangle inequality. $(X,d)$ is a **metric space**."
  ],
  4: [
    "Examples of metrics:",
    "- 1) The **discrete metric**: distance $0$ to yourself, $1$ to anyone else. Works on any set.",
    "- 2) On $\\mathbb{R}$: $d(x,y) = |x - y|$, the usual distance. E.g. $d(-2, 3) = 5$.",
    "- 3) On $\\mathbb{R}^n$ ($n \\in \\mathbb{N}^{\\ast}$ means $n \\geq 1$): $d_1(x,y) = \\sum |x_i - y_i|$, the \"taxicab\" or \"Manhattan\" distance. E.g. $d_1((1,2),(4,6)) = 3 + 4 = 7$.",
    "The notes write $X = \\mathbb{R}^{\\ast}$ in example 3; it should be $X = \\mathbb{R}^n$. They also write points as sets $\\{x_1, \\dots, x_n\\}$; they are ordered tuples $(x_1, \\dots, x_n)$."
  ],
  5: [
    "- 4) $d_2(x,y) = \\sqrt{\\sum (x_i - y_i)^2}$, the **Euclidean** (straight-line) distance. E.g. $d_2((1,2),(4,6)) = \\sqrt{9 + 16} = 5$.",
    "- 5) $d_\\infty(x,y) = \\max_i |x_i - y_i|$, the **max** (Chebyshev) distance. $i = \\overline{1,n}$ means $i = 1, 2, \\dots, n$. E.g. $d_\\infty((1,2),(4,6)) = \\max(3,4) = 4$.",
    "Always $d_\\infty \\leq d_2 \\leq d_1$ (here $4 \\leq 5 \\leq 7$).",
    "! On $\\mathbb{R}^n$: $d_1 = \\sum |x_i - y_i|$, $d_2 = \\sqrt{\\sum (x_i-y_i)^2}$ (Euclidean), $d_\\infty = \\max |x_i - y_i|$."
  ],
  6: [
    "When it is clear, the Euclidean metric $d_2$ is just written $d$.",
    "- **Open ball** $B(x,r)$: points at distance **strictly less** than $r$ from $x$.",
    "- **Closed ball** $B[x,r]$: points at distance $\\leq r$.",
    "In $\\mathbb{R}^2$ with $d_2$ these are discs (without / with the circle); with $d_\\infty$ they are squares.",
    "**Theorem**: the sets $A$ such that every point of $A$ has a small ball around it inside $A$ (plus $\\emptyset$) form a topology $\\tau_d$.",
    "! $\\tau_d = \\{A \\subseteq X \\mid \\forall x \\in A,\\ \\exists r > 0:\\ B(x,r) \\subseteq A\\}$ (this already contains $\\emptyset$)."
  ],
  7: [
    "Proof of the theorem: check the three axioms of a topology.",
    "- 1) $\\emptyset \\in \\tau_d$ by definition. $X \\in \\tau_d$ because every ball is a subset of $X$. (The notes write \"we want to prove $x \\in \\tau_d$\"; they mean $X$.)",
    "- 2) Intersection: if it is empty we are done. Otherwise take $x$ in both. Since $D_1$ is in $\\tau_d$, some ball $B(x,r_1)$ fits in $D_1$. (Continued on next page.)"
  ],
  8: [
    "Continues the intersection step: similarly $B(x,r_2) \\subset D_2$. Take the **smaller radius** $r = \\min\\{r_1,r_2\\}$: the ball $B(x,r)$ fits in both balls, so in $D_1 \\cap D_2$.",
    "The picture shows this in $\\mathbb{R}^2$: two overlapping discs $D_1$, $D_2$, a point $x$ in the overlap, and the smaller ball around $x$ that fits inside both.",
    "! Standard trick: to fit inside two sets, take the minimum of the two radii."
  ],
  9: [
    "- 3) Union: take $x$ in the union, so $x$ is in some $D_{i_0}$. A ball around $x$ fits in $D_{i_0}$, hence in the whole union. (The notes skip writing \"let $x \\in \\bigcup D_i$\" and write $\\bigcup D_{i_0}$ instead of $\\bigcup D_i$ at the end.)",
    "All three axioms hold, so $(X,\\tau_d)$ is a topological space.",
    "Note: for unions no minimum is needed, one ball for one member is enough. For infinitely many intersections the trick would fail (the minimum of infinitely many radii could be $0$), which is why axiom b) only asks for finite intersections."
  ],
  10: [
    "$\\tau_d$ is the **topology induced by the metric $d$**. So every metric space is automatically a topological space, and all words from Course 3 (open, closed, compact, neighbourhood, interior, closure …) make sense in it.",
    "Open set in a metric space = a set where every point has a little ball around it inside the set. Example: $(0,1)$ in $\\mathbb{R}$ is open; $[0,1)$ is not, because no ball around $0$ fits inside.",
    "The limit definition starts here and continues on the next page."
  ],
  11: [
    "A limit with respect to $d$ is just a limit with respect to the induced topology $\\tau_d$.",
    "**Proposition**: every metric space is Hausdorff. Reason: for $x \\neq y$ let $r = d(x,y)/2 > 0$; then $B(x,r)$ and $B(y,r)$ are disjoint (by the triangle inequality).",
    "Hence (by the Course 3 proposition for Hausdorff spaces) limits in a metric space are **unique**.",
    "! Metric spaces are Hausdorff, so a sequence has at most one limit."
  ],
  12: [
    "The practical form of convergence: $x_n \\to l$ in $(X,d)$ $\\iff$ $d(x_n, l) \\to 0$ as real numbers. Example: in $\\mathbb{R}^2$, $x_n = (\\frac{1}{n}, 2)$ tends to $(0,2)$ because $d_2(x_n,(0,2)) = \\frac{1}{n} \\to 0$.",
    "In a metric space the five kinds of points can be described with balls instead of neighbourhoods:",
    "- interior: some ball around $x$ fits in $A$;",
    "- adherent: every ball around $x$ meets $A$;",
    "- accumulation: every ball meets $A$ at a point other than $x$;",
    "- boundary: $\\operatorname{Fr}(A) = \\overline{A} \\setminus \\mathring{A}$; isolated: $\\operatorname{Iso}(A) = \\overline{A} \\setminus A'$ (which equals $A \\setminus A'$).",
    "! $\\lim x_n \\overset{d}{=} l \\iff \\lim d(x_n,l) = 0$. Replace \"every neighbourhood\" by \"every ball $B(x,r)$\"."
  ],
  13: [
    "Characterisation with sequences:",
    "- $x \\in \\overline{A}$ $\\iff$ some sequence of points **of $A$** converges to $x$.",
    "- $x \\in A'$ $\\iff$ some sequence of points of $A$ **different from $x$** converges to $x$.",
    "Example: $0 \\in \\overline{(0,1)}$ because $\\frac{1}{n} \\to 0$ and $\\frac{1}{n} \\in (0,1)$.",
    "Then the line $\\mathbb{R}$ with $d(x,y) = |x - y|$: the open ball is the open interval $B(x,r) = (x - r, x + r)$. E.g. $B(2, 0.5) = (1.5, 2.5)$. (In the second to last step the notes write $x - y < y$; it should be $x - r < y$.)",
    "! In a metric space: $x \\in \\overline{A} \\iff \\exists (x_n) \\subset A,\\ x_n \\to x$."
  ],
  14: [
    "The closed ball in $\\mathbb{R}$ is the closed interval $[x - r, x + r]$.",
    "- Open intervals $(-\\infty,a)$, $(a,\\infty)$, $(a,b)$ are open sets.",
    "- Closed intervals $(-\\infty,a]$, $[a,\\infty)$, $[a,b]$ are closed sets.",
    "- Half-open $[a,b)$ is neither open nor closed.",
    "**Exercise**: do the topological analysis of a set $A \\subset \\mathbb{R}$, i.e. find $\\mathring{A}$, $\\overline{A}$, $A'$, $\\operatorname{Fr}(A)$, $\\operatorname{Iso}(A)$.",
    "! Method: first find $\\mathring{A}$, $\\overline{A}$ and $A'$ with balls (intervals); then $\\operatorname{Fr}(A) = \\overline{A} \\setminus \\mathring{A}$ and $\\operatorname{Iso}(A) = \\overline{A} \\setminus A'$."
  ],
  15: [
    "Exercise a): $A = \\mathbb{Q}$ (the rationals).",
    "- Interior: every interval $(x - r, x + r)$ contains irrational numbers, so no interval fits inside $\\mathbb{Q}$. Hence $\\mathring{\\mathbb{Q}} = \\emptyset$.",
    "- Closure: every interval $(x - r, x + r)$ contains rationals (\"$\\mathbb{Q}$ is dense in $\\mathbb{R}$\"), so every real $x$ is adherent: $\\overline{\\mathbb{Q}} = \\mathbb{R}$ (finished on the next page).",
    "! Between any two reals there are infinitely many rationals and infinitely many irrationals."
  ],
  16: [
    "Continues exercise a).",
    "Closure: so $\\mathbb{R} \\subset \\overline{A}$, hence $\\overline{\\mathbb{Q}} = \\mathbb{R}$.",
    "- Derived set: since $A' \\subset \\overline{A} = \\mathbb{R}$, we only need $\\mathbb{R} \\subset A'$. Every interval around $x$ contains infinitely many rationals, so at least one rational different from $x$. Hence $\\mathbb{Q}' = \\mathbb{R}$."
  ],
  17: [
    "Ends exercise a) with the two formulas:",
    "- $\\operatorname{Fr}(\\mathbb{Q}) = \\overline{\\mathbb{Q}} \\setminus \\mathring{\\mathbb{Q}} = \\mathbb{R} \\setminus \\emptyset = \\mathbb{R}$;",
    "- $\\operatorname{Iso}(\\mathbb{Q}) = \\overline{\\mathbb{Q}} \\setminus \\mathbb{Q}' = \\mathbb{R} \\setminus \\mathbb{R} = \\emptyset$.",
    "Exercise b) $A = [0,2) \\cup \\{3,4\\}$ is left unsolved in the notes. Solution:",
    "- $\\mathring{A} = (0,2)$ (around $0$ no ball fits, the points $3$, $4$ have no room);",
    "- $\\overline{A} = [0,2] \\cup \\{3,4\\}$ (add the missing endpoint $2$);",
    "- $A' = [0,2]$ ($3$ and $4$ are alone, so not accumulation points);",
    "- $\\operatorname{Fr}(A) = \\overline{A} \\setminus \\mathring{A} = \\{0,2,3,4\\}$;",
    "- $\\operatorname{Iso}(A) = \\overline{A} \\setminus A' = \\{3,4\\}$."
  ]
}
});
