export const T = (en, uz, ru) => ({ en, uz, ru });

export const topics = {
  fdp: T('Fractions and arithmetic', 'Kasrlar va arifmetika', 'Дроби и арифметика'),
  est: T('Estimation', 'Taxminiy hisoblash', 'Оценка и прикидка'),
  strat: T('Solving strategies', 'Yechish strategiyalari', 'Стратегии решения'),
  ratio: T('Ratios', 'Nisbatlar', 'Отношения'),
  pct: T('Percents', 'Foizlar', 'Проценты'),
  digits: T('Digits and decimals', 'Raqamlar va o‘nli kasrlar', 'Цифры и десятичные дроби'),
  lin: T('Linear equations', 'Chiziqli tenglamalar', 'Линейные уравнения'),
  abs: T('Absolute value', 'Modul (absolyut qiymat)', 'Модуль'),
  exp: T('Exponents', 'Darajalar', 'Степени'),
  root: T('Roots', 'Ildizlar', 'Корни'),
  quad: T('Quadratics', 'Kvadrat tenglamalar', 'Квадратные уравнения'),
  func: T('Formulas, functions, sequences', 'Formulalar, funksiyalar, ketma-ketliklar', 'Формулы, функции, последовательности'),
  ineq: T('Inequalities and max/min', 'Tengsizliklar va maks/min', 'Неравенства и макс/мин'),
  word: T('Word problems', 'Matnli masalalar', 'Текстовые задачи'),
  rate: T('Rates and work', 'Tezlik va ish', 'Скорость и работа'),
  wavg: T('Weighted averages and mixtures', 'Vaznli o‘rtacha va aralashmalar', 'Взвешенное среднее и смеси'),
  stats: T('Statistics', 'Statistika', 'Статистика'),
  sets: T('Overlapping sets', 'Kesishuvchi to‘plamlar', 'Пересекающиеся множества'),
  consec: T('Consecutive integers', 'Ketma-ket butun sonlar', 'Последовательные целые числа'),
  np: T('Number properties', 'Sonlarning xossalari', 'Свойства чисел'),
  count: T('Counting', 'Kombinatorika', 'Комбинаторика'),
  prob: T('Probability', 'Ehtimollik', 'Вероятность'),
};

export const shapes = {
  calc: T('Pure calculation', 'Sof hisoblash', 'Чистое вычисление'),
  word: T('Word problem', 'Matnli masala', 'Текстовая задача'),
  vars: T('Variables in choices', 'Javoblarda o‘zgaruvchilar', 'Переменные в ответах'),
  must: T('Must / could be true', 'Albatta / bo‘lishi mumkin', 'Обязательно / может быть верно'),
  roman: T('Roman numerals', 'Rim raqamli variantlar', 'Римские варианты'),
  maxmin: T('Greatest / least possible', 'Eng katta / eng kichik', 'Наибольшее / наименьшее'),
  approx: T('Approximation', 'Taxminiy javob', 'Приближённый ответ'),
  stats: T('Statistics from data', 'Ma’lumotdan statistika', 'Статистика по данным'),
};

export const units = [
  { id: 0, title: T('How Quant works', 'Quant qanday ishlaydi', 'Как устроен Quant'), sub: T('Format, scoring, estimation, the three strategies, timing', 'Format, ball, taxmin, uch strategiya, vaqt', 'Формат, баллы, оценка, три стратегии, время'), atq: '1, 5, 7', lessons: ['u0l1', 'u0l2', 'u0l3', 'u0l4'] },
  { id: 1, title: T('Fractions, decimals, percents, ratios', 'Kasrlar, o‘nli kasrlar, foizlar, nisbatlar', 'Дроби, десятичные, проценты, отношения'), sub: T('The arithmetic every question stands on', 'Har bir savol tayanadigan arifmetika', 'Арифметика, на которой стоит каждый вопрос'), atq: '2, 4, 6, 9', lessons: ['u1l1', 'u1l2', 'u1l3', 'u1l4', 'u1l5', 'u1l6'] },
  { id: 2, title: T('Algebra I', 'Algebra I', 'Алгебра I'), sub: T('Equations, exponents, roots, quadratics', 'Tenglamalar, darajalar, ildizlar, kvadrat tenglamalar', 'Уравнения, степени, корни, квадратные уравнения'), atq: '11–14', lessons: ['u2l1', 'u2l2', 'u2l3', 'u2l4', 'u2l5', 'u2l6'] },
  { id: 3, title: T('Algebra II', 'Algebra II', 'Алгебра II'), sub: T('Formulas, functions, sequences, inequalities', 'Formulalar, funksiyalar, ketma-ketliklar, tengsizliklar', 'Формулы, функции, последовательности, неравенства'), atq: '15, 16', lessons: ['u3l1', 'u3l2', 'u3l3', 'u3l4'], planned: [T('Formulas and functions', 'Formulalar va funksiyalar', 'Формулы и функции'), T('Sequences', 'Ketma-ketliklar', 'Последовательности'), T('Inequalities', 'Tengsizliklar', 'Неравенства'), T('Max and min', 'Maksimum va minimum', 'Максимум и минимум')] },
  { id: 4, title: T('Word problems', 'Matnli masalalar', 'Текстовые задачи'), sub: T('Translations, rates, work, mixtures', 'Tarjima, tezlik, ish, aralashmalar', 'Перевод в уравнения, скорость, работа, смеси'), atq: '17, 20, 22, 24', lessons: ['u4l1', 'u4l2', 'u4l3', 'u4l4', 'u4l5'], planned: [T('Translations', 'Matnni tenglamaga o‘girish', 'Перевод текста в уравнения'), T('Rate and motion', 'Tezlik va harakat', 'Скорость и движение'), T('Work', 'Ish masalalari', 'Задачи на работу'), T('Weighted averages and mixtures', 'Vaznli o‘rtacha va aralashmalar', 'Взвешенное среднее и смеси'), T('Smart numbers on word problems', 'Matnli masalalarda qulay sonlar', 'Удобные числа в текстовых задачах')] },
  { id: 5, soon: true, title: T('Statistics and sets', 'Statistika va to‘plamlar', 'Статистика и множества'), sub: T('Averages, median, standard deviation, overlapping sets', 'O‘rtacha, mediana, standart chetlanish, to‘plamlar', 'Среднее, медиана, стандартное отклонение, множества'), atq: '19, 23, 25', lessons: [], planned: [T('Averages and median', 'O‘rtacha va mediana', 'Среднее и медиана'), T('Standard deviation', 'Standart chetlanish', 'Стандартное отклонение'), T('Overlapping sets', 'Kesishuvchi to‘plamlar', 'Пересекающиеся множества'), T('Consecutive integers and evenly spaced sets', 'Ketma-ket sonlar va teng qadamli to‘plamlar', 'Последовательные числа и равномерные наборы')] },
  { id: 6, soon: true, title: T('Number properties', 'Sonlarning xossalari', 'Свойства чисел'), sub: T('Divisibility, primes, remainders, odd/even, signs', 'Bo‘linish, tub sonlar, qoldiqlar, juft/toq, ishoralar', 'Делимость, простые, остатки, чётность, знаки'), atq: '27, 28', lessons: [], planned: [T('Divisibility and factors', 'Bo‘linish va bo‘luvchilar', 'Делимость и делители'), T('Primes and the prime box', 'Tub sonlar va «tub quti»', 'Простые числа и «простая коробка»'), T('Remainders', 'Qoldiqlar', 'Остатки'), T('Odds and evens', 'Juft va toq sonlar', 'Чётные и нечётные'), T('Signs and absolute value', 'Ishoralar va modul', 'Знаки и модуль')] },
  { id: 7, soon: true, title: T('Counting and probability', 'Kombinatorika va ehtimollik', 'Комбинаторика и вероятность'), sub: T('AND/OR, arrangements, groups, probability', 'VA/YOKI, joylashtirish, guruhlar, ehtimollik', 'И/ИЛИ, перестановки, группы, вероятность'), atq: '29, 30', lessons: [], planned: [T('AND/OR and arrangements', 'VA/YOKI va joylashtirishlar', 'И/ИЛИ и перестановки'), T('Groups and the anagram grid', 'Guruhlar va anagramma jadvali', 'Группы и таблица анаграмм'), T('Probability', 'Ehtimollik', 'Вероятность')] },
  { id: 8, soon: true, title: T('Exam mastery', 'Imtihon mahorati', 'Мастерство на экзамене'), sub: T('Advanced Quant principles, patterns, mock review', 'Advanced Quant tamoyillari, qoliplar, mock tahlili', 'Принципы Advanced Quant, шаблоны, разбор пробников'), atq: null, lessons: [], planned: [T('Advanced problem-solving principles', 'Murakkab masalalarni yechish tamoyillari', 'Принципы решения сложных задач'), T('Pattern recognition', 'Qoliplarni tanish', 'Распознавание шаблонов'), T('Common terms and quadratic templates', 'Umumiy hadlar va kvadrat qoliplar', 'Общие множители и квадратные шаблоны'), T('Visual and hybrid problems', 'Vizual va aralash masalalar', 'Визуальные и смешанные задачи'), T('How to review a mock', 'Mock imtihonni qanday tahlil qilish', 'Как разбирать пробный экзамен')] },
];

export const schedule = [
  { from: '20261126', to: '20261129', label: T('Week 0 · 26–29 Nov', '0-hafta · 26–29 noyabr', 'Неделя 0 · 26–29 ноя'), course: T('Create mba.com accounts, read the study guide', 'mba.com akkauntlarini oching, o‘qish qo‘llanmasini o‘qing', 'Создайте аккаунты на mba.com, прочитайте руководство'), real: T('70 Starter Kit samples', '70 ta Starter Kit savoli', '70 вопросов Starter Kit'), goal: T('Official Practice Exam 1, cold and timed: your baseline', 'Official Practice Exam 1, tayyorgarliksiz va vaqt bilan: boshlang‘ich nuqta', 'Official Practice Exam 1 без подготовки и на время: стартовая точка') },
  { from: '20261130', to: '20261206', label: T('Week 1 · 30 Nov–6 Dec', '1-hafta · 30 noyabr–6 dekabr', 'Неделя 1 · 30 ноя–6 дек'), course: T('Unit 0, Unit 1 lessons 1–3 (ch. 1, 2, 4, 5, 7)', '0-bo‘lim, 1-bo‘lim 1–3-darslar (1, 2, 4, 5, 7-boblar)', 'Раздел 0, раздел 1 уроки 1–3 (гл. 1, 2, 4, 5, 7)'), real: T('OG 2022 easy: fractions and ratios', 'OG 2022 oson: kasrlar va nisbatlar', 'OG 2022 лёгкие: дроби и отношения'), goal: T('Unit 0 quizzes at 70%+', '0-bo‘lim testlari 70%+', 'Тесты раздела 0 на 70%+') },
  { from: '20261207', to: '20261213', label: T('Week 2 · 7–13 Dec', '2-hafta · 7–13 dekabr', 'Неделя 2 · 7–13 дек'), course: T('Unit 1 end, Unit 2 start (ch. 6, 9, 11, 12)', '1-bo‘lim oxiri, 2-bo‘lim boshi (6, 9, 11, 12-boblar)', 'Конец раздела 1, начало раздела 2 (гл. 6, 9, 11, 12)'), real: T('OG 2022 easy: percents and algebra', 'OG 2022 oson: foizlar va algebra', 'OG 2022 лёгкие: проценты и алгебра'), goal: T('Unit 1 mastered', '1-bo‘lim o‘zlashtirildi', 'Раздел 1 освоен') },
  { from: '20261214', to: '20261220', label: T('Week 3 · 14–20 Dec', '3-hafta · 14–20 dekabr', 'Неделя 3 · 14–20 дек'), course: T('Unit 2 end, Unit 3 (ch. 13–16)', '2-bo‘lim oxiri, 3-bo‘lim (13–16-boblar)', 'Конец раздела 2, раздел 3 (гл. 13–16)'), real: T('OG 2022 easy and medium: algebra', 'OG 2022 oson va o‘rta: algebra', 'OG 2022 лёгкие и средние: алгебра'), goal: T('Algebra quizzes at 70%+', 'Algebra testlari 70%+', 'Тесты по алгебре на 70%+') },
  { from: '20261221', to: '20261227', label: T('Week 4 · 21–27 Dec', '4-hafta · 21–27 dekabr', 'Неделя 4 · 21–27 дек'), course: T('Units 4–5 start (ch. 17, 19, 20, 22, 24)', '4–5-bo‘limlar boshi (17, 19, 20, 22, 24-boblar)', 'Начало разделов 4–5 (гл. 17, 19, 20, 22, 24)'), real: T('OG 2022 word problems and statistics', 'OG 2022 matnli masalalar va statistika', 'OG 2022 текстовые задачи и статистика'), goal: T('Holiday weeks: aim for 15 hours', 'Bayram haftalari: 15 soat maqsad', 'Праздничные недели: цель 15 часов') },
  { from: '20261228', to: '20270103', label: T('Week 5 · 28 Dec–3 Jan', '5-hafta · 28 dekabr–3 yanvar', 'Неделя 5 · 28 дек–3 янв'), course: T('Unit 5 end, Units 6–7 (ch. 23, 25, 27–30)', '5-bo‘lim oxiri, 6–7-bo‘limlar (23, 25, 27–30-boblar)', 'Конец раздела 5, разделы 6–7 (гл. 23, 25, 27–30)'), real: T('OG 2022 number properties, counting, probability', 'OG 2022 sonlar xossalari, kombinatorika, ehtimollik', 'OG 2022 свойства чисел, комбинаторика, вероятность'), goal: T('All 37 content lessons mastered; Practice Exam 2 on 3 Jan', 'Barcha 37 dars o‘zlashtirildi; 3-yanvar Practice Exam 2', 'Все 37 уроков освоены; Practice Exam 2 3 января') },
  { from: '20270104', to: '20270110', label: T('Week 6 · 4–10 Jan', '6-hafta · 4–10 yanvar', 'Неделя 6 · 4–10 янв'), course: T('Unit 8 lessons 1–3; weak-topic repair from Exam 2', '8-bo‘lim 1–3-darslar; Exam 2 dan keyin zaif mavzular', 'Раздел 8 уроки 1–3; работа над слабыми темами после Exam 2'), real: T('OG 2022 medium 100–167, mixed', 'OG 2022 o‘rta 100–167, aralash', 'OG 2022 средние 100–167, вперемешку'), goal: T('Decide whether to buy Practice Exams 3–6', 'Practice Exam 3–6 ni sotib olishni hal qiling', 'Решите, покупать ли Practice Exams 3–6') },
  { from: '20270111', to: '20270117', label: T('Week 7 · 11–17 Jan', '7-hafta · 11–17 yanvar', 'Неделя 7 · 11–17 янв'), course: T('Unit 8 end (Advanced Quant ch. 7–8)', '8-bo‘lim oxiri (Advanced Quant 7–8-boblar)', 'Конец раздела 8 (Advanced Quant гл. 7–8)'), real: T('QR 2019 timed sets; Advanced Quant Workouts 1–5', 'QR 2019 vaqtli to‘plamlar; Advanced Quant Workouts 1–5', 'QR 2019 сеты на время; Advanced Quant Workouts 1–5'), goal: T('Practice Exam 3', 'Practice Exam 3', 'Practice Exam 3') },
  { from: '20270118', to: '20270124', label: T('Week 8 · 18–24 Jan', '8-hafta · 18–24 yanvar', 'Неделя 8 · 18–24 янв'), course: T('Error-log review', 'Xatolar daftarini takrorlash', 'Разбор журнала ошибок'), real: T('OG 2022 hard 168–262; Workouts 6–11', 'OG 2022 qiyin 168–262; Workouts 6–11', 'OG 2022 сложные 168–262; Workouts 6–11'), goal: T('Practice Exam 4', 'Practice Exam 4', 'Practice Exam 4') },
  { from: '20270125', to: '20270131', label: T('Week 9 · 25–31 Jan', '9-hafta · 25–31 yanvar', 'Неделя 9 · 25–31 янв'), course: T('Light new material, heavy review', 'Kam yangi mavzu, ko‘p takrorlash', 'Мало нового, много повторения'), real: T('Workouts 12–16, QR 2019 timed sets', 'Workouts 12–16, QR 2019 vaqtli to‘plamlar', 'Workouts 12–16, QR 2019 сеты на время'), goal: T('Practice Exam 5; book the test if mocks are near target', 'Practice Exam 5; natija maqsadga yaqin bo‘lsa, imtihonga yoziling', 'Practice Exam 5; запишитесь на экзамен, если результат близок к цели') },
  { from: '20270201', to: '20270207', label: T('Week 10 · 1–7 Feb', '10-hafta · 1–7 fevral', 'Неделя 10 · 1–7 фев'), course: T('Taper: short sets, rest the day before', 'Yengillashtirish: qisqa to‘plamlar, oldingi kun dam', 'Снижение нагрузки: короткие сеты, отдых накануне'), real: T('A few mixed sets', 'Bir nechta aralash to‘plam', 'Несколько смешанных сетов'), goal: T('First attempt about 6 Feb', 'Birinchi urinish taxminan 6-fevral', 'Первая попытка около 6 февраля') },
  { from: '20270208', to: '20270228', label: T('Weeks 11–13 · 8–28 Feb', '11–13-haftalar · 8–28 fevral', 'Недели 11–13 · 8–28 фев'), course: T('Repair from the score report', 'Natija hisobotiga ko‘ra tuzatish', 'Работа по отчёту о результатах'), real: T('Remaining unsolved official questions', 'Qolgan yechilmagan rasmiy savollar', 'Оставшиеся нерешённые официальные вопросы'), goal: T('Practice Exam 6; retake from about 22 Feb', 'Practice Exam 6; qayta topshirish taxminan 22-fevraldan', 'Practice Exam 6; пересдача примерно с 22 февраля') },
];

// Books the group owns. Lessons list their questions by number in `book`; the question text stays in the book.
// keyed: the answer key is in content (og22, ogqr19), so the site checks the letter. Otherwise the student checks in the book and marks right or wrong.
export const sources = {
  og22: { short: 'OG 2022', keyed: true,
    title: T('GMAT Official Guide 2022', 'GMAT Official Guide 2022', 'GMAT Official Guide 2022'),
    where: T('Problem Solving chapter. Solve in the book, then pick your letter here.', 'Problem Solving bobi. Kitobda yeching, keyin harfingizni shu yerda tanlang.', 'Глава Problem Solving. Решите в книге, затем выберите здесь свою букву.') },
  ogqr19: { short: 'OG QR 2019', keyed: true,
    title: T('GMAT Official Guide Quantitative Review 2019', 'GMAT Official Guide Quantitative Review 2019', 'GMAT Official Guide Quantitative Review 2019'),
    where: T('Problem Solving chapter. Solve in the book, then pick your letter here.', 'Problem Solving bobi. Kitobda yeching, keyin harfingizni shu yerda tanlang.', 'Глава Problem Solving. Решите в книге, затем выберите здесь свою букву.') },
  atq: { short: 'ATQ', keyed: false,
    title: T('All the Quant (Manhattan Prep)', 'All the Quant (Manhattan Prep)', 'All the Quant (Manhattan Prep)'),
    where: T('Problem set at the end of the chapter. Check each answer in the book, then mark it.', 'Bob oxiridagi mashqlar. Har bir javobni kitobda tekshiring, keyin belgilang.', 'Задачи в конце главы. Проверьте каждый ответ по книге, затем отметьте.') },
  mpfdp: { short: 'MP FDP', keyed: false,
    title: T('Manhattan Prep: Fractions, Decimals, & Percents (6th ed.)', 'Manhattan Prep: Fractions, Decimals, & Percents (6-nashr)', 'Manhattan Prep: Fractions, Decimals, & Percents (6-е изд.)'),
    where: T('Problem Set at the end of the chapter. Check each answer in the book, then mark it.', 'Bob oxiridagi Problem Set. Har bir javobni kitobda tekshiring, keyin belgilang.', 'Problem Set в конце главы. Проверьте каждый ответ по книге, затем отметьте.') },
  mpalg: { short: 'MP Algebra', keyed: false,
    title: T('Manhattan Prep: Algebra (6th ed.)', 'Manhattan Prep: Algebra (6-nashr)', 'Manhattan Prep: Algebra (6-е изд.)'),
    where: T('Problem Set at the end of the chapter. Check each answer in the book, then mark it.', 'Bob oxiridagi Problem Set. Har bir javobni kitobda tekshiring, keyin belgilang.', 'Problem Set в конце главы. Проверьте каждый ответ по книге, затем отметьте.') },
  mpwp: { short: 'MP Word Problems', keyed: false,
    title: T('Manhattan Prep: Word Problems (6th ed.)', 'Manhattan Prep: Word Problems (6-nashr)', 'Manhattan Prep: Word Problems (6-е изд.)'),
    where: T('Problem Set at the end of the chapter. Check each answer in the book, then mark it.', 'Bob oxiridagi Problem Set. Har bir javobni kitobda tekshiring, keyin belgilang.', 'Problem Set в конце главы. Проверьте каждый ответ по книге, затем отметьте.') },
  mpnp: { short: 'MP Number Properties', keyed: false,
    title: T('Manhattan Prep: Number Properties (6th ed.)', 'Manhattan Prep: Number Properties (6-nashr)', 'Manhattan Prep: Number Properties (6-е изд.)'),
    where: T('Problem Set at the end of the chapter. Check each answer in the book, then mark it.', 'Bob oxiridagi Problem Set. Har bir javobni kitobda tekshiring, keyin belgilang.', 'Problem Set в конце главы. Проверьте каждый ответ по книге, затем отметьте.') },
};
