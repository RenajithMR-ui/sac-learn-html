(function (root) {
  root.SAC = root.SAC || {};
  root.SAC.data = root.SAC.data || {};
/**
 * ============================================================================
 * UNIVERSITY QUESTION PAPERS (WEB CONTENT BY YEAR: 2024 & 2025) & EXAM HIGHLIGHTS
 * ============================================================================
 * All question papers are stored directly as KaTeX-formatted web content (no PDFs).
 */

const pyqData = {
  summary: {
    papersAnalyzed: 9,
    totalQuestions: 150,
    examFormat: 'KTU 2024 Scheme · Part A (8×3=24) + Part B (4×9=36)',
  },

  questionPapers: [
    // ==================== YEAR 2024 ====================
    {
      id: 'qp-2024-s1',
      year: '2024',
      session: 'Nov 2024',
      title: 'First Series Test Examination',
      examType: 'Series Test 1',
      institution: 'College of Engineering Trivandrum · First Semester B.Tech',
      courseMeta: 'GAMAT101 · Max Marks: 40 · Time: 2 Hours',
      scope: 'Modules 1 & 2',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'If $\\lim_{x \\to 2} \\frac{f(x) - 5}{x - 2} = 3$, find $\\lim_{x \\to 2} f(x)$.', marks: 3, co: 'CO1' },
        { qNo: '2', text: 'Find $\\frac{dy}{dx}$ at $x = 2$ given $y = (s + 3)^2$, $s = \\sqrt{t - 3}$, $t = x^2$.', marks: 3, co: 'CO1' },
        { qNo: '3', text: 'If $f(x, y) = (x^3 + y^3)^{1/3}$, find $f_y(0, 0)$.', marks: 3, co: 'CO2' },
        {
          qNo: '4',
          text: 'Find the value of $c$ that will make $f(x, y) = \\begin{cases} x^2 + y^2 + 1, & (x, y) \\ne (0, 0) \\\\ c, & (x, y) = (0, 0) \\end{cases}$ continuous at $(0, 0)$.',
          marks: 3,
          co: 'CO2',
        },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 14 marks.',
      partB: [
        {
          moduleTitle: 'Module 1',
          choices: [
            {
              label: 'Question 5',
              subQuestions: [
                { qNo: '5(a)', text: 'Find the equations of the tangent lines to the ellipse $4x^2 + y^2 = 20$ that are parallel to the line $y = x$.', marks: 7, co: 'CO1' },
                { qNo: '5(b)', text: 'Find the linearization of $f(x) = \\sin x - 0.5 + \\sqrt{1 + x}$ at $x = 0$. Hence find the approximate root of $f(x) = 0$ near $x = 0$.', marks: 7, co: 'CO1' },
              ],
            },
            {
              label: 'Question 6',
              subQuestions: [
                { qNo: '6(a)', text: 'Check whether $f(x) = \\begin{cases} x^2 \\sin\\frac{1}{x}, & x \\ne 0 \\\\ 0, & x = 0 \\end{cases}$ is differentiable at $x = 0$.', marks: 7, co: 'CO1' },
                { qNo: '6(b)', text: 'Determine the concavity and find the points of inflection (if any) of the graph of $f(x) = x + \\sin x$ for $0 \\le x \\le 2\\pi$.', marks: 7, co: 'CO1' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 2',
          choices: [
            {
              label: 'Question 7',
              subQuestions: [
                {
                  qNo: '7(a)',
                  text: 'Compute the limit or show that it does not exist: (i) $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 - xy}{\\sqrt{x} - \\sqrt{y}}$, (ii) $\\lim_{(x,y)\\to(0,0)} \\frac{\\sin(x^2 + y^2)}{x^2 + y^2}$, (iii) $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 - y^2}{x^2 + y^2}$, (iv) $\\lim_{(x,y)\\to(0,0)} \\frac{x^3 + y^3}{x^2 + y^2}$.',
                  marks: 8,
                  co: 'CO2',
                },
                {
                  qNo: '7(b)',
                  text: 'Show that partial derivatives $f_x$ and $f_y$ exist at $(0, 0)$ for $f(x, y) = \\begin{cases} \\frac{2xy}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$, but $f$ is not continuous at $(0, 0)$.',
                  marks: 6,
                  co: 'CO2',
                },
              ],
            },
            {
              label: 'Question 8',
              subQuestions: [
                { qNo: '8(a)', text: 'If $f(x, y) = \\ln(x^2 + y^3)$, show that $f_{xy} = f_{yx}$.', marks: 7, co: 'CO2' },
                { qNo: '8(b)', text: 'The radius of a right circular cone increases at $3\\text{ in/s}$ and the height decreases at $2\\text{ in/s}$. At what rate is the volume changing when the height is $20\\text{ in}$ and the radius is $14\\text{ in}$?', marks: 7, co: 'CO2' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2024-s2',
      year: '2024',
      session: 'Dec 2024',
      title: 'Second Series Test Examination',
      examType: 'Series Test 2',
      institution: 'College of Engineering Trivandrum · Computer Science',
      courseMeta: 'GAMAT101 · Max Marks: 40 · Time: 2 Hours',
      scope: 'Modules 3 & 4',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'Find the derivative of $f(x, y) = \\sqrt{xy}\\,e^y$ at $P(1, 1)$ in the direction of the negative $y$-axis.', marks: 3, co: 'CO3' },
        { qNo: '2', text: 'Locate the relative maxima, relative minima and saddle points (if any) for $f(x, y) = x^2 + xy - 2y - 3x + 1$.', marks: 3, co: 'CO3' },
        { qNo: '3', text: 'Minimize $f(x, y) = x^2 + y^2$ starting from $(x_0, y_0) = (1, 1)$ using Steepest Descent with fixed step length $\\alpha = 0.1$ (perform 3 iterations).', marks: 3, co: 'CO4' },
        { qNo: '4', text: 'Find the maximum value of $f(x, y) = xy$ on the circle $x^2 + y^2 = 4$.', marks: 3, co: 'CO4' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 14 marks.',
      partB: [
        {
          moduleTitle: 'Module 3',
          choices: [
            {
              label: 'Question 5',
              subQuestions: [
                { qNo: '5(a)', text: 'Find the directional derivative of $f(x, y) = \\frac{y}{x + y}$ at $P(2, 1)$ in the direction of $Q(-1, 2)$.', marks: 8, co: 'CO3' },
                { qNo: '5(b)', text: 'Given temperature $T(x, y) = \\frac{xy}{1 + x^2 + y^2}$ on a metal plate, an ant at $(1, 1)$ wants to walk where temperature drops most rapidly. Find a unit vector in this direction.', marks: 6, co: 'CO3' },
              ],
            },
            {
              label: 'Question 6',
              subQuestions: [
                { qNo: '6(a)', text: 'Find the absolute maxima and minima of $\\phi(x, y) = 2x^2 - 4x + y^2 - 4y + 1$ on the closed triangular plate in the first quadrant bounded by $x = 0$, $y = 2$, and $y = 2x$.', marks: 7, co: 'CO3' },
                { qNo: '6(b)', text: 'Find $\\frac{\\partial w}{\\partial r}$ when $r = 1, s = 1$ if $w = (x + y + z)^2$ where $x = r - s$, $y = \\cos(r + s)$, and $z = \\sin(r + s)$.', marks: 7, co: 'CO3' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 4',
          choices: [
            {
              label: 'Question 7',
              subQuestions: [
                { qNo: '7(a)', text: 'Find the point closest to the origin on the line of intersection of the planes $y + 2z = 12$ and $x + y = 6$.', marks: 7, co: 'CO4' },
                { qNo: '7(b)', text: 'Apply Steepest Descent to find the minimum of $f(x, y) = x^2 + y^2 + 4xy$ starting from $(1, -1)$ with step length $\\alpha = 0.1$ (perform 4 iterations).', marks: 7, co: 'CO4' },
              ],
            },
            {
              label: 'Question 8',
              subQuestions: [
                { qNo: '8(a)', text: 'Medicines Type A ($2$ aspirin, $5$ bicarbonate, $1$ codeine) and Type B ($1$ aspirin, $8$ bicarbonate, $6$ codeine) must supply at least $12$ aspirin, $74$ bicarbonate, and $24$ codeine. Formulate the LPP to minimize total pills.', marks: 7, co: 'CO4' },
                { qNo: '8(b)', text: 'Solve graphically: Maximize $Z = 6x + 7y$ subject to $2x + 3y \\le 12$, $2x + y \\le 8$, $x \\ge 0, y \\ge 0$.', marks: 7, co: 'CO4' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2024-sem',
      year: '2024',
      session: 'Dec 2024',
      title: 'End Semester University Regular Exam',
      examType: 'End Sem (ESE)',
      institution: 'APJ Abdul Kalam Technological University · Paper 03GAMAT101122402',
      courseMeta: 'GAMAT101 · Max Marks: 60 · Time: 2 hrs 30 min',
      scope: 'All 4 Modules (Dec 2024)',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'At what points is $g(x) = \\begin{cases} \\frac{x^2 - x - 6}{x - 3}, & x \\ne 3 \\\\ 5, & x = 3 \\end{cases}$ continuous?', marks: 3, co: 'CO1' },
        { qNo: '2', text: 'Find the first and second derivatives of $\\frac{x^3 + 7}{x}$.', marks: 3, co: 'CO1' },
        { qNo: '3', text: 'Find $\\lim_{(x,y)\\to(0,0)} \\frac{1 - \\cos(xy)}{xy}$.', marks: 3, co: 'CO2' },
        { qNo: '4', text: 'Show that $w_{xy} = w_{yx}$ where $w = e^x + x\\ln y + y\\ln x$.', marks: 3, co: 'CO2' },
        { qNo: '5', text: 'What are the directions of zero change in $f(x, y) = \\frac{x^2}{2} + \\frac{y^2}{2}$ at $(1, 1)$?', marks: 3, co: 'CO3' },
        { qNo: '6', text: 'Find the critical points of $f(x, y) = 5xy - 7x^2 + 3x - 6y + 2$.', marks: 3, co: 'CO3' },
        { qNo: '7', text: 'Find the extreme points of $f(x, y) = xy$ subject to the constraint $x + y = 16$.', marks: 3, co: 'CO4' },
        { qNo: '8', text: 'Form the LPP maximizing profit: Bottle N needs $2$ A, $1$ B, $1$ C (profit ₹$11$); Bottle S needs $1$ A, $1$ B, $3$ C (profit ₹$15$). Weekly limits: $1400$ A, $800$ B, $1800$ C.', marks: 3, co: 'CO4' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 9 marks.',
      partB: [
        {
          moduleTitle: 'Module 1',
          choices: [
            {
              label: 'Question 9',
              subQuestions: [
                { qNo: '9(a)', text: 'Find $\\lim_{x \\to 0} \\frac{\\frac{1}{x-1} + \\frac{1}{x+1}}{x}$.', marks: 3, co: 'CO1' },
                { qNo: '9(b)', text: 'Find the linearization of $f(x) = \\cos x$ at $x = \\frac{\\pi}{2}$.', marks: 3, co: 'CO1' },
                { qNo: '9(c)', text: 'Determine the concavity of $f(x) = x^3 - 6x^2 + 9x + 1$.', marks: 3, co: 'CO1' },
              ],
            },
            {
              label: 'Question 10',
              subQuestions: [
                { qNo: '10(a)', text: 'Show that $y = |x|$ is differentiable on $(-\\infty, 0)$ and $(0, \\infty)$, but has no derivative at $x = 0$.', marks: 6, co: 'CO1' },
                { qNo: '10(b)', text: 'Area $A = \\frac{\\pi}{4}D^2$ of a circle in terms of diameter $D$. How fast does $A$ change wrt $D$ when $D = 10\\text{ m}$?', marks: 3, co: 'CO1' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 2',
          choices: [
            {
              label: 'Question 11',
              subQuestions: [
                { qNo: '11(a)', text: 'Find $\\frac{\\partial^2 w}{\\partial y\\partial x}$ if $w = xy + \\frac{e^y}{y^2 + 1}$.', marks: 3, co: 'CO2' },
                { qNo: '11(b)', text: 'Find the limit $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 - xy}{\\sqrt{x} - \\sqrt{y}}$.', marks: 3, co: 'CO2' },
                { qNo: '11(c)', text: 'Find $\\frac{\\partial f}{\\partial x}$, $\\frac{\\partial f}{\\partial y}$, and $\\frac{\\partial f}{\\partial z}$ for $f(x, y, z) = e^{x/y} + e^{z/y}$.', marks: 3, co: 'CO2' },
              ],
            },
            {
              label: 'Question 12',
              subQuestions: [
                { qNo: '12(a)', text: 'Find the domain and range of $g(x, y) = \\ln(x^2 + y^2)$.', marks: 3, co: 'CO2' },
                { qNo: '12(b)', text: 'If $w = e^{x^2 y}$, $x = \\sqrt{uv}$, $y = \\frac{1}{v}$, find $\\frac{\\partial w}{\\partial u}$ and $\\frac{\\partial w}{\\partial v}$ at $(2, 2)$ using chain rule.', marks: 6, co: 'CO2' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 3',
          choices: [
            {
              label: 'Question 13',
              subQuestions: [
                { qNo: '13(a)', text: 'If $w = f(x - y, y - z, z - x)$, show that $\\frac{\\partial w}{\\partial x} + \\frac{\\partial w}{\\partial y} + \\frac{\\partial w}{\\partial z} = 0$.', marks: 5, co: 'CO3' },
                { qNo: '13(b)', text: 'Find the directional derivative at $(1, -1)$ of $g(x, y) = \\frac{x - y}{xy + 2}$ in the direction of $\\vec{v} = 12\\mathbf{i} + 5\\mathbf{j}$.', marks: 4, co: 'CO3' },
              ],
            },
            {
              label: 'Question 14',
              subQuestions: [
                { qNo: '14(a)', text: 'Find the local extrema of $f(x, y) = 10xy e^{-(x^2 + y^2)}$.', marks: 6, co: 'CO3' },
                { qNo: '14(b)', text: 'Find the gradient of $f(x, y) = x^2 - xy + y^2 - y$ at $(1, -1)$.', marks: 3, co: 'CO3' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 4',
          choices: [
            {
              label: 'Question 15',
              subQuestions: [
                { qNo: '15(a)', text: 'Find the point $P(x, y, z)$ on the plane $2x + y - z - 5 = 0$ that is closest to the origin.', marks: 6, co: 'CO4' },
                { qNo: '15(b)', text: 'Minimize $f(x, y) = x^2 + y^2$ from $(1, 1)$ with step size $\\alpha = 0.1$ in two iterations by Steepest Descent.', marks: 3, co: 'CO4' },
              ],
            },
            {
              label: 'Question 16',
              subQuestions: [
                { qNo: '16(a)', text: 'Find the largest and smallest values of $f(x, y) = xy$ on the ellipse $\\frac{x^2}{8} + \\frac{y^2}{2} = 1$ using Lagrange multipliers.', marks: 5, co: 'CO4' },
                { qNo: '16(b)', text: 'Solve graphically: Maximize $Z = 6x_1 + 11x_2$ subject to $2x_1 + x_2 \\le 104$, $x_1 + 2x_2 \\le 76$, $x_1, x_2 \\ge 0$.', marks: 4, co: 'CO4' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2024-model',
      year: '2024',
      session: 'Dec 2024',
      title: 'KTU Model Question Paper (Group A)',
      examType: 'Model Paper',
      institution: 'APJ Abdul Kalam Technological University · 2024 Scheme Blueprint',
      courseMeta: 'GAMAT101 · Max Marks: 60 · Time: 2 hrs 30 min',
      scope: 'All 4 Modules',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'Evaluate $\\lim_{x \\to 3} \\left(\\frac{\\sqrt{x + 1} - 2}{x - 3}\\right)$.', marks: 3, co: 'CO1' },
        { qNo: '2', text: 'At what points is $y = |x - 1| + \\sin x$ continuous?', marks: 3, co: 'CO1' },
        { qNo: '3', text: 'Find and sketch the level curve of $f(x, y) = x^2 + y^2$ passing through $(2, 0)$.', marks: 3, co: 'CO2' },
        { qNo: '4', text: 'Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ at $(4, -5)$ if $f(x, y) = x^2 + 3xy + y - 1$.', marks: 3, co: 'CO2' },
        { qNo: '5', text: 'Find the directional derivative of $f(x, y) = xy$ at $(1, 2)$ in the direction of $\\mathbf{u} = \\sqrt{3}\\mathbf{i} + \\mathbf{j}$.', marks: 3, co: 'CO3' },
        { qNo: '6', text: 'Find the local extreme values of $f(x, y) = y^2 - x^2$.', marks: 3, co: 'CO3' },
        { qNo: '7', text: 'Explain the method of steepest descent.', marks: 3, co: 'CO4' },
        { qNo: '8', text: 'Maximize $f = 5x_1 + 25x_2$ subject to $x_1 - 3x_2 \\ge -6$, $x_1 + x_2 \\le 6$, $x_1, x_2 \\ge 0$.', marks: 3, co: 'CO4' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 9 marks.',
      partB: [
        {
          moduleTitle: 'Module 1',
          choices: [
            {
              label: 'Question 9',
              subQuestions: [
                { qNo: '9(a)', text: 'Find the first and second derivatives of $f(x) = \\ln(x + 1)$.', marks: 2, co: 'CO1' },
                { qNo: '9(b)', text: 'Find the derivative of $y = \\tan(5 - \\sin 2x)$.', marks: 3, co: 'CO1' },
                { qNo: '9(c)', text: 'Linearize $f(x) = x^2 + 2x$ at $x = 0.1$.', marks: 4, co: 'CO1' },
              ],
            },
            {
              label: 'Question 10',
              subQuestions: [
                { qNo: '10(a)', text: 'Use implicit differentiation to find $\\frac{dy}{dx}$ in $x^3 + y^3 = 18xy$.', marks: 2, co: 'CO1' },
                { qNo: '10(b)', text: 'Find the tangent and normal lines to $y = x^2$ at $(1, 1)$.', marks: 3, co: 'CO1' },
                { qNo: '10(c)', text: 'Determine the concavity of $f(x) = -2x^3 + 6x^2 - 3$.', marks: 4, co: 'CO1' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 2',
          choices: [
            {
              label: 'Question 11',
              subQuestions: [
                { qNo: '11(a)', text: 'Find $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 - xy}{\\sqrt{x} - \\sqrt{y}}$.', marks: 4, co: 'CO2' },
                { qNo: '11(b)', text: 'Show that $f(x,y) = \\begin{cases} \\frac{2xy}{x^2+y^2}, & (x,y)\\ne(0,0) \\\\ 0, & (x,y)=(0,0) \\end{cases}$ is continuous everywhere except $(0, 0)$.', marks: 5, co: 'CO2' },
              ],
            },
            {
              label: 'Question 12',
              subQuestions: [
                { qNo: '12(a)', text: 'Find $\\frac{dy}{dx}$ if $y^2 - x^2 - \\sin(xy) = 0$.', marks: 2, co: 'CO2' },
                { qNo: '12(b)', text: 'Use chain rule to find $\\frac{dz}{dt}$ for $z = 3x^2 y^3$, $x = t^4, y = t^4$.', marks: 3, co: 'CO2' },
                { qNo: '12(c)', text: 'Find all second-order partial derivatives of $f(x, y) = \\ln(x^2 + y^2)$.', marks: 4, co: 'CO2' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 3',
          choices: [
            {
              label: 'Question 13',
              subQuestions: [
                { qNo: '13(a)', text: 'Express $\\frac{\\partial w}{\\partial r}$ and $\\frac{\\partial w}{\\partial s}$ in terms of $r, s$ for $w = x^2 + y^2$, $x = r - s$, $y = r + s$.', marks: 2, co: 'CO3' },
                { qNo: '13(b)', text: 'A bug crawls on $z = x^2 - y^2$ above $x = f(t), y = g(t)$. If $f(2)=4, f\'(2)=-1, g(2)=-2, g\'(2)=-3$, at what rate is $z$ changing at $t = 2$?', marks: 7, co: 'CO3' },
              ],
            },
            {
              label: 'Question 14',
              subQuestions: [
                { qNo: '14(a)', text: 'Directional derivative of $f(x, y) = x e^y + \\cos(xy)$ at $(2, 0)$ in direction $\\mathbf{v} = 3\\mathbf{i} - 4\\mathbf{j}$.', marks: 2, co: 'CO3' },
                { qNo: '14(b)', text: 'Find the local extreme values and saddle point of $f(x, y) = 10xy e^{-(x^2 + y^2)}$.', marks: 7, co: 'CO3' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 4',
          choices: [
            {
              label: 'Question 15',
              subQuestions: [
                { qNo: '15(a)', text: 'Furniture LPP formulation: Chair ($2$h M-A, $6$h M-B, profit ₹$2$); Table ($5$h M-A, $1$h M-B, profit ₹$10$). Daily caps: $16$h M-A, $30$h M-B.', marks: 3, co: 'CO4' },
                { qNo: '15(b)', text: 'Find extrema of $f(x, y, z) = x^2 + 2y^2 + 3z^2$ subject to $x + y + z = 1$ and $x - y = 0$.', marks: 6, co: 'CO4' },
              ],
            },
            {
              label: 'Question 16',
              subQuestions: [
                { qNo: '16(a)', text: 'Using Lagrange multipliers, find rectangle dimensions maximizing area for perimeter $20\\text{ m}$.', marks: 3, co: 'CO4' },
                { qNo: '16(b)', text: 'Pain-relieving pills Size A ($4, 7, 2\\text{ g}$) and Size B ($2, 10, 8\\text{ g}$) must provide at least $12, 74, 24\\text{ g}$ of elements $a, b, c$. Determine least number of pills.', marks: 6, co: 'CO4' },
              ],
            },
          ],
        },
      ],
    },

    // ==================== YEAR 2025 ====================
    {
      id: 'qp-2025-s1',
      year: '2025',
      session: 'Oct 2025',
      title: 'First Internal Examination',
      examType: 'Series Test 1',
      institution: 'College of Engineering Trivandrum · Group A',
      courseMeta: 'GAMAT101 · Max Marks: 40 · Time: 2 Hours',
      scope: 'Modules 1 & 2',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'Evaluate $\\lim_{x \\to -1} \\frac{x^3 + 1}{x + 1}$.', marks: 3, co: 'CO1' },
        { qNo: '2', text: 'Find $\\frac{dy}{dx}$ by implicit differentiation if $xy + 2x + 3y = 1$.', marks: 3, co: 'CO1' },
        { qNo: '3', text: 'Find the slope of the sphere $x^2 + y^2 + z^2 = 1$ in the $y$-direction at $\\left(\\frac{2}{3}, \\frac{1}{3}, -\\frac{2}{3}\\right)$.', marks: 3, co: 'CO2' },
        { qNo: '4', text: 'Find the derivative of $w = x^2 + y^2$ with respect to $t$ along the path $x = at^2$, $y = 2at$ using chain rule.', marks: 3, co: 'CO2' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 14 marks.',
      partB: [
        {
          moduleTitle: 'Module 1',
          choices: [
            {
              label: 'Question 5',
              subQuestions: [
                { qNo: '5(a)', text: 'Find the derivative of $f(x) = 3x^2 + 2x$ at $x = 1$ using first principles.', marks: 6, co: 'CO1' },
                { qNo: '5(b)', text: 'Find equations for the horizontal tangents to $y = x^3 - 3x - 2$, and find the normal (perpendicular) lines at the points of tangency.', marks: 8, co: 'CO1' },
              ],
            },
            {
              label: 'Question 6',
              subQuestions: [
                { qNo: '6(a)', text: 'Find the linearization of $f(x) = \\sqrt{1 + x}$ at $x = 3$, and use it to estimate $f(3.02)$.', marks: 6, co: 'CO1' },
                { qNo: '6(b)', text: 'Determine the intervals on which $y = \\frac{x^3}{3} - \\frac{x^2}{2} - 2x + \\frac{1}{3}$ is concave up and concave down, and identify points of inflection.', marks: 8, co: 'CO1' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 2',
          choices: [
            {
              label: 'Question 7',
              subQuestions: [
                { qNo: '7(a)', text: 'If $u = \\tan^{-1}\\left(\\frac{x}{y}\\right)$, verify that $\\frac{\\partial^2 u}{\\partial x\\partial y} = \\frac{\\partial^2 u}{\\partial y\\partial x}$.', marks: 6, co: 'CO2' },
                { qNo: '7(b)', text: 'For $f(x, y) = \\begin{cases} \\frac{xy}{x^2 + y^2}, & (x, y) \\ne (0, 0) \\\\ 0, & (x, y) = (0, 0) \\end{cases}$, find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ at the origin, and prove $f$ is not continuous at $(0, 0)$.', marks: 8, co: 'CO2' },
              ],
            },
            {
              label: 'Question 8',
              subQuestions: [
                { qNo: '8(a)', text: 'If $z = f(x, y)$ where $x = e^u - e^{-v}$ and $y = e^{-u} - e^v$, show that $\\frac{\\partial z}{\\partial u} - \\frac{\\partial z}{\\partial v} = x\\frac{\\partial z}{\\partial x} - y\\frac{\\partial z}{\\partial y}$.', marks: 6, co: 'CO2' },
                { qNo: '8(b)', text: 'If $u = f(r)$ where $r^2 = x^2 + y^2 + z^2$, prove that $\\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} + \\frac{\\partial^2 u}{\\partial z^2} = f\'\'(r) + \\frac{2}{r}f\'(r)$.', marks: 8, co: 'CO2' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2025-s2',
      year: '2025',
      session: 'Nov 2025',
      title: 'Second Internal Examination',
      examType: 'Series Test 2',
      institution: 'College of Engineering Trivandrum · Group A',
      courseMeta: 'GAMAT101 · Max Marks: 40 · Time: 2 Hours',
      scope: 'Modules 3 & 4',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'Suppose $w = \\ln(x^2 + y^2 + z^2)$ with $x = u e^v \\sin u$, $y = u e^v \\cos u$, $z = u e^v$. Use chain rule to prove $\\frac{\\partial w}{\\partial v} = 2$.', marks: 3, co: 'CO3' },
        { qNo: '2', text: 'Identify the critical points of $f(x, y) = 6x^2 - 2x^3 + 3y^2 + 6xy$ and classify them using the second derivative test.', marks: 3, co: 'CO3' },
        { qNo: '3', text: 'Use Lagrange Multipliers to minimize $f(x, y) = x^2 + y^2$ subject to $x - y = 2$.', marks: 3, co: 'CO4' },
        { qNo: '4', text: 'Leather belts A (profit ₹$4$, $4$ labor hrs, buckle limit $400$) and B (profit ₹$3$, $1$ labor hr, buckle limit $700$) share $1600$ hrs and $800$ leather capacity. Formulate LPP to maximize profit.', marks: 3, co: 'CO4' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 14 marks.',
      partB: [
        {
          moduleTitle: 'Module 3',
          choices: [
            {
              label: 'Question 5',
              subQuestions: [
                { qNo: '5(a)', text: 'Find the rate of change of temperature $T(x, y, z) = x^2 y z^3$ at $(2, 1, -1)$ toward $\\mathbf{i} - \\mathbf{j} - \\mathbf{k}$, and find the unit vector of maximum rate of change.', marks: 6, co: 'CO3' },
                { qNo: '5(b)', text: 'Find the relative extrema and saddle point (if any) of $f(x, y) = x^2 + 2y^2 - x^2 y$.', marks: 8, co: 'CO3' },
              ],
            },
            {
              label: 'Question 6',
              subQuestions: [
                { qNo: '6(a)', text: 'If $u = f(x^2 - y^2, y^2 - z^2, z^2 - x^2)$, prove that $\\frac{1}{x}\\frac{\\partial u}{\\partial x} + \\frac{1}{y}\\frac{\\partial u}{\\partial y} + \\frac{1}{z}\\frac{\\partial u}{\\partial z} = 0$.', marks: 6, co: 'CO3' },
                { qNo: '6(b)', text: 'Locate all absolute extrema of $f(x, y) = x e^y - x^2 - e^y$ over the rectangular region bounded by $(0, 0), (0, 1), (2, 1), (2, 0)$.', marks: 8, co: 'CO3' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 4',
          choices: [
            {
              label: 'Question 7',
              subQuestions: [
                { qNo: '7(a)', text: 'Use Lagrange multipliers to maximize $x^2 + 2y - z^2$ subject to $2x - y = 0$ and $y + z = 0$.', marks: 7, co: 'CO4' },
                { qNo: '7(b)', text: 'Show graphically that max and min values of $Z = 5x_1 + 3x_2$ are the same subject to $x_1 + x_2 \\le 6$, $2x_1 + 3x_2 \\ge 3$, $x_1 \\ge 3$, $x_2 \\ge 3$ (or verify bounded corners).', marks: 7, co: 'CO4' },
              ],
            },
            {
              label: 'Question 8',
              subQuestions: [
                { qNo: '8(a)', text: 'Solve graphically: Maximize $Z = 2x_1 + 3x_2$ subject to $x_1 + x_2 \\le 30$, $x_1 - x_2 \\ge 0$, $x_2 \\ge 3$, $0 \\le x_1 \\le 20$, $0 \\le x_2 \\le 12$.', marks: 7, co: 'CO4' },
                { qNo: '8(b)', text: 'Minimize $f(x, y) = (x - 2)^2 + (y - 3)^4$ starting from $(0, 0)$ using Steepest Descent with fixed step size $\\alpha = 0.01$ (3 steps).', marks: 7, co: 'CO4' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2025-sem',
      year: '2025',
      session: 'Dec 2025',
      title: 'End Semester University Exam (R, S)',
      examType: 'End Sem (ESE)',
      institution: 'APJ Abdul Kalam Technological University · Paper 03GAMAT101122404',
      courseMeta: 'GAMAT101 · Max Marks: 60 · Time: 2 hrs 30 min',
      scope: 'All 4 Modules (Dec 2025)',
      partANote: 'Answer all questions. Each question carries 3 marks.',
      partA: [
        { qNo: '1', text: 'Evaluate $\\lim_{x \\to 0} \\frac{x}{3 - \\sqrt{x + 9}}$.', marks: 3, co: 'CO1' },
        { qNo: '2', text: 'A weight on a spring has position $s = 5\\cos t$. Find its velocity and acceleration at time $t$.', marks: 3, co: 'CO1' },
        { qNo: '3', text: 'Verify $\\frac{\\partial^2 u}{\\partial x\\partial y} = \\frac{\\partial^2 u}{\\partial y\\partial x}$ for $u = \\tan^{-1}\\left(\\frac{x}{y}\\right)$.', marks: 3, co: 'CO2' },
        { qNo: '4', text: 'If $z = x^2 y$, $x = t^2$, $y = t^3$, find $\\frac{dz}{dt}$ using chain rule.', marks: 3, co: 'CO2' },
        { qNo: '5', text: 'Prove that $\\nabla(fg) = f\\nabla g + g\\nabla f$.', marks: 3, co: 'CO3' },
        { qNo: '6', text: 'Find the directions in which $f(x, y) = x^2 + xy + y^2$ increases and decreases most rapidly at $(-1, 1)$.', marks: 3, co: 'CO3' },
        { qNo: '7', text: 'Find the local extreme values of $f(x, y) = 49 - x^2 - y^2$ on the line $x + 3y = 10$ using Lagrange multipliers.', marks: 3, co: 'CO4' },
        { qNo: '8', text: 'Explain the general form of a Linear Programming Problem (LPP).', marks: 3, co: 'CO4' },
      ],
      partBNote: 'Answer any one full question from each module. Each question carries 9 marks.',
      partB: [
        {
          moduleTitle: 'Module 1',
          choices: [
            {
              label: 'Question 9',
              subQuestions: [
                { qNo: '9(a)', text: 'Find the tangent line and normal line to $x^3 + y^3 - 9xy = 0$ at $(2, 4)$.', marks: 5, co: 'CO1' },
                { qNo: '9(b)', text: 'Check continuity of $f(x) = \\begin{cases} 3x + 2, & x \\le 1 \\\\ x^2 + 1, & x > 1 \\end{cases}$ at $x = 1$.', marks: 2, co: 'CO1' },
                { qNo: '9(c)', text: 'Find the linearization of $f(x) = \\cos x$ at $x = \\frac{\\pi}{2}$.', marks: 2, co: 'CO1' },
              ],
            },
            {
              label: 'Question 10',
              subQuestions: [
                { qNo: '10(a)', text: 'Find the derivative of $f(x) = 4 - x^2$ using the limit definition; hence find $f\'(-3)$ and $f\'(1)$.', marks: 4, co: 'CO1' },
                { qNo: '10(b)', text: 'Find inflection points of $f(x) = x^3 - 3x + 1$ and the intervals where it is concave up and concave down.', marks: 5, co: 'CO1' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 2',
          choices: [
            {
              label: 'Question 11',
              subQuestions: [
                { qNo: '11(a)', text: 'Find and sketch the level curves $f(x, y) = c$ for $f(x, y) = x + y - 1$ at $c = -3, 0$.', marks: 3, co: 'CO2' },
                { qNo: '11(b)', text: 'If $f(x, y) = x\\cos y + y e^x$, find $\\frac{\\partial^2 f}{\\partial x^2}$, $\\frac{\\partial^2 f}{\\partial x\\partial y}$, $\\frac{\\partial^2 f}{\\partial y\\partial x}$, and $\\frac{\\partial^2 f}{\\partial y^2}$.', marks: 6, co: 'CO2' },
              ],
            },
            {
              label: 'Question 12',
              subQuestions: [
                { qNo: '12(a)', text: 'Express $\\frac{\\partial w}{\\partial r}$ and $\\frac{\\partial w}{\\partial \\theta}$ in terms of $r$ and $\\theta$ for $w = 4e^x\\ln y$, $x = \\ln(r\\cos\\theta)$, $y = r\\sin\\theta$.', marks: 6, co: 'CO2' },
                { qNo: '12(b)', text: 'Show that $f(x, y) = \\frac{xy^3}{x^2 + y^6}$ has no limit as $(x, y) \\to (0, 0)$.', marks: 3, co: 'CO2' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 3',
          choices: [
            {
              label: 'Question 13',
              subQuestions: [
                { qNo: '13(a)', text: 'If $w = f(x - y, y - z, z - x)$, show that $\\frac{\\partial w}{\\partial x} + \\frac{\\partial w}{\\partial y} + \\frac{\\partial w}{\\partial z} = 0$.', marks: 5, co: 'CO3' },
                { qNo: '13(b)', text: 'Find the local extreme values of $f(x, y) = 3y^2 - 2y^3 - 3x^2 + 6xy$.', marks: 4, co: 'CO3' },
              ],
            },
            {
              label: 'Question 14',
              subQuestions: [
                { qNo: '14(a)', text: 'Find the directional derivative at $(1, -1)$ of $g(x, y) = \\frac{x - y}{xy + 2}$ in the direction of $\\vec{v} = 12\\mathbf{i} + 5\\mathbf{j}$.', marks: 4, co: 'CO3' },
                { qNo: '14(b)', text: 'Find the absolute extrema of $f(x, y) = 2x^2 - 4x + y^2 - 4y + 1$ on the closed triangular plate in the first quadrant bounded by $x = 0$, $y = 2$, $y = 2x$.', marks: 5, co: 'CO3' },
              ],
            },
          ],
        },
        {
          moduleTitle: 'Module 4',
          choices: [
            {
              label: 'Question 15',
              subQuestions: [
                { qNo: '15(a)', text: 'Product $P_1$ (profit ₹$3$, $2$ min M-A, $1$ min M-B) and $P_2$ (profit ₹$4$, $3$ min M-A, $2$ min M-B); max $450$ min M-A and $720$ min M-B. Formulate LPP.', marks: 3, co: 'CO4' },
                { qNo: '15(b)', text: 'Find extreme values of $f(x, y, z) = x^2 + y^2 + z^2$ subject to $x + y + z = 1$ and $x - y = 0$.', marks: 6, co: 'CO4' },
              ],
            },
            {
              label: 'Question 16',
              subQuestions: [
                { qNo: '16(a)', text: 'Minimize $f(x, y) = 3x^2 + 4y^2$ from $(1, 1)$ using Steepest Descent with fixed step size $\\alpha = 0.01$ (iterate 3 steps).', marks: 4, co: 'CO4' },
                { qNo: '16(b)', text: 'Solve graphically: Minimize $Z = 5x + 3y$ subject to $2x + y \\ge 10$, $x + 3y \\ge 15$, $x \\le 10$, $y \\le 8$, $x, y \\ge 0$.', marks: 5, co: 'CO4' },
              ],
            },
          ],
        },
      ],
    },

    {
      id: 'qp-2025-qb',
      year: '2025',
      session: 'May & Dec 2025',
      title: 'KTU Module-Wise Previous Year Question Bank',
      examType: 'Question Bank',
      institution: 'Student Assist Cell CET · University Supplementary & Regular Compendium',
      courseMeta: 'GAMAT101 · 4 Modules · Topic-Wise Practice',
      scope: 'All 4 Modules (May 2025 – May 2026)',
      isQuestionBank: true,
      bankModules: [
        {
          moduleTitle: 'Module 1 · Differential Calculus',
          questions: [
            'Evaluate $\\lim_{x\\to 0} \\frac{\\sqrt{x^2+100}-10}{x^2}$ (Supple, May 2026) and $\\lim_{x\\to 1} \\frac{x-1}{\\sqrt{x+3}-2}$ (Supple, May 2025).',
            'Find the derivative of $f(x) = \\frac{\\ln x}{x^3}$ at $x = 1$ and first & second derivatives of $y = \\frac{(x+1)(x^2+x+1)}{x^3}$ (Supple, May 2025).',
            'A body moves with position $s = 2t^2 - 5t + 2$, $0 \\le t \\le 3$. Find speed and acceleration at endpoints (Supple, May 2026).',
            'Using implicit differentiation, find $\\frac{dy}{dx}$ in $x^2 + xy + y^2 = 1.2$ (Supple, May 2025).',
            'Find the linearization of $f(x) = x + \\frac{1}{x}$ at $x = 1$ (Supple, May 2025) and concavity of $f(x) = e^{-x^2}$ (Supple, May 2026) & $x^3 - 3x^2 + 2$ (May 2025).',
          ],
        },
        {
          moduleTitle: 'Module 2 · Functions of Several Variables',
          questions: [
            'Find domain and range of $f(x, y) = \\frac{1}{\\sqrt{16 - x^2 - y^2}}$ (Supple, May 2025).',
            'Find partial derivatives $f_x, f_y, f_z$ of $f(x,y,z) = yz\\ln(xy)$ and evaluate partials of $\\sqrt{2x+3y-1}$ at $(-2, 3)$ (Supple, May 2026).',
            'Find second-order partials of $f(x, y) = x\\cos y + y e^x$ (May 2025, Dec 2025, May 2026) and verify Clairaut’s theorem for $f(x,y) = x^3 y + 2xy^3$ (May 2025).',
            'Assume $w = f(ts^2, s/t)$ with $f_x(x,y)=xy$, $f_y(x,y)=x^2/2$; find $w_t$ and $w_s$ by chain rule (Supple, May 2026).',
          ],
        },
        {
          moduleTitle: 'Module 3 · Gradient & Extrema',
          questions: [
            'Find $\\frac{\\partial w}{\\partial u}$ at $(u, v) = (-2, 0)$ for $w = \\ln(x^2+y^2+z^2)$, $x = ue^v\\sin u$, $y = ue^v\\cos u$, $z = ue^v$ (Supple, May 2026).',
            'Find $\\frac{\\partial z}{\\partial x}$ and $\\frac{\\partial z}{\\partial y}$ at $(0,0,0)$ if $x^3 + z^2 + y e^{xz} + z\\cos y = 0$ (Supple, May 2025).',
            'Find directional derivative of $f(x, y) = x e^y$ in direction $\\vec{v} = \\mathbf{i} - \\mathbf{j}$ (May 2025) and locate saddle points of $x^3 + 3xy^2 - 15x^2 - 15y^2 + 72x$ (May 2025).',
          ],
        },
        {
          moduleTitle: 'Module 4 · Optimization & LPP',
          questions: [
            'Using Lagrange multipliers, maximize/minimize $f(x,y) = 3x + 4y$ on $x^2 + y^2 = 1$ (May 2025, May 2026) and maximize $x^2 + 2y - z^2$ subject to $2x - y = 0, y + z = 0$ (May 2026).',
            'Steepest descent: minimize $f(x_1, x_2) = x_1^2 + 3x_2^2$ starting from $(6, 3)$ in 3 iterations (Supple, May 2026).',
            'Solve graphically: Maximize $Z = 40x_1 + 88x_2$ s.t. $2x_1 + 8x_2 \\le 60$, $5x_1 + 2x_2 \\le 60$ (May 2026); Maximize $Z = 3x + 2y$ s.t. $x + 2y \\le 10$, $3x + y \\le 15$ (May 2025); Minimize $Z = 20x + 10y$ s.t. $x + 2y \\le 40$, $3x + y \\ge 30$, $4x + 3y \\ge 60$ (May 2025).',
          ],
        },
      ],
    },
  ],

  ascSelectiveNotes: [
    {
      tag: 'Module 1 · Important Topics',
      title: 'Piecewise Continuity & Linearization Drills',
      note: 'Expect 3-mark Part A problems checking $LHL = RHL = f(c)$ and linearizing $\\cos x$ or $\\sqrt{x+a}$ near $a$.',
      moduleId: 1,
    },
    {
      tag: 'Module 2 · Practice Pointer',
      title: 'Two-Path Non-Existence, Clairaut & Chain Rule',
      note: 'Compare $y = mx$ vs $x = my^2$ for 2-variable limits, verify $f_{xy} = f_{yx}$, and apply $w_t = f_x x_t + f_y y_t$.',
      moduleId: 2,
    },
    {
      tag: 'Module 3 · Exam Focus',
      title: 'Gradient Steepest Direction & Saddle Points',
      note: 'Normalize $\\mathbf{u} = \\mathbf{v}/\\|\\mathbf{v}\\|$ before $D_{\\mathbf{u}}f = \\nabla f \\cdot \\mathbf{u}$, and classify extrema via $D = f_{xx}f_{yy} - f_{xy}^2$.',
      moduleId: 3,
    },
    {
      tag: 'Module 4 · Optimization Focus',
      title: 'Lagrange (1 & 2 Constraints) + Graphical LPP',
      note: 'Pair $\\nabla f = \\lambda \\nabla g + \\mu \\nabla h$ with Steepest Descent step-size $\\phi\'(\\alpha)=0$ and corner-point LPP tables.',
      moduleId: 4,
    },
  ],

  topicHeatmap: [
    { moduleId: 1, topic: 'Continuity of Piecewise Functions', frequency: 5, avgMarks: 6, heat: 'high', part: 'Part A & B' },
    { moduleId: 1, topic: 'Linearization & Tangents / Normals', frequency: 4, avgMarks: 5, heat: 'high', part: 'Part A & B' },
    { moduleId: 1, topic: 'Concavity & Inflection Points', frequency: 3, avgMarks: 6, heat: 'medium', part: 'Part B' },
    { moduleId: 2, topic: 'Limits along Paths (2 Variables)', frequency: 4, avgMarks: 4, heat: 'high', part: 'Part A & B' },
    { moduleId: 2, topic: 'Clairaut’s Mixed Partial Derivatives & Chain Rule', frequency: 5, avgMarks: 7, heat: 'high', part: 'Part B' },
    { moduleId: 3, topic: 'Directional Derivative & Gradient Direction', frequency: 5, avgMarks: 6, heat: 'high', part: 'Part A & B' },
    { moduleId: 3, topic: 'Local Extrema, Saddle Points & Absolute Extrema', frequency: 5, avgMarks: 9, heat: 'high', part: 'Part B' },
    { moduleId: 4, topic: 'Lagrange Multipliers (1 & 2 Constraints)', frequency: 5, avgMarks: 9, heat: 'high', part: 'Part B' },
    { moduleId: 4, topic: 'Method of Steepest Descent (2 Variables)', frequency: 3, avgMarks: 5, heat: 'medium', part: 'Part B' },
    { moduleId: 4, topic: 'LPP Formulation & Graphical Method', frequency: 5, avgMarks: 9, heat: 'high', part: 'Part B' },
  ],

  sampleQuestions: [
    {
      id: 'pyq-1',
      moduleId: 1,
      marks: 3,
      part: 'Part A',
      question: 'Find the linearization $L(x)$ of $f(x) = \\sqrt{x + 3}$ at $a = 1$ and use it to approximate $\\sqrt{4.02}$.',
      hint: 'Compute $f(1) = 2$ and $f\'(1) = \\frac{1}{4}$. Then $L(x) = 2 + \\frac{1}{4}(x-1)$. At $x = 1.02$, $L(1.02) = 2.005$.',
    },
    {
      id: 'pyq-2',
      moduleId: 1,
      marks: 9,
      part: 'Part B',
      question: 'Find the intervals of concavity and points of inflection for $f(x) = x^4 - 4x^3 + 10$, and determine the equation of the tangent and normal at $x = 1$.',
      hint: 'Use $f\'\'(x) = 12x(x - 2) = 0$ to test intervals $(-\\infty, 0), (0, 2), (2, \\infty)$. Inflection points at $x = 0, 2$.',
    },
    {
      id: 'pyq-3',
      moduleId: 2,
      marks: 3,
      part: 'Part A',
      question: 'Show that $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 - y^2}{x^2 + y^2}$ does not exist.',
      hint: 'Compare paths $y = 0$ (limit $= 1$) and $x = 0$ (limit $= -1$). Two different limits prove non-existence.',
    },
    {
      id: 'pyq-4',
      moduleId: 2,
      marks: 9,
      part: 'Part B',
      question: 'Compute $\\frac{\\partial w}{\\partial r}$ and $\\frac{\\partial w}{\\partial s}$ for $w = x^2 + y^2$ with $x = r + s$, $y = r - s$.',
      hint: 'Apply the 2-variable chain rule: $w_r = w_x x_r + w_y y_r = 2x(1) + 2y(1) = 4r$.',
    },
    {
      id: 'pyq-5',
      moduleId: 3,
      marks: 3,
      part: 'Part A',
      question: 'Find the directional derivative of $f(x, y) = x e^y + \\cos(xy)$ at $(2, 0)$ in the direction of $\\mathbf{v} = 3\\mathbf{i} - 4\\mathbf{j}$.',
      hint: 'Normalize $\\mathbf{u} = \\frac{3}{5}\\mathbf{i} - \\frac{4}{5}\\mathbf{j}$, compute $\\nabla f(2,0) = \\langle 1, 2 \\rangle$, then dot product $D_{\\mathbf{u}}f = \\frac{3 - 8}{5} = -1$.',
    },
    {
      id: 'pyq-6',
      moduleId: 3,
      marks: 9,
      part: 'Part B',
      question: 'Find all local maxima, local minima, and saddle points of $f(x, y) = x^3 + y^3 - 3xy$.',
      hint: 'Critical points from $3x^2 - 3y = 0$ and $3y^2 - 3x = 0$ are $(0,0)$ and $(1,1)$. Check $D = 36xy - 9$: $(0,0)$ is a saddle point ($D = -9 < 0$), $(1,1)$ is a local minimum ($D = 27 > 0, f_{xx} = 6 > 0$).',
    },
    {
      id: 'pyq-7',
      moduleId: 4,
      marks: 9,
      part: 'Part B',
      question: 'Use the method of Lagrange multipliers to find the maximum and minimum values of $f(x, y, z) = x + 2y + 3z$ subject to $x^2 + y^2 + z^2 = 14$.',
      hint: '$\\nabla f = \\lambda \\nabla g \\implies 1 = 2\\lambda x, 2 = 2\\lambda y, 3 = 2\\lambda z$. Substitute into constraint: $\\lambda = \\pm \\frac{1}{2}$, giving $(1,2,3)$ max $= 14$ and $(-1,-2,-3)$ min $= -14$.',
    },
    {
      id: 'pyq-8',
      moduleId: 4,
      marks: 9,
      part: 'Part B',
      question: 'Solve graphically: Maximize $Z = 3x + 5y$ subject to $x + 2y \\le 20$, $x + y \\le 15$, $y \\le 8$, $x, y \\ge 0$.',
      hint: 'Corner points are $(0,0), (15,0), (10,5), (4,8), (0,8)$. Maximum $Z = 55$ at $(10, 5)$. Try this directly in Module 4’s LPP Graph Solver!',
    },
  ],
};

  root.SAC.data.pyqData = pyqData;
})(window);
