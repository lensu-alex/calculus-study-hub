// Formula sheet rows for Course 12 (writer 11): [what, meaning, docId, page, kind].
window.HUB_CMDS = (window.HUB_CMDS || []).concat([
  ["$\\text{vol}(D) = \\prod_{i=1}^p (b_i - a_i)$", "Volume of the rectangle $D = [a_1,b_1) \\times \\dots \\times [a_p,b_p)$.", "c12", 1, "d"],
  ["Elementary set", "Finite union of rectangles; its volume is the sum over a decomposition into disjoint rectangles.", "c12", 1, "d"],
  ["$\\mu^\\ast(A)$, $\\mu_\\ast(A)$", "Outer measure: infimum of $\\text{vol}(F)$, $F \\supset A$ elementary. Inner measure: supremum of $\\text{vol}(E)$, $E \\subset A$ elementary.", "c12", 3, "d"],
  ["Jordan measurable", "$A$ bounded and $\\mu_\\ast(A) = \\mu^\\ast(A)$; the common value is $\\mu(A)$ (length, area or volume).", "c12", 3, "d"],
  ["$\\mu^\\ast(\\overline{A}) = \\mu^\\ast(A)$, $\\mu_\\ast(\\mathring{A}) = \\mu_\\ast(A)$", "The quick way to compute both measures of strange sets.", "c12", 4, "t"],
  ["Bounded + convex $\\Rightarrow$ measurable", "Discs, triangles, rectangles, half-discs are all Jordan measurable.", "c12", 4, "t"],
  ["Boundary criterion", "For $A$ bounded: $A \\in \\mathcal{J}(\\mathbb{R}^p) \\iff \\mu(\\text{Fr}(A)) = 0$.", "c12", 5, "t"],
  ["Show that a set is not Jordan measurable", "Compute $\\mu^\\ast(A)$ from the closure and $\\mu_\\ast(A)$ from the interior; if they differ, $A$ is not measurable.", "c12", 5, "m"],
  ["$\\mu(A \\times B) = \\mu(A)\\,\\mu(B)$", "Measure of a product of measurable sets.", "c12", 5, "f"],
  ["$\\mu(\\Gamma_{f,g}) = \\int_a^b (g - f)\\,dx$", "Area between the graphs of $f \\le g$ on $[a,b]$. A single graph has area 0.", "c12", 7, "f"],
  ["Jordan decomposition", "$A = \\bigcup A_i$, finitely many measurable pieces with $\\mu(A_i \\cap A_j) = 0$; its norm is the largest diameter.", "c12", 9, "d"],
  ["$\\sigma_{\\mathcal{A}}(f,\\xi) = \\sum f(\\xi_i)\\,\\mu(A_i)$", "Riemann sum over $A$; $\\int_A f = \\lim_{\\|\\mathcal{A}\\| \\to 0} \\sigma_{\\mathcal{A}}(f,\\xi)$.", "c12", 11, "d"],
  ["$\\int_A \\gamma\\,dx = \\gamma\\,\\mu(A)$", "Integral of a constant. In particular $\\iint_A dx\\,dy = \\text{area}(A)$.", "c12", 13, "f"],
  ["Compact + continuous $\\Rightarrow$ integrable", "$A \\in \\mathcal{J}(\\mathbb{R}^p)$ compact, $f$ continuous on $A$. Also: $f$ continuous and bounded on $A$.", "c12", 15, "t"],
  ["$\\int_{A \\cup B} f = \\int_A f + \\int_B f$", "When $\\mu(A \\cap B) = 0$: cut a complicated region into simple ones.", "c12", 17, "t"],
  ["$\\iint_A f = \\int_a^b \\left(\\int_{\\alpha(x)}^{\\beta(x)} f\\,dy\\right) dx$", "Region $x \\in [a,b]$, $\\alpha(x) \\le y \\le \\beta(x)$ (vertical slices). Inside $dy$, outside $dx$.", "c12", 19, "f"],
  ["$\\iint_A f = \\int_c^d \\left(\\int_{\\varphi(y)}^{\\psi(y)} f\\,dx\\right) dy$", "Region $y \\in [c,d]$, $\\varphi(y) \\le x \\le \\psi(y)$ (horizontal slices). Inside $dx$, outside $dy$.", "c12", 19, "f"],
  ["Compute a double integral over a region", "Draw the region; find the intersection points; write it as case ii) or iii); say $A$ is compact and measurable and $f$ continuous; integrate from inside to outside.", "c12", 23, "m"],
  ["$\\iiint_A f = \\iint_B \\left(\\int_{\\alpha(x,y)}^{\\beta(x,y)} f\\,dz\\right) dx\\,dy$", "Solid above $B$ between the surfaces $z = \\alpha(x,y)$ and $z = \\beta(x,y)$.", "c12", 21, "f"]
]);
