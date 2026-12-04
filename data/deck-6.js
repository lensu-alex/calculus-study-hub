// Typed slides for Seminars 5-8 (handwritten notes), writer 6.
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
s5: {
  1: [
    "# Exercise 1: convergence in $(\\mathbb{R}^n, d_1)$",
    "Let $n \\in \\mathbb{N}^\\ast$ and $d_1 : \\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}$,",
    "$$d_1(x,y) = \\sum_{i=1}^{n} |x_i - y_i|.$$",
    "We know from Seminar 4 that $d_1$ is a metric on $\\mathbb{R}^n$.",
    "Let $(x^k)_k \\subset \\mathbb{R}^n$, $x^k = (x_1^k, x_2^k, \\dots, x_n^k)$ for all $k \\in \\mathbb{N}$, and $x \\in \\mathbb{R}^n$, $x = (x_1, x_2, \\dots, x_n)$.",
    "[thm] Claim: The following statements are equivalent:",
    "| i) $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$;",
    "| ii) $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i = \\overline{1,n}$ (convergence of sequences of real numbers)."
  ],
  2: [
    "# Exercise 1, proof of i) $\\Rightarrow$ ii)",
    "## i) $\\Rightarrow$ ii)",
    "We assume that $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$. We prove that $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i = \\overline{1,n}$.",
    "We know that $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$, i.e. $\\lim_{k\\to\\infty} d_1(x^k, x) = 0$, i.e. $\\forall \\varepsilon > 0$, $\\exists k_\\varepsilon \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon$, we have",
    "$$|d_1(x^k, x) - 0| < \\varepsilon \\iff \\sum_{i=1}^{n} |x_i^k - x_i| < \\varepsilon \\qquad (\\ast)$$",
    "We prove that $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i = \\overline{1,n}$, i.e. $\\forall i = \\overline{1,n}$, $\\forall \\varepsilon > 0$, $\\exists k_\\varepsilon^i \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon^i$, we have $|x_i^k - x_i| < \\varepsilon$."
  ],
  3: [
    "# Exercise 1, i) $\\Rightarrow$ ii) (continued)",
    "Let $i = \\overline{1,n}$ and $\\varepsilon > 0$. We look for $k_\\varepsilon^i \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon^i$, we have $|x_i^k - x_i| < \\varepsilon$.",
    "By $(\\ast)$, for the $\\varepsilon > 0$ fixed above, $\\exists k_\\varepsilon \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon$, we have $\\sum_{i=1}^{n} |x_i^k - x_i| < \\varepsilon$.",
    "We choose $k_\\varepsilon^i = k_\\varepsilon$.",
    "We have $k_\\varepsilon^i \\in \\mathbb{N}$ and $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon^i$, it follows that",
    "$$|x_i^k - x_i| \\le \\sum_{j=1}^{n} |x_j^k - x_j| < \\varepsilon.$$",
    "Then $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i = \\overline{1,n}$.",
    "[ex] $\\left(\\frac{1}{k}, \\frac{k}{k+1}\\right) \\xrightarrow[k\\to\\infty]{d_1} (0,1)$."
  ],
  4: [
    "# Exercise 1, proof of ii) $\\Rightarrow$ i)",
    "## ii) $\\Rightarrow$ i)",
    "We assume that $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i \\in \\overline{1,n}$. We show that $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$.",
    "We know that $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i \\in \\overline{1,n}$, i.e. $\\forall i \\in \\overline{1,n}$, $\\forall \\varepsilon > 0$ there exists $k_\\varepsilon^i \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon^i$, we have",
    "$$|x_i^k - x_i| < \\frac{\\varepsilon}{n} \\qquad (\\ast\\ast)$$",
    "We prove that $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$, i.e. $\\lim_{k\\to\\infty} d_1(x^k, x) = 0$, i.e. $\\forall \\varepsilon > 0$ there exists $k_\\varepsilon \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon$, we have",
    "~ Corrected: the notes write $\\lim x_k^i$ and $k_\\varepsilon \\subset \\mathbb{N}$; meant $\\lim x^k$ and $k_\\varepsilon \\in \\mathbb{N}$."
  ],
  5: [
    "# Exercise 1, ii) $\\Rightarrow$ i) (continued)",
    "$$|d_1(x^k, x) - 0| < \\varepsilon \\iff \\sum_{i=1}^{n} |x_i^k - x_i| < \\varepsilon.$$",
    "Let $\\varepsilon > 0$. We look for $k_\\varepsilon \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon$, we have $\\sum_{i=1}^{n} |x_i^k - x_i| < \\varepsilon$.",
    "By $(\\ast\\ast)$, for the $\\varepsilon > 0$ fixed above, $\\exists k_\\varepsilon^i \\in \\mathbb{N}$ such that $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon^i$, we have $|x_i^k - x_i| < \\frac{\\varepsilon}{n}$.",
    "We choose $k_\\varepsilon = \\max\\{k_\\varepsilon^1, k_\\varepsilon^2, \\dots, k_\\varepsilon^n\\}$.",
    "We have $k_\\varepsilon \\in \\mathbb{N}$ and $\\forall k \\in \\mathbb{N}$, $k \\ge k_\\varepsilon$, it follows that",
    "$$\\sum_{i=1}^{n} |x_i^k - x_i| < \\sum_{i=1}^{n} \\frac{\\varepsilon}{n} = n \\cdot \\frac{\\varepsilon}{n} = \\varepsilon.$$",
    "Hence $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$. $\\blacksquare$",
    "~ Corrected: the notes write $|x_i^\\varepsilon - x_i|$ and $k \\ge k_i^\\varepsilon$; meant $|x_i^k - x_i|$ and $k \\ge k_\\varepsilon^i$."
  ],
  6: [
    "# Cauchy-Buniakowski-Schwarz inequality (CBS)",
    "[thm] Cauchy-Buniakowski-Schwarz inequality (CBS): Let $n \\in \\mathbb{N}^\\ast$ and $a_1, \\dots, a_n, b_1, \\dots, b_n \\in \\mathbb{R}$. Then",
    "| $$\\left(\\sum_{i=1}^{n} a_i b_i\\right)^2 \\le \\left(\\sum_{i=1}^{n} a_i^2\\right)\\left(\\sum_{i=1}^{n} b_i^2\\right) \\iff \\left|\\sum_{i=1}^{n} a_i b_i\\right| \\le \\sqrt{\\sum_{i=1}^{n} a_i^2} \\cdot \\sqrt{\\sum_{i=1}^{n} b_i^2}$$"
  ],
  7: [
    "# Exercise 2: $(\\mathbb{R}^n, d_2)$ is a metric space",
    "Let $n \\in \\mathbb{N}^\\ast$ and $d_2 : \\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}$, $d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}$. Prove that $(\\mathbb{R}^n, d_2)$ is a metric space.",
    "[sol] Let $x, y, z \\in \\mathbb{R}^n$.",
    "| 1) $d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} \\ge 0$.",
    "| 2)",
    "| $$\\begin{aligned} d_2(x,y) = 0 &\\iff \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} = 0 \\iff \\sum_{i=1}^{n} (x_i - y_i)^2 = 0 \\\\ &\\iff (x_i - y_i)^2 = 0,\\ \\forall i = \\overline{1,n} \\iff x_i - y_i = 0,\\ \\forall i = \\overline{1,n} \\\\ &\\iff x_i = y_i,\\ \\forall i = \\overline{1,n} \\iff x = y. \\end{aligned}$$"
  ],
  8: [
    "# Exercise 2: symmetry and triangle inequality",
    "3) Symmetry:",
    "$$d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} = \\sqrt{\\sum_{i=1}^{n} (y_i - x_i)^2} = d_2(y,x).$$",
    "4) Triangle inequality:",
    "$$\\begin{aligned} d_2(x,z) &= \\sqrt{\\sum_{i=1}^{n} (x_i - z_i)^2} = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i + y_i - z_i)^2} \\\\ &= \\sqrt{\\sum_{i=1}^{n} \\left[(x_i - y_i)^2 + 2(x_i - y_i)(y_i - z_i) + (y_i - z_i)^2\\right]} \\\\ &= \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2 + 2\\sum_{i=1}^{n} (x_i - y_i)(y_i - z_i) + \\sum_{i=1}^{n} (y_i - z_i)^2} \\\\ &\\le \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2 + 2\\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}\\sqrt{\\sum_{i=1}^{n} (y_i - z_i)^2} + \\sum_{i=1}^{n} (y_i - z_i)^2} \\\\ &= \\sqrt{\\left[\\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} + \\sqrt{\\sum_{i=1}^{n} (y_i - z_i)^2}\\right]^2} = \\end{aligned}$$",
    "The inequality is CBS applied to $a_i = x_i - y_i$, $b_i = y_i - z_i$:",
    "$$\\sum_{i=1}^{n} (x_i - y_i)(y_i - z_i) \\le \\sqrt{\\sum (x_i - y_i)^2}\\,\\sqrt{\\sum (y_i - z_i)^2}.$$",
    "~ Corrected: the notes end axiom 3 with \"$d_2(\\gamma, y)$\" (meant $d_2(y,x)$) and forget the square in $\\sum (x_i - y_i + y_i - z_i)^2$."
  ],
  9: [
    "# Exercise 2 (end); Exercise 3: $d_1$ vs $d_2$",
    "$$= \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} + \\sqrt{\\sum_{i=1}^{n} (y_i - z_i)^2} = d_2(x,y) + d_2(y,z).$$",
    "Hence $(\\mathbb{R}^n, d_2)$ is a metric space. $\\blacksquare$",
    "## Exercise 3",
    "Let $n \\in \\mathbb{N}^\\ast$, and $d_1$, $d_2$ like above. Show that $\\exists a, b \\in (0, \\infty)$ such that",
    "$$a \\cdot d_1(x,y) \\le d_2(x,y) \\le b \\cdot d_1(x,y) \\quad \\forall x, y \\in \\mathbb{R}^n.$$",
    "[sol] Let $x, y \\in \\mathbb{R}^n$:",
    "| $$d_1(x,y) = \\sum_{i=1}^{n} |x_i - y_i|, \\qquad d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}.$$",
    "~ Corrected: the notes write \"$d_1 \\overset{not}{=} d$\"; the metric compared with $d_1$ is $d_2$."
  ],
  10: [
    "# Exercise 3: $a = \\frac{1}{\\sqrt{n}}$ and $b = 1$",
    "Lower bound (CBS with $a_i = |x_i - y_i|$, $b_i = 1$):",
    "$$\\begin{aligned} d_1(x,y) &= \\sum_{i=1}^{n} |x_i - y_i| = \\sum_{i=1}^{n} |x_i - y_i| \\cdot 1 \\overset{\\text{CBS}}{\\le} \\sqrt{\\sum_{i=1}^{n} |x_i - y_i|^2} \\cdot \\sqrt{\\sum_{i=1}^{n} 1^2} \\\\ &= d_2(x,y) \\cdot \\sqrt{n} \\implies \\frac{1}{\\sqrt{n}} \\cdot d_1(x,y) \\le d_2(x,y). \\end{aligned}$$",
    "We choose $a = \\frac{1}{\\sqrt{n}}$.",
    "Upper bound:",
    "$$d_2(x,y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2} = \\sqrt{\\sum_{i=1}^{n} |x_i - y_i|^2} \\le \\sqrt{\\left[\\sum_{i=1}^{n} |x_i - y_i|\\right]^2} = \\sum_{i=1}^{n} |x_i - y_i| = d_1(x,y).$$",
    "We choose $b = 1$. $\\blacksquare$",
    "~ Corrected: the notes write $\\left[\\sum (x_i - y_i)\\right]^2$ without absolute values; it must be $\\left[\\sum |x_i - y_i|\\right]^2$."
  ],
  11: [
    "# Exercise 4: $d_1$ vs $d_\\infty$",
    "Let $n \\in \\mathbb{N}^\\ast$, $d_\\infty : \\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}$, $d_\\infty(x,y) = \\max\\{|x_i - y_i| \\mid i = \\overline{1,n}\\}$, and $d_1$ like above.",
    "Show that $\\exists a, b \\in (0, \\infty)$ such that",
    "$$a \\cdot d_1(x,y) \\le d_\\infty(x,y) \\le b \\cdot d_1(x,y) \\quad \\forall x, y \\in \\mathbb{R}^n.$$",
    "[sol] Let $x, y \\in \\mathbb{R}^n$.",
    "| $$\\begin{aligned} d_1(x,y) = \\sum_{i=1}^{n} |x_i - y_i| &\\le \\sum_{i=1}^{n} \\max\\{|x_i - y_i| \\mid i = \\overline{1,n}\\} \\\\ &= n \\cdot \\max\\{|x_i - y_i| \\mid i = \\overline{1,n}\\} = n \\cdot d_\\infty(x,y) \\end{aligned}$$",
    "| $$\\implies \\frac{1}{n} \\cdot d_1(x,y) \\le d_\\infty(x,y).$$",
    "| We choose $a = \\frac{1}{n}$."
  ],
  12: [
    "# Exercise 4 (end); Observation",
    "$$d_\\infty(x,y) = \\max\\{|x_i - y_i| \\mid i = \\overline{1,n}\\} \\le \\sum_{i=1}^{n} |x_i - y_i| = d_1(x,y).$$",
    "We choose $b = 1$. $\\blacksquare$",
    "[rem] Observation: Let $n \\in \\mathbb{N}^\\ast$, $(x^k)_k \\subset \\mathbb{R}^n$, $x^k = (x_1^k, x_2^k, \\dots, x_n^k)$ for all $k \\in \\mathbb{N}$, and $x \\in \\mathbb{R}^n$, $x = (x_1, x_2, \\dots, x_n)$. According to the preceding exercises, the following statements are equivalent:",
    "| 1. $\\lim_{k\\to\\infty} x^k \\overset{d_1}{=} x$;",
    "| 2. $\\lim_{k\\to\\infty} x^k \\overset{d_2}{=} x$;",
    "| 3. $\\lim_{k\\to\\infty} x^k \\overset{d_\\infty}{=} x$;",
    "| 4. $\\lim_{k\\to\\infty} x_i^k = x_i$ for all $i = \\overline{1,n}$"
  ],
  13: [
    "# Observation (continued): an example",
    "(statement 4 is convergence of sequences of real numbers).",
    "[ex] Limit of a sequence in $\\mathbb{R}^3$, computed coordinate by coordinate:",
    "| $$\\lim_{k\\to\\infty} \\left(\\frac{1}{k}, \\frac{k}{k+1}, \\frac{k^2}{2k^2+1}\\right) \\overset{d_2}{=} \\left(0, 1, \\frac{1}{2}\\right).$$"
  ]
},
s6: {
  1: [
    "# Exercise 1: topological analysis of sets in $\\mathbb{R}$",
    "Perform the topological analysis of the set $A \\subset \\mathbb{R}$, where:",
    "- a) $A = (0,1) \\cup \\{2\\}$;",
    "- b) $A = \\mathbb{N}$;",
    "- c) $A = \\left\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\right\\}$.",
    "## Solution a) $A = (0,1) \\cup \\{2\\}$",
    "@scan 0.50 0.58",
    "~ The set $A$ on the number line: the open interval $(0,1)$ and the point 2.",
    "1) Interior:",
    "$$\\left.\\begin{array}{l} (0,1) \\text{ open set} \\\\ (0,1) \\subset A \\end{array}\\right\\} \\implies (0,1) \\subset \\mathring{A}, \\qquad \\mathring{A} \\subset A.$$",
    "Hence $(0,1) \\subset \\mathring{A} \\subset (0,1) \\cup \\{2\\}$. We study if $2 \\in \\mathring{A}$."
  ],
  2: [
    "# Exercise 1a: interior, closure, accumulation points",
    "$2 \\in \\mathring{A} \\iff \\exists r > 0$ such that $(2 - r, 2 + r) \\subset A$.",
    "@scan 0.12 0.19",
    "~ The interval $(2-r, 2+r)$ is not contained in $A$.",
    "Hence $2 \\notin \\mathring{A}$. Therefore $\\mathring{A} = (0,1)$.",
    "2) Closure: $\\overline{A} = [0,1] \\cup \\{2\\}$.",
    "3) Accumulation points: $A' = ?$ We have $A' \\subset \\overline{A} = [0,1] \\cup \\{2\\}$ and",
    "$$x \\in A' \\iff \\forall r > 0,\\ (x - r, x + r) \\cap (A \\setminus \\{x\\}) \\ne \\emptyset.$$",
    "Let $x \\in [0,1]$.",
    "@scan 0.69 0.77",
    "~ Every interval around 0, around a point of $(0,1)$, or around 1 meets $(0,1)$ in other points.",
    "Hence $x \\in A'$, i.e. $[0,1] \\subset A'$.",
    "We check if $2 \\in A'$:",
    "$$2 \\in A' \\iff \\forall r > 0,\\ (2 - r, 2 + r) \\cap (A \\setminus \\{2\\}) \\ne \\emptyset \\iff (2 - r, 2 + r) \\cap (0,1) \\ne \\emptyset.$$"
  ],
  3: [
    "# Exercise 1a: boundary and isolated points; 1b: $A = \\mathbb{N}$",
    "@scan 0.05 0.13",
    "~ A small interval $(2-r, 2+r)$ does not meet $(0,1)$.",
    "Hence $2 \\notin A'$. So $A' = [0,1]$.",
    "4) Boundary: $\\text{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} = \\{0, 1, 2\\}$.",
    "5) Isolated points: $\\text{Iso}(A) = {}^{\\prime}\\!A = \\overline{A} \\setminus A' = \\{2\\}$. $\\blacksquare$",
    "## Solution b) $A = \\mathbb{N}$",
    "@scan 0.60 0.67",
    "1) $\\mathring{A} = ?$ We have $x \\in \\mathring{A} \\iff \\exists r > 0$ such that $(x - r, x + r) \\subset A$.",
    "$\\mathring{A} = \\emptyset$, because between any two real numbers there exist infinitely many rational numbers and infinitely"
  ],
  4: [
    "# Exercise 1b: accumulation points of $\\mathbb{N}$",
    "many irrational numbers.",
    "2) $A' = ?$ We have $x \\in A' \\iff \\forall r > 0$, $(x - r, x + r) \\cap (A \\setminus \\{x\\}) \\ne \\emptyset$.",
    "Let $x \\in \\mathbb{R} \\setminus A$.",
    "@scan 0.47 0.54",
    "~ A small interval around a point $x \\notin \\mathbb{N}$ contains no natural number.",
    "Hence $x \\notin A'$.",
    "Let $x \\in A$.",
    "@scan 0.72 0.79",
    "~ Small intervals around $0, 1, 2$ contain no other natural number.",
    "Hence $x \\notin A'$. Therefore $A' = \\emptyset$."
  ],
  5: [
    "# Exercise 1b (end); 1c: $A = \\{\\frac{1}{n}\\}$",
    "3) $\\overline{A} = A \\cup A' = \\mathbb{N}$.",
    "4) $\\text{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} = \\mathbb{N}$.",
    "5) $\\text{Iso}(A) = {}^{\\prime}\\!A = \\overline{A} \\setminus A' = \\mathbb{N}$. $\\blacksquare$",
    "## Solution c) $A = \\left\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\right\\}$",
    "1) $\\mathring{A} = ?$ We have $x \\in \\mathring{A} \\iff \\exists r > 0$ such that $(x - r, x + r) \\subset A$.",
    "@scan 0.54 0.63",
    "~ The points $1, \\frac{1}{2}, \\frac{1}{3}, \\dots$ pile up towards 0.",
    "$\\mathring{A} = \\emptyset$, because between any two real numbers there exist infinitely many rational numbers and infinitely many irrational numbers."
  ],
  6: [
    "# Exercise 1c: $A' = \\{0\\}$, closure, boundary, isolated points",
    "2) $A' = ?$",
    "$$x \\in A' \\iff \\exists (x_k)_k \\subset A \\setminus \\{x\\} \\text{ such that } \\lim_{k\\to\\infty} x_k = x.$$",
    "Let $(x_k)_k \\subset A$ such that $(x_k)_k$ is convergent. Hence $\\lim_{k\\to\\infty} x_k$ could be equal to 0 ($\\frac{1}{k} \\xrightarrow[k\\to\\infty]{} 0$) or to an element of $A$ (the sequences that are constant from a rank on).",
    "Hence $A' = \\{0\\}$.",
    "3) $\\overline{A} = A \\cup A' = \\left\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\right\\} \\cup \\{0\\}$.",
    "4) $\\text{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} = \\left\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\right\\} \\cup \\{0\\}$.",
    "5) $\\text{Iso}(A) = {}^{\\prime}\\!A = \\overline{A} \\setminus A' = \\left\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\right\\}$.",
    "~ Corrected: the constant sequences are not in $A \\setminus \\{x\\}$, so they do not give accumulation points; $A' = \\{0\\}$ is right. The notes write the last set as $\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast \\mid 0\\}$; meant $\\{\\frac{1}{n} \\mid n \\in \\mathbb{N}^\\ast\\}$."
  ],
  7: [
    "# Open ball in $(\\mathbb{R}^2, d_2)$: the open disk",
    "We consider the metric space $(\\mathbb{R}^2, d_2)$, $d_2 \\overset{not}{=} d$, where $d : \\mathbb{R}^2 \\times \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$d\\big((x,y), (z,t)\\big) = \\sqrt{(x - z)^2 + (y - t)^2}.$$",
    "Let $(x,y) \\in \\mathbb{R}^2$ and $r > 0$.",
    "1) Open ball:",
    "$$\\begin{aligned} B((x,y), r) &= \\left\\{(z,t) \\in \\mathbb{R}^2 \\mid \\sqrt{(x - z)^2 + (y - t)^2} < r\\right\\} \\\\ &= \\left\\{(z,t) \\in \\mathbb{R}^2 \\mid (x - z)^2 + (y - t)^2 < r^2\\right\\} \\\\ &= \\left\\{(z,t) \\in \\mathbb{R}^2 \\mid (z - x)^2 + (t - y)^2 < r^2\\right\\} \\end{aligned}$$",
    "= the **open disk** with center $(x,y)$ and radius $r$."
  ],
  8: [
    "# Closed ball: the closed disk",
    "@scan 0.04 0.41",
    "~ The open disk $B((x,y), r)$: centre $(x,y)$, radius $r$, circle not included.",
    "2) Closed ball:",
    "$$B[(x,y), r] = \\overline{B}((x,y), r) = \\left\\{(z,t) \\in \\mathbb{R}^2 \\mid (z - x)^2 + (t - y)^2 \\le r^2\\right\\}$$",
    "= the **closed disk** with center $(x,y)$ and radius $r$.",
    "@scan 0.68 0.99",
    "~ The closed disk $B[(x,y), r]$: the circle is included."
  ],
  9: [
    "# Exercise 2: topological analysis of a set in $\\mathbb{R}^2$",
    "Perform the topological analysis of $A \\subset \\mathbb{R}^2$, where",
    "$$A = \\left\\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 < 4,\\ y \\ge 0\\right\\} \\cup \\{(4,3)\\}.$$",
    "[sol] Sketch of $A$:",
    "@scan 0.29 0.57",
    "~ Upper half of the open disk of radius 2 (the segment $-2 < x < 2$ of the x-axis included, the arc not), plus the point $(4,3)$.",
    "a) $\\mathring{A} = ?$ We have $(x,y) \\in \\mathring{A} \\iff \\exists r > 0$ such that $B((x,y), r) \\subset A$. Also $\\mathring{A} \\subset A$.",
    "- $\\{(x,y) \\mid x^2 + y^2 < 4,\\ y > 0\\}$ is an open set;",
    "- $\\{(x,y) \\mid x^2 + y^2 < 4,\\ y > 0\\} \\subset A$."
  ],
  10: [
    "# Exercise 2a: interior (continued)",
    "Hence",
    "$$\\{(x,y) \\mid x^2 + y^2 < 4,\\ y > 0\\} \\subset \\mathring{A} \\subset \\{(x,y) \\mid x^2 + y^2 < 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}.$$",
    "We check if $\\{(x,0) \\in \\mathbb{R}^2 \\mid x^2 < 4\\} \\cup \\{(4,3)\\} \\subset \\mathring{A}$.",
    "$(4,3) \\in \\mathring{A} \\iff \\exists r > 0$ such that $B((4,3), r) \\subset A$.",
    "@scan 0.32 0.59",
    "~ Every disk around $(4,3)$ contains points outside $A$.",
    "Hence $(4,3) \\notin \\mathring{A}$.",
    "Let $x \\in \\mathbb{R}$, $x^2 < 4$. Then $(x,0) \\in \\mathring{A} \\iff \\exists r > 0$ such that $B((x,0), r) \\subset A$.",
    "@scan 0.80 1.00",
    "~ Every disk around $(x,0)$ reaches below the x-axis, outside $A$.",
    "~ Corrected: the notes write $(3,4)$ twice on this page; the point is $(4,3)$."
  ],
  11: [
    "# Exercise 2b: closure",
    "Hence $(x,0) \\notin \\mathring{A}$. Therefore",
    "$$\\mathring{A} = \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 < 4,\\ y > 0\\}.$$",
    "b) $\\overline{A} = ?$ We have $(x,y) \\in \\overline{A} \\iff \\forall r > 0$, $B((x,y), r) \\cap A \\ne \\emptyset$.",
    "$$\\left.\\begin{array}{l} \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\} \\text{ is a closed set} \\\\ A \\subset \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\} \\end{array}\\right\\} \\implies \\overline{A} \\subset \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}.$$",
    "Also $A \\subset \\overline{A}$. Hence",
    "$$\\{(x,y) \\mid x^2 + y^2 < 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\} \\subset \\overline{A} \\subset \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}.$$",
    "~ Corrected: the notes drop $\\cup \\{(4,3)\\}$ from the upper bound in the last line."
  ],
  12: [
    "# Exercise 2b: the arc is in the closure; 2c: $A'$",
    "We check if $\\{(x,y) \\mid x^2 + y^2 = 4,\\ y \\ge 0\\} \\subset \\overline{A}$.",
    "Let $(x,y) \\in \\mathbb{R}^2$ such that $x^2 + y^2 = 4$, $y \\ge 0$. Then $(x,y) \\in \\overline{A} \\iff \\forall r > 0$, $B((x,y), r) \\cap A \\ne \\emptyset$.",
    "@scan 0.29 0.57",
    "~ Disks around points of the arc, including $(\\pm 2, 0)$, always meet $A$.",
    "Hence $(x,y) \\in \\overline{A}$. So",
    "$$\\overline{A} = \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}.$$",
    "c) $A' = ?$ We have $(x,y) \\in A' \\iff \\forall r > 0$, $B((x,y), r) \\cap (A \\setminus \\{(x,y)\\}) \\ne \\emptyset$.",
    "$$A' \\subset \\overline{A} = \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}.$$",
    "~ Corrected: the notes forget $\\cup \\{(4,3)\\}$ in the conclusion for $\\overline{A}$ (they use it two lines later)."
  ],
  13: [
    "# Exercise 2c: accumulation points",
    "$(4,3) \\in A' \\iff \\forall r > 0$, $B((4,3), r) \\cap (A \\setminus \\{(4,3)\\}) \\ne \\emptyset$.",
    "@scan 0.10 0.38",
    "~ A small disk around $(4,3)$ contains no other point of $A$.",
    "Hence $(4,3) \\notin A'$.",
    "We check if $\\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\subset A'$.",
    "Let $(x,y) \\in \\mathbb{R}^2$ such that $x^2 + y^2 \\le 4$, $y \\ge 0$.",
    "@scan 0.70 0.98",
    "~ Small disks around interior points, points of the arc, of the diameter and the corners $(\\pm 2, 0)$ all contain other points of $A$."
  ],
  14: [
    "# Exercise 2: $A'$, boundary and isolated points",
    "Hence $(x,y) \\in A'$. Therefore $\\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\subset A'$. So",
    "$$A' = \\{(x,y) \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\}.$$",
    "d) Boundary:",
    "$$\\begin{aligned} \\text{Fr}(A) = \\partial A = \\overline{A} \\setminus \\mathring{A} &= \\left[\\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 \\le 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}\\right] \\setminus \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 < 4,\\ y > 0\\} \\\\ &= \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 = 4,\\ y \\ge 0\\} \\cup \\{(x,y) \\in \\mathbb{R}^2 \\mid x^2 + y^2 < 4,\\ y = 0\\} \\cup \\{(4,3)\\}. \\end{aligned}$$",
    "e) Isolated points: $\\text{Iso}(A) = {}^{\\prime}\\!A = \\overline{A} \\setminus A' = \\{(4,3)\\}$. $\\blacksquare$",
    "~ Corrected: the notes remove $\\{x^2 + y^2 < 4,\\ y \\ge 0\\} \\cup \\{(4,3)\\}$; the interior is $\\{x^2 + y^2 < 4,\\ y > 0\\}$. The final answer is unchanged."
  ]
},
s7: {
  1: [
    "# Exercise 1: $x \\sin\\frac{1}{x}$, continuity",
    "Let $f : \\mathbb{R} \\to \\mathbb{R}$,",
    "$$f(x) = \\begin{cases} x \\sin\\frac{1}{x}, & x \\ne 0 \\\\ 0, & x = 0 \\end{cases}$$",
    "Study the continuity and the uniform continuity of $f$.",
    "[sol] $f$ is continuous on $\\mathbb{R}^\\ast$ (operations with elementary functions).",
    "| We check if $f$ is continuous at 0:",
    "| $$\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} \\left(x \\cdot \\sin\\frac{1}{x}\\right) = 0 = f(0) \\quad (0 \\cdot \\text{bounded})$$",
    "| $\\implies f$ is continuous at 0."
  ],
  2: [
    "# Exercise 1: bounded derivative, compact piece",
    "Hence $f$ is continuous on $\\mathbb{R}$.",
    "$$f'(x) = \\left(x \\sin\\frac{1}{x}\\right)' = \\sin\\frac{1}{x} + x \\cdot \\cos\\frac{1}{x} \\cdot \\frac{-1}{x^2} = \\sin\\frac{1}{x} - \\frac{\\cos\\frac{1}{x}}{x} \\quad \\forall x \\in \\mathbb{R}^\\ast.$$",
    "$$|f'(x)| = \\left|\\sin\\frac{1}{x} - \\frac{1}{x} \\cdot \\cos\\frac{1}{x}\\right| \\le \\underbrace{\\left|\\sin\\frac{1}{x}\\right|}_{\\le 1} + \\underbrace{\\left|-\\frac{1}{x}\\right|}_{\\le 1} \\cdot \\underbrace{\\left|\\cos\\frac{1}{x}\\right|}_{\\le 1} \\le 1 + 1 \\cdot 1 = 2$$",
    "for all $x \\in (-\\infty, -1] \\cup [1, \\infty)$.",
    "Hence $f$ is uniformly continuous on $(-\\infty, -1]$ and $f$ is uniformly continuous on $[1, \\infty)$.",
    "$$\\left.\\begin{array}{l} [-1,1] \\text{ is a compact set} \\\\ f \\text{ is continuous on } [-1,1] \\end{array}\\right\\} \\implies f \\text{ is uniformly continuous on } [-1,1].$$",
    "~ Corrected: the notes write $\\iff$ in the last implication; only $\\Rightarrow$ holds (Cantor's theorem)."
  ],
  3: [
    "# Exercise 1: gluing; Exercise 2",
    "$$\\left.\\begin{array}{l} f \\text{ is u.c. on } (-\\infty, -1] \\\\ f \\text{ is u.c. on } [-1, 1] \\end{array}\\right\\} \\implies f \\text{ is u.c. on } (-\\infty, 1] \\quad (A = (-\\infty, 1],\\ a = -1)$$",
    "$$\\left.\\begin{array}{l} f \\text{ is u.c. on } (-\\infty, 1] \\\\ f \\text{ is u.c. on } [1, \\infty) \\end{array}\\right\\} \\implies f \\text{ is u.c. on } \\mathbb{R} \\quad (A = \\mathbb{R},\\ a = 1)$$",
    "$\\blacksquare$ (u.c. = uniformly continuous)",
    "## Exercise 2",
    "Let $A = \\{k \\mid k \\in \\mathbb{N}, k \\ge 2\\}$ and $B = \\left\\{k + \\frac{1}{k} \\mid k \\in \\mathbb{N}, k \\ge 2\\right\\}$, and",
    "$$f : A \\cup B \\to \\mathbb{R}, \\quad f(x) = \\begin{cases} 1, & x \\in A \\\\ 2, & x \\in B \\end{cases}$$",
    "Show that:"
  ],
  4: [
    "# Exercise 2a, 2b: $f$ is u.c. on $A$ and on $B$",
    "- a) $f$ is u.c. on $A$ (i.e. $f|_A$ is u.c.);",
    "- b) $f$ is u.c. on $B$ (i.e. $f|_B$ is u.c.);",
    "- c) $f$ is not u.c. (on $A \\cup B$).",
    "[sol] a) Let $(x_n)_n \\subset A$, $(y_n)_n \\subset A$, where $\\lim_{n\\to\\infty} (x_n - y_n) = 0$. Then",
    "| $$\\lim_{n\\to\\infty} [f(x_n) - f(y_n)] = 1 - 1 = 0.$$",
    "| Then $f$ is u.c. on $A$. $\\blacksquare$",
    "[sol] b) Similar to a)."
  ],
  5: [
    "# Exercise 2c: $f$ is not u.c. on $A \\cup B$",
    "[sol] c) Let $(x_n)_n \\subset A \\cup B$, $(y_n)_n \\subset A \\cup B$,",
    "| $$x_n = n, \\qquad y_n = n + \\frac{1}{n} \\qquad \\forall n \\in \\mathbb{N},\\ n \\ge 2.$$",
    "| We have",
    "| $$\\lim_{n\\to\\infty} (x_n - y_n) = \\lim_{n\\to\\infty} \\left(n - n - \\frac{1}{n}\\right) = \\lim_{n\\to\\infty} \\left(-\\frac{1}{n}\\right) = 0$$",
    "| and",
    "| $$\\lim_{n\\to\\infty} [f(x_n) - f(y_n)] = 1 - 2 = -1 \\ne 0.$$",
    "| Hence $f$ is not uniformly continuous on $A \\cup B$. $\\blacksquare$",
    "~ Corrected: the notes write $y_n = n \\cdot \\frac{1}{n}$ for all $n \\in \\mathbb{N}^\\ast$; meant $y_n = n + \\frac{1}{n}$, with $n \\ge 2$ so that $x_n \\in A$, $y_n \\in B$."
  ],
  6: [
    "# Exercise 3a: $\\sqrt{x}$ on $[0,\\infty)$",
    "Study the uniform continuity of the following functions:",
    "- a) $f : [0, \\infty) \\to \\mathbb{R}$, $f(x) = \\sqrt{x}$;",
    "- b) $f : [1, 2) \\to \\mathbb{R}$, $f(x) = \\frac{1}{x}$;",
    "- c) $f : (0, \\infty) \\to \\mathbb{R}$, $f(x) = \\frac{1}{x}$.",
    "[sol] a) $f'(x) = (\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$ for all $x \\in [1, \\infty)$.",
    "| $$|f'(x)| = \\left|\\frac{1}{2\\sqrt{x}}\\right| \\le \\frac{1}{2} \\quad \\forall x \\in [1, \\infty) \\implies f \\text{ is u.c. on } [1, \\infty).$$",
    "| $$\\left.\\begin{array}{l} [0,1] \\text{ closed and bounded} \\implies [0,1] \\text{ compact} \\\\ f \\text{ continuous on } [0,1] \\end{array}\\right\\} \\implies f \\text{ is u.c. on } [0,1].$$"
  ],
  7: [
    "# Exercise 3b: $\\frac{1}{x}$ on $[1,2)$; 3c",
    "$$\\left.\\begin{array}{l} f \\text{ u.c. on } [1, \\infty) \\\\ f \\text{ u.c. on } [0, 1] \\end{array}\\right\\} \\implies f \\text{ u.c. on } [0, \\infty) \\quad (A = [0, \\infty),\\ a = 1)$$",
    "## b) $f : [1, 2) \\to \\mathbb{R}$, $f(x) = \\frac{1}{x}$",
    "$f'(x) = -\\frac{1}{x^2}$ for all $x \\in [1, 2)$.",
    "$$|f'(x)| = \\left|-\\frac{1}{x^2}\\right| = \\frac{1}{x^2} \\le 1 \\quad \\forall x \\in [1, 2) \\implies f \\text{ is u.c. on } [1, 2).$$",
    "## c) $f : (0, \\infty) \\to \\mathbb{R}$, $f(x) = \\frac{1}{x}$",
    "Let $(x_n)_n, (y_n)_n \\subset (0, +\\infty)$, $x_n = \\frac{1}{n}$, $y_n = \\frac{1}{n+1}$ for all $n \\in \\mathbb{N}^\\ast$. We have",
    "$$\\lim_{n\\to\\infty} (x_n - y_n) = \\lim_{n\\to\\infty} \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) = \\lim_{n\\to\\infty} \\frac{n + 1 - n}{n(n+1)} = \\lim_{n\\to\\infty} \\frac{1}{n(n+1)} = 0, \\text{ and}$$",
    "~ Corrected: the notes write the domain as $[1,2]$ and $(1,2]$ in places; it is $[1,2)$ throughout."
  ],
  8: [
    "# Exercise 3c (end); Exercise 4: $\\ln x$",
    "$$\\lim_{n\\to+\\infty} (f(x_n) - f(y_n)) = \\lim_{n\\to+\\infty} \\left(\\frac{1}{\\frac{1}{n}} - \\frac{1}{\\frac{1}{n+1}}\\right) = \\lim_{n\\to\\infty} (n - n - 1) = -1 \\ne 0.$$",
    "Hence $f$ is not u.c.",
    "## Exercise 4",
    "Let $a \\ge 0$ and $f : (a, \\infty) \\to \\mathbb{R}$, $f(x) = \\ln x$. Prove that $f$ is u.c. if and only if $a > 0$.",
    "[sol] \"$\\Leftarrow$\": We assume that $a > 0$. We prove that $f$ is u.c.",
    "| $f'(x) = \\frac{1}{x}$ for all $x \\in (a, \\infty)$;",
    "| $$|f'(x)| = \\left|\\frac{1}{x}\\right| = \\frac{1}{x} < \\frac{1}{a} \\quad \\forall x \\in (a, \\infty) \\implies f \\text{ is u.c.}$$"
  ],
  9: [
    "# Exercise 4: \"$\\Rightarrow$\"",
    "[sol] \"$\\Rightarrow$\": We assume that $f$ is u.c. and prove that $a > 0$.",
    "| We suppose, by contradiction, that $a \\le 0$. Because $a \\ge 0$, it follows that $a = 0$. We will show that $f$ is not u.c.",
    "| Let $(x_n)_n \\subset (0, \\infty)$, $x_n = \\frac{1}{n}$, and $(y_n)_n \\subset (0, \\infty)$, $y_n = \\frac{2}{n}$, for all $n \\in \\mathbb{N}^\\ast$.",
    "| We have $\\lim_{n\\to\\infty} (x_n - y_n) = \\lim_{n\\to\\infty} \\left(\\frac{1}{n} - \\frac{2}{n}\\right) = 0$ and",
    "| $$\\lim_{n\\to\\infty} (f(x_n) - f(y_n)) = \\lim_{n\\to\\infty} \\left(\\ln\\frac{1}{n} - \\ln\\frac{2}{n}\\right) = \\lim_{n\\to\\infty} \\ln\\left(\\frac{1}{n} \\cdot \\frac{n}{2}\\right) = \\ln\\frac{1}{2} \\ne 0.$$",
    "| Hence $f$ is not u.c. (contradiction).",
    "~ Corrected: the notes write \"we assume that $f$ is u.c. and that $a > 0$\"; $a > 0$ is what must be proved. They also write $\\lim_{n\\to 0}$ for $\\lim_{n\\to\\infty}$."
  ],
  10: [
    "# Exercise 4 (end); a second Exercise 4: $\\sin\\frac{1}{x}$ on $(0, \\frac{2}{\\pi})$",
    "Therefore, $a > 0$. $\\blacksquare$",
    "## Exercise 4 (second exercise with this number)",
    "Let $f : \\left(0, \\frac{2}{\\pi}\\right) \\to \\mathbb{R}$, $f(x) = \\sin\\frac{1}{x}$. Show that $f$ is not u.c.",
    "[sol] We assume, by contradiction, that $f$ is u.c.",
    "| Hence $\\exists \\tilde{f} : \\left[0, \\frac{2}{\\pi}\\right] \\to \\mathbb{R}$, $\\tilde{f}$ continuous, such that $\\tilde{f}|_{(0, \\frac{2}{\\pi})} = f$.",
    "| $$\\left.\\begin{array}{l} \\tilde{f} \\text{ continuous at } 0 \\implies \\lim_{x\\to 0} \\tilde{f}(x) = \\tilde{f}(0) \\in \\mathbb{R} \\\\ \\lim_{x\\to 0,\\, x>0} \\tilde{f}(x) = \\lim_{x\\to 0,\\, x>0} f(x) = \\lim_{x\\to 0,\\, x>0} \\sin\\frac{1}{x} \\end{array}\\right\\} \\implies \\exists \\lim_{x\\to 0,\\, x>0} \\sin\\frac{1}{x} \\in \\mathbb{R}.$$",
    "~ Corrected: the notes write $\\tilde{f}|_{[0, \\frac{2}{\\pi}]} = f$; the restriction is to the open interval $(0, \\frac{2}{\\pi})$."
  ],
  11: [
    "# Second Exercise 4: $\\lim_{x\\to 0^+} \\sin\\frac{1}{x}$ does not exist",
    "We consider $(x_n)_n \\subset (0, \\infty)$, $x_n = \\frac{1}{2n\\pi}$, and $(y_n)_n \\subset (0, \\infty)$, $y_n = \\frac{1}{2n\\pi + \\frac{\\pi}{2}}$, for all $n \\in \\mathbb{N}^\\ast$.",
    "We have $\\lim_{n\\to\\infty} x_n = \\lim_{n\\to\\infty} y_n$ $(= 0)$ and",
    "$$\\lim_{n\\to\\infty} \\sin\\left(\\frac{1}{x_n}\\right) = \\lim_{n\\to\\infty} \\sin(2n\\pi) = 0, \\qquad \\lim_{n\\to\\infty} \\sin\\left(\\frac{1}{y_n}\\right) = \\lim_{n\\to\\infty} \\sin\\left(2n\\pi + \\frac{\\pi}{2}\\right) = 1.$$",
    "Hence $\\lim_{x\\to 0,\\, x>0} \\sin\\frac{1}{x}$ does not exist, which is a contradiction with the fact that $\\lim_{x\\to 0,\\, x>0} \\sin\\frac{1}{x} = \\tilde{f}(0) \\in \\mathbb{R}$.",
    "Therefore, $f$ is not u.c. $\\blacksquare$",
    "~ Corrected: the notes write $x > \\infty$ under the last limit; meant $x > 0$."
  ],
  12: [
    "# Exercise 5: u.c. functions preserve Cauchy sequences",
    "Let $(X, d_1)$, $(Y, d_2)$ be metric spaces, $\\emptyset \\ne A \\subset X$, $f : A \\to Y$ a u.c. function and $(x_n)_n \\subset A$ a Cauchy sequence with respect to the metric $d_1$. Show that $(f(x_n))_n$ is a Cauchy sequence with respect to the metric $d_2$.",
    "[sol] $f$ u.c. $\\iff \\forall \\varepsilon > 0$, $\\exists \\delta_\\varepsilon > 0$ such that $\\forall x, y \\in A$ with the property that $d_1(x,y) < \\delta_\\varepsilon$ we have",
    "| $$d_2(f(x), f(y)) < \\varepsilon \\qquad (1)$$",
    "| $(x_n)_n$ is a Cauchy sequence w.r.t. the metric $d_1$ $\\iff \\forall \\varepsilon > 0$, $\\exists n_\\varepsilon^1 \\in \\mathbb{N}$ such that $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_\\varepsilon^1$, $m \\ge n_\\varepsilon^1$, we have",
    "| $$d_1(x_n, x_m) < \\varepsilon \\qquad (2)$$"
  ],
  13: [
    "# Exercise 5: what must be shown",
    "$(f(x_n))_n$ is a Cauchy sequence w.r.t. the metric $d_2$ $\\iff \\forall \\varepsilon > 0$, $\\exists n_\\varepsilon^2 \\in \\mathbb{N}$ such that $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_\\varepsilon^2$, $m \\ge n_\\varepsilon^2$, we have $d_2(f(x_n), f(x_m)) < \\varepsilon$.",
    "We know that $f$ is u.c. and $(x_n)_n$ is a Cauchy sequence w.r.t. the metric $d_1$; we prove that $(f(x_n))_n$ is a Cauchy sequence.",
    "Let $\\varepsilon > 0$. We look for $n_\\varepsilon^2 \\in \\mathbb{N}$ such that $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_\\varepsilon^2$, $m \\ge n_\\varepsilon^2$, we have $d_2(f(x_n), f(x_m)) < \\varepsilon$.",
    "From (1), we know that for this $\\varepsilon > 0$ (arbitrary, fixed) there exists $\\delta_\\varepsilon > 0$ such that $\\forall x, y \\in A$ with the property that $d_1(x,y) < \\delta_\\varepsilon$ we have",
    "$$d_2(f(x), f(y)) < \\varepsilon \\qquad (3)$$"
  ],
  14: [
    "# Exercise 5: choosing the rank",
    "From (2), we know that for the $\\delta_\\varepsilon > 0$ given by (3) there exists $n_{\\delta_\\varepsilon}^1 \\in \\mathbb{N}$ such that $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_{\\delta_\\varepsilon}^1$, $m \\ge n_{\\delta_\\varepsilon}^1$, we have",
    "$$d_1(x_n, x_m) < \\delta_\\varepsilon \\qquad (4)$$",
    "Because $\\delta_\\varepsilon$ depends only on $\\varepsilon$, it follows that $n_{\\delta_\\varepsilon}^1$ depends on $\\varepsilon$.",
    "We choose $n_\\varepsilon^2 = n_{\\delta_\\varepsilon}^1$. We have:",
    "- $n_\\varepsilon^2 \\in \\mathbb{N}$;",
    "- $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_\\varepsilon^2$, $m \\ge n_\\varepsilon^2$, it follows by (4) that $d_1(x_n, x_m) < \\delta_\\varepsilon$;",
    "- $\\forall n, m \\in \\mathbb{N}$, $n \\ge n_\\varepsilon^2$, $m \\ge n_\\varepsilon^2$, it follows (by (3)) that $d_2(f(x_n), f(x_m)) < \\varepsilon$.",
    "~ Corrected: the notes write $n_{\\delta_\\varepsilon}^1 \\ge \\mathbb{N}$ (meant $\\in \\mathbb{N}$) and \"by (3)\" in the second bullet (it is (4))."
  ],
  15: [
    "# Exercise 5: conclusion",
    "Hence $(f(x_n))_n$ is a Cauchy sequence w.r.t. the metric $d_2$. $\\blacksquare$"
  ]
},
s8: {
  1: [
    "# Seminar 8, Exercise 1a: $\\frac{x}{x+n}$ on $[0,\\infty)$",
    "## Exercise 1",
    "Study the pointwise and uniform convergence of the following sequences of functions:",
    "a) $f_n : [0, \\infty) \\to \\mathbb{R}$, $f_n(x) = \\dfrac{x}{x + n}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "[sol] Fix $x \\in [0, \\infty)$.",
    "| Pointwise convergence (P.C.):",
    "| $$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} \\frac{x}{x + n} = 0 \\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : [0, \\infty) \\to \\mathbb{R},\\ f(x) = 0.$$"
  ],
  2: [
    "# Exercise 1a: not uniform; 1b: same formula on $[2,3]$",
    "Uniform convergence (U.C.):",
    "$$\\sup_{x\\in[0,\\infty)} |f_n(x) - f(x)| = \\sup_{x\\in[0,\\infty)} \\left|\\frac{x}{x + n} - 0\\right| = \\sup_{x\\in[0,\\infty)} \\frac{x}{x + n} \\underset{x = n \\in [0,\\infty)}{\\ge} \\frac{n}{n + n} = \\frac{n}{2n} = \\frac{1}{2} > 0$$",
    "and $\\frac{1}{2} \\underset{n\\to\\infty}{\\not\\to} 0$, so",
    "$$f_n \\overset{u}{\\underset{n\\to\\infty}{\\not\\to}} f. \\quad \\blacksquare$$",
    "## b) $f_n : [2,3] \\to \\mathbb{R}$, $f_n(x) = \\dfrac{x}{x + n}$ for all $n \\in \\mathbb{N}^\\ast$",
    "[sol] P.C.: Fix $x \\in [2,3]$ (let $x \\in [2,3]$).",
    "| $$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} \\frac{x}{x + n} = 0 \\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : [2,3] \\to \\mathbb{R},\\ f(x) = 0.$$"
  ],
  3: [
    "# Exercise 1b: the sup via a monotonicity table",
    "U.C.:",
    "$$\\sup_{x\\in[2,3]} |f_n(x) - f(x)| = \\sup_{x\\in[2,3]} \\left|\\frac{x}{x + n} - 0\\right| = \\sup_{x\\in[2,3]} \\left|\\frac{x}{x + n}\\right|.$$",
    "Let $f_n : [2,3] \\to \\mathbb{R}$, $f_n(x) = \\frac{x}{x + n}$.",
    "$$f_n'(x) = \\frac{x + n - x}{(x + n)^2} = \\frac{n}{(x + n)^2} \\implies f_n'(x) > 0 \\quad \\forall x \\in [2,3],\\ \\forall n \\in \\mathbb{N}^\\ast,$$",
    "so $f_n$ is strictly increasing on $[2,3]$.",
    "$$\\begin{array}{c|ccc} x & 2 & & 3 \\\\ \\hline f_n'(x) & + & + & + \\\\ \\hline f_n(x) & \\frac{2}{2+n} & \\nearrow & \\frac{3}{3+n} \\end{array}$$",
    "Hence",
    "$$\\sup_{x\\in[2,3]} |f_n(x)| = \\sup_{x\\in[2,3]} \\left|\\frac{x}{x + n}\\right| = \\frac{3}{3 + n} \\xrightarrow[n\\to\\infty]{} 0.$$"
  ],
  4: [
    "# Exercise 1b (end); 1c: $\\sqrt{x^2 + \\frac{1}{n}}$",
    "Therefore $f_n \\xrightarrow[n\\to\\infty]{u} f$. $\\blacksquare$",
    "## c) $f_n : [0, \\infty) \\to \\mathbb{R}$, $f_n(x) = \\sqrt{x^2 + \\frac{1}{n}}$ for all $n \\in \\mathbb{N}^\\ast$",
    "[sol] P.C.: Fix $x \\in [0, \\infty)$.",
    "| $$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} \\sqrt{x^2 + \\frac{1}{n}} = \\sqrt{x^2} = |x| = x \\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : [0, \\infty) \\to \\mathbb{R},\\ f(x) = x.$$",
    "| U.C. (multiply and divide by the conjugate $\\sqrt{x^2 + \\frac{1}{n}} + x$):",
    "| $$\\begin{aligned} \\sup_{x\\in[0,\\infty)} |f_n(x) - f(x)| &= \\sup_{x\\in[0,\\infty)} \\left|\\sqrt{x^2 + \\tfrac{1}{n}} - x\\right| = \\sup_{x\\in[0,\\infty)} \\frac{x^2 + \\frac{1}{n} - x^2}{\\sqrt{x^2 + \\frac{1}{n}} + x} \\\\ &= \\sup_{x\\in[0,\\infty)} \\frac{1}{n\\left(\\sqrt{x^2 + \\frac{1}{n}} + x\\right)} = \\quad (\\text{we calculate for } x = 0) \\end{aligned}$$"
  ],
  5: [
    "# Exercise 1c (end); 1d: $\\frac{n}{n+x}$",
    "$$= \\frac{1}{n \\cdot \\sqrt{0^2 + \\frac{1}{n}} + 0} = \\frac{1}{n\\sqrt{\\frac{1}{n}}} = \\frac{1}{\\sqrt{n}} \\xrightarrow[n\\to\\infty]{} 0.$$",
    "So $f_n \\xrightarrow[n\\to\\infty]{u} f$. $\\blacksquare$",
    "## d) $f_n : [0, \\infty) \\to \\mathbb{R}$, $f_n(x) = \\dfrac{n}{n + x}$ for all $n \\in \\mathbb{N}^\\ast$",
    "[sol] P.C.: Fix $x \\in [0, \\infty)$.",
    "| $$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} \\frac{n}{n + x} = 1 \\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : [0, \\infty) \\to \\mathbb{R},\\ f(x) = 1.$$",
    "| U.C.:",
    "| $$\\sup_{x\\in[0,\\infty)} |f_n(x) - f(x)| = \\sup_{x\\in[0,\\infty)} \\left|\\frac{n}{n + x} - 1\\right| = \\sup_{x\\in[0,\\infty)} \\left|\\frac{n - n - x}{n + x}\\right| = \\sup_{x\\in[0,\\infty)} \\left|\\frac{-x}{n + x}\\right| =$$"
  ],
  6: [
    "# Exercise 1d: not uniform; 1e: $x^n$ on $[0,1]$",
    "$$= \\sup_{x\\in[0,\\infty)} \\frac{x}{n + x}.$$",
    "Let $g_n : [0, \\infty) \\to \\mathbb{R}$, $g_n(x) = \\frac{x}{n + x}$.",
    "$$g_n'(x) = \\frac{n + x - x}{(n + x)^2} = \\frac{n}{(n + x)^2} \\ge 0 \\quad \\forall x \\in [0, \\infty),\\ \\forall n \\in \\mathbb{N}^\\ast.$$",
    "$$\\begin{array}{c|ccc} x & 0 & & +\\infty \\\\ \\hline g_n'(x) & + & + & + \\\\ \\hline g_n(x) & 0 & \\nearrow & 1 \\end{array}$$",
    "Hence",
    "$$\\sup_{x\\in[0,\\infty)} g_n(x) = \\sup_{x\\in[0,\\infty)} \\frac{x}{n + x} = \\lim_{x\\to\\infty} \\frac{x}{x + n} = 1 \\underset{n\\to\\infty}{\\not\\to} 0.$$",
    "Therefore $f_n \\overset{u}{\\underset{n\\to\\infty}{\\not\\to}} f$.",
    "## e) $f_n : [0,1] \\to \\mathbb{R}$, $f_n(x) = x^n$ for all $n \\in \\mathbb{N}^\\ast$",
    "[sol] P.C.: Fix $x \\in [0,1]$.",
    "| $$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} x^n = \\begin{cases} 0, & x \\in [0,1) \\\\ 1, & x = 1 \\end{cases} \\implies$$",
    "~ Corrected: the notes write $g_n'(x) = \\frac{n}{n + x^2}$ (meant $\\frac{n}{(n+x)^2}$), and fix $x \\in (0,1]$; $x = 0$ also gives limit 0."
  ],
  7: [
    "# Exercise 1e (end); 1f: $\\frac{(1+x)^n}{e^{2nx}}$",
    "$$\\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : [0,1] \\to \\mathbb{R},\\ f(x) = \\begin{cases} 0, & x \\in [0,1) \\\\ 1, & x = 1 \\end{cases}$$",
    "$$\\left.\\begin{array}{l} f_n \\text{ continuous at } 1\\ \\forall n \\in \\mathbb{N}^\\ast \\\\ f \\text{ is not continuous at } 1 \\end{array}\\right\\} \\implies f_n \\overset{u}{\\underset{n\\to\\infty}{\\not\\to}} f. \\quad \\blacksquare$$",
    "## f) $f_n : [\\frac{1}{2}, 1] \\to \\mathbb{R}$, $f_n(x) = \\dfrac{(1+x)^n}{e^{2nx}}$ for all $n \\in \\mathbb{N}^\\ast$",
    "[sol] P.C.:",
    "| $$f_n(x) = \\left(\\frac{1 + x}{e^{2x}}\\right)^n \\quad \\forall n \\in \\mathbb{N}^\\ast,\\ \\forall x \\in \\left[\\tfrac{1}{2}, 1\\right].$$",
    "| Let $g : [\\frac{1}{2}, 1] \\to \\mathbb{R}$, $g(x) = \\frac{1 + x}{e^{2x}}$. We prove that $0 < g(x) < 1$ for all $x \\in [\\frac{1}{2}, 1]$.",
    "~ Corrected: the notes write the domain of $f$ as $(0,1]$; it is $[0,1]$."
  ],
  8: [
    "# Exercise 1f: $0 < g(x) < 1$",
    "Of course, $0 < g(x)$ for all $x \\in [\\frac{1}{2}, 1]$.",
    "We show that $\\frac{1 + x}{e^{2x}} < 1$ for all $x \\in [\\frac{1}{2}, 1]$ $\\iff$ we show that $1 + x < e^{2x}$ for all $x \\in [\\frac{1}{2}, 1]$.",
    "Let $h : [\\frac{1}{2}, 1] \\to \\mathbb{R}$, $h(x) = e^{2x} - x - 1$.",
    "$$h'(x) = 2e^{2x} - 1 > 0 \\quad \\forall x \\in \\left[\\tfrac{1}{2}, 1\\right].$$",
    "$$\\begin{array}{c|ccc} x & \\frac{1}{2} & & 1 \\\\ \\hline h'(x) & + & + & + \\\\ \\hline h(x) & e - 1 - \\frac{1}{2} & \\nearrow & e^2 - 2 \\end{array}$$",
    "Hence $h(x) \\ge e - 1 - \\frac{1}{2} > 0$ for all $x \\in [\\frac{1}{2}, 1]$. Therefore $0 < g(x) < 1$ for all $x \\in [\\frac{1}{2}, 1]$.",
    "We have $f_n(x) = (g(x))^n$ for all $n \\in \\mathbb{N}^\\ast$, $x \\in [\\frac{1}{2}, 1]$. Fix $x \\in [\\frac{1}{2}, 1]$:",
    "$$\\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} (g(x))^n = 0 \\quad \\left(0 < g(x) < 1,\\ \\forall x \\in \\left[\\tfrac{1}{2}, 1\\right]\\right).$$",
    "~ Corrected: the notes write $h : [\\frac{1}{2}, 2] \\to \\mathbb{R}$ (meant $[\\frac{1}{2}, 1]$) and $h(x) > e - 1 - \\frac{1}{2}$ (equality holds at $x = \\frac{1}{2}$)."
  ],
  9: [
    "# Exercise 1f (end); 1g: $(\\cos x)^n$",
    "It follows that $f_n \\xrightarrow[n\\to\\infty]{p} f$, where $f : [\\frac{1}{2}, 1] \\to \\mathbb{R}$, $f(x) = 0$.",
    "U.C.: not written in the notes (the note-taker was solving at the board). $\\blacksquare$",
    "## g) $f_n : [\\frac{1}{2}, \\frac{\\pi}{2}] \\to \\mathbb{R}$, $f_n(x) = (\\cos x)^n$ for all $n \\in \\mathbb{N}$",
    "[sol] P.C.: Fix $x \\in [\\frac{1}{2}, \\frac{\\pi}{2}]$.",
    "| $$0 \\le \\cos x < 1 \\implies \\lim_{n\\to\\infty} f_n(x) = \\lim_{n\\to\\infty} (\\cos x)^n = 0$$",
    "| $$\\implies f_n \\xrightarrow[n\\to\\infty]{p} f, \\text{ where } f : \\left[\\tfrac{1}{2}, \\tfrac{\\pi}{2}\\right] \\to \\mathbb{R},\\ f(x) = 0.$$"
  ],
  10: [
    "# Exercise 1g: uniform by Pólya's theorem",
    "U.C.:",
    "1. $[\\frac{1}{2}, \\frac{\\pi}{2}]$ is a closed and bounded interval.",
    "2. $f_n$ and $f$ are continuous.",
    "3. $f_n \\xrightarrow[n\\to\\infty]{p} f$.",
    "4. $x \\mapsto \\cos x$, from $[\\frac{1}{2}, \\frac{\\pi}{2}]$ to $[0,1)$, is (strictly) decreasing $\\implies f_n$ is (strictly) decreasing for all $n \\in \\mathbb{N}^\\ast$.",
    "By Pólya's theorem it follows that",
    "$$f_n \\xrightarrow[n\\to\\infty]{u} f. \\quad \\blacksquare$$",
    "~ The notes number the four conditions I) to IV)."
  ],
  11: [
    "# Exercise 2a: $\\frac{\\cos nx}{n}$, pointwise convergence",
    "## Exercise 2",
    "Study the pointwise and uniform convergence for $(f_n)_n$ and $(f_n')_n$, where:",
    "a) $f_n : [0, \\pi] \\to \\mathbb{R}$, $f_n(x) = \\dfrac{\\cos nx}{n}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "[sol] For $(f_n)_n$. P.C.: Fix $x \\in [0, \\pi]$.",
    "| $$-1 \\le \\cos nx \\le 1 \\quad \\forall n \\in \\mathbb{N}^\\ast,\\ \\forall x \\in [0, \\pi] \\implies -\\frac{1}{n} \\le \\frac{\\cos nx}{n} \\le \\frac{1}{n} \\quad \\forall n \\in \\mathbb{N}^\\ast,\\ \\forall x \\in [0, \\pi],$$",
    "| and $-\\frac{1}{n} \\xrightarrow[n\\to\\infty]{} 0$, $\\frac{1}{n} \\xrightarrow[n\\to\\infty]{} 0$.",
    "| Hence, by the squeeze criterion, $\\lim_{n\\to\\infty} f_n(x) = 0$.",
    "~ Corrected: the notes write $x \\in [0, \\frac{\\pi}{2}]$ in one line; the domain is $[0, \\pi]$."
  ],
  12: [
    "# Exercise 2a: $(f_n)$ converges uniformly; $f_n'$",
    "Therefore $f_n \\xrightarrow[n\\to\\infty]{p} f$, where $f : [0, \\pi] \\to \\mathbb{R}$, $f(x) = 0$.",
    "U.C.:",
    "$$\\sup_{x\\in[0,\\pi]} |f_n(x) - f(x)| = \\sup_{x\\in[0,\\pi]} \\left|\\frac{\\cos nx}{n}\\right| = \\sup_{x\\in[0,\\pi]} \\frac{|\\cos nx|}{n} \\le \\frac{1}{n} \\xrightarrow[n\\to\\infty]{} 0 \\implies f_n \\xrightarrow[n\\to\\infty]{u} f.$$",
    "## For $(f_n')_n$",
    "$$f_n'(x) = \\left(\\frac{\\cos nx}{n}\\right)' = \\frac{-n \\sin nx}{n} = -\\sin nx \\quad \\forall x \\in [0, \\pi],\\ \\forall n \\in \\mathbb{N}^\\ast.$$",
    "~ Corrected: the first arrow on this page carries a \"u\"; it concludes the pointwise part, so it is \"p\"."
  ],
  13: [
    "# Exercise 2a: $(f_n')$ does not converge; homework",
    "P.C.: We show that $(f_n')_n$ does not converge pointwise. We prove that $\\left(f_n'(\\frac{\\pi}{2})\\right)_n$ is not convergent:",
    "$$f_{4k}'\\left(\\tfrac{\\pi}{2}\\right) = -\\sin\\left(4k \\cdot \\tfrac{\\pi}{2}\\right) = 0 \\xrightarrow[k\\to+\\infty]{} 0,$$",
    "$$f_{4k+1}'\\left(\\tfrac{\\pi}{2}\\right) = -\\sin\\left((4k+1)\\tfrac{\\pi}{2}\\right) = -\\sin\\left(2k\\pi + \\tfrac{\\pi}{2}\\right) = -1 \\xrightarrow[k\\to+\\infty]{} -1.$$",
    "$0 \\ne -1 \\implies \\left(f_n'(\\frac{\\pi}{2})\\right)_n$ is not convergent $\\implies (f_n')_n$ does not converge pointwise $\\implies (f_n')_n$ does not converge uniformly.",
    "## Homework",
    "b) $f_n : \\mathbb{R} \\to \\mathbb{R}$, $f_n(x) = \\dfrac{\\operatorname{arctg} nx}{n}$ for all $n \\in \\mathbb{N}^\\ast$."
  ]
},
});
