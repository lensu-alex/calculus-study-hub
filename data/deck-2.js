// Typed slides for courses 3 and 4 (writer 2).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c3: {
  1: [
    "# Notions of topology",
    "[def] Topology: Let $X \\neq \\emptyset$, and let $\\mathcal{P}(X) \\overset{def}{=} \\{A \\mid A \\subset X\\}$. A set $\\tau \\subset \\mathcal{P}(X)$ is called a **topology** on $X$ if:",
    "| a) $\\emptyset, X \\in \\tau$;",
    "| b) $\\forall D_1, D_2 \\in \\tau$, we have $D_1 \\cap D_2 \\in \\tau$;",
    "| c) $\\forall (D_i)_{i \\in I} \\subset \\tau$, we have $\\bigcup_{i \\in I} D_i \\in \\tau$.",
    "[def] Topological space: Let $X \\neq \\emptyset$ and let $\\tau \\subset \\mathcal{P}(X)$ be a topology on $X$. The pair $(X, \\tau)$ is called a **topological space**."
  ],
  2: [
    "# Examples of topologies",
    "[ex] 1) Let $X \\neq \\emptyset$ and $\\tau = \\mathcal{P}(X)$. The pair $(X, \\tau)$ is a topological space.",
    "[ex] 2) Let $X \\neq \\emptyset$ and $\\tau = \\{\\emptyset, X\\}$. The pair $(X, \\tau)$ is a topological space.",
    "[ex] 3) Let $X = \\mathbb{R}$ and $\\tau = \\{\\emptyset, \\mathbb{R}\\} \\cup \\{(-\\infty, a) \\mid a \\in \\mathbb{R}\\}$. The pair $(X, \\tau)$ is a topological space.",
    "## Justification of 3)",
    "a) $\\emptyset, \\mathbb{R} \\in \\tau$ (obvious).",
    "b) Let $D_1, D_2 \\in \\tau$. We show that $D_1 \\cap D_2 \\in \\tau$.",
    "- If $D_1 = \\emptyset$ or $D_2 = \\emptyset$, then $D_1 \\cap D_2 = \\emptyset \\in \\tau$.",
    "- If $D_1 = \\mathbb{R}$, then $D_1 \\cap D_2 = D_2 \\in \\tau$; if $D_2 = \\mathbb{R}$, then $D_1 \\cap D_2 = D_1 \\in \\tau$."
  ],
  3: [
    "# Example 3 (continued)",
    "- Let us assume that $D_1 = (-\\infty, a_1)$ and $D_2 = (-\\infty, a_2)$, with $a_1, a_2 \\in \\mathbb{R}$. Hence",
    "$$D_1 \\cap D_2 = (-\\infty, \\min(a_1, a_2)), \\quad \\min(a_1, a_2) \\in \\mathbb{R} \\;\\Rightarrow\\; D_1 \\cap D_2 \\in \\tau.$$",
    "c) Let $(D_i)_{i \\in I} \\subset \\tau$. We show that $\\bigcup_{i \\in I} D_i \\in \\tau$.",
    "- If $\\exists\\, i_0 \\in I$ such that $D_{i_0} = \\mathbb{R}$, then $\\bigcup_{i \\in I} D_i = \\mathbb{R} \\in \\tau$.",
    "- If $D_i = \\emptyset$ $\\forall i \\in I$, then $\\bigcup_{i \\in I} D_i = \\emptyset \\in \\tau$.",
    "- Let us assume that $D_i = (-\\infty, a_i)$ $\\forall i \\in I$, where $a_i \\in \\mathbb{R}$ $\\forall i \\in I$. We have",
    "$$\\bigcup_{i \\in I} D_i = \\Big(-\\infty, \\sup_{i \\in I} a_i\\Big) \\in \\tau.$$",
    "Therefore $(X, \\tau)$ is a topological space."
  ],
  4: [
    "# Open, closed and compact sets; neighbourhoods",
    "[def] Let $(X, \\tau)$ be a topological space.",
    "| 1. A set $D \\subset X$ is called an **open set** if $D \\in \\tau$.",
    "| 2. A set $F \\subset X$ is called a **closed set** if $X \\setminus F \\overset{not}{=} \\complement F \\in \\tau$ ($\\complement F$ is the complement of $F$).",
    "| 3. A set $K \\subset X$ is called a **compact set** if $\\forall (D_i)_{i \\in I} \\subset \\tau$ such that $K \\subset \\bigcup_{i \\in I} D_i$, $\\exists\\, J \\subset I$, $J$ finite, such that $K \\subset \\bigcup_{i \\in J} D_i$.",
    "| 4. Let $x \\in X$. A set $V \\subset X$ is called a **neighbourhood** of $x$ if $\\exists\\, D \\in \\tau$ such that $x \\in D \\subset V$."
  ],
  5: [
    "# Interior and adherent points",
    "[rem] Notation: Let $(X, \\tau)$ be a topological space and $x \\in X$. We denote $\\mathcal{V}_x = \\{V \\subset X \\mid V \\text{ is a neighbourhood of } x\\}$.",
    "## Topological analysis of a set",
    "[def] Let $(X, \\tau)$ be a topological space, $A \\subset X$ and $x \\in X$. We say that $x$ is a/an:",
    "| 1. **Interior point** of $A$ if $A \\in \\mathcal{V}_x$.",
    "| 2. **Adherent point** (or adherence point) of $A$ if, $\\forall V \\in \\mathcal{V}_x$, we have $V \\cap A \\neq \\emptyset$.",
    "~ Corrected: the notes write $V \\cap A = \\emptyset$; it must be $V \\cap A \\neq \\emptyset$ (every neighbourhood of $x$ meets $A$)."
  ],
  6: [
    "# Accumulation, boundary and isolated points",
    "[def] (continued) $x$ is a/an:",
    "| 3. **Accumulation point** (or limit point, or cluster point) of $A$ if, $\\forall V \\in \\mathcal{V}_x$, we have $V \\cap (A \\setminus \\{x\\}) \\neq \\emptyset$.",
    "| 4. **Boundary point** of $A$ if $x$ is an adherent point of $A$ and $x$ is not an interior point of $A$.",
    "| 5. **Isolated point** of $A$ if $x$ is an adherent point of $A$ and $x$ is not an accumulation point of $A$."
  ],
  7: [
    "# Interior, closure, derived set, boundary",
    "In the context of the preceding definition, we denote:",
    "1. $\\mathring{A} = \\{x \\in X \\mid x \\text{ is an interior point of } A\\}$ (the **interior** of $A$)",
    "2. $\\overline{A} = \\{x \\in X \\mid x \\text{ is an adherent point of } A\\}$ (the **adherence** or the **closure** of $A$)",
    "3. $A' = \\{x \\in X \\mid x \\text{ is an accumulation point of } A\\}$ (the **derived set** of $A$)",
    "4. $\\operatorname{Fr}(A) = \\partial A = \\{x \\in X \\mid x \\text{ is a boundary point of } A\\}$ (the **boundary** of $A$; Romanian “frontiera”)",
    "5. $\\operatorname{Iso}(A) = {}'\\!A = \\{x \\in X \\mid x \\text{ is an isolated point of } A\\}$ (the set of all **isolated points** of $A$)"
  ],
  8: [
    "# Limit of a sequence in a topological space",
    "[def] Limit: Let $(X, \\tau)$ be a topological space, $(x_n)_n \\subset X$ and $l \\in X$. We say that $l$ is a **limit** of the sequence $(x_n)_n$ with respect to the topology $\\tau$, and write $\\lim\\limits_{n \\to \\infty} x_n \\overset{\\tau}{=} l$ or $x_n \\xrightarrow[n \\to \\infty]{\\tau} l$, if",
    "| $$\\forall V \\in \\mathcal{V}_l,\\ \\exists\\, n_V \\in \\mathbb{N} \\text{ such that } \\forall n \\in \\mathbb{N},\\ n \\geq n_V, \\text{ we have } x_n \\in V.$$",
    "[rem] The phrase “with respect to the topology $\\tau$” can be replaced by the phrase “in the topological space $(X, \\tau)$”."
  ],
  9: [
    "# A sequence with several limits; Hausdorff spaces",
    "[ex] Let $X \\neq \\emptyset$ and $\\tau = \\{\\emptyset, X\\}$. For any $x \\in X$, $\\mathcal{V}_x = \\{X\\}$. Let $(x_n)_n \\subset X$ and $l_1, l_2 \\in X$ ($l_1 \\neq l_2$). According to the definition, we have",
    "| $$\\lim_{n \\to \\infty} x_n \\overset{\\tau}{=} l_1 \\quad \\text{and} \\quad \\lim_{n \\to \\infty} x_n \\overset{\\tau}{=} l_2.$$",
    "~ Corrected: the notes write $X = \\emptyset$; it must be $X \\neq \\emptyset$ (and the example needs two distinct points $l_1 \\neq l_2$).",
    "[rem] In an arbitrary topological space, a sequence can have multiple limits.",
    "[def] Hausdorff space: Let $(X, \\tau)$ be a topological space. We say that $(X, \\tau)$ is **separated** (or **Hausdorff**) if, $\\forall x, y \\in X$ with $x \\neq y$, $\\exists\\, U \\in \\mathcal{V}_x$, $V \\in \\mathcal{V}_y$ such that $U \\cap V = \\emptyset$.",
    "~ The condition $x \\neq y$ is implicit in the notes (for $x = y$ it could never hold)."
  ],
  10: [
    "# Uniqueness of limits; properties of the interior",
    "[thm] Proposition: In any **Hausdorff** topological space $(X, \\tau)$, every sequence $(x_n)_n$ has at most one limit.",
    "~ Corrected: the notes say “in any topological space”, which the previous example refutes; the statement holds in Hausdorff spaces.",
    "## Properties of the interior of a set",
    "Let $(X, \\tau)$ be a topological space, $A \\subset X$, $B \\subset X$.",
    "[thm] 1) $\\mathring{A} \\subset A$.",
    "[proof] Let $x \\in \\mathring{A}$. Then $A \\in \\mathcal{V}_x$. Hence $\\exists\\, D \\in \\tau$ such that $x \\in D \\subset A$. Therefore $x \\in A$, i.e. $\\mathring{A} \\subset A$.",
    "[thm] 2) $\\displaystyle \\mathring{A} = \\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D$.",
    "[proof] “$\\subset$”: Let $x \\in \\mathring{A}$. Then $A \\in \\mathcal{V}_x$. Hence $\\exists\\, D \\in \\tau$ such that $x \\in D \\subset A$, i.e. $x \\in \\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D$, i.e. $\\mathring{A} \\subset \\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D$."
  ],
  11: [
    "# Properties of the interior (continued)",
    "[proof] “$\\supset$”: Let $x \\in \\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D$. Then $\\exists\\, D \\in \\tau$, $D \\subset A$, such that $x \\in D\\ (\\subset A)$, i.e. $A \\in \\mathcal{V}_x$, i.e. $x \\in \\mathring{A}$, i.e. $\\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D \\subset \\mathring{A}$.",
    "| Hence $\\mathring{A} = \\bigcup_{\\substack{D \\in \\tau \\\\ D \\subset A}} D$.",
    "[thm] 3) $\\mathring{A}$ is an open set.",
    "[proof] By Property 2, $\\mathring{A}$ is an arbitrary union of sets belonging to $\\tau$. Hence $\\mathring{A} \\in \\tau$, i.e. $\\mathring{A}$ is an open set.",
    "[rem] We deduced that $\\mathring{A}$ is the greatest set (in the sense of inclusion) which is open and is contained in $A$."
  ],
  12: [
    "# A is open iff A equals its interior",
    "[thm] 4) $A$ is open $\\iff A = \\mathring{A}$.",
    "[proof] “$\\Leftarrow$”: $\\mathring{A}$ is open and $A = \\mathring{A}$ $\\Rightarrow$ $A$ is open.",
    "| “$\\Rightarrow$”: $A$ is open, $A \\subset A$, and $\\mathring{A}$ is the greatest open set contained in $A$ $\\Rightarrow$ $A \\subset \\mathring{A}$.",
    "| By Property 1 we know that $\\mathring{A} \\subset A$. $\\Rightarrow A = \\mathring{A}$.",
    "[thm] 5) If $A \\subset B$, then $\\mathring{A} \\subset \\mathring{B}$.",
    "*Exercise!*"
  ],
  13: [
    "# Interior of intersections and unions; A is in its closure",
    "[thm] 6) i) $\\mathring{A} \\cap \\mathring{B} = (A \\cap B)^\\circ$; ii) $\\mathring{A} \\cup \\mathring{B} \\subset (A \\cup B)^\\circ$.",
    "*Exercise!*",
    "~ Corrected: the notes write “$=$” in ii); only the inclusion $\\subset$ holds, as the next remark says.",
    "[rem] The inclusion in 6) ii) can be strict.",
    "## Properties of the adherence (closure) of a set",
    "Let $(X, \\tau)$ be a topological space, $A \\subset X$, $B \\subset X$.",
    "[thm] 1) $A \\subset \\overline{A}$.",
    "[proof] Let $x \\in A$ and $V \\in \\mathcal{V}_x$. We have $x \\in V \\cap A$, i.e. $V \\cap A \\neq \\emptyset$, i.e. $x \\in \\overline{A}$, i.e. $A \\subset \\overline{A}$."
  ],
  14: [
    "# Closure as an intersection of closed sets",
    "[thm] 2) $\\displaystyle \\overline{A} = \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$.",
    "[proof] “$\\subset$”: Let $x \\in \\overline{A}$. We show that $x \\in \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$.",
    "| Let us assume, by contradiction, that $\\exists\\, F \\subset X$ such that $F$ is closed, $F \\supset A$ and $x \\notin F$.",
    "| $$\\left.\\begin{aligned} &x \\notin F \\Rightarrow x \\in \\complement F \\\\ &F \\text{ closed} \\Rightarrow \\complement F \\in \\tau \\end{aligned}\\right\\} \\Rightarrow \\complement F \\in \\mathcal{V}_x$$",
    "| $$\\left.\\begin{aligned} &x \\in \\overline{A} \\\\ &\\complement F \\in \\mathcal{V}_x \\end{aligned}\\right\\} \\Rightarrow \\complement F \\cap A \\neq \\emptyset, \\text{ a contradiction with } F \\supset A.$$",
    "| Hence $x \\in \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$, i.e. $\\overline{A} \\subset \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$."
  ],
  15: [
    "# Closure as an intersection of closed sets (continued)",
    "[proof] “$\\supset$”: Let $x \\in \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$. We show that $x \\in \\overline{A}$.",
    "| We assume, by contradiction, that $x \\notin \\overline{A}$. Then $\\exists\\, V_0 \\in \\mathcal{V}_x$ such that $V_0 \\cap A = \\emptyset$.",
    "| $V_0 \\in \\mathcal{V}_x \\Rightarrow \\exists\\, D_0 \\in \\tau$ such that $x \\in D_0 \\subset V_0$.",
    "| We have $D_0 \\cap A = \\emptyset$, i.e. $A \\subset \\complement D_0$.",
    "| $D_0 \\in \\tau \\Rightarrow \\complement D_0$ is closed.",
    "| But $x \\in \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$, hence $x \\in \\complement D_0$, a contradiction with $x \\in D_0$.",
    "| Therefore $x \\in \\overline{A}$, i.e. $\\overline{A} \\supset \\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F$."
  ],
  16: [
    "# The closure is closed",
    "[thm] 3) $\\overline{A}$ is closed.",
    "[proof] $$\\complement \\overline{A} = \\complement\\Big(\\bigcap_{\\substack{F \\text{ closed} \\\\ F \\supset A}} F\\Big) = \\bigcup_{\\substack{F \\text{ closed} \\\\ F \\supset A}} \\complement F \\in \\tau \\;\\Rightarrow\\; \\overline{A} \\text{ is closed.}$$",
    "[rem] $\\overline{A}$ is the smallest set (in the sense of inclusion) which is closed and which contains $A$.",
    "[thm] 4) $A$ is closed $\\iff A = \\overline{A}$.",
    "[proof] “$\\Leftarrow$”: $\\overline{A}$ is closed and $A = \\overline{A}$ $\\Rightarrow$ $A$ is closed."
  ],
  17: [
    "# Properties of the closure (continued)",
    "[proof] “$\\Rightarrow$”: $A$ is closed, $\\overline{A}$ is the smallest closed set which contains $A$, and $A \\supset A$ $\\Rightarrow$ $A \\supset \\overline{A}$.",
    "| By Property 1 we have that $A \\subset \\overline{A}$. Hence $A = \\overline{A}$.",
    "[thm] 5) If $A \\subset B$, then $\\overline{A} \\subset \\overline{B}$.",
    "Justification: *Exercise!*",
    "[thm] 6) i) $\\overline{A} \\cup \\overline{B} = \\overline{A \\cup B}$; ii) $\\overline{A} \\cap \\overline{B} \\supset \\overline{A \\cap B}$.",
    "Justification: *Exercise!*",
    "~ Corrected: the notes write “$=$” in ii); only the inclusion $\\overline{A \\cap B} \\subset \\overline{A} \\cap \\overline{B}$ holds, as the next remark says."
  ],
  18: [
    "# Complement of the closure and of the interior",
    "[rem] The inclusion in 6) ii) can be strict.",
    "[thm] Proposition: Let $(X, \\tau)$ be a topological space and $A \\subset X$. Then:",
    "| 1. $\\complement \\overline{A} = (\\complement A)^\\circ$;",
    "| 2. $\\complement \\mathring{A} = \\overline{\\complement A}$."
  ]
},
c4: {
  1: [
    "# Properties of the derived set",
    "Let $(X, \\tau)$ be a topological space and $A \\subset X$.",
    "[thm] 1) $A' \\subset \\overline{A}$.",
    "[rem] $A'$ = the set of accumulation points; $\\overline{A}$ = the set of adherent points.",
    "[proof] Let $x \\in A'$ and let $V \\in \\mathcal{V}_x$. We will show that $V \\cap A \\neq \\emptyset$.",
    "| $$\\left.\\begin{aligned} &x \\in A' \\\\ &V \\in \\mathcal{V}_x \\end{aligned}\\right\\} \\Rightarrow V \\cap (A \\setminus \\{x\\}) \\neq \\emptyset \\Rightarrow V \\cap A \\neq \\emptyset \\Rightarrow x \\in \\overline{A}.$$",
    "| Hence $A' \\subset \\overline{A}$."
  ],
  2: [
    "# The closure is A together with its derived set",
    "[thm] 2) $\\overline{A} = A \\cup A'$.",
    "[proof] “$\\supset$”: $\\overline{A} \\supset A$ and $\\overline{A} \\supset A'$ $\\Rightarrow$ $\\overline{A} \\supset A \\cup A'$.",
    "| “$\\subset$”: Let $x \\in \\overline{A}$. We will prove that $x \\in A \\cup A'$.",
    "| If $x \\in A$, then the proof is finished, because $x \\in A \\cup A'$.",
    "| Let us assume that $x \\notin A$. We will show that $x \\in A'$. Let $V \\in \\mathcal{V}_x$.",
    "| $$\\left.\\begin{aligned} &x \\in \\overline{A} \\\\ &V \\in \\mathcal{V}_x \\end{aligned}\\right\\} \\Rightarrow V \\cap A \\neq \\emptyset$$",
    "| Because $x \\notin A$, it follows that $V \\cap (A \\setminus \\{x\\}) \\neq \\emptyset$.",
    "| Therefore $x \\in A'$. So $\\overline{A} \\subset A \\cup A'$."
  ],
  3: [
    "# Metric spaces",
    "[def] Metric: Let $X \\neq \\emptyset$. A function $d : X \\times X \\to \\mathbb{R}$ is called a **metric** (or a **distance**) on $X$ if:",
    "| 1. $d(x, y) \\geq 0$ $\\forall x, y \\in X$;",
    "| 2. $d(x, y) = 0 \\iff x = y$, $\\forall x, y \\in X$;",
    "| 3. $d(x, y) = d(y, x)$ $\\forall x, y \\in X$;",
    "| 4. $d(x, z) \\leq d(x, y) + d(y, z)$ $\\forall x, y, z \\in X$ (the **triangle inequality**).",
    "[def] Metric space: Let $X \\neq \\emptyset$ and let $d$ be a distance (or a metric) on $X$. The pair $(X, d)$ is called a **metric space**."
  ],
  4: [
    "# Examples of metric spaces",
    "[ex] 1) Let $X \\neq \\emptyset$ and $d : X \\times X \\to \\mathbb{R}$,",
    "| $$d(x, y) = \\begin{cases} 0, & x = y \\\\ 1, & x \\neq y \\end{cases}$$",
    "| The pair $(X, d)$ is a metric space.",
    "[ex] 2) Let $X = \\mathbb{R}$ and $d : X \\times X \\to \\mathbb{R}$, $d(x, y) = |x - y|$. The pair $(X, d)$ is a metric space.",
    "[ex] 3) Let $n \\in \\mathbb{N}^\\ast$, $X = \\mathbb{R}^n$ and $d_1 : X \\times X \\to \\mathbb{R}$,",
    "| $$d_1(x, y) = \\sum_{i=1}^{n} |x_i - y_i| = |x_1 - y_1| + \\dots + |x_n - y_n|,$$",
    "| where $x = (x_1, x_2, \\dots, x_n)$, $y = (y_1, y_2, \\dots, y_n)$. The pair $(X, d_1)$ is a metric space.",
    "~ Corrected: the notes write $X = \\mathbb{R}^\\ast$ (meant $\\mathbb{R}^n$) and write the points as sets $\\{x_1, \\dots, x_n\\}$; they are ordered $n$-tuples $(x_1, \\dots, x_n)$."
  ],
  5: [
    "# Euclidean metric and maximum metric on R^n",
    "[ex] 4) Let $n \\in \\mathbb{N}^\\ast$, $X = \\mathbb{R}^n$ and $d_2 : X \\times X \\to \\mathbb{R}$; for $x = (x_1, \\dots, x_n)$, $y = (y_1, \\dots, y_n)$,",
    "| $$d_2(x, y) = \\Big[\\sum_{i=1}^{n} (x_i - y_i)^2\\Big]^{1/2} = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}.$$",
    "| The pair $(X, d_2)$ is a metric space.",
    "[ex] 5) Let $n \\in \\mathbb{N}^\\ast$, $X = \\mathbb{R}^n$ and $d_\\infty : X \\times X \\to \\mathbb{R}$; for $x = (x_1, \\dots, x_n)$, $y = (y_1, \\dots, y_n)$,",
    "| $$d_\\infty(x, y) = \\max\\{|x_i - y_i| \\mid i = \\overline{1, n}\\}.$$",
    "| The pair $(X, d_\\infty)$ is a metric space.",
    "[def] Euclidean metric: Let $n \\in \\mathbb{N}^\\ast$ and consider the metric $d_2$ on $\\mathbb{R}^n$. This metric is called the **Euclidean metric** on $\\mathbb{R}^n$.",
    "~ As on the previous page, the notes write the points as sets $\\{x_1, \\dots, x_n\\}$; they are $n$-tuples."
  ],
  6: [
    "# Open and closed balls; the topology of a metric",
    "[rem] In the context of the preceding definition, when clear, we can write $d_2 \\overset{not}{=} d$.",
    "[def] Balls: Let $(X, d)$ be a metric space, $x \\in X$ and $r > 0$.",
    "| 1. $B(x, r) = \\{y \\in X \\mid d(x, y) < r\\}$ (the **open ball** of center $x$ and radius $r$);",
    "| 2. $B[x, r] = \\overline{B}(x, r) = \\{y \\in X \\mid d(x, y) \\leq r\\}$ (the **closed ball** of center $x$ and radius $r$).",
    "[thm] Theorem: Let $(X, d)$ be a metric space and",
    "| $$\\tau_d = \\{\\emptyset\\} \\cup \\{A \\subset X \\mid \\forall x \\in A,\\ \\exists\\, r > 0 \\text{ such that } B(x, r) \\subset A\\}.$$",
    "| The pair $(X, \\tau_d)$ is a topological space."
  ],
  7: [
    "# Proof that the metric topology is a topology",
    "[proof] 1) $\\emptyset \\in \\tau_d$ (obvious).",
    "| We want to prove that $X \\in \\tau_d$. Let $x \\in X$. For any $r > 0$ we have that $B(x, r) \\subset X$. Hence $X \\in \\tau_d$.",
    "| 2) Let $D_1, D_2 \\in \\tau_d$. We will show that $D_1 \\cap D_2 \\in \\tau_d$.",
    "| If $D_1 \\cap D_2 = \\emptyset$, then $D_1 \\cap D_2 \\in \\tau_d$.",
    "| Let us suppose that $D_1 \\cap D_2 \\neq \\emptyset$. Let $x \\in D_1 \\cap D_2$; then $x \\in D_1$ and $x \\in D_2$.",
    "| $$\\left.\\begin{aligned} &x \\in D_1 \\\\ &D_1 \\in \\tau_d \\end{aligned}\\right\\} \\Rightarrow \\exists\\, r_1 > 0 \\text{ such that } B(x, r_1) \\subset D_1$$"
  ],
  8: [
    "# Proof (continued): intersections",
    "[proof] $$\\left.\\begin{aligned} &x \\in D_2 \\\\ &D_2 \\in \\tau_d \\end{aligned}\\right\\} \\Rightarrow \\exists\\, r_2 > 0 \\text{ such that } B(x, r_2) \\subset D_2$$",
    "| Take $r = \\min\\{r_1, r_2\\}$. We have that",
    "| $$B(x, r) \\subset B(x, r_1) \\cap B(x, r_2) \\subset D_1 \\cap D_2.$$",
    "## Picture in $\\mathbb{R}^2$",
    "@scan 0.42 0.83",
    "Two open discs $D_1$, $D_2$; the point $x$ lies in $D_1 \\cap D_2$. The ball $B_1$ around $x$ sticks out of $D_2$; the smaller ball $B_2 = B(x, r)$ fits inside both."
  ],
  9: [
    "# Proof (continued): unions",
    "[proof] 3) Let $(D_i)_{i \\in I} \\subset \\tau_d$. We will prove that $\\bigcup_{i \\in I} D_i \\in \\tau_d$.",
    "| If $\\bigcup_{i \\in I} D_i = \\emptyset$, it is clear that $\\bigcup_{i \\in I} D_i \\in \\tau_d$.",
    "| Let us assume that $\\bigcup_{i \\in I} D_i \\neq \\emptyset$ and let $x \\in \\bigcup_{i \\in I} D_i$. Hence $\\exists\\, i_0 \\in I$ such that $x \\in D_{i_0}$.",
    "| $$\\left.\\begin{aligned} &x \\in D_{i_0} \\\\ &D_{i_0} \\in \\tau_d \\end{aligned}\\right\\} \\Rightarrow \\exists\\, r_{i_0} > 0 \\text{ such that } B(x, r_{i_0}) \\subset D_{i_0}$$",
    "| We have $B(x, r_{i_0}) \\subset D_{i_0} \\subset \\bigcup_{i \\in I} D_i$. Hence $\\bigcup_{i \\in I} D_i \\in \\tau_d$.",
    "| Therefore $(X, \\tau_d)$ is a topological space. $\\blacksquare$",
    "~ The notes skip “let $x \\in \\bigcup D_i$” and write $\\bigcup D_{i_0}$ for $\\bigcup_{i \\in I} D_i$ in the last inclusion."
  ],
  10: [
    "# Induced topology; limits in a metric space",
    "[def] Induced topology: The topology $\\tau_d$ from the preceding theorem is called the **topology induced by the metric** $d$.",
    "[rem] Given a metric space $(X, d)$, we can construct the topological space $(X, \\tau_d)$. Hence it makes sense to define open sets, closed sets, compact sets, neighbourhoods, etc. in a metric space (referring to the topology induced by the metric).",
    "[def] Limit in a metric space: Let $(X, d)$ be a metric space, $(x_n)_n \\subset X$ and $l \\in X$. We say that $l$ is a **limit** of $(x_n)_n$ with respect to the metric $d$, and write ... if ... (continued on the next page)"
  ],
  11: [
    "# Limits in a metric space (continued); Hausdorff property",
    "[def] (continued) We write",
    "| $$\\lim_{n \\to \\infty} x_n \\overset{d}{=} l \\quad \\text{or} \\quad x_n \\xrightarrow[n \\to \\infty]{d} l \\qquad \\text{if} \\qquad \\lim_{n \\to \\infty} x_n \\overset{\\tau_d}{=} l.$$",
    "[thm] Proposition: Let $(X, d)$ be a metric space. Then $(X, \\tau_d)$ is a separated (or Hausdorff) topological space.",
    "[rem] In any metric space, every sequence can have at most one limit.",
    "[thm] Proposition: Let $(X, d)$ be a metric space, $(x_n)_n \\subset X$ and $l \\in X$. The following statements are equivalent: (continued on the next page)"
  ],
  12: [
    "# Limits via distances; points of a set via balls",
    "[thm] (continued) The following statements are equivalent:",
    "| 1. $\\lim\\limits_{n \\to \\infty} x_n \\overset{d}{=} l$;",
    "| 2. $\\lim\\limits_{n \\to \\infty} d(x_n, l) = 0$ (it is well known that $d(x_n, l) \\in [0, \\infty)$ $\\forall n \\in \\mathbb{N}$).",
    "[rem] The phrase “with respect to the metric $d$” can be replaced by the phrase “in the metric space $(X, d)$”.",
    "[thm] Proposition: Let $(X, d)$ be a metric space, $A \\subset X$ and $x \\in X$.",
    "| 1. $(x \\in \\mathring{A}) \\iff (\\exists\\, r > 0 \\text{ such that } B(x, r) \\subset A)$;",
    "| 2. $(x \\in \\overline{A}) \\iff (\\forall r > 0, \\text{ we have } B(x, r) \\cap A \\neq \\emptyset)$;",
    "| 3. $(x \\in A') \\iff (\\forall r > 0, \\text{ we have } B(x, r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset)$;",
    "| 4. $(x \\in \\operatorname{Fr}(A)) \\iff (x \\in \\overline{A} \\setminus \\mathring{A})$;",
    "| 5. $(x \\in \\operatorname{Iso}(A) = {}'\\!A) \\iff (x \\in \\overline{A} \\setminus A')$.",
    "~ The notes write “with respect to the metric space $d$”; meant “the metric $d$”."
  ],
  13: [
    "# Closure and derived set via sequences; balls in R",
    "[thm] Proposition: Let $(X, d)$ be a metric space, $A \\subset X$ and $x \\in X$. Then:",
    "| 1. $(x \\in \\overline{A}) \\iff (\\exists\\, (x_n)_n \\subset A \\text{ such that } \\lim\\limits_{n \\to \\infty} x_n \\overset{d}{=} x)$;",
    "| 2. $(x \\in A') \\iff (\\exists\\, (x_n)_n \\subset A \\setminus \\{x\\} \\text{ such that } \\lim\\limits_{n \\to \\infty} x_n \\overset{d}{=} x)$.",
    "Let us consider the metric space $(\\mathbb{R}, d)$, where $d : \\mathbb{R} \\times \\mathbb{R} \\to \\mathbb{R}$, $d(x, y) = |x - y|$.",
    "[rem] Let $x \\in \\mathbb{R}$ and $r > 0$.",
    "| 1. $$\\begin{aligned} B(x, r) &= \\{y \\in \\mathbb{R} \\mid d(x, y) < r\\} = \\{y \\in \\mathbb{R} \\mid |x - y| < r\\} = \\{y \\in \\mathbb{R} \\mid |y - x| < r\\} \\\\ &= \\{y \\in \\mathbb{R} \\mid -r < y - x < r\\} = \\{y \\in \\mathbb{R} \\mid x - r < y < x + r\\} \\\\ &= (x - r, x + r) \\end{aligned}$$",
    "~ Corrected: in the second to last step the notes write $x - y < y$; it is $x - r < y$."
  ],
  14: [
    "# Open and closed intervals in R",
    "[rem] (continued) 2. $B[x, r] = \\overline{B}(x, r) = [x - r, x + r]$.",
    "[rem] In the metric space $(\\mathbb{R}, d)$:",
    "| 1. The intervals of the forms $(-\\infty, a)$, $(a, \\infty)$ and $(a, b)$ are **open** sets, where $a, b \\in \\mathbb{R}$ and $a \\leq b$.",
    "| 2. The intervals of the forms $(-\\infty, a]$, $[a, \\infty)$ and $[a, b]$ are **closed** sets, where $a, b \\in \\mathbb{R}$ and $a \\leq b$.",
    "[ex] Exercise: Perform the topological analysis of $A \\subset \\mathbb{R}$ (i.e. find $\\mathring{A}$, $\\overline{A}$, $A'$, $\\operatorname{Fr}(A)$, $\\operatorname{Iso}(A)$), where: (continued on the next page)"
  ],
  15: [
    "# Exercise a): A = Q, interior and closure",
    "a) $A = \\mathbb{Q}$.",
    "[sol] 1) $\\mathring{A} = ?$",
    "| $x \\in \\mathring{A} \\iff \\exists\\, r > 0$ such that $B(x, r) \\subset A$, where $B(x, r) = (x - r, x + r)$ and $A = \\mathbb{Q}$.",
    "| $\\mathring{A} = \\emptyset$, because between any two real numbers we have infinitely many rational numbers and infinitely many irrational numbers.",
    "| 2) $\\overline{A} = ?$",
    "| $x \\in \\overline{A} \\iff \\forall r > 0$, we have $B(x, r) \\cap A \\neq \\emptyset$, where $B(x, r) = (x - r, x + r)$ and $A = \\mathbb{Q}$.",
    "| $\\overline{A} \\subset \\mathbb{R}$ (obvious). Let $x \\in \\mathbb{R}$ and $r > 0$. We have that $(x - r, x + r) \\cap \\mathbb{Q} \\neq \\emptyset$, because between any two real numbers we have infinitely many rational numbers and (continued)"
  ],
  16: [
    "# Exercise a): A = Q, derived set",
    "[sol] (continued) ... infinitely many irrational numbers. Hence $\\mathbb{R} \\subset \\overline{A}$, so $\\overline{A} = \\mathbb{R}$.",
    "| 3) $A' = ?$",
    "| $x \\in A' \\iff \\forall r > 0$, we have $B(x, r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset$, where $B(x, r) = (x - r, x + r)$ and $A \\setminus \\{x\\} = \\mathbb{Q} \\setminus \\{x\\}$.",
    "| $A' \\subset \\overline{A} = \\mathbb{R}$. Let $x \\in \\mathbb{R}$ and $r > 0$. We have that $(x - r, x + r) \\cap (\\mathbb{Q} \\setminus \\{x\\}) \\neq \\emptyset$, because between any two real numbers we have infinitely many rational numbers and infinitely many irrational numbers.",
    "| Hence $\\mathbb{R} \\subset A'$. So $A' = \\mathbb{R}$."
  ],
  17: [
    "# Exercise a): boundary and isolated points; exercise b)",
    "[sol] (continued) 4) $\\operatorname{Fr}(A) = ?$",
    "| $$\\operatorname{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} = \\mathbb{R} \\setminus \\emptyset = \\mathbb{R}$$",
    "| 5) $\\operatorname{Iso}(A) = ?$",
    "| $$\\operatorname{Iso}(A) = {}'\\!A = \\overline{A} \\setminus A' = \\mathbb{R} \\setminus \\mathbb{R} = \\emptyset \\qquad \\blacksquare$$",
    "b) $A = [0, 2) \\cup \\{3, 4\\}$.",
    "[sol] (left blank in the notes)"
  ]
}
});
