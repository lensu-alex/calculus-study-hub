// Typed slides for Course 5 and Course 6 (writer 3). Format: tools/DECK-GUIDE.md
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
c5: {
  1: [
    "# Exercise 1: topological analysis of a set",
    "[ex] **Exercise 1.** Perform the topological analysis of the set $A = [0,2) \\cup \\{3,4\\} \\subset \\mathbb{R}$.",
    "@scan 0.30 0.39",
    "The set $A$ on the real line.",
    "## 1) The interior $\\mathring{A}$",
    "$$ x \\in \\mathring{A} \\iff \\exists\\, r > 0 \\text{ such that } B(x,r) \\subset A, $$",
    "where $B(x,r) = (x-r, x+r)$ and $A = [0,2) \\cup \\{3,4\\}$.",
    "- $\\mathring{A} \\subset A$.",
    "- $(0,2) \\subset A$ and $(0,2)$ is an open set $\\Rightarrow (0,2) \\subset \\mathring{A}$.",
    "Hence",
    "$$ (0,2) \\subset \\mathring{A} \\subset [0,2) \\cup \\{3,4\\}. $$",
    "We check whether $0, 3, 4 \\in \\mathring{A}$:",
    "$$ 0 \\in \\mathring{A} \\iff \\exists\\, r > 0 \\text{ such that } (0-r, 0+r) \\subset A. $$"
  ],
  2: [
    "# Exercise 1 (continued): interior, then the derived set",
    "@scan 0.05 0.13",
    "Every interval $(-r, r)$ around 0 contains negative numbers, which are not in $A$.",
    "Then $0 \\notin \\mathring{A}$.",
    "$$ 3 \\in \\mathring{A} \\iff \\exists\\, r > 0 \\text{ such that } (3-r, 3+r) \\subset A. $$",
    "@scan 0.28 0.36",
    "- Hence $3 \\notin \\mathring{A}$.",
    "- Similarly, $4 \\notin \\mathring{A}$.",
    "Therefore $\\mathring{A} = (0,2)$.",
    "## 2) The derived set $A'$",
    "$$ x \\in A' \\iff \\forall\\, r > 0 \\text{ we have } B(x,r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset. $$",
    "@scan 0.80 0.89",
    "Let $x \\in \\mathbb{R} \\setminus A$, $x \\neq 2$.",
    "$$ x \\in A' \\iff \\forall\\, r > 0 \\text{ we have } (x-r, x+r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset. $$"
  ],
  3: [
    "# Exercise 1 (continued): the derived set $A' = [0,2]$",
    "@scan 0.04 0.12",
    "For $x < 0$, $x \\in (2,3)$, $x \\in (3,4)$ or $x > 4$, a small interval around $x$ misses $A$ completely.",
    "Hence $x \\notin A'$.",
    "Let $x \\in [0,2]$.",
    "$$ x \\in A' \\iff \\forall\\, r > 0 \\text{ we have } (x-r, x+r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset. $$",
    "@scan 0.40 0.48",
    "Every interval around 0, around a point of $(0,2)$ or around 2 meets $A$ in other points.",
    "Hence $x \\in A'$.",
    "Let $x \\in \\{3,4\\}$.",
    "$$ x \\in A' \\iff \\forall\\, r > 0 \\text{ we have } (x-r, x+r) \\cap (A \\setminus \\{x\\}) \\neq \\emptyset. $$",
    "@scan 0.72 0.79",
    "A small interval around 3 (or 4) contains no other point of $A$.",
    "Hence $x \\notin A'$.",
    "So $A' = [0,2]$."
  ],
  4: [
    "# Exercise 1 (continued): closure, boundary, isolated points",
    "## 3) The closure",
    "$$ \\overline{A} = A \\cup A' = [0,2] \\cup \\{3,4\\} $$",
    "## 4) The boundary",
    "$$ \\operatorname{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} = \\{0, 2, 3, 4\\} $$",
    "## 5) The isolated points",
    "$$ \\operatorname{Iso}(A) = A \\setminus A' = \\{3,4\\} $$"
  ],
  5: [
    "# The metric space $(\\mathbb{R}^n, d_2)$; bounded sets",
    "Let $n \\in \\mathbb{N}^{\\ast}$. We consider the metric space $(\\mathbb{R}^n, d_2)$, where $d_2 : \\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}$,",
    "$$ d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}. $$",
    "We denote $d \\overset{not}{=} d_2$.",
    "[def] Bounded set: A set $A \\subset \\mathbb{R}^n$ is called **bounded** if there exist $a_1, a_2, \\dots, a_n, b_1, b_2, \\dots, b_n \\in \\mathbb{R}$ such that",
    "| $$ A \\subset [a_1,b_1] \\times [a_2,b_2] \\times \\dots \\times [a_n,b_n]. $$",
    "[thm] Proposition: Let $A \\subset \\mathbb{R}^n$. The following statements are equivalent:",
    "| 1. $A$ is bounded;",
    "| 2. $\\exists\\, x \\in \\mathbb{R}^n, \\exists\\, r > 0$ such that $A \\subset B(x,r)$."
  ],
  6: [
    "# Heine-Borel theorem; compactness examples",
    "[thm] Theorem (Heine-Borel): Let $A \\subset \\mathbb{R}^n$. The following statements are equivalent:",
    "| 1. $A$ is closed and bounded;",
    "| 2. $A$ is compact.",
    "[ex] Study whether the following sets $K \\subset \\mathbb{R}$ are compact.",
    "| - a) $K = \\mathbb{N}$: $K$ is not bounded $\\Rightarrow$ $K$ is not compact.",
    "| - b) $K = (0,1]$: $\\overline{K} = [0,1] \\supsetneq K \\Rightarrow K$ is not closed $\\Rightarrow K$ is not compact.",
    "| - c) $K = [0,1] \\cup \\{2\\}$: $K \\subset [0,2] \\Rightarrow K$ is bounded, and $\\overline{K} = [0,1] \\cup \\{2\\} = K \\Rightarrow K$ is closed; therefore $K$ is compact."
  ],
  7: [
    "# The limit of a function at a point",
    "[def] Limit at a point: Let $(X,\\tau_1)$, $(Y,\\tau_2)$ be two topological spaces, $\\emptyset \\neq A \\subset X$, $a \\in A'$, $f : A \\to Y$ and $l \\in Y$. We say that $l$ is **a limit of $f$ at the point $a$** and write $\\lim_{x \\to a} f(x) = l$ if $\\forall\\, W \\in \\mathcal{V}_l$, $\\exists\\, V \\in \\mathcal{V}_a$ such that",
    "| $$ f\\big[(V \\cap A) \\setminus \\{a\\}\\big] \\subset W $$",
    "| (i.e. $\\forall\\, x \\in (V \\cap A) \\setminus \\{a\\}$, we have $f(x) \\in W$).",
    "[rem] In general, the limit of a function at a point is not unique.",
    "[rem] In the context of the preceding definition, if $(Y,\\tau_2)$ is a separated (Hausdorff) topological space, then $f$ can have at most one limit at the point $a$."
  ],
  8: [
    "# Sequential characterisation of limits; the extended real line",
    "[thm] Proposition: Let $(X,d_1)$, $(Y,d_2)$ be two metric spaces, $\\emptyset \\neq A \\subset X$, $a \\in A'$, $f : A \\to Y$ and $l \\in Y$. The following statements are equivalent:",
    "| 1. $\\lim_{x \\to a} f(x) = l$;",
    "| 2. $\\forall\\, (x_n)_n \\subset A \\setminus \\{a\\}$ such that $\\lim_{n\\to\\infty} x_n \\overset{d_1}{=} a$, we have $\\lim_{n\\to\\infty} f(x_n) \\overset{d_2}{=} l$.",
    "[thm] Proposition: We consider $\\overline{\\mathbb{R}} \\overset{not}{=} \\mathbb{R} \\cup \\{\\pm\\infty\\}$, the bijective function $\\varphi : \\overline{\\mathbb{R}} \\to [-1,1]$,",
    "| $$ \\varphi(x) = \\begin{cases} -1, & x = -\\infty \\\\ \\dfrac{x}{1+|x|}, & x \\in \\mathbb{R} \\\\ 1, & x = +\\infty \\end{cases} $$",
    "| and (continued on the next page)"
  ],
  9: [
    "# A metric on $\\overline{\\mathbb{R}}$; remarkable limits",
    "[thm] Proposition (continued): $\\overline{d} : \\overline{\\mathbb{R}} \\times \\overline{\\mathbb{R}} \\to \\mathbb{R}$, $\\overline{d}(x,y) = |\\varphi(x) - \\varphi(y)|$. The pair $(\\overline{\\mathbb{R}}, \\overline{d})$ is a metric space.",
    "## Remarkable limits",
    "1. $\\displaystyle\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$",
    "2. $\\displaystyle\\lim_{x\\to 0} \\frac{\\arcsin x}{x} = 1$",
    "3. $\\displaystyle\\lim_{x\\to 0} \\frac{\\operatorname{tg} x}{x} = 1$",
    "4. $\\displaystyle\\lim_{x\\to 0} \\frac{\\operatorname{arctg} x}{x} = 1$",
    "5. $\\displaystyle\\lim_{x\\to 0} (1+x)^{\\frac{1}{x}} = e$",
    "6. $\\displaystyle\\lim_{x\\to \\infty} \\left(1+\\frac{1}{x}\\right)^{x} = e$",
    "7. $\\displaystyle\\lim_{x\\to 0} \\frac{\\ln(1+x)}{x} = 1$",
    "8. $\\displaystyle\\lim_{x\\to 0} \\frac{a^x - 1}{x} = \\ln a$, $\\ a > 0$",
    "9. $\\displaystyle\\lim_{x\\to 0} \\frac{(1+x)^r - 1}{x} = r$, $\\ r \\in \\mathbb{R}$",
    "~ The notes number the arctg limit as a second 3); it is item 4. Here $\\operatorname{tg} = \\tan$ and $\\operatorname{arctg} = \\arctan$."
  ],
  10: [
    "# Continuous functions: induced topology and induced metric",
    "[thm] Proposition: Let $(X,\\tau)$ be a topological space and $\\emptyset \\neq A \\subset X$. Let $\\tau_A = \\{D \\cap A \\mid D \\in \\tau\\}$. Then $(A, \\tau_A)$ is a topological space.",
    "[def] Induced topology: The topology $\\tau_A$ from the preceding proposition is called the **topology induced by the set $A$**.",
    "[thm] Proposition: Let $(X,d)$ be a metric space, $\\emptyset \\neq A \\subset X$ and $d_A : A \\times A \\to \\mathbb{R}$, $d_A(x,y) = d(x,y)$. Then $(A, d_A)$ is a metric space.",
    "[def] Induced metric: The metric $d_A$ from the preceding proposition is called the **metric induced by the set $A$**."
  ],
  11: [
    "# Continuity at a point",
    "[rem] Notation: In the context above, when it is clear, we denote $d_A \\overset{not}{=} d$.",
    "[def] Continuity at a point: Let $(X,\\tau_1)$, $(Y,\\tau_2)$ be two topological spaces, $\\emptyset \\neq A \\subset X$, $a \\in A$ and $f : A \\to Y$. We say that $f$ is **continuous at the point $a$** if $\\forall\\, W \\in \\mathcal{V}_{f(a)}$, $\\exists\\, V \\in \\mathcal{V}_a$ such that",
    "| $$ f(V \\cap A) \\subset W $$",
    "| (i.e. $\\forall\\, x \\in V \\cap A$ we have $f(x) \\in W$).",
    "[rem] In the context of the preceding definition, we say that $f$ is **continuous (on $A$)** if $f$ is continuous at every $a \\in A$."
  ],
  12: [
    "# Examples of continuous functions; composition",
    "[ex] Let $(X,\\tau_1)$, $(Y,\\tau_2)$ be topological spaces, $\\emptyset \\neq A \\subset X$ and $y_0 \\in Y$.",
    "| 1. The identity function $1_A : A \\to A \\subset X$ is continuous (on $A$).",
    "| 2. The constant function $f : A \\to Y$, $f(x) = y_0$, is continuous (on $A$).",
    "[thm] Proposition (composition): Let $(X,\\tau_1)$, $(Y,\\tau_2)$, $(Z,\\tau_3)$ be topological spaces, $\\emptyset \\neq A \\subset X$, $a \\in A$, $f : A \\to Y$ a function continuous at $a$ and $g : Y \\to Z$ a function continuous at $f(a)$. Then the function $h : A \\to Z$, $h = g \\circ f$, is continuous at $a$.",
    "~ Corrected: the notes write $\\emptyset = A$; it should be $\\emptyset \\neq A$."
  ],
  13: [
    "# Continuity with $\\varepsilon$ and $\\delta$",
    "[rem] 1) Let $(X,\\tau)$ be a topological space, $\\emptyset \\neq A \\subset X$, $a \\in A$ and $f : A \\to \\mathbb{R}$. Then $f$ is continuous at $a$ if and only if $\\forall\\, \\varepsilon > 0$, $\\exists\\, V_\\varepsilon \\in \\mathcal{V}_a$ such that, $\\forall\\, x \\in V_\\varepsilon \\cap A$, we have",
    "| $$ |f(x) - f(a)| < \\varepsilon. $$",
    "[rem] 2) Let $(X,d_1)$, $(Y,d_2)$ be metric spaces, $\\emptyset \\neq A \\subset X$, $a \\in A$ and $f : A \\to Y$. Then $f$ is continuous at $a$ if and only if, $\\forall\\, \\varepsilon > 0$, $\\exists\\, \\delta_\\varepsilon > 0$ such that, $\\forall\\, x \\in B(a,\\delta_\\varepsilon) \\cap A$, we have $f(x) \\in B(f(a),\\varepsilon)$",
    "| (i.e. $\\forall\\, x \\in A$ with the property that $d_1(x,a) < \\delta_\\varepsilon$, we have $d_2(f(x), f(a)) < \\varepsilon$)."
  ],
  14: [
    "# Continuity on $\\mathbb{R}$ and at $+\\infty$",
    "[rem] 3) Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $a \\in A$ and $f : A \\to \\mathbb{R}$. Then $f$ is continuous at $a$ if and only if, $\\forall\\, \\varepsilon > 0$, $\\exists\\, \\delta_\\varepsilon > 0$ such that $\\forall\\, x \\in A$ with the property that $|x - a| < \\delta_\\varepsilon$, we have $|f(x) - f(a)| < \\varepsilon$.",
    "[rem] 4) Let $\\emptyset \\neq A \\subset \\overline{\\mathbb{R}} = \\mathbb{R} \\cup \\{\\pm\\infty\\}$ such that $+\\infty \\in A$, and $f : A \\to \\mathbb{R}$. Then $f$ is continuous at $+\\infty$ if and only if $\\forall\\, \\varepsilon > 0$, $\\exists\\, \\delta_\\varepsilon > 0$ such that, $\\forall\\, x \\in A$ with the property that $x > \\delta_\\varepsilon$, we have $|f(x) - f(+\\infty)| < \\varepsilon$.",
    "[rem] 5) Let $\\emptyset \\neq A \\subset \\overline{\\mathbb{R}}$ such that $+\\infty \\in A$, and $f : A \\to \\overline{\\mathbb{R}}$ with $f(+\\infty) = +\\infty$. Then $f$ is continuous at $+\\infty$ if and only if $\\forall\\, \\varepsilon > 0$, $\\exists\\, \\delta_\\varepsilon > 0$ such that, $\\forall\\, x \\in A$ with the property that $x > \\delta_\\varepsilon$, we have $f(x) > \\varepsilon$.",
    "~ Corrected: in 5) the notes write $A \\subset \\mathbb{R}$ and $f : A \\to \\mathbb{R}$; since $+\\infty \\in A$ and $f(+\\infty) = +\\infty$, it must be $A \\subset \\overline{\\mathbb{R}}$ and $f : A \\to \\overline{\\mathbb{R}}$. Items 3) and 5) say \"if\" in the notes; like 4), they are \"if and only if\"."
  ],
  15: [
    "# Characterisations of continuity on a space",
    "[thm] Proposition: Let $(X,\\tau_1)$ and $(Y,\\tau_2)$ be topological spaces and $f : X \\to Y$. The following statements are equivalent:",
    "| 1. $f$ is continuous (on $X$);",
    "| 2. $\\forall\\, D \\in \\tau_2$, we have $f^{-1}(D) \\in \\tau_1$ (preimages of open sets are open);",
    "| 3. $\\forall\\, F \\subset Y$, $F$ closed (i.e. $\\complement F \\in \\tau_2$), we have that $f^{-1}(F) \\subset X$ is closed (i.e. $\\complement f^{-1}(F) \\in \\tau_1$);",
    "| 4. $\\forall\\, B \\subset Y$, we have $f^{-1}(\\overline{B}) \\supset \\overline{f^{-1}(B)}$;",
    "| 5. $\\forall\\, A \\subset X$, we have $f(\\overline{A}) \\subset \\overline{f(A)}$."
  ],
  16: [
    "# Compact image; sequential continuity",
    "[thm] Proposition: Let $(X,\\tau_1)$, $(Y,\\tau_2)$ be topological spaces, $f : X \\to Y$ continuous (on $X$) and $A \\subset X$, $A$ compact. Then $f(A) \\subset Y$ is compact.",
    "[thm] Proposition: Let $(X,d_1)$, $(Y,d_2)$ be metric spaces, $\\emptyset \\neq A \\subset X$, $a \\in A$ and $f : A \\to Y$. The following are equivalent:",
    "| 1. $f$ is continuous at $a$;",
    "| 2. $\\forall\\, (x_n)_n \\subset A$ such that $\\lim_{n\\to\\infty} x_n \\overset{d_1}{=} a$, we have $\\lim_{n\\to\\infty} f(x_n) \\overset{d_2}{=} f(a)$.",
    "[thm] Proposition: Let $(X,\\tau_1)$, $(Y,\\tau_2)$ be topological spaces, $\\emptyset \\neq A \\subset X$, $a \\in A \\cap A'$ and $f : A \\to Y$. The following are equivalent: (continued on the next page)"
  ],
  17: [
    "# Weierstrass theorem; operations with continuous functions",
    "[thm] Proposition (continued):",
    "| 1. $f$ is continuous at $a$;",
    "| 2. $\\lim_{x \\to a} f(x) = f(a)$.",
    "[thm] Theorem (extreme values): Let $(X,\\tau)$ be a topological space, $\\emptyset \\neq K \\subset X$, $K$ compact and $f : K \\to \\mathbb{R}$ a continuous function (on $K$). Then $\\exists\\, x^{\\ast}, x_{\\ast} \\in K$ such that",
    "| $$ f(x^{\\ast}) = \\max\\{f(x) \\mid x \\in K\\} \\quad\\text{and}\\quad f(x_{\\ast}) = \\min\\{f(x) \\mid x \\in K\\}. $$",
    "[thm] Proposition: Let $(X,\\tau)$ be a topological space, $\\emptyset \\neq A \\subset X$, $a \\in A$, $\\alpha \\in \\mathbb{R}$ and $f, g : A \\to \\mathbb{R}$ two functions continuous at $a$. Then $f+g$, $f \\cdot g$, $\\alpha f$, $|f| : A \\to \\mathbb{R}$,",
    "| $$ (f+g)(x) = f(x) + g(x), \\quad (f \\cdot g)(x) = f(x) \\cdot g(x), \\quad (\\alpha f)(x) = \\alpha f(x), \\quad |f|(x) = |f(x)|, $$",
    "| are continuous at $a$. Moreover, if $f(x) \\neq 0$ $\\forall\\, x \\in A$, then $\\frac{1}{f} : A \\to \\mathbb{R}$, (continued on the next page)",
    "~ Corrected: the notes write $(f+g)(x) = f(x)$; it should be $(f+g)(x) = f(x) + g(x)$."
  ],
  18: [
    "# Operations (end); the default metric on $\\mathbb{R}^n$",
    "[thm] Proposition (continued): $\\left(\\frac{1}{f}\\right)(x) = \\frac{1}{f(x)}$, is continuous at $a$.",
    "[rem] Let $n \\in \\mathbb{N}^{\\ast}$. If we don't specify otherwise, we consider $\\mathbb{R}^n$ as a metric space with the distance $d_2 \\overset{not}{=} d$.",
    "| If $n = 1$, then $d_2 \\overset{not}{=} d : \\mathbb{R} \\times \\mathbb{R} \\to \\mathbb{R}$, $d_2(x,y) = |x - y|$."
  ],
  19: [
    "# Differentiable functions",
    "Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $a \\in A \\cap A'$ and $f : A \\to \\mathbb{R}$.",
    "[def] Derivative: 1) We say that $f$ **has a derivative at the point $a$** if there exists (in $\\overline{\\mathbb{R}}$) the limit",
    "| $$ \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}. $$",
    "| 2) We say that $f$ is **differentiable at the point $a$** if the limit $\\displaystyle\\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}$ exists and is finite.",
    "[rem] Notation: In the context of the preceding definition, if $f$ has a derivative at $a$, we denote",
    "| $$ f'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}. $$"
  ],
  20: [
    "# The derivative function; differentiable implies continuous",
    "[def] Differentiable on a set: In the context of the preceding definition, if there exists $\\emptyset \\neq B \\subset A$ such that $f$ is differentiable at every element $x \\in B$, we say that $f$ is **differentiable on $B$** and we define the function",
    "| $$ f' : B \\to \\mathbb{R}, \\quad x \\mapsto f'(x). $$",
    "[thm] Theorem: If $f$ is differentiable at $a$, then $f$ is continuous at $a$.",
    "[rem] The converse of the preceding theorem is false."
  ],
  21: [
    "# Operations with differentiable functions",
    "[thm] Proposition: Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $a \\in A \\cap A'$, $\\alpha \\in \\mathbb{R}$ and $f, g : A \\to \\mathbb{R}$ two functions differentiable at $a$. Then:",
    "| 1. $f+g : A \\to \\mathbb{R}$, $(f+g)(x) = f(x) + g(x)$, is differentiable at $a$;",
    "| 2. $\\alpha f : A \\to \\mathbb{R}$, $(\\alpha f)(x) = \\alpha f(x)$, is differentiable at $a$;",
    "| 3. $f \\cdot g : A \\to \\mathbb{R}$, $(f g)(x) = f(x) \\cdot g(x)$, is differentiable at $a$;",
    "| 4. If $f(x) \\neq 0$, $\\forall\\, x \\in A$, then $\\frac{1}{f} : A \\to \\mathbb{R}$, $\\left(\\frac{1}{f}\\right)(x) = \\frac{1}{f(x)}$, is differentiable at $a$.",
    "~ Corrected: the notes write $\\emptyset = A$; it should be $\\emptyset \\neq A$."
  ],
  22: [
    "# Rules of differentiation",
    "[thm] Proposition (continued). Moreover:",
    "| - i) $(f+g)'(a) = f'(a) + g'(a)$",
    "| - ii) $(\\alpha f)'(a) = \\alpha f'(a)$",
    "| - iii) $(f \\cdot g)'(a) = f'(a) \\cdot g(a) + f(a) \\cdot g'(a)$",
    "| - iv) $\\displaystyle\\left(\\frac{1}{f}\\right)'(a) = \\frac{-f'(a)}{f^2(a)}$",
    "| - v) If $g(x) \\neq 0$, $\\forall\\, x \\in A$, then $\\displaystyle\\left(\\frac{f}{g}\\right)'(a) = \\frac{f'(a)\\, g(a) - f(a)\\, g'(a)}{g^2(a)}$",
    "~ Corrected: in ii) the notes write $\\alpha f(a)$ (the prime is missing), and in v) the denominator is written $f^2(a)$; it is $g^2(a)$."
  ]
},
c6: {
  1: [
    "# Chain rule; local minimum and maximum points",
    "[thm] Theorem (chain rule): Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $a \\in A \\cap A'$, and $f : A \\to B$ differentiable at $a$, where $\\emptyset \\neq B \\subset \\mathbb{R}$. Let $g : B \\to \\mathbb{R}$. Assume that $f(a) \\in B \\cap B'$ and that $g$ is differentiable at $f(a)$. Then $g \\circ f : A \\to \\mathbb{R}$ is differentiable at $a$ and",
    "| $$ (g \\circ f)'(a) = g'(f(a)) \\cdot f'(a). $$",
    "[def] Local extremum points: Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $f : A \\to \\mathbb{R}$ and $a \\in A$. We say that $a$ is a:",
    "| 1. **local minimum point** of $f$ if $\\exists\\, V \\in \\mathcal{V}_a$ such that $f(a) \\le f(x)$, $\\forall\\, x \\in V \\cap A$;",
    "| 2. **local maximum point** of $f$ if $\\exists\\, V \\in \\mathcal{V}_a$ such that $f(a) \\ge f(x)$, $\\forall\\, x \\in V \\cap A$;",
    "~ Corrected: the notes write \"local minimum point of A\"; it should be \"of f\"."
  ],
  2: [
    "# Local extremum; Fermat's theorem",
    "[def] Local extremum points (continued):",
    "| 3. **local extremum point** of $f$ if $a$ is a local minimum or a local maximum point of $f$.",
    "[thm] Theorem (Fermat): Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $f : A \\to \\mathbb{R}$ and $a \\in A$ such that:",
    "| 1. $a \\in \\mathring{A}$;",
    "| 2. $a$ is a local extremum point of $f$;",
    "| 3. $f$ is differentiable at $a$.",
    "| Then $f'(a) = 0$."
  ],
  3: [
    "# Rolle's theorem; Lagrange's theorem",
    "[thm] Theorem (Rolle): Let $a, b \\in \\mathbb{R}$, $a < b$, and $f : [a,b] \\to \\mathbb{R}$ such that:",
    "| 1. $f$ is continuous on $[a,b]$;",
    "| 2. $f$ is differentiable on $(a,b)$;",
    "| 3. $f(a) = f(b)$.",
    "| Then $\\exists\\, c \\in (a,b)$ such that $f'(c) = 0$.",
    "[thm] Theorem (Lagrange, mean value theorem): Let $a, b \\in \\mathbb{R}$, $a < b$, and $f : [a,b] \\to \\mathbb{R}$ such that:",
    "| 1. $f$ is continuous on $[a,b]$;",
    "| 2. $f$ is differentiable on $(a,b)$.",
    "| Then $\\exists\\, c \\in (a,b)$ such that",
    "| $$ f'(c) = \\frac{f(b) - f(a)}{b - a}. $$"
  ],
  4: [
    "# Corollary: the sign of $f'$ and monotonicity",
    "[thm] Corollary: Let $I \\subset \\mathbb{R}$ be a nondegenerate interval (i.e. $I \\neq \\emptyset$ and $I$ is not reduced to a single point) and $f : I \\to \\mathbb{R}$ a differentiable function (on $I$). Then:",
    "| 1. $(f'(x) = 0\\ \\forall\\, x \\in I) \\iff (f$ is constant on $I)$;",
    "| 2. $(f'(x) \\ge 0\\ \\forall\\, x \\in I) \\iff (f$ is increasing on $I)$;",
    "| - 2') $(f'(x) > 0\\ \\forall\\, x \\in I) \\Rightarrow (f$ is strictly increasing on $I)$;",
    "| 3. $(f'(x) \\le 0\\ \\forall\\, x \\in I) \\iff (f$ is decreasing on $I)$;",
    "| - 3') $(f'(x) < 0\\ \\forall\\, x \\in I) \\Rightarrow (f$ is strictly decreasing on $I)$."
  ],
  5: [
    "# Derivative at a point from the limit of $f'$; Cauchy's theorem",
    "[thm] Corollary: Let $I \\subset \\mathbb{R}$ be a nondegenerate interval, $a \\in I$ and $f : I \\to \\mathbb{R}$ such that:",
    "| 1. $f$ is continuous on $I$;",
    "| 2. $f$ is differentiable on $I \\setminus \\{a\\}$;",
    "| 3. $\\exists \\lim_{x \\to a} f'(x) \\overset{not}{=} l \\in \\mathbb{R} \\cup \\{\\pm\\infty\\}$.",
    "| Then $f$ has a derivative at $a$ and $f'(a) = l$.",
    "[thm] Theorem (Cauchy): Let $a, b \\in \\mathbb{R}$, $a < b$, and $f, g : [a,b] \\to \\mathbb{R}$ such that:",
    "| 1. $f, g$ are continuous on $[a,b]$;",
    "| 2. $f, g$ are differentiable on $(a,b)$.",
    "| Then $\\exists\\, c \\in (a,b)$ such that",
    "| $$ f'(c)\\,\\big(g(b) - g(a)\\big) = g'(c)\\,\\big(f(b) - f(a)\\big). $$"
  ],
  6: [
    "# Darboux's theorem; L'Hospital's theorem",
    "[thm] Theorem (Darboux): Let $I \\subset \\mathbb{R}$ be a nondegenerate interval and $f : I \\to \\mathbb{R}$ differentiable (on $I$). Then, for any interval $J \\subset I$, $f'(J)$ is an interval.",
    "~ Corrected: the notes write $f(J)$; the Darboux theorem is about the derivative, $f'(J)$ (a derivative has the intermediate value property).",
    "[thm] Theorem (L'Hospital): Let $a, b \\in \\overline{\\mathbb{R}}$, $a < b$, and $I \\subset \\mathbb{R}$ an interval such that $(a,b) \\subset I \\subset [a,b]$, $x_0 \\in I$ and $f, g : I \\setminus \\{x_0\\} \\to \\mathbb{R}$ with the following properties:",
    "| 1. $\\lim_{x \\to x_0} f(x) = \\lim_{x \\to x_0} g(x) = 0$ (resp. $\\lim_{x \\to x_0} |f(x)| = \\lim_{x \\to x_0} |g(x)| = \\infty$);",
    "| (continued on the next page)",
    "~ Corrected: in 1) the notes omit \"= 0\" (the case $\\frac{0}{0}$; the \"resp.\" case is $\\frac{\\infty}{\\infty}$)."
  ],
  7: [
    "# L'Hospital's theorem (continued)",
    "[thm] Theorem (L'Hospital, continued):",
    "| 2. $f$ and $g$ are differentiable (on $I \\setminus \\{x_0\\}$) and $g'(x) \\neq 0$, $\\forall\\, x \\in I \\setminus \\{x_0\\}$;",
    "| 3. $\\exists \\lim_{x \\to x_0} \\dfrac{f'(x)}{g'(x)} \\overset{not}{=} l \\in \\overline{\\mathbb{R}} \\overset{not}{=} \\mathbb{R} \\cup \\{\\pm\\infty\\}$.",
    "| Then:",
    "| - i) $g(x) \\neq 0$, $\\forall\\, x \\in I \\setminus \\{x_0\\}$ (resp. $\\exists\\, V \\in \\mathcal{V}_{x_0}$ such that $g(x) \\neq 0$, $\\forall\\, x \\in V \\cap (I \\setminus \\{x_0\\})$);",
    "| - ii) $\\exists \\lim_{x \\to x_0} \\dfrac{f(x)}{g(x)}$ and $\\lim_{x \\to x_0} \\dfrac{f(x)}{g(x)} = l$."
  ],
  8: [
    "# The second derivative",
    "Let $\\emptyset \\neq A \\subset \\mathbb{R}$, $a \\in A \\cap A'$ and $f : A \\to \\mathbb{R}$.",
    "[def] Twice differentiable at a point: We say that $f$ is **twice differentiable at $a$** if $\\exists\\, V \\in \\mathcal{V}_a$ such that $f$ is differentiable on $V \\cap A$ and $f' : V \\cap A \\to \\mathbb{R}$ is differentiable at $a$. The derivative of $f'$ at $a$ is called the **second derivative of $f$ at $a$** (or the derivative of second order at $a$) and it is denoted by $f''(a)$ or $f^{(2)}(a)$.",
    "[def] Second derivative: If $f$ is twice differentiable on a non-void set $\\emptyset \\neq B \\subset A$, we can define the function",
    "| $$ f'' : B \\to \\mathbb{R}, \\quad x \\mapsto f''(x), $$",
    "| and we call this function the **second derivative of $f$** (or the derivative of second order)."
  ],
  9: [
    "# The $n$-th derivative; functions of class $C^n$",
    "[rem] Similarly, we can define the $n$-th derivative of $f$, denoted by $f^{(n)}$, $\\forall\\, n \\in \\mathbb{N}$, $n \\ge 3$.",
    "Let $I \\subset \\mathbb{R}$ be a nondegenerate interval, $n \\in \\mathbb{N}$ and $f : I \\to \\mathbb{R}$.",
    "[def] Class $C^n$: We say that $f$ is **of class $C^n$** (on $I$) if $f$ is $n$ times differentiable (on $I$) and $f^{(n)} : I \\to \\mathbb{R}$ is continuous (on $I$).",
    "[rem] Notation:",
    "| $$ C^n(I) = \\{g : I \\to \\mathbb{R} \\mid g \\text{ is of class } C^n \\text{ (on } I)\\} $$",
    "| $$ C^0(I) \\overset{not}{=} C(I) = \\{g : I \\to \\mathbb{R} \\mid g \\text{ is continuous (on } I)\\} $$"
  ],
  10: [
    "# Class $C^\\infty$; Taylor's formula",
    "[def] Class $C^\\infty$: We say that $f$ is **of class $C^\\infty$** (on $I$) if $f$ is infinitely many times differentiable.",
    "[rem] Notation:",
    "| $$ C^\\infty(I) = \\{g : I \\to \\mathbb{R} \\mid g \\text{ is of class } C^\\infty \\text{ (on } I)\\} $$",
    "[thm] Theorem (Taylor's formula with Lagrange remainder): Let $I \\subset \\mathbb{R}$ be a nondegenerate interval, $a \\in I$, $n \\in \\mathbb{N}$ and $f : I \\to \\mathbb{R}$ such that $f$ is $n+1$ times differentiable (on $I$). Then, $\\forall\\, x \\in I$, $x \\neq a$, $\\exists\\, c$ between $a$ and $x$ (i.e. $c \\in (a,x)$ or $c \\in (x,a)$) such that (continued on the next page)"
  ],
  11: [
    "# Taylor's formula (continued); antiderivatives",
    "[thm] Theorem (Taylor, continued):",
    "| $$ f(x) = \\underbrace{f(a) + \\frac{f'(a)}{1!}(x-a) + \\dots + \\frac{f^{(n)}(a)}{n!}(x-a)^n}_{\\overset{not}{=}\\ T_n(x)} + \\underbrace{\\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}}_{\\overset{not}{=}\\ R_n(x)} $$",
    "| - $T_n(x)$ is the **Taylor polynomial of order $n$**;",
    "| - $R_n(x)$ is the **Lagrange remainder of order $n$**.",
    "[rem] $T_n(x)$, $R_n(x)$ and $c$ from the preceding theorem depend on $n$, $x$, $a$ and $f$.",
    "[def] Antiderivative: Let $I \\subset \\mathbb{R}$ be a nondegenerate interval and $f, F : I \\to \\mathbb{R}$ such that $F$ is differentiable (on $I$) and $F'(x) = f(x)$, $\\forall\\, x \\in I$. We say that $F$ is an **antiderivative** of $f$.",
    "~ Corrected: the notes write \"I is an antiderivative of f\"; it is $F$."
  ],
  12: [
    "# Uniformly continuous functions",
    "[def] Uniform continuity: Let $(X,d_1)$ and $(Y,d_2)$ be metric spaces, $\\emptyset \\neq A \\subset X$ and $f : A \\to Y$. We say that $f$ is **uniformly continuous** (on $A$) if $\\forall\\, \\varepsilon > 0$, $\\exists\\, \\delta_\\varepsilon > 0$ such that $\\forall\\, x, y \\in A$ with the property that $d_1(x,y) < \\delta_\\varepsilon$, we have",
    "| $$ d_2(f(x), f(y)) < \\varepsilon. $$",
    "[thm] Proposition: In the context of the preceding definition, if $f$ is uniformly continuous (u.c.) on $A$, then $f$ is continuous on $A$."
  ],
  13: [
    "# Compact domain gives u.c.; sequential criterion",
    "[rem] The converse of the previous proposition is false.",
    "[thm] Proposition: In the context of the preceding definition, if $A$ is compact and $f$ is continuous (on $A$), then $f$ is u.c. (on $A$).",
    "[thm] Proposition: Let $(X,d_1)$, $(Y,d_2)$ be metric spaces, $\\emptyset \\neq A \\subset X$ and $f : A \\to Y$. The following are equivalent:",
    "| 1. $f$ is u.c. (on $A$);",
    "| 2. $\\forall\\, (x_n)_n \\subset A$, $\\forall\\, (y_n)_n \\subset A$ such that $\\lim_{n\\to\\infty} d_1(x_n, y_n) = 0$, we have $\\lim_{n\\to\\infty} d_2(f(x_n), f(y_n)) = 0$.",
    "~ Corrected: the notes write $d_2(x_n, y_n)$ in the conclusion; it should be $d_2(f(x_n), f(y_n))$."
  ],
  14: [
    "# Uniform continuity on $\\mathbb{R}$; bounded derivative",
    "[thm] Proposition: Let $\\emptyset \\neq A \\subset \\mathbb{R}$ and $f : A \\to \\mathbb{R}$. The following are equivalent:",
    "| 1. $f$ is u.c. (on $A$);",
    "| 2. $\\forall\\, (x_n)_n \\subset A$, $\\forall\\, (y_n)_n \\subset A$ such that $\\lim_{n\\to\\infty} (x_n - y_n) = 0$, we have $\\lim_{n\\to\\infty} \\big(f(x_n) - f(y_n)\\big) = 0$.",
    "[thm] Proposition: Let $I \\subset \\mathbb{R}$ be a nondegenerate interval and $f : I \\to \\mathbb{R}$ a differentiable function (on $I$) whose derivative is bounded (i.e. $\\exists\\, a, b \\in \\mathbb{R}$ such that $a \\le f'(x) \\le b$, $\\forall\\, x \\in I$; i.e. $\\exists\\, M > 0$ such that $|f'(x)| \\le M$, $\\forall\\, x \\in I$). Then $f$ is u.c."
  ],
  15: [
    "# Splitting the domain; continuous extension",
    "[thm] Proposition: Let $\\emptyset \\neq A \\subset \\mathbb{R}$ ($A$ is not necessarily an interval) and $f : A \\to \\mathbb{R}$. The following are equivalent:",
    "| 1. $f$ is u.c. (on $A$);",
    "| 2. $\\exists\\, a \\in A$ such that $f$ is u.c. on $A \\cap (-\\infty, a]$ (i.e. $f|_{A \\cap (-\\infty,a]}$ is u.c.) and $f$ is u.c. on $A \\cap [a,\\infty)$ (i.e. $f|_{A \\cap [a,\\infty)}$ is u.c.).",
    "[thm] Proposition: Let $a, b \\in \\mathbb{R}$, $a < b$, and $f : (a,b] \\to \\mathbb{R}$. The following are equivalent:",
    "| 1. $f$ is u.c. (on $(a,b]$);",
    "| 2. $\\exists\\, \\tilde{f} : [a,b] \\to \\mathbb{R}$ continuous (on $[a,b]$) such that $\\tilde{f}|_{(a,b]} = f$ ($\\tilde{f}$ is a continuous extension of $f$).",
    "~ Corrected: the notes end item 2 of the first proposition with \"is $[a,\\infty)$\"; it should be \"is u.c.\"."
  ],
  16: [
    "# Cauchy sequences in a metric space",
    "[def] Cauchy sequence: Let $(X,d)$ be a metric space and $(x_n)_n \\subset X$. We say that $(x_n)_n$ is a **Cauchy sequence with respect to the metric $d$** if $\\forall\\, \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall\\, m, n \\in \\mathbb{N}$, $m \\ge n_\\varepsilon$, $n \\ge n_\\varepsilon$, we have",
    "| $$ d(x_m, x_n) < \\varepsilon. $$",
    "[rem] The phrase \"with respect to the metric $d$\" can be replaced by \"in the metric space $(X,d)$\".",
    "[thm] Proposition: Let $(X,d_1)$ and $(Y,d_2)$ be metric spaces, $\\emptyset \\neq A \\subset X$, $(x_n)_n \\subset A$ a Cauchy sequence with respect to the metric $d_1$ and $f : A \\to Y$ uniformly continuous. Then (continued on the next page)",
    "~ Corrected: the notes write $(x_n)_n \\subset X$ and do not say that $f$ is u.c.; without it the statement is false ($x_n = \\frac{1}{n}$ in $(0,1]$, $f(x) = \\frac{1}{x}$)."
  ],
  17: [
    "# Sequences of functions: pointwise convergence",
    "[thm] Proposition (continued): $(f(x_n))_n \\subset Y$ is a Cauchy sequence with respect to the metric $d_2$.",
    "## Sequences of functions",
    "Let $A \\neq \\emptyset$, $(Y,d)$ a metric space, $(f_n)_n$ a sequence of functions $f_n : A \\to Y$, $\\forall\\, n \\in \\mathbb{N}$, and $f : A \\to Y$.",
    "[def] Convergence of a sequence of functions: We say that the sequence $(f_n)_n$ converges:",
    "| 1. **pointwise to $f$** if, $\\forall\\, x \\in A$, we have $\\lim_{n\\to\\infty} f_n(x) \\overset{d}{=} f(x)$",
    "| (i.e. $\\forall\\, x \\in A$, $\\forall\\, \\varepsilon > 0$, $\\exists\\, n_{\\varepsilon,x} \\in \\mathbb{N}$ such that $\\forall\\, n \\in \\mathbb{N}$, $n \\ge n_{\\varepsilon,x}$, we have $d(f_n(x), f(x)) < \\varepsilon$);",
    "| (continued on the next page)"
  ],
  18: [
    "# Uniform convergence; notation",
    "[def] Convergence of a sequence of functions (continued):",
    "| 2. **uniformly to $f$** if $\\forall\\, \\varepsilon > 0$, $\\exists\\, n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall\\, x \\in A$, $\\forall\\, n \\in \\mathbb{N}$, $n \\ge n_\\varepsilon$, we have $d(f_n(x), f(x)) < \\varepsilon$.",
    "~ Corrected: the notes write only $\\forall\\, n \\in \\mathbb{N}$; it should be $\\forall\\, n \\ge n_\\varepsilon$.",
    "[rem] Notation: In the context of the preceding definition:",
    "| 1. If $(f_n)_n$ converges pointwise to $f$, we denote $f_n \\xrightarrow[n\\to\\infty]{p} f$.",
    "| 2. If $(f_n)_n$ converges uniformly to $f$, we denote $f_n \\xrightarrow[n\\to\\infty]{u} f$.",
    "[rem] In the context of the preceding definition, if $f_n \\xrightarrow[n\\to\\infty]{u} f$, then $f_n \\xrightarrow[n\\to\\infty]{p} f$."
  ],
  19: [
    "# Uniform convergence through the supremum",
    "[rem] The converse of the preceding observation is false.",
    "[thm] Theorem: In the context of the preceding definition, the following are equivalent:",
    "| 1. $f_n \\xrightarrow[n\\to\\infty]{u} f$;",
    "| 2. $\\displaystyle\\lim_{n\\to\\infty} \\Big(\\sup_{x \\in A} d(f_n(x), f(x))\\Big) = 0$."
  ]
}
});
