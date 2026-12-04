// Typed slides for Seminars 1-4 (writer 5).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
s1: {
  1: [
    "# Exercise 1: $\\lim \\frac{1}{n} = 0$ from the definition",
    "1. Show, using the definition, that $\\displaystyle\\lim_{n\\to\\infty} \\frac{1}{n} = 0$.",
    "[sol] Let $x_n = \\frac{1}{n}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "[def] Limit of a sequence: $\\displaystyle\\lim_{n\\to\\infty} x_n = 0 \\iff \\forall \\varepsilon > 0,\\ \\exists n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\ge n_\\varepsilon$, we have $|x_n - 0| < \\varepsilon$.",
    "[sol] Let $\\varepsilon > 0$. We look for $n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall n \\in \\mathbb{N}$, $n \\ge n_\\varepsilon$, we have $|x_n - 0| < \\varepsilon$.",
    "| $$|x_n - 0| < \\varepsilon \\iff \\left|\\frac{1}{n} - 0\\right| < \\varepsilon \\iff \\frac{1}{n} < \\varepsilon \\iff n > \\frac{1}{\\varepsilon}$$",
    "| We choose $n_\\varepsilon = \\left[\\frac{1}{\\varepsilon}\\right] + 1$.",
    "| Then $n_\\varepsilon \\in \\mathbb{N}$ and $\\forall n \\in \\mathbb{N}$, $n \\ge n_\\varepsilon$, we have $n > \\frac{1}{\\varepsilon}$ (because $n_\\varepsilon > \\frac{1}{\\varepsilon}$).",
    "| Hence $\\displaystyle\\lim_{n\\to\\infty} x_n = 0$. $\\blacksquare$"
  ],
  2: [
    "# Ratio criterion for sequences; exercise $\\lim n a^n$",
    "[thm] Ratio criterion for sequences of strictly positive numbers: Let $(x_n)_n \\subset (0,\\infty)$ such that $\\exists \\displaystyle\\lim_{n\\to+\\infty} \\frac{x_{n+1}}{x_n} \\overset{\\text{not}}{=} l \\in [0,\\infty]$, where $[0,\\infty] = [0,\\infty) \\cup \\{\\infty\\}$.",
    "| 1. If $l < 1$, then $\\displaystyle\\lim_{n\\to\\infty} x_n = 0$.",
    "| 2. If $l > 1$, then $\\displaystyle\\lim_{n\\to\\infty} x_n = \\infty$.",
    "| 3. If $l = 1$, then this criterion does not decide.",
    "## Exercise",
    "Let $a \\in (0,\\infty)$. Compute $\\displaystyle\\lim_{n\\to\\infty} (n \\cdot a^n)$.",
    "[sol] Let $x_n = n \\cdot a^n$, $\\forall n \\in \\mathbb{N}^\\ast$. Then",
    "| $$\\frac{x_{n+1}}{x_n} = \\frac{(n+1)\\, a^{n+1}}{n\\, a^n}$$",
    "| $$\\Rightarrow \\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} = \\lim_{n\\to\\infty} \\frac{(n+1)\\, a^{n+1}}{n\\, a^n} = \\dots$$"
  ],
  3: [
    "# Exercise $\\lim n a^n$ (continued)",
    "$$\\dots = \\lim_{n\\to\\infty} \\frac{n+1}{n} \\cdot a = a \\lim_{n\\to\\infty} \\frac{n+1}{n} = a$$",
    "According to the ratio criterion for sequences of strictly positive numbers:",
    "1. If $a < 1$ (i.e. $a \\in (0,1)$), then $\\displaystyle\\lim_{n\\to\\infty} x_n = 0$.",
    "2. If $a > 1$ (i.e. $a \\in (1,\\infty)$), then $\\displaystyle\\lim_{n\\to\\infty} x_n = \\infty$.",
    "3. If $a = 1$, then this criterion does not decide.",
    "## The case $a = 1$",
    "$$x_n = n \\cdot 1^n = n \\cdot 1 = n, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "$$\\lim_{n\\to\\infty} x_n = \\lim_{n\\to\\infty} n = +\\infty$$"
  ],
  4: [
    "# Root criterion for sequences",
    "We obtained:",
    "$$\\lim_{n\\to\\infty} x_n = \\begin{cases} 0, & a \\in (0,1) \\\\ \\infty, & a \\in [1,\\infty) \\end{cases}$$",
    "[thm] Root criterion for sequences of positive numbers: Let $(x_n)_n \\subset [0,\\infty)$ such that $\\exists \\displaystyle\\lim_{n\\to\\infty} \\sqrt[n]{x_n} \\overset{\\text{not}}{=} l \\in [0,\\infty]$.",
    "| 1. If $l < 1$, then $\\displaystyle\\lim_{n\\to\\infty} x_n = 0$.",
    "| 2. If $l > 1$, then $\\displaystyle\\lim_{n\\to\\infty} x_n = +\\infty$.",
    "| 3. If $l = 1$, then this criterion does not decide.",
    "## Exercise",
    "Let $a, b \\in (0,\\infty)$. Determine",
    "$$\\lim_{n\\to\\infty} \\left(\\frac{a n^2 + 5n + 3}{b n^2 + 3n + 2}\\right)^n$$"
  ],
  5: [
    "# Root criterion applied; the case $a = b$",
    "[sol] Let $x_n = \\left(\\dfrac{a n^2 + 5n + 3}{b n^2 + 3n + 2}\\right)^n$, $\\forall n \\in \\mathbb{N}^\\ast$. Then",
    "| $$\\lim_{n\\to\\infty} \\sqrt[n]{x_n} = \\lim_{n\\to\\infty} \\frac{a n^2 + 5n + 3}{b n^2 + 3n + 2} = \\frac{a}{b}$$",
    "According to the root criterion:",
    "1. If $\\frac{a}{b} < 1$ (i.e. $a < b$), then $\\displaystyle\\lim_{n\\to\\infty} x_n = 0$.",
    "2. If $\\frac{a}{b} > 1$ (i.e. $a > b$), then $\\displaystyle\\lim_{n\\to\\infty} x_n = \\infty$.",
    "3. If $\\frac{a}{b} = 1$ (i.e. $a = b$), then this criterion does not decide.",
    "## The case $a = b$",
    "Let $a = b$, so $x_n = \\left(\\dfrac{a n^2 + 5n + 3}{a n^2 + 3n + 2}\\right)^n$.",
    "$$\\begin{aligned} \\lim_{n\\to\\infty} x_n &= \\lim_{n\\to\\infty} \\left(\\frac{a n^2 + 3n + 2 + 2n + 1}{a n^2 + 3n + 2}\\right)^n \\\\ &= \\lim_{n\\to\\infty} \\left(1 + \\frac{2n+1}{a n^2 + 3n + 2}\\right)^n = \\dots \\end{aligned}$$"
  ],
  6: [
    "# Limit $e^{2/a}$; ratio implies root; $\\lim \\sqrt[n]{n}$",
    "$$\\begin{aligned} \\dots &= \\lim_{n\\to\\infty} \\left[\\left(1 + \\frac{2n+1}{a n^2 + 3n + 2}\\right)^{\\frac{a n^2 + 3n + 2}{2n+1}}\\right]^{\\frac{2n+1}{a n^2 + 3n + 2} \\cdot n} \\\\ &= \\lim_{n\\to\\infty} e^{\\frac{2n^2 + n}{a n^2 + 3n + 2}} = e^{\\lim\\limits_{n\\to\\infty} \\frac{2n^2+n}{a n^2 + 3n + 2}} = e^{\\frac{2}{a}} \\end{aligned}$$",
    "[thm] Proposition: Let $(x_n)_n \\subset (0,\\infty)$ such that $\\exists \\displaystyle\\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} \\overset{\\text{not}}{=} l \\in [0,\\infty]$. Then $\\exists \\displaystyle\\lim_{n\\to\\infty} \\sqrt[n]{x_n} = l$.",
    "## Exercise",
    "Calculate $\\displaystyle\\lim_{n\\to\\infty} \\sqrt[n]{n}$.",
    "[sol] Let $x_n = n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} = \\lim_{n\\to\\infty} \\frac{n+1}{n} = 1$$",
    "| Hence $\\displaystyle\\lim_{n\\to\\infty} \\sqrt[n]{x_n} = 1$. $\\blacksquare$"
  ],
  7: [
    "# Cauchy sequences: two exercises",
    "1. Let $x_n = \\dfrac{1}{2^2} + \\dfrac{2}{3^2} + \\dots + \\dfrac{n}{(n+1)^2}$, $\\forall n \\in \\mathbb{N}^\\ast$. Show that $(x_n)_n$ is not a Cauchy sequence.",
    "2. Show that $x_n = \\dfrac{\\operatorname{arctg} 1}{2} + \\dfrac{\\operatorname{arctg} 2}{2^2} + \\dots + \\dfrac{\\operatorname{arctg} n}{2^n}$ is a Cauchy sequence.",
    "~ Corrected: the notes write the second term of Exercise 1 as $\\frac{1}{3^2}$; by the general term $\\frac{k}{(k+1)^2}$ it is $\\frac{2}{3^2}$.",
    "[sol] Exercise 2: $x_n = \\displaystyle\\sum_{k=1}^{n} \\frac{\\operatorname{arctg} k}{2^k}$, $\\forall n \\in \\mathbb{N}^\\ast$. We show that $(x_n)_n$ is a Cauchy sequence.",
    "| Let $m, n \\in \\mathbb{N}$ (with $m > n$). Then",
    "| $$\\begin{aligned} |x_m - x_n| &= \\left|\\left(\\frac{\\operatorname{arctg} 1}{2} + \\frac{\\operatorname{arctg} 2}{2^2} + \\dots + \\frac{\\operatorname{arctg} n}{2^n} + \\frac{\\operatorname{arctg}(n+1)}{2^{n+1}} + \\dots + \\frac{\\operatorname{arctg} m}{2^m}\\right) - \\left(\\frac{\\operatorname{arctg} 1}{2} + \\frac{\\operatorname{arctg} 2}{2^2} + \\dots + \\frac{\\operatorname{arctg} n}{2^n}\\right)\\right| \\\\ &\\le \\left|\\frac{\\operatorname{arctg}(n+1)}{2^{n+1}}\\right| + \\dots + \\left|\\frac{\\operatorname{arctg} m}{2^m}\\right| < \\dots \\end{aligned}$$",
    "~ Corrected: the notes write the second term as $\\frac{\\operatorname{arctg} 2}{2}$; it is $\\frac{\\operatorname{arctg} 2}{2^2}$."
  ],
  8: [
    "# Cauchy sequence exercise (continued)",
    "Since $|\\operatorname{arctg} k| < \\frac{\\pi}{2}$:",
    "$$\\begin{aligned} \\dots &< \\frac{\\pi/2}{2^{n+1}} + \\dots + \\frac{\\pi/2}{2^m} = \\frac{\\pi}{2}\\left(\\frac{1}{2^{n+1}} + \\frac{1}{2^{n+2}} + \\dots + \\frac{1}{2^m}\\right) \\\\ &= \\frac{\\pi}{2} \\cdot \\frac{1}{2^{n+1}} \\cdot \\frac{1 - \\left(\\frac{1}{2}\\right)^{m-n}}{1 - \\frac{1}{2}} \\le \\frac{\\pi}{2} \\cdot \\frac{1}{2^{n+1}} \\cdot \\frac{1}{\\frac{1}{2}} = \\frac{\\pi}{2^{n+1}} \\qquad (\\ast) \\end{aligned}$$",
    "[def] Cauchy sequence: $(x_n)_n$ is a Cauchy sequence $\\iff \\forall \\varepsilon > 0,\\ \\exists n_\\varepsilon \\in \\mathbb{N}$ such that $\\forall m, n \\in \\mathbb{N}$ with $m \\ge n_\\varepsilon$, $n \\ge n_\\varepsilon$, we have $|x_m - x_n| < \\varepsilon$.",
    "Let $\\varepsilon > 0$. We look for $n_\\varepsilon$ such that $\\forall m, n \\in \\mathbb{N}$, $m \\ge n_\\varepsilon$, $n \\ge n_\\varepsilon$, we have $|x_m - x_n| < \\varepsilon$.",
    "We can work with $m > n$. According to $(\\ast)$, we have $|x_m - x_n| < \\dfrac{\\pi}{2^{n+1}}$."
  ],
  9: [
    "# Cauchy sequence exercise (continued)",
    "$\\displaystyle\\lim_{n\\to\\infty} \\frac{\\pi}{2^{n+1}} = 0 \\Rightarrow$ for $\\varepsilon > 0$ arbitrary and fixed, $\\exists n_\\varepsilon$ such that $\\forall n \\in \\mathbb{N}$, $n \\ge n_\\varepsilon$, we have",
    "$$\\left|\\frac{\\pi}{2^{n+1}} - 0\\right| < \\varepsilon \\iff \\frac{\\pi}{2^{n+1}} < \\varepsilon$$",
    "~ Corrected: the notes write $n \\ge \\varepsilon$; it should be $n \\ge n_\\varepsilon$.",
    "Hence $\\forall m, n \\in \\mathbb{N}$, $m > n \\ge n_\\varepsilon$, we have",
    "$$|x_m - x_n| < \\frac{\\pi}{2^{n+1}} < \\varepsilon$$",
    "The case $m < n$ can be treated similarly. $\\blacksquare$"
  ]
},
s2: {
  1: [
    "# Exercise 1a: limit points of a sign pattern",
    "1. Find $\\overline{\\lim}\\, x_n$, $\\underline{\\lim}\\, x_n$ and specify whether $\\displaystyle\\lim_{n\\to\\infty} x_n$ exists, where:",
    "a) $x_n = 1 + 2(-1)^{n+1} + 3(-1)^{\\frac{n(n+1)}{2}}$, $\\forall n \\in \\mathbb{N}$.",
    "[sol] a) We split $n$ by its remainder mod 4.",
    "| $$\\begin{aligned} x_{4k} &= 1 + 2(-1)^{4k+1} + 3(-1)^{\\frac{4k(4k+1)}{2}} = 1 - 2 + 3(-1)^{2k(4k+1)} \\\\ &= -1 + 3(-1)^{8k^2+2k} = -1 + 3 = 2 \\xrightarrow[k\\to\\infty]{} 2 \\end{aligned}$$",
    "| $$\\begin{aligned} x_{4k+1} &= 1 + 2(-1)^{4k+2} + 3(-1)^{\\frac{(4k+1)(4k+2)}{2}} = 1 + 2 + 3(-1)^{(4k+1)(2k+1)} \\\\ &= 1 + 2 - 3 = 0 \\xrightarrow[k\\to\\infty]{} 0 \\end{aligned}$$"
  ],
  2: [
    "# Exercise 1a (continued)",
    "$$\\begin{aligned} x_{4k+2} &= 1 + 2(-1)^{4k+3} + 3(-1)^{\\frac{(4k+2)(4k+3)}{2}} = 1 - 2 + 3(-1)^{(2k+1)(4k+3)} \\\\ &= 1 - 2 - 3 = -4 \\xrightarrow[k\\to\\infty]{} -4 \\end{aligned}$$",
    "~ Corrected: the notes write the exponent as $\\frac{(4k+3)(4k+4)}{2}$ (that is the one for $x_{4k+3}$); for $n = 4k+2$ it is $\\frac{(4k+2)(4k+3)}{2} = (2k+1)(4k+3)$, which is odd. The value $-4$ is right.",
    "$$\\begin{aligned} x_{4k+3} &= 1 + 2(-1)^{4k+4} + 3(-1)^{\\frac{(4k+3)(4k+4)}{2}} = 1 + 2 + 3(-1)^{(4k+3)(2k+2)} \\\\ &= 1 + 2 + 3 = 6 \\xrightarrow[k\\to\\infty]{} 6 \\end{aligned}$$",
    "Since $\\mathbb{N} = 4\\mathbb{N} \\cup (4\\mathbb{N}+1) \\cup (4\\mathbb{N}+2) \\cup (4\\mathbb{N}+3)$, it follows that the set of limit points is",
    "$$L((x_n)_n) = \\{2, 0, -4, 6\\}$$",
    "$$\\underline{\\lim}\\, x_n = -4, \\qquad \\overline{\\lim}\\, x_n = 6$$",
    "$-4 \\ne 6 \\Rightarrow \\nexists \\displaystyle\\lim_{n\\to\\infty} x_n$. $\\blacksquare$"
  ],
  3: [
    "# Exercise 1b: $\\left(1+\\frac{1}{n}\\right)^n \\sin\\frac{n\\pi}{3}$",
    "b) $x_n = \\left(1 + \\frac{1}{n}\\right)^n \\sin \\dfrac{n\\pi}{3}$, $\\forall n \\in \\mathbb{N}^\\ast$, where $\\left(1 + \\frac{1}{n}\\right)^n \\xrightarrow[n\\to\\infty]{} e$.",
    "[sol] b) We split $n$ by its remainder mod 3.",
    "| $$x_{3k} = \\left(1 + \\frac{1}{3k}\\right)^{3k} \\cdot \\sin\\left(3k \\cdot \\frac{\\pi}{3}\\right) = \\left(1 + \\frac{1}{3k}\\right)^{3k} \\cdot \\underbrace{\\sin(k\\pi)}_{=0} \\to e \\cdot 0 = 0$$",
    "| Using $\\sin(a+b) = \\sin a \\cos b + \\sin b \\cos a$:",
    "| $$\\begin{aligned} x_{3k+1} &= \\left(1 + \\frac{1}{3k+1}\\right)^{3k+1} \\sin\\left[(3k+1)\\frac{\\pi}{3}\\right] = \\left(1 + \\frac{1}{3k+1}\\right)^{3k+1} \\sin\\left(k\\pi + \\frac{\\pi}{3}\\right) \\\\ &= \\left(1 + \\frac{1}{3k+1}\\right)^{3k+1} \\Big(\\underbrace{\\sin k\\pi}_{=0} \\cos\\frac{\\pi}{3} + \\sin\\frac{\\pi}{3} \\cos k\\pi\\Big) = \\left(1 + \\frac{1}{3k+1}\\right)^{3k+1} (-1)^k \\frac{\\sqrt{3}}{2} \\end{aligned}$$",
    "| I. $k = 2t$:",
    "| $$x_{3k+1} = x_{6t+1} = \\left(1 + \\frac{1}{6t+1}\\right)^{6t+1} \\cdot \\frac{\\sqrt{3}}{2} \\xrightarrow[t\\to\\infty]{} e \\cdot \\frac{\\sqrt{3}}{2}$$"
  ],
  4: [
    "# Exercise 1b (continued)",
    "II. $k = 2t+1$:",
    "$$x_{3k+1} = x_{6t+4} = \\left(1 + \\frac{1}{6t+4}\\right)^{6t+4} \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) \\xrightarrow[t\\to\\infty]{} -e \\cdot \\frac{\\sqrt{3}}{2}$$",
    "$$\\begin{aligned} x_{3k+2} &= \\left(1 + \\frac{1}{3k+2}\\right)^{3k+2} \\sin\\left[(3k+2)\\frac{\\pi}{3}\\right] = \\left(1 + \\frac{1}{3k+2}\\right)^{3k+2} \\sin\\left[\\pi k + \\frac{2\\pi}{3}\\right] \\\\ &= \\left(1 + \\frac{1}{3k+2}\\right)^{3k+2} \\left[\\sin(\\pi k) \\cos\\frac{2\\pi}{3} + \\sin\\frac{2\\pi}{3} \\cos(k\\pi)\\right] = \\left(1 + \\frac{1}{3k+2}\\right)^{3k+2} (-1)^k \\frac{\\sqrt{3}}{2} \\end{aligned}$$",
    "I. $k = 2t$:",
    "$$x_{3k+2} = x_{6t+2} = \\left(1 + \\frac{1}{6t+2}\\right)^{6t+2} \\cdot \\frac{\\sqrt{3}}{2} \\xrightarrow[t\\to\\infty]{} e \\cdot \\frac{\\sqrt{3}}{2}$$",
    "II. $k = 2t+1$:",
    "$$x_{3k+2} = x_{6t+5} = \\left(1 + \\frac{1}{6t+5}\\right)^{6t+5} \\cdot \\left(-\\frac{\\sqrt{3}}{2}\\right) \\xrightarrow[t\\to\\infty]{} -e \\cdot \\frac{\\sqrt{3}}{2}$$"
  ],
  5: [
    "# Exercise 1b result; 1c by squeezing",
    "Since $\\mathbb{N}^\\ast = 6\\mathbb{N}^\\ast \\cup (6\\mathbb{N}+1) \\cup (6\\mathbb{N}+2) \\cup (6\\mathbb{N}+3) \\cup (6\\mathbb{N}+4) \\cup (6\\mathbb{N}+5)$, it follows that",
    "$$L((x_n)_n) = \\left\\{-\\frac{\\sqrt{3}}{2} e,\\ 0,\\ \\frac{\\sqrt{3}}{2} e\\right\\}$$",
    "$$\\underline{\\lim}\\, x_n = -\\frac{\\sqrt{3}}{2} e, \\qquad \\overline{\\lim}\\, x_n = \\frac{\\sqrt{3}}{2} e$$",
    "$\\overline{\\lim}\\, x_n \\ne \\underline{\\lim}\\, x_n \\Rightarrow \\nexists \\displaystyle\\lim_{n\\to\\infty} x_n$. $\\blacksquare$",
    "## Exercise 1c",
    "c) $x_n = \\dfrac{n \\cos\\frac{n\\pi}{2}}{n^2+1}$.",
    "[sol] c) $-1 \\le \\cos\\frac{n\\pi}{2} \\le 1$, $\\forall n \\in \\mathbb{N}$",
    "| $$\\iff \\frac{-n}{n^2+1} \\le \\frac{n \\cos\\frac{n\\pi}{2}}{n^2+1} \\le \\frac{n}{n^2+1}, \\quad \\forall n \\in \\mathbb{N}$$",
    "| and $\\displaystyle\\lim_{n\\to\\infty} \\frac{-n}{n^2+1} = 0$, $\\displaystyle\\lim_{n\\to\\infty} \\frac{n}{n^2+1} = 0$."
  ],
  6: [
    "# Exercise 2: the sum of $\\sum \\frac{n}{(n+1)!}$",
    "By the squeeze theorem (previous page):",
    "$$\\lim_{n\\to\\infty} \\frac{n \\cos\\frac{n\\pi}{2}}{n^2+1} = 0 \\iff \\overline{\\lim}\\, x_n = \\underline{\\lim}\\, x_n = \\lim_{n\\to\\infty} x_n = 0$$",
    "2. Compute the sum of the series $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n}{(n+1)!}$ and specify whether it is convergent.",
    "[sol] $x_n = \\dfrac{n}{(n+1)!}$, $\\forall n \\in \\mathbb{N}$.",
    "| $$\\begin{aligned} s_n &= \\sum_{k=1}^{n} x_k = \\sum_{k=1}^{n} \\frac{k}{(k+1)!} = \\sum_{k=1}^{n} \\left[\\frac{k+1}{(k+1)!} - \\frac{1}{(k+1)!}\\right] = \\sum_{k=1}^{n} \\left[\\frac{1}{k!} - \\frac{1}{(k+1)!}\\right] \\\\ &= \\sum_{k=1}^{n} \\frac{1}{k!} - \\sum_{k=1}^{n} \\frac{1}{(k+1)!} = 1 - \\frac{1}{(n+1)!}, \\quad \\forall n \\in \\mathbb{N} \\end{aligned}$$",
    "| $$\\Rightarrow \\lim_{n\\to\\infty} s_n = 1$$"
  ],
  7: [
    "# Exercise 3: four series to study",
    "Hence $\\displaystyle\\sum_n x_n = 1 \\in \\mathbb{R}$, i.e. $\\displaystyle\\sum_n x_n$ is convergent. $\\blacksquare$",
    "3. Study the convergence (nature) of the following series:",
    "-- a) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n-1}}{n^2}$",
    "-- b) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{a^n}{\\sqrt[n]{n}}$, $a > 0$",
    "-- c) $\\displaystyle\\sum_{n=1}^{\\infty} \\left(\\frac{a n^2 + 3n + 2}{2n^2 + n + 1}\\right)^n$, $a > 0$",
    "-- d) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n^2+1}}{\\sqrt{n^3+1}}$"
  ],
  8: [
    "# Exercise 3a by comparison; 3b by the root criterion",
    "[sol] a) Let $x_n = \\dfrac{\\sqrt{n-1}}{n^2}$ and $y_n = \\dfrac{\\sqrt{n}}{n^2}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $x_n < y_n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\sum_{n=1}^{\\infty} y_n = \\sum_{n=1}^{\\infty} \\frac{\\sqrt{n}}{n^2} = \\sum_{n=1}^{\\infty} n^{-\\frac{3}{2}} \\text{ convergent (generalized harmonic series, } \\alpha = \\tfrac{3}{2} > 1)$$",
    "| According to the comparison criterion with inequalities, $\\sum x_n$ is convergent. $\\blacksquare$",
    "[sol] b) $x_n = \\dfrac{a^n}{\\sqrt[n]{n}}$, $\\forall n \\in \\mathbb{N}^\\ast$. We apply the root criterion:",
    "| $$\\lim_{n\\to\\infty} \\sqrt[n]{x_n} = \\lim_{n\\to\\infty} \\sqrt[n]{\\frac{a^n}{\\sqrt[n]{n}}} = \\lim_{n\\to\\infty} \\frac{a^{\\frac{n}{n}}}{\\left(\\sqrt[n]{n}\\right)^{\\frac{1}{n}}} = \\frac{a}{1^0} = a$$",
    "| (since $\\sqrt[n]{n} \\to 1$ and $\\frac{1}{n} \\to 0$)"
  ],
  9: [
    "# Exercise 3b: the three cases",
    "I. If $a < 1 \\Rightarrow \\sum_n x_n$ is convergent.",
    "II. If $a > 1 \\Rightarrow \\sum_n x_n$ is divergent.",
    "III. If $a = 1$, then this criterion does not decide:",
    "$$x_n = \\frac{1^n}{\\sqrt[n]{n}} = \\frac{1}{\\sqrt[n]{n}}, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "$$\\lim_{n\\to\\infty} x_n = \\lim_{n\\to\\infty} \\frac{1}{\\sqrt[n]{n}} = 1 \\ne 0$$",
    "By the sufficient criterion of divergence, it follows that $\\sum_n x_n$ is divergent.",
    "We obtained:",
    "$$\\sum_n x_n \\text{ is } \\begin{cases} \\text{convergent}, & a \\in (0,1) \\\\ \\text{divergent}, & a \\in [1,\\infty) \\end{cases}$$"
  ],
  10: [
    "# Exercise 3c: root criterion",
    "[sol] c) $x_n = \\left(\\dfrac{a n^2 + 3n + 2}{2n^2 + n + 1}\\right)^n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\sqrt[n]{x_n} = \\lim_{n\\to\\infty} \\sqrt[n]{\\left(\\frac{a n^2 + 3n + 2}{2n^2 + n + 1}\\right)^n} = \\lim_{n\\to\\infty} \\frac{a n^2 + 3n + 2}{2n^2 + n + 1} = \\frac{a}{2}$$",
    "According to the root criterion:",
    "1. If $\\frac{a}{2} < 1$ (i.e. $a \\in (0,2)$), then $\\sum_{n=1}^{\\infty} x_n$ is convergent.",
    "2. If $\\frac{a}{2} > 1$ (i.e. $a \\in (2,\\infty)$), then $\\sum_{n=1}^{\\infty} x_n$ is divergent.",
    "3. If $\\frac{a}{2} = 1$ (i.e. $a = 2$), then this criterion does not decide.",
    "Let $a = 2$:",
    "$$x_n = \\left(\\frac{2n^2 + 3n + 2}{2n^2 + n + 1}\\right)^n, \\quad \\forall n \\in \\mathbb{N}^\\ast$$"
  ],
  11: [
    "# Exercise 3c: the case $a = 2$; 3d set-up",
    "$$\\begin{aligned} \\lim_{n\\to\\infty} x_n &= \\lim_{n\\to\\infty} \\left(1 + \\frac{2n+1}{2n^2 + n + 1}\\right)^n = \\lim_{n\\to\\infty} \\left[\\left(1 + \\frac{2n+1}{2n^2+n+1}\\right)^{\\frac{2n^2+n+1}{2n+1}}\\right]^{\\frac{2n+1}{2n^2+n+1} \\cdot n} \\\\ &= \\lim_{n\\to\\infty} e^{\\frac{2n^2+n}{2n^2+n+1}} = e^{\\lim\\limits_{n\\to\\infty} \\frac{2n^2+n}{2n^2+n+1}} = e^{\\frac{2}{2}} = e \\end{aligned}$$",
    "~ Corrected: the notes write $2n^2+1$ in the numerator of the exponent; it is $2n^2+n$. The limit is 1 either way.",
    "Since $\\lim x_n = e \\ne 0$, by the sufficient criterion of divergence $\\displaystyle\\sum_{n=1}^{\\infty} x_n$ is divergent. $\\blacksquare$",
    "## Exercise 3d",
    "[sol] d) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n^2+1}}{\\sqrt{n^3+1}}$. Let $x_n = \\dfrac{\\sqrt{n^2+1}}{\\sqrt{n^3+1}}$ and $y_n = \\dfrac{\\sqrt{n^2}}{\\sqrt{n^3}}$, $\\forall n \\in \\mathbb{N}^\\ast$."
  ],
  12: [
    "# Exercise 3d: comparison with limits",
    "$$\\lim_{n\\to\\infty} \\frac{x_n}{y_n} = \\lim_{n\\to\\infty} \\frac{\\sqrt{n^2+1}}{\\sqrt{n^3+1}} \\cdot \\frac{\\sqrt{n^3}}{\\sqrt{n^2}} = \\lim_{n\\to\\infty} \\frac{\\sqrt{n^5+n^3}}{\\sqrt{n^5+n^2}} = 1 \\in (0,\\infty)$$",
    "According to the comparison criterion with limits, $\\sum_n x_n \\sim \\sum_n y_n$ (same nature).",
    "$$\\sum_n y_n = \\sum_n \\frac{\\sqrt{n^2}}{\\sqrt{n^3}} = \\sum_n \\frac{1}{\\sqrt{n}} = \\sum_n \\frac{1}{n^{1/2}} \\text{ divergent}$$",
    "(generalized harmonic series, $\\alpha = \\frac{1}{2}$)",
    "Hence $\\sum_n x_n$ is divergent. $\\blacksquare$"
  ]
},
s3: {
  1: [
    "# Exercise 1: $\\frac{1-\\cos x}{x^2}$ and a series",
    "1. a) Show that $\\displaystyle\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$.",
    "b) Study the convergence (nature) of the series $\\displaystyle\\sum_{n=1}^{\\infty} \\left(1 - \\cos\\frac{1}{n}\\right) x^n$, $x > 0$.",
    "[sol] a) Case $\\frac{0}{0}$, so we apply L'Hôpital's rule:",
    "| $$\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2} \\overset{\\frac{0}{0},\\ \\text{L'H}}{=} \\lim_{x\\to 0} \\frac{\\sin x}{2x} = \\frac{1}{2}$$",
    "[sol] b) Not written here (\"Check Ioana's notes. I was at the board.\")."
  ],
  2: [
    "# Exercise 2a: $\\sum \\frac{1}{2^n+3^n}$",
    "2. Study the convergence (nature) of the following series:",
    "a) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{2^n + 3^n}$",
    "[sol] a) Let $x_n = \\dfrac{1}{2^n + 3^n}$ and $y_n = \\dfrac{1}{3^n} = \\left(\\dfrac{1}{3}\\right)^n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| We have $x_n < y_n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $\\displaystyle\\sum_n y_n = \\sum_n \\left(\\frac{1}{3}\\right)^n$ is convergent (geometric series, $q = \\frac{1}{3}$).",
    "| By the comparison criterion we deduce that $\\sum_n x_n$ is convergent. $\\blacksquare$"
  ],
  3: [
    "# Exercise 2b: ratio criterion",
    "b) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{7 \\cdot 13 \\cdot 19 \\cdots (6n+1)}{8 \\cdot 13 \\cdot 18 \\cdots (5n+3)} \\cdot x^n$, $x > 0$.",
    "[sol] Let $x_n = \\dfrac{7 \\cdot 13 \\cdot 19 \\cdots (6n+1)}{8 \\cdot 13 \\cdot 18 \\cdots (5n+3)} \\cdot x^n$, $\\forall n \\in \\mathbb{N}^\\ast$. We apply the ratio criterion.",
    "| $$\\begin{aligned} \\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} &= \\lim_{n\\to\\infty} \\frac{7 \\cdot 13 \\cdots (6n+1)\\,[6(n+1)+1]}{8 \\cdot 13 \\cdots (5n+3)\\,[5(n+1)+3]} \\cdot \\frac{8 \\cdot 13 \\cdots (5n+3)}{7 \\cdot 13 \\cdots (6n+1)} \\cdot \\frac{x^{n+1}}{x^n} \\\\ &= \\lim_{n\\to\\infty} \\frac{6n+7}{5n+8} \\cdot x = \\frac{6x}{5} \\end{aligned}$$"
  ],
  4: [
    "# Exercise 2b: cases; Raabe-Duhamel for $x = \\frac{5}{6}$",
    "1. If $\\frac{6x}{5} < 1$ (i.e. $x \\in \\left(0, \\frac{5}{6}\\right)$), then $\\sum x_n$ is convergent.",
    "2. If $\\frac{6x}{5} > 1$ (i.e. $x \\in \\left(\\frac{5}{6}, \\infty\\right)$), then $\\sum x_n$ is divergent.",
    "3. If $\\frac{6x}{5} = 1$ (i.e. $x = \\frac{5}{6}$), this criterion does not decide.",
    "Let $x = \\frac{5}{6}$:",
    "$$x_n = \\frac{7 \\cdot 13 \\cdot 19 \\cdots (6n+1)}{8 \\cdot 13 \\cdot 18 \\cdots (5n+3)} \\cdot \\left(\\frac{5}{6}\\right)^n, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "We apply the Raabe-Duhamel criterion:",
    "$$\\lim_{n\\to\\infty} \\left[n \\cdot \\left(\\frac{x_n}{x_{n+1}} - 1\\right)\\right] = \\dots$$"
  ],
  5: [
    "# Exercise 2b: Raabe-Duhamel limit (continued)",
    "$$\\begin{aligned} \\dots &= \\lim_{n\\to\\infty} \\left[n \\left(\\frac{7 \\cdot 13 \\cdots (6n+1)}{8 \\cdot 13 \\cdots (5n+3)} \\left(\\frac{5}{6}\\right)^n \\cdot \\frac{8 \\cdot 13 \\cdots (5n+3)\\,[5(n+1)+3]}{7 \\cdot 13 \\cdots (6n+1)\\,[6(n+1)+1]} \\left(\\frac{6}{5}\\right)^{n+1}\\right) - 1\\right] \\\\ &= \\lim_{n\\to\\infty} n \\left(\\frac{5n+8}{6n+7} \\cdot \\frac{6}{5} - 1\\right) = \\lim_{n\\to\\infty} n \\left(\\frac{30n+48}{30n+35} - 1\\right) \\\\ &= \\lim_{n\\to\\infty} \\frac{13n}{30n+35} = \\frac{13}{30} < 1 \\end{aligned}$$",
    "~ Corrected: the notes write $30n+45$ in the last denominator; it is $30n+35$. The limit $\\frac{13}{30}$ is unchanged.",
    "According to the Raabe-Duhamel criterion, $\\sum_n x_n$ is divergent. $\\blacksquare$"
  ],
  6: [
    "# Exercise 2c: $\\sum \\frac{1}{n \\ln n}$ by condensation",
    "c) $\\displaystyle\\sum_{n=2}^{\\infty} \\frac{1}{n \\ln n}$",
    "[sol] c) Let $x_n = \\dfrac{1}{n \\ln n}$, $\\forall n \\in \\mathbb{N}$, $n \\ge 2$.",
    "| It is clear that $(x_n)_n$ is (strictly) decreasing.",
    "| By the condensation criterion, $\\sum_n x_n \\sim \\sum_n y_n$, where",
    "| $$\\sum_n y_n = \\sum_{n=2}^{\\infty} 2^n \\cdot \\frac{1}{2^n \\cdot \\ln 2^n} = \\sum_{n=2}^{\\infty} \\frac{1}{n \\cdot \\ln 2} = \\frac{1}{\\ln 2} \\sum_{n=2}^{\\infty} \\frac{1}{n}$$",
    "| Because $\\displaystyle\\sum_{n=2}^{\\infty} \\frac{1}{n}$ is divergent (generalized harmonic series, $\\alpha = 1$), $\\displaystyle\\frac{1}{\\ln 2} \\sum_{n=2}^{\\infty} \\frac{1}{n}$ is divergent."
  ],
  7: [
    "# Exercise 2d: $\\sum \\frac{a^n+n}{3^n+n^3}$, splitting",
    "Hence $\\displaystyle\\sum_{n=2}^{\\infty} x_n$ is divergent. $\\blacksquare$",
    "d) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{a^n + n}{3^n + n^3}$, $a > 0$.",
    "[sol] Let $x_n = \\dfrac{a^n + n}{3^n + n^3} = \\dfrac{a^n}{3^n + n^3} + \\dfrac{n}{3^n + n^3}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| Let $y_n = \\dfrac{a^n}{3^n + n^3}$ and $z_n = \\dfrac{n}{3^n + n^3}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| We study the convergence of $\\displaystyle\\sum_n z_n = \\sum_n \\frac{n}{3^n + n^3}$, applying the comparison criterion with inequalities.",
    "| Let $t_n = \\dfrac{n}{n^3} = \\dfrac{1}{n^2}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\frac{n}{3^n + n^3} \\le \\frac{n}{n^3}, \\ \\forall n \\in \\mathbb{N}^\\ast \\Rightarrow z_n \\le t_n, \\ \\forall n \\in \\mathbb{N}^\\ast$$"
  ],
  8: [
    "# Exercise 2d (continued)",
    "$\\displaystyle\\sum_n t_n = \\sum_n \\frac{1}{n^2}$ is convergent (generalized harmonic series, $\\alpha = 2$).",
    "Hence $\\sum_n z_n$ is convergent. Therefore $\\sum_n x_n \\sim \\sum_n y_n$.",
    "Now we study the convergence of $\\sum_n y_n$. Let $p_n = \\dfrac{a^n}{3^n}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "$$\\lim_{n\\to\\infty} \\frac{y_n}{p_n} = \\lim_{n\\to\\infty} \\frac{a^n}{3^n + n^3} \\cdot \\frac{3^n}{a^n} = \\lim_{n\\to\\infty} \\frac{3^n}{3^n + n^3} = \\lim_{n\\to\\infty} \\frac{1}{1 + \\frac{n^3}{3^n}}$$",
    "We can apply the ratio criterion for sequences of strictly positive numbers to show that $\\displaystyle\\lim_{n\\to\\infty} \\frac{n^3}{3^n} = 0$."
  ],
  9: [
    "# Exercise 2d result; 2e: a trigonometric series",
    "Hence $\\displaystyle\\lim_{n\\to\\infty} \\frac{1}{1 + \\frac{n^3}{3^n}} = 1 \\in (0,\\infty)$.",
    "By the comparison criterion with limits, $\\sum_n y_n \\sim \\sum_n p_n$.",
    "$$\\sum_n p_n = \\sum_n \\left(\\frac{a}{3}\\right)^n \\text{ is } \\begin{cases} \\text{convergent}, & a \\in (0,3) \\\\ \\text{divergent}, & a \\in [3,\\infty) \\end{cases} \\quad \\left(\\text{geometric series, } q = \\tfrac{a}{3}\\right)$$",
    "So $\\sum_n x_n$ has the same nature. $\\blacksquare$",
    "## Exercise 2e",
    "e) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\sin\\frac{1}{n(n+1)}}{\\left(\\cos\\frac{1}{n}\\right)\\left(\\cos\\frac{1}{n+1}\\right)}$",
    "[sol] Let $x_n = \\dfrac{\\sin\\frac{1}{n(n+1)}}{\\left(\\cos\\frac{1}{n}\\right) \\cdot \\left(\\cos\\frac{1}{n+1}\\right)}$, $\\forall n \\in \\mathbb{N}^\\ast$. Since $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$:",
    "| $$x_n = \\frac{\\sin\\left(\\frac{1}{n} - \\frac{1}{n+1}\\right)}{\\left(\\cos\\frac{1}{n}\\right) \\cdot \\left(\\cos\\frac{1}{n+1}\\right)} = \\dots$$"
  ],
  10: [
    "# Exercise 2e: telescoping to $\\operatorname{tg} 1$",
    "$$\\begin{aligned} \\dots &= \\frac{\\sin\\frac{1}{n} \\cos\\frac{1}{n+1} - \\sin\\frac{1}{n+1} \\cos\\frac{1}{n}}{\\cos\\frac{1}{n} \\cdot \\cos\\frac{1}{n+1}} = \\frac{\\sin\\frac{1}{n}}{\\cos\\frac{1}{n}} - \\frac{\\sin\\frac{1}{n+1}}{\\cos\\frac{1}{n+1}} \\\\ &= \\operatorname{tg}\\frac{1}{n} - \\operatorname{tg}\\frac{1}{n+1} \\end{aligned}$$",
    "$s_n = x_1 + x_2 + \\dots + x_n$, $\\forall n \\in \\mathbb{N}^\\ast$:",
    "$$\\begin{aligned} s_n &= \\left(\\operatorname{tg} 1 - \\operatorname{tg}\\frac{1}{2}\\right) + \\left(\\operatorname{tg}\\frac{1}{2} - \\operatorname{tg}\\frac{1}{3}\\right) + \\dots + \\left(\\operatorname{tg}\\frac{1}{n} - \\operatorname{tg}\\frac{1}{n+1}\\right) \\\\ &= \\operatorname{tg} 1 - \\operatorname{tg}\\frac{1}{n+1}, \\quad \\forall n \\in \\mathbb{N}^\\ast \\end{aligned}$$",
    "$\\displaystyle\\lim_{n\\to\\infty} s_n = \\operatorname{tg} 1 \\in \\mathbb{R}$, i.e. $\\displaystyle\\sum_{n=1}^{\\infty} x_n = \\operatorname{tg} 1 \\in \\mathbb{R}$, i.e. the series is convergent. $\\blacksquare$"
  ],
  11: [
    "# Exercise 2f: limit comparison with $\\frac{1}{\\sqrt{n}}$",
    "f) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\sin\\frac{1}{\\sqrt{n}}}{\\left(\\cos\\frac{1}{n}\\right)\\left(\\cos\\frac{1}{n+1}\\right)}$",
    "[sol] Let $x_n = \\dfrac{\\sin\\frac{1}{\\sqrt{n}}}{\\left(\\cos\\frac{1}{n}\\right)\\left(\\cos\\frac{1}{n+1}\\right)}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\left.\\begin{aligned} &\\tfrac{1}{\\sqrt{n}} \\in [0,1] \\subset \\left[0,\\tfrac{\\pi}{2}\\right) \\\\ &\\tfrac{1}{n} \\in [0,1] \\subset \\left[0,\\tfrac{\\pi}{2}\\right) \\\\ &\\tfrac{1}{n+1} \\in [0,1] \\subset \\left[0,\\tfrac{\\pi}{2}\\right) \\end{aligned}\\right\\} \\ \\forall n \\in \\mathbb{N}^\\ast \\Rightarrow x_n > 0, \\ \\forall n \\in \\mathbb{N}^\\ast$$",
    "| Let $y_n = \\dfrac{1}{\\sqrt{n}}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\frac{x_n}{y_n} = \\lim_{n\\to\\infty} \\frac{\\sin\\frac{1}{\\sqrt{n}}}{\\frac{1}{\\sqrt{n}}} \\cdot \\frac{1}{\\left(\\cos\\frac{1}{n}\\right) \\cdot \\left(\\cos\\frac{1}{n+1}\\right)} = 1 \\cdot \\frac{1}{1 \\cdot 1} = 1 \\in (0,\\infty)$$",
    "| because $\\displaystyle\\lim_{x\\to 0} \\frac{\\sin x}{x} = 1$."
  ],
  12: [
    "# Exercise 2f: conclusion",
    "We apply the comparison criterion with limits and obtain that $\\sum_n x_n \\sim \\sum_n y_n$.",
    "$$\\sum_n y_n = \\sum_n \\frac{1}{\\sqrt{n}} = \\sum_n \\frac{1}{n^{1/2}} \\text{ divergent (generalized harmonic series, } \\alpha = \\tfrac{1}{2})$$",
    "Therefore $\\sum_n x_n$ is divergent. $\\blacksquare$"
  ]
},
s4: {
  1: [
    "# Exercise 1a: $\\sum \\frac{x^n}{n\\sqrt{n+1}}$, ratio criterion",
    "1. Study the convergence (nature) of the following series:",
    "a) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{1}{n\\sqrt{n+1}}\\, x^n$, $x > 0$",
    "~ Corrected: the notes write the summation index as $x = 1$; it is $n = 1$.",
    "[sol] a) Let $x_n = \\dfrac{1}{n\\sqrt{n+1}}\\, x^n$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$\\begin{aligned} \\lim_{n\\to\\infty} \\frac{x_{n+1}}{x_n} &= \\lim_{n\\to\\infty} \\left(\\frac{1}{(n+1)\\sqrt{n+2}} \\cdot x^{n+1}\\right) \\cdot \\left(n\\sqrt{n+1} \\cdot \\frac{1}{x^n}\\right) = \\lim_{n\\to\\infty} \\frac{n\\sqrt{n+1}}{(n+1)\\sqrt{n+2}} \\cdot x \\\\ &= x \\lim_{n\\to\\infty} \\frac{n}{n+1} \\cdot \\sqrt{\\frac{n+1}{n+2}} = x \\end{aligned}$$",
    "According to the ratio criterion:",
    "1. If $x < 1$ (i.e. $x \\in (0,1)$), then $\\sum_{n=1}^{\\infty} x_n$ is convergent."
  ],
  2: [
    "# Exercise 1a: the case $x = 1$",
    "2. If $x > 1$ (i.e. $x \\in (1,\\infty)$), then $\\sum_{n=1}^{\\infty} x_n$ is divergent.",
    "3. If $x = 1$, the criterion does not decide.",
    "Let $x = 1$:",
    "$$x_n = \\frac{1}{n\\sqrt{n+1}} \\cdot 1^n = \\frac{1}{n\\sqrt{n+1}}, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "Let $y_n = \\dfrac{1}{n\\sqrt{n}}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "$$\\lim_{n\\to+\\infty} \\frac{x_n}{y_n} = \\lim_{n\\to\\infty} \\frac{n\\sqrt{n}}{n\\sqrt{n+1}} = \\lim_{n\\to\\infty} \\frac{\\sqrt{n}}{\\sqrt{n+1}} = 1 \\in (0,+\\infty)$$",
    "$$\\sum_{n=1}^{\\infty} y_n = \\sum_{n=1}^{\\infty} \\frac{1}{n\\sqrt{n}} = \\sum_{n=1}^{\\infty} \\frac{1}{n^{3/2}} \\text{ convergent (generalized harmonic series, } \\alpha = \\tfrac{3}{2})$$",
    "According to the comparison criterion with limits, $\\sum_{n=1}^{\\infty} x_n \\sim \\sum_{n=1}^{\\infty} y_n$.",
    "Hence $\\sum_{n=1}^{\\infty} x_n$ is also convergent. $\\blacksquare$"
  ],
  3: [
    "# Exercise 1b: $\\sum \\frac{x^n}{n^2}$, absolute convergence",
    "b) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{x^n}{n^2}$, $x \\in (-1,1)$",
    "[sol] $x_n = \\dfrac{x^n}{n^2}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $$|x_n| = \\left|\\frac{x^n}{n^2}\\right| = \\frac{|x^n|}{|n^2|} = \\frac{|x|^n}{n^2} < \\frac{1}{n^2}, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "| $\\displaystyle\\sum_n \\frac{1}{n^2}$ is convergent (generalized harmonic series, $\\alpha = 2$).",
    "| By the comparison criterion with inequalities, $\\sum_n |x_n|$ is convergent. Hence $\\sum_n x_n$ is absolutely convergent, so $\\sum_n x_n$ is convergent. $\\blacksquare$"
  ],
  4: [
    "# Exercise 1c: $\\sum \\frac{\\cos(nx)}{n^\\lambda}$, Abel-Dirichlet set-up",
    "c) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\cos(nx)}{n^\\lambda}$, $x \\in \\mathbb{R}$, $\\lambda > 0$",
    "[sol] Let $a_n = \\dfrac{1}{n^\\lambda}$ and $b_n = \\cos(nx)$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| We apply the Abel-Dirichlet criterion (I).",
    "| $(a_n)_n$ is (strictly) decreasing and $\\displaystyle\\lim_{n\\to\\infty} a_n = 0$. $\\quad (1)$",
    "| We look for $M > 0$ such that $\\forall n \\in \\mathbb{N}^\\ast$ we have $|b_1 + b_2 + \\dots + b_n| \\le M$.",
    "| ($M$ should not depend on $n$, but it may depend on $x$.)"
  ],
  5: [
    "# Exercise 1c: summing $z + z^2 + \\dots + z^n$",
    "Let $z = \\cos x + i \\sin x$. By De Moivre's formula:",
    "$$\\begin{aligned} z^2 &= (\\cos x + i \\sin x)^2 = \\cos(2x) + i \\sin(2x) \\\\ &\\ \\ \\vdots \\\\ z^n &= (\\cos x + i \\sin x)^n = \\cos(nx) + i \\sin(nx) \\end{aligned}$$",
    "$$\\mathrm{Re}(z + z^2 + \\dots + z^n) = b_1 + b_2 + \\dots + b_n, \\quad \\forall n \\in \\mathbb{N}^\\ast$$",
    "Let $n \\in \\mathbb{N}^\\ast$. We assume $z \\ne 1$, i.e. $\\cos x + i \\sin x \\ne 1$, i.e. $x \\in \\mathbb{R} \\setminus \\{2k\\pi \\mid k \\in \\mathbb{Z}\\}$.",
    "$$z + z^2 + \\dots + z^n = \\frac{z^{n+1} - z}{z - 1} = \\frac{\\cos[(n+1)x] + i \\sin[(n+1)x] - (\\cos x + i \\sin x)}{\\cos x + i \\sin x - 1} = \\dots$$"
  ],
  6: [
    "# Exercise 1c: sum-to-product formulas",
    "$$\\begin{aligned} \\dots &= \\frac{\\cos[(n+1)x] - \\cos x + i\\{\\sin[(n+1)x] - \\sin x\\}}{(\\cos x - 1) + i \\sin x} \\\\ &= \\frac{-2 \\sin\\frac{(n+2)x}{2} \\sin\\frac{nx}{2} + 2i \\cos\\frac{(n+2)x}{2} \\sin\\frac{nx}{2}}{-2 \\sin^2\\frac{x}{2} + 2i \\sin\\frac{x}{2} \\cos\\frac{x}{2}} \\\\ &= \\frac{\\sin\\frac{nx}{2} \\left(\\cos\\frac{(n+2)x}{2} + i \\sin\\frac{(n+2)x}{2}\\right)}{\\sin\\frac{x}{2} \\left(\\cos\\frac{x}{2} + i \\sin\\frac{x}{2}\\right)} \\\\ &= \\frac{\\sin\\frac{nx}{2}}{\\sin\\frac{x}{2}} \\cdot \\frac{\\left(\\cos\\frac{x}{2} + i \\sin\\frac{x}{2}\\right)^{n+2}}{\\cos\\frac{x}{2} + i \\sin\\frac{x}{2}} = \\frac{\\sin\\frac{nx}{2}}{\\sin\\frac{x}{2}} \\cdot \\left(\\cos\\frac{x}{2} + i \\sin\\frac{x}{2}\\right)^{n+1} \\end{aligned}$$",
    "~ In the third step the 2's cancel and a factor $-i$ is taken out of both numerator and denominator ($\\sin\\theta - i\\cos\\theta = -i(\\cos\\theta + i\\sin\\theta)$); in the last step the denominator cancels, so the power drops from $n+2$ to $n+1$."
  ],
  7: [
    "# Exercise 1c: the bound $\\frac{1}{|\\sin\\frac{x}{2}|}$",
    "$$\\dots = \\frac{\\sin\\frac{nx}{2}}{\\sin\\frac{x}{2}} \\cdot \\left(\\cos\\frac{(n+1)x}{2} + i \\sin\\frac{(n+1)x}{2}\\right)$$",
    "Hence",
    "$$\\mathrm{Re}(z + z^2 + \\dots + z^n) = \\frac{\\sin\\frac{nx}{2}}{\\sin\\frac{x}{2}} \\cdot \\cos\\frac{(n+1)x}{2}$$",
    "$$\\begin{aligned} |b_1 + \\dots + b_n| &= |\\mathrm{Re}(z + z^2 + \\dots + z^n)| = \\left|\\frac{\\sin\\frac{nx}{2} \\cos\\frac{(n+1)x}{2}}{\\sin\\frac{x}{2}}\\right| \\\\ &= \\frac{\\left|\\sin\\frac{nx}{2}\\right| \\cdot \\left|\\cos\\frac{(n+1)x}{2}\\right|}{\\left|\\sin\\frac{x}{2}\\right|} \\le \\frac{1 \\cdot 1}{\\left|\\sin\\frac{x}{2}\\right|} = \\frac{1}{\\left|\\sin\\frac{x}{2}\\right|} \\end{aligned}$$"
  ],
  8: [
    "# Exercise 1c: conclusion and the case $x = 2k\\pi$",
    "We choose $M = \\dfrac{1}{\\left|\\sin\\frac{x}{2}\\right|}$.",
    "According to the Abel-Dirichlet criterion (I), $\\displaystyle\\sum_{n=1}^{\\infty} a_n \\cdot b_n$ is convergent ($\\forall \\lambda > 0$).",
    "But the proof above was for $x \\in \\mathbb{R} \\setminus \\{2k\\pi \\mid k \\in \\mathbb{Z}\\}$.",
    "Let $x \\in \\{2k\\pi \\mid k \\in \\mathbb{Z}\\}$. Then $\\cos nx = 1$ and",
    "$$\\sum_{n=1}^{\\infty} \\frac{\\cos nx}{n^\\lambda} = \\sum_{n=1}^{\\infty} \\frac{1}{n^\\lambda} \\text{ is } \\begin{cases} \\text{convergent}, & \\lambda \\in (1,\\infty) \\\\ \\text{divergent}, & \\lambda \\in (0,1] \\end{cases}$$",
    "$\\blacksquare$"
  ],
  9: [
    "# Exercise 1d: $\\sum \\frac{\\cos n \\cdot \\cos\\frac{1}{n}}{n}$",
    "d) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{\\cos n \\cdot \\cos\\frac{1}{n}}{n}$",
    "[sol] Let $a_n = \\cos\\dfrac{1}{n}$ and $b_n = \\dfrac{\\cos n}{n}$, $\\forall n \\in \\mathbb{N}^\\ast$.",
    "| $-1 \\le \\cos\\frac{1}{n} \\le 1$, $\\forall n \\in \\mathbb{N}^\\ast \\Rightarrow (a_n)_n$ is bounded.",
    "| $$\\left.\\begin{aligned} &x \\mapsto \\cos x \\text{ is strictly decreasing on } \\left(0,\\tfrac{\\pi}{2}\\right) \\\\ &\\left(\\tfrac{1}{n}\\right)_n \\subset (0,1] \\text{ is strictly decreasing} \\end{aligned}\\right\\} \\Rightarrow (a_n)_n \\text{ is strictly increasing}$$"
  ],
  10: [
    "# Exercise 1d: Abel-Dirichlet (II); 1e set-up",
    "Hence $(a_n)_n$ is bounded and (strictly) monotonic. $\\quad (1)$",
    "$$\\sum_{n=1}^{\\infty} b_n = \\sum_{n=1}^{\\infty} \\frac{\\cos n}{n} = \\sum_{n=1}^{\\infty} \\frac{\\cos(n \\cdot 1)}{n^1} \\text{ convergent} \\quad (2)$$",
    "(see exercise c) with $x = 1$, $\\lambda = 1$).",
    "By (1) and (2), according to the Abel-Dirichlet criterion (II), $\\displaystyle\\sum_{n=1}^{\\infty} a_n \\cdot b_n$ is convergent. $\\blacksquare$",
    "## Exercise 1e",
    "e) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n \\sqrt{n} + 1}{n}$",
    "[sol] $x_n = \\dfrac{(-1)^n \\sqrt{n} + 1}{n}$, i.e. $x_n = (-1)^n \\cdot \\dfrac{\\sqrt{n}}{n} + \\dfrac{1}{n}$, $\\forall n \\in \\mathbb{N}^\\ast$."
  ],
  11: [
    "# Exercise 1e: Leibniz part converges, harmonic part diverges",
    "Let $y_n = (-1)^n \\cdot \\dfrac{\\sqrt{n}}{n}$ and $z_n = \\dfrac{1}{n}$, $\\forall n \\in \\mathbb{N}^\\ast$, so that $x_n = y_n + z_n$.",
    "$\\displaystyle\\sum_{n=1}^{\\infty} z_n = \\sum_{n=1}^{\\infty} \\frac{1}{n}$ is divergent (generalized harmonic series, $\\alpha = 1$).",
    "Let $a_n = \\dfrac{\\sqrt{n}}{n} = \\dfrac{1}{\\sqrt{n}}$, $\\forall n \\in \\mathbb{N}^\\ast$, so that $y_n = (-1)^n \\cdot a_n$.",
    "$(a_n)_n \\subset [0,\\infty)$ is (strictly) decreasing and $\\displaystyle\\lim_{n\\to\\infty} a_n = 0$.",
    "By the Leibniz criterion, $\\displaystyle\\sum_{n=1}^{\\infty} y_n$ is convergent.",
    "Therefore $\\displaystyle\\sum_{n=1}^{\\infty} x_n$ (convergent + divergent) is divergent. $\\blacksquare$",
    "~ Corrected: the notes write $y_n = (-1) \\cdot \\frac{\\sqrt{n}}{n}$ and $\\frac{\\sqrt{n}}{n} = \\frac{2}{\\sqrt{n}}$; they should be $(-1)^n \\cdot \\frac{\\sqrt{n}}{n}$ and $\\frac{1}{\\sqrt{n}}$."
  ],
  12: [
    "# Exercise 2: $d_1$ is a metric (axioms 1 and 2)",
    "2. Let $n \\in \\mathbb{N}^\\ast$ and $d_1 : \\mathbb{R}^n \\times \\mathbb{R}^n \\to \\mathbb{R}$,",
    "$$d_1(x,y) = \\sum_{i=1}^{n} |x_i - y_i| = |x_1 - y_1| + \\dots + |x_n - y_n|,$$",
    "where $x = (x_1, x_2, \\dots, x_n)$, $y = (y_1, y_2, \\dots, y_n)$. Prove that $(\\mathbb{R}^n, d_1)$ is a metric space.",
    "~ Corrected: the notes write $(\\mathbb{R}, d_1)$ and set braces $\\{x_1, \\dots, x_n\\}$; it means $(\\mathbb{R}^n, d_1)$ and ordered tuples.",
    "[proof] Let $X, Y, Z \\in \\mathbb{R}^n$.",
    "| 1. $d_1(X,Y) = \\displaystyle\\sum_{i=1}^{n} |x_i - y_i| \\ge 0$.",
    "| 2. $d_1(X,Y) = 0 \\iff X = Y$:",
    "| $$\\begin{aligned} d_1(X,Y) = 0 &\\iff \\sum_{i=1}^{n} |x_i - y_i| = 0 \\iff |x_i - y_i| = 0,\\ \\forall i \\in \\overline{1,n} \\\\ &\\iff x_i - y_i = 0,\\ \\forall i \\in \\overline{1,n} \\iff x_i = y_i,\\ \\forall i \\in \\overline{1,n} \\iff X = Y \\end{aligned}$$"
  ],
  13: [
    "# Exercise 2: symmetry and triangle inequality",
    "[proof] 3. Symmetry:",
    "| $$d_1(X,Y) = \\sum_{i=1}^{n} |x_i - y_i| = \\sum_{i=1}^{n} |y_i - x_i| = d_1(Y,X)$$",
    "| 4. Triangle inequality:",
    "| $$\\begin{aligned} d_1(X,Z) &= \\sum_{i=1}^{n} |x_i - z_i| = \\sum_{i=1}^{n} |x_i - y_i + y_i - z_i| \\le \\sum_{i=1}^{n} \\big(|x_i - y_i| + |y_i - z_i|\\big) \\\\ &= \\sum_{i=1}^{n} |x_i - y_i| + \\sum_{i=1}^{n} |y_i - z_i| = d_1(X,Y) + d_1(Y,Z) \\end{aligned}$$",
    "| Hence $(\\mathbb{R}^n, d_1)$ is a metric space. $\\blacksquare$"
  ]
}
});
