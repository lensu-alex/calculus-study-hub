// Typed slides for Course 12 (writer 11). Format: tools/DECK-GUIDE.md. Drawings: figs/c12-*.svg
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c12: {
  1: [
    "# Multiple integrals: rectangles and elementary sets",
    "[rem] All intervals of $\\mathbb{R}$ of the forms $[a,b)$, $(a,b]$, $(a,b)$ and $[a,b]$ are considered with $a, b \\in \\mathbb{R}$, $a \\le b$.",
    "Let $p \\in \\mathbb{N}^\\ast$. We will work with the metric space $(\\mathbb{R}^p, d_2)$, and we write simply $d$ for $d_2$.",
    "[def] Rectangle: a set of the form",
    "| $$ [a_1,b_1) \\times [a_2,b_2) \\times \\dots \\times [a_p,b_p) \\subset \\mathbb{R}^p $$",
    "| is called a **rectangle**.",
    "[def] Notation: $\\mathcal{D}(\\mathbb{R}^p) = \\{D \\subset \\mathbb{R}^p \\mid D \\text{ is a rectangle}\\}$.",
    "[def] Volume of a rectangle: let $D = [a_1,b_1) \\times [a_2,b_2) \\times \\dots \\times [a_p,b_p) \\in \\mathcal{D}(\\mathbb{R}^p)$. The number",
    "| $$ (b_1 - a_1)\\cdot(b_2 - a_2)\\cdot\\ldots\\cdot(b_p - a_p) $$",
    "| is called the **volume** of $D$ and is denoted by $\\text{vol}(D)$.",
    "[def] Elementary set: a set of the form $E = \\displaystyle\\bigcup_{i=1}^{n} D_i$, where $n \\in \\mathbb{N}^\\ast$ and $D_i \\in \\mathcal{D}(\\mathbb{R}^p)$ for all $i=\\overline{1,n}$, is called an **elementary set**."
  ],
  2: [
    "# The volume of an elementary set",
    "[def] Notation: $\\mathcal{E}(\\mathbb{R}^p) = \\{E \\subset \\mathbb{R}^p \\mid E \\text{ is an elementary set}\\}$.",
    "[thm] Proposition: any elementary set can be written as a finite union of **disjoint** rectangles.",
    "[thm] Proposition: let $E \\in \\mathcal{E}(\\mathbb{R}^p)$. We assume that there exist",
    "| - $(D_i)_{i=\\overline{1,n}} \\subset \\mathcal{D}(\\mathbb{R}^p)$, where $n \\in \\mathbb{N}^\\ast$, with $D_i \\cap D_j = \\emptyset$ for all $i, j \\in \\{1,\\dots,n\\}$, $i \\ne j$, and",
    "| - $(D'_k)_{k=\\overline{1,r}} \\subset \\mathcal{D}(\\mathbb{R}^p)$, where $r \\in \\mathbb{N}^\\ast$, with $D'_k \\cap D'_l = \\emptyset$ for all $k, l \\in \\{1,\\dots,r\\}$, $k \\ne l$,",
    "| such that $E = \\displaystyle\\bigcup_{i=1}^{n} D_i = \\bigcup_{k=1}^{r} D'_k$. Then",
    "| $$ \\sum_{i=1}^{n} \\text{vol}(D_i) = \\sum_{k=1}^{r} \\text{vol}(D'_k). $$",
    "[def] Volume of an elementary set: let $E \\in \\mathcal{E}(\\mathbb{R}^p)$, $E = \\displaystyle\\bigcup_{i=1}^{n} D_i$, where $n \\in \\mathbb{N}^\\ast$ and $D_i \\in \\mathcal{D}(\\mathbb{R}^p)$ for all $i=\\overline{1,n}$, such that $D_i \\cap D_j = \\emptyset$ for all $i, j \\in \\{1,\\dots,n\\}$, $i \\ne j$. We define the **volume** of $E$ as (next page) $\\text{vol}(E) = \\sum_{i=1}^{n} \\text{vol}(D_i)$."
  ],
  3: [
    "# Outer and inner Jordan measure",
    "$$ \\text{vol}(E) = \\sum_{i=1}^{n} \\text{vol}(D_i) $$",
    "[def] Jordan outer and inner measure: let $A \\subset \\mathbb{R}^p$ be bounded.",
    "| 1. $\\mu^\\ast(A) = \\inf\\{\\text{vol}(F) \\mid F \\in \\mathcal{E}(\\mathbb{R}^p),\\ A \\subset F\\}$ is the **outer Jordan measure** of $A$.",
    "| 2. $\\mu_\\ast(A) = \\sup\\{\\text{vol}(E) \\mid E \\in \\mathcal{E}(\\mathbb{R}^p),\\ E \\subset A\\}$ is the **inner Jordan measure** of $A$.",
    "[thm] Proposition: let $A \\subset \\mathbb{R}^p$ be a bounded set and $B \\subset \\mathbb{R}^p$ another bounded set such that $A \\subset B$. Then:",
    "| 1. $\\mu_\\ast(A) \\le \\mu^\\ast(A)$;",
    "| 2. $\\mu_\\ast(A) \\le \\mu_\\ast(B)$;",
    "| 3. $\\mu^\\ast(A) \\le \\mu^\\ast(B)$.",
    "[def] Jordan measurable set: a set $A \\subset \\mathbb{R}^p$ is called **Jordan measurable** if $A$ is bounded and $\\mu_\\ast(A) = \\mu^\\ast(A)$.",
    "[def] Notation: $\\mathcal{J}(\\mathbb{R}^p) = \\{A \\subset \\mathbb{R}^p \\mid A \\text{ is Jordan measurable}\\}$."
  ],
  4: [
    "# Jordan measure and its properties",
    "[def] Jordan measure: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$. The common value $\\mu_\\ast(A) = \\mu^\\ast(A)$ is called the **Jordan measure** of $A$ and is denoted by $\\mu(A)$.",
    "[thm] Proposition: let $A \\subset \\mathbb{R}^p$ be a bounded and convex set. Then $A \\in \\mathcal{J}(\\mathbb{R}^p)$.",
    "[thm] Proposition: let $A, B \\in \\mathcal{J}(\\mathbb{R}^p)$ such that $A \\subset B$. Then $\\mu(A) \\le \\mu(B)$.",
    "[thm] Proposition: let $A \\subset \\mathbb{R}^p$ be a bounded set. Then:",
    "| 1. $\\mu^\\ast(A) \\le \\mu^\\ast(\\text{Fr}(A)) + \\mu_\\ast(\\mathring{A})$;",
    "| 2. $\\mu^\\ast(\\overline{A}) = \\mu^\\ast(A)$;",
    "| 3. $\\mu_\\ast(\\mathring{A}) = \\mu_\\ast(A)$.",
    "[thm] Proposition: let $A \\subset \\mathbb{R}^p$ be a bounded set. The following are equivalent:",
    "| 1. $A \\in \\mathcal{J}(\\mathbb{R}^p)$;",
    "| (points 2 and 3 are on the next page)"
  ],
  5: [
    "# Measurability criterion, products, a first example",
    "[thm] Proposition (continued): the following are equivalent:",
    "| 1. $A \\in \\mathcal{J}(\\mathbb{R}^p)$;",
    "| 2. $\\overline{A} \\in \\mathcal{J}(\\mathbb{R}^p)$, $\\mathring{A} \\in \\mathcal{J}(\\mathbb{R}^p)$ and $\\mu(\\overline{A}) = \\mu(\\mathring{A})$;",
    "| 3. $\\text{Fr}(A) \\in \\mathcal{J}(\\mathbb{R}^p)$ and $\\mu(\\text{Fr}(A)) = 0$.",
    "[thm] Proposition: let $q \\in \\mathbb{N}^\\ast$, $A \\subset \\mathbb{R}^p$ a bounded set and $B \\subset \\mathbb{R}^q$ a bounded set. Then $A \\times B \\subset \\mathbb{R}^{p+q}$ is bounded and:",
    "| 1. $\\mu^\\ast(A \\times B) \\le \\mu^\\ast(A) \\cdot \\mu^\\ast(B)$;",
    "| 2. $\\mu_\\ast(A \\times B) \\ge \\mu_\\ast(A) \\cdot \\mu_\\ast(B)$.",
    "[thm] Proposition: let $q \\in \\mathbb{N}^\\ast$, $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $B \\in \\mathcal{J}(\\mathbb{R}^q)$. Then $A \\times B \\in \\mathcal{J}(\\mathbb{R}^{p+q})$ and $\\mu(A \\times B) = \\mu(A) \\cdot \\mu(B)$.",
    "## Examples of Jordan measurable and non-measurable sets",
    "[ex] **1.** $A = [0,1] \\cap \\mathbb{Q} \\subset \\mathbb{R}$ is not a Jordan measurable set ($A \\notin \\mathcal{J}(\\mathbb{R})$).",
    "[sol] $A \\subset [0,1] \\Rightarrow A$ is bounded. We show that $\\mu_\\ast(A) < \\mu^\\ast(A)$.",
    "| $$ \\mu^\\ast(A) = \\mu^\\ast(\\overline{A}) = \\mu^\\ast([0,1]) = \\mu^\\ast(\\overline{[0,1)}) = \\mu^\\ast([0,1)) = \\dots $$"
  ],
  6: [
    "# Examples 1 (continued) and 2",
    "[sol] (Example 1, continued)",
    "| $$ \\mu^\\ast(A) = \\mu^\\ast([0,1)) = \\mu([0,1)) = 1 - 0 = 1, $$",
    "| because $[0,1) \\in \\mathcal{D}(\\mathbb{R}) \\subset \\mathcal{J}(\\mathbb{R})$. On the other side,",
    "| $$ \\mu_\\ast(A) = \\mu_\\ast(\\mathring{A}) = \\mu_\\ast(\\emptyset) = \\mu(\\emptyset) = 0. $$",
    "| Hence $\\mu_\\ast(A) < \\mu^\\ast(A)$, i.e. $A \\notin \\mathcal{J}(\\mathbb{R})$. $\\blacksquare$",
    "[ex] **2.** $A = \\{(x,0) \\mid x \\in [0,1] \\cap \\mathbb{Q}\\} = ([0,1] \\cap \\mathbb{Q}) \\times \\{0\\} \\subset \\mathbb{R}^2$ is a Jordan measurable set ($A \\in \\mathcal{J}(\\mathbb{R}^2)$).",
    "[sol] $[0,1] \\cap \\mathbb{Q}$ is bounded (see point 1) and $\\{0\\}$ is bounded $\\Rightarrow A$ is a bounded set.",
    "| We show that $\\mu_\\ast(A) = \\mu^\\ast(A)$.",
    "| $$ \\mu^\\ast(A) = \\mu^\\ast\\big(([0,1] \\cap \\mathbb{Q}) \\times \\{0\\}\\big) \\le \\mu^\\ast([0,1] \\cap \\mathbb{Q}) \\cdot \\mu^\\ast(\\{0\\}) = 1 \\cdot \\mu^\\ast(\\{0\\}), $$",
    "| where the last equality uses point 1.",
    "~ Corrected: the notes write $[0,1] \\in \\mathcal{D}(\\mathbb{R})$; rectangles are half-open, so it is $[0,1) \\in \\mathcal{D}(\\mathbb{R})$."
  ],
  7: [
    "# Example 2 (continued); the area between two graphs",
    "[sol] (Example 2, continued) Let $\\varepsilon > 0$. We have $\\{0\\} \\subset [0,\\varepsilon)$, with $[0,\\varepsilon) \\in \\mathcal{D}(\\mathbb{R})$. Hence",
    "| $$ \\mu^\\ast(\\{0\\}) \\le \\mu^\\ast([0,\\varepsilon)) = \\mu([0,\\varepsilon)) = \\varepsilon - 0 = \\varepsilon. $$",
    "| Letting $\\varepsilon \\to 0$ we have $\\mu^\\ast(\\{0\\}) \\le 0$. But $\\mu^\\ast(\\{0\\}) \\ge 0$. Therefore $\\mu^\\ast(\\{0\\}) = 0$.",
    "| Hence $\\mu^\\ast(A) \\le \\mu^\\ast(\\{0\\}) = 0$, i.e. $\\mu^\\ast(A) = 0$.",
    "| We know that $\\mu_\\ast(A) \\le \\mu^\\ast(A) = 0$. Because $\\mu_\\ast(A) \\ge 0$, it follows that $\\mu_\\ast(A) = 0$.",
    "| Therefore $\\mu_\\ast(A) = \\mu^\\ast(A) = 0$, i.e. $A \\in \\mathcal{J}(\\mathbb{R}^2)$. $\\blacksquare$",
    "[thm] Proposition: **1)** Let $f, g: [a,b] \\to \\mathbb{R}$ be integrable functions such that $f(x) \\le g(x)$ for all $x \\in [a,b]$, and",
    "| $$ \\Gamma_{f,g} = \\{(x,y) \\in \\mathbb{R}^2 \\mid x \\in [a,b],\\ f(x) \\le y \\le g(x)\\}. $$",
    "| Then $\\Gamma_{f,g} \\in \\mathcal{J}(\\mathbb{R}^2)$ and",
    "| $$ \\mu(\\Gamma_{f,g}) = \\int_a^b (g(x) - f(x))\\,dx. $$",
    "| (point 2 is on the next page)"
  ],
  8: [
    "# The graph has measure 0; exercise: $|x| \\le 1$, $|y| \\le x^2$",
    "[thm] Proposition (continued): **2)** Let $f: [a,b] \\to \\mathbb{R}$ be an integrable function and $G_f = \\{(x, f(x)) \\in \\mathbb{R}^2 \\mid x \\in [a,b]\\}$. Then $G_f \\in \\mathcal{J}(\\mathbb{R}^2)$ and $\\mu(G_f) = 0$.",
    "[ex] **Exercise.** Let $A = \\{(x,y) \\in \\mathbb{R}^2 \\mid |x| \\le 1,\\ |y| \\le x^2\\}$. Show that $A \\in \\mathcal{J}(\\mathbb{R}^2)$ and determine $\\mu(A)$.",
    "[sol] $|x| \\le 1 \\iff -1 \\le x \\le 1 \\iff x \\in [-1,1]$.",
    "| $|y| \\le x^2 \\iff -x^2 \\le y \\le x^2$.",
    "@fig c12-bowtie The set A between the parabolas y = -x^2 and y = x^2, for x from -1 to 1",
    "Let $f, g: [-1,1] \\to \\mathbb{R}$, $f(x) = -x^2$, $g(x) = x^2$.",
    "$f, g$ continuous on $[-1,1] \\Rightarrow f, g$ integrable on $[-1,1]$.",
    "We have $f(x) \\le g(x)$ for all $x \\in [-1,1]$ and $A = \\Gamma_{f,g}$."
  ],
  9: [
    "# End of the exercise; operations with measurable sets",
    "[sol] (continued) Then $A \\in \\mathcal{J}(\\mathbb{R}^2)$ and",
    "| $$ \\mu(A) = \\int_{-1}^{1} (g(x) - f(x))\\,dx = \\int_{-1}^{1} (x^2 + x^2)\\,dx = 2\\,\\frac{x^3}{3}\\Big|_{-1}^{1} = \\frac{4}{3}. \\quad \\blacksquare $$",
    "[thm] Proposition: we have $\\mathcal{D}(\\mathbb{R}^p) \\subset \\mathcal{E}(\\mathbb{R}^p) \\subset \\mathcal{J}(\\mathbb{R}^p)$.",
    "[thm] Proposition: let $A, B \\in \\mathcal{E}(\\mathbb{R}^p)$. Then $A \\cup B \\in \\mathcal{E}(\\mathbb{R}^p)$ and $A \\setminus B \\in \\mathcal{E}(\\mathbb{R}^p)$ (it follows that $A \\cap B \\in \\mathcal{E}(\\mathbb{R}^p)$).",
    "[thm] Proposition: let $A, B \\in \\mathcal{J}(\\mathbb{R}^p)$. Then $A \\cup B \\in \\mathcal{J}(\\mathbb{R}^p)$ and $A \\setminus B \\in \\mathcal{J}(\\mathbb{R}^p)$ (it follows that $A \\cap B \\in \\mathcal{J}(\\mathbb{R}^p)$).",
    "[thm] Proposition: let $A, B \\in \\mathcal{J}(\\mathbb{R}^p)$ such that $A \\cap B = \\emptyset$. Then $\\mu(A \\cup B) = \\mu(A) + \\mu(B)$.",
    "[def] Jordan decomposition: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$. A finite family $\\mathcal{A} = (A_i)_{i=\\overline{1,n}} \\subset \\mathcal{J}(\\mathbb{R}^p)$, where $n \\in \\mathbb{N}^\\ast$, is called a **Jordan decomposition** of $A$ if:",
    "| 1. $A = \\displaystyle\\bigcup_{i=1}^{n} A_i$;",
    "| 2. (next page) $\\mu(A_i \\cap A_j) = 0$ for all $i \\ne j$."
  ],
  10: [
    "# Norm of a decomposition, intermediate points",
    "[def] Jordan decomposition (continued):",
    "| 2. $\\mu(A_i \\cap A_j) = 0$ for all $i, j \\in \\{1,\\dots,n\\}$, $i \\ne j$.",
    "[def] Let $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ be a Jordan decomposition of $A$.",
    "| 1. $\\|\\mathcal{A}\\| = \\max\\{\\text{diam}(A_i) \\mid i=\\overline{1,n}\\}$ is the **norm** of $\\mathcal{A}$, where",
    "| $$ \\text{diam}(A_i) = \\sup\\{d(\\alpha,\\beta) \\mid \\alpha, \\beta \\in A_i\\} \\quad \\forall\\, i=\\overline{1,n} $$",
    "| is the **diameter** of $A_i$; here $\\alpha = (\\alpha_1,\\dots,\\alpha_p)$ and $\\beta = (\\beta_1,\\dots,\\beta_p)$.",
    "| 2. A family $\\xi = (\\xi_i)_{i=\\overline{1,n}} \\subset A$ is called a **system of intermediate points** associated to $\\mathcal{A}$ if $\\xi_i \\in A_i$ for all $i=\\overline{1,n}$.",
    "[rem] 1) $\\forall A \\in \\mathcal{J}(\\mathbb{R}^p)$, $\\forall \\varepsilon > 0$, $\\exists \\mathcal{A}_\\varepsilon$ a Jordan decomposition of $A$ such that $\\|\\mathcal{A}_\\varepsilon\\| < \\varepsilon$.",
    "| 2) If $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ is a Jordan decomposition of $A$, then $\\mu(A) = \\displaystyle\\sum_{i=1}^{n} \\mu(A_i)$."
  ],
  11: [
    "# Riemann sums and integrable functions on $A$",
    "[ex] Let $A = [a,b] \\in \\mathcal{J}(\\mathbb{R})$ and $\\Delta: a = x_0 \\le x_1 \\le \\dots \\le x_n = b$ be a partition of $[a,b]$. The family $\\mathcal{A} = \\{[x_{i-1}, x_i] \\mid i=\\overline{1,n}\\}$ is a Jordan decomposition of $A$.",
    "[def] Riemann sum: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$, $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ a Jordan decomposition of $A$ and $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ a system of intermediate points associated to $\\mathcal{A}$. Let $f: A \\to \\mathbb{R}$ be a function. The **Riemann sum** associated to $f$, $\\mathcal{A}$ and $\\xi$ is given by",
    "| $$ \\sigma_{\\mathcal{A}}(f,\\xi) = \\sum_{i=1}^{n} f(\\xi_i)\\,\\mu(A_i). $$",
    "[def] Integrable function: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $f: A \\to \\mathbb{R}$. We say that $f$ is **integrable** (on $A$) if $\\exists I \\in \\mathbb{R}$ such that $\\forall \\varepsilon > 0$, $\\exists \\delta_\\varepsilon > 0$ with the property that for every Jordan decomposition $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ of $A$ with $\\|\\mathcal{A}\\| < \\delta_\\varepsilon$ and every system $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ of intermediate points associated to $\\mathcal{A}$, we have (next page)",
    "| $$ |I - \\sigma_{\\mathcal{A}}(f,\\xi)| < \\varepsilon. $$"
  ],
  12: [
    "# The multiple integral: notation",
    "[def] Integrable function (end of the definition): $|I - \\sigma_{\\mathcal{A}}(f,\\xi)| < \\varepsilon$.",
    "[rem] The number $I \\in \\mathbb{R}$ from the preceding definition, if it exists, is unique.",
    "[def] Notation: the number $I \\in \\mathbb{R}$ from the preceding definition, if it exists, is denoted by",
    "| $$ I = \\int_A f(x_1,\\dots,x_p)\\,dx_1 \\dots dx_p = \\int_A f(x)\\,dx. $$",
    "[def] Notations: in the context from above:",
    "| 1. if $p = 2$, we denote $I = \\displaystyle\\iint_A f(x,y)\\,dx\\,dy$;",
    "| 2. if $p = 3$, we denote $I = \\displaystyle\\iiint_A f(x,y,z)\\,dx\\,dy\\,dz$.",
    "[rem] In the context from above, we have",
    "| $$ I = \\int_A f(x)\\,dx = \\lim_{\\|\\mathcal{A}\\| \\to 0} \\sigma_{\\mathcal{A}}(f,\\xi). $$",
    "[ex] **Exercise.** Let $A \\in \\mathcal{J}(\\mathbb{R}^p)$ such that $\\mu(A) = 0$ and $f: A \\to \\mathbb{R}$. Show that $f$ is integrable (on $A$) and $\\displaystyle\\int_A f(x)\\,dx = 0$."
  ],
  13: [
    "# Integral over a null set; integral of a constant",
    "[sol] Let $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ be a Jordan decomposition of $A$ and $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ a system of intermediate points associated to $\\mathcal{A}$.",
    "| For all $i=\\overline{1,n}$: $A_i \\subset \\displaystyle\\bigcup_{i=1}^{n} A_i = A \\Rightarrow \\mu(A_i) \\le \\mu(A) = 0$. So",
    "| $$ \\sigma_{\\mathcal{A}}(f,\\xi) = \\sum_{i=1}^{n} f(\\xi_i)\\,\\mu(A_i) = \\sum_{i=1}^{n} f(\\xi_i) \\cdot 0 = 0. $$",
    "| Hence $\\displaystyle\\lim_{\\|\\mathcal{A}\\| \\to 0} \\sigma_{\\mathcal{A}}(f,\\xi) = 0$, i.e. $f$ is integrable (on $A$) and $\\displaystyle\\int_A f(x)\\,dx = 0$. $\\blacksquare$",
    "[ex] **Exercise.** Let $A \\in \\mathcal{J}(\\mathbb{R}^p)$, $\\gamma \\in \\mathbb{R}$ and $f: A \\to \\mathbb{R}$, $f(x) = \\gamma$. Show that $f$ is integrable (on $A$) and $\\displaystyle\\int_A f(x)\\,dx = \\gamma\\,\\mu(A)$.",
    "[sol] Let $\\mathcal{A} = (A_i)_{i=\\overline{1,n}}$ be a Jordan decomposition of $A$ and $\\xi = (\\xi_i)_{i=\\overline{1,n}}$ a system of intermediate points associated to $\\mathcal{A}$.",
    "| $$ \\sigma_{\\mathcal{A}}(f,\\xi) = \\sum_{i=1}^{n} f(\\xi_i)\\,\\mu(A_i) = \\sum_{i=1}^{n} \\gamma\\,\\mu(A_i) = \\dots $$"
  ],
  14: [
    "# Geometric interpretation: volume under a graph",
    "[sol] (continued)",
    "| $$ \\sigma_{\\mathcal{A}}(f,\\xi) = \\gamma \\sum_{i=1}^{n} \\mu(A_i) = \\gamma\\,\\mu(A). $$",
    "| Hence $\\displaystyle\\lim_{\\|\\mathcal{A}\\| \\to 0} \\sigma_{\\mathcal{A}}(f,\\xi) = \\gamma\\,\\mu(A)$, i.e. $f$ is integrable (on $A$) and $\\displaystyle\\int_A f(x)\\,dx = \\gamma\\,\\mu(A)$. $\\blacksquare$",
    "## Geometric interpretation of the multiple integral",
    "Let $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $f: A \\to \\mathbb{R}$ be an integrable function (on $A$).",
    "1. If $p = 2$ and $f(x,y) \\ge 0$ for all $(x,y) \\in A$, then $\\displaystyle\\iint_A f(x,y)\\,dx\\,dy$ represents the **volume** of the geometric figure between the plane $xOy$ and the graph of $f$.",
    "@fig c12-volume The solid with base A in the plane xOy, bounded above by the graph of f"
  ],
  15: [
    "# Area, volume, and when $f$ is integrable",
    "2. If $p = 2$ and $f(x,y) = 1$ for all $(x,y) \\in A$, then $\\displaystyle\\iint_A f(x,y)\\,dx\\,dy$ represents the **area** of $A$.",
    "3. If $p = 3$ and $f(x,y,z) = 1$ for all $(x,y,z) \\in A$, then $\\displaystyle\\iiint_A f(x,y,z)\\,dx\\,dy\\,dz$ represents the (geometric) **volume** of $A$.",
    "[thm] Proposition: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$ and $f: A \\to \\mathbb{R}$.",
    "| 1. If $f$ is continuous (on $A$) and **bounded** (on $A$), i.e. $\\exists M > 0$ such that $|f(x)| \\le M$ for all $x \\in A$, then $f$ is integrable (on $A$).",
    "| 2. If $A$ is compact and $f$ is continuous (on $A$), then $f$ is integrable (on $A$).",
    "[thm] Proposition: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$, $\\alpha \\in \\mathbb{R}$ and $f, g: A \\to \\mathbb{R}$ be two integrable functions (on $A$). Then $f + g$ and $\\alpha f$ are integrable (on $A$) and the formulas on the next page hold."
  ],
  16: [
    "# Linearity, monotonicity, restriction",
    "[thm] Proposition (continued):",
    "| $$ \\int_A (f+g)(x)\\,dx = \\int_A f(x)\\,dx + \\int_A g(x)\\,dx, $$",
    "| $$ \\int_A (\\alpha f)(x)\\,dx = \\alpha \\int_A f(x)\\,dx, $$",
    "| where $f + g: A \\to \\mathbb{R}$, $(f+g)(x) = f(x) + g(x)$ and $\\alpha f: A \\to \\mathbb{R}$, $(\\alpha f)(x) = \\alpha \\cdot f(x)$.",
    "| Moreover, if $f(x) \\le g(x)$ for all $x \\in A$, then",
    "| $$ \\int_A f(x)\\,dx \\le \\int_A g(x)\\,dx. $$",
    "[thm] Proposition: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$, $B \\in \\mathcal{J}(\\mathbb{R}^p)$ and $f: A \\cup B \\to \\mathbb{R}$ be an integrable function (on $A \\cup B$). Then $f$ is integrable on $A$ (i.e. $f|_A$ is integrable (on $A$)) and $f$ is integrable on $B$ (i.e. $f|_B$ is integrable (on $B$)).",
    "| (continued on the next page)"
  ],
  17: [
    "# Splitting the domain; Fubini's theorem",
    "[thm] Proposition (continued): moreover, if $\\mu(A \\cap B) = 0$, then",
    "| $$ \\int_{A \\cup B} f(x)\\,dx = \\int_A f(x)\\,dx + \\int_B f(x)\\,dx. $$",
    "[thm] Proposition: let $A \\in \\mathcal{J}(\\mathbb{R}^p)$, $B \\in \\mathcal{J}(\\mathbb{R}^p)$ and $f: A \\cup B \\to \\mathbb{R}$ be a **bounded** function. If $f$ is integrable on $A$ (i.e. $f|_A$ is integrable (on $A$)) and $f$ is integrable on $B$ (i.e. $f|_B$ is integrable (on $B$)), then $f$ is integrable (on $A \\cup B$).",
    "| Moreover, if $\\mu(A \\cap B) = 0$, then",
    "| $$ \\int_{A \\cup B} f(x)\\,dx = \\int_A f(x)\\,dx + \\int_B f(x)\\,dx. $$",
    "[thm] Fubini's theorem: let $B \\in \\mathcal{J}(\\mathbb{R}^p)$, $B$ compact, and $\\alpha, \\beta: B \\to \\mathbb{R}$ continuous such that $\\alpha(x) \\le \\beta(x)$ for all $x \\in B$. Let $A = \\{(x_1,\\dots,x_{p+1}) \\in \\mathbb{R}^{p+1} \\mid \\dots\\}$ (the condition is on the next page)."
  ],
  18: [
    "# Fubini's theorem (continued)",
    "[thm] Fubini's theorem (continued):",
    "| $$ \\begin{aligned} A = \\{(x_1,\\dots,x_{p+1}) \\in \\mathbb{R}^{p+1} \\mid {} & (x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1}) \\in B, \\\\ & \\alpha(x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1}) \\le x_j, \\\\ & x_j \\le \\beta(x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1})\\}, \\end{aligned} $$",
    "| where, by definition, $(x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1}) = (x_1,\\dots,x_{j-1},x_{j+1},\\dots,x_{p+1}) \\in B \\subset \\mathbb{R}^p$.",
    "| Let $f: A \\to \\mathbb{R}$ be a continuous function (on $A$). Then $A \\in \\mathcal{J}(\\mathbb{R}^{p+1})$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\begin{aligned} \\int_A f(x)\\,dx &= \\int_A f(x_1,\\dots,x_{p+1})\\,dx_1 \\dots dx_{p+1} \\\\ &= \\int_B \\left( \\int_{\\alpha(x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1})}^{\\beta(x_1,\\dots,\\widehat{x_j},\\dots,x_{p+1})} f(x_1,\\dots,x_{p+1})\\,dx_j \\right) \\\\ &\\qquad\\quad dx_1 \\dots dx_{j-1}\\,dx_{j+1} \\dots dx_{p+1}. \\end{aligned} $$",
    "## Particular cases of Fubini's theorem",
    "**1. Double integral**",
    "**i)** If $A = [a,b] \\times [c,d]$ and $f: A \\to \\mathbb{R}$ is a continuous function (continued on the next page)."
  ],
  19: [
    "# Double integrals: the three cases",
    "[thm] Case i), rectangle: if $A = [a,b] \\times [c,d]$ and $f: A \\to \\mathbb{R}$ is a continuous function (on $A$), then $A \\in \\mathcal{J}(\\mathbb{R}^2)$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\iint_A f(x,y)\\,dx\\,dy = \\int_a^b \\left( \\int_c^d f(x,y)\\,dy \\right) dx = \\int_c^d \\left( \\int_a^b f(x,y)\\,dx \\right) dy. $$",
    "[thm] Case ii), y between two graphs: if",
    "| $$ A = \\{(x,y) \\in \\mathbb{R}^2 \\mid x \\in [a,b],\\ \\alpha(x) \\le y \\le \\beta(x)\\}, $$",
    "| where $\\alpha, \\beta: [a,b] \\to \\mathbb{R}$ are two continuous functions (on $[a,b]$) such that $\\alpha(x) \\le \\beta(x)$ for all $x \\in [a,b]$, and $f: A \\to \\mathbb{R}$ is a continuous function (on $A$), then $A \\in \\mathcal{J}(\\mathbb{R}^2)$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\iint_A f(x,y)\\,dx\\,dy = \\int_a^b \\left( \\int_{\\alpha(x)}^{\\beta(x)} f(x,y)\\,dy \\right) dx. $$",
    "[thm] Case iii), x between two graphs: if",
    "| $$ A = \\{(x,y) \\in \\mathbb{R}^2 \\mid y \\in [c,d],\\ \\varphi(y) \\le x \\le \\psi(y)\\}, $$",
    "| where $\\varphi, \\psi: [c,d] \\to \\mathbb{R}$ are two continuous functions (on $[c,d]$) such that $\\varphi(y) \\le \\psi(y)$ for all $y \\in [c,d]$, and (continued on the next page)"
  ],
  20: [
    "# Case iii) formula; triple integral on a box",
    "[thm] Case iii), continued: $f: A \\to \\mathbb{R}$ is a continuous function (on $A$), then $A \\in \\mathcal{J}(\\mathbb{R}^2)$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\iint_A f(x,y)\\,dx\\,dy = \\int_c^d \\left( \\int_{\\varphi(y)}^{\\psi(y)} f(x,y)\\,dx \\right) dy. $$",
    "## 2. Triple integral",
    "[thm] Case i), box: if $A = [a,b] \\times [c,d] \\times [k,t]$ and $f: A \\to \\mathbb{R}$ is a continuous function (on $A$), then $A \\in \\mathcal{J}(\\mathbb{R}^3)$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\begin{aligned} \\iiint_A f(x,y,z)\\,dx\\,dy\\,dz &= \\int_a^b \\left( \\int_c^d \\left( \\int_k^t f(x,y,z)\\,dz \\right) dy \\right) dx \\\\ &= \\int_a^b \\left( \\int_k^t \\left( \\int_c^d f(x,y,z)\\,dy \\right) dz \\right) dx = \\dots \\end{aligned} $$"
  ],
  21: [
    "# Triple integral between two surfaces; exercise a)",
    "[thm] Case ii), z between two graphs: if $B \\in \\mathcal{J}(\\mathbb{R}^2)$, $B$ compact, and",
    "| $$ A = \\{(x,y,z) \\in \\mathbb{R}^3 \\mid (x,y) \\in B,\\ \\alpha(x,y) \\le z \\le \\beta(x,y)\\}, $$",
    "| where $\\alpha, \\beta: B \\to \\mathbb{R}$ are two continuous functions such that $\\alpha(x,y) \\le \\beta(x,y)$ for all $(x,y) \\in B$, and $f: A \\to \\mathbb{R}$ is a continuous function (on $A$), then $A \\in \\mathcal{J}(\\mathbb{R}^3)$, $A$ is compact, $f$ is integrable (on $A$) and",
    "| $$ \\iiint_A f(x,y,z)\\,dx\\,dy\\,dz = \\iint_B \\left( \\int_{\\alpha(x,y)}^{\\beta(x,y)} f(x,y,z)\\,dz \\right) dx\\,dy. $$",
    "And so on for the other variables.",
    "[ex] **Exercise.** Determine:",
    "| **a)** $\\displaystyle\\iint_A x\\,dx\\,dy$, where $A = [-1,2] \\times [1,3]$."
  ],
  22: [
    "# Exercise a): integral over a rectangle",
    "[ex] **a)** $\\displaystyle\\iint_A x\\,dx\\,dy$, where $A = [-1,2] \\times [1,3]$.",
    "@fig c12-rectangle The rectangle A = [-1,2] x [1,3]",
    "[sol] $A = [-1,2] \\times [1,3] \\Rightarrow A \\in \\mathcal{J}(\\mathbb{R}^2)$ and $A$ is compact.",
    "| Let $f: A \\to \\mathbb{R}$, $f(x,y) = x$. $f$ is continuous (on $A$).",
    "| $$ \\begin{aligned} \\iint_A f(x,y)\\,dx\\,dy &= \\int_{-1}^{2} \\left( \\int_1^3 x\\,dy \\right) dx = \\int_{-1}^{2} \\left( xy\\,\\Big|_{y=1}^{y=3} \\right) dx \\\\ &= \\int_{-1}^{2} x(3-1)\\,dx = 2\\,\\frac{x^2}{2}\\,\\Big|_{x=-1}^{x=2} = 4 - 1 = 3. \\quad \\blacksquare \\end{aligned} $$",
    "[ex] **b)** $\\displaystyle\\iint_A x\\,dx\\,dy$, where $A$ is the planar set bounded by $y = x^2 + 1$, $y = -x^2$, $x = 0$ and $x = 3$."
  ],
  23: [
    "# Exercise b): region between two parabolas",
    "@fig c12-parabolas The region A between y = -x^2 and y = x^2 + 1, for x from 0 to 3 (the y axis is compressed)",
    "[sol] $A = \\{(x,y) \\in \\mathbb{R}^2 \\mid x \\in [0,3],\\ -x^2 \\le y \\le x^2 + 1\\}$.",
    "| Let $\\alpha, \\beta: [0,3] \\to \\mathbb{R}$, $\\alpha(x) = -x^2$, $\\beta(x) = x^2 + 1$. $\\alpha, \\beta$ are continuous (on $[0,3]$).",
    "| $A \\in \\mathcal{J}(\\mathbb{R}^2)$ and $A$ is compact.",
    "| Let $f: A \\to \\mathbb{R}$, $f(x,y) = x$. $f$ is continuous (on $A$).",
    "| $$ \\iint_A f(x,y)\\,dx\\,dy = \\int_0^3 \\left( \\int_{-x^2}^{x^2+1} x\\,dy \\right) dx = \\dots $$"
  ],
  24: [
    "# End of b); exercise c): integral over a box",
    "[sol] (b, continued)",
    "| $$ \\begin{aligned} \\iint_A x\\,dx\\,dy &= \\int_0^3 \\left( xy\\,\\Big|_{y=-x^2}^{y=x^2+1} \\right) dx = \\int_0^3 x(x^2 + 1 + x^2)\\,dx \\\\ &= \\int_0^3 (2x^3 + x)\\,dx = 2\\,\\frac{x^4}{4}\\,\\Big|_{x=0}^{x=3} + \\frac{x^2}{2}\\,\\Big|_{x=0}^{x=3} \\\\ &= \\frac{81}{2} + \\frac{9}{2} = \\frac{90}{2} = 45. \\quad \\blacksquare \\end{aligned} $$",
    "[ex] **c)** $\\displaystyle\\iiint_A x\\,dx\\,dy\\,dz$, where $A = [-1,2] \\times [3,4] \\times [1,3]$.",
    "@fig c12-box The box A = [-1,2] x [3,4] x [1,3], with its shadow in the plane xOy",
    "[sol] $A = [-1,2] \\times [3,4] \\times [1,3] \\Rightarrow A \\in \\mathcal{J}(\\mathbb{R}^3)$ and $A$ is compact.",
    "| Let $f: A \\to \\mathbb{R}$, $f(x,y,z) = x$. $f$ is continuous (on $A$).",
    "~ Corrected: the notes write $f(x,y) = x$ in c); the function has three variables, $f(x,y,z) = x$."
  ],
  25: [
    "# Exercise c) (continued)",
    "[sol] (c, continued)",
    "| $$ \\begin{aligned} \\iiint_A f(x,y,z)\\,dx\\,dy\\,dz &= \\int_{-1}^{2} \\left( \\int_3^4 \\left( \\int_1^3 x\\,dz \\right) dy \\right) dx \\\\ &= \\int_{-1}^{2} \\left( \\int_3^4 \\left( xz\\,\\Big|_{z=1}^{z=3} \\right) dy \\right) dx \\\\ &= \\int_{-1}^{2} \\left( \\int_3^4 2x\\,dy \\right) dx \\\\ &= \\int_{-1}^{2} \\left( 2xy\\,\\Big|_{y=3}^{y=4} \\right) dx = \\int_{-1}^{2} 2x\\,dx \\\\ &= 2\\,\\frac{x^2}{2}\\,\\Big|_{x=-1}^{x=2} = 3. \\quad \\blacksquare \\end{aligned} $$"
  ]
}
});
