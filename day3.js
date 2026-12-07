// Day 3 (Dec 7): New Year's Resolutions
//
// Expected value, variance, standard deviation,
// covariance, correlation, Chebyshev's inequality,
// Law of Large Numbers, Central Limit Theorem,
// standard error and sampling distributions.
//
// Same questions for all students.
// Academic marks: 50 total.
// Correct answers: no bonus and no deduction.

(function (root) {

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


  // =========================================
  // FINAL QUESTION HELPER
  // =========================================
  //
  // The fourth question uses the existing
  // final-decision interface.
  //
  // Internal values identify the correct choice.
  // They are not actual monetary rewards.

  function finalQuestion(
    label,
    answers,
    correctIndex,
    points
  ) {

    const options = answers.map((answer, i) => ({

      id: String.fromCharCode(65 + i),

      label:
        String.fromCharCode(65 + i) +
        '. ' + answer

    }));

    const correctId = options[correctIndex].id;

    const values = {};

    options.forEach(o => {

      values[o.id] =
        o.id === correctId ? 2 : 0;

    });

    return {

      decision: {

        label,

        grading: 'correctness',

        correctOptions: [correctId],

        points,

        penalty: 500

      },

      options,

      values

    };

  }


  // =========================================
  // DAY 3
  // =========================================

  root.GAMES[3] = {

    name: 'Dec 7 · New Year’s Resolutions',

    intro:

      'Will your New Year’s resolutions actually last? ' +

      'Join Ava, Leo and Noah as they explore probability ' +

      'and statistics through exercise, sleep and daily habits. ' +

      'You begin with H$1,000,000. ' +

      'Correct answers maintain your balance, while ' +

      'incorrect or unanswered questions deduct money.',

    rounds: [


      // =====================================
      // GAME 1: A FRESH START
      //
      // Expected value
      // Variance
      // Linear transformation
      //
      // Academic marks: 17
      // Maximum deduction: H$2,500
      // =====================================

      function () {

        return {

          lesson:

            'Expected value, variance and linear transformation',

          title:

            'A Fresh Start',

          what:

            'It is January 1. Ava has decided that this year ' +

            'will be different. Her New Year’s resolution is ' +

            'to exercise regularly. Noah, however, is skeptical. ' +

            '“You say that every January!”',

          facts: [

            'To motivate herself, Ava creates a weekly ' +

            'fitness reward system.',

            'Let X be the number of workouts Ava completes ' +

            'in a week.',

            'Her estimated probability distribution is:',

            'P(X = 0) = 0.10',

            'P(X = 1) = 0.20',

            'P(X = 2) = 0.40',

            'P(X = 3) = 0.20',

            'P(X = 4) = 0.10',

            'Ava gives herself $10 for every completed workout ' +

            'and an additional fixed weekly reward of $5.',

            'Her weekly reward is represented by Y = 10X + 5.'

          ],

          // Do not display hints before the game closes.

          hint: '',


          // =================================
          // GAME 1: DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — SETTING REALISTIC EXPECTATIONS. ' +

            'Step 1: Use the expected value formula. ' +

            'E[X] = Σ xP(X = x). ' +

            'Step 2: Multiply each possible number of ' +

            'workouts by its probability. ' +

            'E[X] = 0(0.10) + 1(0.20) + 2(0.40) ' +

            '+ 3(0.20) + 4(0.10). ' +

            'E[X] = 0 + 0.20 + 0.80 + 0.60 + 0.40. ' +

            'E[X] = 2.00 workouts per week. ' +

            'Correct answer: B — 2.0 workouts. ' +

            'Incorrect or unanswered: H$1,000 deduction. ' +


            'QUESTION 2 — HOW UNPREDICTABLE IS AVA? ' +

            'Step 1: Use the variance formula. ' +

            'Var(X) = E[X²] − (E[X])². ' +

            'Step 2: Calculate E[X²]. ' +

            'E[X²] = 0²(0.10) + 1²(0.20) + 2²(0.40) ' +

            '+ 3²(0.20) + 4²(0.10). ' +

            'E[X²] = 0 + 0.20 + 1.60 + 1.80 + 1.60. ' +

            'E[X²] = 5.20. ' +

            'Step 3: Calculate the variance. ' +

            'Var(X) = 5.20 − 2². ' +

            'Var(X) = 5.20 − 4 = 1.20. ' +

            'Correct answer: C — 1.20. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'QUESTION 3 — TURNING EXERCISE INTO REWARDS. ' +

            'Step 1: The reward function is Y = 10X + 5. ' +

            'Step 2: Apply the linearity of expected value. ' +

            'E[Y] = 10E[X] + 5. ' +

            'Step 3: Substitute E[X] = 2. ' +

            'E[Y] = 10(2) + 5 = $25. ' +

            'Correct answer: C — $25. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'QUESTION 4 — CHOOSING THE BETTER REWARD PLAN. ' +

            'Plan A has an expected weekly reward of $25. ' +

            'Plan B guarantees a weekly reward of $22. ' +

            'Since $25 > $22, Plan A maximizes the expected reward. ' +

            'This does not mean Plan A pays more every week. ' +

            'It means Plan A pays more on average. ' +

            'Correct answer: A — Plan A. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'END OF GAME 1. ' +

            'Noah laughs, “You’ve turned your New Year’s ' +

            'resolution into a mathematical model!” ' +

            'Ava replies, “At least now I know what to expect!”',


          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Deduction: H$1,000

            mcq(

              'Noah looks at Ava’s probability distribution. ' +

              '“So how many times should we actually expect ' +

              'you to exercise each week?” ' +

              'What is the expected number of workouts per week?',

              [1.5, 2.0, 2.5, 3.0],

              1,

              v => v.toFixed(1) + ' workouts',

              {
                points: 5,
                penalty: 1000
              }

            ),


            // Q2: 5 marks
            // Deduction: H$500

            mcq(

              'Ava realizes that knowing her average is ' +

              'not enough. Some weeks she exercises four times, ' +

              'while other weeks she might not exercise at all. ' +

              'What is the variance of her weekly workouts?',

              [0.80, 1.00, 1.20, 2.00],

              2,

              v => v.toFixed(2),

              {
                points: 5,
                penalty: 500
              }

            ),


            // Q3: 5 marks
            // Deduction: H$500

            mcq(

              'Ava gives herself $10 for every workout ' +

              'and an additional fixed weekly reward of $5. ' +

              'Her reward is Y = 10X + 5. ' +

              'What is her expected weekly reward?',

              [15, 20, 25, 35],

              2,

              v => '$' + v.toFixed(2),

              {
                points: 5,
                penalty: 500
              }

            )

          ],


          // =================================
          // Q4: FINAL QUESTION
          // 2 academic marks
          // Deduction: H$500
          // =================================

          ...finalQuestion(

            'Noah offers Ava two reward plans. ' +

            'Plan A pays $10 for each completed workout ' +

            'plus a fixed weekly reward of $5. ' +

            'Plan B guarantees $22 every week. ' +

            'Which plan should Ava choose to maximize ' +

            'her expected reward?',

            [

              'Plan A, because its expected reward is higher.',

              'Plan B, because its expected reward is higher.',

              'Both plans have the same expected reward.',

              'It is impossible to compare the plans.'

            ],

            0,

            2

          )

        };

      },


      // =====================================
      // GAME 2: ARE WE REALLY IMPROVING?
      //
      // Variance
      // Standard deviation
      // Covariance
      // Correlation
      // Chebyshev’s inequality
      //
      // Academic marks: 17
      // Maximum deduction: H$2,500
      // =====================================

      function () {

        return {

          lesson:

            'Variance, covariance, correlation and Chebyshev’s inequality',

          title:

            'Are We Really Improving?',

          what:

            'At the gym, Ava runs into Leo. ' +

            'Leo looks at her fitness tracker and says, ' +

            '“I’ve been doing great too. I average four workouts ' +

            'every week.” Ava checks hers. “So do I!” ' +

            'Leo smiles. “Then we’re equally consistent.” ' +

            'Ava isn’t so sure.',

          facts: [

            'Ava’s mean weekly workouts = 4.',

            'Ava’s variance = 0.36.',

            'Leo’s mean weekly workouts = 4.',

            'Leo’s variance = 4.00.',

            'Leo also decides to improve his sleeping habits.',

            'Let X be hours of exercise per week.',

            'Let Y be hours of sleep per night.',

            'His fitness app reports Cov(X,Y) = 2.4 ' +

            'and correlation ρ(X,Y) = 0.75.',

            'By March, Leo makes another resolution: ' +

            'reduce his daily screen time.',

            'His mean daily screen time is μ = 3 hours, ' +

            'with standard deviation σ = 1 hour.'

          ],

          hint: '',


          // =================================
          // GAME 2: DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — WHO IS REALLY MORE CONSISTENT? ' +

            'Both Ava and Leo have the same mean of four workouts. ' +

            'However, equal means do not imply equal variability. ' +

            'Step 1: Calculate Ava’s standard deviation. ' +

            'SD(Ava) = √0.36 = 0.6 workouts. ' +

            'Step 2: Calculate Leo’s standard deviation. ' +

            'SD(Leo) = √4.00 = 2 workouts. ' +

            'Step 3: Compare the two standard deviations. ' +

            'Ava’s weekly workouts tend to stay closer ' +

            'to the mean of four. ' +

            'Correct answer: B — Ava, because her variance is smaller. ' +

            'Incorrect or unanswered: H$1,000 deduction. ' +


            'QUESTION 2 — DOES EXERCISE CAUSE MORE SLEEP? ' +

            'Covariance is positive, indicating a positive ' +

            'linear association between exercise and sleep. ' +

            'The correlation coefficient is 0.75, indicating ' +

            'a relatively strong positive linear relationship. ' +

            'However, correlation does not establish causation. ' +

            'Other factors could influence both exercise and sleep. ' +

            'A correlation of 0.75 also does not mean that ' +

            'exercise explains exactly 75% of sleep variability. ' +

            'Correct answer: C — Strong positive association, ' +

            'but causation is not established. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'QUESTION 3 — CHEBYSHEV’S INEQUALITY. ' +

            'Step 1: Identify the mean and standard deviation. ' +

            'Mean = 3 hours, standard deviation = 1 hour. ' +

            'Step 2: Find the number of standard deviations ' +

            'from the mean to the interval endpoints. ' +

            'Lower endpoint: 1 = 3 − 2(1). ' +

            'Upper endpoint: 5 = 3 + 2(1). ' +

            'Therefore, k = 2. ' +

            'Step 3: Apply Chebyshev’s inequality. ' +

            'P(|X − μ| < kσ) ≥ 1 − 1/k². ' +

            'P(|X − μ| < 2σ) ≥ 1 − 1/4. ' +

            'The lower bound is 0.75, or 75%. ' +

            'At least 75% of days fall within the interval. ' +

            'This is a lower bound, not an exact percentage. ' +

            'Correct answer: B — At least 75%. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'QUESTION 4 — NEGATIVE COVARIANCE. ' +

            'Negative covariance indicates an inverse ' +

            'linear association between two variables. ' +

            'As exercise increases, sleep tends to decrease. ' +

            'However, this does not establish that exercise ' +

            'causes sleep to decrease. ' +

            'Correct answer: B. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'END OF GAME 2. ' +

            'Ava laughs, “Having the same average didn’t make ' +

            'us equally consistent, correlation didn’t prove ' +

            'causation, and even without knowing the distribution, ' +

            'we can still say something about your screen time.” ' +

            'Leo looks at his phone. “Maybe my next resolution ' +

            'should be to stop showing you my data.”',


          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Deduction: H$1,000

            mcq(

              'Ava and Leo both average four workouts per week. ' +

              'Ava’s variance is 0.36 and Leo’s variance is 4.00. ' +

              'Leo says they are equally consistent because ' +

              'their means are equal. ' +

              'Who actually has the more consistent exercise routine?',

              [

                'Leo, because his variance is larger.',

                'Ava, because her variance is smaller.',

                'They are equally consistent because their means are equal.',

                'It cannot be determined from these data.'

              ],

              1,

              v => v,

              {
                points: 5,
                penalty: 1000
              }

            ),


            // Q2: 5 marks
            // Deduction: H$500

            mcq(

              'Leo’s fitness app reports Cov(X,Y) = 2.4 ' +

              'and correlation ρ(X,Y) = 0.75, where X represents ' +

              'exercise and Y represents sleep. ' +

              'Leo claims that exercise is causing him ' +

              'to sleep longer. Which statement best explains the results?',

              [

                'Exercise definitely causes more sleep because covariance is positive.',

                'Exercise and sleep are unrelated because correlation is less than 1.',

                'Exercise and sleep have a strong positive association, but the data do not establish causation.',

                'A correlation of 0.75 means exercise explains exactly 75% of Leo’s sleep.'

              ],

              2,

              v => v,

              {
                points: 5,
                penalty: 500
              }

            ),


            // Q3: 5 marks
            // Deduction: H$500

            mcq(

              'One Saturday, Ava notices Leo has disappeared. ' +

              'No gym, no texts and no plans. ' +

              'Later, Leo admits that he spent almost the ' +

              'entire day on his phone. ' +

              'His average daily screen time is 3 hours, ' +

              'with a standard deviation of 1 hour. ' +

              'Without knowing the shape of the distribution, ' +

              'what percentage of days must fall between ' +

              '1 and 5 hours according to Chebyshev’s inequality?',

              [

                'At least 50%',

                'At least 75%',

                'At least 95%',

                'Exactly 75%'

              ],

              1,

              v => v,

              {
                points: 5,
                penalty: 500
              }

            )

          ],


          // =================================
          // Q4: FINAL ACADEMIC CHALLENGE
          // 2 academic marks
          // Deduction: H$500
          // =================================

          ...finalQuestion(

            'Quick statistical challenge! ' +

            'If the covariance between exercise and sleep ' +

            'had been negative, what would that tell us?',

            [

              'As exercise increases, sleep tends to increase.',

              'As exercise increases, sleep tends to decrease.',

              'Exercise causes sleep to decrease.',

              'There is no relationship.'

            ],

            1,

            2

          )

        };

      },


      // =====================================
      // GAME 3:
      // WILL THE RESOLUTION ACTUALLY LAST?
      //
      // Law of Large Numbers
      // Central Limit Theorem
      // Standard error
      // Sampling distribution
      //
      // Academic marks: 16
      // Maximum deduction: H$3,000
      // =====================================

      function () {

        return {

          lesson:

            'Law of Large Numbers, Central Limit Theorem and sampling distributions',

          title:

            'Will the Resolution Actually Last?',

          what:

            'It is now March. Ava has kept her exercise ' +

            'resolution much longer than Noah expected. ' +

            'But Noah still isn’t impressed. ' +

            '“You’ve just been lucky. Most people give up ' +

            'on their New Year’s resolutions.” ' +

            'Ava disagrees. “Maybe. But instead of guessing, ' +

            'let’s collect some data.”',

          facts: [

            'Suppose a person has a 60% probability of ' +

            'completing their exercise goal on any given day.',

            'Assume the daily outcomes are independent ' +

            'and the success probability remains constant.',

            'The first five days are recorded as:',

            'Day 1: Goal not completed.',

            'Day 2: Goal completed.',

            'Day 3: Goal not completed.',

            'Day 4: Goal not completed.',

            'Day 5: Goal completed.',

            'Only 2 of the first 5 days were successful.',

            'Ava then expands her study to an independent ' +

            'random sample of 100 people.',

            'Individual daily exercise times are strongly right-skewed.',

            'The population mean is μ = 40 minutes.',

            'The population standard deviation is σ = 20 minutes.',

            'The sample size is n = 100.'

          ],

          hint: '',


          // =================================
          // GAME 3: DETAILED SOLUTIONS
          // =================================

          postSubmissionHint:

            'QUESTION 1 — LAW OF LARGE NUMBERS. ' +

            'Step 1: Calculate the observed sample proportion. ' +

            'p̂ = 2/5 = 0.40. ' +

            'Step 2: Compare the observed proportion ' +

            'with the true probability p = 0.60. ' +

            'A small sample can produce a proportion ' +

            'that differs considerably from the true probability. ' +

            'The Law of Large Numbers states that as ' +

            'the number of independent observations increases, ' +

            'the sample proportion converges to the true probability. ' +

            'It does not guarantee that the proportion ' +

            'becomes exactly 0.60 at a particular time. ' +

            'Correct answer: C — The proportion should ' +

            'approach 0.60 as the number of days becomes large. ' +

            'Incorrect or unanswered: H$1,000 deduction. ' +


            'QUESTION 2 — CENTRAL LIMIT THEOREM. ' +

            'The population distribution of individual ' +

            'exercise times is right-skewed. ' +

            'However, the sampling distribution of a sample ' +

            'mean is different from the population distribution. ' +

            'For sufficiently large independent random samples ' +

            'from a population with finite variance, ' +

            'the Central Limit Theorem gives an approximately ' +

            'normal sampling distribution for the sample mean. ' +

            'Correct answer: C — Ava is right. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'QUESTION 3 — STANDARD ERROR. ' +

            'Step 1: Identify the population standard deviation ' +

            'and the sample size. ' +

            'σ = 20 minutes and n = 100. ' +

            'Step 2: Apply the standard error formula. ' +

            'SE = σ / √n. ' +

            'Step 3: Substitute the values. ' +

            'SE = 20 / √100. ' +

            'SE = 20 / 10 = 2 minutes. ' +

            'The sample means vary less than individual ' +

            'exercise times. ' +

            'Correct answer: B — 2 minutes. ' +

            'Incorrect or unanswered: H$1,000 deduction. ' +


            'QUESTION 4 — HOW UNUSUAL IS THE SAMPLE MEAN? ' +

            'Step 1: Identify the sample mean and population mean. ' +

            'X̄ = 44 minutes and μ = 40 minutes. ' +

            'Step 2: Use the standard error of 2 minutes. ' +

            'Step 3: Calculate the standardized z-score. ' +

            'z = (X̄ − μ) / SE. ' +

            'z = (44 − 40) / 2 = 2. ' +

            'Step 4: Find the upper-tail probability. ' +

            'P(X̄ ≥ 44) ≈ P(Z ≥ 2). ' +

            'P(Z ≥ 2) = 1 − Φ(2). ' +

            'P(Z ≥ 2) = 1 − 0.9772 = 0.0228. ' +

            'Under the normal approximation, only about ' +

            '2.28% of samples of 100 people would have ' +

            'an average of 44 minutes or higher. ' +

            'Correct answer: C — 0.0228. ' +

            'Incorrect or unanswered: H$500 deduction. ' +


            'END OF GAME 3. ' +

            'Noah looks back at the first five days. ' +

            '“So five days of data jumping from 60% to 40% ' +

            'wasn’t necessarily surprising.” ' +

            'Ava nods. “But once we start looking at large ' +

            'samples, averages become much more predictable.” ' +

            'Noah sighs. “Fine. Maybe your next resolution ' +

            'should be to stop using statistics to win every argument.”',


          // =================================
          // ACADEMIC QUESTIONS
          // =================================

          asks: [

            // Q1: 5 marks
            // Deduction: H$1,000

            mcq(

              'Only two of the first five exercise days ' +

              'were successful, giving a sample proportion ' +

              'of 0.40. Noah claims the true probability ' +

              'cannot be 0.60. ' +

              'What does the Law of Large Numbers suggest ' +

              'will happen if the person records many more days?',

              [

                'The proportion will remain at 0.40.',

                'The proportion will eventually become exactly 0.60.',

                'The proportion should get closer to 0.60 as the number of days becomes large.',

                'The proportion will become normally distributed.'

              ],

              2,

              v => v,

              {
                points: 5,
                penalty: 1000
              }

            ),


            // Q2: 5 marks
            // Deduction: H$500

            mcq(

              'Ava records the exercise times of 100 randomly ' +

              'selected people. Individual exercise times ' +

              'are strongly right-skewed. ' +

              'Noah says a normal distribution cannot be used. ' +

              'Ava says she is interested in the sample mean, ' +

              'not individual exercise times. Who is right?',

              [

                'Noah. The population must be normal.',

                'Noah. A skewed population can never produce a normal sampling distribution.',

                'Ava. For a sufficiently large independent random sample, the sampling distribution of the sample mean is approximately normal by the CLT.',

                'Ava, but only because the population standard deviation is 20.'

              ],

              2,

              v => v,

              {
                points: 5,
                penalty: 500
              }

            ),


            // Q3: 5 marks
            // Deduction: H$1,000

            mcq(

              'Ava wants to understand how much the sample ' +

              'mean would vary across repeated random samples. ' +

              'The population standard deviation is 20 minutes, ' +

              'and the sample size is 100. ' +

              'What is the standard error of the sample mean?',

              [0.20, 2, 10, 20],

              1,

              v => v + ' minutes',

              {
                points: 5,
                penalty: 1000
              }

            )

          ],


          // =================================
          // Q4: FINAL ACADEMIC CHALLENGE
          // 1 academic mark
          // Deduction: H$500
          // =================================

          ...finalQuestion(

            'Ava collects the data and obtains an average ' +

            'exercise time of 44 minutes. ' +

            'The population mean is 40 minutes and the ' +

            'standard error is 2 minutes. ' +

            'Using the normal approximation, what is the ' +

            'probability of obtaining a sample mean of ' +

            '44 minutes or higher?',

            [

              '0.5000',

              '0.1587',

              '0.0228',

              '0.9772'

            ],

            2,

            1

          )

        };

      }

    ]

  };

})(
  typeof globalThis !== 'undefined'
    ? globalThis
    : window
);