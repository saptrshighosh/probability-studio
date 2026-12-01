// Day 1 (Dec 2): Binomial, Conditional probability, Bayes' theorem.
// Each game: scenario, facts, multiple-choice questions,
// final financial decision, and post-submission explanation.

(function (root) {

  const E = root.Engine;


  // NEW CHANGE: MULTIPLE-CHOICE HELPER FUNCTIONS

  // Randomize answer positions.

  function shuffle(rnd, items) {

    const pool = items.slice();
    const result = [];

    while (pool.length) {

      const item = E.pick(rnd, pool);

      result.push(item);

      pool.splice(pool.indexOf(item), 1);
    }

    return result;
  }


  // Create a multiple-choice question.
  // Numeric values are retained for compatibility
  // with the existing engine and Supabase nums array.

  function mcq(
    rnd,
    label,
    answer,
    distractors,
    format,
    extra
  ) {

    const choices = shuffle(
      rnd,
      [answer, ...distractors]
    ).map((value, i) => ({

      id: String.fromCharCode(65 + i),

      label: format(value),

      value: typeof value === 'number'
        ? value
        : i + 1,

      correct: value === answer
    }));

    const correct = choices.find(c => c.correct);

    return Object.assign({

      label,

      type: 'multiple-choice',

      answer: correct.value,

      choices,

      correctChoice: correct.id,

      tol: 0

    }, extra || {});
  }


  // Create four probability choices.
  // Values are rounded to four decimal places.

  function probability(rnd, label, raw) {

    const scale = 10000;

    const n = Math.round(raw * scale);

    const candidates = [

      n + 90,
      n - 110,
      n + 210,
      n - 230,
      n + 310,
      n - 350,
      n + 410,
      n - 450

    ];

    const wrong = [...new Set(candidates)]

      .filter(v =>
        v >= 0 &&
        v <= scale &&
        v !== n
      )

      .slice(0, 3);

    return mcq(

      rnd,

      label,

      n / scale,

      wrong.map(v => v / scale),

      v => v.toFixed(4)

    );
  }


  // Create four expected-cost choices.
  // Dollar amounts are rounded to two decimal places.

  function cost(rnd, label, raw, free) {

    const n = Math.round(raw * 100);

    const candidates = [

      ...(free ? [0] : []),

      n + 100,
      n - 100,
      n + 200,
      n - 200,
      n + 300

    ];

    const wrong = [...new Set(candidates)]

      .filter(v => v >= 0 && v !== n)

      .slice(0, 3);

    return mcq(

      rnd,

      label,

      n / 100,

      wrong.map(v => v / 100),

      v => '$' + v.toFixed(2),

      { kind: 'num' }

    );
  }


  // DAY 1: HOLIDAY SHOPPING DAY

  root.GAMES[1] = {

    name: 'Dec 2 · Holiday Shopping Day',

    // OLD INTRO:
    // intro: 'Three shopping decisions today.
    // Every game has a hint with the formula you need.',

    // NEW CHANGE:
    // Students solve the questions before deciding.

    intro:

      'Three holiday shopping decisions await you today. ' +
      'Answer the multiple-choice questions before making ' +
      'your final decision. Use your probability knowledge ' +
      'to make informed financial choices.',

    rounds: [


  
      // GAME 1: BINOMIAL DISTRIBUTION
  

      function (rnd) {

        // Original randomized parameters retained.

        const pA = E.pick(rnd, [0.9, 0.92, 0.95]);

        const pB = E.pick(rnd, [0.8, 0.85, 0.88]);

        const d = E.pick(rnd, [2, 4, 6, 8, 10]);

        const L = 50;

        const okA = Math.pow(pA, 4);

        const okB =
          E.binom(5, 4, pB) +
          E.binom(5, 5, pB);


        // NEW CHANGE:
        // Use separate randomness for answer positions.
        // This avoids consuming additional values from
        // the original scenario random-number generator.

        const qRnd = E.rng(
          E.hash('day1-lights|' + [pA, pB, d].join('|'))
        );


        return {

          lesson: 'Binomial distribution',

          title: 'Which pack of tree lights?',


          // OLD QUESTION:
          // what: 'You need 4 working light strings for
          // your tree. Pick the pack that is less likely
          // to leave you short.',


          // NEW CHANGE: Present the scenario first.

          what:

            'You are decorating your Christmas tree and need ' +
            'at least four working light strings. You find two ' +
            'different packs at the store. Consider the ' +
            'following information.',


          facts: [

            'Pack A contains 4 light strings and costs $20. ' +
            'Each string has a probability of ' + pA +
            ' of working successfully.',

            'Pack B contains 5 light strings and costs $' +
            (20 + d) + '. Each string has a probability of ' +
            pB + ' of working successfully.',

            'Each light string works or fails independently ' +
            'of the others.',

            'If fewer than four light strings work, you must ' +
            'return to the store. The additional trip and ' +
            'replacement purchase cost $' + L + '.'

          ],


          // OLD BEHAVIOR:
          // The binomial formula was displayed as a hint
          // before students answered the questions.

          // NEW CHANGE:
          // Hide hints until the round closes.

          hint: '',


          postSubmissionHint:

            'This problem follows a binomial distribution ' +
            'because there is a fixed number of independent ' +
            'trials, two possible outcomes per trial, and ' +
            'a constant probability of success within each pack. ' +

            'P(X = k) = C(n, k) × p^k × (1 − p)^(n − k). ' +

            'For Pack A, all four strings must work. ' +

            'P(X = 4) = ' + pA + '^4 = ' +
            okA.toFixed(4) + '. ' +

            'For Pack B, either four or five strings must work. ' +

            'P(X ≥ 4) = P(X = 4) + P(X = 5) = ' +
            okB.toFixed(4) + '. ' +

            'Expected cost = Purchase price + $' + L +
            ' × P(fewer than four strings work).',


          // OLD CODE:
          // asks: [
          //   {
          //     label: 'Pack A: P(all 4 strings work)',
          //     answer: okA, tol: 0.01
          //   },
          //   {
          //     label: 'Pack B: P(at least 4 of 5 work)',
          //     answer: okB, tol: 0.01
          //   }
          // ],


          // NEW CHANGE:
          // Three required academic multiple-choice questions.

          asks: [

            // QUESTION 1: Identify the distribution.

            mcq(

              qRnd,

              'Which probability distribution is most ' +
              'appropriate for modeling the number of ' +
              'working light strings?',

              'Binomial distribution',

              [

                'Bernoulli distribution',

                'Normal distribution',

                'Poisson distribution'

              ],

              v => v,

              // Highest academic-question deduction.

              { penalty: 1000 }

            ),


            // QUESTION 2: Pack A probability.

            probability(

              qRnd,

              'What is the probability that Pack A will ' +
              'successfully provide at least four working ' +
              'light strings?',

              okA

            ),


            // QUESTION 3: Pack B probability.

            probability(

              qRnd,

              'What is the probability that Pack B will ' +
              'successfully provide at least four working ' +
              'light strings?',

              okB

            )

          ],


          // NEW CHANGE:
          // QUESTION 4: Final personal decision.
          // One participation point, regardless of choice.

          decision: {

            label:

              'Considering the reliability and cost of both ' +
              'packs, which purchasing strategy would you choose?',

            grading: 'participation',

            points: 1

          },


          options: [

            {

              id: 'A',

              label:

                'Pack A — Buy fewer but more reliable ' +
                'light strings.'

            },

            {

              id: 'B',

              label:

                'Pack B — Buy more but less reliable ' +
                'light strings, with one acting as a backup.'

            }

          ],


          // Original financial scoring retained.

          values: {

            A: -20 - L * (1 - okA),

            B: -(20 + d) - L * (1 - okB)

          },


          p: { pA, pB }

        };

      },


  
      // GAME 2: CONDITIONAL PROBABILITY
  

      function (rnd) {

        // Original randomized parameters retained.

        const pF = E.pick(rnd, [0.4, 0.5, 0.6]);

        const jF = E.pick(rnd, [0.02, 0.03, 0.04]);

        const jS = E.pick(rnd, [0.06, 0.08, 0.1]);

        const fee = E.pick(rnd, [3, 4, 5, 6]);

        const L = 50;

        const pS = +(1 - pF).toFixed(2);


        // NEW CHANGE:
        // Convert percentages to actual order counts.
        // There are exactly 100 orders.

        const fast = Math.round(pF * 100);

        const slow = 100 - fast;

        const fastLate = Math.round(jF * 100);

        const slowLate = Math.round(jS * 100);


        // Original conditional probabilities retained.

        const lateF = jF / pF;

        const lateS = jS / pS;


        // NEW CHANGE:
        // Calculate expected shipping costs.

        const costF = fee + L * lateF;

        const costS = L * lateS;


        // Separate answer-choice randomization.

        const qRnd = E.rng(

          E.hash(

            'day1-shipping|' +

            [pF, jF, jS, fee].join('|')

          )

        );


        return {

          lesson: 'Conditional probability',

          title: 'FastShip or SlowPost?',


          // NEW CHANGE:
          // Present the story using 100 actual orders.

          what:

            'You are mailing a holiday gift and must choose ' +
            'between two shipping services. Imagine that a ' +
            'store shipped exactly 100 orders last December.',


          facts: [

            fast + ' orders were shipped through FastShip, ' +
            'and ' + fastLate + ' of those orders arrived late.',

            slow + ' orders were shipped through SlowPost, ' +
            'and ' + slowLate + ' of those orders arrived late.',

            'You pay $' + fee +
            ' upfront to ship your gift through FastShip.',

            'Shipping through SlowPost is free.',

            'If your gift arrives late, you must purchase ' +
            'a rush replacement costing $' + L + '.'

          ],


          // NEW CHANGE:
          // Formula hidden during gameplay.

          hint: '',


          postSubmissionHint:

            'Conditional probability: ' +
            'P(A | B) = P(A AND B) / P(B). ' +

            'For FastShip, P(late | FastShip) = ' +
            fastLate + ' / ' + fast + ' = ' +
            lateF.toFixed(4) + '. ' +

            'For SlowPost, P(late | SlowPost) = ' +
            slowLate + ' / ' + slow + ' = ' +
            lateS.toFixed(4) + '. ' +

            'Expected cost = Shipping fee + Replacement cost ' +
            '× Probability of late delivery. ' +

            'Expected cost of FastShip = $' +
            fee + ' + $' + L + ' × (' +
            fastLate + ' / ' + fast + ') = $' +
            costF.toFixed(2) + '. ' +

            'Expected cost of SlowPost = $0 + $' +
            L + ' × (' + slowLate + ' / ' + slow +
            ') = $' + costS.toFixed(2) + '. ' +

            'The shipping service with the lower expected ' +
            'cost is the financially better choice.',


          // OLD CODE:
          // asks: [
          //   {
          //     label: 'P(late | FastShip)',
          //     answer: lateF, tol: 0.01
          //   },
          //   {
          //     label: 'P(late | SlowPost)',
          //     answer: lateS, tol: 0.01
          //   }
          // ],


          // NEW CHANGE:
          // Four academic multiple-choice questions.

          asks: [

            // QUESTION 1: FastShip conditional probability.

            probability(

              qRnd,

              'Calculate the probability of late delivery ' +
              'through FastShip.',

              lateF

            ),


            // QUESTION 2: SlowPost conditional probability.

            probability(

              qRnd,

              'Calculate the probability of late delivery ' +
              'through SlowPost.',

              lateS

            ),


            // QUESTION 3: FastShip expected cost.

            cost(

              qRnd,

              'Calculate the expected cost of shipping ' +
              'your gift through FastShip.',

              costF,

              false

            ),


            // QUESTION 4: SlowPost expected cost.

            cost(

              qRnd,

              'Calculate the expected cost of shipping ' +
              'your gift through SlowPost.',

              costS,

              true

            )

          ],


          // NEW CHANGE:
          // QUESTION 5: Final financial decision.

          decision: {

            label:

              'Which shipping service would you choose ' +
              'to minimize your expected cost?',

            grading: 'correctness',

            correctOptions:

              Math.abs(costF - costS) < 1e-9

                ? ['F', 'S']

                : [costF < costS ? 'F' : 'S']

          },


          options: [

            {

              id: 'F',

              label: 'FastShip'

            },

            {

              id: 'S',

              label: 'SlowPost'

            }

          ],


          // Original financial scoring retained.

          values: {

            F: -costF,

            S: -costS

          },


          p: { pF, jF, jS }

        };

      },


  
      // GAME 3: BAYES' THEOREM
  

      function (rnd) {

        // Original randomized parameters retained.

        const pf = E.pick(rnd, [0.1, 0.15, 0.2, 0.25]);

        const sf = E.pick(rnd, [0.8, 0.9]);

        const sr = E.pick(rnd, [0.2, 0.3, 0.4]);

        const save = E.pick(rnd, [10, 15, 20]);

        const L = 40;


        // Total probability of a stock photo.

        const pStock =

          sf * pf +

          sr * (1 - pf);


        // Posterior probability of a fake charger.

        const post = sf * pf / pStock;


        // Expected net savings of the online purchase.

        const net = save - L * post;


        // Separate answer-choice randomization.

        const qRnd = E.rng(

          E.hash(

            'day1-charger|' +

            [pf, sf, sr, save].join('|')

          )

        );


        return {

          lesson: "Bayes' theorem",

          title: 'Is this charger fake?',


          what:

            'While shopping for the holidays, you find an ' +
            'online seller offering a phone charger at a ' +
            'lower price than the official store. You must ' +
            'decide whether the discount is worth the risk ' +
            'of purchasing a fake charger.',


          facts: [

            Math.round(pf * 100) +
            '% of charger listings on the website are fake.',

            'Fake charger listings use a stock photo ' +
            Math.round(sf * 100) +
            '% of the time.',

            'Genuine charger listings use a stock photo ' +
            Math.round(sr * 100) +
            '% of the time.',

            'The online listing you are considering uses ' +
            'a stock photo rather than an original photograph.',

            'Buying the charger online saves you $' +
            save + ' compared with the official store.',

            'If the charger is fake, it breaks and causes ' +
            'an additional financial loss of $' + L + '.'

          ],


          // NEW CHANGE:
          // Hide the formula during the round.

          hint: '',


          postSubmissionHint:

            'First, calculate the total probability that a ' +
            'listing uses a stock photo. ' +

            'P(stock photo) = P(stock photo | fake) × P(fake) ' +
            '+ P(stock photo | genuine) × P(genuine). ' +

            'P(stock photo) = (' + sf + ' × ' + pf +
            ') + (' + sr + ' × ' +
            (1 - pf).toFixed(2) + ') = ' +
            pStock.toFixed(4) + '. ' +

            "Next, apply Bayes' theorem. " +

            'P(fake | stock photo) = ' +
            'P(stock photo | fake) × P(fake) / P(stock photo). ' +

            'P(fake | stock photo) = (' +
            sf + ' × ' + pf + ') / ' +
            pStock.toFixed(4) + ' ≈ ' +
            post.toFixed(4) + '. ' +

            'Expected net savings = Discount − Financial loss ' +
            '× P(fake | stock photo). ' +

            'Expected net savings = $' + save +
            ' − $' + L + ' × ' +
            post.toFixed(4) + ' ≈ $' +
            net.toFixed(2) + '. ' +

            'A positive expected net savings favors the ' +
            'online purchase. A negative expected net savings ' +
            'favors buying from the official store.',


          // OLD CODE:
          // asks: [
          //   {
          //     label: 'P(a listing uses a stock photo)',
          //     answer: pStock, tol: 0.01
          //   },
          //   {
          //     label: 'P(fake | stock photo)',
          //     answer: post, tol: 0.01
          //   }
          // ],


          // NEW CHANGE:
          // Two academic multiple-choice questions.

          asks: [

            // QUESTION 1: Total probability.

            probability(

              qRnd,

              'What is the probability that an online ' +
              'charger listing uses a stock photo?',

              pStock

            ),


            // QUESTION 2: Bayes' theorem.

            probability(

              qRnd,

              'Given that the online listing uses a stock ' +
              'photo, what is the probability that the ' +
              'charger is fake?',

              post

            )

          ],


          // NEW CHANGE:
          // QUESTION 3: Final decision with Yes/No options.
          // No separate expected-value calculation question.

          decision: {

            label:

              'Based on the expected financial outcome, ' +
              'is buying the charger from the online seller ' +
              'worth the risk?',

            grading: 'correctness',

            correctOptions:

              Math.abs(net) < 1e-9

                ? ['C', 'O']

                : [net > 0 ? 'C' : 'O']

          },


          // OLD OPTIONS:
          // Buy the cheap listing.
          // Buy from the official store.


          // NEW OPTIONS:

          options: [

            {

              id: 'C',

              label: 'Yes'

            },

            {

              id: 'O',

              label: 'No'

            }

          ],


          // Original financial scoring retained.

          values: {

            C: net,

            O: 0

          },


          p: { pf, sf, sr }

        };

      }

    ]

  };

})(typeof globalThis !== 'undefined' ? globalThis : window);