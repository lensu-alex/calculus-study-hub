// Glossary for Course 12 (writer 11).
window.HUB_GLOSS = (window.HUB_GLOSS || []).concat([
  ["rectangle", "rectangle in $\\mathbb{R}^p$", "A product of half-open intervals $[a_1,b_1) \\times \\dots \\times [a_p,b_p)$: an interval, a rectangle or a box."],
  ["$\\mathcal{D}(\\mathbb{R}^p)$", "the set of all rectangles of $\\mathbb{R}^p$", "The family of products of half-open intervals.", "n"],
  ["elementary set", "elementary set", "A finite union of rectangles."],
  ["$\\mathcal{E}(\\mathbb{R}^p)$", "the set of all elementary sets of $\\mathbb{R}^p$", "The family of finite unions of rectangles.", "n"],
  ["disjoint", "disjoint sets", "Sets with no common point: $A \\cap B = \\emptyset$."],
  ["outer Jordan measure|outer measure", "$\\mu^\\ast(A)$", "The infimum of the volumes of elementary sets that contain $A$: measuring from outside."],
  ["inner Jordan measure|inner measure", "$\\mu_\\ast(A)$", "The supremum of the volumes of elementary sets contained in $A$: measuring from inside."],
  ["Jordan measurable|Jordan measure", "Jordan measurable set, $\\mu(A)$", "A bounded set whose inner and outer measures are equal; the common value $\\mu(A)$ is its length, area or volume."],
  ["$\\mathcal{J}(\\mathbb{R}^p)$", "the set of Jordan measurable subsets of $\\mathbb{R}^p$", "All bounded sets with equal inner and outer Jordan measure.", "n"],
  ["convex", "convex set", "A set that contains the whole segment between any two of its points."],
  ["$\\text{Fr}(A)$|boundary|frontier", "frontier (boundary) of $A$", "The points of the closure that are not in the interior: $\\overline{A} \\setminus \\mathring{A}$.", "n"],
  ["Jordan decomposition", "Jordan decomposition", "A cutting of $A$ into finitely many measurable pieces that overlap only in sets of measure 0."],
  ["diameter", "$\\text{diam}(A)$", "The largest distance (supremum) between two points of the set."],
  ["multiple integral", "$\\int_A f(x)\\,dx$, $A \\subset \\mathbb{R}^p$", "The limit of the Riemann sums $\\sum f(\\xi_i)\\mu(A_i)$ when the pieces of $A$ shrink."],
  ["double integral", "$\\iint_A f(x,y)\\,dx\\,dy$", "The integral over a plane region: the volume under the graph if $f \\ge 0$."],
  ["triple integral", "$\\iiint_A f(x,y,z)\\,dx\\,dy\\,dz$", "The integral over a solid; with $f = 1$ it gives the volume."],
  ["Fubini Theorem|Fubini's theorem|Fubini", "Fubini's theorem", "A multiple integral of a continuous function can be computed one variable at a time, from inside to outside.", "n"],
  ["iterated integral", "iterated integral", "An integral inside another: $\\int_a^b \\left(\\int_{\\alpha(x)}^{\\beta(x)} f\\,dy\\right) dx$."],
  ["$\\widehat{x_j}$", "$x_j$ with a hat", "This coordinate is left out of the list.", "n"],
  ["polar coordinates", "polar coordinates", "$x = r\\cos\\theta$, $y = r\\sin\\theta$, with $dx\\,dy = r\\,dr\\,d\\theta$; useful for discs and rings."]
]);
