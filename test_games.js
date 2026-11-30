// Run: node test_games.js
// Checks all 3 days x 3 games: formulas against Monte Carlo simulation, plus invariants.
const E = require('./engine.js');
['day1.js', 'day2.js', 'day3.js'].forEach(f => require('./' + f));
let fails = 0;
const ok = (name, cond, extra) => { if (!cond) { fails++; console.log('FAIL', name, extra || ''); } else console.log('ok  ', name); };
const near = (a, b, t) => Math.abs(a - b) <= t;
const R = E.rng(12345), N = 300000;
const normal = () => { let u = 0; while (u === 0) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
const poisson = l => { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= R(); } while (p > L); return k - 1; };
const find = (g, r) => E.build(g, 'mc' + g + r, r);
const draw = pm => { const u = R(); let c = 0; for (let i = 0; i < pm.length; i++) { c += pm[i]; if (u < c) return i; } return pm.length - 1; };

// Day 1
{ const q = find(1, 1); let a = 0, b = 0;
  for (let i = 0; i < N; i++) { let w = 0; for (let j = 0; j < 4; j++) if (R() < q.p.pA) w++; if (w === 4) a++;
    w = 0; for (let j = 0; j < 5; j++) if (R() < q.p.pB) w++; if (w >= 4) b++; }
  ok('D1G1 binomial A', near(a / N, q.asks[0].answer, 0.004)); ok('D1G1 binomial B', near(b / N, q.asks[1].answer, 0.004)); }
{ const q = find(1, 2), { pF, jF, jS } = q.p; let f = 0, fl = 0, s = 0, sl = 0;
  for (let i = 0; i < N; i++) { const u = R(), v = R(); if (u < pF) { f++; if (v < jF / pF) fl++; } else { s++; if (v < jS / (1 - pF)) sl++; } }
  ok('D1G2 P(late|Fast)', near(fl / f, q.asks[0].answer, 0.004)); ok('D1G2 P(late|Slow)', near(sl / s, q.asks[1].answer, 0.004)); }
{ const q = find(1, 3), { pf, sf, sr } = q.p; let st = 0, fk = 0;
  for (let i = 0; i < N; i++) { const fake = R() < pf, stock = R() < (fake ? sf : sr); if (stock) { st++; if (fake) fk++; } }
  ok('D1G3 P(stock)', near(st / N, q.asks[0].answer, 0.004)); ok('D1G3 Bayes', near(fk / st, q.asks[1].answer, 0.006)); }

// Day 2
{ const q = find(2, 1), { p1, p2 } = q.p; let none = 0;
  for (let i = 0; i < N; i++) if (R() >= p1 && R() >= p2) none++;
  ok('D2G1 independence', near(none / N, q.asks[0].answer, 0.003)); }
{ const q = find(2, 2), { mA, sA, D } = q.p; let on = 0;
  for (let i = 0; i < N; i++) if (mA + sA * normal() <= D) on++;
  ok('D2G2 normal', near(on / N, q.asks[1].answer, 0.004));
  ok('D2G2 hint table matches Phi', near(E.Phi(1), 0.841, 5e-4) && near(E.Phi(1.5), 0.933, 5e-4) && near(E.Phi(2), 0.977, 5e-4)); }
{ const q = find(2, 3); let z = 0, le2 = 0;
  for (let i = 0; i < N; i++) { const k = poisson(q.p.l); if (k === 0) z++; if (k <= 2) le2++; }
  ok('D2G3 Poisson P(0)', near(z / N, q.asks[0].answer, 0.004)); ok('D2G3 Poisson P(<=2)', near(le2 / N, q.asks[1].answer, 0.004)); }

// Day 3
{ const q = find(3, 1), { pm, per } = q.p; let s = 0, o = 0;
  for (let i = 0; i < N; i++) { const y = 20 + per * draw(pm); s += y; if (y > 40) o++; }
  ok('D3G1 E[g(X)]', near(s / N, q.asks[0].answer, 0.15)); ok('D3G1 P(Y>40)', near(o / N, q.asks[1].answer, 0.004)); }
{ const q = find(3, 2), { pm, vals } = q.p; let s = 0, s2 = 0;
  for (let i = 0; i < N; i++) { const d = vals[draw(pm)]; s += d; s2 += d * d; }
  const sd = Math.sqrt(s2 / N - (s / N) ** 2);
  ok('D3G2 E[D]', near(s / N, q.asks[0].answer, 0.15)); ok('D3G2 SD', near(sd, q.asks[1].answer, 0.15)); }
{ const q = find(3, 3), { a, b, x0, y0 } = q.p; let c = 0;
  for (let i = 0; i < N; i++) if (R() * a <= x0 && R() * b <= y0) c++;
  ok('D3G3 joint CDF', near(c / N, q.asks[1].answer, 0.004)); ok('D3G3 joint PDF = 1/area', near(q.asks[0].answer, 1 / (a * b), 1e-12)); }

// Invariants for every day, game and student
for (const g of [1, 2, 3]) {
  let ties = 0, bad = 0, nan = 0, tot = 0, same = true;
  for (let i = 0; i < 1500; i++) for (let r = 1; r <= 3; r++) {
    const a = E.build(g, 'u' + i, r), b = E.build(g, 'u' + i, r); tot++;
    if (JSON.stringify(a) !== JSON.stringify(b)) same = false;
    const v = Object.values(a.values).sort((p, q) => q - p);
    if (v[0] - v[1] < 2) ties++;
    if (v.some(x => !Number.isFinite(x)) || a.asks.some(q => !Number.isFinite(q.answer))) nan++;
    if (a.asks.some(q => q.kind !== 'num' && !(q.answer >= 0 && q.answer <= 1))) bad++;
    if (a.options.length !== 2 || !a.options.every(o => o.id in a.values) || !a.hint || !a.what || !a.facts.length) bad++;
  }
  ok('day ' + g + ': deterministic', same);
  ok('day ' + g + ': best option wins by >= $2 (' + ties + '/' + tot + ' near-ties)', ties === 0);
  ok('day ' + g + ': no NaN, probabilities in [0,1], hint/what/facts present', nan === 0 && bad === 0, 'nan=' + nan + ' bad=' + bad);
  // The right answer must not always be the same option, or students could just guess.
  for (let r = 1; r <= 3; r++) {
    let c = 0; for (let i = 0; i < 500; i++) { const q = E.build(g, 'v' + i, r); if (E.result(q, null).best === q.options[0].id) c++; }
    ok('day ' + g + ' game ' + r + ': both options are sometimes best (option 1 best in ' + c + '/500)', c >= 50 && c <= 450);
  }
  const s = 'perf', picks = [1, 2, 3].map(r => { const q = E.build(g, s, r); return { game: g, round: r, choice: E.result(q, null).best, nums: q.asks.map(a => a.answer) }; });
  const bonus = [1, 2, 3].reduce((t, r) => t + E.build(g, s, r).asks.length * E.BONUS, 0);
  ok('day ' + g + ': perfect play = start + bonuses', E.cumulative(s, picks, g, 3) === E.START + E.SCALE * bonus);
  ok('day ' + g + ': all missed < start', E.cumulative(s, [], g, 3) < E.START);
}

// Fresh start each day, carry-over inside a day
{ const s = 'carry', rows = g => [1, 2, 3].map(r => { const q = E.build(g, s, r); return { game: g, round: r, choice: E.result(q, null).best, nums: q.asks.map(a => a.answer) }; });
  const all = rows(1).concat(rows(2));
  ok('day 2 starts fresh at H$1,000,000', E.cumulative(s, all, 2, 0) === E.START);
  ok('money carries over between games inside a day', E.cumulative(s, all, 1, 2) > E.cumulative(s, all, 1, 1));
  ok('day 1 rows are not mixed into day 2', E.cumulative(s, all, 2, 3) === E.cumulative(s, rows(2), 2, 3)); }

console.log(fails ? '\n' + fails + ' FAILED' : '\nall passed');
process.exit(fails ? 1 : 0);
