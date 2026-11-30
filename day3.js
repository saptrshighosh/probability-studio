// Day 3 (Dec 7): Functions of a random variable, Expected value / Variance / SD, Joint PDF and CDF.
(function (root) {
  const E = root.Engine;
  const PMFS = [[0.4, 0.3, 0.2, 0.1], [0.2, 0.3, 0.3, 0.2], [0.1, 0.2, 0.3, 0.4], [0.3, 0.4, 0.2, 0.1]];
  const COUPON = [[0.6, 0.3, 0.1], [0.5, 0.3, 0.2], [0.7, 0.2, 0.1]];

  root.GAMES[3] = {
    name: 'Dec 7 · Christmas Party Week',
    intro: 'Three decisions for the big Christmas party. Every game has a hint with the formula you need.',
    rounds: [
      // Game 1. Functions of a random variable
      function (rnd) {
        const pm = E.pick(rnd, PMFS), per = E.pick(rnd, [10, 12, 15]), B0 = E.pick(rnd, [25, 30, 35]);
        const yA = x => 20 + per * x, yB = x => (x <= 2 ? B0 : B0 + 30);
        const EA = pm.reduce((s, p, x) => s + p * yA(x), 0), EB = pm.reduce((s, p, x) => s + p * yB(x), 0);
        const over40 = pm.reduce((s, p, x) => s + (yA(x) > 40 ? p : 0), 0);
        return {
          lesson: 'Functions of a random variable',
          title: 'Which food order?',
          what: 'You don\'t know how many extra guests will come to your party. Pick the food order with the lower expected cost.',
          facts: [
            'X = the number of extra guests. P(X = 0) = ' + pm[0] + ', P(X = 1) = ' + pm[1] + ', P(X = 2) = ' + pm[2] + ', P(X = 3) = ' + pm[3] + '.',
            'Order A (pay per guest): cost A = 20 + ' + per + 'X dollars.',
            'Order B (party pack): cost B = $' + B0 + ' if X is 0, 1 or 2. If X = 3, you need one more tray, so cost B = $' + (B0 + 30) + '.'
          ],
          hint: 'The cost is a function of X, written Y = g(X). Find Y for each value of X, then use ' +
                'E[g(X)] = Σ g(x) · P(X = x). Shortcut for a straight line: E[a + bX] = a + b · E[X]. ' +
                'To find P(Y > 40), add up P(X = x) for every x that gives a cost above $40.',
          options: [{ id: 'A', label: 'Order A (pay per guest)' }, { id: 'B', label: 'Order B (party pack)' }],
          values: { A: -EA, B: -EB },
          asks: [
            { label: 'E[cost of Order A] in dollars (a number like 35.5)', answer: EA, tol: 0.5, kind: 'num' },
            { label: 'P(Order A costs more than $40)', answer: over40, tol: 0.005 }
          ],
          p: { pm, per, B0 }
        };
      },
      // Game 2. Expected value, variance and standard deviation (of a known distribution)
      function (rnd) {
        const pm = E.pick(rnd, COUPON), f = E.pick(rnd, [10, 12, 15, 18]), vals = [5, 20, 50];
        const m = vals.reduce((s, v, i) => s + v * pm[i], 0);
        const m2 = vals.reduce((s, v, i) => s + v * v * pm[i], 0);
        const sd = Math.sqrt(m2 - m * m);
        return {
          lesson: 'Expected value, variance and SD',
          title: 'Flat coupon or mystery coupon?',
          what: 'At checkout you can take a flat coupon or a mystery coupon. Pick the one worth more on average.',
          facts: [
            'Flat coupon: $' + f + ' off, every time.',
            'Mystery coupon: D = the discount. D = $5 with probability ' + pm[0] + ', $20 with probability ' + pm[1] + ', $50 with probability ' + pm[2] + '.'
          ],
          hint: 'Expected value: E[D] = Σ d · P(D = d). ' +
                'Variance: Var(D) = E[D²] − (E[D])², where E[D²] = Σ d² · P(D = d). ' +
                'Standard deviation: SD = √Var(D). The SD tells you how much the mystery discount swings around its average.',
          options: [{ id: 'F', label: 'Flat coupon ($' + f + ' off)' }, { id: 'M', label: 'Mystery coupon' }],
          values: { F: f, M: m },
          asks: [
            { label: 'E[D], the expected mystery discount in dollars', answer: m, tol: 0.1, kind: 'num' },
            { label: 'SD of D in dollars (a number like 12.3)', answer: sd, tol: 0.2, kind: 'num' }
          ],
          p: { pm, vals }
        };
      },
      // Game 3. Joint PDF and CDF (uniform on a rectangle, so it can be done by hand)
      function (rnd) {
        const a = E.pick(rnd, [20, 30]), b = E.pick(rnd, [20, 30, 40]);
        const x0 = 10, y0 = E.pick(rnd, [10, 15, 20]);
        const L = E.pick(rnd, [40, 60]), c = E.pick(rnd, [3, 5, 8, 10]);
        const f = 1 / (a * b), F = (x0 / a) * (y0 / b), Fx = x0 / a;
        return {
          lesson: 'Joint PDF and CDF',
          title: 'Two lines before the party',
          what: 'You have two errands before your ride to the party leaves. Decide whether to skip the second one.',
          facts: [
            'X = minutes in the post office line. Y = minutes in the gift-wrap line.',
            '(X, Y) has a joint PDF that is uniform (flat) on the rectangle 0 ≤ x ≤ ' + a + ', 0 ≤ y ≤ ' + b + '.',
            'You make your ride only if X ≤ ' + x0 + ' AND Y ≤ ' + y0 + '. If you miss it, a taxi costs $' + L + '.',
            'Or skip the gift-wrap line and buy a $' + c + ' gift bag. Then you only need X ≤ ' + x0 + '.'
          ],
          hint: 'Uniform joint PDF: f(x, y) = 1 / (area of the rectangle) = 1 / (' + a + ' × ' + b + '). ' +
                'Joint CDF: F(x, y) = P(X ≤ x, Y ≤ y) = f × (area of the part you want) = (x / ' + a + ') · (y / ' + b + '). ' +
                'Without the gift-wrap line you only need P(X ≤ ' + x0 + ') = ' + x0 + ' / ' + a + '.',
          options: [{ id: 'both', label: 'Do both errands' }, { id: 'bag', label: 'Skip gift-wrap, buy a $' + c + ' bag' }],
          values: { both: -L * (1 - F), bag: -c - L * (1 - Fx) },
          asks: [
            { label: 'The joint PDF value f(x, y) inside the rectangle (a decimal like 0.004)', answer: f, tol: 0.0001, kind: 'num' },
            { label: 'F(' + x0 + ', ' + y0 + ') = P(X ≤ ' + x0 + ' and Y ≤ ' + y0 + ')', answer: F, tol: 0.01 }
          ],
          p: { a, b, x0, y0 }
        };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
