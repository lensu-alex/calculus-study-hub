// Glossary terms from Seminars 9-10 (series of functions, power series, Taylor series, differentiability in R^2), writer 10.
window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([
  ["series of functions", "$\\sum_{n} f_n(x)$", "For each $x$ a number series; it converges pointwise where these number series converge, and uniformly when the partial sums converge uniformly.", "n"],
  ["Weierstrass M-test|Weierstrass criterion", "test for series of functions", "If $|f_n(x)| \\le a_n$ for every $x$ and $n$ and $\\sum a_n$ converges, then $\\sum f_n$ converges uniformly.", "n", "Weierstrass (M-test|criterion|Theorem)"],
  ["power series", "$\\sum a_n (x - x_0)^n$", "A series of powers of $(x - x_0)$ with coefficients $a_n$; it converges on an interval centred at $x_0$.", "n"],
  ["radius of convergence|$R$", "$R = \\frac{1}{\\lim \\sqrt[n]{|a_n|}}$", "The power series converges for $|x - x_0| < R$ and diverges for $|x - x_0| > R$; the ratio $\\lim |a_{n+1}/a_n|$ can replace the root.", "n", "radius of convergence"],
  ["set of convergence", "the set $A$ of $x$ where the series converges", "For a power series: the interval $(x_0 - R, x_0 + R)$ plus whichever endpoints give a convergent number series.", "n", "set of convergence|convergence set"],
  ["Leibniz criterion", "alternating series test", "If $b_n$ decreases to 0, then $\\sum (-1)^n b_n$ converges.", "n", "Leibniz"],
  ["Raabe-Duhamel criterion", "$\\lim n\\left(\\frac{x_n}{x_{n+1}} - 1\\right) = L$", "For a positive series: convergent if $L > 1$, divergent if $L < 1$. Used when the ratio test gives 1.", "n", "Raabe"],
  ["comparison criterion", "comparison test with inequalities", "If $0 \\le y_n \\le x_n$: $\\sum x_n$ convergent gives $\\sum y_n$ convergent, and $\\sum y_n$ divergent gives $\\sum x_n$ divergent.", "n", "comparison (criterion|test)"],
  ["Maclaurin series", "Taylor series at 0", "$\\sum \\frac{f^{(n)}(0)}{n!} x^n$, e.g. $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$.", "n", "Maclaurin"],
  ["Lagrange remainder", "$R_n(x) = \\frac{f^{(n+1)}(c)}{(n+1)!}(x-a)^{n+1}$", "The error of the Taylor polynomial of order $n$; $c$ lies between $a$ and $x$. The Taylor series equals $f(x)$ exactly when $R_n(x) \\to 0$.", "n", "Lagrange remainder|Lagrange reminder"],
  ["term-by-term integration", "integrate each term of a power series", "Inside the interval of convergence, $\\int \\sum a_n x^n = \\sum a_n \\frac{x^{n+1}}{n+1} + C$.", "n", "term[- ]by[- ]term"],
  ["$C^\\infty(I)$", "infinitely differentiable on $I$", "The function has derivatives of every order on the interval $I$.", "n", "C\\^\\\\infty"],
  ["partial derivative|$\\frac{\\partial f}{\\partial x}$", "derivative with respect to one variable", "$\\frac{\\partial f}{\\partial x}(a,b) = \\lim_{t\\to 0} \\frac{f(a+t, b) - f(a,b)}{t}$: differentiate in $x$ with $y$ held fixed.", "n", "partial derivative"],
  ["differential|$df(a)$", "the linear map approximating $f$ near $a$", "For $f : \\mathbb{R}^2 \\to \\mathbb{R}$: $df(a)(u,v) = \\frac{\\partial f}{\\partial x}(a)u + \\frac{\\partial f}{\\partial y}(a)v$, when $f$ is differentiable at $a$.", "n", "differential"],
  ["differentiable at a point (several variables)", "$\\lim_{h\\to 0} \\frac{f(a+h) - f(a) - T(h)}{\\|h\\|} = 0$", "There is a linear $T$ (the differential) such that the error divided by the distance tends to 0. Implies continuity and existence of the partial derivatives.", "n", "differentiab"],
  ["differentiability criterion", "continuous partial derivatives", "If all partial derivatives exist near $a$ and are continuous at $a$, then $f$ is differentiable at $a$.", "n", "differentiability criterion"],
  ["AM-GM inequality", "arithmetic mean vs geometric mean", "$\\frac{A+B}{2} \\ge \\sqrt{AB}$ for $A, B \\ge 0$; equivalently $a^2 + b^2 \\ge 2ab$. Used to bound quotients like $\\frac{x^4 y^2}{x^8 + y^4} \\le \\frac12$.", "n", "AM-GM|a\\^2 \\+ b\\^2"],
  ["$e_1, e_2$", "the standard basis vectors $(1,0)$ and $(0,1)$", "$f((0,0) + t e_1) = f(t, 0)$ moves along the $x$-axis, $t e_2$ along the $y$-axis.", "n", "e_1|e_2"]
]);
