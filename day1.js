// Day 1 (Dec 2): Holiday Shopping Day
// Binomial distribution, Conditional probability, Bayes' theorem.
//
// All students receive the same questions, numerical values,
// answer choices, and correct answers.

(function (root) {

  const E = root.Engine;

  // =========================================
  // MULTIPLE-CHOICE HELPER FUNCTION
  // =========================================

  function mcq(label, answers, correctIndex, format, extra) {

    const choices = answers.map((value, i) => ({
      id: String.fromCharCode(65 + i),
      label: format(value),
      value: typeof value === 'number' ? value : i + 1,
      correct: i === correctIndex
    }));

    const correct = choices[correctIndex];

    return Object.assign({
      label,
      type: 'multiple-choice',
      answer: correct.value,
      choices,
      correctChoice: correct.id,
      tol: 0
    }, extra || {});

  }

  // Format probability answers to four decimal places.

  const probability = v => v.toFixed(4);

  // Format monetary answers to two decimal places.

  const money = v => '$' + v.toFixed(2);


  // =========================================
  // DAY 1: HOLIDAY SHOPPING DAY
  // =========================================

  root.GAMES[1] = {

    name: 'Dec 2 · Holiday Shopping Day',

    intro:
      'Three holiday shopping decisions await you today. ' +
      'Answer the multiple-choice questions before making ' +
      'your final decision. Use your probability knowledge ' +
      'to make informed financial choices.',

    rounds: [

      // =========================================
      // GAME 1: BINOMIAL DISTRIBUTION
      // =========================================

      function (rnd) {

        // OLD CODE: Randomized parameters.
        //
        // const pA = E.pick(rnd, [0.9, 0.92, 0.95]);
        // const pB = E.pick(rnd, [0.8, 0.85, 0.88]);
        // const d = E.pick(rnd, [2, 4, 6, 8, 10]);

        // Fixed parameters for every student.

        const pA = 0.95;
        const pB = 0.85;
        const d = 10;
        const L = 50;

        // Probability calculations.

        const okA = Math.pow(pA, 4);

        const okB =
          E.binom(5, 4, pB) +
          E.binom(5, 5, pB);

        return {

          lesson: 'Binomial distribution',

          title: 'Which pack of tree lights?',

          what:
            'You are decorating your Christmas tree and need ' +
            'at least four working light strings. You find two ' +
            'different packs at the store. Consider the ' +
            'following information before making your decision.',

          // GIVEN INFORMATION

          facts: [

            'Pack A contains 4 light strings and costs $20. ' +
            'Each string has a probability of 0.95 of ' +
            'working successfully.',

            'Pack B contains 5 light strings and costs $30. ' +
            'Each string has a probability of 0.85 of ' +
            'working successfully.',

            'Each light string works or fails independently ' +
            'of the others.',

            'If fewer than four light strings work, you must ' +
            'return to the store. The additional trip and ' +
            'replacement purchase cost $50.'

          ],

          // No hints while the game is open.

          hint: '',


          // =========================================
          // DETAILED SOLUTION — AFTER GAME CLOSES
          // =========================================

          postSubmissionHint:

            'This problem follows a binomial distribution ' +
            'because there is a fixed number of independent ' +
            'trials, two possible outcomes per trial, and a ' +
            'constant probability of success within each pack. ' +

            'P(X = k) = C(n, k) × p^k × (1 − p)^(n − k). ' +

            'For Pack A, all four strings must work. ' +

            'P(X = 4) = 0.95^4 = ' +
            okA.toFixed(4) + '. ' +

            'For Pack B, either four or five strings must work. ' +

            'P(X ≥ 4) = P(X = 4) + P(X = 5). ' +

            'P(X ≥ 4) = 5 × 0.85^4 × 0.15 + 0.85^5 = ' +
            okB.toFixed(4) + '. ' +

            'Expected cost = Purchase price + $50 × ' +
            'P(fewer than four strings work). ' +

            'Pack A expected cost = $20 + $50 × (1 − ' +
            okA.toFixed(4) + ') ≈ $' +
            (20 + L * (1 - okA)).toFixed(2) + '. ' +

            'Pack B expected cost = $30 + $50 × (1 − ' +
            okB.toFixed(4) + ') ≈ $' +
            (20 + d + L * (1 - okB)).toFixed(2) + '. ' +

            'Pack A has the lower expected cost and is therefore ' +
            'the best financial choice, although Pack B has a ' +
            'higher probability of providing four working strings.',


          // =========================================
          // ACADEMIC QUESTIONS
          // =========================================

          asks: [

            // QUESTION 1
            // Correct answer: B. Binomial distribution.
            // Incorrect answer deduction: H$1,000.

            mcq(

              'Which probability distribution is most ' +
              'appropriate for modeling the number of ' +
              'working light strings?',

              [
                'Bernoulli distribution',
                'Binomial distribution',
                'Normal distribution',
                'Poisson distribution'
              ],

              1,

              v => v,

              { penalty: 1000 }

            ),


            // QUESTION 2
            // Correct answer: A. 0.8145.

            mcq(

              'What is the probability that Pack A will ' +
              'successfully provide at least four working ' +
              'light strings?',

              [
                Number(okA.toFixed(4)),
                0.8625,
                0.8514,
                0.8451
              ],

              0,

              probability

            ),


            // QUESTION 3
            // Correct answer: C. 0.8352.

            mcq(

              'What is the probability that Pack B will ' +
              'successfully provide at least four working ' +
              'light strings?',

              [
                0.8125,
                0.8145,
                Number(okB.toFixed(4)),
                0.8253
              ],

              2,

              probability

            )

          ],


          // =========================================
          // QUESTION 4: FINAL PERSONAL DECISION
          // =========================================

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
                'Pack B — Buy more but less reliable light ' +
                'strings, with one acting as a backup.'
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


      // =========================================
      // GAME 2: CONDITIONAL PROBABILITY
      // =========================================

      function (rnd) {

        // OLD CODE: Randomized parameters.
        //
        // const pF = E.pick(rnd, [0.4, 0.5, 0.6]);
        // const jF = E.pick(rnd, [0.02, 0.03, 0.04]);
        // const jS = E.pick(rnd, [0.06, 0.08, 0.1]);
        // const fee = E.pick(rnd, [3, 4, 5, 6]);

        // Fixed parameters for every student.

        const pF = 0.40;
        const jF = 0.03;
        const jS = 0.08;
        const fee = 6;
        const L = 50;
        const pS = 0.60;

        // Total order counts.

        const fast = 40;
        const slow = 60;

        const fastLate = 3;
        const slowLate = 8;

        // Conditional probabilities.

        const lateF = fastLate / fast;
        const lateS = slowLate / slow;

        // Expected shipping costs.

        const costF = fee + L * lateF;
        const costS = L * lateS;

        return {

          lesson: 'Conditional probability',

          title: 'FastShip or SlowPost?',

          what:
            'You are mailing a holiday gift and must choose ' +
            'between two shipping services. Imagine that a ' +
            'store shipped exactly 100 orders last December.',


          // GIVEN INFORMATION

          facts: [

            '40 orders were shipped through FastShip, ' +
            'and 3 of those orders arrived late.',

            '60 orders were shipped through SlowPost, ' +
            'and 8 of those orders arrived late.',

            'You pay $6 upfront to ship your gift ' +
            'through FastShip.',

            'Shipping through SlowPost is free.',

            'If your gift arrives late, you must purchase ' +
            'a rush replacement costing $50.'

          ],

          // No hints while the game is open.

          hint: '',


          // =========================================
          // DETAILED SOLUTION — AFTER GAME CLOSES
          // =========================================

          postSubmissionHint:

            'Conditional probability is calculated as ' +
            'P(A | B) = P(A AND B) / P(B). ' +

            'For FastShip, P(late | FastShip) = ' +
            '3 / 40 = ' + lateF.toFixed(4) + '. ' +

            'For SlowPost, P(late | SlowPost) = ' +
            '8 / 60 = ' + lateS.toFixed(4) + '. ' +

            'Expected cost = Shipping fee + Replacement cost ' +
            '× Probability of late delivery. ' +

            'Expected cost of FastShip = $6 + $50 × ' +
            '(3 / 40) = $' + costF.toFixed(2) + '. ' +

            'Expected cost of SlowPost = $0 + $50 × ' +
            '(8 / 60) = $' + costS.toFixed(2) + '. ' +

            'SlowPost is the financially better choice ' +
            'because it has a lower expected shipping cost.',


          // =========================================
          // ACADEMIC QUESTIONS
          // =========================================

          asks: [

            // QUESTION 1
            // Correct answer: A. 0.0750.

            mcq(

              'Calculate the probability of late delivery ' +
              'through FastShip.',

              [
                Number(lateF.toFixed(4)),
                0.7500,
                0.0570,
                0.5700
              ],

              0,

              probability

            ),


            // QUESTION 2
            // Correct answer: B. 0.1333.

            mcq(

              'Calculate the probability of late delivery ' +
              'through SlowPost.',

              [
                0.3300,
                Number(lateS.toFixed(4)),
                0.0330,
                0.0133
              ],

              1,

              probability

            ),


            // QUESTION 3
            // Correct answer: B. $9.75.

            mcq(

              'Calculate the expected cost of shipping ' +
              'your gift through FastShip.',

              [
                9.00,
                Number(costF.toFixed(2)),
                10.75,
                1.75
              ],

              1,

              money,

              { kind: 'num' }

            ),


            // QUESTION 4
            // Correct answer: B. $6.67.

            mcq(

              'Calculate the expected cost of shipping ' +
              'your gift through SlowPost.',

              [
                0.00,
                Number(costS.toFixed(2)),
                7.50,
                1.00
              ],

              1,

              money,

              { kind: 'num' }

            )

          ],


          // =========================================
          // QUESTION 5: FINAL FINANCIAL DECISION
          // =========================================

          decision: {

            label:
              'Which shipping service would you choose ' +
              'to minimize your expected cost?',

            grading: 'correctness',

            correctOptions: ['S']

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


      // =========================================
      // GAME 3: BAYES' THEOREM
      // =========================================

      function (rnd) {

        // OLD CODE: Randomized parameters.
        //
        // const pf = E.pick(rnd, [0.1, 0.15, 0.2, 0.25]);
        // const sf = E.pick(rnd, [0.8, 0.9]);
        // const sr = E.pick(rnd, [0.2, 0.3, 0.4]);
        // const save = E.pick(rnd, [10, 15, 20]);

        // Fixed parameters for every student.

        const pf = 0.10;
        const sf = 0.90;
        const sr = 0.40;
        const save = 15;
        const L = 40;

        // Total probability of a stock photo.

        const pStock =
          sf * pf +
          sr * (1 - pf);

        // Posterior probability of a fake charger.

        const post = sf * pf / pStock;

        // Expected net savings.

        const net = save - L * post;

        return {

          lesson: "Bayes' theorem",

          title: 'Is this charger fake?',

          what:
            'While shopping for the holidays, you find an ' +
            'online seller offering a phone charger at a ' +
            'lower price than the official store. You must ' +
            'decide whether the discount is worth the risk ' +
            'of purchasing a fake charger.',


          // GIVEN INFORMATION

          facts: [

            '10% of charger listings on the website ' +
            'are fake.',

            'Fake charger listings use a stock photo ' +
            '90% of the time.',

            'Genuine charger listings use a stock photo ' +
            '40% of the time.',

            'The online listing you are considering uses ' +
            'a stock photo rather than an original photograph.',

            'Buying the charger online saves you $15 ' +
            'compared with the official store.',

            'If the charger is fake, it breaks and causes ' +
            'an additional financial loss of $40.'

          ],

          // No hints while the game is open.

          hint: '',


          // =========================================
          // DETAILED SOLUTION — AFTER GAME CLOSES
          // =========================================

          postSubmissionHint:

            'First, calculate the total probability that ' +
            'a listing uses a stock photo. ' +

            'P(stock photo) = P(stock photo | fake) × P(fake) ' +
            '+ P(stock photo | genuine) × P(genuine). ' +

            'P(stock photo) = (0.90 × 0.10) + ' +
            '(0.40 × 0.90) = ' +
            pStock.toFixed(4) + '. ' +

            "Next, apply Bayes' theorem. " +

            'P(fake | stock photo) = ' +
            'P(stock photo | fake) × P(fake) / P(stock photo). ' +

            'P(fake | stock photo) = (0.90 × 0.10) / 0.45 = ' +
            post.toFixed(4) + '. ' +

            'Expected net savings = Discount − Financial loss ' +
            '× P(fake | stock photo). ' +

            'Expected net savings = $15 − $40 × 0.20 = $' +
            net.toFixed(2) + '. ' +

            'Since the expected net savings are positive, ' +
            'buying online is the financially better choice ' +
            'under the assumptions of this game.',


          // =========================================
          // ACADEMIC QUESTIONS
          // =========================================

          asks: [

            // QUESTION 1
            // Correct answer: C. 0.4500.

            mcq(

              'What is the probability that an online ' +
              'charger listing uses a stock photo?',

              [
                0.4000,
                0.5400,
                Number(pStock.toFixed(4)),
                0.4900
              ],

              2,

              probability

            ),


            // QUESTION 2
            // Correct answer: A. 0.2000.

            mcq(

              'Given that the online listing uses a stock ' +
              'photo, what is the probability that the ' +
              'charger is fake?',

              [
                Number(post.toFixed(4)),
                0.0900,
                0.4500,
                0.2500
              ],

              0,

              probability

            )

          ],


          // =========================================
          // QUESTION 3: FINAL FINANCIAL DECISION
          // =========================================

          decision: {

            label:
              'Based on the expected financial outcome, ' +
              'is buying the charger from the online seller ' +
              'worth the risk?',

            grading: 'correctness',

            correctOptions: ['C']

          },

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