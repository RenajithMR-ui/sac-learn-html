(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.data = root.SAC.data || {};
/**
 * ============================================================================
 * TOPIC NOTES DATABASE (MODULES 1–4 · KTU 2024 GAMAT101)
 * ============================================================================
 * Compiled from Thomas' Calculus (14th/15th Ed.), Erwin Kreyszig, and KTU
 * GAMAT101 study notes. Supports inline LaTeX ($...$) and block LaTeX ($$...$$).
 */

const topicsData = {
  'm1-limits': {
    id: 'm1-limits',
    moduleId: 1,
    title: 'Limits & Continuity',
    summary:
      'Evaluating limits via algebraic laws, L’Hôpital’s Rule, Squeeze Theorem, continuity at a point, and the Intermediate Value Theorem (IVT).',
    subtopics: [
      'Limit Laws & One-Sided Limits',
      'Indeterminate Forms & L’Hôpital’s Rule',
      'Sandwich (Squeeze) Theorem',
      'Continuity at a Point',
      'Types of Discontinuity',
      'Intermediate Value Theorem (IVT)',
    ],
    keyTakeaways: [
      'A limit $\\lim_{x \\to c} f(x) = L$ exists if and only if both LHL and RHL exist and equal $L$.',
      'For $0/0$ or $\\infty/\\infty$ forms, apply factoring, rationalization, standard limits, or L’Hôpital’s Rule.',
      'Continuity at $x = c$ requires: (1) $f(c)$ defined, (2) $\\lim_{x \\to c} f(x)$ exists, (3) $\\lim_{x \\to c} f(x) = f(c)$.',
      'By the Intermediate Value Theorem, if $f$ is continuous on $[a,b]$ and $f(a), f(b)$ have opposite signs, there is at least one root $c \\in (a,b)$.',
    ],
    sections: [
      {
        num: '01',
        title: 'Limits, Existence Condition, Limit Laws & Standard Forms',
        bullets: [
          '**One-Sided Limits**: $\\text{LHL} = \\lim_{x \\to a^-} f(x) = \\lim_{h \\to 0} f(a - h)$ and $\\text{RHL} = \\lim_{x \\to a^+} f(x) = \\lim_{h \\to 0} f(a + h)$. Limit exists iff $\\text{LHL} = \\text{RHL} = L$.',
          '**Basic Limits**: Identity $\\lim_{x\\to c} x = c$, Constant $\\lim_{x\\to c} k = k$, Infinity shortcut $\\frac{a}{\\infty} = 0$.',
          '**Standard Limits & L’Hôpital**: $\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$, $\\lim_{x\\to 0}\\frac{\\log(1+x)}{x} = 1$, $\\lim_{x\\to 0}\\frac{e^x-1}{x} = 1$, $\\lim_{x\\to a}\\frac{x^n-a^n}{x-a} = n a^{n-1}$. For $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, differentiate numerator & denominator separately.',
          '**Factoring Identities**: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ and $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.',
        ],
        formula:
          '\\lim_{x \\to c} f(x) = L \\iff \\lim_{x \\to c^-} f(x) = \\lim_{x \\to c^+} f(x) = L',
        table: {
          headers: ['Limit Law', 'Formula (given $\\lim f = L,\\; \\lim g = M$)'],
          rows: [
            ['Sum / Difference', '$\\lim_{x\\to c}[f(x) \\pm g(x)] = L \\pm M$'],
            ['Constant Multiple', '$\\lim_{x\\to c}[k\\,f(x)] = kL$'],
            ['Product / Quotient', '$\\lim_{x\\to c}[f(x)g(x)] = LM, \\quad \\lim_{x\\to c}\\frac{f(x)}{g(x)} = \\frac{L}{M}\\;(M \\ne 0)$'],
            ['Power / Root', '$\\lim_{x\\to c}[f(x)]^n = L^n, \\quad \\lim_{x\\to c}\\sqrt[n]{f(x)} = L^{1/n}$'],
          ],
        },
        keyIdea:
          'Piecewise functions at boundary points must always be tested using LHL and RHL separately.',
        workedExample: {
          problem:
            'Find the value of $k$ so that $f(x) = \\begin{cases} \\frac{\\sin(3x)}{x}, & x \\ne 0 \\\\ k - 1, & x = 0 \\end{cases}$ is continuous at $x = 0$.',
          steps: [
            'Compute $\\lim_{x \\to 0} \\frac{\\sin(3x)}{x} = 3 \\lim_{x \\to 0} \\frac{\\sin(3x)}{3x} = 3$ (or by L’Hôpital: $\\frac{3\\cos(3x)}{1} \\to 3$).',
            'Equate limit to $f(0) = k - 1 \\implies 3 = k - 1 \\implies k = 4$.',
          ],
          answer: '$k = 4$.',
        },
      },
      {
        num: '02',
        title: 'Sandwich Theorem, Continuity Properties & IVT',
        bullets: [
          '**Sandwich (Squeeze) Theorem**: If $g(x) \\le f(x) \\le h(x)$ near $c$ and $\\lim_{x \\to c} g(x) = \\lim_{x \\to c} h(x) = L$, then $\\lim_{x \\to c} f(x) = L$.',
          '**One-Sided Continuity**: Continuous from right if $\\lim_{x\\to a^+} f(x) = f(a)$; from left if $\\lim_{x\\to a^-} f(x) = f(a)$.',
          '**Continuous Function Properties**: Sums $(f\\pm g)$, scalar multiples $(cf)$, and compositions $(g\\circ f)$ preserve continuity. Polynomials, $e^x$, $\\sin x$, $\\cos x$ are continuous everywhere; $\\tan x$ is discontinuous at $\\cos x = 0$, i.e. $x = (2n+1)\\frac{\\pi}{2}$. Discontinuities occur where **denominator $= 0$**.',
          '**Intermediate Value Theorem (IVT)**: If $f$ is continuous on $[a, b]$ and $k$ lies between $f(a)$ and $f(b)$, there exists $c \\in [a, b]$ such that $f(c) = k$.',
        ],
        table: {
          headers: ['Discontinuity Type', 'Behavior at $x = c$', 'Example'],
          rows: [
            ['Removable', 'Limit exists, but $\\lim_{x\\to c} f(x) \\ne f(c)$', '$\\frac{\\sin x}{x}$ undefined at $x=0$'],
            ['Jump', 'LHL and RHL both exist, but $\\text{LHL} \\ne \\text{RHL}$', 'Step function $\\lfloor x \\rfloor$ at integers'],
            ['Infinite', 'One or both one-sided limits diverge to $\\pm\\infty$', '$1/(x-1)$ at $x=1$'],
          ],
        },
      },
      {
        num: '1.3',
        title: 'Chapter 1 Practice Questions: Limits & Continuity',
        problems: [
          { question: 'Evaluate $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.', 'Factor: $\\frac{x^2 - 4}{x - 2} = \\frac{(x - 2)(x + 2)}{x - 2} = x + 2$ for $x \\ne 2$.', 'Substitute and simplify to obtain the final result: Taking $x \\to 2$ gives $2 + 2 = 4$.'], answer: 'Taking $x \\to 2$ gives $2 + 2 = 4$.' },
          { question: 'Find $\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$.', steps: ['Identify the given limit/continuity problem: Find $\\lim_{x \\to 0} \\frac{\\sin 5x}{3x}$.', 'Rewrite as $\\frac{5}{3} \\cdot \\frac{\\sin 5x}{5x}$.', 'Substitute and simplify to obtain the final result: Since $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$, the limit is $\\frac{5}{3}(1) = \\frac{5}{3}$.'], answer: 'Since $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$, the limit is $\\frac{5}{3}(1) = \\frac{5}{3}$.' },
          { question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sqrt{x^2 + 100} - 10}{x^2}$ by rationalizing the numerator.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 0} \\frac{\\sqrt{x^2 + 100} - 10}{x^2}$ by rationalizing the numerator.', 'Perform the algebraic/calculus simplification:', 'Multiply by $\\frac{\\sqrt{x^2 + 100} + 10}{\\sqrt{x^2 + 100} + 10}$ to get $\\frac{x^2}{x^2(\\sqrt{x^2 + 100} + 10)} = \\frac{1}{\\sqrt{x^2 + 100} + 10} \\to \\frac{1}{20}$.'], answer: 'Multiply by $\\frac{\\sqrt{x^2 + 100} + 10}{\\sqrt{x^2 + 100} + 10}$ to get $\\frac{x^2}{x^2(\\sqrt{x^2 + 100} + 10)} = \\frac{1}{\\sqrt{x^2 + 100} + 10} \\to \\frac{1}{20}$.' },
          { question: 'Use the Sandwich Theorem to prove that $\\lim_{x \\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right) = 0$.', steps: ['Identify the given limit/continuity problem: Use the Sandwich Theorem to prove that $\\lim_{x \\to 0} x^2 \\cos\\left(\\frac{1}{x}\\right) = 0$.', 'Since $-1 \\le \\cos(1/x) \\le 1$, we have $-x^2 \\le x^2 \\cos(1/x) \\le x^2$.', 'Both bounds $\\to 0$ as $x \\to 0$.'], answer: 'By the Sandwich Theorem the limit is $0$.' },
          { question: 'Test continuity of $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3}, & x \\ne 3 \\\\ 6, & x = 3 \\end{cases}$ at $x = 3$.', steps: ['Identify the given limit/continuity problem: Test continuity of $f(x) = \\begin{cases} \\frac{x^2 - 9}{x - 3}, & x \\ne 3 \\\\ 6, & x = 3 \\end{cases}$ at $x = 3$.', 'For $x \\ne 3$, $f(x) = \\frac{(x-3)(x+3)}{x-3} = x + 3 \\to 6$ as $x \\to 3$.', 'Substitute and simplify to obtain the final result: Since $f(3) = 6 = \\lim_{x \\to 3} f(x)$, $f$ is continuous at $x = 3$.'], answer: 'Since $f(3) = 6 = \\lim_{x \\to 3} f(x)$, $f$ is continuous at $x = 3$.' },
          { question: 'Find the value of $k$ so that $f(x) = \\begin{cases} kx^2, & x \\le 2 \\\\ 3, & x > 2 \\end{cases}$ is continuous at $x = 2$.', steps: ['Identify the given limit/continuity problem: Find the value of $k$ so that $f(x) = \\begin{cases} kx^2, & x \\le 2 \\\\ 3, & x > 2 \\end{cases}$ is continuous at $x = 2$.', 'Left limit: $\\lim_{x \\to 2^-} kx^2 = 4k$.', 'Right limit: $\\lim_{x \\to 2^+} 3 = 3$.'], answer: 'Setting $4k = 3$ gives $k = \\frac{3}{4}$.' },
          { question: 'Evaluate $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 1} \\frac{x^3 - 1}{x - 1}$.', 'Factor $x^3 - 1 = (x - 1)(x^2 + x + 1)$.', 'Substitute and simplify to obtain the final result: Canceling $(x - 1)$ leaves $x^2 + x + 1 \\to 1 + 1 + 1 = 3$.'], answer: 'Canceling $(x - 1)$ leaves $x^2 + x + 1 \\to 1 + 1 + 1 = 3$.' },
          { question: 'Find $\\lim_{x \\to -2} \\frac{x + 2}{x^2 - 4}$.', steps: ['Identify the given limit/continuity problem: Find $\\lim_{x \\to -2} \\frac{x + 2}{x^2 - 4}$.', 'Factor $x^2 - 4 = (x - 2)(x + 2)$.', 'Substitute and simplify to obtain the final result: Canceling $(x + 2)$ gives $\\frac{1}{x - 2} \\to \\frac{1}{-2 - 2} = -\\frac{1}{4}$.'], answer: 'Canceling $(x + 2)$ gives $\\frac{1}{x - 2} \\to \\frac{1}{-2 - 2} = -\\frac{1}{4}$.' },
          { question: 'Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.', 'Perform the algebraic/calculus simplification:', 'Multiply top and bottom by $1 + \\cos x$: $\\frac{\\sin^2 x}{x^2(1 + \\cos x)} = \\left(\\frac{\\sin x}{x}\\right)^2 \\frac{1}{1 + \\cos x} \\to 1^2 \\cdot \\frac{1}{2} = \\frac{1}{2}$.'], answer: 'Multiply top and bottom by $1 + \\cos x$: $\\frac{\\sin^2 x}{x^2(1 + \\cos x)} = \\left(\\frac{\\sin x}{x}\\right)^2 \\frac{1}{1 + \\cos x} \\to 1^2 \\cdot \\frac{1}{2} = \\frac{1}{2}$.' },
          { question: 'Find $\\lim_{x \\to 0} \\frac{\\tan 4x}{x}$.', steps: ['Identify the given limit/continuity problem: Find $\\lim_{x \\to 0} \\frac{\\tan 4x}{x}$.', 'Perform the algebraic/calculus simplification:', 'Write $\\frac{\\tan 4x}{x} = 4 \\cdot \\frac{\\sin 4x}{4x} \\cdot \\frac{1}{\\cos 4x} \\to 4 \\cdot 1 \\cdot 1 = 4$.'], answer: 'Write $\\frac{\\tan 4x}{x} = 4 \\cdot \\frac{\\sin 4x}{4x} \\cdot \\frac{1}{\\cos 4x} \\to 4 \\cdot 1 \\cdot 1 = 4$.' },
          { question: 'Evaluate $\\lim_{x \\to \\infty} \\frac{3x^2 + 2x - 1}{5x^2 - x + 4}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to \\infty} \\frac{3x^2 + 2x - 1}{5x^2 - x + 4}$.', 'Perform the algebraic/calculus simplification:', 'Divide numerator and denominator by $x^2$: $\\frac{3 + 2/x - 1/x^2}{5 - 1/x + 4/x^2} \\to \\frac{3}{5}$.'], answer: 'Divide numerator and denominator by $x^2$: $\\frac{3 + 2/x - 1/x^2}{5 - 1/x + 4/x^2} \\to \\frac{3}{5}$.' },
          { question: 'Find $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.', steps: ['Identify the given limit/continuity problem: Find $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.', 'Perform the algebraic/calculus simplification:', 'Rationalize: $\\frac{x^2 + 4x - x^2}{\\sqrt{x^2 + 4x} + x} = \\frac{4}{\\sqrt{1 + 4/x} + 1} \\to \\frac{4}{1 + 1} = 2$.'], answer: 'Rationalize: $\\frac{x^2 + 4x - x^2}{\\sqrt{x^2 + 4x} + x} = \\frac{4}{\\sqrt{1 + 4/x} + 1} \\to \\frac{4}{1 + 1} = 2$.' },
          { question: 'Does $\\lim_{x \\to 0} \\frac{|x|}{x}$ exist? Justify using left-hand and right-hand limits.', steps: ['Identify the given limit/continuity problem: Does $\\lim_{x \\to 0} \\frac{|x|}{x}$ exist? Justify using left-hand and right-hand limits.', 'LHL $= \\lim_{x \\to 0^-} \\frac{-x}{x} = -1$, while RHL $= \\lim_{x \\to 0^+} \\frac{x}{x} = 1$.', 'Substitute and simplify to obtain the final result: Since LHL $\\ne$ RHL, the limit does not exist.'], answer: 'Since LHL $\\ne$ RHL, the limit does not exist.' },
          { question: 'Find the values of $a$ and $b$ such that $f(x) = \\begin{cases} 5, & x \\le 2 \\\\ ax + b, & 2 < x < 10 \\\\ 21, & x \\ge 10 \\end{cases}$ is continuous everywhere.', steps: ['Identify the given limit/continuity problem: Find the values of $a$ and $b$ such that $f(x) = \\begin{cases} 5, & x \\le 2 \\\\ ax + b, & 2 < x < 10 \\\\ 21, & x \\ge 10 \\end{cases}$ is continuous everywhere.', 'Continuity at $x = 2$ gives $2a + b = 5$;', 'at $x = 10$ gives $10a + b = 21$.', 'Subtracting: Compute/simplify: $8a = 16$.', 'This simplifies to $a = 2$.'], answer: '$b = 1$.' },
          { question: 'Identify all points of discontinuity of $f(x) = \\frac{x + 1}{x^2 - 4x + 3}$ and classify them.', steps: ['Identify the given limit/continuity problem: Identify all points of discontinuity of $f(x) = \\frac{x + 1}{x^2 - 4x + 3}$ and classify them.', 'Denominator $x^2 - 4x + 3 = (x - 1)(x - 3) = 0$ at $x = 1$ and $x = 3$.', 'Substitute and simplify to obtain the final result: Both are infinite (non-removable) discontinuities.'], answer: 'Both are infinite (non-removable) discontinuities.' },
          { question: 'Evaluate $\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right)$ using the Squeeze Theorem.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 0} x \\sin\\left(\\frac{1}{x}\\right)$ using the Squeeze Theorem.', 'Perform the algebraic/calculus simplification:', 'Since $-|x| \\le x \\sin(1/x) \\le |x|$ and $\\lim_{x \\to 0} (\\pm |x|) = 0$, the Squeeze Theorem gives limit $0$.'], answer: 'Since $-|x| \\le x \\sin(1/x) \\le |x|$ and $\\lim_{x \\to 0} (\\pm |x|) = 0$, the Squeeze Theorem gives limit $0$.' },
          { question: 'Find $\\lim_{h \\to 0} \\frac{(x + h)^3 - x^3}{h}$.', steps: ['Identify the given limit/continuity problem: Find $\\lim_{h \\to 0} \\frac{(x + h)^3 - x^3}{h}$.', 'Expand $(x+h)^3 - x^3 = 3x^2 h + 3xh^2 + h^3$.', 'Substitute and simplify to obtain the final result: Divide by $h$ to get $3x^2 + 3xh + h^2 \\to 3x^2$.'], answer: 'Divide by $h$ to get $3x^2 + 3xh + h^2 \\to 3x^2$.' },
          { question: 'Evaluate $\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 4} \\frac{\\sqrt{x} - 2}{x - 4}$.', 'Factor $x - 4 = (\\sqrt{x} - 2)(\\sqrt{x} + 2)$.', 'Substitute and simplify to obtain the final result: Canceling $(\\sqrt{x} - 2)$ yields $\\frac{1}{\\sqrt{x} + 2} \\to \\frac{1}{4}$.'], answer: 'Canceling $(\\sqrt{x} - 2)$ yields $\\frac{1}{\\sqrt{x} + 2} \\to \\frac{1}{4}$.' },
          { question: 'Use the Intermediate Value Theorem to show that $x^3 - 4x + 1 = 0$ has at least one root in $[0, 1]$.', steps: ['Identify the given limit/continuity problem: Use the Intermediate Value Theorem to show that $x^3 - 4x + 1 = 0$ has at least one root in $[0, 1]$.', 'Let $f(x) = x^3 - 4x + 1$ (continuous on $[0, 1]$).', 'Substitute and simplify to obtain the final result: Since $f(0) = 1 > 0$ and $f(1) = -2 < 0$, IVT guarantees a root in $(0, 1)$.'], answer: 'Since $f(0) = 1 > 0$ and $f(1) = -2 < 0$, IVT guarantees a root in $(0, 1)$.' },
          { question: 'Evaluate $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$.', steps: ['Identify the given limit/continuity problem: Evaluate $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x}$.', 'Perform the algebraic/calculus simplification:', 'Set $u = 2x$: $\\frac{e^{2x} - 1}{x} = 2 \\cdot \\frac{e^u - 1}{u} \\to 2(1) = 2$.'], answer: 'Set $u = 2x$: $\\frac{e^{2x} - 1}{x} = 2 \\cdot \\frac{e^u - 1}{u} \\to 2(1) = 2$.' },
        ],
      },
    ],
    graphPreset: {
      label: 'Plot f(x) = sin(x)/x near 0',
      expr: 'sin(x)/x',
    },
  },

  'm1-derivatives': {
    id: 'm1-derivatives',
    moduleId: 1,
    title: 'Derivatives, Chain Rule & Implicit Differentiation',
    summary:
      'Instantaneous rates of change, derivative as a function, higher-order derivatives, composite differentiation via the Chain Rule, and differentiating implicit curves.',
    subtopics: [
      'Derivative Definition & Rates of Change',
      'Higher-Order Derivatives',
      'Chain Rule',
      'Implicit Differentiation',
      'Logarithmic Differentiation',
    ],
    keyTakeaways: [
      'The derivative $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ gives both the instantaneous rate of change and tangent slope.',
      'Chain rule: $\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$ differentiates outside-in.',
      'In implicit differentiation of $F(x, y) = c$, apply $\\frac{d}{dx}[g(y)] = g\'(y)\\frac{dy}{dx}$ and isolate $\\frac{dy}{dx}$.',
    ],
    sections: [
      {
        num: '01',
        title: 'First Principle, Standard Derivatives & Differentiation Rules',
        bullets: [
          '**First Principle & Alternative Form**: $f\'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h} = \\lim_{z\\to a}\\frac{f(z)-f(a)}{z-a}$ (gives curve slope, tangent slope, and instantaneous rate of change at $x=a$).',
          '**Basic Rules**: Constant $\\frac{d}{dx}(c) = 0$; Identity $\\frac{d}{dx}(x) = 1$; Power $\\frac{d}{dx}(x^n) = nx^{n-1}$; Sum/Diff $(u\\pm v)\' = u\' \\pm v\'$; Scalar $(ku)\' = k u\'$.',
          '**Product & Quotient Rules**: $(uv)\' = u v\' + v u\'$; $\\left(\\frac{u}{v}\\right)\' = \\frac{v u\' - u v\'}{v^2}$ ($v \\ne 0$).',
          '**Chain Rule & Rectilinear Motion**: $\\frac{dy}{dx} = \\frac{dy}{dt}\\cdot\\frac{dt}{dx}$; velocity $v(t) = s\'(t)$ and acceleration $a(t) = s\'\'(t)$.',
        ],
        formula:
          'f\'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}, \\qquad \\frac{d}{dx}[f(g(x))] = f\'(g(x)) \\cdot g\'(x)',
        table: {
          headers: ['Function', 'Derivative', 'Trig Function', 'Derivative'],
          rows: [
            ['$x^n$', '$n x^{n-1}$', '$\\sin x$', '$\\cos x$'],
            ['$\\sqrt{x}$', '$\\frac{1}{2\\sqrt{x}}$', '$\\cos x$', '$-\\sin x$'],
            ['$e^x$', '$e^x$', '$\\tan x$', '$\\sec^2 x$'],
            ['$\\log x$', '$\\frac{1}{x}$', '$\\csc x$', '$-\\csc x \\cot x$'],
            ['$a^x$', '$a^x \\log a$', '$\\sec x$', '$\\sec x \\tan x$'],
            ['$c$ (constant)', '$0$', '$\\cot x$', '$-\\csc^2 x$'],
          ],
        },
      },
      {
        num: '02',
        title: 'Implicit & Logarithmic Differentiation',
        bullets: [
          '**Implicit Method**: Differentiate $F(x, y) = 0$ wrt $x$, multiplying any $y$-derivative by $\\frac{dy}{dx}$ (shortcut: $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$).',
          '**Logarithmic Trick**: For $y = [u(x)]^{v(x)}$, take $\\ln y = v(x)\\ln u(x)$ before differentiating.',
        ],
        workedExample: {
          problem: 'Find $\\frac{dy}{dx}$ for the Folium of Descartes $x^3 + y^3 - 9xy = 0$ at $(2, 4)$.',
          steps: [
            'Differentiate wrt $x$: $3x^2 + 3y^2 \\frac{dy}{dx} - 9\\left(y + x\\frac{dy}{dx}\\right) = 0$.',
            'Isolate $\\frac{dy}{dx} = \\frac{3y - x^2}{y^2 - 3x}$; at $(2, 4)$, $\\frac{12 - 4}{16 - 6} = \\frac{4}{5}$.',
          ],
          answer: '$\\frac{dy}{dx} = \\frac{3y - x^2}{y^2 - 3x}$, and at $(2,4)$ the slope is $\\frac{4}{5}$.',
        },
      },
      {
        num: '1.6',
        title: 'Chapter 1 Practice Questions: Derivatives & Implicit Differentiation',
        problems: [
          { question: 'Using the first principle, find the derivative of $f(x) = \\sqrt{x}$ for $x > 0$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Using the first principle, find the derivative of $f(x) = \\sqrt{x}$ for $x > 0$.', 'Perform the algebraic/calculus simplification:', '$f\'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{x+h} - \\sqrt{x}}{h} = \\lim_{h \\to 0} \\frac{h}{h(\\sqrt{x+h} + \\sqrt{x})} = \\frac{1}{2\\sqrt{x}}$.'], answer: '$f\'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{x+h} - \\sqrt{x}}{h} = \\lim_{h \\to 0} \\frac{h}{h(\\sqrt{x+h} + \\sqrt{x})} = \\frac{1}{2\\sqrt{x}}$.' },
          { question: 'Differentiate $y = \\ln(\\sec x + \\tan x)$ with respect to $x$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Differentiate $y = \\ln(\\sec x + \\tan x)$ with respect to $x$.', 'Perform the algebraic/calculus simplification:', '$\\frac{dy}{dx} = \\frac{\\sec x \\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$.'], answer: '$\\frac{dy}{dx} = \\frac{\\sec x \\tan x + \\sec^2 x}{\\sec x + \\tan x} = \\frac{\\sec x(\\tan x + \\sec x)}{\\sec x + \\tan x} = \\sec x$.' },
          { question: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^{\\sin x}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $y = x^{\\sin x}$.', 'Take $\\ln y = \\sin x \\ln x$.', 'Differentiate: $\\frac{y\'}{y} = \\cos x \\ln x + \\frac{\\sin x}{x}$.'], answer: '$y\' = x^{\\sin x}\\left(\\cos x \\ln x + \\frac{\\sin x}{x}\\right)$.' },
          { question: 'Find $\\frac{dy}{dx}$ if $x^3 + y^3 = 6xy$ at the point $(3, 3)$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ if $x^3 + y^3 = 6xy$ at the point $(3, 3)$.', 'Differentiate: $3x^2 + 3y^2 y\' = 6y + 6xy\'$.', 'At $(3,3)$: Compute/simplify: $27 + 27y\' = 18 + 18y\'$.', 'This simplifies to $9y\' = -9$.'], answer: 'This simplifies to $y\' = -1$.' },
          { question: 'Show that $f(x) = |x - 2|$ is continuous at $x = 2$ but not differentiable at $x = 2$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Show that $f(x) = |x - 2|$ is continuous at $x = 2$ but not differentiable at $x = 2$.', 'At $x = 2$, $f(2) = 0 = \\lim_{x \\to 2} |x - 2|$ (continuous).', 'LHD $= -1$ and RHD $= +1$.'], answer: '$f\'(2)$ does not exist.' },
          { question: 'Using the definition of derivative, find $f\'(x)$ for $f(x) = \\frac{1}{x}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Using the definition of derivative, find $f\'(x)$ for $f(x) = \\frac{1}{x}$.', 'Perform the algebraic/calculus simplification:', '$f\'(x) = \\lim_{h \\to 0} \\frac{\\frac{1}{x+h} - \\frac{1}{x}}{h} = \\lim_{h \\to 0} \\frac{-h}{hx(x+h)} = -\\frac{1}{x^2}$.'], answer: '$f\'(x) = \\lim_{h \\to 0} \\frac{\\frac{1}{x+h} - \\frac{1}{x}}{h} = \\lim_{h \\to 0} \\frac{-h}{hx(x+h)} = -\\frac{1}{x^2}$.' },
          { question: 'Find $\\frac{dy}{dx}$ for $y = e^{x^2} \\cos(3x)$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ for $y = e^{x^2} \\cos(3x)$.', 'Perform the algebraic/calculus simplification:', 'By Product & Chain Rule: $y\' = 2x e^{x^2}\\cos(3x) - 3e^{x^2}\\sin(3x)$.'], answer: 'By Product & Chain Rule: $y\' = 2x e^{x^2}\\cos(3x) - 3e^{x^2}\\sin(3x)$.' },
          { question: 'Differentiate $y = \\frac{x^2 + 1}{\\sqrt{x^3 - 1}}$ using the quotient and chain rules.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Differentiate $y = \\frac{x^2 + 1}{\\sqrt{x^3 - 1}}$ using the quotient and chain rules.', 'Perform the algebraic/calculus simplification:', 'Quotient Rule: $y\' = \\frac{2x\\sqrt{x^3 - 1} - (x^2 + 1)\\frac{3x^2}{2\\sqrt{x^3 - 1}}}{x^3 - 1} = \\frac{x^4 - 3x^2 - 4x}{2(x^3 - 1)^{3/2}}$.'], answer: 'Quotient Rule: $y\' = \\frac{2x\\sqrt{x^3 - 1} - (x^2 + 1)\\frac{3x^2}{2\\sqrt{x^3 - 1}}}{x^3 - 1} = \\frac{x^4 - 3x^2 - 4x}{2(x^3 - 1)^{3/2}}$.' },
          { question: 'Find $\\frac{dy}{dx}$ for $y = \\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right)$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ for $y = \\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right)$.', 'Let $x = \\tan\\theta$;', 'then $\\frac{2x}{1-x^2} = \\tan(2\\theta)$.'], answer: '$y = 2\\theta = 2\\tan^{-1} x$ and $y\' = \\frac{2}{1 + x^2}$.' },
          { question: 'Find $\\frac{dy}{dx}$ if $\\sin(xy) + x^2 = y^2$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ if $\\sin(xy) + x^2 = y^2$.', 'Differentiate: Compute/simplify: $\\cos(xy)(y + xy\') + 2x = 2yy\'$.', 'Substitute and simplify to obtain the final result: This simplifies to $y\' = \\frac{y\\cos(xy) + 2x}{2y - x\\cos(xy)}$.'], answer: 'This simplifies to $y\' = \\frac{y\\cos(xy) + 2x}{2y - x\\cos(xy)}$.' },
          { question: 'Use logarithmic differentiation to differentiate $y = \\frac{(x+1)^3 \\sqrt{x-2}}{(x^2+4)^2}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Use logarithmic differentiation to differentiate $y = \\frac{(x+1)^3 \\sqrt{x-2}}{(x^2+4)^2}$.', '$\\ln y = 3\\ln(x+1) + \\frac{1}{2}\\ln(x-2) - 2\\ln(x^2+4)$.', 'Substitute and simplify to obtain the final result: $y\' = y\\left(\\frac{3}{x+1} + \\frac{1}{2(x-2)} - \\frac{4x}{x^2+4}\\right)$.'], answer: '$y\' = y\\left(\\frac{3}{x+1} + \\frac{1}{2(x-2)} - \\frac{4x}{x^2+4}\\right)$.' },
          { question: 'Find $\\frac{d^2y}{dx^2}$ for $y = x e^{-x}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{d^2y}{dx^2}$ for $y = x e^{-x}$.', '$y\' = (1 - x)e^{-x}$;', 'Substitute and simplify to obtain the final result: differentiating again gives $y\'\' = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$.'], answer: 'differentiating again gives $y\'\' = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$.' },
          { question: 'If $y = (\\sin x)^{\\cos x}$, find $\\frac{dy}{dx}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: If $y = (\\sin x)^{\\cos x}$, find $\\frac{dy}{dx}$.', 'Compute/simplify: $\\ln y = \\cos x \\ln(\\sin x)$.', 'Substitute and simplify to obtain the final result: This simplifies to $y\' = (\\sin x)^{\\cos x}\\left(-\\sin x \\ln(\\sin x) + \\frac{\\cos^2 x}{\\sin x}\\right)$.'], answer: 'This simplifies to $y\' = (\\sin x)^{\\cos x}\\left(-\\sin x \\ln(\\sin x) + \\frac{\\cos^2 x}{\\sin x}\\right)$.' },
          { question: 'Differentiate $y = \\ln\\left(\\frac{1 + \\sin x}{1 - \\sin x}\\right)$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Differentiate $y = \\ln\\left(\\frac{1 + \\sin x}{1 - \\sin x}\\right)$.', 'Write $y = \\ln(1 + \\sin x) - \\ln(1 - \\sin x)$.', 'Substitute and simplify to obtain the final result: $y\' = \\frac{\\cos x}{1 + \\sin x} + \\frac{\\cos x}{1 - \\sin x} = \\frac{2\\cos x}{\\cos^2 x} = 2\\sec x$.'], answer: '$y\' = \\frac{\\cos x}{1 + \\sin x} + \\frac{\\cos x}{1 - \\sin x} = \\frac{2\\cos x}{\\cos^2 x} = 2\\sec x$.' },
          { question: 'Find $\\frac{dy}{dx}$ for $x^{2/3} + y^{2/3} = a^{2/3}$ implicitly.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ for $x^{2/3} + y^{2/3} = a^{2/3}$ implicitly.', 'Compute/simplify: $\\frac{2}{3}x^{-1/3} + \\frac{2}{3}y^{-1/3} y\' = 0$.', 'Substitute and simplify to obtain the final result: This simplifies to $\\frac{dy}{dx} = -\\left(\\frac{y}{x}\\right)^{1/3}$.'], answer: 'This simplifies to $\\frac{dy}{dx} = -\\left(\\frac{y}{x}\\right)^{1/3}$.' },
          { question: 'Find $f\'(0)$ if $f(x) = \\begin{cases} x^2 \\sin(1/x), & x \\ne 0 \\\\ 0, & x = 0 \\end{cases}$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $f\'(0)$ if $f(x) = \\begin{cases} x^2 \\sin(1/x), & x \\ne 0 \\\\ 0, & x = 0 \\end{cases}$.', 'Perform the algebraic/calculus simplification:', '$f\'(0) = \\lim_{h \\to 0} \\frac{h^2 \\sin(1/h) - 0}{h} = \\lim_{h \\to 0} h \\sin(1/h) = 0$ by the Squeeze Theorem.'], answer: '$f\'(0) = \\lim_{h \\to 0} \\frac{h^2 \\sin(1/h) - 0}{h} = \\lim_{h \\to 0} h \\sin(1/h) = 0$ by the Squeeze Theorem.' },
          { question: 'Differentiate $y = \\sec^{-1}(2x^2 - 1)$ with respect to $x$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Differentiate $y = \\sec^{-1}(2x^2 - 1)$ with respect to $x$.', 'Let $x = \\cos\\theta$.', '$2x^2 - 1 = \\cos(2\\theta)$ and $y = 2\\cos^{-1} x$.'], answer: '$y\' = -\\frac{2}{\\sqrt{1 - x^2}}$.' },
          { question: 'Find $\\frac{dy}{dx}$ when $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find $\\frac{dy}{dx}$ when $x = a(\\theta - \\sin\\theta)$ and $y = a(1 - \\cos\\theta)$.', '$\\frac{dx}{d\\theta} = a(1 - \\cos\\theta)$, $\\frac{dy}{d\\theta} = a\\sin\\theta$.', 'Substitute and simplify to obtain the final result: $\\frac{dy}{dx} = \\frac{\\sin\\theta}{1 - \\cos\\theta} = \\cot\\left(\\frac{\\theta}{2}\\right)$.'], answer: '$\\frac{dy}{dx} = \\frac{\\sin\\theta}{1 - \\cos\\theta} = \\cot\\left(\\frac{\\theta}{2}\\right)$.' },
          { question: 'If $e^y(x + 1) = 1$, show that $\\frac{d^2y}{dx^2} = \\left(\\frac{dy}{dx}\\right)^2$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: If $e^y(x + 1) = 1$, show that $\\frac{d^2y}{dx^2} = \\left(\\frac{dy}{dx}\\right)^2$.', 'From $e^y = (x + 1)^{-1}$, $y = -\\ln(x + 1)$.', 'Substitute and simplify to obtain the final result: $y\' = -\\frac{1}{x+1}$ and $y\'\' = \\frac{1}{(x+1)^2} = (y\')^2$.'], answer: '$y\' = -\\frac{1}{x+1}$ and $y\'\' = \\frac{1}{(x+1)^2} = (y\')^2$.' },
          { question: 'Find the values of $a$ and $b$ so that $f(x) = \\begin{cases} x^2, & x \\le 1 \\\\ ax + b, & x > 1 \\end{cases}$ is differentiable at $x = 1$.', steps: ['Identify the function/relation and choose the appropriate differentiation rule: Find the values of $a$ and $b$ so that $f(x) = \\begin{cases} x^2, & x \\le 1 \\\\ ax + b, & x > 1 \\end{cases}$ is differentiable at $x = 1$.', 'Continuity at $1$: $a + b = 1$.', 'Differentiability at $1$: LHD $= 2(1) = 2 =$ RHD $= a$.'], answer: '$a = 2, b = -1$.' },
        ],
      },
    ],
    graphPreset: {
      label: 'Explore f(x) = x^3 - 3*x and f\'(x)',
      expr: 'x^3 - 3*x',
    },
  },

  'm1-applications': {
    id: 'm1-applications',
    moduleId: 1,
    title: 'Tangents, Normals, Linearization & Concavity',
    summary:
      'Constructing tangent and normal lines, approximating nonlinear functions using linearization and differentials, and analyzing curve shapes with concavity.',
    subtopics: [
      'Tangent & Normal Equations',
      'Linearization L(x) & Differentials',
      'Concavity (Up / Down)',
      'Second Derivative Test & Inflection Points',
    ],
    keyTakeaways: [
      'Tangent slope at $(a, f(a))$ is $m = f\'(a)$; normal slope is $-1/f\'(a)$ (for $f\'(a) \\ne 0$).',
      'Linearization $L(x) = f(a) + f\'(a)(x - a)$ gives rapid accurate estimates near $x = a$.',
      '$f\'\'(x) > 0$ implies concave up ($\\smile$); $f\'\'(x) < 0$ implies concave down ($\\frown$).',
    ],
    sections: [
      {
        num: '01',
        title: 'Tangents, Normals & Linearization',
        paragraphs: [
          'The tangent line to $y = f(x)$ at $(a, f(a))$ is the best linear approximation to the curve near $a$. The differential $dy = f\'(x)\\,dx$ estimates the change $\\Delta y \\approx dy$ for small $dx = \\Delta x$.',
        ],
        formula:
          '\\text{Tangent: } y - f(a) = f\'(a)(x - a), \\qquad \\text{Normal: } y - f(a) = -\\frac{1}{f\'(a)}(x - a)',
        workedExample: {
          problem: 'Find the linearization of $f(x) = \\sqrt{1 + x}$ at $a = 0$ and approximate $\\sqrt{1.06}$.',
          steps: [
            '$f(0) = \\sqrt{1} = 1$.',
            '$f\'(x) = \\frac{1}{2\\sqrt{1+x}}$, so $f\'(0) = \\frac{1}{2}$.',
            'Linearization: $L(x) = 1 + \\frac{1}{2}x$.',
            'At $x = 0.06$: $\\sqrt{1.06} \\approx L(0.06) = 1 + 0.5(0.06) = 1.03$.',
          ],
          answer: '$L(x) = 1 + \\frac{x}{2}$, and $\\sqrt{1.06} \\approx 1.03$.',
        },
      },
      {
        num: '02',
        title: 'Concavity & Points of Inflection',
        paragraphs: [
          'Concavity describes how the derivative $f\'(x)$ changes. A point where $f$ is continuous and changes concavity (from up to down or vice versa) is a **point of inflection**.',
        ],
        keyIdea:
          'Solve $f\'\'(x) = 0$ (or where $f\'\'$ fails to exist) and verify that $f\'\'(x)$ changes sign across the point before calling it an inflection point.',
        workedExample: {
          problem: 'Find intervals of concavity and inflection points of $f(x) = x^4 - 4x^3 + 10$.',
          steps: [
            '$f\'(x) = 4x^3 - 12x^2$, and $f\'\'(x) = 12x^2 - 24x = 12x(x - 2)$.',
            'Set $f\'\'(x) = 0 \\implies x = 0, 2$.',
            'Test signs: on $(-\\infty, 0)$, $f\'\' > 0$ (concave up); on $(0, 2)$, $f\'\' < 0$ (concave down); on $(2, \\infty)$, $f\'\' > 0$ (concave up).',
          ],
          answer: 'Concave up on $(-\\infty, 0) \\cup (2, \\infty)$; concave down on $(0, 2)$; inflection points at $(0, 10)$ and $(2, -6)$.',
        },
      },
      {
        num: '1.9',
        title: 'Chapter 1 Practice Questions: Tangents, Linearization & Concavity',
        problems: [
          { question: 'Find the equations of the tangent and normal to the curve $y = x^3 - 3x + 2$ at $(2, 4)$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the equations of the tangent and normal to the curve $y = x^3 - 3x + 2$ at $(2, 4)$.', '$y\' = 3x^2 - 3$;', 'at $x = 2$, $m = 9$.', 'Tangent: Compute/simplify: $y - 4 = 9(x - 2)$.', 'This simplifies to $y = 9x - 14$.'], answer: 'Normal: $y - 4 = -\\frac{1}{9}(x - 2)$.' },
          { question: 'Find the linearization $L(x)$ of $f(x) = \\sqrt{1 + x}$ at $x = 0$ and use it to approximate $\\sqrt{1.04}$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the linearization $L(x)$ of $f(x) = \\sqrt{1 + x}$ at $x = 0$ and use it to approximate $\\sqrt{1.04}$.', '$f(0) = 1$, $f\'(x) = \\frac{1}{2\\sqrt{1+x}} \\Rightarrow f\'(0) = \\frac{1}{2}$.', 'Substitute and simplify to obtain the final result: Thus $L(x) = 1 + \\frac{x}{2}$, and $\\sqrt{1.04} \\approx L(0.04) = 1.02$.'], answer: 'Thus $L(x) = 1 + \\frac{x}{2}$, and $\\sqrt{1.04} \\approx L(0.04) = 1.02$.' },
          { question: 'Determine the intervals where $f(x) = x^4 - 4x^3 + 10$ is concave up, concave down, and locate its points of inflection.', steps: ['State the given curve/function and the geometric or approximation formula required: Determine the intervals where $f(x) = x^4 - 4x^3 + 10$ is concave up, concave down, and locate its points of inflection.', '$f\'\'(x) = 12x^2 - 24x = 12x(x - 2)$.', 'Concave up on $(-\\infty, 0) \\cup (2, \\infty)$, concave down on $(0, 2)$.'], answer: 'Inflection points at $x = 0, 2$.' },
          { question: 'Find the tangent line to the curve $x^2 + xy + y^2 = 7$ at $(1, 2)$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the tangent line to the curve $x^2 + xy + y^2 = 7$ at $(1, 2)$.', 'Differentiate: $2x + y + xy\' + 2yy\' = 0$.', 'At $(1, 2)$: Compute/simplify: $4 + 5y\' = 0$.', 'This simplifies to $y\' = -\\frac{4}{5}$.'], answer: 'Tangent: $y - 2 = -\\frac{4}{5}(x - 1)$.' },
          { question: 'Find the points on the curve $y = x^3 - 3x^2 - 9x + 5$ where the tangent is horizontal.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the points on the curve $y = x^3 - 3x^2 - 9x + 5$ where the tangent is horizontal.', 'Set $y\' = 3x^2 - 6x - 9 = 3(x - 3)(x + 1) = 0 \\Rightarrow x = 3, -1$.', 'Substitute and simplify to obtain the final result: Points: $(3, -22)$ and $(-1, 10)$.'], answer: 'Points: $(3, -22)$ and $(-1, 10)$.' },
          { question: 'Find the linearization of $f(x) = \\cos x$ at $x = \\frac{\\pi}{2}$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the linearization of $f(x) = \\cos x$ at $x = \\frac{\\pi}{2}$.', '$f(\\pi/2) = 0$ and $f\'(\\pi/2) = -\\sin(\\pi/2) = -1$.', 'Substitute and simplify to obtain the final result: Linearization: $L(x) = -\\left(x - \\frac{\\pi}{2}\\right)$.'], answer: 'Linearization: $L(x) = -\\left(x - \\frac{\\pi}{2}\\right)$.' },
          { question: 'Approximate $(1.02)^5$ using linear approximation at $x = 1$.', steps: ['State the given curve/function and the geometric or approximation formula required: Approximate $(1.02)^5$ using linear approximation at $x = 1$.', 'Let $f(x) = x^5$ at $x = 1$: $L(x) = 1 + 5(x - 1)$.', 'Substitute and simplify to obtain the final result: Thus $(1.02)^5 \\approx 1 + 5(0.02) = 1.10$.'], answer: 'Thus $(1.02)^5 \\approx 1 + 5(0.02) = 1.10$.' },
          { question: 'Find the intervals of increase and decrease for $f(x) = 2x^3 - 9x^2 + 12x + 1$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the intervals of increase and decrease for $f(x) = 2x^3 - 9x^2 + 12x + 1$.', '$f\'(x) = 6x^2 - 18x + 12 = 6(x - 1)(x - 2)$.', 'Increasing on $(-\\infty, 1) \\cup (2, \\infty)$;'], answer: 'decreasing on $(1, 2)$.' },
          { question: 'Locate all local extrema and inflection points of $f(x) = x^3 - 6x^2 + 9x + 1$.', steps: ['State the given curve/function and the geometric or approximation formula required: Locate all local extrema and inflection points of $f(x) = x^3 - 6x^2 + 9x + 1$.', '$f\'(x) = 3(x-1)(x-3)$ gives local max $(1, 5)$ and local min $(3, 1)$.', 'Substitute and simplify to obtain the final result: $f\'\'(x) = 6x - 12 = 0$ gives inflection point $(2, 3)$.'], answer: '$f\'\'(x) = 6x - 12 = 0$ gives inflection point $(2, 3)$.' },
          { question: 'Find the equation of the normal to $y = e^{2x}$ at $x = 0$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the equation of the normal to $y = e^{2x}$ at $x = 0$.', 'At $x = 0$, $y = 1$ and $y\' = 2e^0 = 2$.', 'Normal slope is $-\\frac{1}{2}$.'], answer: 'Normal line is $y - 1 = -\\frac{1}{2}x$.' },
          { question: 'Determine the concavity and inflection points of $f(x) = x e^{-x}$.', steps: ['State the given curve/function and the geometric or approximation formula required: Determine the concavity and inflection points of $f(x) = x e^{-x}$.', '$f\'(x) = (1 - x)e^{-x}$ and $f\'\'(x) = (x - 2)e^{-x}$.', 'Concave down on $(-\\infty, 2)$, concave up on $(2, \\infty)$;'], answer: 'inflection at $(2, 2e^{-2})$.' },
          { question: 'Use differentials to estimate the change in area $A = \\pi r^2$ when $r$ increases from $10$ to $10.05$.', steps: ['State the given curve/function and the geometric or approximation formula required: Use differentials to estimate the change in area $A = \\pi r^2$ when $r$ increases from $10$ to $10.05$.', 'Perform the algebraic/calculus simplification:', '$dA = 2\\pi r\\,dr = 2\\pi(10)(0.05) = \\pi \\approx 3.1416$.'], answer: '$dA = 2\\pi r\\,dr = 2\\pi(10)(0.05) = \\pi \\approx 3.1416$.' },
          { question: 'Find the linearization of $f(x) = \\ln(1 + x)$ at $x = 0$ and approximate $\\ln(1.03)$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the linearization of $f(x) = \\ln(1 + x)$ at $x = 0$ and approximate $\\ln(1.03)$.', '$f(0) = 0, f\'(0) = 1$.', '$L(x) = x$.'], answer: '$\\ln(1.03) \\approx 0.03$.' },
          { question: 'Find the angle at which the curve $y = x^2$ intersects $y = \\sqrt{x}$ at $(1, 1)$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the angle at which the curve $y = x^2$ intersects $y = \\sqrt{x}$ at $(1, 1)$.', 'At $(1, 1)$, $m_1 = 2(1) = 2$ and $m_2 = \\frac{1}{2\\sqrt{1}} = \\frac{1}{2}$.', 'Compute/simplify: $\\tan\\theta = \\left|\\frac{2 - 1/2}{1 + 1}\\right| = \\frac{3}{4}$.'], answer: 'This simplifies to $\\theta = \\tan^{-1}(3/4)$.' },
          { question: 'Show that $f(x) = x + \\sin x$ is everywhere increasing on $(-\\infty, \\infty)$.', steps: ['State the given curve/function and the geometric or approximation formula required: Show that $f(x) = x + \\sin x$ is everywhere increasing on $(-\\infty, \\infty)$.', '$f\'(x) = 1 + \\cos x \\ge 0$ everywhere and equals $0$ only at isolated points.', 'Substitute and simplify to obtain the final result: $f$ is strictly increasing on $\\mathbb{R}$.'], answer: '$f$ is strictly increasing on $\\mathbb{R}$.' },
          { question: 'Find the inflection points of $f(x) = \\sin x + \\cos x$ on $[0, 2\\pi]$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the inflection points of $f(x) = \\sin x + \\cos x$ on $[0, 2\\pi]$.', 'Perform the algebraic/calculus simplification:', '$f\'\'(x) = -\\sin x - \\cos x = 0 \\Rightarrow \\tan x = -1 \\Rightarrow x = \\frac{3\\pi}{4}, \\frac{7\\pi}{4}$, where $f\'\'$ changes sign.'], answer: '$f\'\'(x) = -\\sin x - \\cos x = 0 \\Rightarrow \\tan x = -1 \\Rightarrow x = \\frac{3\\pi}{4}, \\frac{7\\pi}{4}$, where $f\'\'$ changes sign.' },
          { question: 'Find the tangent and normal to the parametric curve $x = t^2, y = t^3 - 3t$ at $t = 2$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the tangent and normal to the parametric curve $x = t^2, y = t^3 - 3t$ at $t = 2$.', 'At $t = 2$: $(x, y) = (4, 2)$ and $\\frac{dy}{dx} = \\frac{3t^2 - 3}{2t} = \\frac{9}{4}$.', 'Tangent: $y - 2 = \\frac{9}{4}(x - 4)$;'], answer: 'Normal: $y - 2 = -\\frac{4}{9}(x - 4)$.' },
          { question: 'If the radius of a sphere is measured as $5\\text{ cm}$ with error $\\pm 0.02\\text{ cm}$, estimate the percentage error in its volume.', steps: ['State the given curve/function and the geometric or approximation formula required: If the radius of a sphere is measured as $5\\text{ cm}$ with error $\\pm 0.02\\text{ cm}$, estimate the percentage error in its volume.', 'Perform the algebraic/calculus simplification:', '$\\frac{dV}{V} = 3\\frac{dr}{r} = 3\\left(\\frac{\\pm 0.02}{5}\\right) = \\pm 0.012 = \\pm 1.2\\%$.'], answer: '$\\frac{dV}{V} = 3\\frac{dr}{r} = 3\\left(\\frac{\\pm 0.02}{5}\\right) = \\pm 0.012 = \\pm 1.2\\%$.' },
          { question: 'Find the intervals of concavity for $f(x) = \\frac{x}{x^2 + 1}$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the intervals of concavity for $f(x) = \\frac{x}{x^2 + 1}$.', '$f\'\'(x) = \\frac{2x(x^2 - 3)}{(x^2 + 1)^3}$.', 'Inflection points at $x = -\\sqrt{3}, 0, \\sqrt{3}$;'], answer: 'concave up on $(-\\sqrt{3}, 0) \\cup (\\sqrt{3}, \\infty)$.' },
          { question: 'Find the linearization of $f(x) = \\tan x$ at $x = \\frac{\\pi}{4}$.', steps: ['State the given curve/function and the geometric or approximation formula required: Find the linearization of $f(x) = \\tan x$ at $x = \\frac{\\pi}{4}$.', '$f(\\pi/4) = 1$ and $f\'(\\pi/4) = \\sec^2(\\pi/4) = 2$.', 'Substitute and simplify to obtain the final result: Thus $L(x) = 1 + 2\\left(x - \\frac{\\pi}{4}\\right)$.'], answer: 'Thus $L(x) = 1 + 2\\left(x - \\frac{\\pi}{4}\\right)$.' },
        ],
      },
    ],
    graphPreset: {
      label: 'Visualize concavity on x^4 - 4*x^3',
      expr: 'x^4 - 4*x^3',
    },
  },

  'm2-multivariable': {
    id: 'm2-multivariable',
    moduleId: 2,
    title: 'Functions of Several Variables, Disks & Level Curves',
    summary:
      'Short notes on functions of two and n variables, domain & range rules, 3D surfaces, open/punctured disks D(P,r) & D*(P,r), and level curve contours.',
    subtopics: [
      'Functions of Two & n Variables',
      'Domain & Range Restrictions',
      'Open Disk D(P, r) & Punctured Disk D*(P, r)',
      'Level Curves f(x, y) = c',
    ],
    keyTakeaways: [
      'A real-valued function $w = f(x_1, \\dots, x_n)$ maps each $n$-tuple in $D \\subseteq \\mathbb{R}^n$ to a unique real number.',
      'Check domains using 3 rules: denominators $\\ne 0$, even roots $\\ge 0$, and logarithms $> 0$.',
      'Punctured disk $D^*(P, r)$ removes center $P$ from $D(P, r)$ so limits depend on nearby behavior, not $f(a,b)$.',
      'Level curves $f(x, y) = c$ for distinct $c_1 \\ne c_2$ never intersect; closely packed curves indicate steep slope.',
    ],
    sections: [
      {
        num: '01',
        title: 'Functions of Several Variables, Domain & Range',
        bullets: [
          '**General Definition**: For $D \\subseteq \\mathbb{R}^n$, $w = f(x_1, \\dots, x_n)$ has **independent variables** $x_1, \\dots, x_n$ and **dependent variable** $w$.',
          '**Two Variables**: $z = f(x, y)$ maps points $(x, y) \\in D \\subseteq \\mathbb{R}^2$ to heights $z$, forming a surface in $\\mathbb{R}^3$ (e.g. $z = e^{-(x^2+y^2)}$).',
          '**Quick Domain Checks**: Keep denominators non-zero, expressions inside $\\sqrt{\\cdot}$ non-negative, and $\\ln(\\cdot)$ arguments strictly positive.',
        ],
        workedExample: {
          problem: 'Find the domain and range of $f(x, y) = \\sqrt{9 - x^2 - y^2}$.',
          steps: [
            'Require $9 - x^2 - y^2 \\ge 0 \\implies x^2 + y^2 \\le 9$ (closed disk of radius $3$ centered at $(0, 0)$).',
            'Since $0 \\le 9 - x^2 - y^2 \\le 9$, taking square roots gives $0 \\le z \\le 3$.',
          ],
          answer: 'Domain: $\\{(x, y) \\in \\mathbb{R}^2 : x^2 + y^2 \\le 9\\}$; Range: $[0, 3]$.',
        },
      },
      {
        num: '02',
        title: 'Open Disks, Punctured Disks & Level Curves',
        paragraphs: [
          'To formalize 2D limits around $P = (a, b)$, use neighborhoods called the **open disk** $D(P, r)$ and **punctured disk** $D^*(P, r)$. Setting $f(x, y) = c$ produces 2D **level curves** (contours).',
        ],
        formula:
          'D(P, r) = \\{(x, y) \\in \\mathbb{R}^2 \\mid (x-a)^2 + (y-b)^2 < r^2\\}, \\qquad D^*(P, r) = \\{(x, y) \\in \\mathbb{R}^2 \\mid 0 < (x-a)^2 + (y-b)^2 < r^2\\}',
        keyIdea:
          'For $f(x, y) = x^2 + y^2$, level curves ($c > 0$) are concentric circles of radius $\\sqrt{c}$; for $f(x, y) = y^2 - x^2$, they are hyperbolas.',
      },
      {
        num: '2.3',
        title: 'Chapter 2 Practice Questions: Several Variables, Disks & Level Curves',
        problems: [
          { question: 'Find and sketch the domain of $f(x, y) = \\ln(9 - x^2 - y^2)$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find and sketch the domain of $f(x, y) = \\ln(9 - x^2 - y^2)$.', 'Perform the algebraic/calculus simplification:', 'Requires $9 - x^2 - y^2 > 0 \\Rightarrow x^2 + y^2 < 9$, the open disk of radius $3$ centered at $(0, 0)$.'], answer: 'Requires $9 - x^2 - y^2 > 0 \\Rightarrow x^2 + y^2 < 9$, the open disk of radius $3$ centered at $(0, 0)$.' },
          { question: 'Find the domain and range of $g(x, y) = \\frac{\\sqrt{y - x^2}}{x}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain and range of $g(x, y) = \\frac{\\sqrt{y - x^2}}{x}$.', 'Domain: $y \\ge x^2$ and $x \\ne 0$.', 'Substitute and simplify to obtain the final result: Since $y - x^2 \\ge 0$ and $x$ takes any nonzero sign, Range is $(-\\infty, \\infty)$.'], answer: 'Since $y - x^2 \\ge 0$ and $x$ takes any nonzero sign, Range is $(-\\infty, \\infty)$.' },
          { question: 'Describe the level curves $f(x, y) = c$ for $f(x, y) = \\sqrt{16 - x^2 - y^2}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Describe the level curves $f(x, y) = c$ for $f(x, y) = \\sqrt{16 - x^2 - y^2}$.', 'Perform the algebraic/calculus simplification:', '$\\sqrt{16 - x^2 - y^2} = c \\Rightarrow x^2 + y^2 = 16 - c^2$ ($0 \\le c \\le 4$): concentric circles centered at $(0, 0)$ (and the origin for $c = 4$).'], answer: '$\\sqrt{16 - x^2 - y^2} = c \\Rightarrow x^2 + y^2 = 16 - c^2$ ($0 \\le c \\le 4$): concentric circles centered at $(0, 0)$ (and the origin for $c = 4$).' },
          { question: 'Sketch typical level curves for $f(x, y) = y - x^2$ for $c = -1, 0, 1, 2$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Sketch typical level curves for $f(x, y) = y - x^2$ for $c = -1, 0, 1, 2$.', 'Perform the algebraic/calculus simplification:', 'Setting $y - x^2 = c$ gives upward parabolas $y = x^2 + c$ shifted vertically by $c = -1, 0, 1, 2$.'], answer: 'Setting $y - x^2 = c$ gives upward parabolas $y = x^2 + c$ shifted vertically by $c = -1, 0, 1, 2$.' },
          { question: 'Distinguish between an open disk and a punctured disk centered at $(x_0, y_0)$ with radius $\\delta > 0$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Distinguish between an open disk and a punctured disk centered at $(x_0, y_0)$ with radius $\\delta > 0$.', 'Perform the algebraic/calculus simplification:', 'An open disk $D_\\delta$ includes $(x_0, y_0)$ ($0 \\le \\sqrt{(x-x_0)^2+(y-y_0)^2} < \\delta$), whereas a punctured disk $D_\\delta^*$ excludes the center ($0 < \\text{dist} < \\delta$).'], answer: 'An open disk $D_\\delta$ includes $(x_0, y_0)$ ($0 \\le \\sqrt{(x-x_0)^2+(y-y_0)^2} < \\delta$), whereas a punctured disk $D_\\delta^*$ excludes the center ($0 < \\text{dist} < \\delta$).' },
          { question: 'Find the domain of $f(x, y) = \\sqrt{x^2 + y^2 - 4} + \\ln(16 - x^2 - y^2)$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain of $f(x, y) = \\sqrt{x^2 + y^2 - 4} + \\ln(16 - x^2 - y^2)$.', 'Need $x^2 + y^2 \\ge 4$ and $x^2 + y^2 < 16$.', 'Substitute and simplify to obtain the final result: The domain is the annulus $4 \\le x^2 + y^2 < 16$.'], answer: 'The domain is the annulus $4 \\le x^2 + y^2 < 16$.' },
          { question: 'Find the domain of $f(x, y) = \\sin^{-1}(x + y)$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain of $f(x, y) = \\sin^{-1}(x + y)$.', 'Perform the algebraic/calculus simplification:', 'Requires $-1 \\le x + y \\le 1$: the closed strip between the parallel lines $x + y = -1$ and $x + y = 1$.'], answer: 'Requires $-1 \\le x + y \\le 1$: the closed strip between the parallel lines $x + y = -1$ and $x + y = 1$.' },
          { question: 'Describe the level curves of $f(x, y) = x^2 - y^2$ (hyperbolic saddle).', steps: ['Write the domain/level-curve condition from the given multivariable expression: Describe the level curves of $f(x, y) = x^2 - y^2$ (hyperbolic saddle).', 'Perform the algebraic/calculus simplification:', '$x^2 - y^2 = c$: a pair of intersecting lines $y = \\pm x$ for $c = 0$, and rectangular hyperbolas opening left/right ($c > 0$) or up/down ($c < 0$).'], answer: '$x^2 - y^2 = c$: a pair of intersecting lines $y = \\pm x$ for $c = 0$, and rectangular hyperbolas opening left/right ($c > 0$) or up/down ($c < 0$).' },
          { question: 'Find the domain and range of $f(x, y) = e^{-(x^2 + y^2)}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain and range of $f(x, y) = e^{-(x^2 + y^2)}$.', 'Domain: all of $\\mathbb{R}^2$.', 'Substitute and simplify to obtain the final result: Since $x^2 + y^2 \\ge 0$, $e^{-(x^2+y^2)} \\in (0, 1]$ is the Range.'], answer: 'Since $x^2 + y^2 \\ge 0$, $e^{-(x^2+y^2)} \\in (0, 1]$ is the Range.' },
          { question: 'Determine whether the set $D = \\{(x, y) : 1 < x^2 + y^2 < 4\\}$ is open, closed, bounded, or unbounded.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Determine whether the set $D = \\{(x, y) : 1 < x^2 + y^2 < 4\\}$ is open, closed, bounded, or unbounded.', '$D$ is open (strict inequalities) and bounded (lies inside radius $2$).', 'Substitute and simplify to obtain the final result: It is neither closed nor unbounded.'], answer: 'It is neither closed nor unbounded.' },
          { question: 'Describe the level surfaces of $f(x, y, z) = x^2 + y^2 + z^2$ for $c > 0$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Describe the level surfaces of $f(x, y, z) = x^2 + y^2 + z^2$ for $c > 0$.', 'Perform the algebraic/calculus simplification:', '$x^2 + y^2 + z^2 = c$ ($c > 0$) are concentric spheres of radius $\\sqrt{c}$ centered at $(0, 0, 0)$.'], answer: '$x^2 + y^2 + z^2 = c$ ($c > 0$) are concentric spheres of radius $\\sqrt{c}$ centered at $(0, 0, 0)$.' },
          { question: 'Find the domain of $f(x, y) = \\frac{1}{\\sqrt{x - y}}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain of $f(x, y) = \\frac{1}{\\sqrt{x - y}}$.', 'Perform the algebraic/calculus simplification:', 'Requires $x - y > 0 \\Rightarrow y < x$, the open half-plane strictly below the line $y = x$.'], answer: 'Requires $x - y > 0 \\Rightarrow y < x$, the open half-plane strictly below the line $y = x$.' },
          { question: 'Find the level curve of $f(x, y) = x^2 + 4y^2$ passing through $(2, 1)$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the level curve of $f(x, y) = x^2 + 4y^2$ passing through $(2, 1)$.', 'Evaluate $c = 2^2 + 4(1)^2 = 8$.', 'Substitute and simplify to obtain the final result: The level curve is the ellipse $x^2 + 4y^2 = 8$.'], answer: 'The level curve is the ellipse $x^2 + 4y^2 = 8$.' },
          { question: 'Identify the boundary points and interior points of the region $R = \\{(x, y) : x \\ge 0, y \\ge 0, x + y \\le 1\\}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Identify the boundary points and interior points of the region $R = \\{(x, y) : x \\ge 0, y \\ge 0, x + y \\le 1\\}$.', 'Interior: $\\{(x, y) : x > 0, y > 0, x + y < 1\\}$;', 'Substitute and simplify to obtain the final result: Boundary: the three line segments forming the triangle perimeter.'], answer: 'Boundary: the three line segments forming the triangle perimeter.' },
          { question: 'Find the domain of $f(x, y) = \\ln(xy - 1)$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the domain of $f(x, y) = \\ln(xy - 1)$.', 'Perform the algebraic/calculus simplification:', 'Requires $xy - 1 > 0 \\Rightarrow xy > 1$, the regions in Quadrants I and III beyond the hyperbola $xy = 1$.'], answer: 'Requires $xy - 1 > 0 \\Rightarrow xy > 1$, the regions in Quadrants I and III beyond the hyperbola $xy = 1$.' },
          { question: 'Describe the level curves of $f(x, y) = \\frac{y}{x^2 + 1}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Describe the level curves of $f(x, y) = \\frac{y}{x^2 + 1}$.', 'Perform the algebraic/calculus simplification:', '$\\frac{y}{x^2 + 1} = c \\Rightarrow y = c(x^2 + 1)$, a family of parabolas passing through $(0, c)$ opening up ($c>0$) or down ($c<0$).'], answer: '$\\frac{y}{x^2 + 1} = c \\Rightarrow y = c(x^2 + 1)$, a family of parabolas passing through $(0, c)$ opening up ($c>0$) or down ($c<0$).' },
          { question: 'Find the range of $f(x, y) = 4 - x^2 - y^2$ on $\\mathbb{R}^2$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Find the range of $f(x, y) = 4 - x^2 - y^2$ on $\\mathbb{R}^2$.', 'Since $x^2 + y^2 \\ge 0$, $4 - (x^2 + y^2) \\le 4$.', 'Substitute and simplify to obtain the final result: The Range is $(-\\infty, 4]$.'], answer: 'The Range is $(-\\infty, 4]$.' },
          { question: 'Sketch the domain of $f(x, y) = \\sqrt{y} + \\sqrt{25 - x^2 - y^2}$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Sketch the domain of $f(x, y) = \\sqrt{y} + \\sqrt{25 - x^2 - y^2}$.', 'Perform the algebraic/calculus simplification:', 'Requires $y \\ge 0$ and $x^2 + y^2 \\le 25$: the closed upper semicircle of radius $5$ centered at $(0, 0)$.'], answer: 'Requires $y \\ge 0$ and $x^2 + y^2 \\le 25$: the closed upper semicircle of radius $5$ centered at $(0, 0)$.' },
          { question: 'Describe the level surfaces of $f(x, y, z) = x + 2y + 3z$.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Describe the level surfaces of $f(x, y, z) = x + 2y + 3z$.', 'Perform the algebraic/calculus simplification:', '$x + 2y + 3z = c$ are parallel planes in $\\mathbb{R}^3$ with normal vector $\\langle 1, 2, 3 \\rangle$.'], answer: '$x + 2y + 3z = c$ are parallel planes in $\\mathbb{R}^3$ with normal vector $\\langle 1, 2, 3 \\rangle$.' },
          { question: 'Give an example of a region in $\\mathbb{R}^2$ that is neither open nor closed.', steps: ['Write the domain/level-curve condition from the given multivariable expression: Give an example of a region in $\\mathbb{R}^2$ that is neither open nor closed.', 'A half-open disk/rectangle such as $\\{(x, y) : 0 \\le x < 1, 0 \\le y < 1\\}$ contains part of its boundary but not all of it.', 'Substitute and simplify to obtain the final result: It is neither open nor closed.'], answer: 'It is neither open nor closed.' },
        ],
      },
    ],
  },

  'm2-limits-2v': {
    id: 'm2-limits-2v',
    moduleId: 2,
    title: 'Limits & Continuity of Two Variables',
    summary:
      'Short notes on the ε-δ definition, Limit Laws (Theorem 1.1), Squeeze Theorem, Two-Path non-existence test, polar limits, and 2D continuity.',
    subtopics: [
      'ε-δ Definition of 2D Limit',
      'Limit Laws, Polynomial & Rational Rules',
      'Squeeze (Sandwich) Theorem',
      'Two-Path & Curved-Path Tests',
      'Continuity & Removable Extensions',
    ],
    keyTakeaways: [
      'Formal $\\epsilon$-$\delta$ limit: $\\lim_{(x,y)\\to(a,b)} f(x,y) = L$ iff $0 < \\sqrt{(x-a)^2 + (y-b)^2} < \\delta \\implies |f(x,y) - L| < \\epsilon$.',
      'All polynomials are continuous everywhere ($\\lim P(x,y) = P(a,b)$); rational functions $P/Q$ are continuous wherever $Q(a,b) \\ne 0$.',
      'Agreeing on all straight lines $y = mx$ does NOT prove existence — always check curved paths (e.g. $y = kx^2$) or prove with Squeeze Theorem / polar coordinates.',
    ],
    sections: [
      {
        num: '01',
        title: 'ε-δ Definition & Limit Evaluation Rules (Theorem 1.1)',
        formula:
          '0 < \\sqrt{(x - a)^2 + (y - b)^2} < \\delta \\implies |f(x, y) - L| < \\epsilon',
        table: {
          headers: ['Function Type', 'Quick Limit Rule', 'Short Example'],
          rows: [
            ['Polynomial $P(x,y)$', 'Direct substitution: $P(a, b)$', '$\\lim_{(1,2)} (3x^2y - 2xy^3) = -10$'],
            ['Rational $P(x,y)/Q(x,y)$', 'Substitute if $Q(a, b) \\ne 0$', '$\\lim_{(1,2)} \\frac{x^2+y}{x+y^2} = \\frac{3}{5}$'],
            ['Separable $g(x)h(y)$', '$\\lim_{x\\to a} g(x) \\cdot \\lim_{y\\to b} h(y)$', '$\\lim_{(0,0)} \\frac{\\sin x\\sin y}{xy} = 1 \\cdot 1 = 1$'],
            ['$0/0$ Form', 'Two-path test (DNE) or Squeeze / Polar', 'Check $y=mx$ and $y=kx^2$'],
          ],
        },
        workedExample: {
          problem: 'Prove $\\lim_{(x,y)\\to(a,b)} x = a$ using the $\\epsilon$-$\delta$ definition.',
          steps: [
            'Note $|f(x, y) - a| = |x - a| = \\sqrt{(x-a)^2} \\le \\sqrt{(x-a)^2 + (y-b)^2}$.',
            'Choose $\\delta = \\epsilon$: whenever $0 < \\sqrt{(x-a)^2 + (y-b)^2} < \\delta = \\epsilon$, we immediately get $|x - a| < \\epsilon$.',
          ],
          answer: 'Limit equals $a$ with $\\delta = \\epsilon$.',
        },
      },
      {
        num: '02',
        title: 'Two-Path Non-Existence Test & Squeeze Theorem',
        bullets: [
          '**Two-Path Test**: If $f(x, y)$ approaches $L_1 \\ne L_2$ along two different paths toward $(a, b)$, the limit **does not exist**.',
          '**Squeeze (Sandwich) Theorem**: If $g(x,y) \\le f(x,y) \\le h(x,y)$ near $(a,b)$ and both outer limits equal $L$, then $\\lim_{(x,y)\\to(a,b)} f(x,y) = L$.',
          '**Polar Trick**: Set $x = r\\cos\\theta, y = r\\sin\\theta$ as $r \\to 0^+$; if $|f(x,y)| \\le C r^k$ ($k > 0$), the limit is $0$.',
        ],
        workedExamples: [
          {
            problem: 'Test existence at $(0, 0)$ for (a) $f(x,y) = \\frac{xy}{x^2+y^2}$ and (b) $h(x,y) = \\frac{2x^2y}{x^4+y^2}$.',
            steps: [
              'For (a) along line $y = mx$: $f(x, mx) = \\frac{mx^2}{(1+m^2)x^2} = \\frac{m}{1+m^2}$, which depends on $m$.',
              'For (b) along parabolic path $y = kx^2$: $h(x, kx^2) = \\frac{2kx^4}{(1+k^2)x^4} = \\frac{2k}{1+k^2}$, which depends on $k$ (even though straight lines give $0$).',
            ],
            answer: 'Neither limit exists at $(0, 0)$.',
          },
          {
            problem: 'Evaluate $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^2 + y^2}$ using the Squeeze Theorem.',
            steps: [
              'Since $0 \\le \\frac{x^2}{x^2+y^2} \\le 1$, we get $0 \\le \\left|\\frac{x^2y}{x^2+y^2}\\right| \\le |y|$.',
              'Thus $-|y| \\le \\frac{x^2y}{x^2+y^2} \\le |y|$; as $(x,y)\\to(0,0)$, $\\pm|y| \\to 0$.',
            ],
            answer: 'By the Squeeze Theorem, the limit exists and equals $0$.',
          },
        ],
      },
      {
        num: '03',
        title: 'Continuity of f(x, y)',
        bullets: [
          '**3 Conditions at $(a,b)$**: (1) $f(a,b)$ is defined, (2) $\\lim_{(x,y)\\to(a,b)} f(x,y)$ exists, and (3) $\\lim_{(x,y)\\to(a,b)} f(x,y) = f(a,b)$.',
          '**Removable Discontinuity**: If $Q(a,b)=0$ in $P/Q$ but the limit $L$ exists, redefining $R(a,b)=L$ makes it continuous.',
        ],
        workedExample: {
          problem: 'Check continuity at $(0,0)$ for $f(x,y)=\\frac{xy}{x^2+y^2}$ and $g(x,y)=\\frac{x^2y}{x^2+y^2}$ (both defined as $0$ at $(0,0)$).',
          steps: [
            'Both are rational with non-zero denominator everywhere away from $(0,0)$, hence continuous for $(x,y)\\ne(0,0)$.',
            'At $(0,0)$: $\\lim f$ does not exist $\\implies f$ is discontinuous at $(0,0)$; whereas $\\lim g = 0 = g(0,0) \\implies g$ is continuous everywhere.',
          ],
          answer: '$f$ is discontinuous at $(0,0)$; $g$ is continuous everywhere.',
        },
      },
      {
        num: '2.6',
        title: 'Chapter 2 Practice Questions: Limits & Continuity (2 Variables)',
        problems: [
          { question: 'Show that $\\lim_{(x,y) \\to (0,0)} \\frac{xy}{x^2 + y^2}$ does not exist by testing paths $y = mx$.', steps: ['Examine the two-variable expression near the target point: Show that $\\lim_{(x,y) \\to (0,0)} \\frac{xy}{x^2 + y^2}$ does not exist by testing paths $y = mx$.', 'Along $y = mx$: $\\frac{mx^2}{x^2(1 + m^2)} = \\frac{m}{1 + m^2}$, which depends on $m$ (e.g.', '$0$ for $m=0$, $1/2$ for $m=1$).'], answer: 'Hence the limit does not exist.' },
          { question: 'Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 y}{x^4 + y^2}$ does not exist using $y = kx^2$.', steps: ['Examine the two-variable expression near the target point: Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 y}{x^4 + y^2}$ does not exist using $y = kx^2$.', 'Along $y = 0$: limit is $0$.', 'Along $y = kx^2$: $\\frac{kx^4}{x^4(1 + k^2)} = \\frac{k}{1 + k^2} \\ne 0$.'], answer: 'Hence the limit does not exist.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{x^3 + y^3}{x^2 + y^2}$ using polar coordinates.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{x^3 + y^3}{x^2 + y^2}$ using polar coordinates.', 'In polar: $\\frac{r^3(\\cos^3\\theta + \\sin^3\\theta)}{r^2} = r(\\cos^3\\theta + \\sin^3\\theta)$.', 'Substitute and simplify to obtain the final result: Since $|\\cos^3\\theta + \\sin^3\\theta| \\le 2$, the limit is $0$ as $r \\to 0$.'], answer: 'Since $|\\cos^3\\theta + \\sin^3\\theta| \\le 2$, the limit is $0$ as $r \\to 0$.' },
          { question: 'Check continuity at $(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{x^2 y}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', steps: ['Examine the two-variable expression near the target point: Check continuity at $(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{x^2 y}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', 'In polar: $|f(x, y)| = r|\\cos^2\\theta\\sin\\theta| \\le r \\to 0 = f(0, 0)$.', 'Substitute and simplify to obtain the final result: Hence $f$ is continuous at $(0, 0)$.'], answer: 'Hence $f$ is continuous at $(0, 0)$.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (1,2)} (3x^2 y - 2y^3 + 5)$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (1,2)} (3x^2 y - 2y^3 + 5)$.', 'Perform the algebraic/calculus simplification:', 'By direct substitution of a polynomial: $3(1)^2(2) - 2(2)^3 + 5 = 6 - 16 + 5 = -5$.'], answer: 'By direct substitution of a polynomial: $3(1)^2(2) - 2(2)^3 + 5 = 6 - 16 + 5 = -5$.' },
          { question: 'Find $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 - xy}{\\sqrt{x} - \\sqrt{y}}$ (for $x \\ne y, x, y > 0$).', steps: ['Examine the two-variable expression near the target point: Find $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 - xy}{\\sqrt{x} - \\sqrt{y}}$ (for $x \\ne y, x, y > 0$).', 'Perform the algebraic/calculus simplification:', 'Factor: $\\frac{x(x - y)}{\\sqrt{x} - \\sqrt{y}} = x(\\sqrt{x} + \\sqrt{y}) \\to 0(0) = 0$.'], answer: 'Factor: $\\frac{x(x - y)}{\\sqrt{x} - \\sqrt{y}} = x(\\sqrt{x} + \\sqrt{y}) \\to 0(0) = 0$.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{\\sin(x^2 + y^2)}{x^2 + y^2}$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{\\sin(x^2 + y^2)}{x^2 + y^2}$.', 'Let $u = x^2 + y^2 \\to 0^+$.', 'Substitute and simplify to obtain the final result: Then $\\lim_{u \\to 0^+} \\frac{\\sin u}{u} = 1$.'], answer: 'Then $\\lim_{u \\to 0^+} \\frac{\\sin u}{u} = 1$.' },
          { question: 'Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 - y^2}{x^2 + y^2}$ does not exist.', steps: ['Examine the two-variable expression near the target point: Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x^2 - y^2}{x^2 + y^2}$ does not exist.', 'Along $y = 0$ ($x \\ne 0$): limit is $1$.', 'Along $x = 0$ ($y \\ne 0$): limit is $-1$.'], answer: 'Since $1 \\ne -1$, the limit does not exist.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{1 - \\cos(xy)}{xy}$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{1 - \\cos(xy)}{xy}$.', 'Perform the algebraic/calculus simplification:', 'Set $u = xy \\to 0$: $\\lim_{u \\to 0} \\frac{1 - \\cos u}{u} = \\lim_{u \\to 0} \\frac{\\sin u}{1} = 0$.'], answer: 'Set $u = xy \\to 0$: $\\lim_{u \\to 0} \\frac{1 - \\cos u}{u} = \\lim_{u \\to 0} \\frac{\\sin u}{1} = 0$.' },
          { question: 'Show that $\\lim_{(x,y) \\to (0,0)} \\frac{xy^2}{x^2 + y^4}$ does not exist along $x = ky^2$.', steps: ['Examine the two-variable expression near the target point: Show that $\\lim_{(x,y) \\to (0,0)} \\frac{xy^2}{x^2 + y^4}$ does not exist along $x = ky^2$.', 'Along $y = 0$: $0$.', 'Along $x = ky^2$: $\\frac{ky^4}{y^4(k^2 + 1)} = \\frac{k}{k^2 + 1}$, which depends on $k$.'], answer: 'The limit does not exist.' },
          { question: 'Use polar coordinates to find $\\lim_{(x,y) \\to (0,0)} (x^2 + y^2) \\ln(x^2 + y^2)$.', steps: ['Examine the two-variable expression near the target point: Use polar coordinates to find $\\lim_{(x,y) \\to (0,0)} (x^2 + y^2) \\ln(x^2 + y^2)$.', 'Perform the algebraic/calculus simplification:', 'In polar: $\\lim_{r \\to 0^+} r^2 \\ln(r^2) = \\lim_{r \\to 0^+} \\frac{2\\ln r}{r^{-2}} = \\lim_{r \\to 0^+} \\frac{2/r}{-2r^{-3}} = \\lim_{r \\to 0^+} (-r^2) = 0$.'], answer: 'In polar: $\\lim_{r \\to 0^+} r^2 \\ln(r^2) = \\lim_{r \\to 0^+} \\frac{2\\ln r}{r^{-2}} = \\lim_{r \\to 0^+} \\frac{2/r}{-2r^{-3}} = \\lim_{r \\to 0^+} (-r^2) = 0$.' },
          { question: 'Determine the set of points where $f(x, y) = \\frac{x + y}{x^2 - y}$ is continuous.', steps: ['Examine the two-variable expression near the target point: Determine the set of points where $f(x, y) = \\frac{x + y}{x^2 - y}$ is continuous.', 'Perform the algebraic/calculus simplification:', 'Rational function is continuous everywhere its denominator is nonzero: $\\{(x, y) \\in \\mathbb{R}^2 : y \\ne x^2\\}$.'], answer: 'Rational function is continuous everywhere its denominator is nonzero: $\\{(x, y) \\in \\mathbb{R}^2 : y \\ne x^2\\}$.' },
          { question: 'Use the Squeeze Theorem to evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{x^3 y}{x^2 + y^2}$.', steps: ['Examine the two-variable expression near the target point: Use the Squeeze Theorem to evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{x^3 y}{x^2 + y^2}$.', 'Perform the algebraic/calculus simplification:', 'Since $0 \\le \\left|\\frac{x^3 y}{x^2 + y^2}\\right| = |xy|\\frac{x^2}{x^2 + y^2} \\le |xy| \\to 0$, the Squeeze Theorem gives limit $0$.'], answer: 'Since $0 \\le \\left|\\frac{x^3 y}{x^2 + y^2}\\right| = |xy|\\frac{x^2}{x^2 + y^2} \\le |xy| \\to 0$, the Squeeze Theorem gives limit $0$.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (2, -1)} \\frac{x^2 + 2xy + y^2}{x + y}$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (2, -1)} \\frac{x^2 + 2xy + y^2}{x + y}$.', 'Factor $\\frac{(x + y)^2}{x + y} = x + y$ (for $x + y \\ne 0$).', 'Substitute and simplify to obtain the final result: Substituting $(2, -1)$ gives $2 + (-1) = 1$.'], answer: 'Substituting $(2, -1)$ gives $2 + (-1) = 1$.' },
          { question: 'Check whether $f(x, y) = \\begin{cases} \\frac{xy}{|x| + |y|}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$ is continuous at $(0, 0)$.', steps: ['Examine the two-variable expression near the target point: Check whether $f(x, y) = \\begin{cases} \\frac{xy}{|x| + |y|}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$ is continuous at $(0, 0)$.', 'Note $|x| \\le |x| + |y|$ and $|y| \\le |x| + |y|$.', '$|f(x, y)| \\le |x| \\to 0 = f(0, 0)$.'], answer: 'Hence continuous at $(0, 0)$.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{e^{x^2 + y^2} - 1}{x^2 + y^2}$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (0,0)} \\frac{e^{x^2 + y^2} - 1}{x^2 + y^2}$.', 'Perform the algebraic/calculus simplification:', 'Substitute $u = x^2 + y^2 \\to 0^+$: $\\lim_{u \\to 0^+} \\frac{e^u - 1}{u} = 1$.'], answer: 'Substitute $u = x^2 + y^2 \\to 0^+$: $\\lim_{u \\to 0^+} \\frac{e^u - 1}{u} = 1$.' },
          { question: 'Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x + y}{x - y}$ does not exist.', steps: ['Examine the two-variable expression near the target point: Show that $\\lim_{(x,y) \\to (0,0)} \\frac{x + y}{x - y}$ does not exist.', 'Along $y = 0$: limit is $1$.', 'Along $x = 0$: limit is $-1$.'], answer: 'Different limits mean the limit does not exist.' },
          { question: 'Evaluate $\\lim_{(x,y) \\to (1,1)} \\frac{x^2 - y^2}{x - y}$ for $x \\ne y$.', steps: ['Examine the two-variable expression near the target point: Evaluate $\\lim_{(x,y) \\to (1,1)} \\frac{x^2 - y^2}{x - y}$ for $x \\ne y$.', 'Perform the algebraic/calculus simplification:', 'Factor $\\frac{(x - y)(x + y)}{x - y} = x + y \\to 1 + 1 = 2$.'], answer: 'Factor $\\frac{(x - y)(x + y)}{x - y} = x + y \\to 1 + 1 = 2$.' },
          { question: 'Prove using the $\\varepsilon$-$\\delta$ definition that $\\lim_{(x,y) \\to (0,0)} \\frac{3x^2 y}{x^2 + y^2} = 0$.', steps: ['Examine the two-variable expression near the target point: Prove using the $\\varepsilon$-$\\delta$ definition that $\\lim_{(x,y) \\to (0,0)} \\frac{3x^2 y}{x^2 + y^2} = 0$.', 'Notice $\\left|\\frac{3x^2 y}{x^2 + y^2}\\right| \\le 3|y| \\le 3\\sqrt{x^2 + y^2}$.', 'Substitute and simplify to obtain the final result: Given $\\varepsilon > 0$, choose $\\delta = \\varepsilon / 3$.'], answer: 'Given $\\varepsilon > 0$, choose $\\delta = \\varepsilon / 3$.' },
          { question: 'Determine if $f(x, y) = \\frac{\\sin(xy)}{x^2 + y^2}$ can be defined at $(0, 0)$ to make it continuous there.', steps: ['Examine the two-variable expression near the target point: Determine if $f(x, y) = \\frac{\\sin(xy)}{x^2 + y^2}$ can be defined at $(0, 0)$ to make it continuous there.', 'Along $y = x$: $\\frac{\\sin(x^2)}{2x^2} \\to \\frac{1}{2}$, whereas along $y = 0$: $0$.', 'Substitute and simplify to obtain the final result: Since the limit at $(0, 0)$ does not exist, it cannot be made continuous there.'], answer: 'Since the limit at $(0, 0)$ does not exist, it cannot be made continuous there.' },
        ],
      },
    ],
  },

  'm2-partials': {
    id: 'm2-partials',
    moduleId: 2,
    title: 'Partial Derivatives & Higher-Order Partials',
    summary:
      'Short notes on limit definitions of f_x and f_y, surface trace slope interpretation, piecewise origin partials, Clairaut’s theorem + counterexample, and Laplace PDE.',
    subtopics: [
      'Limit Definitions of f_x & f_y',
      'Slope of Trace Interpretation',
      'Piecewise Partials at Origin',
      'Clairaut’s Theorem & Counterexample',
      'Laplace Equation Verification',
    ],
    keyTakeaways: [
      'To compute $f_x(x,y)$, hold $y$ constant and differentiate wrt $x$; at singular/piecewise points like $(0,0)$, use the limit definition directly.',
      '$f_x(a,b)$ and $f_y(a,b)$ measure the **slope of the surface trace** in the $x$- and $y$-directions.',
      'Existence of $f_x, f_y$ does NOT guarantee continuity at $(a,b)$; continuous partial derivatives guarantee both differentiability and continuity.',
      'Clairaut’s Theorem: $f_{xy} = f_{yx}$ when mixed partials are continuous (fails if discontinuous, e.g. $\\frac{xy(x^2-y^2)}{x^2+y^2}$ at $(0,0)$).',
    ],
    sections: [
      {
        num: '01',
        title: 'First-Order Partials, Trace Slopes & Piecewise Points',
        formula:
          'f_x(a,b) = \\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h}, \\qquad f_y(a,b) = \\lim_{h\\to 0}\\frac{f(a,b+h)-f(a,b)}{h}',
        bullets: [
          '**Geometric Meaning**: Intersecting $z=f(x,y)$ with a vertical plane along $x$ (or $y$) yields a **trace curve** whose tangent slope at $(a,b)$ is $f_x(a,b)$ (or $f_y(a,b)$).',
          '**Important Exam Rule**: Never use the quotient rule at $(0,0)$ for piecewise functions with $x^2+y^2$ in the denominator — always evaluate $f_x(0,0) = \\lim_{x\\to 0}\\frac{f(x,0)-f(0,0)}{x}$.',
        ],
        workedExamples: [
          {
            problem: 'Find the slope of $z = 10 - 4x^2 - y^2$ at $(1, 2, 2)$ in the $x$- and $y$-directions.',
            steps: [
              '$\\frac{\\partial z}{\\partial x} = -8x \\implies \\left.\\frac{\\partial z}{\\partial x}\\right|_{(1,2,2)} = -8$ (slope in $x$-direction).',
              '$\\frac{\\partial z}{\\partial y} = -2y \\implies \\left.\\frac{\\partial z}{\\partial y}\\right|_{(1,2,2)} = -4$ (slope in $y$-direction).',
            ],
            answer: 'Slopes are $-8$ ($x$-direction) and $-4$ ($y$-direction).',
          },
          {
            problem: 'For $f(x,y) = \\frac{x^3-y^3}{x^2+y^2}$ ($(x,y)\\ne 0$), $f(0,0)=0$, find $f_x(0,0)$ and $f_y(0,0)$.',
            steps: [
              '$f_x(0,0) = \\lim_{x\\to 0} \\frac{f(x,0)-f(0,0)}{x-0} = \\lim_{x\\to 0} \\frac{x^3/x^2 - 0}{x} = 1$.',
              '$f_y(0,0) = \\lim_{y\\to 0} \\frac{f(0,y)-f(0,0)}{y-0} = \\lim_{y\\to 0} \\frac{-y^3/y^2 - 0}{y} = -1$.',
            ],
            answer: '$f_x(0,0) = 1$ and $f_y(0,0) = -1$.',
          },
        ],
      },
      {
        num: '02',
        title: 'Higher-Order Partials, Clairaut’s Theorem & Laplace PDE',
        formula:
          'f_{xy} = \\frac{\\partial^2 f}{\\partial y\\partial x}, \\quad f_{yx} = \\frac{\\partial^2 f}{\\partial x\\partial y}, \\qquad \\text{Clairaut/Schwarz: } f_{xy} = f_{yx}, \\qquad \\text{2D Laplace: } \\frac{\\partial^2 f}{\\partial x^2} + \\frac{\\partial^2 f}{\\partial y^2} = 0',
        bullets: [
          '**Continuity vs Existence**: $f(x,y) = \\frac{xy}{x^2+y^2}$ ($f(0,0)=0$) has $f_x(0,0)=f_y(0,0)=0$ yet is discontinuous at $(0,0)$.',
          '**Clairaut Counterexample**: For $f(x,y) = \\frac{xy(x^2-y^2)}{x^2+y^2}$ ($f(0,0)=0$), $f_y(x,0)=x$ and $f_x(0,y)=-y$, giving $f_{xy}(0,0)=1 \\ne -1=f_{yx}(0,0)$.',
        ],
        workedExample: {
          problem: 'If $u = (x^2 + y^2 + z^2)^{-1/2}$, prove Laplace’s equation $u_{xx} + u_{yy} + u_{zz} = 0$.',
          steps: [
            '$u_x = -\\frac{1}{2}(x^2+y^2+z^2)^{-3/2}(2x) = -x u^3$.',
            'Differentiate again wrt $x$: $u_{xx} = -3x u^2 u_x - u^3 = 3x^2 u^5 - u^3$.',
            'By symmetry, $u_{yy} = 3y^2 u^5 - u^3$ and $u_{zz} = 3z^2 u^5 - u^3$.',
            'Add all three: $u_{xx}+u_{yy}+u_{zz} = 3u^5(x^2+y^2+z^2) - 3u^3 = 3u^5 u^{-2} - 3u^3 = 0$.',
          ],
          answer: '$u_{xx} + u_{yy} + u_{zz} = 0$.',
        },
      },
      {
        num: '2.9',
        title: 'Chapter 2 Practice Questions: Partial Derivatives & Clairaut’s Theorem',
        problems: [
          { question: 'Find $f_x$ and $f_y$ for $f(x, y) = x^2 y^3 + e^{xy} \\sin y$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find $f_x$ and $f_y$ for $f(x, y) = x^2 y^3 + e^{xy} \\sin y$.', 'Perform the algebraic/calculus simplification:', '$f_x = 2xy^3 + y e^{xy}\\sin y$, and $f_y = 3x^2 y^2 + e^{xy}(x\\sin y + \\cos y)$.'], answer: '$f_x = 2xy^3 + y e^{xy}\\sin y$, and $f_y = 3x^2 y^2 + e^{xy}(x\\sin y + \\cos y)$.' },
          { question: 'Verify Clairaut’s theorem $f_{xy} = f_{yx}$ for $f(x, y) = x \\cos y + y e^x$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Verify Clairaut’s theorem $f_{xy} = f_{yx}$ for $f(x, y) = x \\cos y + y e^x$.', 'Compute/simplify: $f_x = \\cos y + y e^x$.', 'This simplifies to $f_{xy} = -\\sin y + e^x$.', 'Compute/simplify: $f_y = -x\\sin y + e^x$.'], answer: 'This simplifies to $f_{yx} = -\\sin y + e^x = f_{xy}$.' },
          { question: 'Show that $u(x, y) = \\ln(x^2 + y^2)$ satisfies the 2D Laplace equation $u_{xx} + u_{yy} = 0$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Show that $u(x, y) = \\ln(x^2 + y^2)$ satisfies the 2D Laplace equation $u_{xx} + u_{yy} = 0$.', '$u_x = \\frac{2x}{x^2+y^2} \\Rightarrow u_{xx} = \\frac{2(y^2-x^2)}{(x^2+y^2)^2}$, and by symmetry $u_{yy} = \\frac{2(x^2-y^2)}{(x^2+y^2)^2}$.', 'Substitute and simplify to obtain the final result: Adding gives $0$.'], answer: 'Adding gives $0$.' },
          { question: 'If $z = \\tan^{-1}\\left(\\frac{y}{x}\\right)$, prove that $x \\frac{\\partial z}{\\partial x} + y \\frac{\\partial z}{\\partial y} = 0$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $z = \\tan^{-1}\\left(\\frac{y}{x}\\right)$, prove that $x \\frac{\\partial z}{\\partial x} + y \\frac{\\partial z}{\\partial y} = 0$.', '$z_x = \\frac{-y}{x^2+y^2}$ and $z_y = \\frac{x}{x^2+y^2}$.', 'Substitute and simplify to obtain the final result: $x z_x + y z_y = \\frac{-xy + xy}{x^2+y^2} = 0$.'], answer: '$x z_x + y z_y = \\frac{-xy + xy}{x^2+y^2} = 0$.' },
          { question: 'Find all first partial derivatives of $f(x, y) = \\ln(x + \\sqrt{x^2 + y^2})$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find all first partial derivatives of $f(x, y) = \\ln(x + \\sqrt{x^2 + y^2})$.', 'Let $r = \\sqrt{x^2 + y^2}$.', '$f_x = \\frac{1 + x/r}{x + r} = \\frac{1}{\\sqrt{x^2 + y^2}}$;'], answer: '$f_y = \\frac{y}{r(x + r)}$.' },
          { question: 'Compute $f_{xx}, f_{xy}, f_{yx}, f_{yy}$ for $f(x, y) = x^3 y^2 - 2x^2 y + 3y$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Compute $f_{xx}, f_{xy}, f_{yx}, f_{yy}$ for $f(x, y) = x^3 y^2 - 2x^2 y + 3y$.', '$f_x = 3x^2 y^2 - 4xy \\Rightarrow f_{xx} = 6xy^2 - 4y$, $f_{xy} = 6x^2 y - 4x = f_{yx}$;', 'Compute/simplify: $f_y = 2x^3 y - 2x^2 + 3$.'], answer: 'This simplifies to $f_{yy} = 2x^3$.' },
          { question: 'If $u = e^{ax} \\cos(ay)$, show that $u_{xx} + u_{yy} = 0$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $u = e^{ax} \\cos(ay)$, show that $u_{xx} + u_{yy} = 0$.', '$u_{xx} = a^2 e^{ax}\\cos(ay)$ and $u_{yy} = -a^2 e^{ax}\\cos(ay)$.', 'Substitute and simplify to obtain the final result: $u_{xx} + u_{yy} = 0$.'], answer: '$u_{xx} + u_{yy} = 0$.' },
          { question: 'Find $f_x(0, 0)$ and $f_y(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{x^3 - y^3}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find $f_x(0, 0)$ and $f_y(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{x^3 - y^3}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', '$f_x(0, 0) = \\lim_{h \\to 0} \\frac{f(h, 0) - 0}{h} = \\lim_{h \\to 0} \\frac{h}{h} = 1$;', 'Substitute and simplify to obtain the final result: $f_y(0, 0) = \\lim_{k \\to 0} \\frac{f(0, k) - 0}{k} = \\lim_{k \\to 0} \\frac{-k}{k} = -1$.'], answer: '$f_y(0, 0) = \\lim_{k \\to 0} \\frac{f(0, k) - 0}{k} = \\lim_{k \\to 0} \\frac{-k}{k} = -1$.' },
          { question: 'If $w = \\frac{1}{\\sqrt{x^2 + y^2 + z^2}}$, prove that $w_{xx} + w_{yy} + w_{zz} = 0$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $w = \\frac{1}{\\sqrt{x^2 + y^2 + z^2}}$, prove that $w_{xx} + w_{yy} + w_{zz} = 0$.', 'Compute/simplify: $w_x = -x r^{-3}$.', 'This simplifies to $w_{xx} = (3x^2 - r^2)r^{-5}$.'], answer: 'Summing $w_{xx} + w_{yy} + w_{zz} = (3r^2 - 3r^2)r^{-5} = 0$.' },
          { question: 'Find $\\frac{\\partial^2 w}{\\partial y \\partial x}$ if $w = xy + \\frac{e^y}{y^2 + 1}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find $\\frac{\\partial^2 w}{\\partial y \\partial x}$ if $w = xy + \\frac{e^y}{y^2 + 1}$.', '$w_x = y$.', 'Substitute and simplify to obtain the final result: $\\frac{\\partial^2 w}{\\partial y \\partial x} = \\frac{\\partial}{\\partial y}(y) = 1$.'], answer: '$\\frac{\\partial^2 w}{\\partial y \\partial x} = \\frac{\\partial}{\\partial y}(y) = 1$.' },
          { question: 'If $z = x^y$, find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $z = x^y$, find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$.', 'Treating $y$ as constant: $\\frac{\\partial z}{\\partial x} = y x^{y-1}$.', 'Substitute and simplify to obtain the final result: Treating $x$ as constant: $\\frac{\\partial z}{\\partial y} = x^y \\ln x$.'], answer: 'Treating $x$ as constant: $\\frac{\\partial z}{\\partial y} = x^y \\ln x$.' },
          { question: 'Show that $u(x, t) = \\sin(x - ct)$ satisfies the 1D wave equation $u_{tt} = c^2 u_{xx}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Show that $u(x, t) = \\sin(x - ct)$ satisfies the 1D wave equation $u_{tt} = c^2 u_{xx}$.', 'Perform the algebraic/calculus simplification:', '$u_{xx} = -\\sin(x - ct)$ and $u_{tt} = -c^2\\sin(x - ct) = c^2 u_{xx}$.'], answer: '$u_{xx} = -\\sin(x - ct)$ and $u_{tt} = -c^2\\sin(x - ct) = c^2 u_{xx}$.' },
          { question: 'If $f(x, y) = \\sin(xy)$, verify that $f_{xy} = f_{yx}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $f(x, y) = \\sin(xy)$, verify that $f_{xy} = f_{yx}$.', 'Compute/simplify: $f_x = y\\cos(xy)$.', 'This simplifies to $f_{xy} = \\cos(xy) - xy\\sin(xy)$.', 'Compute/simplify: $f_y = x\\cos(xy)$.'], answer: 'This simplifies to $f_{yx} = \\cos(xy) - xy\\sin(xy)$.' },
          { question: 'Find the slope of the surface $z = x^2 + 2y^2$ in the $x$-direction and $y$-direction at $(1, 2)$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find the slope of the surface $z = x^2 + 2y^2$ in the $x$-direction and $y$-direction at $(1, 2)$.', '$z_x(1, 2) = 2(1) = 2$ (slope in $x$-direction);', 'Substitute and simplify to obtain the final result: $z_y(1, 2) = 4(2) = 8$ (slope in $y$-direction).'], answer: '$z_y(1, 2) = 4(2) = 8$ (slope in $y$-direction).' },
          { question: 'If $u = \\ln(x^3 + y^3 + z^3 - 3xyz)$, show that $\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial y} + \\frac{\\partial u}{\\partial z} = \\frac{3}{x + y + z}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $u = \\ln(x^3 + y^3 + z^3 - 3xyz)$, show that $\\frac{\\partial u}{\\partial x} + \\frac{\\partial u}{\\partial y} + \\frac{\\partial u}{\\partial z} = \\frac{3}{x + y + z}$.', 'Notice $x^3 + y^3 + z^3 - 3xyz = (x+y+z)(x^2+y^2+z^2-xy-yz-zx)$.', '$u = \\ln(x+y+z) + \\ln(Q)$.'], answer: 'By symmetry $u_x + u_y + u_z = \\frac{3}{x+y+z}$.' },
          { question: 'Compute $f_{xy}(0, 0)$ and $f_{yx}(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{xy(x^2 - y^2)}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Compute $f_{xy}(0, 0)$ and $f_{yx}(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{xy(x^2 - y^2)}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$.', 'Perform the algebraic/calculus simplification:', '$f_x(0, y) = -y \\Rightarrow f_{xy}(0, 0) = -1$, whereas $f_y(x, 0) = x \\Rightarrow f_{yx}(0, 0) = +1$ (Clairaut fails since second partials are discontinuous at $(0,0)$).'], answer: '$f_x(0, y) = -y \\Rightarrow f_{xy}(0, 0) = -1$, whereas $f_y(x, 0) = x \\Rightarrow f_{yx}(0, 0) = +1$ (Clairaut fails since second partials are discontinuous at $(0,0)$).' },
          { question: 'If $w = e^x + x \\ln y + y \\ln x$, verify $w_{xy} = w_{yx}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $w = e^x + x \\ln y + y \\ln x$, verify $w_{xy} = w_{yx}$.', 'Compute/simplify: $w_x = e^x + \\ln y + \\frac{y}{x}$.', 'This simplifies to $w_{xy} = \\frac{1}{y} + \\frac{1}{x}$.', 'Compute/simplify: $w_y = \\frac{x}{y} + \\ln x$.'], answer: 'This simplifies to $w_{yx} = \\frac{1}{y} + \\frac{1}{x} = w_{xy}$.' },
          { question: 'Find $\\frac{\\partial^3 f}{\\partial x \\partial y \\partial z}$ for $f(x, y, z) = e^{xyz}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find $\\frac{\\partial^3 f}{\\partial x \\partial y \\partial z}$ for $f(x, y, z) = e^{xyz}$.', 'Perform the algebraic/calculus simplification:', '$f_z = xy e^{xyz}$, $f_{yz} = (x + x^2 y z)e^{xyz}$, $f_{xyz} = (1 + 3xyz + x^2 y^2 z^2)e^{xyz}$.'], answer: '$f_z = xy e^{xyz}$, $f_{yz} = (x + x^2 y z)e^{xyz}$, $f_{xyz} = (1 + 3xyz + x^2 y^2 z^2)e^{xyz}$.' },
          { question: 'If $u(x, t) = e^{-t} \\sin x$, verify that $u_t = u_{xx}$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: If $u(x, t) = e^{-t} \\sin x$, verify that $u_t = u_{xx}$.', '$u_t = -e^{-t}\\sin x$ and $u_{xx} = -e^{-t}\\sin x$.', 'Substitute and simplify to obtain the final result: $u_t = u_{xx}$.'], answer: '$u_t = u_{xx}$.' },
          { question: 'Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = \\int_x^y \\cos(t^2)\\,dt$.', steps: ['Differentiate partially with respect to each variable while holding the other variables constant: Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = \\int_x^y \\cos(t^2)\\,dt$.', 'Perform the algebraic/calculus simplification:', 'By the Fundamental Theorem of Calculus: $f_y = \\cos(y^2)$ and $f_x = -\\cos(x^2)$.'], answer: 'By the Fundamental Theorem of Calculus: $f_y = \\cos(y^2)$ and $f_x = -\\cos(x^2)$.' },
        ],
      },
    ],
  },

  'm2-chain-implicit': {
    id: 'm2-chain-implicit',
    moduleId: 2,
    title: 'Chain Rule & Implicit Differentiation',
    summary:
      'Short notes on multivariable chain rule (1 & 2 independent variables), total derivatives, wave PDE proof, and partial-derivative implicit shortcuts.',
    subtopics: [
      'Chain Rule (1 Parameter t)',
      'Chain Rule (2 Parameters u, v)',
      'Related Rates & Wave PDE',
      'Implicit Shortcut -F_x/F_y & -F_x/F_z',
    ],
    keyTakeaways: [
      '1 parameter $t$: $\\frac{dz}{dt} = z_x \\frac{dx}{dt} + z_y \\frac{dy}{dt}$ (known as the **total derivative**).',
      '2 parameters $u, v$: $\\frac{\\partial z}{\\partial u} = z_x x_u + z_y y_u$ and $\\frac{\\partial z}{\\partial v} = z_x x_v + z_y y_v$.',
      'Implicit 2D shortcut: $F(x,y)=0 \\implies \\frac{dy}{dx} = -\\frac{F_x}{F_y}$ ($F_y \\ne 0$).',
      'Implicit 3D shortcut: $F(x,y,z)=0 \\implies \\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}$ and $\\frac{\\partial z}{\\partial y} = -\\frac{F_y}{F_z}$ ($F_z \\ne 0$).',
    ],
    sections: [
      {
        num: '01',
        title: 'Multivariable Chain Rule (1 & 2 Independent Variables)',
        formula:
          '\\frac{dw}{dt} = \\frac{\\partial w}{\\partial x}\\frac{dx}{dt} + \\frac{\\partial w}{\\partial y}\\frac{dy}{dt} + \\frac{\\partial w}{\\partial z}\\frac{dz}{dt}, \\qquad \\frac{\\partial z}{\\partial u} = \\frac{\\partial z}{\\partial x}\\frac{\\partial x}{\\partial u} + \\frac{\\partial z}{\\partial y}\\frac{\\partial y}{\\partial u}',
        table: {
          headers: ['Case', 'Dependency', 'Derivative Formula'],
          rows: [
            ['1 parameter $t$', '$z = f(x(t), y(t))$', '$\\frac{dz}{dt} = f_x x\'(t) + f_y y\'(t)$'],
            ['2 parameters $u,v$', '$z = f(x(u,v), y(u,v))$', '$z_u = f_x x_u + f_y y_u,\\; z_v = f_x x_v + f_y y_v$'],
            ['Quotient variables', '$u = f(x/y, y/z, z/x)$', 'Always yields $x u_x + y u_y + z u_z = 0$'],
          ],
        },
        workedExamples: [
          {
            problem:
              'A cone has radius $x$ decreasing at $0.3\\text{ cm/s}$ and height $y$ increasing at $0.2\\text{ cm/s}$. Find $\\frac{dV}{dt}$ when $x = 10\\text{ cm}, y = 15\\text{ cm}$.',
            steps: [
              '$V = \\frac{1}{3}\\pi x^2 y \\implies V_x = \\frac{2}{3}\\pi x y$, $V_y = \\frac{1}{3}\\pi x^2$.',
              'By chain rule: $\\frac{dV}{dt} = \\frac{2}{3}\\pi x y \\frac{dx}{dt} + \\frac{1}{3}\\pi x^2 \\frac{dy}{dt} = \\frac{2}{3}\\pi(10)(15)(-0.3) + \\frac{1}{3}\\pi(100)(0.2)$.',
            ],
            answer: '$\\frac{dV}{dt} = -\\frac{70}{3}\\pi\\text{ cm}^3/\\text{s}$ (volume is decreasing).',
          },
          {
            problem: 'If $u = f(x - ct) + g(x + ct)$, prove the wave equation $\\frac{\\partial^2 u}{\\partial t^2} = c^2 \\frac{\\partial^2 u}{\\partial x^2}$.',
            steps: [
              'Let $r = x - ct$ and $s = x + ct$, so $u = f(r) + g(s)$.',
              '$u_t = -c f\'(r) + c g\'(s) \\implies u_{tt} = c^2 f\'\'(r) + c^2 g\'\'(s)$.',
              '$u_x = f\'(r) + g\'(s) \\implies u_{xx} = f\'\'(r) + g\'\'(s)$.',
            ],
            answer: 'Comparing both gives $u_{tt} = c^2 u_{xx}$.',
          },
        ],
      },
      {
        num: '02',
        title: 'Implicit Differentiation via Partial Derivatives',
        paragraphs: [
          'Instead of differentiating implicitly term-by-term, move all terms into $F(x, y) = 0$ (or $F(x, y, z) = 0$) and divide partial derivatives directly.',
        ],
        formula:
          '\\frac{dy}{dx} = -\\frac{F_x}{F_y} \\;(F_y \\ne 0), \\qquad \\frac{\\partial z}{\\partial x} = -\\frac{F_x}{F_z}, \\quad \\frac{\\partial z}{\\partial y} = -\\frac{F_y}{F_z} \\;(F_z \\ne 0)',
        workedExamples: [
          {
            problem: 'Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ if $x^3 + y^3 + z^3 + 6xyz = 1$.',
            steps: [
              'Let $F(x, y, z) = x^3 + y^3 + z^3 + 6xyz - 1 = 0$.',
              '$F_x = 3x^2 + 6yz$, $F_y = 3y^2 + 6xz$, $F_z = 3z^2 + 6xy$.',
              'Apply shortcut: $z_x = -\\frac{3x^2+6yz}{3z^2+6xy} = -\\frac{x^2+2yz}{z^2+2xy}$ and $z_y = -\\frac{y^2+2xz}{z^2+2xy}$.',
            ],
            answer: '$\\frac{\\partial z}{\\partial x} = -\\frac{x^2+2yz}{z^2+2xy}$ and $\\frac{\\partial z}{\\partial y} = -\\frac{y^2+2xz}{z^2+2xy}$.',
          },
          {
            problem: 'Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ for $\\log(2x^2 + y - z^3) = 2x$.',
            steps: [
              'Let $F(x,y,z) = \\log(2x^2+y-z^3) - 2x = 0$, or differentiate wrt $x$ and $y$ directly:',
              'Wrt $x$: $\\frac{4x - 3z^2 z_x}{2x^2+y-z^3} = 2 \\implies z_x = -\\frac{4x^2 + 2y - 2z^3 - 4x}{3z^2}$.',
              'Wrt $y$: $\\frac{1 - 3z^2 z_y}{2x^2+y-z^3} = 0 \\implies 1 - 3z^2 z_y = 0 \\implies z_y = \\frac{1}{3z^2}$.',
            ],
            answer: '$\\frac{\\partial z}{\\partial x} = -\\frac{4x^2+2y-2z^3-4x}{3z^2}$ and $\\frac{\\partial z}{\\partial y} = \\frac{1}{3z^2}$.',
          },
        ],
      },
      {
        num: '2.12',
        title: 'Chapter 2 Practice Questions: Chain Rule & Implicit Differentiation',
        problems: [
          { question: 'If $w = x^2 + y^2$, $x = \\cos t$, $y = \\sin t$, find $\\frac{dw}{dt}$ using the multivariable chain rule.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $w = x^2 + y^2$, $x = \\cos t$, $y = \\sin t$, find $\\frac{dw}{dt}$ using the multivariable chain rule.', 'Perform the algebraic/calculus simplification:', '$\\frac{dw}{dt} = 2x(-\\sin t) + 2y(\\cos t) = -2\\cos t\\sin t + 2\\sin t\\cos t = 0$ (since $w = \\cos^2 t + \\sin^2 t = 1$).'], answer: '$\\frac{dw}{dt} = 2x(-\\sin t) + 2y(\\cos t) = -2\\cos t\\sin t + 2\\sin t\\cos t = 0$ (since $w = \\cos^2 t + \\sin^2 t = 1$).' },
          { question: 'If $z = f(u, v)$ with $u = x^2 - y^2$ and $v = 2xy$, express $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ in terms of $f_u, f_v$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = f(u, v)$ with $u = x^2 - y^2$ and $v = 2xy$, express $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ in terms of $f_u, f_v$.', 'Perform the algebraic/calculus simplification:', '$z_x = f_u(2x) + f_v(2y) = 2(x f_u + y f_v)$ and $z_y = f_u(-2y) + f_v(2x) = 2(x f_v - y f_u)$.'], answer: '$z_x = f_u(2x) + f_v(2y) = 2(x f_u + y f_v)$ and $z_y = f_u(-2y) + f_v(2x) = 2(x f_v - y f_u)$.' },
          { question: 'Use implicit differentiation via partial derivatives to find $\\frac{dy}{dx}$ for $x^2 y + \\sin(xy) = 1$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Use implicit differentiation via partial derivatives to find $\\frac{dy}{dx}$ for $x^2 y + \\sin(xy) = 1$.', 'Let $F(x, y) = x^2 y + \\sin(xy) - 1$.', 'Substitute and simplify to obtain the final result: Then $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{2xy + y\\cos(xy)}{x^2 + x\\cos(xy)}$.'], answer: 'Then $\\frac{dy}{dx} = -\\frac{F_x}{F_y} = -\\frac{2xy + y\\cos(xy)}{x^2 + x\\cos(xy)}$.' },
          { question: 'If $z = e^x \\sin y$, $x = s t^2$, $y = s^2 t$, find $\\frac{\\partial z}{\\partial s}$ and $\\frac{\\partial z}{\\partial t}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = e^x \\sin y$, $x = s t^2$, $y = s^2 t$, find $\\frac{\\partial z}{\\partial s}$ and $\\frac{\\partial z}{\\partial t}$.', 'Perform the algebraic/calculus simplification:', '$z_s = e^x\\sin y (t^2) + e^x\\cos y (2st)$ and $z_t = e^x\\sin y (2st) + e^x\\cos y (s^2)$.'], answer: '$z_s = e^x\\sin y (t^2) + e^x\\cos y (2st)$ and $z_t = e^x\\sin y (2st) + e^x\\cos y (s^2)$.' },
          { question: 'Find $\\frac{dw}{dt}$ at $t = 0$ if $w = x^2 + y^2$, $x = \\cos t + \\sin t$, $y = \\cos t - \\sin t$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Find $\\frac{dw}{dt}$ at $t = 0$ if $w = x^2 + y^2$, $x = \\cos t + \\sin t$, $y = \\cos t - \\sin t$.', 'At $t = 0$: $x = 1, y = 1, x\'(0) = 1, y\'(0) = -1$.', 'Substitute and simplify to obtain the final result: $\\frac{dw}{dt} = 2(1)(1) + 2(1)(-1) = 0$.'], answer: '$\\frac{dw}{dt} = 2(1)(1) + 2(1)(-1) = 0$.' },
          { question: 'If $z = f(x - y, y - x)$, prove that $\\frac{\\partial z}{\\partial x} + \\frac{\\partial z}{\\partial y} = 0$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = f(x - y, y - x)$, prove that $\\frac{\\partial z}{\\partial x} + \\frac{\\partial z}{\\partial y} = 0$.', 'Let $u = x - y, v = y - x$.', '$z_x = f_u - f_v$ and $z_y = -f_u + f_v$.'], answer: '$z_x + z_y = 0$.' },
          { question: 'Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ implicitly for $x^2 + y^2 + z^2 = 3xyz$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ implicitly for $x^2 + y^2 + z^2 = 3xyz$.', 'Let $F = x^2 + y^2 + z^2 - 3xyz$.', 'Substitute and simplify to obtain the final result: Then $z_x = -\\frac{F_x}{F_z} = \\frac{3yz - 2x}{2z - 3xy}$ and $z_y = \\frac{3xz - 2y}{2z - 3xy}$.'], answer: 'Then $z_x = -\\frac{F_x}{F_z} = \\frac{3yz - 2x}{2z - 3xy}$ and $z_y = \\frac{3xz - 2y}{2z - 3xy}$.' },
          { question: 'If $u = f(r, \\theta)$ where $x = r\\cos\\theta, y = r\\sin\\theta$, show that $u_x^2 + u_y^2 = u_r^2 + \\frac{1}{r^2}u_\\theta^2$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $u = f(r, \\theta)$ where $x = r\\cos\\theta, y = r\\sin\\theta$, show that $u_x^2 + u_y^2 = u_r^2 + \\frac{1}{r^2}u_\\theta^2$.', '$u_r = u_x\\cos\\theta + u_y\\sin\\theta$ and $\\frac{1}{r}u_\\theta = -u_x\\sin\\theta + u_y\\cos\\theta$.', 'Substitute and simplify to obtain the final result: Squaring and adding gives $u_r^2 + \\frac{1}{r^2}u_\\theta^2 = u_x^2 + u_y^2$.'], answer: 'Squaring and adding gives $u_r^2 + \\frac{1}{r^2}u_\\theta^2 = u_x^2 + u_y^2$.' },
          { question: 'Find $\\frac{dy}{dx}$ at $(1, 1)$ for $x^3 + y^3 + 3xy = 5$ using $-F_x / F_y$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Find $\\frac{dy}{dx}$ at $(1, 1)$ for $x^3 + y^3 + 3xy = 5$ using $-F_x / F_y$.', '$F_x = 3x^2 + 3y$, $F_y = 3y^2 + 3x$.', 'Substitute and simplify to obtain the final result: At $(1, 1)$: $\\frac{dy}{dx} = -\\frac{6}{6} = -1$.'], answer: 'At $(1, 1)$: $\\frac{dy}{dx} = -\\frac{6}{6} = -1$.' },
          { question: 'If $w = \\ln(x^2 + y^2)$, $x = e^t$, $y = e^{-t}$, find $\\frac{dw}{dt}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $w = \\ln(x^2 + y^2)$, $x = e^t$, $y = e^{-t}$, find $\\frac{dw}{dt}$.', 'Perform the algebraic/calculus simplification:', '$\\frac{dw}{dt} = \\frac{2x e^t - 2y e^{-t}}{x^2 + y^2} = \\frac{2(e^{2t} - e^{-2t})}{e^{2t} + e^{-2t}} = 2\\tanh(2t)$.'], answer: '$\\frac{dw}{dt} = \\frac{2x e^t - 2y e^{-t}}{x^2 + y^2} = \\frac{2(e^{2t} - e^{-2t})}{e^{2t} + e^{-2t}} = 2\\tanh(2t)$.' },
          { question: 'If $z = x^2 y - y^2 x$, $x = u + v$, $y = u - v$, find $\\frac{\\partial z}{\\partial u}$ and $\\frac{\\partial z}{\\partial v}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = x^2 y - y^2 x$, $x = u + v$, $y = u - v$, find $\\frac{\\partial z}{\\partial u}$ and $\\frac{\\partial z}{\\partial v}$.', '$z_u = (2xy - y^2)(1) + (x^2 - 2xy)(1) = x^2 - y^2 = 4uv$.', 'Substitute and simplify to obtain the final result: $z_v = (2xy - y^2)(1) + (x^2 - 2xy)(-1) = 4xy - x^2 - y^2$.'], answer: '$z_v = (2xy - y^2)(1) + (x^2 - 2xy)(-1) = 4xy - x^2 - y^2$.' },
          { question: 'The radius of a right circular cylinder increases at $2\\text{ cm/s}$ and height decreases at $3\\text{ cm/s}$. Find the rate of change of volume when $r = 4\\text{ cm}, h = 6\\text{ cm}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): The radius of a right circular cylinder increases at $2\\text{ cm/s}$ and height decreases at $3\\text{ cm/s}$. Find the rate of change of volume when $r = 4\\text{ cm}, h = 6\\text{ cm}$.', 'Compute/simplify: $V = \\pi r^2 h$.', 'Substitute and simplify to obtain the final result: This simplifies to $\\frac{dV}{dt} = 2\\pi r h \\frac{dr}{dt} + \\pi r^2 \\frac{dh}{dt} = 2\\pi(4)(6)(2) + \\pi(16)(-3) = 48\\pi\\text{ cm}^3/\\text{s}$.'], answer: 'This simplifies to $\\frac{dV}{dt} = 2\\pi r h \\frac{dr}{dt} + \\pi r^2 \\frac{dh}{dt} = 2\\pi(4)(6)(2) + \\pi(16)(-3) = 48\\pi\\text{ cm}^3/\\text{s}$.' },
          { question: 'If $z = f(y/x)$, prove that $x \\frac{\\partial z}{\\partial x} + y \\frac{\\partial z}{\\partial y} = 0$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = f(y/x)$, prove that $x \\frac{\\partial z}{\\partial x} + y \\frac{\\partial z}{\\partial y} = 0$.', 'Let $u = y/x$.', '$z_x = f\'(u)(-y/x^2)$ and $z_y = f\'(u)(1/x)$.'], answer: '$x z_x + y z_y = 0$.' },
          { question: 'Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ if $e^z = xyz$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ if $e^z = xyz$.', 'Let $F = e^z - xyz = 0$.', 'Substitute and simplify to obtain the final result: Then $z_x = -\\frac{-yz}{e^z - xy} = \\frac{yz}{e^z - xy}$ and $z_y = \\frac{xz}{e^z - xy}$.'], answer: 'Then $z_x = -\\frac{-yz}{e^z - xy} = \\frac{yz}{e^z - xy}$ and $z_y = \\frac{xz}{e^z - xy}$.' },
          { question: 'If $w = \\sqrt{x^2 + y^2}$, $x = \\cos\\theta$, $y = \\sin\\theta$, compute $\\frac{dw}{d\\theta}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $w = \\sqrt{x^2 + y^2}$, $x = \\cos\\theta$, $y = \\sin\\theta$, compute $\\frac{dw}{d\\theta}$.', 'Perform the algebraic/calculus simplification:', '$\\frac{dw}{d\\theta} = \\frac{x(-\\sin\\theta) + y(\\cos\\theta)}{\\sqrt{x^2+y^2}} = \\frac{-\\cos\\theta\\sin\\theta + \\sin\\theta\\cos\\theta}{1} = 0$.'], answer: '$\\frac{dw}{d\\theta} = \\frac{x(-\\sin\\theta) + y(\\cos\\theta)}{\\sqrt{x^2+y^2}} = \\frac{-\\cos\\theta\\sin\\theta + \\sin\\theta\\cos\\theta}{1} = 0$.' },
          { question: 'If $u = f(x + ct) + g(x - ct)$, show using the chain rule that $u_{tt} = c^2 u_{xx}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $u = f(x + ct) + g(x - ct)$, show using the chain rule that $u_{tt} = c^2 u_{xx}$.', 'Let $u = f(p) + g(q)$ with $p = x+ct, q = x-ct$.', 'Substitute and simplify to obtain the final result: Then $u_{xx} = f\'\'(p) + g\'\'(q)$ and $u_{tt} = c^2 f\'\'(p) + c^2 g\'\'(q) = c^2 u_{xx}$.'], answer: 'Then $u_{xx} = f\'\'(p) + g\'\'(q)$ and $u_{tt} = c^2 f\'\'(p) + c^2 g\'\'(q) = c^2 u_{xx}$.' },
          { question: 'Find $\\frac{dy}{dx}$ for $\\tan^{-1}(y/x) = \\ln\\sqrt{x^2 + y^2}$ using partial derivatives.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Find $\\frac{dy}{dx}$ for $\\tan^{-1}(y/x) = \\ln\\sqrt{x^2 + y^2}$ using partial derivatives.', '$F = \\tan^{-1}(y/x) - \\frac{1}{2}\\ln(x^2+y^2)$.', '$F_x = \\frac{-y - x}{x^2+y^2}, F_y = \\frac{x - y}{x^2+y^2}$.'], answer: '$\\frac{dy}{dx} = \\frac{x + y}{x - y}$.' },
          { question: 'If $w = x e^y$, $x = t^2$, $y = 1 - t$, find $\\frac{dw}{dt}$ at $t = 1$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $w = x e^y$, $x = t^2$, $y = 1 - t$, find $\\frac{dw}{dt}$ at $t = 1$.', '$\\frac{dw}{dt} = e^y(2t) + x e^y(-1)$.', 'At $t = 1$: $x = 1, y = 0$.'], answer: '$\\frac{dw}{dt} = 2 - 1 = 1$.' },
          { question: 'If $z = u^2 + v^2$, $u = r\\cos\\theta$, $v = r\\sin\\theta$, find $\\frac{\\partial z}{\\partial r}$ and $\\frac{\\partial z}{\\partial \\theta}$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): If $z = u^2 + v^2$, $u = r\\cos\\theta$, $v = r\\sin\\theta$, find $\\frac{\\partial z}{\\partial r}$ and $\\frac{\\partial z}{\\partial \\theta}$.', 'Perform the algebraic/calculus simplification:', 'Since $u^2 + v^2 = r^2(\\cos^2\\theta + \\sin^2\\theta) = r^2$, we get $\\frac{\\partial z}{\\partial r} = 2r$ and $\\frac{\\partial z}{\\partial \\theta} = 0$.'], answer: 'Since $u^2 + v^2 = r^2(\\cos^2\\theta + \\sin^2\\theta) = r^2$, we get $\\frac{\\partial z}{\\partial r} = 2r$ and $\\frac{\\partial z}{\\partial \\theta} = 0$.' },
          { question: 'Use implicit differentiation to find $\\frac{\\partial z}{\\partial x}$ at $(1, 1, 1)$ for $x y^2 + y z^2 + z x^2 = 3$.', steps: ['Set up the multivariable chain rule or implicit partial derivative formula ($dy/dx = -F_x/F_y$): Use implicit differentiation to find $\\frac{\\partial z}{\\partial x}$ at $(1, 1, 1)$ for $x y^2 + y z^2 + z x^2 = 3$.', '$F = xy^2 + yz^2 + zx^2 - 3$.', 'At $(1,1,1)$: $F_x = 1 + 2 = 3$, $F_z = 2 + 1 = 3$.'], answer: '$\\frac{\\partial z}{\\partial x} = -\\frac{3}{3} = -1$.' },
        ],
      },
    ],
  },

  'm3-gradient': {
    id: 'm3-gradient',
    moduleId: 3,
    title: 'Chain Rule (3 Variables), Directional Derivatives & Gradient',
    summary:
      'Extending the chain rule to 3D space, computing rates of change in arbitrary directions using $\\nabla f$, tangent planes, and gradient orthogonality.',
    subtopics: [
      'Chain Rule (3 Variables)',
      'Directional Derivative D_u f',
      'Gradient Vector ∇f & Properties',
      'Tangent Plane & Normal Line',
    ],
    keyTakeaways: [
      'Always normalize direction $\\mathbf{v}$ into a unit vector $\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$ before computing $D_{\\mathbf{u}} f = \\nabla f \\cdot \\mathbf{u}$.',
      'Maximum rate of increase is $\\|\\nabla f\\|$ along $\\nabla f$; maximum decrease is $-\\|\\nabla f\\|$ along $-\\nabla f$.',
      '$\\nabla f$ is always orthogonal (normal) to the level curve $f(x,y)=c$ or level surface $F(x,y,z)=c$.',
    ],
    sections: [
      {
        num: '01',
        title: '3-Variable Chain Rule, Directional Derivative & Gradient Properties',
        bullets: [
          '**3-Variable Chain Rule**: For $w = f(x(t), y(t), z(t))$, $\\frac{dw}{dt} = f_x \\frac{dx}{dt} + f_y \\frac{dy}{dt} + f_z \\frac{dz}{dt} = \\nabla f \\cdot \\mathbf{r}\'(t)$.',
          '**Directional Derivative (Limit & Gradient Forms)**: Along unit vector $\\hat{\\mathbf{u}} = a\\mathbf{i} + b\\mathbf{j}$ (normalize $\\hat{\\mathbf{u}} = \\frac{\\vec{\\mathbf{v}}}{\\|\\vec{\\mathbf{v}}\\|}$ if needed), $\\left(\\frac{df}{ds}\\right)_{P_0} = D_{\\mathbf{u}} f = \\lim_{h\\to 0} \\frac{f(x_0+ha, y_0+hb)-f(x_0,y_0)}{h} = \\nabla f \\cdot \\hat{\\mathbf{u}}$.',
          '**Extremal Rates**: Max rate of increase is $+\\|\\nabla f\\|$ along $+\\nabla f$; max rate of decrease is $-\\|\\nabla f\\|$ along $-\\nabla f$; zero change occurs orthogonal to $\\nabla f$.',
          '**Tangent Plane**: At $P_0(x_0, y_0, z_0)$ on $F(x,y,z)=c$: $F_x(P_0)(x-x_0) + F_y(P_0)(y-y_0) + F_z(P_0)(z-z_0) = 0$.',
        ],
        formula:
          '\\nabla f = \\frac{\\partial f}{\\partial x}\\mathbf{i} + \\frac{\\partial f}{\\partial y}\\mathbf{j}, \\qquad D_{\\mathbf{u}} f(P) = \\nabla f(P) \\cdot \\hat{\\mathbf{u}} = \\|\\nabla f(P)\\| \\cos\\theta',
        workedExample: {
          problem:
            'Find the directional derivative of $f(x, y) = x^2 y^3 - 4y$ at $(2, -1)$ in the direction of $\\mathbf{v} = 2\\mathbf{i} + 5\\mathbf{j}$, and the direction of zero change.',
          steps: [
            'Compute gradient: $\\nabla f = \\langle 2xy^3, \\; 3x^2 y^2 - 4 \\rangle$.',
            'At $(2, -1)$: $\\nabla f(2, -1) = \\langle -4, 8 \\rangle$.',
            'Unit vector: $\\mathbf{u} = \\frac{1}{\\sqrt{29}}\\langle 2, 5 \\rangle$.',
            '$D_{\\mathbf{u}} f = \\frac{-8 + 40}{\\sqrt{29}} = \\frac{32}{\\sqrt{29}}$.',
            'Zero change occurs perpendicular to $\\nabla f = \\langle -4, 8 \\rangle$, i.e., along $\\pm\\langle 8, 4 \\rangle$ (or unit vectors $\\pm\\frac{1}{\\sqrt{5}}\\langle 2, 1 \\rangle$).',
          ],
          answer: '$D_{\\mathbf{u}} f = \\frac{32}{\\sqrt{29}}$; max rate $= 4\\sqrt{5}$; zero change along $\\pm\\langle 2, 1 \\rangle$.',
        },
      },
      {
        num: '3.3',
        title: 'Chapter 3 Practice Questions: 3-Variable Chain Rule, Gradient & Directional Derivative',
        problems: [
          { question: 'If $w = xy + yz + zx$, $x = t$, $y = \\cos t$, $z = \\sin t$, find $\\frac{dw}{dt}$ at $t = 0$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: If $w = xy + yz + zx$, $x = t$, $y = \\cos t$, $z = \\sin t$, find $\\frac{dw}{dt}$ at $t = 0$.', 'At $t = 0$: $(x, y, z) = (0, 1, 0)$ and $(x\', y\', z\') = (1, 0, 1)$.', '$\\nabla w = \\langle y+z, x+z, x+y \\rangle = \\langle 1, 0, 1 \\rangle$.'], answer: '$\\frac{dw}{dt} = 1(1) + 0(0) + 1(1) = 2$.' },
          { question: 'Find the gradient $\\nabla f(1, -1, 2)$ for $f(x, y, z) = x^2 y - y z^3 + z$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the gradient $\\nabla f(1, -1, 2)$ for $f(x, y, z) = x^2 y - y z^3 + z$.', '$\\nabla f = \\langle 2xy, x^2 - z^3, -3yz^2 + 1 \\rangle$.', 'Substitute and simplify to obtain the final result: At $(1, -1, 2)$: $\\nabla f = \\langle -2, 1 - 8, 12 + 1 \\rangle = \\langle -2, -7, 13 \\rangle$.'], answer: 'At $(1, -1, 2)$: $\\nabla f = \\langle -2, 1 - 8, 12 + 1 \\rangle = \\langle -2, -7, 13 \\rangle$.' },
          { question: 'Find the directional derivative of $f(x, y, z) = xy + yz + zx$ at $(1, 1, 1)$ in the direction of $\\mathbf{v} = 2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the directional derivative of $f(x, y, z) = xy + yz + zx$ at $(1, 1, 1)$ in the direction of $\\mathbf{v} = 2\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}$.', '$\\nabla f(1, 1, 1) = \\langle 2, 2, 2 \\rangle$.', 'Unit vector $\\mathbf{u} = \\frac{1}{3}\\langle 2, -1, 2 \\rangle$.'], answer: '$D_{\\mathbf{u}} f = \\langle 2, 2, 2 \\rangle \\cdot \\frac{1}{3}\\langle 2, -1, 2 \\rangle = \\frac{6}{3} = 2$.' },
          { question: 'Find the maximum rate of change of $f(x, y) = e^x \\cos y$ at $(0, \\pi/4)$ and the unit direction in which it occurs.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the maximum rate of change of $f(x, y) = e^x \\cos y$ at $(0, \\pi/4)$ and the unit direction in which it occurs.', '$\\nabla f(0, \\pi/4) = \\langle e^0\\cos(\\pi/4), -e^0\\sin(\\pi/4) \\rangle = \\langle \\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}} \\rangle$.', 'Substitute and simplify to obtain the final result: Max rate $= \\|\\nabla f\\| = 1$ in direction $\\langle \\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}} \\rangle$.'], answer: 'Max rate $= \\|\\nabla f\\| = 1$ in direction $\\langle \\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}} \\rangle$.' },
          { question: 'Find the directional derivative of $f(x, y) = x^2 y^3 - 4y$ at $(2, -1)$ in the direction of $\\mathbf{v} = 2\\mathbf{i} + 5\\mathbf{j}$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the directional derivative of $f(x, y) = x^2 y^3 - 4y$ at $(2, -1)$ in the direction of $\\mathbf{v} = 2\\mathbf{i} + 5\\mathbf{j}$.', '$\\nabla f(2, -1) = \\langle 2(2)(-1)^3, 3(2)^2(-1)^2 - 4 \\rangle = \\langle -4, 8 \\rangle$.', 'Unit vector $\\mathbf{u} = \\frac{1}{\\sqrt{29}}\\langle 2, 5 \\rangle$.'], answer: '$D_{\\mathbf{u}} f = \\frac{-8 + 40}{\\sqrt{29}} = \\frac{32}{\\sqrt{29}}$.' },
          { question: 'Find the directions of zero change of $f(x, y) = \\frac{x^2}{2} + \\frac{y^2}{2}$ at $(1, 1)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the directions of zero change of $f(x, y) = \\frac{x^2}{2} + \\frac{y^2}{2}$ at $(1, 1)$.', '$\\nabla f(1, 1) = \\langle 1, 1 \\rangle$.', 'Substitute and simplify to obtain the final result: Zero change occurs perpendicular to $\\nabla f$: $\\mathbf{u} = \\pm \\frac{1}{\\sqrt{2}}\\langle 1, -1 \\rangle$.'], answer: 'Zero change occurs perpendicular to $\\nabla f$: $\\mathbf{u} = \\pm \\frac{1}{\\sqrt{2}}\\langle 1, -1 \\rangle$.' },
          { question: 'Find the tangent plane and normal line to the surface $x^2 + 2y^2 + 3z^2 = 6$ at $(1, 1, 1)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the tangent plane and normal line to the surface $x^2 + 2y^2 + 3z^2 = 6$ at $(1, 1, 1)$.', '$\\nabla F(1, 1, 1) = \\langle 2, 4, 6 \\rangle$.', 'Tangent plane: Compute/simplify: $2(x-1) + 4(y-1) + 6(z-1) = 0$.', 'This simplifies to $x + 2y + 3z = 6$.'], answer: 'Normal line: $\\frac{x-1}{1} = \\frac{y-1}{2} = \\frac{z-1}{3}$.' },
          { question: 'If $w = x^2 + y^2 + z^2$, $x = \\rho\\sin\\phi\\cos\\theta$, $y = \\rho\\sin\\phi\\sin\\theta$, $z = \\rho\\cos\\phi$, find $\\frac{\\partial w}{\\partial \\rho}$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: If $w = x^2 + y^2 + z^2$, $x = \\rho\\sin\\phi\\cos\\theta$, $y = \\rho\\sin\\phi\\sin\\theta$, $z = \\rho\\cos\\phi$, find $\\frac{\\partial w}{\\partial \\rho}$.', 'Notice $w = \\rho^2$.', 'Substitute and simplify to obtain the final result: Directly $\\frac{\\partial w}{\\partial \\rho} = 2\\rho$.'], answer: 'Directly $\\frac{\\partial w}{\\partial \\rho} = 2\\rho$.' },
          { question: 'Find the angle between the surfaces $x^2 + y^2 + z^2 = 9$ and $z = x^2 + y^2 - 3$ at $(2, -1, 2)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the angle between the surfaces $x^2 + y^2 + z^2 = 9$ and $z = x^2 + y^2 - 3$ at $(2, -1, 2)$.', '$\\nabla F(2,-1,2) = \\langle 4, -2, 4 \\rangle$, $\\nabla G(2,-1,2) = \\langle 4, -2, -1 \\rangle$.', 'Substitute and simplify to obtain the final result: $\\cos\\theta = \\frac{16 + 4 - 4}{6\\sqrt{21}} = \\frac{8}{3\\sqrt{21}}$.'], answer: '$\\cos\\theta = \\frac{16 + 4 - 4}{6\\sqrt{21}} = \\frac{8}{3\\sqrt{21}}$.' },
          { question: 'Find the directional derivative of $f(x, y, z) = \\ln(x^2 + y^2 + z^2)$ at $(1, 2, -2)$ toward $(2, 0, 1)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the directional derivative of $f(x, y, z) = \\ln(x^2 + y^2 + z^2)$ at $(1, 2, -2)$ toward $(2, 0, 1)$.', '$\\nabla f(1, 2, -2) = \\frac{2}{9}\\langle 1, 2, -2 \\rangle$.', 'Direction vector $\\mathbf{v} = \\langle 1, -2, 3 \\rangle$ gives $\\mathbf{u} = \\frac{1}{\\sqrt{14}}\\langle 1, -2, 3 \\rangle$.'], answer: '$D_{\\mathbf{u}} f = \\frac{2(1 - 4 - 6)}{9\\sqrt{14}} = -\\frac{2}{\\sqrt{14}}$.' },
          { question: 'Find a unit normal vector to the surface $x^2 y + 2xz = 4$ at $(2, -2, 3)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find a unit normal vector to the surface $x^2 y + 2xz = 4$ at $(2, -2, 3)$.', '$\\nabla F(2, -2, 3) = \\langle 2xy + 2z, x^2, 2x \\rangle|_{(2,-2,3)} = \\langle -2, 4, 4 \\rangle$.', 'Substitute and simplify to obtain the final result: Unit normal $= \\pm \\frac{1}{6}\\langle -2, 4, 4 \\rangle = \\pm \\frac{1}{3}\\langle -1, 2, 2 \\rangle$.'], answer: 'Unit normal $= \\pm \\frac{1}{6}\\langle -2, 4, 4 \\rangle = \\pm \\frac{1}{3}\\langle -1, 2, 2 \\rangle$.' },
          { question: 'If $w = x/y + y/z$, $x = e^t, y = e^{2t}, z = e^{3t}$, find $\\frac{dw}{dt}$ at $t = 0$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: If $w = x/y + y/z$, $x = e^t, y = e^{2t}, z = e^{3t}$, find $\\frac{dw}{dt}$ at $t = 0$.', 'Substitute: $w = e^{-t} + e^{-t} = 2e^{-t}$.', 'Substitute and simplify to obtain the final result: $\\frac{dw}{dt}|_{t=0} = -2$.'], answer: '$\\frac{dw}{dt}|_{t=0} = -2$.' },
          { question: 'Find the direction in which $f(x, y, z) = x e^y + y e^z + z e^x$ decreases most rapidly at $(0, 0, 0)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the direction in which $f(x, y, z) = x e^y + y e^z + z e^x$ decreases most rapidly at $(0, 0, 0)$.', '$\\nabla f(0, 0, 0) = \\langle 1, 1, 1 \\rangle$.', 'Substitute and simplify to obtain the final result: Most rapid decrease is in the direction $-\\nabla f / \\|\\nabla f\\| = -\\frac{1}{\\sqrt{3}}\\langle 1, 1, 1 \\rangle$.'], answer: 'Most rapid decrease is in the direction $-\\nabla f / \\|\\nabla f\\| = -\\frac{1}{\\sqrt{3}}\\langle 1, 1, 1 \\rangle$.' },
          { question: 'Find the tangent line to the level curve $x^2 - xy + y^2 = 7$ at $(2, -1)$ using $\\nabla f$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the tangent line to the level curve $x^2 - xy + y^2 = 7$ at $(2, -1)$ using $\\nabla f$.', '$\\nabla f(2, -1) = \\langle 2x - y, -x + 2y \\rangle|_{(2,-1)} = \\langle 5, -4 \\rangle$.', 'Tangent line: Compute/simplify: $5(x - 2) - 4(y + 1) = 0$.'], answer: 'This simplifies to $5x - 4y = 14$.' },
          { question: 'In what direction is the directional derivative of $f(x, y) = x^2 - y^2$ at $(1, 1)$ equal to zero?', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: In what direction is the directional derivative of $f(x, y) = x^2 - y^2$ at $(1, 1)$ equal to zero?', '$\\nabla f(1, 1) = \\langle 2, -2 \\rangle$.', 'Substitute and simplify to obtain the final result: Directions orthogonal to $\\langle 2, -2 \\rangle$ are $\\pm \\frac{1}{\\sqrt{2}}\\langle 1, 1 \\rangle$.'], answer: 'Directions orthogonal to $\\langle 2, -2 \\rangle$ are $\\pm \\frac{1}{\\sqrt{2}}\\langle 1, 1 \\rangle$.' },
          { question: 'Find the directional derivative of $f(x, y) = \\tan^{-1}(y/x)$ at $(1, 1)$ in the direction making angle $60^\\circ$ with the $x$-axis.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the directional derivative of $f(x, y) = \\tan^{-1}(y/x)$ at $(1, 1)$ in the direction making angle $60^\\circ$ with the $x$-axis.', '$\\nabla f(1, 1) = \\langle -\\frac{1}{2}, \\frac{1}{2} \\rangle$ and $\\mathbf{u} = \\langle \\frac{1}{2}, \\frac{\\sqrt{3}}{2} \\rangle$.', 'Substitute and simplify to obtain the final result: $D_{\\mathbf{u}} f = \\frac{\\sqrt{3} - 1}{4}$.'], answer: '$D_{\\mathbf{u}} f = \\frac{\\sqrt{3} - 1}{4}$.' },
          { question: 'Show that $\\nabla(fg) = f\\nabla g + g\\nabla f$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Show that $\\nabla(fg) = f\\nabla g + g\\nabla f$.', 'In each coordinate, $\\frac{\\partial(fg)}{\\partial x_i} = f\\frac{\\partial g}{\\partial x_i} + g\\frac{\\partial f}{\\partial x_i}$.', 'Substitute and simplify to obtain the final result: $\\nabla(fg) = f\\nabla g + g\\nabla f$.'], answer: '$\\nabla(fg) = f\\nabla g + g\\nabla f$.' },
          { question: 'If $r = \\sqrt{x^2 + y^2 + z^2}$, prove that $\\nabla r = \\frac{\\mathbf{r}}{r}$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: If $r = \\sqrt{x^2 + y^2 + z^2}$, prove that $\\nabla r = \\frac{\\mathbf{r}}{r}$.', '$\\frac{\\partial r}{\\partial x} = \\frac{x}{\\sqrt{x^2+y^2+z^2}} = \\frac{x}{r}$, and similarly for $y, z$.', 'Substitute and simplify to obtain the final result: Thus $\\nabla r = \\frac{\\mathbf{r}}{r}$.'], answer: 'Thus $\\nabla r = \\frac{\\mathbf{r}}{r}$.' },
          { question: 'Find the rate of change of temperature $T(x, y, z) = 100 e^{-(x^2+y^2+z^2)}$ at $(1, 0, 0)$ in the direction of $\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the rate of change of temperature $T(x, y, z) = 100 e^{-(x^2+y^2+z^2)}$ at $(1, 0, 0)$ in the direction of $\\mathbf{i} + \\mathbf{j} + \\mathbf{k}$.', '$\\nabla T(1, 0, 0) = \\langle -200e^{-1}, 0, 0 \\rangle$.', 'Substitute and simplify to obtain the final result: With $\\mathbf{u} = \\frac{1}{\\sqrt{3}}\\langle 1, 1, 1 \\rangle$, $D_{\\mathbf{u}} T = -\\frac{200}{e\\sqrt{3}}$.'], answer: 'With $\\mathbf{u} = \\frac{1}{\\sqrt{3}}\\langle 1, 1, 1 \\rangle$, $D_{\\mathbf{u}} T = -\\frac{200}{e\\sqrt{3}}$.' },
          { question: 'Find the equation of the tangent plane to $z = x^2 + y^2$ at $(1, 2, 5)$.', steps: ['Compute the gradient vector $\\nabla f$ (partial derivatives) at the given point: Find the equation of the tangent plane to $z = x^2 + y^2$ at $(1, 2, 5)$.', '$z_x(1, 2) = 2, z_y(1, 2) = 4$.', 'Tangent plane: Compute/simplify: $z - 5 = 2(x - 1) + 4(y - 2)$.'], answer: 'This simplifies to $2x + 4y - z = 5$.' },
        ],
      },
    ],
  },

  'm3-local-extrema': {
    id: 'm3-local-extrema',
    moduleId: 3,
    title: 'Local Extrema, Critical Points & Saddle Points',
    summary:
      'Locating stationary points via first partial derivatives and classifying local maxima, local minima, and saddle points with the Second Derivative Test.',
    subtopics: [
      'First Derivative Theorem',
      'Critical Points',
      'Saddle Points',
      'Second Derivative Test (Discriminant D)',
    ],
    keyTakeaways: [
      'Interior critical points satisfy $f_x(a, b) = 0$ and $f_y(a, b) = 0$ simultaneously.',
      'Compute the discriminant $D = f_{xx} f_{yy} - (f_{xy})^2$ at each critical point.',
      'A saddle point behaves like a minimum along one curve and a maximum along another ($D < 0$).',
    ],
    sections: [
      {
        num: '01',
        title: 'Critical Points, First & Second Derivative Tests',
        bullets: [
          '**Critical Point**: A point $(a, b)$ where $f_x(a,b) = 0$ and $f_y(a,b) = 0$ (or where $f_x, f_y$ fail to exist).',
          '**Relative Extrema & Saddle**: Local max if $f(a,b) \\ge f(x,y)$ nearby; local min if $f(a,b) \\le f(x,y)$ nearby; **saddle point** if critical point is neither max nor min.',
          '**1D First Derivative Test**: Check sign of $f\'(x)$ around critical points: $+ \\to -$ gives **local max**, $- \\to +$ gives **local min**, no sign change gives **inflection**.',
          '**2D Second Derivative Test**: Compute discriminant $D(a, b) = f_{xx}(a,b)f_{yy}(a,b) - [f_{xy}(a,b)]^2$:',
        ],
        table: {
          headers: ['Condition on D', 'Condition on f_xx', 'Conclusion at (a, b)'],
          rows: [
            ['$D > 0$', '$f_{xx} > 0$', 'Local Minimum'],
            ['$D > 0$', '$f_{xx} < 0$', 'Local Maximum'],
            ['$D < 0$', 'Any', 'Saddle Point'],
            ['$D = 0$', 'Any', 'Test is Inconclusive (check directly)'],
          ],
        },
        workedExample: {
          problem: 'Classify the critical points of $f(x, y) = x^3 + y^3 - 3xy$.',
          steps: [
            '$f_x = 3x^2 - 3y = 0 \\implies y = x^2$.',
            '$f_y = 3y^2 - 3x = 0 \\implies x^4 - x = 0 \\implies x(x^3 - 1) = 0 \\implies x = 0, 1$.',
            'Critical points: $(0, 0)$ and $(1, 1)$.',
            '$f_{xx} = 6x, \\; f_{yy} = 6y, \\; f_{xy} = -3 \\implies D = 36xy - 9$.',
            'At $(0, 0)$: $D = -9 < 0 \\implies$ Saddle Point.',
            'At $(1, 1)$: $D = 27 > 0$ and $f_{xx} = 6 > 0 \\implies$ Local Minimum with $f(1,1) = -1$.',
          ],
          answer: '$(0,0)$ is a Saddle Point; $(1,1)$ is a Local Minimum ($f = -1$).',
        },
      },
      {
        num: '3.6',
        title: 'Chapter 3 Practice Questions: Local Extrema & Saddle Points',
        problems: [
          { question: 'Find all critical points of $f(x, y) = x^3 + y^3 - 3xy$ and classify each using the Second Derivative Test.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find all critical points of $f(x, y) = x^3 + y^3 - 3xy$ and classify each using the Second Derivative Test.', '$f_x = 3x^2 - 3y = 0, f_y = 3y^2 - 3x = 0 \\Rightarrow (0,0)$ and $(1,1)$.', 'At $(0,0)$: $D = -9 < 0$ (saddle).'], answer: 'At $(1,1)$: $f_{xx} = 6 > 0, D = 27 > 0$ (local min $-1$).' },
          { question: 'Locate and classify the critical points of $f(x, y) = x^2 - 2xy + 2y^2 - 2x + 2y + 1$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Locate and classify the critical points of $f(x, y) = x^2 - 2xy + 2y^2 - 2x + 2y + 1$.', 'Compute/simplify: $f_x = 2x - 2y - 2 = 0, f_y = -2x + 4y + 2 = 0$.', 'This simplifies to $(1, 0)$.', '$f_{xx} = 2 > 0, D = 8 - 4 = 4 > 0$.'], answer: '$(1, 0)$ is a local minimum ($f = 0$).' },
          { question: 'Test $f(x, y) = x^4 + y^4 - 4xy + 1$ for local maxima, local minima, and saddle points.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Test $f(x, y) = x^4 + y^4 - 4xy + 1$ for local maxima, local minima, and saddle points.', 'Compute/simplify: $f_x = 4x^3 - 4y = 0, f_y = 4y^3 - 4x = 0$.', 'This simplifies to $(0,0), (1,1), (-1,-1)$.', 'At $(0,0)$: $D = -16 < 0$ (saddle).'], answer: 'At $(\\pm 1, \\pm 1)$: $f_{xx} = 12 > 0, D = 128 > 0$ (local minima $-1$).' },
          { question: 'Find and classify the critical points of $f(x, y) = 5xy - 7x^2 + 3x - 6y + 2$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find and classify the critical points of $f(x, y) = 5xy - 7x^2 + 3x - 6y + 2$.', 'Compute/simplify: $f_x = 5y - 14x + 3 = 0, f_y = 5x - 6 = 0$.', 'This simplifies to $x = \\frac{6}{5}, y = \\frac{69}{25}$.', '$D = (-14)(0) - 25 = -25 < 0$.'], answer: 'It is a saddle point.' },
          { question: 'Classify all critical points of $f(x, y) = x^3 - 3x + y^3 - 3y$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Classify all critical points of $f(x, y) = x^3 - 3x + y^3 - 3y$.', 'Compute/simplify: $f_x = 3x^2 - 3 = 0, f_y = 3y^2 - 3 = 0$.', 'This simplifies to $(\\pm 1, \\pm 1)$.', '$(1,1)$ local min;', '$(-1,-1)$ local max;'], answer: '$(1,-1)$ and $(-1,1)$ saddle points.' },
          { question: 'Find the local extrema and saddle points of $f(x, y) = x^2 + xy + y^2 + 3x - 3y + 4$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the local extrema and saddle points of $f(x, y) = x^2 + xy + y^2 + 3x - 3y + 4$.', 'Compute/simplify: $f_x = 2x + y + 3 = 0, f_y = x + 2y - 3 = 0$.', 'This simplifies to $(-3, 3)$.', '$f_{xx} = 2 > 0, D = 4 - 1 = 3 > 0$.'], answer: '$(-3, 3)$ is a local minimum ($f = -5$).' },
          { question: 'Test $f(x, y) = x^3 + y^2 - 6xy + 6x + 3y - 2$ for extrema.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Test $f(x, y) = x^3 + y^2 - 6xy + 6x + 3y - 2$ for extrema.', 'Compute/simplify: $f_x = 3x^2 - 6y + 6 = 0, f_y = 2y - 6x + 3 = 0$.', 'This simplifies to $y = 3x - \\frac{3}{2}$.', 'Compute/simplify: $3x^2 - 18x + 15 = 0$.', 'This simplifies to $x = 1, 5$.', '$(1, 3/2)$ is a saddle;'], answer: '$(5, 27/2)$ is a local min.' },
          { question: 'Find the critical points of $f(x, y) = (x^2 + y^2) e^{-(x^2 + y^2)}$ and classify them.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the critical points of $f(x, y) = (x^2 + y^2) e^{-(x^2 + y^2)}$ and classify them.', 'Write $g(r^2) = r^2 e^{-r^2}$.', 'Substitute and simplify to obtain the final result: Critical points at $(0, 0)$ (local min $0$) and the entire circle $x^2 + y^2 = 1$ (local max $e^{-1}$).'], answer: 'Critical points at $(0, 0)$ (local min $0$) and the entire circle $x^2 + y^2 = 1$ (local max $e^{-1}$).' },
          { question: 'Locate all saddle points of $f(x, y) = x^2 y - x^2 - 2y^2$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Locate all saddle points of $f(x, y) = x^2 y - x^2 - 2y^2$.', 'Compute/simplify: $f_x = 2xy - 2x = 0, f_y = x^2 - 4y = 0$.', 'This simplifies to $(0,0), (2,1), (-2,1)$.', 'At $(0,0)$, $f_{xx} = -2, f_{yy} = -4, D = 8 > 0$ (local max);'], answer: 'at $(\\pm 2, 1)$, $D = -16 < 0$ (saddle points).' },
          { question: 'Find the local maximum/minimum of $f(x, y) = xy + \\frac{1}{x} + \\frac{1}{y}$ for $x > 0, y > 0$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the local maximum/minimum of $f(x, y) = xy + \\frac{1}{x} + \\frac{1}{y}$ for $x > 0, y > 0$.', 'Compute/simplify: $f_x = y - x^{-2} = 0, f_y = x - y^{-2} = 0$.', 'This simplifies to $x = y = 1$.', '$f_{xx} = 2 > 0, D = 4 - 1 = 3 > 0$.'], answer: '$(1, 1)$ is a local minimum ($f = 3$).' },
          { question: 'Find and classify the critical points of $f(x, y) = 2x^3 - 6xy + 3y^2$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find and classify the critical points of $f(x, y) = 2x^3 - 6xy + 3y^2$.', '$f_x = 6x^2 - 6y = 0, f_y = -6x + 6y = 0 \\Rightarrow (0,0)$ and $(1,1)$.', '$(0,0)$: $D = -36 < 0$ (saddle).'], answer: '$(1,1)$: $f_{xx} = 12 > 0, D = 36 > 0$ (local min $-1$).' },
          { question: 'Test $f(x, y) = \\sin x \\sin y$ on $(0, \\pi) \\times (0, \\pi)$ for local extrema.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Test $f(x, y) = \\sin x \\sin y$ on $(0, \\pi) \\times (0, \\pi)$ for local extrema.', 'Compute/simplify: $f_x = \\cos x \\sin y = 0, f_y = \\sin x \\cos y = 0$.', 'This simplifies to $(\\pi/2, \\pi/2)$.', 'Here $f_{xx} = -1 < 0, D = 1 > 0$.'], answer: 'A local maximum $1$.' },
          { question: 'Find the critical points of $f(x, y) = x^4 + y^4 - 2x^2 + 4xy - 2y^2$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the critical points of $f(x, y) = x^4 + y^4 - 2x^2 + 4xy - 2y^2$.', 'Compute/simplify: $f_x = 4x^3 - 4x + 4y = 0, f_y = 4y^3 + 4x - 4y = 0$.', 'This simplifies to $(0,0), (\\sqrt{2}, -\\sqrt{2}), (-\\sqrt{2}, \\sqrt{2})$.', '$(0,0)$ is a saddle ($D = -64$);'], answer: '$(\\pm\\sqrt{2}, \\mp\\sqrt{2})$ are local minima ($-8$).' },
          { question: 'Classify the critical points of $f(x, y) = y^2 - x^2$ at $(0, 0)$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Classify the critical points of $f(x, y) = y^2 - x^2$ at $(0, 0)$.', 'At $(0, 0)$: Compute/simplify: $f_{xx} = -2, f_{yy} = 2, f_{xy} = 0$.', 'This simplifies to $D = -4 < 0$.'], answer: '$(0, 0)$ is a saddle point.' },
          { question: 'Find the minimum distance from the point $(1, 2, 3)$ to the plane $x - y + z = 4$ using unconstrained optimization.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the minimum distance from the point $(1, 2, 3)$ to the plane $x - y + z = 4$ using unconstrained optimization.', 'Minimize $d^2 = (x-1)^2 + (y-2)^2 + (4 - x + y - 3)^2$.', 'Substitute and simplify to obtain the final result: Setting $\\nabla(d^2) = 0$ gives minimum distance $\\frac{|1 - 2 + 3 - 4|}{\\sqrt{1 + 1 + 1}} = \\frac{2}{\\sqrt{3}}$.'], answer: 'Setting $\\nabla(d^2) = 0$ gives minimum distance $\\frac{|1 - 2 + 3 - 4|}{\\sqrt{1 + 1 + 1}} = \\frac{2}{\\sqrt{3}}$.' },
          { question: 'Find the local extrema of $f(x, y) = x e^y - e^x$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the local extrema of $f(x, y) = x e^y - e^x$.', 'Compute/simplify: $f_x = e^y - e^x = 0, f_y = x e^y = 0$.', 'This simplifies to $x = 0, y = 0$.'], answer: 'At $(0, 0)$: $f_{xx} = -1, f_{yy} = 0, f_{xy} = 1 \\Rightarrow D = -1 < 0$ (saddle point).' },
          { question: 'Test $f(x, y) = x^2 y^2$ at $(0, 0)$ and explain why the Second Derivative Test is inconclusive.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Test $f(x, y) = x^2 y^2$ at $(0, 0)$ and explain why the Second Derivative Test is inconclusive.', '$f_{xx}(0,0) = f_{yy}(0,0) = f_{xy}(0,0) = 0 \\Rightarrow D = 0$ (inconclusive).', 'Directly $f(x, y) = x^2 y^2 \\ge 0 = f(0, 0)$.'], answer: '$(0, 0)$ is a local (and global) minimum.' },
          { question: 'Find the critical points of $f(x, y) = 4xy - x^4 - y^4$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the critical points of $f(x, y) = 4xy - x^4 - y^4$.', 'Compute/simplify: $f_x = 4y - 4x^3 = 0, f_y = 4x - 4y^3 = 0$.', 'This simplifies to $(0,0), (1,1), (-1,-1)$.', '$(0,0)$ is a saddle ($D = -16$);'], answer: '$(\\pm 1, \\pm 1)$ are local maxima ($2$).' },
          { question: 'Determine the values of $a$ for which $f(x, y) = x^2 + axy + y^2$ has a local minimum at $(0, 0)$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Determine the values of $a$ for which $f(x, y) = x^2 + axy + y^2$ has a local minimum at $(0, 0)$.', 'Perform the algebraic/calculus simplification:', '$f_{xx} = 2 > 0$ and $D = 4 - a^2 > 0 \\iff a^2 < 4 \\iff -2 < a < 2$.'], answer: '$f_{xx} = 2 > 0$ and $D = 4 - a^2 > 0 \\iff a^2 < 4 \\iff -2 < a < 2$.' },
          { question: 'Find the critical points of $f(x, y) = x^3 y + 12x^2 - 8y$.', steps: ['Find the critical points by solving $f_x = 0$ and $f_y = 0$, then apply the Second Derivative Test $D = f_{xx}f_{yy} - f_{xy}^2$: Find the critical points of $f(x, y) = x^3 y + 12x^2 - 8y$.', 'Compute/simplify: $f_x = 3x^2 y + 24x = 0, f_y = x^3 - 8 = 0$.', 'This simplifies to $x = 2, y = -4$.'], answer: 'At $(2, -4)$, $D = -144 < 0$ (saddle point).' },
        ],
      },
    ],
  },

  'm3-absolute-extrema': {
    id: 'm3-absolute-extrema',
    moduleId: 3,
    title: 'Absolute Extrema on Closed Bounded Regions',
    summary:
      'Finding global maximum and minimum values of continuous functions on compact domains (rectangles, triangles, disks) by checking interior and boundary points.',
    subtopics: [
      'Extreme Value Theorem',
      'Interior Critical Points',
      'Boundary Parameterization',
      'Global Comparison',
    ],
    keyTakeaways: [
      'Any continuous function on a closed, bounded region $R$ attains both an absolute maximum and an absolute minimum.',
      'Step 1: Find critical points strictly INSIDE $R$ using $f_x = 0, f_y = 0$.',
      'Step 2: Reduce $f(x, y)$ to 1D along each boundary edge/curve and check corner endpoints.',
      'Step 3: Compare all candidate $f$-values — largest is absolute max, smallest is absolute min.',
    ],
    sections: [
      {
        num: '01',
        title: 'Closed Bounded Region Procedure',
        paragraphs: [
          'Absolute extrema often occur along boundary edges or corner vertices of $R$, even when $\\nabla f \\ne \\mathbf{0}$ there.',
        ],
        workedExample: {
          problem:
            'Find absolute extrema of $f(x, y) = 2 + 2x + 2y - x^2 - y^2$ on the triangle bounded by $x = 0$, $y = 0$, and $x + y = 9$.',
          steps: [
            'Interior: $f_x = 2 - 2x = 0 \\implies x=1$; $f_y = 2 - 2y = 0 \\implies y=1$. Since $1 + 1 < 9$, $(1, 1)$ is inside with $f(1,1) = 4$.',
            'Edge $y = 0$ ($0 \\le x \\le 9$): $g(x) = 2 + 2x - x^2$, max at $x=1 \\implies f(1,0)=3$; corners $(0,0)\\to 2$, $(9,0)\\to -61$.',
            'Edge $x = 0$ ($0 \\le y \\le 9$): symmetric, $f(0,1)=3$, $(0,9)\\to -61$.',
            'Edge $y = 9 - x$ ($0 \\le x \\le 9$): $h(x) = 20 - x^2 - (9-x)^2$, $h\'(x) = 18 - 4x = 0 \\implies x = 4.5, y = 4.5$, giving $f(4.5, 4.5) = -20.5$.',
          ],
          answer: 'Absolute Max $= 4$ at $(1, 1)$; Absolute Min $= -61$ at $(9, 0)$ and $(0, 9)$.',
        },
      },
      {
        num: '3.9',
        title: 'Chapter 3 Practice Questions: Absolute Extrema on Closed Bounded Regions',
        problems: [
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x^2 + y^2 - 2x - 2y + 4$ on the triangular plate bounded by $x = 0, y = 0, x + y = 4$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x^2 + y^2 - 2x - 2y + 4$ on the triangular plate bounded by $x = 0, y = 0, x + y = 4$.', 'Interior critical point $(1, 1)$ gives $f(1,1) = 2$.', 'Checking edges $x=0, y=0, x+y=4$ and vertices $(0,0), (4,0), (0,4)$: Max is $12$ at $(4,0), (0,4)$;'], answer: 'Min is $2$ at $(1,1)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = 2x^2 - 4x + y^2 - 4y + 1$ on the closed disk $x^2 + y^2 \\le 4$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = 2x^2 - 4x + y^2 - 4y + 1$ on the closed disk $x^2 + y^2 \\le 4$.', 'Interior critical point $(1, 2)$ lies outside $x^2 + y^2 \\le 4$.', 'Parameterize boundary $(2\\cos\\theta, 2\\sin\\theta)$ or use Lagrange multipliers: Max at $(-2/\\sqrt{5}, -4/\\sqrt{5})$ is $9 + 4\\sqrt{5}$;'], answer: 'Min at $(2/\\sqrt{5}, 4/\\sqrt{5})$ is $9 - 4\\sqrt{5}$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x^2 - xy + y^2 + 1$ on the square $0 \\le x \\le 2, 0 \\le y \\le 2$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x^2 - xy + y^2 + 1$ on the square $0 \\le x \\le 2, 0 \\le y \\le 2$.', 'Interior critical point $(0, 0)$ is on the boundary.', 'Checking edges and corners $(0,0), (2,0), (0,2), (2,2)$: Min is $1$ at $(0,0)$;'], answer: 'Max is $5$ at $(2,0), (0,2), (2,2)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = 2x + 2y - x^2 - y^2$ on the triangle with vertices $(0,0), (2,0), (0,2)$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = 2x + 2y - x^2 - y^2$ on the triangle with vertices $(0,0), (2,0), (0,2)$.', 'Interior critical point $(1, 1)$ lies on edge $x + y = 2$ with $f(1, 1) = 2$ (Max).', 'Substitute and simplify to obtain the final result: Vertices give $f(0,0) = f(2,0) = f(0,2) = 0$ (Min).'], answer: 'Vertices give $f(0,0) = f(2,0) = f(0,2) = 0$ (Min).' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x^2 + 2y^2 - x$ on the closed disk $x^2 + y^2 \\le 1$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x^2 + 2y^2 - x$ on the closed disk $x^2 + y^2 \\le 1$.', 'Interior critical point $(1/2, 0)$ gives $f = -1/4$ (Min).', 'Substitute and simplify to obtain the final result: On $y^2 = 1 - x^2$, $g(x) = -x^2 - x + 2$ has max $9/4$ at $x = -1/2, y = \\pm \\sqrt{3}/2$.'], answer: 'On $y^2 = 1 - x^2$, $g(x) = -x^2 - x + 2$ has max $9/4$ at $x = -1/2, y = \\pm \\sqrt{3}/2$.' },
          { question: 'Find the absolute extrema of $f(x, y) = xy - x - 3y$ on the triangular region with vertices $(0,0), (0,4), (5,0)$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = xy - x - 3y$ on the triangular region with vertices $(0,0), (0,4), (5,0)$.', 'Interior: $(3, 1)$ gives $f = -3$.', 'Vertices: $(0,0)\\to 0$, $(5,0)\\to -5$, $(0,4)\\to -12$.'], answer: 'Thus Max is $0$ at $(0,0)$ and Min is $-12$ at $(0,4)$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = 3 + xy - x - 2y$ on the closed triangle bounded by $x = 1, y = 0, y = x$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = 3 + xy - x - 2y$ on the closed triangle bounded by $x = 1, y = 0, y = x$.', 'Perform the algebraic/calculus simplification:', 'On the closed triangle $0 \\le y \\le x \\le 1$: evaluating interior/edges and vertices $(0,0)\\to 3, (1,0)\\to 2, (1,1)\\to 1$ gives Max $3$ at $(0,0)$ and Min $1$ at $(1,1)$.'], answer: 'On the closed triangle $0 \\le y \\le x \\le 1$: evaluating interior/edges and vertices $(0,0)\\to 3, (1,0)\\to 2, (1,1)\\to 1$ gives Max $3$ at $(0,0)$ and Min $1$ at $(1,1)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = x^3 - 3x - y^3 + 12y$ on the square $[0, 2] \\times [0, 3]$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = x^3 - 3x - y^3 + 12y$ on the square $[0, 2] \\times [0, 3]$.', 'Interior: $(1, 2) \\to -2 + 16 = 14$.', 'Checking corners and edges of $[0,2]\\times[0,3]$: Max is $18$ at $(0, 2)$ and $(2, 2)$;'], answer: 'Min is $-2$ at $(1, 0)$.' },
          { question: 'Find the hottest and coldest points on the disk $x^2 + y^2 \\le 1$ if temperature is $T(x, y) = x^2 + 2y^2 - 2x$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the hottest and coldest points on the disk $x^2 + y^2 \\le 1$ if temperature is $T(x, y) = x^2 + 2y^2 - 2x$.', 'Interior: $(1, 0)$ is on the boundary.', 'On $y^2 = 1 - x^2$: $T = -x^2 - 2x + 2$ on $[-1, 1]$.', 'Max $3$ at $(-1, 0)$;'], answer: 'Min $-1$ at $(1, 0)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = x^2 + y^2 + x^2 y + 4$ on $|x| \\le 1, |y| \\le 1$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = x^2 + y^2 + x^2 y + 4$ on $|x| \\le 1, |y| \\le 1$.', 'Interior: $(0, 0)$ gives $4$ (Min).', 'On $x = \\pm 1$: $5 + 2y^2$ has Max $7$ at $(\\pm 1, 1)$.'], answer: 'Thus Max $7$ at $(\\pm 1, 1)$, Min $4$ at $(0, 0)$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = \\sin x + \\cos y$ on $[0, \\pi] \\times [0, \\pi]$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = \\sin x + \\cos y$ on $[0, \\pi] \\times [0, \\pi]$.', 'Interior: no critical points in $(0, \\pi)^2$.', 'Corners/edges: $\\sin x \\in [0, 1]$, $\\cos y \\in [-1, 1]$.', 'Max $2$ at $(\\pi/2, 0)$;'], answer: 'Min $-1$ at $(0, \\pi), (\\pi, \\pi)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = 4x + 6y - x^2 - y^2$ on $0 \\le x \\le 4, 0 \\le y \\le 5$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = 4x + 6y - x^2 - y^2$ on $0 \\le x \\le 4, 0 \\le y \\le 5$.', 'Interior critical point $(2, 3) \\to 4 + 9 = 13$ (Max).', 'Corners $(0,0), (4,0), (0,5), (4,5)$ give $0, 0, 5, 5$.'], answer: 'Min is $0$ at $(0,0), (4,0)$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x^2 - 2xy + 2y$ on the rectangle $0 \\le x \\le 3, 0 \\le y \\le 2$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x^2 - 2xy + 2y$ on the rectangle $0 \\le x \\le 3, 0 \\le y \\le 2$.', 'Interior: $2x - 2y = 0, -2x + 2 = 0 \\Rightarrow (1, 1)$ gives $f = 1$.', 'Boundary corners: $(0,0)\\to 0$, $(3,0)\\to 9$ (Max), $(0,2)\\to 4$, $(3,2)\\to 1$.'], answer: 'Min is $0$ at $(0,0)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = 2x^2 + y^2$ on the closed disk $x^2 + y^2 \\le 9$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = 2x^2 + y^2$ on the closed disk $x^2 + y^2 \\le 9$.', 'Interior: $(0, 0)$ gives $0$ (Min).', 'On $x^2 + y^2 = 9$: $f = x^2 + 9 \\le 18$.'], answer: 'Max is $18$ at $(\\pm 3, 0)$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x + y - xy$ on the closed triangle $x \\ge 0, y \\ge 0, x + y \\le 3$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x + y - xy$ on the closed triangle $x \\ge 0, y \\ge 0, x + y \\le 3$.', 'Interior: $(1, 1)$ gives $1$.', 'Vertices $(0,0)\\to 0, (3,0)\\to 3, (0,3)\\to 3$.', 'Along $x+y=3$: $3 - x(3-x)$ has min $3/4$ at $(3/2, 3/2)$.'], answer: 'Thus Min $0$ at $(0,0)$, Max $3$ at $(3,0), (0,3)$.' },
          { question: 'Find the absolute extrema of $f(x, y) = (x - 1)^2 + (y - 2)^2$ on $x^2 + y^2 \\le 4$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = (x - 1)^2 + (y - 2)^2$ on $x^2 + y^2 \\le 4$.', '$f$ is squared distance from $(1, 2)$ to disk $x^2 + y^2 \\le 4$.', 'Nearest point on disk is $\\frac{2}{\\sqrt{5}}(1, 2)$, Min $= (\\sqrt{5} - 2)^2$;'], answer: 'farthest is $-\\frac{2}{\\sqrt{5}}(1, 2)$, Max $= (\\sqrt{5} + 2)^2$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = x^2 y$ on $x^2 + y^2 \\le 1$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = x^2 y$ on $x^2 + y^2 \\le 1$.', 'Interior: $(0, y)$ gives $0$.', 'On $x^2 = 1 - y^2$: $g(y) = y - y^3$ on $[-1, 1]$ has extrema at $y = \\pm 1/\\sqrt{3}$.'], answer: 'Max $\\frac{2}{3\\sqrt{3}}$ and Min $-\\frac{2}{3\\sqrt{3}}$.' },
          { question: 'Find the absolute extrema of $f(x, y) = e^{-(x^2+y^2)}(x^2 + 2y^2)$ on $x^2 + y^2 \\le 4$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute extrema of $f(x, y) = e^{-(x^2+y^2)}(x^2 + 2y^2)$ on $x^2 + y^2 \\le 4$.', 'Interior: $(0, 0)$ gives $0$ (Min);', 'on $x^2 + y^2 = 1$, $(0, \\pm 1)$ gives $2e^{-1}$ (Max), $(\\pm 1, 0)$ gives $e^{-1}$.'], answer: 'Since $x^2+y^2 \\le 4$, Max is $2e^{-1}$ at $(0, \\pm 1)$ and Min is $0$ at $(0, 0)$.' },
          { question: 'Find the absolute maximum and minimum of $f(x, y) = 2x^3 + y^4$ on $x^2 + y^2 \\le 1$.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Find the absolute maximum and minimum of $f(x, y) = 2x^3 + y^4$ on $x^2 + y^2 \\le 1$.', 'Interior: $(0, 0)$ gives $0$.', 'On $y^2 = 1 - x^2$: $g(x) = 2x^3 + (1 - x^2)^2$ on $[-1, 1]$.'], answer: 'Evaluating critical points and endpoints $x = \\pm 1$ gives Max $2$ at $(1, 0)$ and Min $-2$ at $(-1, 0)$.' },
          { question: 'Explain why a continuous function on an open unbounded region need not attain an absolute maximum or minimum.', steps: ['Evaluate $f$ at all interior critical points and along every boundary segment/corner of the closed bounded region: Explain why a continuous function on an open unbounded region need not attain an absolute maximum or minimum.', 'By the Extreme Value Theorem, compactness (closed and bounded) guarantees extrema;', 'Substitute and simplify to obtain the final result: on an open or unbounded domain, $f$ can approach its supremum/infimum asymptotically or at a missing boundary without attaining it.'], answer: 'on an open or unbounded domain, $f$ can approach its supremum/infimum asymptotically or at a missing boundary without attaining it.' },
        ],
      },
    ],
  },

  'm4-lagrange': {
    id: 'm4-lagrange',
    moduleId: 4,
    title: 'Method of Lagrange Multipliers',
    summary:
      'Optimizing objective functions subject to one or two equality constraints using gradient alignment ($\\nabla f = \\lambda \\nabla g$ and $\\nabla f = \\lambda \\nabla g + \\mu \\nabla h$).',
    subtopics: [
      'Constrained Extrema Concept',
      'One Constraint (∇f = λ∇g)',
      'Two Constraints (∇f = λ∇g + μ∇h)',
    ],
    keyTakeaways: [
      'At a constrained extremum, level surfaces of $f$ and $g$ are tangent, so $\\nabla f = \\lambda \\nabla g$.',
      'For one constraint $g(x,y,z) = 0$, solve the 4 equations: $f_x = \\lambda g_x$, $f_y = \\lambda g_y$, $f_z = \\lambda g_z$, $g = 0$.',
      'For two constraints $g = 0$ and $h = 0$, solve $\\nabla f = \\lambda \\nabla g + \\mu \\nabla h$ together with $g = 0$ and $h = 0$.',
    ],
    sections: [
      {
        num: '01',
        title: 'Lagrange Multipliers (Lagrangian & One Constraint)',
        bullets: [
          '**Lagrangian Function (1 Constraint)**: Define $L(x, y, \\lambda) = f(x, y) + \\lambda g(x, y)$ and solve $\\frac{\\partial L}{\\partial x} = 0$, $\\frac{\\partial L}{\\partial y} = 0$, $\\frac{\\partial L}{\\partial \\lambda} = 0$ (equivalently $\\nabla f = \\lambda \\nabla g$, $g = 0$).',
          '**Closest Point to Origin Pattern**: Minimize squared distance $f(x, y, z) = x^2 + y^2 + z^2$ subject to given plane constraint(s).',
        ],
        formula:
          'L(x,y,\\lambda) = f(x,y) + \\lambda g(x,y), \\qquad \\nabla f = \\lambda \\nabla g, \\quad g = 0',
        workedExample: {
          problem: 'Find the maximum and minimum values of $f(x, y) = xy$ on the ellipse $\\frac{x^2}{8} + \\frac{y^2}{2} = 1$.',
          steps: [
            'Let $g(x, y) = \\frac{x^2}{8} + \\frac{y^2}{2} - 1 = 0$.',
            '$\\nabla f = \\lambda \\nabla g \\implies y = \\lambda \\frac{x}{4}$ and $x = \\lambda y$.',
            'Substitute $x = \\lambda y$: $y = \\frac{\\lambda^2}{4} y \\implies y(\\lambda^2 - 4) = 0$.',
            'Since $y = 0 \\implies x = 0$ (violates $g=0$), we must have $\\lambda = \\pm 2 \\implies x = \\pm 2y$.',
            'Plug into $g = 0$: $\\frac{4y^2}{8} + \\frac{y^2}{2} = 1 \\implies y = \\pm 1, x = \\pm 2$.',
          ],
          answer: 'Maximum $f = 2$ at $(2,1), (-2,-1)$; Minimum $f = -2$ at $(2,-1), (-2,1)$.',
        },
      },
      {
        num: '02',
        title: 'Two-Constraint Optimization',
        paragraphs: [
          'When optimizing $f(x, y, z)$ along the intersection of $g = 0$ and $h = 0$, form $L(x, y, z, \\lambda, \\mu) = f + \\lambda g + \\mu h$ and set $L_x = L_y = L_z = L_\\lambda = L_\\mu = 0$.',
        ],
        formula:
          'L = f + \\lambda g + \\mu h \\implies \\nabla f = \\lambda \\nabla g + \\mu \\nabla h, \\qquad g = 0, \\quad h = 0',
        workedExample: {
          problem:
            'Minimize $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + 2y + 3z = 6$ and $x - y + z = 2$ (or maximize $f(x,y,z) = x + 2y + 3z$ on $x - y + z = 1$ and $x^2 + y^2 = 1$).',
          steps: [
            'Take $f(x, y, z) = x + 2y + 3z$, $g(x, y, z) = x - y + z - 1 = 0$, $h(x, y, z) = x^2 + y^2 - 1 = 0$.',
            'Gradients: $\\nabla f = \\langle 1, 2, 3 \\rangle$, $\\nabla g = \\langle 1, -1, 1 \\rangle$, $\\nabla h = \\langle 2x, 2y, 0 \\rangle$.',
            '$z$-component gives $3 = \\lambda(1) + \\mu(0) \\implies \\lambda = 3$.',
            '$x$ and $y$ components: $1 = 3 + 2\\mu x \\implies \\mu x = -1$; $2 = -3 + 2\\mu y \\implies \\mu y = \\frac{5}{2}$.',
            'Divide or plug into $x^2 + y^2 = 1$: $\\frac{1}{\\mu^2} + \\frac{25}{4\\mu^2} = 1 \\implies \\mu^2 = \\frac{29}{4} \\implies \\mu = \\pm\\frac{\\sqrt{29}}{2}$.',
            'Thus $(x, y) = \\mp\\left(\\frac{2}{\\sqrt{29}}, -\\frac{5}{\\sqrt{29}}\\right)$ and $z = 1 - x + y$.',
          ],
          answer: 'Maximum $= 3 + \\sqrt{29}$ and Minimum $= 3 - \\sqrt{29}$.',
        },
      },
      {
        num: '4.3',
        title: 'Chapter 4 Practice Questions: Lagrange Multipliers',
        problems: [
          { question: 'Use Lagrange multipliers to find the extreme values of $f(x, y) = x^2 + y^2$ subject to $xy = 1$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Use Lagrange multipliers to find the extreme values of $f(x, y) = x^2 + y^2$ subject to $xy = 1$.', 'Compute/simplify: $\\nabla f = \\lambda\\nabla g$.', 'This simplifies to $2x = \\lambda y, 2y = \\lambda x$.', 'This simplifies to $x^2 = y^2$.'], answer: 'With $xy = 1$: $(1, 1)$ and $(-1, -1)$ give Min $2$ (unbounded above).' },
          { question: 'Find the maximum and minimum of $f(x, y, z) = x + 2y + 3z$ subject to $x^2 + y^2 + z^2 = 14$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the maximum and minimum of $f(x, y, z) = x + 2y + 3z$ subject to $x^2 + y^2 + z^2 = 14$.', 'Compute/simplify: $\\langle 1, 2, 3 \\rangle = \\lambda \\langle 2x, 2y, 2z \\rangle$.', 'This simplifies to $x = \\frac{1}{2\\lambda}, y = \\frac{1}{\\lambda}, z = \\frac{3}{2\\lambda}$.', 'Constraint gives $\\frac{14}{4\\lambda^2} = 14 \\Rightarrow \\lambda = \\pm\\frac{1}{2}$.'], answer: 'Max $14$ at $(1,2,3)$, Min $-14$ at $(-1,-2,-3)$.' },
          { question: 'Find the dimensions of a closed rectangular box of maximum volume $V = xyz$ whose surface area is fixed at $2(xy + yz + zx) = 24$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the dimensions of a closed rectangular box of maximum volume $V = xyz$ whose surface area is fixed at $2(xy + yz + zx) = 24$.', 'By symmetry $x = y = z$.', 'Then $6x^2 = 24 \\Rightarrow x = 2$.'], answer: 'Dimensions are $2 \\times 2 \\times 2$ with maximum volume $V = 8$.' },
          { question: 'Find the extreme values of $f(x, y) = xy$ subject to $x + y = 16$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the extreme values of $f(x, y) = xy$ subject to $x + y = 16$.', 'Compute/simplify: $y = \\lambda, x = \\lambda$.', 'This simplifies to $x = y = 8$.'], answer: 'Max $64$ (no global min on $x + y = 16$).' },
          { question: 'Maximize and minimize $f(x, y) = 3x + 4y$ subject to $x^2 + y^2 = 25$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Maximize and minimize $f(x, y) = 3x + 4y$ subject to $x^2 + y^2 = 25$.', 'Compute/simplify: $3 = 2\\lambda x, 4 = 2\\lambda y$.', 'This simplifies to $\\frac{x}{3} = \\frac{y}{4}$.'], answer: 'With $x^2 + y^2 = 25$: $(3, 4)$ gives Max $25$, $(-3, -4)$ gives Min $-25$.' },
          { question: 'Find the points on the ellipse $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$ closest to and farthest from $(0, 0)$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the points on the ellipse $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$ closest to and farthest from $(0, 0)$.', 'Minimize/maximize $x^2 + y^2$ subject to $\\frac{x^2}{4} + \\frac{y^2}{9} = 1$: closest points are $(\\pm 2, 0)$ (dist $2$);', 'Substitute and simplify to obtain the final result: farthest are $(0, \\pm 3)$ (dist $3$).'], answer: 'farthest are $(0, \\pm 3)$ (dist $3$).' },
          { question: 'Find the maximum of $f(x, y, z) = xyz$ subject to $x + y + z = 12$ ($x, y, z > 0$).', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the maximum of $f(x, y, z) = xyz$ subject to $x + y + z = 12$ ($x, y, z > 0$).', 'Compute/simplify: $yz = xz = xy = \\lambda$.', 'This simplifies to $x = y = z = 4$.'], answer: 'Maximum $4^3 = 64$.' },
          { question: 'Find the minimum distance from the origin to the plane $2x + 3y - z = 14$ using Lagrange multipliers.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the minimum distance from the origin to the plane $2x + 3y - z = 14$ using Lagrange multipliers.', 'Perform the algebraic/calculus simplification:', 'Minimize $x^2 + y^2 + z^2$ subject to $2x + 3y - z = 14$: $\\langle 2x, 2y, 2z \\rangle = \\lambda\\langle 2, 3, -1 \\rangle \\Rightarrow d_{\\min} = \\frac{14}{\\sqrt{4+9+1}} = \\sqrt{14}$.'], answer: 'Minimize $x^2 + y^2 + z^2$ subject to $2x + 3y - z = 14$: $\\langle 2x, 2y, 2z \\rangle = \\lambda\\langle 2, 3, -1 \\rangle \\Rightarrow d_{\\min} = \\frac{14}{\\sqrt{4+9+1}} = \\sqrt{14}$.' },
          { question: 'Maximize $f(x, y) = x^2 y$ subject to $x^2 + 2y^2 = 6$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Maximize $f(x, y) = x^2 y$ subject to $x^2 + 2y^2 = 6$.', '$2xy = 2\\lambda x, x^2 = 4\\lambda y \\Rightarrow x^2 = 4y^2$ (for $x \\ne 0$).', 'Constraint gives $6y^2 = 6 \\Rightarrow y = \\pm 1, x = \\pm 2$.'], answer: 'Max is $4$ at $(\\pm 2, 1)$.' },
          { question: 'Find the extreme values of $f(x, y, z) = x^2 + y^2 + z^2$ subject to the two constraints $x + y + z = 1$ and $x - y + 2z = 2$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the extreme values of $f(x, y, z) = x^2 + y^2 + z^2$ subject to the two constraints $x + y + z = 1$ and $x - y + 2z = 2$.', '$2\\mathbf{r} = \\lambda_1\\langle 1,1,1\\rangle + \\lambda_2\\langle 1,-1,2\\rangle$.', 'Substitute and simplify to obtain the final result: Solving with both planes gives $(x, y, z) = (\\frac{4}{7}, -\\frac{1}{7}, \\frac{4}{7})$, Min $= \\frac{33}{49}$ (no max).'], answer: 'Solving with both planes gives $(x, y, z) = (\\frac{4}{7}, -\\frac{1}{7}, \\frac{4}{7})$, Min $= \\frac{33}{49}$ (no max).' },
          { question: 'Find the point on the curve $x^2 y = 2$ nearest to the origin.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the point on the curve $x^2 y = 2$ nearest to the origin.', 'Minimize $x^2 + y^2$ subject to $x^2 y = 2$: $2x = 2\\lambda xy, 2y = \\lambda x^2 \\Rightarrow x^2 = 2y^2$.', 'Substitute and simplify to obtain the final result: Thus $2y^3 = 2 \\Rightarrow y = 1, x = \\pm\\sqrt{2}$.'], answer: 'Thus $2y^3 = 2 \\Rightarrow y = 1, x = \\pm\\sqrt{2}$.' },
          { question: 'Maximize $f(x, y) = 8x + 6y$ subject to $x^2 + y^2 = 100$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Maximize $f(x, y) = 8x + 6y$ subject to $x^2 + y^2 = 100$.', 'Compute/simplify: $\\langle 8, 6 \\rangle = \\lambda\\langle 2x, 2y \\rangle$.', 'This simplifies to $4y = 3x$.'], answer: 'With $x^2 + y^2 = 100$: Max is $100$ at $(8, 6)$.' },
          { question: 'Minimize $f(x, y, z) = x^2 + y^2 + z^2$ subject to $xyz = 8$ ($x, y, z > 0$).', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Minimize $f(x, y, z) = x^2 + y^2 + z^2$ subject to $xyz = 8$ ($x, y, z > 0$).', 'Compute/simplify: $2x = \\lambda yz, 2y = \\lambda xz, 2z = \\lambda xy$.', 'This simplifies to $x = y = z = 2$.'], answer: 'Min $= 12$.' },
          { question: 'Find the maximum volume of a rectangular box inscribed in the ellipsoid $x^2 + 4y^2 + 9z^2 = 36$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the maximum volume of a rectangular box inscribed in the ellipsoid $x^2 + 4y^2 + 9z^2 = 36$.', 'Maximize $8xyz$ subject to $x^2 + 4y^2 + 9z^2 = 36$: at optimum $x^2 = 4y^2 = 9z^2 = 12$.', 'Substitute and simplify to obtain the final result: $x = 2\\sqrt{3}, y = \\sqrt{3}, z = \\frac{2}{\\sqrt{3}}$, $V_{\\max} = 32\\sqrt{3}$.'], answer: '$x = 2\\sqrt{3}, y = \\sqrt{3}, z = \\frac{2}{\\sqrt{3}}$, $V_{\\max} = 32\\sqrt{3}$.' },
          { question: 'Maximize $U(x, y) = x^{1/3} y^{2/3}$ subject to the budget constraint $2x + 4y = 120$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Maximize $U(x, y) = x^{1/3} y^{2/3}$ subject to the budget constraint $2x + 4y = 120$.', '$\\frac{1}{3}x^{-2/3}y^{2/3} = 2\\lambda$, $\\frac{2}{3}x^{1/3}y^{-1/3} = 4\\lambda \\Rightarrow y = x$.', 'Substitute and simplify to obtain the final result: Budget $6x = 120 \\Rightarrow x = y = 20$, $U_{\\max} = 20$.'], answer: 'Budget $6x = 120 \\Rightarrow x = y = 20$, $U_{\\max} = 20$.' },
          { question: 'Find the extreme values of $f(x, y, z) = x - y + z$ subject to $x^2 + y^2 + z^2 = 1$ and $x + y = 0$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the extreme values of $f(x, y, z) = x - y + z$ subject to $x^2 + y^2 + z^2 = 1$ and $x + y = 0$.', 'Since $y = -x$, objective is $2x + z$ on $2x^2 + z^2 = 1$.', 'Lagrange gives $\\frac{2}{4x} = \\frac{1}{2z} \\Rightarrow x = z$.'], answer: '$3x^2 = 1$, Max $= \\sqrt{3}$ and Min $= -\\sqrt{3}$.' },
          { question: 'Find the shortest distance from $(1, 0, -2)$ to the plane $x + 2y + 2z = 4$ via Lagrange multipliers.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the shortest distance from $(1, 0, -2)$ to the plane $x + 2y + 2z = 4$ via Lagrange multipliers.', 'Perform the algebraic/calculus simplification:', 'Distance $= \\frac{|1(1) + 2(0) + 2(-2) - 4|}{\\sqrt{1 + 4 + 4}} = \\frac{7}{3}$.'], answer: 'Distance $= \\frac{|1(1) + 2(0) + 2(-2) - 4|}{\\sqrt{1 + 4 + 4}} = \\frac{7}{3}$.' },
          { question: 'Maximize $f(x, y) = \\cos^2 x + \\cos^2 y$ subject to $x - y = \\frac{\\pi}{4}$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Maximize $f(x, y) = \\cos^2 x + \\cos^2 y$ subject to $x - y = \\frac{\\pi}{4}$.', 'Compute/simplify: $-2\\cos x\\sin x = \\lambda, -2\\cos y\\sin y = -\\lambda$.', 'This simplifies to $\\sin(2x) = -\\sin(2y)$.'], answer: 'With $x - y = \\frac{\\pi}{4}$: Max $= 1 + \\frac{\\sqrt{2}}{2}$ at $x = \\frac{\\pi}{8}, y = -\\frac{\\pi}{8}$.' },
          { question: 'Find the extrema of $f(x, y) = x^2 + 2y^2$ on the circle $x^2 + y^2 = 1$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Find the extrema of $f(x, y) = x^2 + 2y^2$ on the circle $x^2 + y^2 = 1$.', 'Perform the algebraic/calculus simplification:', '$2x = 2\\lambda x, 4y = 2\\lambda y \\Rightarrow$ either $x = 0, y = \\pm 1$ (Max $2$) or $y = 0, x = \\pm 1$ (Min $1$).'], answer: '$2x = 2\\lambda x, 4y = 2\\lambda y \\Rightarrow$ either $x = 0, y = \\pm 1$ (Max $2$) or $y = 0, x = \\pm 1$ (Min $1$).' },
          { question: 'Minimize $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + 2y - 2z = 9$.', steps: ['Form the Lagrange system $\\nabla f = \\lambda \\nabla g$ together with the given constraint equation(s): Minimize $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + 2y - 2z = 9$.', 'Compute/simplify: $2\\mathbf{r} = \\lambda\\langle 1, 2, -2 \\rangle$.', 'This simplifies to $x = \\frac{\\lambda}{2}, y = \\lambda, z = -\\lambda$.'], answer: 'Constraint gives $\\frac{9\\lambda}{2} = 9 \\Rightarrow \\lambda = 2$, point $(1, 2, -2)$, Min $= 9$.' },
        ],
      },
    ],
  },

  'm4-steepest-descent': {
    id: 'm4-steepest-descent',
    moduleId: 4,
    title: 'Method of Steepest Descent (2 Variables)',
    summary:
      'Iterative gradient-based optimization for unconstrained minimization of 2-variable functions by stepping along $-\\nabla f$ with exact line search.',
    subtopics: [
      'Descent Direction -∇f',
      'Exact Line Search φ(α)',
      'Iterative Update $x_{k+1}$',
      'Orthogonality of Successive Steps',
    ],
    keyTakeaways: [
      'Since $\\nabla f$ points in the direction of steepest ascent, $-\\nabla f$ points in the direction of steepest local decrease.',
      'Each step finds optimal step size $\\alpha_k > 0$ by minimizing $\\phi(\\alpha) = f(\\mathbf{x}_k - \\alpha \\nabla f(\\mathbf{x}_k))$ via $\\phi\'(\\alpha) = 0$.',
      'Consecutive steepest descent steps are orthogonal: $\\nabla f(\\mathbf{x}_{k+1}) \\cdot \\nabla f(\\mathbf{x}_k) = 0$.',
    ],
    sections: [
      {
        num: '01',
        title: 'Algorithm Steps (Two Variables)',
        bullets: [
          '**Direction of Steepest Descent**: $-\\nabla f(x, y)$ points in the fastest local decrease direction.',
          '**Iterative Update**: $(x_{k+1}, y_{k+1}) = (x_k, y_k) - \\alpha_k \\nabla f(x_k, y_k)$ using either exact line search ($\\phi\'(\\alpha) = 0$) or a small fixed step size (e.g. $\\alpha = 0.1$).',
        ],
        formula:
          '\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k), \\qquad \\alpha_k = \\arg\\min_{\\alpha > 0} f(\\mathbf{x}_k - \\alpha \\nabla f(\\mathbf{x}_k))',
        workedExample: {
          problem:
            'Perform two iterations of steepest descent for $f(x, y) = x^2 + 2y^2$ starting at $\\mathbf{x}_0 = (2, 1)$.',
          steps: [
            'Iteration 1: $\\nabla f(2,1) = \\langle 4, 4 \\rangle$. Let $\\mathbf{x}(\\alpha) = (2 - 4\\alpha, \\; 1 - 4\\alpha)$.',
            '$\\phi(\\alpha) = (2 - 4\\alpha)^2 + 2(1 - 4\\alpha)^2 \\implies \\phi\'(\\alpha) = -32 + 96\\alpha = 0 \\implies \\alpha_0 = \\frac{1}{3}$.',
            '$\\mathbf{x}_1 = \\left(\\frac{2}{3}, -\\frac{1}{3}\\right)$ where $f(\\mathbf{x}_1) = \\frac{2}{3}$.',
            'Iteration 2: $\\nabla f\\left(\\frac{2}{3}, -\\frac{1}{3}\\right) = \\left\\langle \\frac{4}{3}, -\\frac{4}{3} \\right\\rangle$. Note $\\nabla f(\\mathbf{x}_1) \\cdot \\nabla f(\\mathbf{x}_0) = 0$!',
            'Minimizing $f\\left(\\frac{2}{3}-\\frac{4}{3}\\alpha, -\\frac{1}{3}+\\frac{4}{3}\\alpha\\right)$ gives $\\alpha_1 = \\frac{1}{3}$ and $\\mathbf{x}_2 = \\left(\\frac{2}{9}, \\frac{1}{9}\\right)$ with $f(\\mathbf{x}_2) = \\frac{2}{27}$.',
          ],
          answer: '$\\mathbf{x}_1 = \\left(\\frac{2}{3}, -\\frac{1}{3}\\right)$, $\\mathbf{x}_2 = \\left(\\frac{2}{9}, \\frac{1}{9}\\right)$, rapidly converging toward $(0, 0)$.',
        },
      },
      {
        num: '4.6',
        title: 'Chapter 4 Practice Questions: Method of Steepest Descent',
        problems: [
          { question: 'Perform two iterations of the Steepest Descent method to minimize $f(x, y) = x^2 + 2y^2$ starting from $(2, 1)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Perform two iterations of the Steepest Descent method to minimize $f(x, y) = x^2 + 2y^2$ starting from $(2, 1)$.', 'At $(2,1)$: $\\nabla f = \\langle 4, 4 \\rangle$, $\\alpha_0 = \\frac{32}{96} = \\frac{1}{3} \\Rightarrow \\mathbf{x}_1 = (\\frac{2}{3}, -\\frac{1}{3})$.', 'Substitute and simplify to obtain the final result: Next $\\nabla f = \\langle \\frac{4}{3}, -\\frac{4}{3} \\rangle$, $\\alpha_1 = \\frac{1}{3} \\Rightarrow \\mathbf{x}_2 = (\\frac{2}{9}, \\frac{1}{9})$.'], answer: 'Next $\\nabla f = \\langle \\frac{4}{3}, -\\frac{4}{3} \\rangle$, $\\alpha_1 = \\frac{1}{3} \\Rightarrow \\mathbf{x}_2 = (\\frac{2}{9}, \\frac{1}{9})$.' },
          { question: 'Compute the first steepest descent step for $f(x, y) = 2x^2 + y^2 - 4x - 2y$ starting at $(0, 0)$ using exact line search $\\alpha_0$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Compute the first steepest descent step for $f(x, y) = 2x^2 + y^2 - 4x - 2y$ starting at $(0, 0)$ using exact line search $\\alpha_0$.', 'At $(0,0)$: $\\nabla f = \\langle -4, -2 \\rangle$.', 'Minimize $\\phi(\\alpha) = f(4\\alpha, 2\\alpha) = 36\\alpha^2 - 20\\alpha \\Rightarrow \\alpha_0 = \\frac{5}{18}$.'], answer: '$\\mathbf{x}_1 = (\\frac{10}{9}, \\frac{5}{9})$.' },
          { question: 'Perform two iterations of Steepest Descent on $f(x, y) = x^2 + y^2 - 2x - 4y$ from $(0, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Perform two iterations of Steepest Descent on $f(x, y) = x^2 + y^2 - 2x - 4y$ from $(0, 0)$.', 'Notice $f(x, y) = (x-1)^2 + (y-2)^2 - 5$: at $(0,0)$, $\\nabla f = \\langle -2, -4 \\rangle$, $\\alpha_0 = \\frac{1}{2}$.', '$\\mathbf{x}_1 = (1, 2)$ hits the exact minimum in 1 step;'], answer: '$\\mathbf{x}_2 = (1, 2)$.' },
          { question: 'Apply one iteration of Steepest Descent to minimize $f(x, y) = 3x^2 + 2y^2 + 2xy$ starting at $(1, 1)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Apply one iteration of Steepest Descent to minimize $f(x, y) = 3x^2 + 2y^2 + 2xy$ starting at $(1, 1)$.', 'At $(1,1)$: $\\nabla f = \\langle 8, 6 \\rangle$.', 'Along $\\mathbf{x}_1 = (1 - 8\\alpha, 1 - 6\\alpha)$, $\\phi\'(\\alpha) = 0$ gives $\\alpha_0 = \\frac{25}{176}$.'], answer: '$\\mathbf{x}_1 = (-\\frac{3}{22}, \\frac{13}{88})$.' },
          { question: 'Starting at $(1, 2)$, compute two steps of Steepest Descent for $f(x, y) = 4x^2 + y^2$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Starting at $(1, 2)$, compute two steps of Steepest Descent for $f(x, y) = 4x^2 + y^2$.', 'At $(1,2)$: $\\nabla f = \\langle 8, 4 \\rangle$, $\\alpha_0 = \\frac{5}{34} \\Rightarrow \\mathbf{x}_1 = (-\\frac{3}{17}, \\frac{24}{17})$.', 'Substitute and simplify to obtain the final result: Next $\\nabla f = \\langle -\\frac{24}{17}, \\frac{48}{17} \\rangle$, $\\alpha_1 = \\frac{5}{8}$ gives $\\mathbf{x}_2 = (\\frac{12}{17}, -\\frac{6}{17})$.'], answer: 'Next $\\nabla f = \\langle -\\frac{24}{17}, \\frac{48}{17} \\rangle$, $\\alpha_1 = \\frac{5}{8}$ gives $\\mathbf{x}_2 = (\\frac{12}{17}, -\\frac{6}{17})$.' },
          { question: 'Show that consecutive search directions $\\mathbf{d}_k$ and $\\mathbf{d}_{k+1}$ in exact-line-search Steepest Descent are orthogonal.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Show that consecutive search directions $\\mathbf{d}_k$ and $\\mathbf{d}_{k+1}$ in exact-line-search Steepest Descent are orthogonal.', 'By exact line search, $\\phi\'(\\alpha_k) = \\nabla f(\\mathbf{x}_{k+1}) \\cdot (-\\nabla f(\\mathbf{x}_k)) = 0$.', 'Substitute and simplify to obtain the final result: Since $\\mathbf{d}_k = -\\nabla f(\\mathbf{x}_k)$ and $\\mathbf{d}_{k+1} = -\\nabla f(\\mathbf{x}_{k+1})$, $\\mathbf{d}_k \\cdot \\mathbf{d}_{k+1} = 0$.'], answer: 'Since $\\mathbf{d}_k = -\\nabla f(\\mathbf{x}_k)$ and $\\mathbf{d}_{k+1} = -\\nabla f(\\mathbf{x}_{k+1})$, $\\mathbf{d}_k \\cdot \\mathbf{d}_{k+1} = 0$.' },
          { question: 'Perform one iteration of Steepest Descent on $f(x, y) = (x - 2)^2 + 4(y - 1)^2$ starting from $(0, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Perform one iteration of Steepest Descent on $f(x, y) = (x - 2)^2 + 4(y - 1)^2$ starting from $(0, 0)$.', 'At $(0,0)$: $\\nabla f = \\langle -4, -8 \\rangle$.', '$\\phi(\\alpha) = (4\\alpha - 2)^2 + 4(8\\alpha - 1)^2$ has minimum at $\\alpha_0 = \\frac{5}{34}$.'], answer: '$\\mathbf{x}_1 = (\\frac{10}{17}, \\frac{20}{17})$.' },
          { question: 'Use Steepest Descent with fixed step size $\\alpha = 0.1$ for two steps on $f(x, y) = x^2 + 3y^2$ from $(3, 1)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Use Steepest Descent with fixed step size $\\alpha = 0.1$ for two steps on $f(x, y) = x^2 + 3y^2$ from $(3, 1)$.', 'Compute/simplify: $\\nabla f(3, 1) = \\langle 6, 6 \\rangle$.', 'This simplifies to $\\mathbf{x}_1 = (3,1) - 0.1(6,6) = (2.4, 0.4)$.'], answer: 'Next $\\nabla f(2.4, 0.4) = \\langle 4.8, 2.4 \\rangle \\Rightarrow \\mathbf{x}_2 = (1.92, 0.16)$.' },
          { question: 'Derive the exact optimal step size $\\alpha_k$ for the quadratic $f(\\mathbf{x}) = \\frac{1}{2} \\mathbf{x}^T Q \\mathbf{x} - \\mathbf{b}^T \\mathbf{x}$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Derive the exact optimal step size $\\alpha_k$ for the quadratic $f(\\mathbf{x}) = \\frac{1}{2} \\mathbf{x}^T Q \\mathbf{x} - \\mathbf{b}^T \\mathbf{x}$.', 'Let $\\mathbf{g}_k = Q\\mathbf{x}_k - \\mathbf{b}$.', 'Minimizing $f(\\mathbf{x}_k - \\alpha\\mathbf{g}_k)$ over $\\alpha$ sets $\\frac{df}{d\\alpha} = 0$.'], answer: '$\\alpha_k = \\frac{\\mathbf{g}_k^T \\mathbf{g}_k}{\\mathbf{g}_k^T Q \\mathbf{g}_k}$.' },
          { question: 'Perform two iterations of Steepest Descent for $f(x, y) = 5x^2 + y^2$ from $(1, 5)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Perform two iterations of Steepest Descent for $f(x, y) = 5x^2 + y^2$ from $(1, 5)$.', 'At $(1,5)$: $\\nabla f = \\langle 10, 10 \\rangle$, $\\alpha_0 = \\frac{1}{6} \\Rightarrow \\mathbf{x}_1 = (-\\frac{2}{3}, \\frac{10}{3})$.', 'Substitute and simplify to obtain the final result: Next $\\nabla f = \\langle -\\frac{20}{3}, \\frac{20}{3} \\rangle$, $\\alpha_1 = \\frac{1}{6} \\Rightarrow \\mathbf{x}_2 = (\\frac{4}{9}, \\frac{20}{9})$.'], answer: 'Next $\\nabla f = \\langle -\\frac{20}{3}, \\frac{20}{3} \\rangle$, $\\alpha_1 = \\frac{1}{6} \\Rightarrow \\mathbf{x}_2 = (\\frac{4}{9}, \\frac{20}{9})$.' },
          { question: 'Apply one step of Steepest Descent to $f(x, y) = x^2 - xy + y^2 - 3x$ starting at $(0, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Apply one step of Steepest Descent to $f(x, y) = x^2 - xy + y^2 - 3x$ starting at $(0, 0)$.', 'At $(0,0)$: $\\nabla f = \\langle -3, 0 \\rangle$.', '$\\mathbf{x}_1 = (3\\alpha, 0)$.'], answer: 'Minimizing $9\\alpha^2 - 9\\alpha$ gives $\\alpha_0 = \\frac{1}{2}$ and $\\mathbf{x}_1 = (\\frac{3}{2}, 0)$.' },
          { question: 'Find the gradient descent update for $f(x, y) = x^4 + y^2 - 2x$ at $(1, 1)$ with $\\alpha = 0.25$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Find the gradient descent update for $f(x, y) = x^4 + y^2 - 2x$ at $(1, 1)$ with $\\alpha = 0.25$.', '$\\nabla f(1, 1) = \\langle 4(1)^3 - 2, 2(1) \\rangle = \\langle 2, 2 \\rangle$.', 'Substitute and simplify to obtain the final result: With $\\alpha = 0.25$: $\\mathbf{x}_1 = (1, 1) - 0.25(2, 2) = (0.5, 0.5)$.'], answer: 'With $\\alpha = 0.25$: $\\mathbf{x}_1 = (1, 1) - 0.25(2, 2) = (0.5, 0.5)$.' },
          { question: 'Compute two iterations of Steepest Descent on $f(x, y) = 2x^2 + 2xy + 5y^2$ starting from $(1, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Compute two iterations of Steepest Descent on $f(x, y) = 2x^2 + 2xy + 5y^2$ starting from $(1, 0)$.', 'At $(1,0)$: $\\nabla f = \\langle 4, 2 \\rangle$, $\\alpha_0 = \\frac{1}{6} \\Rightarrow \\mathbf{x}_1 = (\\frac{1}{3}, -\\frac{1}{3})$.', 'Substitute and simplify to obtain the final result: Next $\\nabla f = \\langle \\frac{2}{3}, -\\frac{8}{3} \\rangle$, $\\alpha_1 = \\frac{17}{146}$ gives $\\mathbf{x}_2 = (\\frac{112}{438}, -\\frac{8}{438})$.'], answer: 'Next $\\nabla f = \\langle \\frac{2}{3}, -\\frac{8}{3} \\rangle$, $\\alpha_1 = \\frac{17}{146}$ gives $\\mathbf{x}_2 = (\\frac{112}{438}, -\\frac{8}{438})$.' },
          { question: 'Verify the stopping criterion $\\|\\nabla f(\\mathbf{x}_k)\\| < \\varepsilon$ after 2 iterations for $f(x, y) = x^2 + y^2$ from $(2, 2)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Verify the stopping criterion $\\|\\nabla f(\\mathbf{x}_k)\\| < \\varepsilon$ after 2 iterations for $f(x, y) = x^2 + y^2$ from $(2, 2)$.', 'Perform the algebraic/calculus simplification:', 'At $(2,2)$: $\\nabla f = \\langle 4, 4 \\rangle$, $\\alpha_0 = \\frac{1}{2} \\Rightarrow \\mathbf{x}_1 = (0, 0)$, where $\\|\\nabla f(0,0)\\| = 0 < \\varepsilon$ immediately.'], answer: 'At $(2,2)$: $\\nabla f = \\langle 4, 4 \\rangle$, $\\alpha_0 = \\frac{1}{2} \\Rightarrow \\mathbf{x}_1 = (0, 0)$, where $\\|\\nabla f(0,0)\\| = 0 < \\varepsilon$ immediately.' },
          { question: 'Compare the convergence speed of Steepest Descent on $f(x, y) = x^2 + y^2$ versus $g(x, y) = x^2 + 100y^2$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Compare the convergence speed of Steepest Descent on $f(x, y) = x^2 + y^2$ versus $g(x, y) = x^2 + 100y^2$.', 'Perform the algebraic/calculus simplification:', '$f(x,y) = x^2 + y^2$ has condition number $\\kappa = 1$ (converges in 1 step), whereas $g(x,y) = x^2 + 100y^2$ has $\\kappa = 100$, causing slow zig-zagging along the narrow valley.'], answer: '$f(x,y) = x^2 + y^2$ has condition number $\\kappa = 1$ (converges in 1 step), whereas $g(x,y) = x^2 + 100y^2$ has $\\kappa = 100$, causing slow zig-zagging along the narrow valley.' },
          { question: 'Perform one iteration of Steepest Descent on $f(x, y, z) = x^2 + 2y^2 + 3z^2$ from $(1, 1, 1)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Perform one iteration of Steepest Descent on $f(x, y, z) = x^2 + 2y^2 + 3z^2$ from $(1, 1, 1)$.', 'At $(1,1,1)$: $\\nabla f = \\langle 2, 4, 6 \\rangle$, $\\alpha_0 = \\frac{7}{36}$.', 'Substitute and simplify to obtain the final result: $\\mathbf{x}_1 = (\\frac{11}{18}, \\frac{2}{9}, -\\frac{1}{6})$.'], answer: '$\\mathbf{x}_1 = (\\frac{11}{18}, \\frac{2}{9}, -\\frac{1}{6})$.' },
          { question: 'Compute the optimal step length $\\alpha_0$ for $f(x, y) = 3x^2 + 6y^2 - 6x - 12y$ at $(0, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Compute the optimal step length $\\alpha_0$ for $f(x, y) = 3x^2 + 6y^2 - 6x - 12y$ at $(0, 0)$.', 'At $(0,0)$: $\\nabla f = \\langle -6, -12 \\rangle$.', 'Substitute and simplify to obtain the final result: $\\alpha_0 = \\frac{36 + 144}{6(36) + 12(144)} = \\frac{5}{54}$.'], answer: '$\\alpha_0 = \\frac{36 + 144}{6(36) + 12(144)} = \\frac{5}{54}$.' },
          { question: 'Apply two steps of Steepest Descent to $f(x, y) = x^2 + 4y^2 - 4x - 8y + 10$ from $(0, 0)$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Apply two steps of Steepest Descent to $f(x, y) = x^2 + 4y^2 - 4x - 8y + 10$ from $(0, 0)$.', 'At $(0,0)$: $\\nabla f = \\langle -4, -8 \\rangle$, $\\alpha_0 = \\frac{5}{34} \\Rightarrow \\mathbf{x}_1 = (\\frac{10}{17}, \\frac{20}{17})$.', 'Substitute and simplify to obtain the final result: Next $\\mathbf{x}_2 = (\\frac{160}{289}, \\frac{290}{289})$.'], answer: 'Next $\\mathbf{x}_2 = (\\frac{160}{289}, \\frac{290}{289})$.' },
          { question: 'Find $\\mathbf{x}_1$ for $f(x, y) = e^{x^2 + y^2}$ starting at $(1, 1)$ with step size $\\alpha = 0.1$.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Find $\\mathbf{x}_1$ for $f(x, y) = e^{x^2 + y^2}$ starting at $(1, 1)$ with step size $\\alpha = 0.1$.', '$\\nabla f(1, 1) = \\langle 2e^2, 2e^2 \\rangle$.', 'Substitute and simplify to obtain the final result: With $\\alpha = 0.1$: $\\mathbf{x}_1 = (1 - 0.2e^2, 1 - 0.2e^2)$.'], answer: 'With $\\alpha = 0.1$: $\\mathbf{x}_1 = (1 - 0.2e^2, 1 - 0.2e^2)$.' },
          { question: 'Explain why zig-zagging occurs in Steepest Descent for ill-conditioned contours.', steps: ['Apply the Steepest Descent update $\\mathbf{x}_{k+1} = \\mathbf{x}_k - \\alpha_k \\nabla f(\\mathbf{x}_k)$ with exact/fixed step size: Explain why zig-zagging occurs in Steepest Descent for ill-conditioned contours.', 'Perform the algebraic/calculus simplification:', 'Because consecutive exact-line-search steps are always orthogonal ($90^\\circ$ turns), elongated elliptical contours force many tiny orthogonal steps across the valley instead of pointing toward the minimum.'], answer: 'Because consecutive exact-line-search steps are always orthogonal ($90^\\circ$ turns), elongated elliptical contours force many tiny orthogonal steps across the valley instead of pointing toward the minimum.' },
        ],
      },
    ],
  },

  'm4-lpp': {
    id: 'm4-lpp',
    moduleId: 4,
    title: 'LPP Formulation & Graphical Method',
    summary:
      'Formulating real-world resource allocation models into Linear Programming Problems and solving 2-variable LPPs visually using feasible regions and corner points.',
    subtopics: [
      'Formulation from Word Problems',
      'Linear Constraints & Non-Negativity',
      'Feasible Region & Corner Points',
      'Special Cases (Multiple Optima, Unbounded, Infeasible)',
    ],
    keyTakeaways: [
      'Every LPP consists of: Decision Variables ($x, y$), Linear Objective Function ($Z = c_1 x + c_2 y$), and Linear Constraints + Non-negativity ($x, y \\ge 0$).',
      'Plot each constraint line using its intercepts and test $(0,0)$ to shade the valid half-plane.',
      'Fundamental Theorem of LPP: if a bounded optimal solution exists, at least one optimal point occurs at a **corner point (vertex)** of the feasible region.',
    ],
    sections: [
      {
        num: '01',
        title: 'General LPP Structure & Key Definitions',
        bullets: [
          '**General Form**: Optimize $Z = c_1 x_1 + c_2 x_2 + \\dots + c_n x_n$ subject to linear constraints $a_{i1}x_1 + \\dots + a_{in}x_n \\le b_i$ and $x_1, \\dots, x_n \\ge 0$ (where $c_j$ = objective coefficients, $x_j$ = decision variables, $a_{ij}$ = constraint coefficients, $b_i$ = RHS constants).',
          '**Basic Feasible Solution**: Any $(x_1, \\dots, x_n)$ satisfying all constraints including non-negativity ($x_j \\ge 0$).',
          '**Word Problem Example**: Product A (₹3/unit) and Product B (₹5/unit); M1 has 20 hrs ($x + 2y \\le 20$), M2 has 15 hrs ($x + y \\le 15$), demand caps B ($y \\le 8$), maximize $Z = 3x + 5y$.',
        ],
      },
      {
        num: '02',
        title: 'Graphical Method: Bounded vs Unbounded Test',
        bullets: [
          '**Bounded Region**: Plot constraint lines, shade the common feasible region, evaluate $Z$ at every corner point (vertex), and pick the optimal value.',
          '**Unbounded Minimize Check**: Let $Z_{\\min}$ be the smallest value at visible corner points, then graph the open half-plane $Z < Z_{\\min}$. If it has **no common points** with the feasible region, $Z_{\\min}$ is the true minimum; if it overlaps, there is **no minimum solution**.',
          '**Unbounded Maximize Check**: Graph the open half-plane $Z > Z_{\\max}$. If **no common points** with the feasible region, $Z_{\\max}$ is the true maximum; if it overlaps, there is **no maximum solution**.',
        ],
        table: {
          headers: ['Graphical Case', 'Visual Signature', 'Interpretation'],
          rows: [
            ['Unique Optimal', 'One vertex yields strictly best $Z^*$', 'Single optimal solution $(x^*, y^*)$'],
            ['Alternate Optima', 'Two adjacent vertices tie for best $Z^*$', 'Infinitely many optimal solutions on the edge between them'],
            ['Unbounded', 'Feasible region is open in optimization direction', '$Z$ can reach $+\\infty$ (max) or $-\\infty$ (min)'],
            ['Infeasible', 'Constraints have no common overlapping region', 'No solution satisfies all constraints'],
          ],
        },
        workedExample: {
          problem:
            'Maximize $Z = 3x + 5y$ subject to $x + 2y \\le 20$, $x + y \\le 15$, $y \\le 8$, $x, y \\ge 0$.',
          steps: [
            'Plot $L_1: x + 2y = 20$ through $(20,0), (0,10)$; $L_2: x + y = 15$ through $(15,0), (0,15)$; $L_3: y = 8$.',
            'Corner points: $O(0,0)$, $A(15,0)$, $B(10,5)$ (from $L_1 \\cap L_2$), $C(4,8)$ (from $L_1 \\cap L_3$), and $D(0,8)$.',
            'Evaluate $Z$: $Z(O)=0$, $Z(A)=45$, $Z(B)=3(10)+5(5)=55$, $Z(C)=3(4)+5(8)=52$, $Z(D)=40$.',
          ],
          answer: 'Maximum $Z^* = 55$ at $(x, y) = (10, 5)$. Try it interactively inside Module 4’s LPP Solver!',
        },
      },
      {
        num: '4.9',
        title: 'Chapter 4 Practice Questions: Linear Programming (Graphical Method)',
        problems: [
          { question: 'Maximize $Z = 5x + 4y$ subject to $6x + 4y \\le 24$, $x + 2y \\le 6$, $-x + y \\le 1$, $y \\le 2$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 5x + 4y$ subject to $6x + 4y \\le 24$, $x + 2y \\le 6$, $-x + y \\le 1$, $y \\le 2$, $x, y \\ge 0$.', 'Corner points of the bounded region: $(0,0), (4,0), (3,1.5), (2,2), (0,1)$.', 'Substitute and simplify to obtain the final result: Evaluating $Z = 5x + 4y$ gives Max $Z^* = 21$ at $(3, 1.5)$.'], answer: 'Evaluating $Z = 5x + 4y$ gives Max $Z^* = 21$ at $(3, 1.5)$.' },
          { question: 'Minimize $Z = 20x + 10y$ subject to $x + 2y \\le 40$, $3x + y \\ge 30$, $4x + 3y \\ge 60$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Minimize $Z = 20x + 10y$ subject to $x + 2y \\le 40$, $3x + y \\ge 30$, $4x + 3y \\ge 60$, $x, y \\ge 0$.', 'Feasible region has vertices $(6, 12), (4, 18), (15, 0), (40, 0)$ (unbounded above).', 'Evaluating $Z = 20x + 10y$ gives $240, 260, 300, 800$.'], answer: 'Min $Z^* = 240$ at $(6, 12)$.' },
          { question: 'Identify whether $\\max Z = 3x + 2y$ subject to $x - y \\le 1$, $x + y \\ge 3$, $x, y \\ge 0$ has a bounded or unbounded feasible region.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Identify whether $\\max Z = 3x + 2y$ subject to $x - y \\le 1$, $x + y \\ge 3$, $x, y \\ge 0$ has a bounded or unbounded feasible region.', 'The feasible region is **unbounded** (e.g., $(x, y) = (t, t)$ satisfies $x - y = 0 \\le 1$ and $x + y = 2t \\ge 3$ for all $t \\ge 1.5$).', 'Substitute and simplify to obtain the final result: $\\max Z = 3x + 2y \\to +\\infty$.'], answer: '$\\max Z = 3x + 2y \\to +\\infty$.' },
          { question: 'Maximize $Z = 3x + 5y$ subject to $x + 2y \\le 20$, $x + y \\le 15$, $y \\le 8$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 3x + 5y$ subject to $x + 2y \\le 20$, $x + y \\le 15$, $y \\le 8$, $x, y \\ge 0$.', 'Vertices: $(0,0), (15,0), (10,5), (4,8), (0,8)$.', 'Substitute and simplify to obtain the final result: Evaluating $Z = 3x + 5y$ gives Max $Z^* = 55$ at $(10, 5)$.'], answer: 'Evaluating $Z = 3x + 5y$ gives Max $Z^* = 55$ at $(10, 5)$.' },
          { question: 'Minimize $Z = 6x + 4y$ subject to $2x + y \\ge 12$, $x + y \\ge 8$, $x + 2y \\ge 10$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Minimize $Z = 6x + 4y$ subject to $2x + y \\ge 12$, $x + y \\ge 8$, $x + 2y \\ge 10$, $x, y \\ge 0$.', 'Unbounded-above region with vertices $(0, 12), (4, 4), (6, 2), (10, 0)$.', 'Evaluating $Z = 6x + 4y$ gives $48, 40, 44, 60$.'], answer: 'Min $Z^* = 40$ at $(4, 4)$.' },
          { question: 'Maximize $Z = 40x + 30y$ subject to $2x + y \\le 40$, $x + 2y \\le 50$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 40x + 30y$ subject to $2x + y \\le 40$, $x + 2y \\le 50$, $x, y \\ge 0$.', 'Vertices: $(0,0), (20,0), (10,20), (0,25)$.', '$Z = 40x + 30y$ gives $0, 800, 1000, 750$.'], answer: 'Max $Z^* = 1000$ at $(10, 20)$.' },
          { question: 'Solve graphically: Maximize $Z = 4x + 6y$ subject to $x + y \\le 6$, $x \\le 4$, $y \\le 4$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Solve graphically: Maximize $Z = 4x + 6y$ subject to $x + y \\le 6$, $x \\le 4$, $y \\le 4$, $x, y \\ge 0$.', 'Vertices: $(0,0), (4,0), (4,2), (2,4), (0,4)$.', 'Substitute and simplify to obtain the final result: $Z = 4x + 6y$ gives Max $Z^* = 32$ at $(2, 4)$.'], answer: '$Z = 4x + 6y$ gives Max $Z^* = 32$ at $(2, 4)$.' },
          { question: 'Show that $\\max Z = 3x + 4y$ subject to $x + y \\le 4$, $x + y \\ge 6$, $x, y \\ge 0$ is infeasible.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Show that $\\max Z = 3x + 4y$ subject to $x + y \\le 4$, $x + y \\ge 6$, $x, y \\ge 0$ is infeasible.', 'No point $(x, y)$ can simultaneously satisfy $x + y \\le 4$ and $x + y \\ge 6$.', 'Substitute and simplify to obtain the final result: Hence the feasible region is empty (**infeasible**).'], answer: 'Hence the feasible region is empty (**infeasible**).' },
          { question: 'Maximize $Z = 2x + 4y$ subject to $x + 2y \\le 8$, $3x + 2y \\le 12$, $x, y \\ge 0$ and check for alternative optima.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 2x + 4y$ subject to $x + 2y \\le 8$, $3x + 2y \\le 12$, $x, y \\ge 0$ and check for alternative optima.', 'Vertices: $(0,0), (4,0), (2,3), (0,4)$.', 'Substitute and simplify to obtain the final result: $Z = 2x + 4y$ equals $16$ at BOTH $(2, 3)$ and $(0, 4)$ — infinitely many alternative optima along the segment joining them.'], answer: '$Z = 2x + 4y$ equals $16$ at BOTH $(2, 3)$ and $(0, 4)$ — infinitely many alternative optima along the segment joining them.' },
          { question: 'Minimize $Z = 3x + 2y$ subject to $5x + y \\ge 10$, $x + y \\ge 6$, $x + 4y \\ge 12$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Minimize $Z = 3x + 2y$ subject to $5x + y \\ge 10$, $x + y \\ge 6$, $x + 4y \\ge 12$, $x, y \\ge 0$.', 'Vertices: $(0, 10), (1, 5), (4, 2), (12, 0)$.', '$Z = 3x + 2y$ gives $20, 13, 16, 36$.'], answer: 'Min $Z^* = 13$ at $(1, 5)$.' },
          { question: 'Formulate as an LPP: Product A yields ₹$50$, needs $2$h machine M1 and $1$h M2; Product B yields ₹$40$, needs $1$h M1 and $2$h M2. Available hours: $100$ M1, $80$ M2.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Formulate as an LPP: Product A yields ₹$50$, needs $2$h machine M1 and $1$h M2; Product B yields ₹$40$, needs $1$h M1 and $2$h M2. Available hours: $100$ M1, $80$ M2.', 'Let $x, y$ be units of A, B.', 'Substitute and simplify to obtain the final result: Maximize $Z = 50x + 40y$ subject to $2x + y \\le 100$, $x + 2y \\le 80$, $x, y \\ge 0$.'], answer: 'Maximize $Z = 50x + 40y$ subject to $2x + y \\le 100$, $x + 2y \\le 80$, $x, y \\ge 0$.' },
          { question: 'Maximize $Z = 7x + 5y$ subject to $x + 2y \\le 6$, $4x + 3y \\le 12$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 7x + 5y$ subject to $x + 2y \\le 6$, $4x + 3y \\le 12$, $x, y \\ge 0$.', 'Vertices: $(0,0), (3,0), (1.2, 2.4), (0,3)$.', '$Z = 7x + 5y$ gives $0, 21, 20.4, 15$.'], answer: 'Max $Z^* = 21$ at $(3, 0)$.' },
          { question: 'Minimize $Z = 50x + 60y$ subject to $2x + y \\ge 8$, $x + 2y \\ge 10$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Minimize $Z = 50x + 60y$ subject to $2x + y \\ge 8$, $x + 2y \\ge 10$, $x, y \\ge 0$.', 'Vertices: $(0, 8), (2, 4), (10, 0)$.', '$Z = 50x + 60y$ gives $480, 340, 500$.'], answer: 'Min $Z^* = 340$ at $(2, 4)$.' },
          { question: 'Solve graphically: Maximize $Z = 10x + 12y$ subject to $x + y \\le 50$, $2x + y \\le 80$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Solve graphically: Maximize $Z = 10x + 12y$ subject to $x + y \\le 50$, $2x + y \\le 80$, $x, y \\ge 0$.', 'Vertices: $(0,0), (40,0), (30,20), (0,50)$.', '$Z = 10x + 12y$ gives $0, 400, 540, 600$.'], answer: 'Max $Z^* = 600$ at $(0, 50)$.' },
          { question: 'Maximize $Z = 8x + 5y$ subject to $2x + y \\le 10$, $x + 3y \\le 15$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 8x + 5y$ subject to $2x + y \\le 10$, $x + 3y \\le 15$, $x, y \\ge 0$.', 'Vertices: $(0,0), (5,0), (3,4), (0,5)$.', '$Z = 8x + 5y$ gives $0, 40, 44, 25$.'], answer: 'Max $Z^* = 44$ at $(3, 4)$.' },
          { question: 'Minimize $Z = 15x + 20y$ subject to $x + 2y \\ge 10$, $2x + y \\ge 8$, $x + y \\ge 6$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Minimize $Z = 15x + 20y$ subject to $x + 2y \\ge 10$, $2x + y \\ge 8$, $x + y \\ge 6$, $x, y \\ge 0$.', 'Vertices: $(0, 8), (2, 4), (10, 0)$.', 'Evaluating $Z = 15x + 20y$ gives $160, 110, 150$.'], answer: 'Min $Z^* = 110$ at $(2, 4)$.' },
          { question: 'Solve graphically: Maximize $Z = 6x + 5y$ subject to $x + y \\le 5$, $3x + 2y \\le 12$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Solve graphically: Maximize $Z = 6x + 5y$ subject to $x + y \\le 5$, $3x + 2y \\le 12$, $x, y \\ge 0$.', 'Vertices: $(0,0), (4,0), (2,3), (0,5)$.', '$Z = 6x + 5y$ gives $0, 24, 27, 25$.'], answer: 'Max $Z^* = 27$ at $(2, 3)$.' },
          { question: 'Determine all corner points of the feasible region $2x + y \\le 10$, $x + 2y \\le 10$, $x \\le 4$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Determine all corner points of the feasible region $2x + y \\le 10$, $x + 2y \\le 10$, $x \\le 4$, $x, y \\ge 0$.', 'Perform the algebraic/calculus simplification:', 'Intersecting lines give corner points $(0,0), (4,0), (4,2), (10/3, 10/3), (0,5)$.'], answer: 'Intersecting lines give corner points $(0,0), (4,0), (4,2), (10/3, 10/3), (0,5)$.' },
          { question: 'Maximize $Z = 12x + 16y$ subject to $10x + 20y \\le 120$, $8x + 8y \\le 80$, $x, y \\ge 0$.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: Maximize $Z = 12x + 16y$ subject to $10x + 20y \\le 120$, $8x + 8y \\le 80$, $x, y \\ge 0$.', 'Vertices: $(0,0), (10,0), (8,2), (0,6)$ give $Z = 0, 120, 128, 96$.', 'Substitute and simplify to obtain the final result: Max $Z^* = 128$ at $(8, 2)$.'], answer: 'Max $Z^* = 128$ at $(8, 2)$.' },
          { question: 'State the Fundamental Theorem of Linear Programming regarding corner points (extreme points) of a bounded feasible region.', steps: ['Plot the constraint inequalities to determine the feasible region and locate all corner (extreme) points: State the Fundamental Theorem of Linear Programming regarding corner points (extreme points) of a bounded feasible region.', 'Perform the algebraic/calculus simplification:', 'If a linear programming problem has an optimal solution over a bounded convex feasible polygon, at least one optimal solution must occur at a corner point (extreme point) of that region.'], answer: 'If a linear programming problem has an optimal solution over a bounded convex feasible polygon, at least one optimal solution must occur at a corner point (extreme point) of that region.' },
        ],
      },
    ],
    lppPresetIndex: 0,
  },
};

  root.SAC.data.topicsData = topicsData;
})(window);
