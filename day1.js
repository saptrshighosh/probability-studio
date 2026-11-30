// Day 1 (Dec 2): Binomial, Conditional probability, Bayes' theorem.
// Each game: what you're deciding, the facts, a hint with the formula, two options,
// each option's true net value in dollars, and bonus questions with their answers.
(function (root) {
  const E = root.Engine;

  root.GAMES[1] = {
    name: 'Dec 2 · Holiday Shopping Day',
    intro: 'Three shopping decisions today. Every game has a hint with the formula you need.',
    rounds: [
      // Game 1. Binomial distribution
      function (rnd) {
        const pA = E.pick(rnd, [0.9, 0.92, 0.95]), pB = E.pick(rnd, [0.8, 0.85, 0.88]);
        const d = E.pick(rnd, [2, 4, 6, 8, 10]), L = 50;
        const okA = Math.pow(pA, 4);
        const okB = E.binom(5, 4, pB) + E.binom(5, 5, pB);
        return {
          lesson: 'Binomial distribution',
          title: 'Which pack of tree lights?',
          what: 'You need 4 working light strings for your tree. Pick the pack that is less likely to leave you short.',
          facts: [
            'Pack A: 4 strings for $20. Each string works with probability ' + pA + '.',
            'Pack B: 5 strings for $' + (20 + d) + '. Each string works with probability ' + pB + '.',
            'Each string works or fails on its own, independently of the others.',
            'If fewer than 4 strings work, you drive back to the store. The trip and the new string cost $' + L + '.'
          ],
          hint: 'The number of working strings is Binomial(n, p): P(X = k) = C(n, k) · p^k · (1 − p)^(n − k). ' +
                'Pack A needs all 4 to work: P(X = 4) = p^4. Pack B needs at least 4 of 5: P(X = 4) + P(X = 5). ' +
                'Expected cost = price + $' + L + ' × P(not enough strings).',
          options: [{ id: 'A', label: 'Pack A (4 strings, $20)' }, { id: 'B', label: 'Pack B (5 strings, $' + (20 + d) + ')' }],
          values: { A: -20 - L * (1 - okA), B: -(20 + d) - L * (1 - okB) },
          asks: [
            { label: 'Pack A: P(all 4 strings work)', answer: okA, tol: 0.01 },
            { label: 'Pack B: P(at least 4 of the 5 strings work)', answer: okB, tol: 0.01 }
          ],
          p: { pA, pB }
        };
      },
      // Game 2. Conditional probability
      function (rnd) {
        const pF = E.pick(rnd, [0.4, 0.5, 0.6]), jF = E.pick(rnd, [0.02, 0.03, 0.04]), jS = E.pick(rnd, [0.06, 0.08, 0.1]);
        const fee = E.pick(rnd, [3, 4, 5, 6]), L = 50, pS = +(1 - pF).toFixed(2);
        const lateF = jF / pF, lateS = jS / pS;
        return {
          lesson: 'Conditional probability',
          title: 'FastShip or SlowPost?',
          what: 'You are mailing a gift. Pick the shipping company that gives you the lower expected cost.',
          facts: [
            'The store looked at all of its orders from last December.',
            Math.round(pF * 100) + '% of all orders went by FastShip. ' + Math.round(jF * 100) + '% of all orders went by FastShip AND arrived late.',
            Math.round(pS * 100) + '% of all orders went by SlowPost. ' + Math.round(jS * 100) + '% of all orders went by SlowPost AND arrived late.',
            'FastShip costs $' + fee + '. SlowPost is free.',
            'If your gift arrives late, you buy a rush replacement for $' + L + '.'
          ],
          hint: 'Conditional probability: P(late | FastShip) = P(late AND FastShip) / P(FastShip). ' +
                'Do the same for SlowPost. Expected cost = shipping price + $' + L + ' × P(late | company).',
          options: [{ id: 'F', label: 'FastShip ($' + fee + ')' }, { id: 'S', label: 'SlowPost (free)' }],
          values: { F: -fee - L * lateF, S: -L * lateS },
          asks: [
            { label: 'P(late | FastShip)', answer: lateF, tol: 0.01 },
            { label: 'P(late | SlowPost)', answer: lateS, tol: 0.01 }
          ],
          p: { pF, jF, jS }
        };
      },
      // Game 3. Bayes' theorem
      function (rnd) {
        const pf = E.pick(rnd, [0.1, 0.15, 0.2, 0.25]), sf = E.pick(rnd, [0.8, 0.9]), sr = E.pick(rnd, [0.2, 0.3, 0.4]);
        const save = E.pick(rnd, [10, 15, 20]), L = 40;
        const pStock = sf * pf + sr * (1 - pf), post = sf * pf / pStock;
        return {
          lesson: "Bayes' theorem",
          title: 'Is this charger fake?',
          what: 'An online listing sells a phone charger for less than the official store. Decide if the discount is worth the risk.',
          facts: [
            Math.round(pf * 100) + '% of sellers of this charger on the site sell fakes.',
            'Fake listings use a stock photo (not a real photo) ' + Math.round(sf * 100) + '% of the time.',
            'Real listings use a stock photo ' + Math.round(sr * 100) + '% of the time.',
            'This listing uses a stock photo.',
            'It is $' + save + ' cheaper than the official store. If it is fake, it breaks and you lose the $' + L + ' you paid.'
          ],
          hint: "Bayes' theorem: P(fake | stock photo) = P(stock photo | fake) · P(fake) / P(stock photo). " +
                'First find P(stock photo) = P(stock | fake) · P(fake) + P(stock | real) · P(real). ' +
                'Value of the cheap listing = $' + save + ' saved − $' + L + ' × P(fake | stock photo).',
          options: [{ id: 'C', label: 'Buy the cheap listing (save $' + save + ')' }, { id: 'O', label: 'Buy from the official store' }],
          values: { C: save - L * post, O: 0 },
          asks: [
            { label: 'P(a listing uses a stock photo)', answer: pStock, tol: 0.01 },
            { label: 'P(fake | stock photo)', answer: post, tol: 0.01 }
          ],
          p: { pf, sf, sr }
        };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
