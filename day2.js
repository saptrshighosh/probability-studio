// Day 2 (Dec 4): Independence, Normal distribution, Poisson distribution.
(function (root) {
  const E = root.Engine;

  root.GAMES[2] = {
    name: 'Dec 4 · Delivery Day',
    intro: 'Three decisions about getting gifts on time. Every game has a hint with the formula you need.',
    rounds: [
      // Game 1. Independence
      function (rnd) {
        const p1 = E.pick(rnd, [0.8, 0.85, 0.9]), p2 = E.pick(rnd, [0.75, 0.8, 0.85]);
        const L = E.pick(rnd, [60, 80, 100]), c = E.pick(rnd, [6, 8, 10, 12]);
        const none = (1 - p1) * (1 - p2);
        return {
          lesson: 'Independence',
          title: 'Order a backup?',
          what: 'You ordered a gift from Store 1. Decide whether to also order a backup copy from Store 2.',
          facts: [
            'Store 1 delivers before Christmas with probability ' + p1 + '.',
            'Store 2 delivers before Christmas with probability ' + p2 + '.',
            'The two stores use different warehouses and carriers, so their deliveries are independent.',
            'A backup order costs you $' + c + ' (the return shipping for the extra copy).',
            'If no copy arrives, you buy the gift at the mall on Dec 24 and pay $' + L + ' more.'
          ],
          hint: 'Independent events: P(A and B) = P(A) · P(B). ' +
                'P(neither arrives) = (1 − P(Store 1 arrives)) · (1 − P(Store 2 arrives)). ' +
                'P(at least one arrives) = 1 − P(neither arrives).',
          options: [{ id: 'one', label: 'Store 1 only' }, { id: 'both', label: 'Also order the backup ($' + c + ')' }],
          values: { one: -L * (1 - p1), both: -c - L * none },
          asks: [
            { label: 'With the backup: P(neither copy arrives)', answer: none, tol: 0.005 },
            { label: 'With the backup: P(at least one copy arrives)', answer: 1 - none, tol: 0.005 }
          ],
          p: { p1, p2 }
        };
      },
      // Game 2. Normal distribution
      function (rnd) {
        const D = 45, sA = 5, sB = 10;
        const mA = E.pick(rnd, [35, 37.5, 40]), mB = E.pick(rnd, [30, 35]);
        const t = E.pick(rnd, [2, 3, 5, 8]), L = 60;
        const zA = (D - mA) / sA, zB = (D - mB) / sB;
        const okA = E.Phi(zA), okB = E.Phi(zB);
        return {
          lesson: 'Normal distribution',
          title: 'Which way to the store?',
          what: 'The store closes in 45 minutes and holds your gift until closing. Pick the route more likely to get you there in time.',
          facts: [
            'Highway (toll $' + t + '): drive time is Normal with mean ' + mA + ' minutes and standard deviation ' + sA + ' minutes.',
            'Local roads (free): drive time is Normal with mean ' + mB + ' minutes and standard deviation ' + sB + ' minutes.',
            'If you arrive after 45 minutes, the store is closed and you pay $' + L + ' more online.'
          ],
          hint: 'Turn 45 minutes into a z-score: z = (45 − mean) / SD. Then P(on time) = Φ(z). ' +
                'Table values: Φ(1.0) = 0.841, Φ(1.5) = 0.933, Φ(2.0) = 0.977. ' +
                'Expected cost = toll + $' + L + ' × (1 − Φ(z)).',
          options: [{ id: 'H', label: 'Highway (toll $' + t + ')' }, { id: 'L', label: 'Local roads (free)' }],
          values: { H: -t - L * (1 - okA), L: -L * (1 - okB) },
          asks: [
            { label: 'Highway: the z-score for 45 minutes (a number like 1.25)', answer: zA, tol: 0.05, kind: 'num' },
            { label: 'Highway: P(you arrive in time)', answer: okA, tol: 0.01 }
          ],
          p: { mA, mB, sA, sB, D }
        };
      },
      // Game 3. Poisson distribution
      function (rnd) {
        const l = E.pick(rnd, [1, 1.5, 2]), s = E.pick(rnd, [8, 10, 12, 15]), g = 5, L = 30;
        const p0 = E.pois(0, l), still = p0 + E.pois(1, l) + E.pois(2, l);
        return {
          lesson: 'Poisson distribution',
          title: 'Drive now or order online?',
          what: 'The store has the last 3 of your gift in stock. Decide whether to drive there or pay extra to order it online.',
          facts: [
            'The store is 1 hour away.',
            'On average, ' + l + ' people buy this item per hour. The number of buyers in one hour follows a Poisson distribution.',
            'If 2 or fewer people buy it in the next hour, one is still there when you arrive.',
            'Driving costs $' + g + ' in gas. If it is sold out, you then order online and pay $' + L + ' more.',
            'Ordering online right now costs $' + s + ' extra, and it is guaranteed.'
          ],
          hint: 'Poisson: P(X = k) = e^(−λ) · λ^k / k!, with λ = ' + l + '. ' +
                'P(still there) = P(X = 0) + P(X = 1) + P(X = 2). ' +
                'Expected cost of driving = $' + g + ' + $' + L + ' × (1 − P(still there)).',
          options: [{ id: 'D', label: 'Drive to the store' }, { id: 'O', label: 'Order online ($' + s + ' extra)' }],
          values: { D: -g - L * (1 - still), O: -s },
          asks: [
            { label: 'P(nobody buys it in the next hour) = P(X = 0)', answer: p0, tol: 0.01 },
            { label: 'P(the gift is still there) = P(X ≤ 2)', answer: still, tol: 0.01 }
          ],
          p: { l }
        };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
