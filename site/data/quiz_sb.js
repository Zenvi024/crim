// Quiz bank: the multiple-choice items already on the site (San Beda 2019 midterm and the short mock set), tagged to chapters.
window.QUIZ = window.QUIZ || [];
{
  const T = {q1:["intro"],q2:["intro"],q3:["a11"],q4:["a4a"],q5:["a2"],q6:["a2"],q8:["a3"],q9:["a4a"],q10:["a6"],q11:["a4a"],q12:["a11"],q13:["a2"],q14:["a8"],q15:["a4a"],q16:["a6"],q17:["a4b"],q18:["a9"],q19:["a11"],q20:["a3"]};
  window.MCQ.forEach(m => window.QUIZ.push({
    id: "sb-" + m.id, src: /San Beda/.test(m.src) ? "sb" : "new",
    ref: m.src.replace(/^Mock$/, "Mock set"), t: T[m.id] || ["intro"],
    q: m.q, ch: m.ch, k: m.k, rule: m.why
  }));
}
