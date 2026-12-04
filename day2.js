// Day 2 (Dec 4): New Year Celebration
// Normal, Poisson, Geometric and Exponential distributions.
//
// Same questions for everyone.
// Academic marks: 50 total.
//
// Starting balance: H$1,000,000.
// Correct answers: no deduction.
// Incorrect Q1: H$1,000 deduction.
// Incorrect Q2: H$500 deduction.
// Incorrect Q3: H$500 deduction.
// Distribution matching: H$1,000 deduction.
// Incorrect final decision: H$500 deduction.

(function (root) {

  const E = root.Engine;

  // =========================================
  // MULTIPLE-CHOICE HELPER
  // =========================================

  function mcq(
    label,
    answers,
    correctIndex,
    format,
    extra
  ) {

    const choices = answers.map((value, i) => ({
      id: String.fromCharCode(65 + i),
      label: format(value),
      value: typeof value === 'number'
        ? value
        : i + 1,
      correct: i === correctIndex
    }));

    const correct = choices[correctIndex];

    return Object.assign({

      label,

      type: 'multiple-choice',

      answer: correct.value,

      choices,

      correctChoice: correct.id,

      tol: 0,

      points: 5,

      penalty: 500

    }, extra || {});
  }

  const probability = v => v.toFixed(4);
  const percentage = v => v.toFixed(1) + '%';
  const money = v => '$' + v.toFixed(2);

  // =========================================
  // DAY 2: NEW YEAR CELEBRATION
  // =========================================

  root.GAMES[2] = {

    name: 'Dec 4 · New Year Celebration',

    intro:
      'Get ready for three exciting New Year challenges! ' +
      'You start with H$1,000,000. ' +
      'Use your probability knowledge to protect your balance. ' +
      'Correct answers maintain your balance. ' +
      'Incorrect and unanswered questions result in deductions.',

    rounds: [

      // =====================================
      // GAME 1: COUNTDOWN TO MIDNIGHT
      // Normal distribution
      // Academic marks: 17
      // Maximum deduction: H$2,500
      // =====================================

      function (rnd) {

        const arrivalMean = 0;
        const arrivalSD = 30;

        const spendingMean = 60;
        const spendingSD = 15;

        const durationMean = 4;
        const durationSD = 0.5;

        const arrivalProbability =
          E.Phi(1) - E.Phi(-1);

        const spendingProbability =
          1 - E.Phi(
            (75 - spendingMean) / spendingSD
          );

        const cutoff =
          durationMean + 1.96 * durationSD;

        const reward = 40;
        const guaranteed = 20;

        const expectedReward =
          reward * arrivalProbability;

        return {

          lesson: 'Normal distribution',

          title: 'Countdown to Midnight',

          what:
            'You are preparing for a New Year celebration. ' +
            'Use the information about arrival times, spending ' +
            'and celebration duration to make an informed ' +
            'financial decision.',

          facts: [

            'Students arrive at an average of 9:00 PM. ' +
            'Arrival times are normally distributed with ' +
            'a standard deviation of 30 minutes.',

            'New Year spending is normally distributed with ' +
            'a mean of $60 and a standard deviation of $15.',

            'Celebration durations are normally distributed ' +
            'with a mean of 4 hours and a standard deviation ' +
            'of 0.5 hour.',

            'For your final decision, the party organizer ' +
            'offers you $40 if a randomly selected guest ' +
            'arrives between 8:30 PM and 9:30 PM, ' +
            'and $0 otherwise.',

            'Alternatively, you can accept a guaranteed $20.'

          ],

          hint: '',

          // =================================
          // DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — PARTY ARRIVAL TIMES. ' +

            'Step 1: Identify the mean and standard deviation. ' +
            'The mean is 9:00 PM and the standard deviation ' +
            'is 30 minutes. ' +

            'Step 2: Convert the arrival times to z-scores. ' +
            'For 8:30 PM: z = −30 / 30 = −1. ' +
            'For 9:30 PM: z = 30 / 30 = 1. ' +

            'Step 3: Find the probability between these z-scores. ' +
            'P(−1 ≤ Z ≤ 1) = Φ(1) − Φ(−1). ' +
            'Using unrounded normal probabilities, ' +
            'P(−1 ≤ Z ≤ 1) ≈ 0.6827. ' +

            'Multiply by 100 to obtain 68.27%, ' +
            'which rounds to 68.3%. ' +

            'Correct answer: C — 68.3%. ' +
            'Incorrect or unanswered: H$1,000 deduction. ' +

            'QUESTION 2 — NEW YEAR SPENDING. ' +

            'Step 1: Use the standard normal transformation. ' +
            'z = (X − μ) / σ. ' +

            'Step 2: Substitute the given values. ' +
            'z = (75 − 60) / 15 = 1. ' +

            'Step 3: Find the upper-tail probability. ' +
            'P(X > 75) = P(Z > 1). ' +
            'P(Z > 1) = 1 − Φ(1). ' +
            'P(Z > 1) = 1 − 0.8413 = 0.1587. ' +

            'Correct answer: A — 0.1587. ' +
            'Incorrect or unanswered: H$500 deduction. ' +

            'QUESTION 3 — FIND THE CUTOFF. ' +

            'Step 1: The top 2.5% corresponds to the ' +
            '97.5th percentile of the normal distribution. ' +

            'Step 2: The corresponding z-score is 1.96. ' +

            'Step 3: Rearrange the z-score formula. ' +
            'X = μ + zσ. ' +
            'X = 4 + (1.96 × 0.5). ' +
            'X = ' + cutoff.toFixed(2) + ' hours. ' +

            'The closest answer is 5.0 hours. ' +

            'Correct answer: C — 5.0 hours. ' +
            'Incorrect or unanswered: H$500 deduction. ' +

            'QUESTION 4 — FINAL FINANCIAL DECISION. ' +

            'Expected reward = Reward × Probability of success. ' +
            'Expected reward = $40 × ' +
            arrivalProbability.toFixed(4) + '. ' +

            'Expected reward ≈ ' +
            money(expectedReward) + '. ' +

            'The guaranteed reward is $20.00. ' +

            'Since ' + money(expectedReward) +
            ' is greater than $20.00, the conditional ' +
            'arrival-time reward has the higher expected value. ' +

            'Incorrect or unanswered decision: H$500 deduction. ' +
            'Correct answers maintain your balance.',

          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Incorrect: H$1,000

            mcq(

              'Students arrive at a New Year party at an ' +
              'average of 9:00 PM, with arrival times normally ' +
              'distributed with a standard deviation of ' +
              '30 minutes. What percentage arrive between ' +
              '8:30 PM and 9:30 PM?',

              [34.1, 50.0, 68.3, 95.4],

              2,

              percentage,

              {
                points: 5,
                penalty: 1000
              }

            ),

            // Q2: 5 marks
            // Incorrect: H$500

            mcq(

              'The amount students spend on New Year’s Eve ' +
              'is normally distributed with a mean of $60 ' +
              'and a standard deviation of $15. What is the ' +
              'probability that a randomly selected student ' +
              'spends more than $75?',

              [
                Number(spendingProbability.toFixed(4)),
                0.3413,
                0.6827,
                0.8413
              ],

              0,

              probability,

              {
                points: 5,
                penalty: 500
              }

            ),

            // Q3: 5 marks
            // Incorrect: H$500

            mcq(

              'New Year celebration times are normally ' +
              'distributed with a mean of 4 hours and a ' +
              'standard deviation of 0.5 hour. A celebration ' +
              'lasting longer than what time would place ' +
              'it in approximately the top 2.5%?',

              [4.0, 4.5, 5.0, 5.5],

              2,

              v => v.toFixed(1) + ' hours',

              {
                points: 5,
                penalty: 500
              }

            )

          ],

          // =================================
          // FINAL DECISION
          // Academic marks: 2
          // Incorrect: H$500
          // =================================

          decision: {

            label:
              'Which reward option has the higher ' +
              'expected monetary value?',

            grading: 'correctness',

            correctOptions: ['R'],

            points: 2

          },

          options: [

            {
              id: 'R',

              label:
                'Accept the $40 reward if the guest arrives ' +
                'between 8:30 PM and 9:30 PM.'
            },

            {
              id: 'G',

              label:
                'Accept the guaranteed $20 reward.'
            }

          ],

          values: {

            R: expectedReward,

            G: guaranteed

          },

          p: {

            arrivalMean,
            arrivalSD,
            spendingMean,
            spendingSD,
            durationMean,
            durationSD

          }

        };

      },

      // =====================================
      // GAME 2: MIDNIGHT MADNESS
      // Poisson and Geometric distributions
      // Academic marks: 17
      // Maximum deduction: H$2,500
      // =====================================

      function (rnd) {

        const lambda = 4;

        const prizeProbability = 0.20;

        const exactlyTwo =
          E.pois(2, lambda);

        const zeroFireworks =
          E.pois(0, lambda);

        const fourthBalloon =
          Math.pow(1 - prizeProbability, 3) *
          prizeProbability;

        const prizeReward = 100;

        const guaranteed = 5;

        const expectedReward =
          prizeReward * fourthBalloon;

        return {

          lesson:
            'Poisson and Geometric distributions',

          title: 'Midnight Madness',

          what:
            'Midnight has arrived! Fireworks light up the sky ' +
            'while students participate in a prize balloon ' +
            'challenge. Use probability to evaluate the events ' +
            'and choose the better reward.',

          facts: [

            'Fireworks are launched at an average rate ' +
            'of 4 per minute.',

            'The number of fireworks launched during a ' +
            'fixed time interval follows a Poisson distribution.',

            '20% of the balloons at the celebration ' +
            'contain a prize.',

            'Each balloon selection is independent, with ' +
            'the same probability of finding a prize.',

            'For your final decision, you can earn $100 ' +
            'if your first prize is found on exactly the ' +
            'fourth balloon, and $0 otherwise.',

            'Alternatively, you can accept a guaranteed $5.'

          ],

          hint: '',

          // =================================
          // DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — FIREWORKS IN THE SKY. ' +

            'Step 1: Identify the probability distribution. ' +
            'The Poisson distribution models the number ' +
            'of events occurring within a fixed interval. ' +

            'The probability formula is ' +
            'P(X = k) = e^(−λ) × λ^k / k!. ' +

            'Step 2: Identify the parameters. ' +
            'Here, λ = 4 and k = 2. ' +

            'Step 3: Substitute into the formula. ' +
            'P(X = 2) = e^(−4) × 4² / 2!. ' +
            'P(X = 2) = 0.0183156 × 16 / 2. ' +
            'P(X = 2) = ' + exactlyTwo.toFixed(4) + '. ' +

            'Correct answer: B — 0.1465. ' +
            'Incorrect or unanswered: H$1,000 deduction. ' +

            'QUESTION 2 — A QUIET MINUTE. ' +

            'Step 1: No fireworks means k = 0. ' +

            'Step 2: Apply the Poisson formula. ' +
            'P(X = 0) = e^(−4) × 4⁰ / 0!. ' +

            'Since 4⁰ = 1 and 0! = 1, ' +
            'the formula simplifies to e^(−4). ' +

            'P(X = 0) = ' +
            zeroFireworks.toFixed(4) + '. ' +

            'Correct answer: A — 0.0183. ' +
            'Incorrect or unanswered: H$500 deduction. ' +

            'QUESTION 3 — FIND THE GOLD BALLOON. ' +

            'Step 1: Identify the geometric distribution. ' +
            'The geometric distribution models the number ' +
            'of independent trials until the first success. ' +

            'P(X = k) = (1 − p)^(k − 1) × p. ' +

            'Step 2: Identify the probability of success. ' +
            'p = 0.20 and 1 − p = 0.80. ' +

            'Step 3: The first three balloons must contain ' +
            'no prize, and the fourth must contain a prize. ' +

            'P(X = 4) = (0.8)³ × 0.2. ' +
            'P(X = 4) = 0.512 × 0.2. ' +
            'P(X = 4) = ' +
            fourthBalloon.toFixed(4) + '. ' +

            'Correct answer: B — 0.1024. ' +
            'Incorrect or unanswered: H$500 deduction. ' +

            'QUESTION 4 — FINAL FINANCIAL DECISION. ' +

            'Expected reward = $100 × 0.1024. ' +
            'Expected reward = ' +
            money(expectedReward) + '. ' +

            'The guaranteed alternative gives you $5.00. ' +

            'Since $10.24 is greater than $5.00, the ' +
            'conditional balloon reward is the better ' +
            'financial choice in terms of expected value. ' +

            'Incorrect or unanswered decision: H$500 deduction. ' +
            'Correct answers maintain your balance.',

          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Incorrect: H$1,000

            mcq(

              'During the first few minutes after midnight, ' +
              'an average of 4 fireworks are launched per ' +
              'minute. Assuming a Poisson model, what is ' +
              'the probability of observing exactly 2 ' +
              'fireworks in one minute?',

              [
                0.0733,
                Number(exactlyTwo.toFixed(4)),
                0.2381,
                0.4000
              ],

              1,

              probability,

              {
                points: 5,
                penalty: 1000
              }

            ),

            // Q2: 5 marks
            // Incorrect: H$500

            mcq(

              'Using the same rate of 4 fireworks per ' +
              'minute, what is the probability that no ' +
              'fireworks are launched during a particular ' +
              'minute?',

              [
                Number(zeroFireworks.toFixed(4)),
                0.0733,
                0.1465,
                0.2500
              ],

              0,

              probability,

              {
                points: 5,
                penalty: 500
              }

            ),

            // Q3: 5 marks
            // Incorrect: H$500

            mcq(

              'At a New Year celebration, 20% of balloons ' +
              'contain a prize. Students select balloons ' +
              'independently. What is the probability ' +
              'that the first prize is found on the ' +
              'fourth balloon?',

              [
                0.0819,
                Number(fourthBalloon.toFixed(4)),
                0.2000,
                0.4096
              ],

              1,

              probability,

              {
                points: 5,
                penalty: 500
              }

            )

          ],

          // =================================
          // FINAL DECISION
          // Academic marks: 2
          // Incorrect: H$500
          // =================================

          decision: {

            label:
              'Which reward option has the higher ' +
              'expected monetary value?',

            grading: 'correctness',

            correctOptions: ['B'],

            points: 2

          },

          options: [

            {
              id: 'B',

              label:
                'Accept the $100 reward if the first prize ' +
                'is found on exactly the fourth balloon.'
            },

            {
              id: 'G',

              label:
                'Accept the guaranteed $5 reward.'
            }

          ],

          values: {

            B: expectedReward,

            G: guaranteed

          },

          p: {

            lambda,
            prizeProbability

          }

        };

      },

      // =====================================
      // GAME 3: HAPPY NEW YEAR!
      // Exponential and distribution matching
      // Academic marks: 16
      // Maximum deduction: H$3,000
      // =====================================

      function (rnd) {

        const lambda = 2;

        const moreThanOne =
          Math.exp(-lambda * 1);

        const withinThirty =
          1 - Math.exp(-lambda * 0.5);

        const reward = 30;

        const guaranteed = 10;

        const expectedReward =
          reward * withinThirty;

        return {

          lesson:
            'Exponential distribution and distribution identification',

          title: 'Happy New Year!',

          what:
            'It is officially the New Year! Messages are ' +
            'arriving, fireworks are continuing and the ' +
            'party games are in full swing. Complete the ' +
            'final probability challenge and make your ' +
            'last financial decision.',

          facts: [

            'After midnight, New Year messages arrive at ' +
            'an average rate of 2 messages per minute.',

            'Assume the waiting time between messages ' +
            'follows an exponential distribution.',

            'Scenario A: Number of fireworks observed in ' +
            '5 minutes, assuming a constant Poisson rate.',

            'Scenario B: Number of party games played ' +
            'until the first win, assuming independent games ' +
            'with the same probability of winning.',

            'Scenario C: Time until the next firework, ' +
            'assuming fireworks follow a Poisson process.',

            'Scenario D: Amount people spend on New Year’s ' +
            'Eve, assuming spending follows a symmetric, ' +
            'normal distribution.',

            'For your final decision, you can earn $30 ' +
            'if the next message arrives within 30 seconds, ' +
            'and $0 otherwise.',

            'Alternatively, you can accept a guaranteed $10.'

          ],

          hint: '',

          // =================================
          // DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — WAITING FOR A NEW YEAR TEXT. ' +

            'Step 1: Identify the exponential distribution. ' +
            'The exponential distribution models waiting ' +
            'times between events in a Poisson process. ' +

            'The survival probability formula is ' +
            'P(T > t) = e^(−λt). ' +

            'Step 2: Identify the parameters. ' +
            'The arrival rate is λ = 2 messages per minute ' +
            'and the waiting time is t = 1 minute. ' +

            'Step 3: Substitute into the formula. ' +
            'P(T > 1) = e^(−2 × 1). ' +
            'P(T > 1) = e^(−2). ' +
            'P(T > 1) = ' +
            moreThanOne.toFixed(4) + '. ' +

            'Correct answer: A — 0.1353. ' +
            'Incorrect or unanswered: H$1,000 deduction. ' +

            'QUESTION 2 — BEAT THE CLOCK. ' +

            'Step 1: Convert seconds into minutes. ' +
            '30 / 60 = 0.5 minute. ' +

            'Step 2: Apply the cumulative distribution formula. ' +
            'P(T ≤ t) = 1 − e^(−λt). ' +

            'Step 3: Substitute the given values. ' +
            'P(T ≤ 0.5) = 1 − e^(−2 × 0.5). ' +
            'P(T ≤ 0.5) = 1 − e^(−1). ' +
            'P(T ≤ 0.5) = 1 − 0.3679. ' +
            'P(T ≤ 0.5) = ' +
            withinThirty.toFixed(4) + '. ' +

            'Correct answer: C — 0.6321. ' +
            'Incorrect or unanswered: H$500 deduction. ' +

            'QUESTION 3 — WHICH DISTRIBUTION? ' +

            'Scenario A: Poisson distribution. ' +
            'The Poisson distribution counts the number ' +
            'of events occurring in a fixed time interval. ' +

            'Scenario B: Geometric distribution. ' +
            'The geometric distribution counts the number ' +
            'of independent trials until the first success. ' +

            'Scenario C: Exponential distribution. ' +
            'The exponential distribution models waiting ' +
            'time until the next event in a Poisson process. ' +

            'Scenario D: Normal distribution. ' +
            'The scenario assumes that spending follows ' +
            'a continuous normal probability model. ' +

            'Correct answer: B — A: Poisson, B: Geometric, ' +
            'C: Exponential, D: Normal. ' +

            'Incorrect or unanswered: H$1,000 deduction. ' +

            'QUESTION 4 — FINAL FINANCIAL DECISION. ' +

            'Expected reward = $30 × P(T ≤ 0.5). ' +
            'Expected reward = $30 × ' +
            withinThirty.toFixed(4) + '. ' +

            'Expected reward ≈ ' +
            money(expectedReward) + '. ' +

            'The guaranteed alternative gives you $10.00. ' +

            'Since ' + money(expectedReward) +
            ' is greater than $10.00, the conditional ' +
            'message reward has the higher expected value. ' +

            'Incorrect or unanswered decision: H$500 deduction. ' +
            'Correct answers maintain your balance.',

          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Incorrect: H$1,000

            mcq(

              'After midnight, New Year messages arrive at ' +
              'an average rate of 2 messages per minute. ' +
              'Assume the waiting time follows an exponential ' +
              'distribution. What is the probability of ' +
              'waiting more than one minute for the ' +
              'next message?',

              [
                Number(moreThanOne.toFixed(4)),
                0.2707,
                0.5000,
                0.8647
              ],

              0,

              probability,

              {
                points: 5,
                penalty: 1000
              }

            ),

            // Q2: 5 marks
            // Incorrect: H$500

            mcq(

              'At the same rate of 2 messages per minute, ' +
              'what is the probability that the next message ' +
              'arrives within 30 seconds?',

              [
                0.3679,
                0.5000,
                Number(withinThirty.toFixed(4)),
                0.8647
              ],

              2,

              probability,

              {
                points: 5,
                penalty: 500
              }

            ),

            // Q3: 5 marks
            // Incorrect: H$1,000

            mcq(

              'Final speed challenge! Which option ' +
              'correctly matches all four scenarios ' +
              '(A, B, C and D) with their corresponding ' +
              'probability distributions?',

              [

                'A: Normal | B: Poisson | ' +
                'C: Geometric | D: Exponential',

                'A: Poisson | B: Geometric | ' +
                'C: Exponential | D: Normal',

                'A: Geometric | B: Exponential | ' +
                'C: Normal | D: Poisson',

                'A: Exponential | B: Normal | ' +
                'C: Poisson | D: Geometric'

              ],

              1,

              v => v,

              {
                points: 5,
                penalty: 1000
              }

            )

          ],

          // =================================
          // FINAL DECISION
          // Academic marks: 1
          // Incorrect: H$500
          // =================================

          decision: {

            label:
              'Which reward option has the higher ' +
              'expected monetary value?',

            grading: 'correctness',

            correctOptions: ['R'],

            points: 1

          },

          options: [

            {
              id: 'R',

              label:
                'Accept the $30 reward if the next ' +
                'message arrives within 30 seconds.'
            },

            {
              id: 'G',

              label:
                'Accept the guaranteed $10 reward.'
            }

          ],

          values: {

            R: expectedReward,

            G: guaranteed

          },

          p: {

            lambda

          }

        };

      }

    ]

  };

})(
  typeof globalThis !== 'undefined'
    ? globalThis
    : window
);