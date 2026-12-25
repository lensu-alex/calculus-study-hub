// Plain-language explanations for Course 12 (writer 11).
// One entry per page: "text" paragraph, "- " bullet, "! " remember box.
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
c12: {
  1: [
    "Course 11 integrated functions of one variable over an interval $[a,b]$. This course does the same for functions of several variables over a set $A \\subset \\mathbb{R}^p$ ($p = 2$: the plane, $p = 3$: space). First we need to say what the \"size\" of a set is: that is the job of pages 1 to 10.",
    "The plan: rectangles have an obvious size, finite unions of rectangles too, and every other set is approximated by such unions.",
    "- $\\mathbb{N}^\\ast$ is $\\{1, 2, 3, \\dots\\}$; $d_2$ is the usual (Euclidean) distance.",
    "- A **rectangle** is a product of half-open intervals $[a_i, b_i)$. For $p = 1$ it is an interval, for $p = 2$ an ordinary rectangle, for $p = 3$ a box. Half-open intervals are convenient because they fit together without overlapping: $[0,1) \\cup [1,2) = [0,2)$.",
    "- \"Volume\" means the product of the side lengths: a length for $p = 1$, an area for $p = 2$. Example: $\\text{vol}([0,2) \\times [1,4)) = 2 \\cdot 3 = 6$.",
    "- $a_i = b_i$ is allowed; then the rectangle is empty and its volume is 0.",
    "! An **elementary set** is a finite union of rectangles. The rectangles may overlap in the definition."
  ],
  2: [
    "If rectangles overlap, adding their volumes counts the common part twice. So we first cut the set into **disjoint** rectangles (pairwise empty intersection $D_i \\cap D_j = \\emptyset$), and only then add.",
    "- The first proposition says that this cutting is always possible.",
    "- The second says that the total does not depend on how you cut. Without it, \"the volume of $E$\" would not be well defined.",
    "Example: the L-shape $[0,2) \\times [0,1) \\cup [0,1) \\times [0,2)$. Cut it as $[0,2) \\times [0,1)$ and $[0,1) \\times [1,2)$: volume $2 + 1 = 3$. Or as $[0,1) \\times [0,2)$ and $[1,2) \\times [0,1)$: volume $2 + 1 = 3$ again."
  ],
  3: [
    "Now an arbitrary bounded set $A$ (for example a disc) is squeezed between elementary sets.",
    "- **Outer measure** $\\mu^\\ast(A)$: cover $A$ from outside by elementary sets $F \\supset A$ and take the infimum (the best lower limit) of their volumes.",
    "- **Inner measure** $\\mu_\\ast(A)$: fill $A$ from inside by elementary sets $E \\subset A$ and take the supremum of their volumes.",
    "Think of a disc drawn on squared paper: count the squares that touch it (outer) and the squares completely inside it (inner). With finer and finer paper the two counts approach the same area.",
    "! $A$ is **Jordan measurable** if it is bounded and $\\mu_\\ast(A) = \\mu^\\ast(A)$: approximating from inside and from outside gives the same number.",
    "The proposition is what you expect: inside $\\le$ outside, and a larger set has larger measures."
  ],
  4: [
    "The common value $\\mu(A)$ is the length of $A$ for $p = 1$, the area for $p = 2$, the volume for $p = 3$.",
    "Notation: $\\overline{A}$ is the closure of $A$ (add all boundary points), $\\mathring{A}$ the interior (remove all boundary points), $\\text{Fr}(A) = \\overline{A} \\setminus \\mathring{A}$ the boundary (frontier).",
    "! Bounded and convex $\\Rightarrow$ Jordan measurable. This settles triangles, discs, rectangles, half-discs at once. (Convex: the segment between any two points of the set stays in the set.)",
    "! $\\mu^\\ast(\\overline{A}) = \\mu^\\ast(A)$ and $\\mu_\\ast(\\mathring{A}) = \\mu_\\ast(A)$. Outer measure does not see the difference between $A$ and its closure, inner measure does not see the difference between $A$ and its interior. These two equalities solve the exercises \"is $A$ Jordan measurable?\".",
    "The last proposition (equivalent conditions) is finished on the next page."
  ],
  5: [
    "! Criterion: a bounded set $A$ is Jordan measurable $\\iff$ its boundary has measure 0. A set fails to be measurable only when its boundary is \"thick\".",
    "Product rule: base times height. $\\mu(A \\times B) = \\mu(A)\\,\\mu(B)$ for measurable sets. For sets that are only bounded we have just inequalities.",
    "**Example 1**: the rational numbers in $[0,1]$.",
    "- Between any two real numbers there is a rational, so the closure of $A$ is all of $[0,1]$. Hence $\\mu^\\ast(A) = \\mu^\\ast([0,1]) = 1$.",
    "- The step $[0,1] = \\overline{[0,1)}$ is there because rectangles are half-open: the definition gives the measure of $[0,1)$ directly.",
    "The inner measure is computed on the next page."
  ],
  6: [
    "End of example 1: between any two reals there is also an irrational, so $A$ contains no interval and its interior is empty: $\\mu_\\ast(A) = 0$. Since $0 < 1$, $A$ is not Jordan measurable.",
    "! Recipe for \"not Jordan measurable\": show $\\mu^\\ast(A) = \\mu^\\ast(\\overline{A})$ is one number and $\\mu_\\ast(A) = \\mu_\\ast(\\mathring{A})$ is a smaller one.",
    "**Example 2** puts the same rational points on a segment in the *plane*. Now the set is measurable: in the plane even the whole segment has area 0, so the bad behaviour of $\\mathbb{Q}$ does not matter. The proof bounds the outer measure by (outer measure of the base) $\\times$ (outer measure of the point $\\{0\\}$).",
    "The notes write $[0,1] \\in \\mathcal{D}(\\mathbb{R})$ under the arrow; it should be $[0,1)$."
  ],
  7: [
    "End of example 2: a point has measure 0, because it fits in $[0,\\varepsilon)$ for every $\\varepsilon > 0$. So $0 \\le \\mu_\\ast(A) \\le \\mu^\\ast(A) \\le 1 \\cdot 0 = 0$: everything is 0 and $A$ is measurable with $\\mu(A) = 0$.",
    "! If $\\mu^\\ast(A) = 0$, then $A$ is automatically Jordan measurable with $\\mu(A) = 0$ (the inner measure is squeezed between 0 and 0).",
    "The new proposition is the school formula for the area between two graphs. $\\Gamma_{f,g}$ is the set of points lying above the graph of $f$ and below the graph of $g$.",
    "! Area between graphs: $\\mu(\\Gamma_{f,g}) = \\int_a^b (g(x) - f(x))\\,dx$ (upper minus lower)."
  ],
  8: [
    "Point 2: the graph of an integrable function is a curve with area 0. This is why boundaries made of graphs never cause trouble, and why it does not matter whether the inequalities in a region are strict or not.",
    "**Exercise.** Rewrite the absolute values as double inequalities: $|y| \\le x^2$ means $-x^2 \\le y \\le x^2$. So for each $x \\in [-1,1]$, $y$ runs from the lower parabola to the upper one: the region has the form $\\Gamma_{f,g}$ with $f(x) = -x^2$, $g(x) = x^2$.",
    "! To use the proposition you must check: $f, g$ integrable (here: continuous) and $f \\le g$ on the interval."
  ],
  9: [
    "End of the exercise: the area is $\\int_{-1}^{1} 2x^2\\,dx = \\frac{4}{3}$.",
    "Then a list of properties:",
    "- Every rectangle is an elementary set, every elementary set is Jordan measurable.",
    "- Unions, differences and intersections of measurable sets are measurable.",
    "- Disjoint sets: measures add. (If they overlap, $\\mu(A \\cup B) = \\mu(A) + \\mu(B) - \\mu(A \\cap B)$.)",
    "**Jordan decomposition**: the several-variable version of a partition. We cut $A$ into finitely many measurable pieces $A_1, \\dots, A_n$. The pieces may touch along borders (overlap of measure 0, condition 2 on the next page), but not more."
  ],
  10: [
    "These are the same notions as in Course 11, with sets instead of intervals:",
    "- length of the longest piece $\\to$ **norm** $\\|\\mathcal{A}\\|$ = the largest diameter;",
    "- $\\xi_i \\in [x_{i-1}, x_i] \\to$ one chosen point $\\xi_i \\in A_i$ in each piece.",
    "The **diameter** of a set is the largest distance between two of its points (a supremum). For a rectangle it is the diagonal: $\\text{diam}([0,3] \\times [0,4]) = 5$.",
    "Remark 1: any measurable set can be cut into pieces as small as we like. Remark 2: the measures of the pieces add up to the measure of $A$.",
    "Why the diameter and not the area? A very long and thin piece has a small area, but $f$ may vary a lot along it. A small diameter forces the piece to be small in all directions."
  ],
  11: [
    "The example shows that Course 11 is the case $p = 1$: a partition of $[a,b]$ is a Jordan decomposition of $[a,b]$ (neighbouring intervals share only one point, which has measure 0).",
    "! **Riemann sum**: $\\sigma_{\\mathcal{A}}(f,\\xi) = \\sum f(\\xi_i)\\,\\mu(A_i)$, that is value of $f$ in the piece times the size of the piece. For $p = 2$ and $f \\ge 0$ it is a sum of volumes of thin columns.",
    "! **Integrable**: there is one number $I$ such that all Riemann sums are within $\\varepsilon$ of $I$ as soon as the pieces are small enough ($\\|\\mathcal{A}\\| < \\delta_\\varepsilon$), whatever intermediate points we choose. The only change from the one-variable definition is that $x_i - x_{i-1}$ became $\\mu(A_i)$."
  ],
  12: [
    "- $\\int_A f(x)\\,dx$ is short notation: here $x = (x_1, \\dots, x_p)$ is a point with $p$ coordinates.",
    "- Two integral signs for $p = 2$ (double integral), three for $p = 3$ (triple integral).",
    "! $\\int_A f = \\lim_{\\|\\mathcal{A}\\| \\to 0} \\sigma_{\\mathcal{A}}(f,\\xi)$: the integral is the limit of the Riemann sums when the pieces shrink.",
    "The exercise says that a set of measure 0 (a curve in the plane, a surface in space) contributes nothing to an integral, for *any* function $f$, even an unbounded one. Solution on the next page."
  ],
  13: [
    "**First exercise.** Every piece $A_i$ lies in $A$, so $\\mu(A_i) \\le \\mu(A) = 0$. Each term of the Riemann sum is $f(\\xi_i) \\cdot 0 = 0$, so all Riemann sums are 0 and so is their limit.",
    "**Second exercise** (constant function $f = \\gamma$, \"gamma\"): the constant comes out of the sum.",
    "! When a proof asks for integrability \"from the definition\", start exactly like this: take an arbitrary decomposition $\\mathcal{A}$ and arbitrary intermediate points $\\xi$, compute $\\sigma_{\\mathcal{A}}(f,\\xi)$, then let $\\|\\mathcal{A}\\| \\to 0$."
  ],
  14: [
    "End of the second exercise: $\\sum \\mu(A_i) = \\mu(A)$ (remark 2, page 10), so every Riemann sum equals $\\gamma\\,\\mu(A)$.",
    "! $\\iint_A \\gamma\\,dx\\,dy = \\gamma \\cdot \\text{area}(A)$. Useful shortcut: $\\iint_A 5\\,dx\\,dy$ over a disc of radius 1 is $5\\pi$, with no integration.",
    "**Geometric meaning.** In one variable, $\\int_a^b f$ is the area under the curve. In two variables, $\\iint_A f$ with $f \\ge 0$ is the volume of the solid standing on $A$ and cut off on top by the surface $z = f(x,y)$. Where $f$ is negative, the volume counts with a minus sign."
  ],
  15: [
    "! With $f = 1$ the integral measures the domain itself: $\\iint_A dx\\,dy = \\text{area}(A)$, $\\iiint_A dx\\,dy\\,dz = \\text{volume}(A)$.",
    "How do we know that a function is integrable, without the definition?",
    "! $A$ Jordan measurable and compact (closed and bounded), $f$ continuous on $A$ $\\Rightarrow$ $f$ integrable. This is the sentence to write before every computation.",
    "Point 2 follows from point 1: a continuous function on a compact set is bounded (Weierstrass). If $A$ is not closed, boundedness must be checked: $f(x) = \\frac{1}{x}$ is continuous on $(0,1]$ but unbounded, and it is not integrable there."
  ],
  16: [
    "These rules are the same as in one variable:",
    "- **Linearity**: split sums, take constants out. $\\iint_A (3x + y) = 3\\iint_A x + \\iint_A y$.",
    "- **Monotonicity**: a smaller function has a smaller integral. For example, if $m \\le f \\le M$ on $A$, then $m\\,\\mu(A) \\le \\int_A f \\le M\\,\\mu(A)$.",
    "- $f|_A$ is the restriction of $f$ to $A$: the same formula, considered only at the points of $A$."
  ],
  17: [
    "! Splitting the domain: if $A$ and $B$ meet only in a set of measure 0 (for example a common edge), then $\\int_{A \\cup B} f = \\int_A f + \\int_B f$. In exercises: cut a complicated region into simple pieces and add the results.",
    "The second proposition is the converse direction: integrable on each piece (and bounded) gives integrable on the union.",
    "**Fubini's theorem** starts here. It is the theorem that makes multiple integrals computable: it turns one integral in $p + 1$ variables into an integral in one variable followed by an integral in $p$ variables. $A$ is the set of points for which one coordinate lies between two functions of the others."
  ],
  18: [
    "The hat means \"leave this one out\": $(x_1, \\widehat{x_2}, x_3) = (x_1, x_3)$. So $B$ contains the possible values of all variables except $x_j$, and for each of them $x_j$ runs from $\\alpha$ to $\\beta$.",
    "! **Fubini**: first integrate in $x_j$, from $\\alpha$ to $\\beta$, treating the other variables as constants; then integrate the result over $B$.",
    "Do not memorise the general notation: the cases $p + 1 = 2$ and $p + 1 = 3$ on the next pages are what you use. (To state the theorem in an exam, \"$j \\in \\{1, \\dots, p+1\\}$ fixed\" should be added.)"
  ],
  19: [
    "This is the page to know for the exam: the last exercise is always a double integral over a region.",
    "! **ii)** Vertical slices: $x$ between two *numbers*, $y$ between two *functions of* $x$. Integrate first in $y$ (inside), then in $x$ (outside).",
    "! **iii)** Horizontal slices: $y$ between two numbers, $x$ between two functions of $y$ ($\\varphi$, \"phi\", on the left and $\\psi$, \"psi\", on the right). Integrate first in $x$, then in $y$.",
    "How to choose: draw the region.",
    "- If every vertical line enters through one curve and leaves through one curve, use ii).",
    "- If every horizontal line does, use iii).",
    "- If both work, take the one with simpler functions or without splitting the region.",
    "The outer limits are always numbers. If an $x$ survives in the final answer, the limits are in the wrong order.",
    "For a rectangle (case i) both orders work and give the same result. If moreover $f(x,y) = g(x)h(y)$, the integral is a product: $\\int_a^b g(x)\\,dx \\cdot \\int_c^d h(y)\\,dy$."
  ],
  20: [
    "The formula for case iii) is the end of the previous page: inside $dx$ from $\\varphi(y)$ to $\\psi(y)$, outside $dy$ from $c$ to $d$.",
    "**Triple integral on a box**: three ordinary integrals, one inside the other, in any order (there are 6 orders, all equal). Work from the inside out: in $\\int_k^t f(x,y,z)\\,dz$, treat $x$ and $y$ as constants."
  ],
  21: [
    "When the domain is a solid that lies between two surfaces $z = \\alpha(x,y)$ (floor) and $z = \\beta(x,y)$ (ceiling), above a plane region $B$ (its shadow in the plane $xOy$): integrate first in $z$, and a double integral over $B$ remains.",
    "! Triple integral = inner integral in $z$ from floor to ceiling, then a double integral over the shadow $B$.",
    "\"etc.\" in the notes means that $x$ or $y$ can play the role of $z$ in the same way.",
    "The exercises that follow, a), b) and c), use the cases one by one."
  ],
  22: [
    "**a)** A rectangle, so case i). The sentence before the computation (measurable, compact, $f$ continuous) justifies using Fubini.",
    "- Inner integral: $x$ is a constant when we integrate in $y$, so $\\int_1^3 x\\,dy = x(3 - 1) = 2x$.",
    "- Outer integral: $\\int_{-1}^{2} 2x\\,dx = x^2 \\big|_{-1}^{2} = 4 - 1 = 3$.",
    "Check with the product shortcut: $\\int_{-1}^2 x\\,dx \\cdot \\int_1^3 dy = \\frac{3}{2} \\cdot 2 = 3$.",
    "! Write the variable in the limits ($y = 1$, $y = 3$), as here. It prevents substituting into the wrong variable."
  ],
  23: [
    "**b)** Case ii). The steps are the standard ones for the exam:",
    "- draw the curves and shade the region;",
    "- write the region with inequalities: $x \\in [0,3]$ (numbers), $-x^2 \\le y \\le x^2 + 1$ (functions of $x$);",
    "- say that $\\alpha, \\beta$ and $f$ are continuous, so Fubini applies;",
    "- write the iterated integral.",
    "Which curve is on top? Test one point: at $x = 1$ we get $-1$ and $2$, so $y = x^2 + 1$ is the upper one."
  ],
  24: [
    "End of b): the inner integral gives $x \\cdot (\\text{upper} - \\text{lower}) = x(2x^2 + 1)$, and the rest is a one-variable integral, with result 45.",
    "Watch the sign: $x^2 + 1 - (-x^2) = 2x^2 + 1$.",
    "**c)** A box, so three nested integrals. In the drawing, the grey parallelogram is the shadow of the box in the plane $xOy$; the box starts at height $z = 1$, so it floats above it.",
    "The notes write $f(x,y) = x$; the function depends on $(x,y,z)$, even if only $x$ appears in the formula."
  ],
  25: [
    "Inside out: in $z$ we get $x \\cdot (3-1) = 2x$, in $y$ we multiply by $4 - 3 = 1$, and in $x$ we get $x^2\\big|_{-1}^{2} = 3$.",
    "Quick check with the product rule: $\\int_{-1}^2 x\\,dx \\cdot \\int_3^4 dy \\cdot \\int_1^3 dz = \\frac{3}{2} \\cdot 1 \\cdot 2 = 3$.",
    "The course ends here. What it does not contain, but exams ask for, is the change to **polar coordinates** for discs and rings:",
    "$$ x = r\\cos\\theta,\\quad y = r\\sin\\theta,\\quad dx\\,dy = r\\,dr\\,d\\theta. $$",
    "The Practice page has exercises on it for this course."
  ]
}
});
