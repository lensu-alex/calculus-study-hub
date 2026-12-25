// Explanations for Seminar 11 and Seminar 12 (writer 12).
window.HUB_NOTES = Object.assign(window.HUB_NOTES || {}, {
s11: {
  1: [
    "Same three questions as in Seminar 10: continuity, partial derivatives, differentiability, for a function given by a formula away from the origin and by 0 at $(0,0)$.",
    "! Away from $(0,0)$ everything follows from \"operations with elementary functions\". The real work is only at the point $(0,0)$.",
    "Quick forecast by counting degrees: the numerator has degree $8 + 7 = 15$, the square root behaves like degree $14$, so $f$ behaves like degree $1$, just as $|x|$ does. Degree $> 0$ suggests \"continuous\"; degree exactly $1$ is the borderline case where differentiability usually fails."
  ],
  2: [
    "! Method: write $|f|$ as (something that tends to 0) times (something bounded). Here $x^8 = x \\cdot x^7$, so one factor $|x|$ is set aside and the rest is bounded.",
    "The bound comes from **AM-GM**: $\\frac{A+B}{2} \\ge \\sqrt{AB}$ for $A, B \\ge 0$, with $A = x^{28}$, $B = y^{28}$. Then take the square root of both sides.",
    "Why absolute values: $\\sqrt{x^{14}y^{14}} = |x^7y^7|$, not $x^7y^7$, because $x^7y^7$ can be negative.",
    "Example: at $(0.1, 0.1)$, $f = \\frac{10^{-15}}{\\sqrt{2}\\cdot 10^{-14}} \\approx 0.0707$, exactly $|x| \\cdot \\frac{1}{\\sqrt2}$: on the diagonal the bound is reached."
  ],
  3: [
    "Away from the origin: quotient rule, with $\\left(\\sqrt{u}\\right)' = \\frac{u'}{2\\sqrt u}$ and the other variable treated as a constant.",
    "Simplified (useful for checking): $\\frac{\\partial f}{\\partial x} = \\frac{x^7y^7(8y^{28} - 6x^{28})}{(x^{28}+y^{28})^{3/2}}$ and $\\frac{\\partial f}{\\partial y} = \\frac{7x^8y^6(x^{28} - y^{28})}{(x^{28}+y^{28})^{3/2}}$. In the exam the unsimplified form is enough.",
    "! At $(0,0)$ never plug into the formula (it gives $\\frac00$). Use the definition $\\frac{\\partial f}{\\partial x}(0,0) = \\lim_{t\\to0}\\frac{f(t,0)-f(0,0)}{t}$."
  ],
  4: [
    "$f$ is 0 on both axes, so both partial derivatives at the origin are 0. (The notes write $t^8$ instead of $t^7$; it does not change the result.)",
    "! **Differentiability criterion** (Course 8): partial derivatives exist and are continuous on an open set $\\Rightarrow f$ is differentiable on that set. Say both parts: \"continuous partial derivatives\" and \"open set\".",
    "The criterion says nothing about $(0,0)$, so there we go back to the definition."
  ],
  5: [
    "! The recipe at a problem point $a$: (1) compute the partial derivatives at $a$; (2) build the only possible differential $T(u,v) = \\frac{\\partial f}{\\partial x}(a)u + \\frac{\\partial f}{\\partial y}(a)v$; (3) check whether $\\frac{f(x,y)-f(a)-T((x,y)-a)}{\\|(x,y)-a\\|} \\to 0$. Limit 0: differentiable. Anything else: not differentiable.",
    "$\\|(x,y)\\| = \\sqrt{x^2+y^2}$ is the Euclidean norm (the length of the vector)."
  ],
  6: [
    "! To prove that a limit in $\\mathbb{R}^2$ is **not** 0, one sequence is enough. The first one to try is $(\\frac1n,\\frac1n)$.",
    "Powers: $\\frac{1}{n^8}\\cdot\\frac{1}{n^7} = \\frac{1}{n^{15}}$, and $\\sqrt{\\frac{2}{n^{28}}}\\cdot\\sqrt{\\frac{2}{n^2}} = \\frac{\\sqrt2\\sqrt2}{n^{14}\\cdot n} = \\frac{2}{n^{15}}$.",
    "Strictly, \"the limit is $\\ne 0$\" means \"the limit is not 0\": it does not even exist (along the $x$-axis the quotient is 0, along the diagonal it is $\\frac12$).",
    "Result: $f$ is continuous and has partial derivatives everywhere, but it is not differentiable at $(0,0)$."
  ],
  7: [
    "We do not know $g$; we only know it is differentiable. The relation must hold for **every** such $g$, so the tool is the **chain rule** (Course 9, same type of exercise as there).",
    "! First step always: name the inside function. $f$ sends $(x,y,z)$ to the pair that is fed into $g$, and $h = g \\circ f$ (\"first $f$, then $g$\").",
    "Example: for $g(u,v) = u$ we get $h = xy$, and the relation reads $xz \\cdot y - yz \\cdot x + (x^2-y^2)\\cdot 0 = 0$. True."
  ],
  8: [
    "$f$ has two components, so each partial derivative of $f$ is a pair: differentiate $u$ and $v$ separately.",
    "$u = xy$ does not contain $z$, so $\\frac{\\partial u}{\\partial z} = 0$.",
    "Put as columns, the three pairs form the Jacobian matrix $J_f = \\begin{pmatrix} y & x & 0 \\\\ 2x & 2y & -2z \\end{pmatrix}$ (one row per component, one column per variable)."
  ],
  9: [
    "! Two theorems, in this order: the **differentiability criterion** gives that $f$ is differentiable; the **theorem on compositions** gives that $g \\circ f$ is differentiable (and allows the chain rule on the next page).",
    "This page answers the first half of the question; do not skip it in the exam."
  ],
  10: [
    "! **Chain rule**: $\\frac{\\partial h}{\\partial x} = \\frac{\\partial g}{\\partial u}\\cdot\\frac{\\partial u}{\\partial x} + \\frac{\\partial g}{\\partial v}\\cdot\\frac{\\partial v}{\\partial x}$. One term for every intermediate variable ($u$ and $v$): go from $h$ to $x$ along each path and add.",
    "The derivatives of $g$ are taken at the point $f(x,y,z) = (xy, x^2+y^2-z^2)$; the derivatives of $u, v$ at $(x,y,z)$.",
    "From page 8: $\\frac{\\partial u}{\\partial x} = y$ and $\\frac{\\partial v}{\\partial x} = 2x$."
  ],
  11: [
    "Same rule, other variable. In short form, with $g_u$ and $g_v$ for the two derivatives of $g$ at $(xy, x^2+y^2-z^2)$:",
    "- $h_x = y\\,g_u + 2x\\,g_v$",
    "- $h_y = x\\,g_u + 2y\\,g_v$",
    "- $h_z = -2z\\,g_v$",
    "! On paper, introduce this short notation once (\"we write $g_u$ for …\"); the final computation becomes one line."
  ],
  12: [
    "The dots, filled in. Group by $g_u$ and $g_v$:",
    "- coefficient of $g_u$: $xz \\cdot y - yz \\cdot x + 0 = xyz - xyz = 0$",
    "- coefficient of $g_v$: $2x^2z - 2y^2z - 2z(x^2-y^2) = 0$",
    "! In such \"show that\" exercises the coefficient of **each** derivative of $g$ must vanish separately, because $g$ is arbitrary. If one does not, recheck the chain rule."
  ],
  13: [
    "! **Method for local extrema** (Course 10): (1) say \"the domain is open, $f$ is $C^2$\"; (2) solve $\\frac{\\partial f}{\\partial x} = \\frac{\\partial f}{\\partial y} = 0$: these are the **critical points**; (3) compute the Hessian matrix at each one; (4) read the signs of the minors $\\Delta_1, \\Delta_2, \\dots$",
    "Why only critical points: Fermat's theorem says that at a local extremum inside an open set all partial derivatives are 0.",
    "Solving: from the first equation $y = x^3$; put into $x = y^3$: $x = x^9$, so $x(1-x^8) = 0$ and $x \\in \\{0, 1, -1\\}$ (over $\\mathbb{R}$, $x^8 = 1$ gives only $\\pm1$)."
  ],
  14: [
    "$\\frac{\\partial^2 f}{\\partial x\\partial y}$ means: first differentiate in $y$, then in $x$. Here $\\frac{\\partial f}{\\partial y} = -4y^3 + 4x$, and its $x$-derivative is 4.",
    "! **Schwarz Lemma**: for a $C^2$ function the mixed derivatives are equal, $\\frac{\\partial^2 f}{\\partial x\\partial y} = \\frac{\\partial^2 f}{\\partial y\\partial x}$. So only one of them has to be computed."
  ],
  15: [
    "The **Hessian** $H_f$ is the matrix of the second-order partial derivatives. $\\Delta_k$ is the determinant of its upper-left $k \\times k$ corner.",
    "! For two variables: $\\Delta_2 < 0$ always means \"not an extremum\" (a saddle), whatever $\\Delta_1$ is.",
    "Direct check: $f(t,t) = 4t^2 - 2t^4 > 0$ and $f(t,-t) = -4t^2 - 2t^4 < 0$ for small $t \\ne 0$, while $f(0,0) = 0$. Near the origin $f$ takes both signs."
  ],
  16: [
    "! **Sylvester's criterion**: all $\\Delta_k > 0$: local **minimum**. Signs alternate starting with minus ($\\Delta_1 < 0$, $\\Delta_2 > 0$, $\\Delta_3 < 0$, …): local **maximum**.",
    "Careful: a maximum in two variables has $\\Delta_2 > 0$, not $< 0$.",
    "The two Hessians are the same because $x^2$ and $y^2$ do not see the sign. The value is $f(1,1) = f(-1,-1) = -1 - 1 + 4 = 2$."
  ],
  17: [
    "b) is homework. Answer to compare with: critical points $(0,0)$ (not an extremum) and $\\left(\\frac13,\\frac16\\right)$ (local minimum, value $-\\frac{1}{27}$). The full solution is in the practice exercises.",
    "c) Three variables, so three equations. From the second, $x = 2y$; the first becomes $4y - y + 1 = 0$, so $y = -\\frac13$ and $x = -\\frac23$."
  ],
  18: [
    "$f$ is a polynomial of degree 2, so all its second-order derivatives are constants: the Hessian will be the same at every point.",
    "From $\\frac{\\partial f}{\\partial x} = 2x - y + 1$: the $x$-derivative is 2. Similarly for $2y - x$ and $2z - 2$."
  ],
  19: [
    "With three variables there are 9 second-order derivatives, but by the Schwarz Lemma only 6 different ones: 3 pure and 3 mixed.",
    "The only product of two different variables in $f$ is $-xy$, so only $\\frac{\\partial^2 f}{\\partial x\\partial y}$ is nonzero."
  ],
  20: [
    "$\\Delta_3$ by expanding along the last row: $2 \\cdot \\begin{vmatrix} 2 & -1 \\\\ -1 & 2 \\end{vmatrix} = 2 \\cdot 3 = 6$. (The notes use the Sarrus rule: $8 - 2$.)",
    "All three minors are positive, so the point is a local minimum (conclusion on the next page)."
  ],
  21: [
    "c) The minimum value is $f\\left(-\\frac23,-\\frac13,1\\right) = -\\frac43$.",
    "d) is homework. Answer to compare with: the only critical point is $(1,1,1)$, minors $2, 3, 4$, so it is a local minimum with $f(1,1,1) = 4$. The full solution is in the practice exercises.",
    "e) begins here and is chosen on purpose: it is a case where the Hessian test fails."
  ],
  22: [
    "Step (2) of the method for $f(x,y) = x^4 + y^4$. The two equations are independent, so there is exactly one critical point."
  ],
  23: [
    "All three second-order derivatives are 0 at the critical point $(0,0)$: a warning that the Hessian test will give no information."
  ],
  24: [
    "! If the determinant of the Hessian is 0, Sylvester's criterion may give no answer. Then compare $f(x,y)$ with $f(a)$ **directly**, using the definition of an extremum.",
    "Global minimum: $f(x,y) \\ge f(a)$ for all points of the domain. Local minimum: only for points near $a$. Global implies local."
  ],
  25: [
    "f) is homework: the same as e) with the signs changed, so $(0,0)$ is a global (hence local) **maximum** point.",
    "e), f), g) all have the same Hessian at the origin, the zero matrix, but three different answers: minimum, maximum, neither. That is exactly why the criterion cannot decide there."
  ],
  26: [
    "Same computation as in e), with a minus sign for $y$. At the origin the Hessian is again the zero matrix."
  ],
  27: [
    "! To show that a critical point is **not** an extremum: find points as close as you like where $f$ is bigger and points as close as you like where $f$ is smaller than $f(a)$. The first directions to try are the axes, then the lines $y = x$, $y = -x$.",
    "The drawing shows the reason: every disc around the origin, however small, contains points of both axes. In the drawing $f > 0$ where $|x| > |y|$ and $f < 0$ where $|x| < |y|$.",
    "Summary of e), f), g): $x^4 + y^4$ minimum, $-x^4 - y^4$ maximum, $x^4 - y^4$ neither."
  ]
},
s12: {
  1: [
    "\"Implicit function\": the equation cannot be solved for $z$ with a formula, but near the given point it still determines $z$ as a function of $(x,y)$. The **Implicit Function Theorem** (I.F.T., Course 10) guarantees this.",
    "! Move everything to one side: $F = 0$. Then check three hypotheses: 1) $F$(point) $= 0$; 2) $F$ is of class $C^1$ on an open set; 3) the derivative with respect to the variable you want to express is $\\ne 0$ at the point.",
    "Here the wanted variable is $z$, so hypothesis 3) will be about $\\frac{\\partial F}{\\partial z}$ (next page)."
  ],
  2: [
    "Notation: $\\mathcal{V}_{(1,0)}$ is the set of neighbourhoods of the point $(1,0)$; $U = \\mathring{U}$ says that $U$ equals its interior, i.e. $U$ is open. The point $(1,0,0)$ splits into $(x_0,y_0) = (1,0)$ and $z_0 = 0$.",
    "$\\cos1 \\approx 0.54$ (1 radian), so it is not 0.",
    "! The formula to remember: $\\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$, $\\frac{\\partial z}{\\partial y} = -\\frac{F_y}{F_z}$. Do not forget the minus sign, and the derivative of the wanted variable goes **below**."
  ],
  3: [
    "Put $x = 1$, $y = 0$ into the formula. We do not know $z(x,y)$ in general, but at this one point a) tells us $z(1,0) = 0$, and that is all we need.",
    "Shortcut: compute $F_x$, $F_y$, $F_z$ directly at $(1,0,0)$: they are $1$, $1$, $\\cos1$.",
    "$-\\frac{1}{\\cos1} \\approx -1.851$."
  ],
  4: [
    "! The differential from the partial derivatives: $dz(1,0) = \\frac{\\partial z}{\\partial x}(1,0)\\,dx + \\frac{\\partial z}{\\partial y}(1,0)\\,dy$. Here $dx(u,v) = u$ and $dy(u,v) = v$.",
    "Method II (**implicit differentiation**) needs no formula: differentiate the identity itself, remembering that $z$ is a function of $x$ and $y$.",
    "- $y\\cos z(x,y)$: chain rule, $y \\cdot (-\\sin z)\\cdot\\frac{\\partial z}{\\partial x}$ ($y$ is a constant here).",
    "- $z(x,y)\\cos x$: product rule, two terms."
  ],
  5: [
    "Collect the terms with $\\frac{\\partial z}{\\partial x}$ on one side and divide. The result is the same formula as in method I (with the minus moved into the numerator).",
    "When differentiating in $y$, now $y\\cos z(x,y)$ is a product: $1\\cdot\\cos z + y\\cdot(-\\sin z)\\frac{\\partial z}{\\partial y}$.",
    "The bracket $-y\\sin z + \\cos x$ is exactly $\\frac{\\partial F}{\\partial z}$: it is nonzero near the point, by hypothesis 3), so dividing by it is allowed."
  ],
  6: [
    "Exercise 1 is finished: both methods give $-\\frac{1}{\\cos1}$ twice. In the exam one method is enough, unless two are asked for.",
    "Exercise 2 is about **constrained** extrema: only the points of $A$ (those that satisfy the conditions) compete. Each condition is written as $g_i = 0$.",
    "! Say at the start: the set $E$ is open and $f, g_1, g_2$ are $C^2$. These are hypotheses of the Lagrange Multipliers Theorem and of the second-order test.",
    "Here $A$ is a line in space: $z = x$ and then $y = 1$, so its points are $(x, 1, x)$."
  ],
  7: [
    "! **Lagrange multipliers**: build $L = f + \\lambda g_1 + \\mu g_2$ (one multiplier per constraint) and solve \"all partial derivatives of $L$ are 0\" **together with** the constraints. 5 equations, 5 unknowns $(x,y,z,\\lambda,\\mu)$.",
    "Start with the constraints: $x = z$ put into $-x+y+z = 1$ gives $y = 1$ at once.",
    "Adding the first and third equations cancels both multipliers: $(y+z)+(x+y) = 0$, and with $z = x$ it becomes $2x + 2y = 0$, so $x = -y = -1$."
  ],
  8: [
    "! **Rank condition**: the matrix of the derivatives of the constraints must have rank equal to the number of constraints (here 2) at the points of $A$. A $2 \\times 2$ minor different from 0 proves it: $\\begin{vmatrix} 1 & 1 \\\\ 0 & -1 \\end{vmatrix} = -1$.",
    "Without it, an extremum could hide at a point that the Lagrange system does not find.",
    "$A \\ni (-1,1,-1)$ reads \"$A$ contains the point\". From now on $\\lambda$ and $\\mu$ are replaced by their values: the second-order test uses $L$ with $\\lambda = \\mu = 2$."
  ],
  9: [
    "The constraints are of degree 1, so they disappear after two derivatives: the second-order derivatives of $L$ are those of $f = xy + xz + yz$.",
    "$F(-1,1,-1)$ is the name of a function (the second differential of $L$ at the point), **not** a value. It is a **quadratic form**: a sum of terms like $u^2$ and $uv$.",
    "! $d^2L(a)(u,v,w)^2$: the pure derivatives multiply the squares, the mixed ones multiply **twice** the products."
  ],
  10: [
    "Why this step: on $A$ we may only move in directions allowed by the constraints. Differentiating $g_i = 0$ gives the linear conditions on the direction $(dx,dy,dz)$.",
    "! Rule: $dg = \\frac{\\partial g}{\\partial x}dx + \\frac{\\partial g}{\\partial y}dy + \\frac{\\partial g}{\\partial z}dz = 0$, then put in the coordinates of the point.",
    "Here the coefficients are constants, so putting in the point changes nothing. For a curved constraint such as $x^2+y^2 = 5$ it does: $2x\\,dx + 2y\\,dy = 0$.",
    "Without the restriction $2(uv+uw+vw)$ takes both signs (for example $6$ at $(1,1,1)$ and $-2$ at $(1,-1,0)$), so it could not decide."
  ],
  11: [
    "$\\mathbb{R}^{3-2}$: 3 variables minus 2 constraints leaves 1 free direction.",
    "! **Second-order test with constraints**: the restricted form is positive definite ($> 0$ except at 0): constrained local **minimum**; negative definite: **maximum**; both signs: not an extremum.",
    "Check by hand: on $A$ the points are $(x,1,x)$ and $f(x,1,x) = x + x^2 + x = (x+1)^2 - 1$. Smallest at $x = -1$, value $-1$. It is even a global constrained minimum."
  ],
  12: [
    "$A$ is the sphere (only the surface) of centre $(0,0,0)$ and radius $\\sqrt3$. $\\operatorname{Fr}(B)$ and $\\partial B$ are two notations for the boundary (frontier) of the ball. $f|_A$ is $f$ restricted to $A$.",
    "! **Global** extrema on a compact set: by the Weierstrass theorem a continuous function on a compact (closed and bounded) set attains its maximum and minimum. So they exist, and it is enough to compare the values at the candidates; no second-order test is needed.",
    "Standard proof that a set given by an equation is closed: it is $g^{-1}(\\{0\\})$ with $g$ continuous. Bounded: $\\sqrt3 < 2$, so the sphere lies inside the ball of radius 2."
  ],
  13: [
    "Dividing by $\\lambda$ is allowed: $\\lambda = 0$ would turn the first equation into $1 = 0$.",
    "Then $x = y = z$, and the constraint gives $3x^2 = 3$, so $x = \\pm1$.",
    "The rank is 1 because $(2x\\ 2y\\ 2z)$ would be zero only at the origin, and the origin is not on the sphere.",
    "The notes forget the $-3$ in $L$. It is a constant, so $\\frac{\\partial L}{\\partial x}$ etc. are the same."
  ],
  14: [
    "Exercise 3 ends by comparing two numbers: $-3$ is the minimum, $3$ the maximum. This is enough because a maximum and a minimum exist (compactness) and can only be at the critical points found.",
    "Exercise 4: now the domain is the **full** closed ball, inside and surface. $\\overline{B}$ (or $B[\\,\\cdot\\,]$ with square brackets) is the closed ball, with $\\le 1$.",
    "! Extrema on a closed ball or disc: treat the **inside** (open set: ordinary critical points) and the **boundary** (constraint: Lagrange) separately, then compare all the values. The two crosses in the drawing are these two cases."
  ],
  15: [
    "First the existence, as in Exercise 3: closed and bounded, so compact, so the extreme values are attained.",
    "Inside: the open ball ($<$ instead of $\\le$) is an open set, so Fermat's theorem applies: an extremum there must be a critical point of $h$, which is just $f$ seen only on the open ball.",
    "\"$\\overset{not}{=}$\" in the notes means \"we denote\"."
  ],
  16: [
    "Inside there is one candidate, $(0,0,0)$. Check that it really is inside: $0 < 1$, yes. A critical point outside the ball would be thrown away.",
    "We do not need its nature (Hessian): only the value $f(0,0,0)$ matters in the final comparison.",
    "On the boundary Fermat's theorem no longer works (we cannot move freely in all directions), so we use Lagrange with the constraint $x^2+y^2+z^2 = 1$."
  ],
  17: [
    "! With products equal to 0, do not divide by $x$, $y$ or $z$: discuss cases. Each equation says \"the variable is 0 **or** the bracket is 0\".",
    "The brackets vanish for three **different** values $\\lambda = -2, -1, -3$, so at most one of them can be 0 at a time, and the other two variables must be 0.",
    "If $\\lambda$ is none of the three, then $x = y = z = 0$, which contradicts $x^2+y^2+z^2 = 1$. (The notes do not mention this case.)"
  ],
  18: [
    "Case I in detail: $\\lambda = -2$ makes the brackets $1+\\lambda = -1$ and $3+\\lambda = 1$ nonzero, so $y = z = 0$, and then $x^2 = 1$ gives $x = \\pm1$. The other cases are the same.",
    "$(\\pm1,0,0)$ is short for two points, so there are six candidates on the boundary plus $(0,0,0)$ inside."
  ],
  19: [
    "The values to compare: $0$ (centre), $2$, $1$, $3$. Biggest $3$, at $(0,0,\\pm1)$; smallest $0$, at the centre.",
    "Quick check: $0 \\le 2x^2+y^2+3z^2 \\le 3(x^2+y^2+z^2) \\le 3$ on the ball. It agrees.",
    "! Read the question: here **values** are asked (3 and 0); in Exercise 3 the **points** were asked."
  ]
}
});
