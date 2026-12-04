// Probability Studio shared engine.
// Version 11 — Day 2 deduction-only scoring.

(function (root) {

  const GAMES = root.GAMES || (root.GAMES = {});

  const VERSION = '11';

  const START = 1000000;
  const SCALE = 1000;
  const BONUS = 5;
  const MIN_GAP = 2;

  const DAY2_DECISION_PENALTY = 500;


  // =========================================
  // RANDOM NUMBER FUNCTIONS
  // =========================================

  function hash(s) {

    let h = 2166136261;

    for (let i = 0; i < s.length; i++) {

      h ^= s.charCodeAt(i);

      h = Math.imul(h, 16777619);

    }

    return h >>> 0;

  }


  function rng(seed) {

    let a = seed >>> 0;

    return function () {

      a = (a + 0x6D2B79F5) | 0;

      let t = Math.imul(
        a ^ (a >>> 15),
        1 | a
      );

      t = (
        t + Math.imul(t ^ (t >>> 7), 61 | t)
      ) ^ t;

      return (
        (t ^ (t >>> 14)) >>> 0
      ) / 4294967296;

    };

  }


  const pick = (r, arr) =>
    arr[Math.floor(r() * arr.length)];


  // =========================================
  // PROBABILITY FUNCTIONS
  // =========================================

  function comb(n, k) {

    if (k < 0 || k > n) return 0;

    let c = 1;

    for (let i = 1; i <= k; i++) {

      c = c * (n - k + i) / i;

    }

    return c;

  }


  const fact = n =>
    n < 2 ? 1 : n * fact(n - 1);


  const binom = (n, k, p) =>

    comb(n, k) *
    Math.pow(p, k) *
    Math.pow(1 - p, n - k);


  const pois = (k, l) =>

    Math.exp(-l) *
    Math.pow(l, k) /
    fact(k);


  function Phi(x) {

    const t =
      1 / (1 + 0.2316419 * Math.abs(x));

    const d =
      0.3989423 * Math.exp(-x * x / 2);

    const p = d * t * (

      0.3193815 +

      t * (

        -0.3565638 +

        t * (

          1.781478 +

          t * (

            -1.821256 +

            t * 1.330274

          )

        )

      )

    );

    return x > 0 ? 1 - p : p;

  }


  // =========================================
  // BUILD GAME
  // =========================================

  function build(game, student, r) {

    const rnd = rng(

      hash(student + '|' + game + '|' + r)

    );

    let R;


    for (let i = 0; i < 50; i++) {

      R = GAMES[game].rounds[r - 1](rnd);

      const v = Object.values(R.values)

        .sort((a, b) => b - a);

      if (v[0] - v[1] >= MIN_GAP) break;

    }


    R.round = r;

    R.game = Number(game);


    // =====================================
    // ENFORCE DAY 2 DEDUCTIONS
    // =====================================

    if (R.game === 2) {

      R.asks.forEach((a, i) => {

        // Q1 in every game: H$1,000
        //
        // Q3 in Game 3: H$1,000
        //
        // All other questions: H$500

        a.penalty = (

          i === 0 ||

          (Number(r) === 3 && i === 2)

        ) ? 1000 : 500;

      });

    }


    return R;

  }


  // =========================================
  // ROUND SCORING
  // =========================================

  function result(R, ans) {

    const ids = Object.keys(R.values);


    const best = ids.reduce(

      (a, b) =>

        R.values[b] > R.values[a] ? b : a

    );


    const worst = Math.min(

      ...ids.map(i => R.values[i])

    );


    const bestV = R.values[best];


    const day2 = Number(R.game) === 2;


    const deductionOnly =

      day2 || Number(R.game) === 3;


    // =====================================
    // MISSED ROUNDS: DAY 1 AND DAY 3
    // =====================================

    if (!ans && !day2) {

      return {

        answered: false,

        best,

        delta: worst - bestV,

        decisionDelta: worst - bestV,

        bonus: 0,

        penaltyH: 0,

        right: [],

        decisionRight: null,

        decisionPoints: 0

      };

    }


    // =====================================
    // FINANCIAL DECISION
    // =====================================

    const validChoice =

      !!ans && ids.includes(ans.choice);


    const v = validChoice

      ? R.values[ans.choice]

      : worst;


    // DAY 2:
    // Correct decision = no deduction.
    // Incorrect decision = H$500 deduction.
    // Unanswered decision = H$500 deduction.

    const delta = day2

      ? (

          validChoice && ans.choice === best

            ? 0

            : -DAY2_DECISION_PENALTY / SCALE

        )

      : v - bestV;


    let bonus = 0;

    let penaltyH = 0;


    // =====================================
    // ACADEMIC QUESTION SCORING
    // =====================================

    const right = R.asks.map((a, i) => {


      const x =

        ans && Array.isArray(ans.nums)

          ? ans.nums[i]

          : null;


      const ok =

        typeof x === 'number' &&

        Number.isFinite(x) &&

        Math.abs(x - a.answer) <= a.tol;


      if (ok) {


        // DAY 1:
        // Correct answers receive old bonus.
        //
        // DAY 2 AND DAY 3:
        // Correct answers maintain balance.

        if (!deductionOnly) {

          bonus += BONUS;

        }


      } else if (

        deductionOnly ||

        a.type === 'multiple-choice'

      ) {


        // Incorrect and unanswered questions
        // receive the specified deduction.

        penaltyH += a.penalty !== undefined

          ? a.penalty

          : 500;

      }


      return ok;

    });


    // =====================================
    // FINAL DECISION ACADEMIC MARKING
    // =====================================

    let decisionRight = null;

    let decisionPoints = 0;


    if (R.decision && validChoice) {


      if (

        R.decision.grading === 'participation'

      ) {

        decisionPoints =

          R.decision.points || 1;


      } else if (

        R.decision.grading === 'correctness'

      ) {


        const correctOptions =

          R.decision.correctOptions || [best];


        decisionRight =

          correctOptions.includes(ans.choice);

      }

    }


    // =====================================
    // RETURN ROUND RESULTS
    // =====================================

    return {

      answered: !!ans,

      best,

      delta: delta - penaltyH / SCALE,

      decisionDelta: delta,

      bonus,

      penaltyH,

      right,

      decisionRight,

      decisionPoints

    };

  }


  // =========================================
  // CALCULATE COMPLETED ROUNDS
  // =========================================

  function gameSum(game, student, rows, upTo) {

    const by = {};


    rows.forEach(a => {

      if (

        a.game === undefined ||

        Number(a.game) === Number(game)

      ) {

        by[a.round] = a;

      }

    });


    let sum = 0;


    for (let r = 1; r <= upTo; r++) {


      const res = result(

        build(game, student, r),

        by[r]

      );


      sum += res.delta + res.bonus;

    }


    return sum;

  }


  // =========================================
  // DAILY BALANCE
  // =========================================

  function balance(game, student, rows, upTo) {

    return Math.round(

      START +

      SCALE * gameSum(

        game,

        student,

        rows,

        upTo

      )

    );

  }


  function cumulative(student, rows, game, upTo) {

    return balance(

      game,

      student,

      rows,

      upTo

    );

  }


  // =========================================
  // EXPORT ENGINE
  // =========================================

  const Engine = {

    VERSION,

    START,

    SCALE,

    BONUS,

    hash,

    rng,

    pick,

    comb,

    fact,

    binom,

    pois,

    Phi,

    build,

    result,

    balance,

    cumulative

  };


  root.Engine = Engine;


  if (typeof module !== 'undefined') {

    module.exports = Engine;

  }


})(

  typeof globalThis !== 'undefined'

    ? globalThis

    : window

);