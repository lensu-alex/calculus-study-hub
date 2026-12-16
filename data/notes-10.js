// Explanations for Seminar 9 and Seminar 10 (writer 10).
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
s9: {
  1: [
    "Seminar 9 works with **series of functions** $\\sum f_n(x)$: for each $x$ we get a number series. Exercise 1 shows that this one converges **uniformly** on all of $\\mathbb{R}$.",
    "The trick is the inequality $a^2 + b^2 \\ge 2ab$ (it is just $(a-b)^2 \\ge 0$). With $a = |x|$, $b = n^2$ it gives $x^2 + n^4 \\ge 2|x|n^2$, so $\\left|\\frac{2x}{x^2+n^4}\\right| \\le \\frac{2|x|}{2|x|n^2} = \\frac{1}{n^2}$.",
    "Example: $n = 1$, $x = 1$: $\\frac{2}{1+1} = 1 \\le 1$; $x = 3$: $\\frac{6}{10} = 0.6 \\le 1$. The bound does not depend on $x$, which is what we need next."
  ],
  2: [
    "! **Weierstrass M-test**: if $|f_n(x)| \\le a_n$ for all $x$ in the domain and all $n$, and $\\sum a_n$ converges, then $\\sum f_n$ converges uniformly (and absolutely) on that domain.",
    "Here $a_n = \\frac{1}{n^2}$ and $\\sum \\frac{1}{n^2}$ converges (generalized harmonic series $\\sum \\frac{1}{n^\\alpha}$ converges exactly when $\\alpha > 1$). The exercise said \"converges\"; the M-test gives the stronger \"uniformly convergent\".",
    "Exercise 2 starts: a **power series** $\\sum a_n x^n$. Its **set of convergence** $A$ is the set of $x$ for which the number series converges."
  ],
  3: [
    "! Method for a power series: (1) compute $\\ell = \\lim \\sqrt[n]{|a_n|}$ or $\\ell = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$; (2) radius $R = \\frac{1}{\\ell}$ ($R = \\infty$ if $\\ell = 0$, $R = 0$ if $\\ell = \\infty$); (3) the series converges on $(-R, R)$ and diverges for $|x| > R$, so $(-R,R) \\subseteq A \\subseteq [-R,R]$; (4) test $x = -R$ and $x = R$ separately.",
    "Here the root test is easy: $\\sqrt[n]{\\frac{1}{n 2^n}} = \\frac{1}{2\\sqrt[n]{n}}$ and $\\sqrt[n]{n} \\to 1$ (Seminar 1), so $\\ell = \\frac12$ and $R = 2$."
  ],
  4: [
    "At the endpoints the radius tells us nothing, so we plug in.",
    "- $x = -2$: $(-1)^n (-2)^n = 2^n$, the $2^n$ cancels and we get the harmonic series $\\sum \\frac{1}{n}$: divergent.",
    "- $x = 2$: we get $\\sum \\frac{(-1)^n}{n}$, convergent by **Leibniz** (alternating signs, $\\frac{1}{n}$ decreasing to 0).",
    "! So $A = (-2, 2]$. The two endpoints often behave differently: always check both."
  ],
  5: [
    "b) Here $a$ is a fixed positive parameter. With factorials the **ratio** test is easier than the root test: almost everything cancels and $\\frac{a_{n+1}}{a_n} = \\frac{n+1}{a+n+1} \\to 1$, so $R = 1$.",
    "Example with $a = 2$: $a_1 = \\frac{1}{3}$, $a_2 = \\frac{2}{3 \\cdot 4} = \\frac16$, and $\\frac{a_2}{a_1} = \\frac{2}{4} = \\frac{n+1}{a+n+1}$ with $n = 1$."
  ],
  6: [
    "At $x = 1$ the ratio test gives limit 1 (no decision), so the notes use **Raabe-Duhamel**: if $\\lim n\\left(\\frac{x_n}{x_{n+1}} - 1\\right) = L$, the series converges for $L > 1$ and diverges for $L < 1$.",
    "$\\frac{x_n}{x_{n+1}} = \\frac{a+n+1}{n+1}$, so $n\\left(\\frac{a+n+1}{n+1} - 1\\right) = \\frac{na}{n+1} \\to a$.",
    "! The notes write \"$= a > 1$\": this is only true if $a > 1$ (that assumption is missing from the statement). For $a < 1$ Raabe gives divergence, and for $a = 1$ the series is $\\sum \\frac{1}{n+1}$, also divergent. So $1 \\in A$ exactly when $a > 1$."
  ],
  7: [
    "At $x = -1$ the notes use **absolute convergence**: $\\sum |u_n|$ convergent $\\Rightarrow \\sum u_n$ convergent. This works when $a > 1$ (previous page) and gives $A = [-1, 1]$.",
    "For $0 < a \\le 1$ one uses Leibniz instead: $x_n$ is decreasing ($\\frac{x_{n+1}}{x_n} = \\frac{n+1}{a+n+1} < 1$) and $x_n \\to 0$ (it behaves like a constant times $n^{-a}$), so $\\sum (-1)^n x_n$ still converges.",
    "! Full answer: $A = [-1, 1]$ if $a > 1$, and $A = [-1, 1)$ if $0 < a \\le 1$."
  ],
  8: [
    "c) The series is in powers of $(x+3)$: it is **centred at** $-3$. Substitute $y = x + 3$, find the set $B$ for $\\sum a_n y^n$, then translate back.",
    "Ratio test: $\\left|\\frac{a_{n+1}}{a_n}\\right| = \\sqrt[3]{\\frac{n}{n+1}} \\to 1$, so $R = 1$."
  ],
  9: [
    "Endpoints in $y$:",
    "- $y = -1$: $(-1)^n(-1)^n = 1$, so $\\sum \\frac{1}{n^{1/3}}$, divergent ($\\alpha = \\frac13 \\le 1$).",
    "- $y = 1$: $\\sum \\frac{(-1)^n}{\\sqrt[3]{n}}$, convergent by Leibniz ($\\frac{1}{\\sqrt[3]{n}}$ decreases to 0).",
    "The notes write the second case as \"$y = -1$\" again; it should be $y = 1$. So $B = (-1, 1]$."
  ],
  10: [
    "Back to $x$: $-1 < x + 3 \\le 1 \\iff -4 < x \\le -2$.",
    "! The notes end with $A = (-4, 2]$; that is a slip, the line above shows $A = (-4, -2]$ (an interval of length 2 centred at $-3$, as it must be with $R = 1$).",
    "d) Same substitution idea with $y = x - 2$ (centre 2)."
  ],
  11: [
    "Ratio test: $\\frac{2^{n+1}}{2n+3} \\cdot \\frac{2n+1}{2^n} = \\frac{2(2n+1)}{2n+3} \\to 2$, so $R = \\frac12$.",
    "The notes write $(-\\frac12, \\frac12) \\supset B \\supset [-\\frac12, \\frac12]$: the inclusion signs are reversed. Correct: $(-\\frac12, \\frac12) \\subseteq B \\subseteq [-\\frac12, \\frac12]$."
  ],
  12: [
    "At $y = \\frac12$ the powers of 2 cancel and we get $\\sum \\frac{1}{2n+1}$.",
    "! **Comparison test**: if $0 \\le y_n \\le x_n$ and $\\sum y_n$ diverges, then $\\sum x_n$ diverges.",
    "With $y_n = \\frac{1}{3n}$: $2n + 1 \\le 3n$ for $n \\ge 1$, so $\\frac{1}{2n+1} \\ge \\frac{1}{3n}$ (equality at $n = 1$, so the notes' strict \">\" should be \"$\\ge$\"; it does not matter). $\\sum \\frac{1}{3n} = \\frac13 \\sum \\frac1n$ diverges."
  ],
  13: [
    "So $\\frac12 \\notin B$. At $y = -\\frac12$: $\\sum \\frac{(-1)^n}{2n+1}$ converges by Leibniz. Hence $B = [-\\frac12, \\frac12)$.",
    "Translating: $-\\frac12 \\le x - 2 < \\frac12 \\iff \\frac32 \\le x < \\frac52$.",
    "! $A = [\\frac32, \\frac52)$: centre 2, radius $\\frac12$, left end included, right end excluded."
  ],
  14: [
    "Exercise 3 (the notes number it \"2\" again): prove that $\\sin x$ equals its **Maclaurin series** (Taylor series at $a = 0$).",
    "The derivatives of $\\sin$ repeat with period 4: $\\sin, \\cos, -\\sin, -\\cos$. At 0 they give $0, 1, 0, -1, 0, 1, \\dots$, so only odd powers survive, with alternating signs.",
    "The notes write $f^{(4)}(0) = 1$; since $f^{(4)} = \\sin$, it is $\\sin 0 = 0$."
  ],
  15: [
    "! **Taylor series criterion** (Course 8): the Taylor series of $f$ at $a$ converges to $f(x)$ if and only if the remainder $R_n(x) \\to 0$. With the **Lagrange remainder**, $R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$ for some $c$ between $a$ and $x$.",
    "Every derivative of $\\sin$ is $\\pm\\sin$ or $\\pm\\cos$, so $|f^{(n+1)}(c)| \\le 1$ (the notes write $f^{(n+1)}(x)$; it should be $c$). Hence $|R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!}$.",
    "To see this bound goes to 0, take the ratio of consecutive terms: $\\frac{|x|}{n+2} \\to 0 < 1$."
  ],
  16: [
    "! **Ratio criterion for sequences**: if $b_n > 0$ and $\\frac{b_{n+1}}{b_n} \\to \\ell < 1$, then $b_n \\to 0$. So $\\frac{|x|^{n+1}}{(n+1)!} \\to 0$ for every fixed $x$ (factorials beat powers).",
    "Then the **squeeze criterion** gives $R_n(x) \\to 0$, and $\\sin x = \\sum \\frac{f^{(n)}(0)}{n!} x^n$. Keeping only the odd terms $n = 2k+1$, where $f^{(2k+1)}(0) = (-1)^k$, gives $\\sum \\frac{(-1)^k}{(2k+1)!} x^{2k+1}$."
  ],
  17: [
    "The proof assumed $x \\ne 0$; at $x = 0$ both sides are 0. The notes write $(n+1)!$ and $0^{n+1}$ on this page; it should be $(2n+1)!$ and $0^{2n+1}$ (the value is 0 either way).",
    "b) A second method: start from a known series and **integrate term by term** (allowed inside the interval of convergence).",
    "! Geometric series: $\\frac{1}{1-x} = \\sum_{n=0}^{\\infty} x^n$ for $x \\in (-1, 1)$. So $f'(x) = -\\frac{1}{1-x} = \\sum_{n=0}^{\\infty} (-1) x^n$. The notes start the sum at $n = 1$ and write $x \\in [-1,1]$; it should be $n = 0$ and $x \\in (-1, 1)$ (at $x = \\pm 1$ the geometric series diverges)."
  ],
  18: [
    "Integrating $-x^n$ gives $-\\frac{x^{n+1}}{n+1}$, plus one constant $C$ for the whole series. Plugging in $x = 0$: $\\ln 1 = 0$ and every term is 0, so $C = 0$.",
    "So $\\ln(1-x) = -\\sum_{n=0}^{\\infty} \\frac{x^{n+1}}{n+1} = -x - \\frac{x^2}{2} - \\frac{x^3}{3} - \\dots$ on $(-1, 1)$. Check: $x = 0.1$: $-0.1 - 0.005 - 0.00033 \\approx -0.10536 = \\ln 0.9$.",
    "The statement also includes $x = -1$: there the series is $\\sum \\frac{(-1)^n}{n+1}$, convergent by Leibniz, and Abel's theorem (as for $\\arctan$ in Course 8) extends the equality: $\\ln 2 = 1 - \\frac12 + \\frac13 - \\dots$. The notes skip this step."
  ]
},
s10: {
  1: [
    "Seminar 10: functions $f : \\mathbb{R}^2 \\to \\mathbb{R}$ defined by a formula away from the origin and by $0$ at $(0,0)$. For each one: a) continuity, b) partial derivatives, c) differentiability.",
    "! Away from $(0,0)$ the formula is built from elementary functions, so $f$ is continuous (and differentiable) there. Only the point $(0,0)$ needs work.",
    "! Continuity at $(0,0)$: show $|f(x,y) - 0| \\le g(x,y)$ with $g \\to 0$. Useful bounds: $|x| \\le \\sqrt{x^2+y^2}$, $|y| \\le \\sqrt{x^2+y^2}$.",
    "Here $\\frac{|y|}{\\sqrt{x^2+y^2}} \\le 1$, so $|f| \\le |x| \\to 0$. Example: at $(0.1, 0.1)$, $f = \\frac{0.01}{0.1414} \\approx 0.071 \\le 0.1$."
  ],
  2: [
    "b) Away from the origin: quotient rule, treating the other variable as a constant. Simplified, $\\frac{\\partial f}{\\partial x} = \\frac{y^3}{(x^2+y^2)^{3/2}}$ and $\\frac{\\partial f}{\\partial y} = \\frac{x^3}{(x^2+y^2)^{3/2}}$.",
    "In $\\frac{\\partial f}{\\partial y}$ the notes write $xy \\cdot \\frac{2y}{\\sqrt{x^2+y^2}}$; the derivative of $\\sqrt{x^2+y^2}$ in $y$ is $\\frac{2y}{2\\sqrt{x^2+y^2}} = \\frac{y}{\\sqrt{x^2+y^2}}$.",
    "! At $(0,0)$ the formula does not apply: use the **definition** $\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to0} \\frac{f(t,0) - f(0,0)}{t}$, where $e_1 = (1,0)$, $e_2 = (0,1)$. Here $f(t,0) = 0$, so the limit is 0."
  ],
  3: [
    "Similarly $f(0,t) = 0$ gives $\\frac{\\partial f}{\\partial y}(0,0) = 0$.",
    "! **Differentiability criterion**: if the partial derivatives exist near a point and are continuous at it, $f$ is differentiable there. It settles every point except $(0,0)$ (an open set is a neighbourhood of each of its points)."
  ],
  4: [
    "! Differentiability at $(0,0)$, standard method: if $f$ were differentiable, its differential would have to be $df(0,0)(u,v) = \\frac{\\partial f}{\\partial x}(0,0)u + \\frac{\\partial f}{\\partial y}(0,0)v$. Then $f$ is differentiable iff $$\\lim_{(x,y)\\to(0,0)} \\frac{f(x,y) - f(0,0) - df(0,0)(x,y)}{\\sqrt{x^2+y^2}} = 0.$$",
    "Here $df(0,0) = 0$ and the quotient simplifies to $\\frac{xy}{x^2+y^2}$.",
    "To show a limit is NOT 0, find one sequence $(x_n, y_n) \\to (0,0)$ along which the expression has another limit."
  ],
  5: [
    "Along the diagonal $x = y = \\frac1n$ the quotient is constantly $\\frac12$, so the limit cannot be 0 and $f$ is **not differentiable** at $(0,0)$.",
    "! Lesson: $f$ is continuous and has both partial derivatives at $(0,0)$, yet it is not differentiable. Partial derivatives only look along the axes; differentiability needs all directions at once."
  ],
  6: [
    "ii) Two ways to prove continuity. Way 1 uses **AM-GM**: $\\frac{A + B}{2} \\ge \\sqrt{AB}$ for $A, B \\ge 0$. With $A = x^8$, $B = y^4$: $x^8 + y^4 \\ge 2x^4y^2$, so $\\frac{x^4 y^2}{x^8+y^4} \\le \\frac12$.",
    "So $|f| = |x| \\cdot \\frac{x^4y^2}{x^8+y^4} \\le \\frac12 |x|$. (The \"$\\le \\frac22$\" under the fraction in the scan is $\\frac12$.)"
  ],
  7: [
    "Way 2: split the numerator so each piece is a fraction $\\le 1$: $|x|^5 = (x^8)^{5/8}$ and $y^2 = (y^4)^{2/4}$. What is left is $(x^8+y^4)$ to the power $\\frac58 + \\frac24 - 1 = \\frac18 > 0$, which tends to 0.",
    "! This works whenever the leftover exponent is positive: a quick test for continuity of such quotients at $(0,0)$."
  ],
  8: [
    "b) The partial derivatives away from the origin (quotient rule; $y^2$ resp. $x^5$ are constants pulled out). Simplified: $\\frac{\\partial f}{\\partial x} = \\frac{x^4y^2(5y^4 - 3x^8)}{(x^8+y^4)^2}$, $\\frac{\\partial f}{\\partial y} = \\frac{2x^5 y(x^8 - y^4)}{(x^8+y^4)^2}$.",
    "At $(0,0)$: $f$ is 0 on both axes, so both partial derivatives are 0."
  ],
  9: [
    "c) Same scheme as in i): differentiable away from $(0,0)$ by the criterion; at $(0,0)$ the candidate differential is $df(0,0) = 0$ because both partial derivatives are 0."
  ],
  10: [
    "The quotient is $\\frac{x^5y^2}{(x^8+y^4)\\sqrt{x^2+y^2}}$. Along straight lines it tends to 0, so the notes choose a **curve**: $y = x^2$, i.e. $(\\frac1n, \\frac1{n^2})$, where $x^8$ and $y^4$ have the same size.",
    "Check: numerator $n^{-9}$, denominator $2n^{-8} \\cdot \\frac1n\\sqrt{1 + \\frac{1}{n^2}} \\approx 2n^{-9}$, ratio $\\to \\frac12 \\ne 0$. So $f$ is **not differentiable** at $(0,0)$.",
    "In the last line the notes write $\\frac{x^5 + y^2}{(x^8+y^2)\\dots}$; it should be $\\frac{x^5 y^2}{(x^8+y^4)\\dots}$."
  ],
  11: [
    "iii) Continuity: $\\frac{y^2}{x^4+y^2} \\le 1$, so $|f| \\le |y| \\to 0$. Continuous at $(0,0)$."
  ],
  12: [
    "b) Simplified: $\\frac{\\partial f}{\\partial x} = \\frac{-4x^3y^3}{(x^4+y^2)^2}$, $\\frac{\\partial f}{\\partial y} = \\frac{y^2(3x^4 + y^2)}{(x^4+y^2)^2}$.",
    "At $(0,0)$: $f(t,0) = 0$ gives $\\frac{\\partial f}{\\partial x}(0,0) = 0$, but $f(0,t) = \\frac{t^3}{t^2} = t$, so $\\frac{\\partial f}{\\partial y}(0,0) = \\lim \\frac{t}{t} = 1$. On the $y$-axis $f$ is just $y$."
  ],
  13: [
    "c) Now the candidate differential is $df(0,0)(u,v) = 0 \\cdot u + 1 \\cdot v = v$, so in the limit we subtract $y$ (not 0)."
  ],
  14: [
    "After the common denominator, the $y^3$ cancel and the quotient is $\\frac{-x^4 y}{\\sqrt{x^2+y^2}(x^4+y^2)}$.",
    "Split it as $\\frac{|x^2 y|}{x^4 + y^2} \\cdot \\frac{x^2}{\\sqrt{x^2+y^2}}$. By AM-GM, $x^4 + y^2 \\ge 2|x^2 y|$, so the first factor is $\\le \\frac12$; and $\\frac{x^2}{\\sqrt{x^2+y^2}} = |x| \\cdot \\frac{|x|}{\\sqrt{x^2+y^2}} \\le |x|$.",
    "The notes write the AM-GM step backwards (\"$\\frac{x^4+y^2}{2} \\le \\sqrt{x^4y^2}$\" and \"$\\frac12 \\le \\dots$\"); the correct direction is $\\frac{x^4+y^2}{2} \\ge |x^2y|$, i.e. $\\frac{|x^2y|}{x^4+y^2} \\le \\frac12$."
  ],
  15: [
    "So the quotient is at most $\\frac12|x| \\to 0$, the limit is 0, and $f$ **is differentiable** at $(0,0)$ with $df(0,0)(u,v) = v$.",
    "! Compare the three functions: i) and ii) are continuous with partial derivatives but not differentiable; iii) is differentiable. The deciding step is always the limit with the candidate differential."
  ]
}
});
