// Typed slides for Seminar 9 and Seminar 10 (writer 10).
window.HUB_DECK = Object.assign(window.HUB_DECK || {}, {
s9: {
  1: [
    "# Seminar 9, Exercise 1: a series of functions",
    "## Exercise 1",
    "Show that the series of functions $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{2x}{x^2+n^4}$ converges.",
    "[sol] We know that $a^2 + b^2 \\ge 2ab$ for all $a, b \\in \\mathbb{R}$.",
    "| Let $x \\in \\mathbb{R}$ and $n \\in \\mathbb{N}^\\ast$. We choose $a = |x|$ and $b = n^2$. We have",
    "| $$|x|^2 + n^4 \\ge 2|x|\\,n^2,$$",
    "| i.e. $$\\frac{2|x|}{x^2+n^4} \\le \\frac{1}{n^2},$$",
    "| i.e. $$\\left|\\frac{2x}{x^2+n^4}\\right| \\le \\frac{1}{n^2}.$$"
  ],
  2: [
    "# Exercise 1 (continued): Weierstrass test",
    "Let $f_n : \\mathbb{R} \\to \\mathbb{R}$, $f_n(x) = \\dfrac{2x}{x^2+n^4}$ for all $n \\in \\mathbb{N}^\\ast$, and $a_n = \\dfrac{1}{n^2}$ for all $n \\in \\mathbb{N}^\\ast$. We have:",
    "1. $|f_n(x)| \\le a_n$ for all $x \\in \\mathbb{R}$ and all $n \\in \\mathbb{N}^\\ast$;",
    "2. $\\sum_{n=1}^{\\infty} a_n = \\sum_{n=1}^{\\infty} \\dfrac{1}{n^2}$ is a convergent series (generalized harmonic series, $\\alpha = 2$).",
    "By the Weierstrass Theorem, $\\sum_{n=1}^{\\infty} f_n(x)$ is uniformly convergent. $\\blacksquare$",
    "## Exercise 2",
    "Find the set of convergence for the following power series:",
    "a) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n \\cdot 2^n}\\, x^n$"
  ],
  3: [
    "# Exercise 2a: radius of convergence",
    "[sol] Let $a_n = \\dfrac{(-1)^n}{n \\cdot 2^n}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\sqrt[n]{|a_n|} = \\lim_{n\\to\\infty} \\sqrt[n]{\\left|\\frac{(-1)^n}{n \\cdot 2^n}\\right|} = \\lim_{n\\to\\infty} \\sqrt[n]{\\frac{1}{n \\cdot 2^n}} = \\lim_{n\\to\\infty} \\frac{1}{2\\sqrt[n]{n}} = \\frac{1}{2}$$",
    "| (for $\\sqrt[n]{n} \\to 1$ see Seminar 1)",
    "| $$R = \\frac{1}{1/2} = 2.$$",
    "| Let $A$ be the set of convergence of the power series $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n \\cdot 2^n} x^n$.",
    "| We have $(-2, 2) \\subseteq A \\subseteq [-2, 2]$. We check if $-2, 2 \\in A$."
  ],
  4: [
    "# Exercise 2a: the endpoints",
    "1. If $x = -2$, the series becomes",
    "$$\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n \\cdot 2^n}(-2)^n = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n \\cdot 2^n}(-1)^n 2^n = \\sum_{n=1}^{\\infty} \\frac{1}{n},$$",
    "divergent (generalized harmonic series, $\\alpha = 1$). Hence $-2 \\notin A$.",
    "2. If $x = 2$, the series becomes",
    "$$\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n \\cdot 2^n} \\cdot 2^n = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{n},$$",
    "convergent (Leibniz criterion). Hence $2 \\in A$.",
    "Therefore $A = (-2, 2]$."
  ],
  5: [
    "# Exercise 2b: radius of convergence",
    "b) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n!}{(a+1)\\cdots(a+n)}\\, x^n$",
    "[sol] $a_n = \\dfrac{n!}{(a+1)\\cdots(a+n)}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\frac{|a_{n+1}|}{|a_n|} = \\lim_{n\\to\\infty} \\left|\\frac{(n+1)!}{(a+1)(a+2)\\cdots(a+n)(a+n+1)}\\right| \\cdot \\left|\\frac{(a+1)(a+2)\\cdots(a+n)}{n!}\\right|$$",
    "| $$= \\lim_{n\\to\\infty} \\frac{n+1}{a+n+1} = 1, \\qquad R = \\frac{1}{1} = 1.$$",
    "| Let $A$ be the convergence set of the series $\\sum_{n=1}^{\\infty} \\frac{n!}{(a+1)(a+2)\\cdots(a+n)}\\, x^n$."
  ],
  6: [
    "# Exercise 2b: the endpoint $x = 1$",
    "We have $(-1, 1) \\subseteq A \\subseteq [-1, 1]$. We check if $-1, 1$ belong to $A$.",
    "If $x = 1$, the series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n!}{(a+1)(a+2)\\cdots(a+n)}$.",
    "Let $x_n = \\dfrac{n!}{(a+1)(a+2)\\cdots(a+n)}$ for all $n \\in \\mathbb{N}^\\ast$. We apply the Raabe-Duhamel criterion:",
    "$$\\lim_{n\\to\\infty} n\\left(\\frac{x_n}{x_{n+1}} - 1\\right) = \\lim_{n\\to\\infty} n\\left(\\frac{a+n+1}{n+1} - 1\\right) = \\lim_{n\\to\\infty} \\frac{na}{n+1} = a > 1.$$",
    "Hence $\\sum_{n=1}^{\\infty} x_n$ is convergent. So $1 \\in A$.",
    "~ The step \"$a > 1$\" needs the assumption $a > 1$, which the notes do not state. For $0 < a \\le 1$ the series at $x = 1$ diverges (see the explanation)."
  ],
  7: [
    "# Exercise 2b: the endpoint $x = -1$",
    "If $x = -1$, the series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{n!}{(a+1)(a+2)\\cdots(a+n)}(-1)^n$.",
    "$$\\sum_{n=1}^{\\infty} \\left|\\frac{n!}{(a+1)(a+2)\\cdots(a+n)}(-1)^n\\right| = \\sum_{n=1}^{\\infty} \\frac{n!}{(a+1)(a+2)\\cdots(a+n)} \\quad \\text{convergent (see above).}$$",
    "Hence $\\sum \\frac{n!}{(a+1)\\cdots(a+n)}(-1)^n$ is absolutely convergent, i.e. it is convergent. Hence $-1 \\in A$.",
    "Therefore $A = [-1, 1]$. $\\blacksquare$",
    "~ For $a > 1$. For $0 < a \\le 1$ the series at $x = -1$ still converges (Leibniz), so $A = [-1, 1)$."
  ],
  8: [
    "# Exercise 2c: substitution and radius",
    "c) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}}(x+3)^n$",
    "[sol] We denote $y = x + 3$. The series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}}\\, y^n$.",
    "| $a_n = \\dfrac{(-1)^n}{\\sqrt[3]{n}}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "| $$\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty} \\left|\\frac{(-1)^{n+1}}{\\sqrt[3]{n+1}} \\cdot \\frac{\\sqrt[3]{n}}{(-1)^n}\\right| = \\lim_{n\\to\\infty} \\frac{\\sqrt[3]{n}}{\\sqrt[3]{n+1}} = \\lim_{n\\to\\infty} \\sqrt[3]{\\frac{n}{n+1}} = 1$$",
    "| $$R = \\frac{1}{1} = 1.$$"
  ],
  9: [
    "# Exercise 2c: the endpoints in $y$",
    "Let $B$ be the set of convergence of the power series $\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}}\\, y^n$.",
    "We have $(-1, 1) \\subseteq B \\subseteq [-1, 1]$. We check if $-1, 1 \\in B$.",
    "- If $y = -1$, the series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}}(-1)^n = \\sum_{n=1}^{\\infty} \\frac{1}{n^{1/3}}$, divergent (generalized harmonic series, $\\alpha = \\frac13$). Hence $-1 \\notin B$.",
    "- If $y = 1$, the series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}} \\cdot 1^n = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{\\sqrt[3]{n}}$, convergent (Leibniz criterion). Hence $1 \\in B$.",
    "~ Corrected: the notes write the second case as \"$y = -1$\"; it is $y = 1$."
  ],
  10: [
    "# Exercise 2c: back to $x$; Exercise 2d",
    "Therefore $B = (-1, 1]$.",
    "Let $A$ be the set of convergence of the original power series. $y \\in B$ with $y = x + 3$:",
    "$$-1 < x + 3 \\le 1 \\iff -4 < x \\le -2 \\iff x \\in (-4, -2].$$",
    "Therefore $A = (-4, -2]$. $\\blacksquare$",
    "~ Corrected: the notes write $A = (-4, 2]$.",
    "d) $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1}(x-2)^n$",
    "[sol] We denote $y = x - 2$. The series becomes $\\displaystyle\\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1}\\, y^n$."
  ],
  11: [
    "# Exercise 2d: radius of convergence",
    "$a_n = \\dfrac{2^n}{2n+1}$ for all $n \\in \\mathbb{N}^\\ast$.",
    "$$\\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| = \\lim_{n\\to\\infty} \\left|\\frac{2^{n+1}}{2n+3} \\cdot \\frac{2n+1}{2^n}\\right| = \\lim_{n\\to\\infty} \\frac{4n+2}{2n+3} = \\frac{4}{2} = 2, \\qquad R = \\frac{1}{2}.$$",
    "Let $B$ be the set of convergence of the series $\\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1}\\, y^n$, so $\\left(-\\frac12, \\frac12\\right) \\subseteq B \\subseteq \\left[-\\frac12, \\frac12\\right]$.",
    "We check if $-\\frac12 \\in B$ and $\\frac12 \\in B$.",
    "~ Corrected: the notes write the inclusions with $\\supset$ (reversed)."
  ],
  12: [
    "# Exercise 2d: the endpoint $y = \\frac12$",
    "If $y = \\frac12$, the series becomes",
    "$$\\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1}\\left(\\frac12\\right)^n = \\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1} \\cdot \\frac{1}{2^n} = \\sum_{n=1}^{\\infty} \\frac{1}{2n+1}.$$",
    "Let $x_n = \\dfrac{1}{2n+1}$ and $y_n = \\dfrac{1}{3n}$ for all $n \\in \\mathbb{N}^\\ast$. Then $x_n = \\dfrac{1}{2n+1} \\ge \\dfrac{1}{3n} = y_n$ for all $n \\in \\mathbb{N}^\\ast$.",
    "$\\sum y_n = \\sum \\frac13 \\cdot \\frac1n$ and $\\sum \\frac1n$ is divergent (generalized harmonic series, $\\alpha = 1$) $\\Rightarrow \\sum y_n$ is divergent.",
    "By the comparison criterion with inequalities,",
    "~ The notes write $>$; at $n = 1$ the two sides are equal, so $\\ge$."
  ],
  13: [
    "# Exercise 2d: the endpoint $y = -\\frac12$ and the answer",
    "we have that $\\sum_{n=1}^{\\infty} x_n$ is divergent. Hence $\\frac12 \\notin B$.",
    "If $y = -\\frac12$, the series becomes",
    "$$\\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1}\\left(-\\frac12\\right)^n = \\sum_{n=1}^{\\infty} \\frac{2^n}{2n+1} \\cdot \\frac{(-1)^n}{2^n} = \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{2n+1},$$",
    "convergent (Leibniz criterion). Hence $-\\frac12 \\in B$.",
    "Therefore $B = \\left[-\\frac12, \\frac12\\right)$. With $y = x - 2$:",
    "$$-\\frac12 \\le x - 2 < \\frac12 \\iff \\frac32 \\le x < \\frac52 \\iff x \\in \\left[\\frac32, \\frac52\\right).$$",
    "Therefore $A = \\left[\\frac32, \\frac52\\right)$. $\\blacksquare$"
  ],
  14: [
    "# Exercise 3a: the Maclaurin series of $\\sin x$",
    "## Exercise 3",
    "Show that: a) $\\displaystyle\\sin x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!}\\, x^{2n+1}$ for all $x \\in \\mathbb{R}$.",
    "[sol] Let $I = \\mathbb{R} = (-\\infty, \\infty)$, $a = 0 \\in I$ and $f : I \\to \\mathbb{R}$, $f(x) = \\sin x$. Then $f \\in C^\\infty(I)$ and, for all $x \\in \\mathbb{R}$:",
    "| - $f(x) = \\sin x \\Rightarrow f(0) = 0$",
    "| - $f'(x) = \\cos x \\Rightarrow f'(0) = 1$",
    "| - $f''(x) = -\\sin x \\Rightarrow f''(0) = 0$",
    "| - $f'''(x) = -\\cos x \\Rightarrow f'''(0) = -1$",
    "| - $f^{(4)}(x) = \\sin x \\Rightarrow f^{(4)}(0) = 0$",
    "~ Corrected: the notes write $f^{(4)}(0) = 1$. The notes also number this exercise \"2\"."
  ],
  15: [
    "# Exercise 3a: the Lagrange remainder",
    "Let $x \\in I$, $x \\ne 0$. By Taylor's formula with Lagrange remainder, there exists $c$ between $0$ and $x$ such that",
    "$$R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x - 0)^{n+1}.$$",
    "We show that $\\lim_{n\\to\\infty} R_n(x) = 0$, i.e. that $\\lim_{n\\to\\infty} |R_n(x)| = 0$.",
    "$$|R_n(x)| = \\frac{|f^{(n+1)}(c)|}{(n+1)!}\\,|x|^{n+1} \\le \\frac{|x|^{n+1}}{(n+1)!}.$$",
    "We show that $\\lim_{n\\to\\infty} \\dfrac{|x|^{n+1}}{(n+1)!} = 0$:",
    "$$\\lim_{n\\to\\infty} \\left(\\frac{|x|^{n+2}}{(n+2)!} \\cdot \\frac{(n+1)!}{|x|^{n+1}}\\right) = \\lim_{n\\to\\infty} \\frac{|x|}{n+2} = 0 < 1.$$",
    "~ Corrected: the notes write $f^{(n+1)}(x)$ in the bound; it is $f^{(n+1)}(c)$."
  ],
  16: [
    "# Exercise 3a: the remainder tends to 0",
    "By the ratio criterion for sequences with strictly positive terms, $\\displaystyle\\lim_{n\\to\\infty} \\frac{|x|^{n+1}}{(n+1)!} = 0$.",
    "We have $$0 \\le |R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!} \\quad \\forall n \\in \\mathbb{N}^\\ast,$$ and both bounds tend to $0$.",
    "By the squeeze criterion, $\\lim_{n\\to\\infty} |R_n(x)| = 0$. Hence $\\lim_{n\\to\\infty} R_n(x) = 0$.",
    "Therefore",
    "$$f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!}(x - 0)^n = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{(2k+1)!}\\, x^{2k+1} \\overset{k \\to n}{=}$$"
  ],
  17: [
    "# Exercise 3a at $x = 0$; Exercise 3b",
    "$$= \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!}\\, x^{2n+1} \\quad \\forall x \\in \\mathbb{R},\\ x \\ne 0.$$",
    "For $x = 0$: $f(0) = \\sin 0 = 0$ and $\\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!} 0^{2n+1} = 0$, so the equality also holds at $0$.",
    "Hence $\\displaystyle f(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(2n+1)!}\\, x^{2n+1}$ for all $x \\in \\mathbb{R}$. $\\blacksquare$",
    "~ Corrected: the notes write $(n+1)!$ and $0^{n+1}$ on this page instead of $(2n+1)!$ and $0^{2n+1}$.",
    "b) $\\displaystyle\\ln(1 - x) = \\sum_{n=0}^{\\infty} \\left(-\\frac{1}{n+1}\\right) x^{n+1}$ for all $x \\in [-1, 1)$.",
    "[sol] Let $f : [-1, 1) \\to \\mathbb{R}$, $f(x) = \\ln(1 - x)$.",
    "| $$f'(x) = -\\frac{1}{1-x} = -\\sum_{n=0}^{\\infty} x^n = \\sum_{n=0}^{\\infty} (-1)\\, x^n \\quad \\forall x \\in (-1, 1).$$",
    "~ Corrected: the notes start the sums at $n = 1$ and write $x \\in [-1, 1]$."
  ],
  18: [
    "# Exercise 3b: integrating term by term",
    "We integrate term by term and obtain that there exists $C \\in \\mathbb{R}$ such that",
    "$$f(x) = \\sum_{n=0}^{\\infty} \\left(-\\frac{1}{n+1}\\right) x^{n+1} + C \\quad \\forall x \\in (-1, 1).$$",
    "$f(0) = \\ln(1 - 0) = \\ln 1 = 0$ and $\\sum_{n=0}^{\\infty} \\left(-\\frac{1}{n+1}\\right) 0^{n+1} + C = 0 + C = C$, so $C = 0$.",
    "Hence $$\\ln(1 - x) = f(x) = \\sum_{n=0}^{\\infty} \\left(-\\frac{1}{n+1}\\right) x^{n+1}.$$",
    "~ The notes stop here; the point $x = -1$ follows from Abel's theorem (the series $\\sum \\frac{(-1)^n}{n+1}$ converges)."
  ]
},
s10: {
  1: [
    "# Seminar 10, Exercise 1(i): continuity at $(0,0)$",
    "## Exercise 1",
    "a) Study the continuity of $f$; b) calculate $\\dfrac{\\partial f}{\\partial x}$, $\\dfrac{\\partial f}{\\partial y}$; c) study the differentiability of $f$, where",
    "i) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x,y) = \\begin{cases} \\dfrac{xy}{\\sqrt{x^2+y^2}}, & (x,y) \\ne (0,0) \\\\ 0, & (x,y) = (0,0) \\end{cases}$$",
    "[sol] a) $f$ is continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions). We study the continuity of $f$ at $(0,0)$.",
    "| Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "| $$|f(x,y) - f(0,0)| = \\left|\\frac{xy}{\\sqrt{x^2+y^2}} - 0\\right| = \\frac{|xy|}{\\sqrt{x^2+y^2}} = |x| \\cdot \\frac{|y|}{\\sqrt{x^2+y^2}} \\le |x| \\xrightarrow[(x,y)\\to(0,0)]{} 0,$$",
    "| since $\\sqrt{x^2+y^2} \\ge \\sqrt{y^2} = |y|$, i.e. $\\frac{|y|}{\\sqrt{x^2+y^2}} \\le 1$. So $f$ is continuous at $(0,0)$."
  ],
  2: [
    "# Exercise 1(i) b: partial derivatives",
    "b) Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "$$\\frac{\\partial f}{\\partial x}(x,y) = \\left(\\frac{xy}{\\sqrt{x^2+y^2}}\\right)'_x = \\frac{y\\sqrt{x^2+y^2} - xy \\cdot \\frac{2x}{2\\sqrt{x^2+y^2}}}{x^2+y^2}$$",
    "$$\\frac{\\partial f}{\\partial y}(x,y) = \\left(\\frac{xy}{\\sqrt{x^2+y^2}}\\right)'_y = \\frac{x\\sqrt{x^2+y^2} - xy \\cdot \\frac{2y}{2\\sqrt{x^2+y^2}}}{x^2+y^2}$$",
    "~ Corrected: the notes write $\\frac{2y}{\\sqrt{x^2+y^2}}$ (missing the 2 in the denominator).",
    "At the origin, by definition ($e_1 = (1,0)$):",
    "$$\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_1) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(t,0) - 0}{t} = \\lim_{t\\to 0} \\frac{\\frac{t \\cdot 0}{\\sqrt{t^2 + 0}}}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0.$$"
  ],
  3: [
    "# Exercise 1(i): $\\frac{\\partial f}{\\partial y}(0,0)$ and c)",
    "With $e_2 = (0,1)$:",
    "$$\\frac{\\partial f}{\\partial y}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_2) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(0,t) - 0}{t} = \\lim_{t\\to 0} \\frac{\\frac{0 \\cdot t}{\\sqrt{0 + t^2}}}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0.$$",
    "c) $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions) and $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ is open $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "We study the differentiability of $f$ at $(0,0)$."
  ],
  4: [
    "# Exercise 1(i): the differentiability limit",
    "If $f$ were differentiable at $(0,0)$, then $T = df(0,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$df(0,0)(u,v) = \\left(\\frac{\\partial f}{\\partial x}(0,0)\\ \\ \\frac{\\partial f}{\\partial y}(0,0)\\right)\\begin{pmatrix} u \\\\ v \\end{pmatrix} = 0 \\cdot u + 0 \\cdot v.$$",
    "$$\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)[(x,y) - (0,0)]}{\\|(x,y) - (0,0)\\|} = \\lim_{(x,y)\\to(0,0)} \\frac{\\frac{xy}{\\sqrt{x^2+y^2}} - 0 - 0}{\\sqrt{x^2+y^2}} = \\lim_{(x,y)\\to(0,0)} \\frac{xy}{x^2+y^2}$$",
    "We choose $(x_n, y_n) = \\left(\\frac1n, \\frac1n\\right)$ for all $n \\in \\mathbb{N}^\\ast$."
  ],
  5: [
    "# Exercise 1(i): not differentiable at $(0,0)$",
    "We have $(x_n, y_n) \\xrightarrow{d_2} (0,0)$ and",
    "$$\\lim_{n\\to\\infty} \\frac{x_n y_n}{x_n^2 + y_n^2} = \\lim_{n\\to\\infty} \\frac{\\frac1n \\cdot \\frac1n}{\\frac{1}{n^2} + \\frac{1}{n^2}} = \\lim_{n\\to\\infty} \\frac{n^2}{2n^2} = \\frac12 \\ne 0.$$",
    "Hence $\\lim_{(x,y)\\to(0,0)} \\frac{xy}{x^2+y^2} \\ne 0$, i.e.",
    "$$\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)((x,y) - (0,0))}{\\sqrt{x^2+y^2}} \\ne 0,$$",
    "i.e. $f$ is not differentiable at $(0,0)$. $\\blacksquare$"
  ],
  6: [
    "# Exercise 1(ii): continuity, first way",
    "ii) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x,y) = \\begin{cases} \\dfrac{x^5 y^2}{x^8 + y^4}, & (x,y) \\ne (0,0) \\\\ 0, & (x,y) = (0,0) \\end{cases}$$",
    "a) $f$ is continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions). We study the continuity of $f$ at $(0,0)$.",
    "**Way 1.** Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "$$|f(x,y) - f(0,0)| = \\left|\\frac{x^5 y^2}{x^8 + y^4} - 0\\right| = \\frac{|x^5 y^2|}{x^8 + y^4} = |x| \\cdot \\underbrace{\\frac{x^4 y^2}{x^8 + y^4}}_{\\le 1/2} \\le$$",
    "[rem] Explanation: $\\dfrac{x^8 + y^4}{2} \\ge \\sqrt{x^8 y^4} = |x^4 y^2| = x^4 y^2 \\iff \\dfrac{x^4 y^2}{x^8 + y^4} \\le \\dfrac12$."
  ],
  7: [
    "# Exercise 1(ii): continuity, second way",
    "$$\\le \\frac12 |x| \\xrightarrow[(x,y)\\to(0,0)]{} 0 \\Rightarrow f \\text{ is continuous at } (0,0).$$",
    "**Way 2.** Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "$$|f(x,y) - f(0,0)| = \\frac{|x|^5 y^2}{x^8 + y^4} = \\left(\\frac{|x|^8}{x^8+y^4}\\right)^{5/8} \\left(\\frac{y^4}{x^8+y^4}\\right)^{2/4} (x^8+y^4)^{\\frac58 + \\frac24 - 1}$$",
    "$$= \\underbrace{\\left(\\frac{x^8}{x^8+y^4}\\right)^{5/8}}_{\\le 1} \\underbrace{\\left(\\frac{y^4}{x^8+y^4}\\right)^{2/4}}_{\\le 1} (x^8+y^4)^{1/8} \\le 1 \\cdot 1 \\cdot (x^8+y^4)^{1/8} \\xrightarrow[(x,y)\\to(0,0)]{} 0,$$",
    "since $\\frac18 > 0$. So $f$ is continuous at $(0,0)$.",
    "[rem] $x^8 + y^4 \\ge x^8 \\Rightarrow \\frac{x^8}{x^8+y^4} \\le 1$ and $x^8 + y^4 \\ge y^4 \\Rightarrow \\frac{y^4}{x^8+y^4} \\le 1$."
  ],
  8: [
    "# Exercise 1(ii) b: partial derivatives",
    "b) Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "$$\\frac{\\partial f}{\\partial x}(x,y) = \\left(\\frac{x^5 y^2}{x^8+y^4}\\right)'_x = y^2 \\cdot \\frac{5x^4(x^8+y^4) - x^5 \\cdot 8x^7}{(x^8+y^4)^2}$$",
    "$$\\frac{\\partial f}{\\partial y}(x,y) = \\left(\\frac{x^5 y^2}{x^8+y^4}\\right)'_y = x^5 \\cdot \\frac{2y(x^8+y^4) - y^2 \\cdot 4y^3}{(x^8+y^4)^2}$$",
    "$$\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_1) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(t,0) - 0}{t} = \\lim_{t\\to 0} \\frac{\\frac{t^5 \\cdot 0^2}{t^8 + 0^4}}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0$$",
    "$$\\frac{\\partial f}{\\partial y}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_2) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(0,t)}{t} = \\lim_{t\\to 0} \\frac{\\frac{0^5 \\cdot t^2}{0^8 + t^4}}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0$$"
  ],
  9: [
    "# Exercise 1(ii) c: the candidate differential",
    "c) $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions) and $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ is open $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "Now we study the differentiability of $f$ at $(0,0)$.",
    "If $f$ were differentiable at $(0,0)$, then $T = df(0,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$df(0,0)(u,v) = \\Big(\\underbrace{\\tfrac{\\partial f}{\\partial x}(0,0)}_{0}\\ \\ \\underbrace{\\tfrac{\\partial f}{\\partial y}(0,0)}_{0}\\Big)\\begin{pmatrix} u \\\\ v \\end{pmatrix} = 0 \\cdot u + 0 \\cdot v = 0.$$"
  ],
  10: [
    "# Exercise 1(ii): not differentiable at $(0,0)$",
    "$$\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)((x,y) - (0,0))}{\\|(x,y) - (0,0)\\|} = \\lim_{(x,y)\\to(0,0)} \\frac{\\frac{x^5y^2}{x^8+y^4} - 0 - 0}{\\sqrt{x^2+y^2}} = \\lim_{(x,y)\\to(0,0)} \\frac{x^5 y^2}{(x^8+y^4)\\sqrt{x^2+y^2}}$$",
    "We choose $(x_n, y_n) = \\left(\\frac1n, \\frac{1}{n^2}\\right)$ for all $n \\in \\mathbb{N}^\\ast$. We have $\\lim_{n\\to\\infty} (x_n, y_n) = (0,0)$ and",
    "$$\\lim_{n\\to\\infty} \\frac{x_n^5 y_n^2}{(x_n^8 + y_n^4)\\sqrt{x_n^2 + y_n^2}} = \\lim_{n\\to\\infty} \\frac{\\frac{1}{n^5} \\cdot \\frac{1}{n^4}}{\\left(\\frac{1}{n^8} + \\frac{1}{n^8}\\right)\\sqrt{\\frac{1}{n^2} + \\frac{1}{n^4}}} = \\frac12.$$",
    "Hence $\\lim_{(x,y)\\to(0,0)} \\frac{x^5 y^2}{(x^8+y^4)\\sqrt{x^2+y^2}} \\ne 0$, i.e. $f$ is not differentiable at $(0,0)$. $\\blacksquare$",
    "~ Corrected: in the last line the notes write $\\frac{x^5 + y^2}{(x^8+y^2)\\sqrt{x^2+y^2}}$."
  ],
  11: [
    "# Exercise 1(iii): continuity at $(0,0)$",
    "iii) $f : \\mathbb{R}^2 \\to \\mathbb{R}$, $$f(x,y) = \\begin{cases} \\dfrac{y^3}{x^4 + y^2}, & (x,y) \\ne (0,0) \\\\ 0, & (x,y) = (0,0) \\end{cases}$$",
    "a) $f$ is continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions). We study the continuity of $f$ at $(0,0)$.",
    "Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "$$|f(x,y) - f(0,0)| = \\left|\\frac{y^3}{x^4+y^2} - 0\\right| = |y| \\cdot \\underbrace{\\frac{y^2}{x^4+y^2}}_{\\le 1} \\le |y| \\cdot 1 \\xrightarrow[(x,y)\\to(0,0)]{} 0 \\Rightarrow f \\text{ is continuous at } (0,0).$$",
    "[rem] $x^4 + y^2 \\ge y^2 \\iff 1 \\ge \\dfrac{y^2}{x^4+y^2}$."
  ],
  12: [
    "# Exercise 1(iii) b: partial derivatives",
    "b) Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "$$\\frac{\\partial f}{\\partial x}(x,y) = \\left(\\frac{y^3}{x^4+y^2}\\right)'_x = \\frac{-y^3 \\cdot 4x^3}{(x^4+y^2)^2}$$",
    "$$\\frac{\\partial f}{\\partial y}(x,y) = \\left(\\frac{y^3}{x^4+y^2}\\right)'_y = \\frac{3y^2(x^4+y^2) - y^3 \\cdot 2y}{(x^4+y^2)^2}$$",
    "$$\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_1) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(t,0) - 0}{t} = \\lim_{t\\to 0} \\frac{\\frac{0^3}{t^4 + 0^2}}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0$$",
    "$$\\frac{\\partial f}{\\partial y}(0,0) = \\lim_{t\\to 0} \\frac{f((0,0) + t e_2) - f(0,0)}{t} = \\lim_{t\\to 0} \\frac{f(0,t) - 0}{t} = \\lim_{t\\to 0} \\frac{\\frac{t^3}{0^4 + t^2}}{t} = \\lim_{t\\to 0} \\frac{t^3}{t^3} = 1$$"
  ],
  13: [
    "# Exercise 1(iii) c: the candidate differential",
    "c) $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$ are continuous on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ (operations with elementary functions) and $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$ is open $\\Rightarrow f$ is differentiable on $\\mathbb{R}^2 \\setminus \\{(0,0)\\}$.",
    "If $f$ were differentiable at $(0,0)$, then $df(0,0) : \\mathbb{R}^2 \\to \\mathbb{R}$,",
    "$$df(0,0)(u,v) = \\Big(\\underbrace{\\tfrac{\\partial f}{\\partial x}(0,0)}_{0}\\ \\ \\underbrace{\\tfrac{\\partial f}{\\partial y}(0,0)}_{1}\\Big)\\begin{pmatrix} u \\\\ v \\end{pmatrix} = 0 \\cdot u + 1 \\cdot v = v.$$",
    "$$\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)((x,y) - (0,0))}{\\|(x,y) - (0,0)\\|} = \\lim_{(x,y)\\to(0,0)} \\frac{\\frac{y^3}{x^4+y^2} - 0 - y}{\\sqrt{x^2+y^2}} =$$"
  ],
  14: [
    "# Exercise 1(iii): bounding the quotient",
    "$$= \\lim_{(x,y)\\to(0,0)} \\frac{y^3 - yx^4 - y^3}{\\sqrt{x^2+y^2}\\,(x^4+y^2)} = \\lim_{(x,y)\\to(0,0)} \\frac{-yx^4}{\\sqrt{x^2+y^2}\\,(x^4+y^2)}$$",
    "Let $(x,y) \\in \\mathbb{R}^2 \\setminus \\{(0,0)\\}$:",
    "$$\\left|\\frac{-x^4 y}{\\sqrt{x^2+y^2}\\,(x^4+y^2)} - 0\\right| = \\underbrace{\\frac{|x^2 y|}{x^4+y^2}}_{\\le 1/2} \\cdot \\frac{x^2}{\\sqrt{x^2+y^2}} \\le \\frac12 \\cdot |x| \\cdot \\underbrace{\\frac{|x|}{\\sqrt{x^2+y^2}}}_{\\le 1} \\le$$",
    "[rem] $\\dfrac{x^4+y^2}{2} \\ge \\sqrt{x^4 y^2} = |x^2 y| \\iff \\dfrac{|x^2 y|}{x^4+y^2} \\le \\dfrac12$;  $\\sqrt{x^2+y^2} \\ge \\sqrt{x^2} = |x| \\iff 1 \\ge \\dfrac{|x|}{\\sqrt{x^2+y^2}}$.",
    "~ Corrected: the notes write the AM-GM inequality with $\\le$ and conclude \"$\\frac12 \\le \\frac{|x^2y|}{\\sqrt{x^4+y^2}}$\"."
  ],
  15: [
    "# Exercise 1(iii): differentiable at $(0,0)$",
    "$$\\le \\frac12 \\cdot |x| \\cdot 1 \\xrightarrow[(x,y)\\to(0,0)]{} 0$$",
    "$$\\Rightarrow \\lim_{(x,y)\\to(0,0)} \\frac{-x^4 y}{\\sqrt{x^2+y^2}\\,(x^4+y^2)} = 0 \\Rightarrow f \\text{ is differentiable at } (0,0). \\ \\blacksquare$$"
  ]
}
});
