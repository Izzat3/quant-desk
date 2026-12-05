// Free practice on other sites, shown in each lesson's last step ("Test yourself elsewhere").
// Every URL here was opened on 2026-11-28 and answered (Khan Academy lesson pages, GMAT Club, mba.com).
// The site only links to these pages; nothing is copied.
const KA = (path, t) => ({ src: 'Khan Academy', t, url: `https://www.khanacademy.org/math/${path}`, note: 'Short exercises that check each answer at once. Free, no account needed.' });
const GC_W1 = { src: 'GMAT Club', t: 'Study plan, week 1: arithmetic, fractions, ratios, percents', url: 'https://gmatclub.com/study-plan/week-1/', note: 'Free question bank and daily quiz from the largest GMAT forum.' };
const GC_W4 = { src: 'GMAT Club', t: 'Study plan, week 4: exponents, roots, quadratics, inequalities', url: 'https://gmatclub.com/study-plan/week-4/', note: 'Free question bank and daily quiz from the largest GMAT forum.' };
const GC_PCT = { src: 'GMAT Club', t: 'Percent and interest problems (Problem Solving)', url: 'https://gmatclub.com/forum/search.php?search_id=tag&tag_id=54', note: 'Real GMAT-style questions with worked answers from the community.' };

export const EXTERNAL = {
  u1l1: [KA('cc-sixth-grade-math/cc-6th-arithmetic-operations/cc-6th-order-of-operations', 'Order of operations'), GC_W1],
  u1l2: [KA('cc-sixth-grade-math/cc-6th-arithmetic-operations/cc-6th-dividing-fractions', 'Dividing fractions'), GC_W1],
  u1l3: [KA('pre-algebra/pre-algebra-ratios-rates/pre-algebra-ratios-intro', 'Intro to ratios'), GC_W1],
  u1l4: [GC_PCT, KA('pre-algebra/pre-algebra-ratios-rates/pre-algebra-percent-word-problems', 'Percent word problems'), GC_W1],
  u1l5: [GC_PCT, KA('cc-seventh-grade-math/cc-7th-fractions-decimals/cc-7th-percent-word-problems', 'Percent word problems, growing and shrinking')],
  u1l6: [GC_W1],
  u2l1: [KA('algebra/x2f8bb11595b61c86:solve-equations-inequalities/x2f8bb11595b61c86:linear-equations-variables-both-sides', 'Equations with variables on both sides')],
  u2l2: [KA('algebra/x2f8bb11595b61c86:systems-of-equations/x2f8bb11595b61c86:solving-systems-elimination', 'Solving systems by elimination')],
  u2l3: [GC_W4],
  u2l4: [KA('algebra/x2f8bb11595b61c86:rational-exponents-radicals/x2f8bb11595b61c86:exponent-properties-review', 'Exponent properties'), GC_W4],
  u2l5: [KA('algebra/x2f8bb11595b61c86:rational-exponents-radicals/x2f8bb11595b61c86:simplifying-square-roots', 'Simplifying square roots'), GC_W4],
  u2l6: [KA('algebra/x2f8bb11595b61c86:quadratics-multiplying-factoring/x2f8bb11595b61c86:factor-quadratics-intro', 'Factoring quadratics'), GC_W4],
  u3l1: [KA('algebra/x2f8bb11595b61c86:functions/x2f8bb11595b61c86:evaluating-functions', 'Evaluating functions')],
  u3l2: [KA('algebra/x2f8bb11595b61c86:sequences/x2f8bb11595b61c86:introduction-to-arithmetic-sequences', 'Arithmetic sequences')],
  u3l3: [KA('algebra-home/alg-absolute-value/alg-absolute-value-inequalities', 'Absolute value inequalities'), GC_W4],
  u3l4: [GC_W4],
  u4l1: [KA('algebra/one-variable-linear-equations/alg1-linear-eq-word-probs', 'Linear equation word problems')],
  u4l2: [KA('pre-algebra/pre-algebra-ratios-rates/pre-algebra-rates', 'Rates')],
  u4l4: [KA('algebra-1-tx/x36b5a29ce1c3a684:systems-of-linear-equations-and-inequalities/x36b5a29ce1c3a684:systems-of-equations-from-context', 'Systems of equations from word problems')],
};

// shown in every lesson, under the topic links
export const EXT_ALL = [
  { src: 'GMAT Official', t: 'Official Starter Kit and Practice Exams 1 & 2', url: 'https://www.mba.com/exam-prep/gmat-official-starter-kit-practice-exams-1-and-2-free', note: 'Two full real-format exams and 90 official questions from the makers of the GMAT. Free with an mba.com account. Best saved for after Unit 4.', big: true },
  { src: 'GMAT Club', t: 'Every Official Guide Quant Review question, discussed', url: 'https://gmatclub.com/forum/the-official-guide-for-gmat-quantitative-review-293854.html', note: 'Want more questions? Every question of the official Quant Review is posted here with student solutions. Solve them right on GMAT Club, no book needed.' },
];
