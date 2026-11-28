import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u0l1', tags: ['strat'], atq: { ch: '1' }, og: { tags: ['word'], diff: ['e'] },
  title: T('How the Quant section works', 'Quant bo‘limi qanday ishlaydi', 'Как устроен раздел Quant'),
  stand: T(
    'After this lesson you know the format, how the score is made, and the three-step process you will use on every question.',
    'Bu darsdan keyin siz formatni, ball qanday hosil bo‘lishini va har bir savolda qo‘llaydigan uch bosqichli jarayonni bilasiz.',
    'После этого урока вы будете знать формат, как складывается балл, и трёхшаговый процесс, который применяется к каждому вопросу.'),
  blocks: [
    h('The section in one picture', 'Bo‘lim bir qarashda', 'Раздел в одной картинке'),
    p(`The Quantitative Reasoning section has **21 questions** and you get **45 minutes**. Every question is **Problem Solving**: a question with **five answer choices**, A to E, and exactly one is correct. There is **no calculator**. You get a noteboard (a small whiteboard) for your work.

The instructions say "All numbers used are real numbers". That means no imaginary numbers; it does **not** mean every number is an integer. If a question wants an integer, it says so.`,
      `Quantitative Reasoning bo‘limida **21 ta savol** bor va sizga **45 daqiqa** beriladi. Barcha savollar **Problem Solving** turida: **beshta javob varianti** (A dan E gacha) bo‘lgan savol, ulardan faqat bittasi to‘g‘ri. **Kalkulyator yo‘q**. Hisob-kitob uchun sizga yozuv taxtasi (noteboard) beriladi.

Ko‘rsatmada "All numbers used are real numbers" (barcha sonlar haqiqiy sonlar) deyilgan. Bu mavhum sonlar yo‘qligini bildiradi, lekin har bir son butun son (integer) degani **emas**. Agar savolga butun son kerak bo‘lsa, bu aniq aytiladi.`,
      `В разделе Quantitative Reasoning **21 вопрос**, на него даётся **45 минут**. Все вопросы типа **Problem Solving**: вопрос с **пятью вариантами ответа** от A до E, верный ровно один. **Калькулятора нет**. Для записей выдаётся небольшая доска (noteboard).

В инструкции сказано "All numbers used are real numbers" (все числа действительные). Это значит, что мнимых чисел нет, но **не** значит, что все числа целые (integer). Если нужно целое число, это прямо сказано.`),
    f(T('45 \\text{ min} \\div 21 \\approx 2 \\text{ min } 8 \\text{ s per question}',
      '\\text{Har bir savolga:} \\qquad 45 \\text{ daq} \\div 21 \\approx 2 \\text{ daq } 8 \\text{ s}',
      '45 \\text{ мин} \\div 21 \\approx 2 \\text{ мин } 8 \\text{ с на вопрос}'),
      T('Your average pace', 'O‘rtacha sur’atingiz', 'Ваш средний темп')),
    h('What is tested', 'Nima tekshiriladi', 'Что проверяется'),
    p(`The math is school level. It falls into a few families, and the course has one unit for each:
- **Arithmetic**: fractions, decimals, percents, ratios (Unit 1)
- **Algebra**: equations, exponents, roots, quadratics, inequalities, functions (Units 2–3)
- **Word problems**: stories that hide an equation, rates, work, mixtures (Unit 4)
- **Statistics and sets**: averages, median, standard deviation, overlapping groups (Unit 5)
- **Number properties**: divisibility, primes, remainders, odd and even (Unit 6)
- **Counting and probability** (Unit 7)

Geometry is **not** on the GMAT Focus Edition. Older Official Guides still have geometry questions; the course tells you which numbers to skip.`,
      `Matematika maktab darajasida. U bir necha guruhga bo‘linadi va kursda har biriga bitta bo‘lim bor:
- **Arifmetika**: kasrlar, o‘nli kasrlar, foizlar, nisbatlar (1-bo‘lim)
- **Algebra**: tenglamalar, darajalar, ildizlar, kvadrat tenglamalar, tengsizliklar, funksiyalar (2–3-bo‘limlar)
- **Matnli masalalar**: ichida tenglama yashiringan hikoyalar, tezlik, ish, aralashmalar (4-bo‘lim)
- **Statistika va to‘plamlar**: o‘rtacha, mediana, standart chetlanish, kesishuvchi guruhlar (5-bo‘lim)
- **Sonlarning xossalari**: bo‘linish, tub sonlar, qoldiqlar, juft va toq (6-bo‘lim)
- **Kombinatorika va ehtimollik** (7-bo‘lim)

Geometriya GMAT Focus Edition’da **yo‘q**. Eski Official Guide kitoblarida geometriya savollari hali bor; kurs qaysi raqamlarni o‘tkazib yuborishni aytadi.`,
      `Математика школьного уровня. Она делится на несколько семейств, и на каждое в курсе есть раздел:
- **Арифметика**: дроби, десятичные дроби, проценты, отношения (раздел 1)
- **Алгебра**: уравнения, степени, корни, квадратные уравнения, неравенства, функции (разделы 2–3)
- **Текстовые задачи**: истории, в которых спрятано уравнение, скорость, работа, смеси (раздел 4)
- **Статистика и множества**: среднее, медиана, стандартное отклонение, пересекающиеся группы (раздел 5)
- **Свойства чисел**: делимость, простые числа, остатки, чётность (раздел 6)
- **Комбинаторика и вероятность** (раздел 7)

Геометрии в GMAT Focus Edition **нет**. В старых Official Guide геометрия ещё встречается; курс подскажет, какие номера пропустить.`),
    h('How the score is made', 'Ball qanday hosil bo‘ladi', 'Как складывается балл'),
    p(`The section is **adaptive**. The computer starts at medium difficulty; after a right answer the next question tends to be harder, after a wrong one it tends to be easier. Your score depends on how many questions you get right **and** how hard they were. The Quant score runs from **60 to 90**.

Three rules follow from this:
- **Unanswered questions are expensive.** Running out of time with questions left costs more than guessing on them. Always pick a letter.
- **You can bookmark** questions and, if time remains at the end, **change up to 3 answers**.
- **No single question is worth five minutes.** A hard question you get wrong costs less than the three easier questions you would miss by rushing at the end.`,
      `Bo‘lim **adaptiv**. Kompyuter o‘rta qiyinlikdan boshlaydi; to‘g‘ri javobdan keyin keyingi savol odatda qiyinroq, noto‘g‘ri javobdan keyin osonroq bo‘ladi. Balingiz nechta savolga to‘g‘ri javob berganingizga **va** ular qanchalik qiyin bo‘lganiga bog‘liq. Quant bali **60 dan 90 gacha**.

Bundan uchta qoida kelib chiqadi:
- **Javobsiz savollar qimmat.** Vaqt tugab, savollar qolib ketishi ularga taxminiy javob berishdan ko‘ra ko‘proq zarar keltiradi. Har doim biror harfni tanlang.
- Savollarga **xatcho‘p qo‘yish** mumkin va oxirida vaqt qolsa, **3 tagacha javobni o‘zgartirish** mumkin.
- **Hech bir savol besh daqiqaga arzimaydi.** Noto‘g‘ri javob berilgan bitta qiyin savol oxirida shoshilib xato qilinadigan uchta osonroq savoldan arzonroq.`,
      `Раздел **адаптивный**. Компьютер начинает со средней сложности; после верного ответа следующий вопрос обычно сложнее, после неверного — легче. Балл зависит от того, сколько вопросов вы решили верно **и** насколько они были сложными. Балл Quant — от **60 до 90**.

Отсюда три правила:
- **Пропущенные вопросы дорого стоят.** Если время кончилось и вопросы остались, это хуже, чем угадать ответы. Всегда выбирайте букву.
- Можно **ставить закладки** и, если в конце останется время, **изменить до 3 ответов**.
- **Ни один вопрос не стоит пяти минут.** Один сложный вопрос, решённый неверно, обходится дешевле, чем три лёгких, проваленных из-за спешки в конце.`),
    why(`Each question is a short measurement. Spending 6 minutes on one question gives the test one more data point about you, while 3 rushed questions at the end give it three bad data points. Time is the resource you are managing, so spend it where it buys the most right answers.`,
      `Har bir savol — qisqa o‘lchov. Bitta savolga 6 daqiqa sarflash test uchun siz haqingizda bitta qo‘shimcha ma’lumot beradi, oxirida shoshilib yechilgan 3 ta savol esa uchta yomon ma’lumot beradi. Siz boshqaradigan resurs — vaqt, shuning uchun uni eng ko‘p to‘g‘ri javob keltiradigan joyga sarflang.`,
      `Каждый вопрос — короткое измерение. 6 минут на один вопрос дают тесту ещё одну точку данных о вас, а 3 вопроса, решённые в спешке в конце, дают три плохие точки. Вы управляете временем, поэтому тратьте его там, где оно приносит больше всего верных ответов.`),
    h('Understand, Plan, Solve', 'Tushun, Rejala, Yech', 'Понять, спланировать, решить'),
    p(`All the Quant uses a three-step process for every question. Learn it now; every lesson builds on it.
1. **Understand.** Read the whole question. On the noteboard, jot down what is given and, separately, **what is asked**. Glance at the answer choices: are they numbers far apart, close together, or expressions with variables?
2. **Plan.** Before calculating, decide how: straight algebra, testing numbers, working backwards from the choices, or estimating. If after about 45 seconds you have no plan, that is a signal to guess.
3. **Solve.** Do the work in clear lines. Then reread the question and check that your number answers **what was asked**.`,
      `All the Quant har bir savol uchun uch bosqichli jarayondan foydalanadi. Uni hozir o‘rganing; har bir dars shunga tayanadi.
1. **Tushun (Understand).** Savolni to‘liq o‘qing. Yozuv taxtasiga nima berilganini va alohida **nima so‘ralayotganini** yozing. Javob variantlariga qarang: ular bir-biridan uzoq sonlarmi, yaqin sonlarmi yoki o‘zgaruvchili ifodalarmi?
2. **Rejala (Plan).** Hisoblashdan oldin qanday yechishni hal qiling: to‘g‘ridan-to‘g‘ri algebra, sonlarni sinab ko‘rish, variantlardan orqaga qarab ishlash yoki taxminiy hisoblash. Taxminan 45 soniyadan keyin ham reja bo‘lmasa, bu taxmin qilish vaqti kelganini bildiradi.
3. **Yech (Solve).** Ishni aniq qatorlarda bajaring. Keyin savolni qayta o‘qing va sonigiz **so‘ralgan narsaga** javob ekanini tekshiring.`,
      `В All the Quant для каждого вопроса используется процесс из трёх шагов. Выучите его сейчас: на нём строится каждый урок.
1. **Понять (Understand).** Прочитайте вопрос целиком. Запишите на доске, что дано, и отдельно — **что спрашивают**. Взгляните на варианты: это далёкие друг от друга числа, близкие числа или выражения с переменными?
2. **Спланировать (Plan).** До вычислений решите, как действовать: прямая алгебра, подстановка чисел, решение от вариантов ответа или прикидка. Если примерно через 45 секунд плана нет, это сигнал угадать.
3. **Решить (Solve).** Записывайте решение чёткими строками. Затем перечитайте вопрос и проверьте, что ваше число отвечает **на то, что спросили**.`),
    ex({
      title: T('Read what is asked', 'Nima so‘ralganini o‘qing', 'Читайте, что спрашивают'),
      q: T(`A shirt costs \\$40 after a 20% discount. What was the price before the discount?

(A) \\$32 (B) \\$48 (C) \\$50 (D) \\$52 (E) \\$60`,
        `Ko‘ylak 20% chegirmadan keyin \\$40 turadi. Chegirmadan oldin narxi qancha edi?

(A) \\$32 (B) \\$48 (C) \\$50 (D) \\$52 (E) \\$60`,
        `Рубашка стоит \\$40 после скидки 20%. Какой была цена до скидки?

(A) \\$32 (B) \\$48 (C) \\$50 (D) \\$52 (E) \\$60`),
      steps: [
        T('**Understand.** Given: price after the discount is \\$40, the discount is 20% of the *original* price. Asked: the original price.', '**Tushun.** Berilgan: chegirmadan keyingi narx \\$40, chegirma *dastlabki* narxning 20% i. So‘ralgan: dastlabki narx.', '**Понять.** Дано: цена после скидки \\$40, скидка — 20% от *исходной* цены. Спрашивают: исходную цену.'),
        T('**Plan.** After a 20% discount you pay 80% of the original: $0.8 \\times P = 40$.', '**Rejala.** 20% chegirmadan keyin dastlabki narxning 80% ini to‘laysiz: $0.8 \\times P = 40$.', '**План.** После скидки 20% вы платите 80% исходной цены: $0.8 \\times P = 40$.'),
        T('**Solve.** $P = 40 \\div 0.8 = 50$. Check: 20% of 50 is 10, and $50 - 10 = 40$. Correct.', '**Yech.** $P = 40 \\div 0.8 = 50$. Tekshiruv: 50 ning 20% i 10, $50 - 10 = 40$. To‘g‘ri.', '**Решить.** $P = 40 \\div 0.8 = 50$. Проверка: 20% от 50 — это 10, и $50 - 10 = 40$. Верно.'),
      ],
      a: T('**Answer: (C) \\$50.** The trap is (B) \\$48: it adds 20% *of 40*, but the discount was 20% of the original price.', '**Javob: (C) \\$50.** Tuzoq — (B) \\$48: u *40 ning* 20% ini qo‘shadi, lekin chegirma dastlabki narxning 20% i edi.', '**Ответ: (C) \\$50.** Ловушка — (B) \\$48: здесь прибавлено 20% *от 40*, а скидка была 20% от исходной цены.'),
    }),
    ex({
      title: T('The question asks for an expression', 'Savol ifodani so‘raydi', 'Спрашивают выражение'),
      q: T(`If $3x + 7 = 22$, what is the value of $6x - 5$?

(A) 5 (B) 15 (C) 25 (D) 30 (E) 39`,
        `Agar $3x + 7 = 22$ bo‘lsa, $6x - 5$ ning qiymati nechaga teng?

(A) 5 (B) 15 (C) 25 (D) 30 (E) 39`,
        `Если $3x + 7 = 22$, чему равно $6x - 5$?

(A) 5 (B) 15 (C) 25 (D) 30 (E) 39`),
      steps: [
        T('**Understand.** Asked: $6x - 5$, not $x$. Write that on the noteboard first.', '**Tushun.** So‘ralgan: $x$ emas, $6x - 5$. Buni avval taxtaga yozing.', '**Понять.** Спрашивают $6x - 5$, а не $x$. Сначала запишите это на доске.'),
        T('**Solve.** $3x = 15$, so $x = 5$. Then $6x - 5 = 30 - 5 = 25$.', '**Yech.** $3x = 15$, demak $x = 5$. Keyin $6x - 5 = 30 - 5 = 25$.', '**Решить.** $3x = 15$, значит $x = 5$. Тогда $6x - 5 = 30 - 5 = 25$.'),
      ],
      a: T('**Answer: (C) 25.** Choice (A) is $x$ itself, placed there for people who stop too early.', '**Javob: (C) 25.** (A) varianti — bu $x$ ning o‘zi, erta to‘xtaganlar uchun qo‘yilgan.', '**Ответ: (C) 25.** Вариант (A) — это сам $x$, он для тех, кто остановился слишком рано.'),
    }),
    trap(`**Answering a different question.** The GMAT puts the value of an intermediate step among the choices. If the question asks for the original price, the discount, or $x + 1$, the number you found along the way is waiting there as a wrong answer. Always reread the last sentence before you choose.`,
      `**Boshqa savolga javob berish.** GMAT oraliq qadamning qiymatini variantlar orasiga qo‘yadi. Savol dastlabki narxni, chegirmani yoki $x + 1$ ni so‘rasa, yo‘l-yo‘lakay topgan soningiz u yerda noto‘g‘ri javob sifatida kutib turadi. Tanlashdan oldin har doim oxirgi gapni qayta o‘qing.`,
      `**Ответ на другой вопрос.** GMAT кладёт среди вариантов значение промежуточного шага. Если спрашивают исходную цену, размер скидки или $x + 1$, число, найденное по дороге, уже ждёт вас там как неверный ответ. Всегда перечитывайте последнее предложение перед выбором.`),
    h('The shapes questions come in', 'Savollarning ko‘rinishlari', 'Типы вопросов по форме'),
    p(`All 21 questions have five choices, but they come in recognizable shapes. The app tags each practice question with its shape, so the analysis can show which shapes cost you points:
- **Pure calculation**: "What is the value of …?" Simplify before computing.
- **Word problem**: a story that hides an equation.
- **Variables in choices**: answers like $\\frac{x+2}{y}$. Smart numbers work well.
- **Must / could be true**: test cases and look for a counterexample.
- **Roman numerals**: "I only, I and II, …". Check the statement that appears in the most choices first.
- **Greatest / least possible**: push the numbers to their limits.
- **Approximation**: "closest to". Round smartly.
- **Statistics from data**: a short list or table.`,
      `21 ta savolning hammasida beshta variant bor, lekin ular taniladigan ko‘rinishlarda keladi. Ilova har bir mashq savoliga uning ko‘rinishini belgilaydi, shunda tahlil qaysi ko‘rinish sizga ball yo‘qotayotganini ko‘rsatadi:
- **Sof hisoblash**: "What is the value of …?" Hisoblashdan oldin soddalashtiring.
- **Matnli masala**: ichida tenglama yashiringan hikoya.
- **Javoblarda o‘zgaruvchilar**: $\\frac{x+2}{y}$ kabi javoblar. Qulay sonlar yaxshi ishlaydi.
- **Albatta / bo‘lishi mumkin (must / could be true)**: holatlarni sinang va qarshi misol qidiring.
- **Rim raqamlari**: "I only, I and II, …". Avval eng ko‘p variantda uchraydigan tasdiqni tekshiring.
- **Eng katta / eng kichik qiymat**: sonlarni chegaragacha suring.
- **Taxminiy javob**: "closest to". Aqlli yaxlitlang.
- **Ma’lumotdan statistika**: qisqa ro‘yxat yoki jadval.`,
      `У всех 21 вопроса пять вариантов, но вопросы бывают узнаваемых форм. Приложение помечает каждый тренировочный вопрос его формой, чтобы анализ показал, какие формы стоят вам баллов:
- **Чистое вычисление**: "What is the value of …?" Сначала упрощайте.
- **Текстовая задача**: история, в которой спрятано уравнение.
- **Переменные в ответах**: ответы вида $\\frac{x+2}{y}$. Хорошо работают удобные числа.
- **Обязательно / может быть верно (must / could be true)**: проверяйте случаи и ищите контрпример.
- **Римские варианты**: "I only, I and II, …". Сначала проверьте утверждение, которое встречается в большинстве вариантов.
- **Наибольшее / наименьшее**: доводите числа до границ.
- **Приближённый ответ**: "closest to". Округляйте с умом.
- **Статистика по данным**: короткий список или таблица.`),
    tip(`Use the same layout on the noteboard for every question: the question number in a corner, givens on the left, **what is asked** boxed at the top. When you come back to a bookmarked question, you will find your work in seconds.`,
      `Har bir savol uchun yozuv taxtasida bir xil tartibdan foydalaning: burchakda savol raqami, chapda berilganlar, tepada ramkaga olingan **so‘ralgan narsa**. Xatcho‘p qo‘yilgan savolga qaytganingizda, ishingizni bir necha soniyada topasiz.`,
      `Используйте одну и ту же раскладку на доске для каждого вопроса: номер вопроса в углу, данные слева, **что спрашивают** — в рамке сверху. Вернувшись к вопросу с закладкой, вы найдёте свои записи за секунды.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T('On average, how much time do you have per question in the GMAT Focus Quant section?', 'GMAT Focus Quant bo‘limida o‘rtacha har bir savolga qancha vaqt beriladi?', 'Сколько в среднем времени приходится на один вопрос в разделе Quant GMAT Focus?'), ch: [T(`1 min 30 s`, `1 daq 30 s`, `1 мин 30 с`), T(`1 min 48 s`, `1 daq 48 s`, `1 мин 48 с`), T(`2 min`, `2 daq`, `2 мин`), T(`2 min 8 s`, `2 daq 8 s`, `2 мин 8 с`), T(`2 min 30 s`, `2 daq 30 s`, `2 мин 30 с`)], a: 3,
      ex: T('45 minutes for 21 questions: $45 \\div 21 \\approx 2.14$ minutes, which is about 2 minutes 8 seconds.', '21 ta savolga 45 daqiqa: $45 \\div 21 \\approx 2.14$ daqiqa, ya’ni taxminan 2 daqiqa 8 soniya.', '45 минут на 21 вопрос: $45 \\div 21 \\approx 2.14$ минуты, то есть около 2 минут 8 секунд.') }),
    Q({ d: 'e', shape: 'calc', q: T('Which of these topics is **not** tested in the GMAT Focus Quant section?', 'Quyidagi mavzulardan qaysi biri GMAT Focus Quant bo‘limida **tekshirilmaydi**?', 'Какая из этих тем **не** проверяется в разделе Quant GMAT Focus?'), ch: [T('Areas of circles', 'Doira yuzasi', 'Площади кругов'), T('Percents', 'Foizlar', 'Проценты'), T('Probability', 'Ehtimollik', 'Вероятность'), T('Remainders', 'Qoldiqlar', 'Остатки'), T('Word problems', 'Matnli masalalar', 'Текстовые задачи')], a: 0,
      ex: T('Geometry, including circles, was removed in the Focus Edition. The other four are all tested.', 'Geometriya, jumladan doiralar, Focus Edition’da olib tashlangan. Qolgan to‘rttasi tekshiriladi.', 'Геометрию, включая круги, убрали в Focus Edition. Остальные четыре темы проверяются.') }),
    Q({ d: 'e', shape: 'calc', tag: 'lin', q: T('If $2y - 3 = 11$, what is the value of $4y + 1$?', 'Agar $2y - 3 = 11$ bo‘lsa, $4y + 1$ ning qiymati nechaga teng?', 'Если $2y - 3 = 11$, чему равно $4y + 1$?'), ch: [M('7'), M('14'), M('25'), M('28'), M('29')], a: 4,
      ex: T('$2y = 14$, so $y = 7$ and $4y + 1 = 28 + 1 = 29$. Choice (A) is $y$ itself: a reminder to answer what is asked.', '$2y = 14$, demak $y = 7$ va $4y + 1 = 28 + 1 = 29$. (A) varianti — $y$ ning o‘zi: so‘ralgan narsaga javob berishni eslatadi.', '$2y = 14$, значит $y = 7$ и $4y + 1 = 28 + 1 = 29$. Вариант (A) — сам $y$: напоминание отвечать на заданный вопрос.') }),
    Q({ d: 'm', shape: 'word', tag: 'pct', q: T('A jacket costs \\$60 after a 25% discount. What was the price before the discount?', 'Kurtka 25% chegirmadan keyin \\$60 turadi. Chegirmadan oldin narxi qancha edi?', 'Куртка стоит \\$60 после скидки 25%. Какой была цена до скидки?'), ch: [M('\\$75'), M('\\$80'), M('\\$84'), M('\\$85'), M('\\$90')], a: 1,
      ex: T('You pay 75% of the original: $0.75P = 60$, so $P = 80$. Check: 25% of 80 is 20, and $80 - 20 = 60$. (A) adds 25% of 60, which is the trap.', 'Dastlabki narxning 75% ini to‘laysiz: $0.75P = 60$, demak $P = 80$. Tekshiruv: 80 ning 25% i 20, $80 - 20 = 60$. (A) 60 ning 25% ini qo‘shadi — bu tuzoq.', 'Вы платите 75% исходной цены: $0.75P = 60$, значит $P = 80$. Проверка: 25% от 80 — это 20, и $80 - 20 = 60$. (A) прибавляет 25% от 60 — это ловушка.') }),
    Q({ d: 'e', shape: 'calc', q: T('At the end of the Quant section, if time remains, how many of your answers can you change?', 'Quant bo‘limi oxirida vaqt qolsa, nechta javobingizni o‘zgartira olasiz?', 'Сколько ответов можно изменить в конце раздела Quant, если осталось время?'), ch: [T('None', 'Hech biri', 'Ни одного'), M('1'), M('2'), M('3'), T('Any number', 'Istalgancha', 'Сколько угодно')], a: 3,
      ex: T('In the Focus Edition you can review bookmarked questions and edit up to 3 answers per section.', 'Focus Edition’da xatcho‘p qo‘yilgan savollarni ko‘rib chiqib, har bir bo‘limda 3 tagacha javobni o‘zgartirish mumkin.', 'В Focus Edition можно просмотреть вопросы с закладками и изменить до 3 ответов в каждом разделе.') }),
    Q({ d: 'm', shape: 'word', tag: 'fdp', q: T('Sara read $\\frac{1}{3}$ of a book on Monday and half of the remaining pages on Tuesday. What fraction of the book is still unread?', 'Sara dushanba kuni kitobning $\\frac{1}{3}$ qismini, seshanba kuni esa qolgan sahifalarning yarmini o‘qidi. Kitobning qancha qismi hali o‘qilmagan?', 'Сара прочитала $\\frac{1}{3}$ книги в понедельник и половину оставшихся страниц во вторник. Какая часть книги ещё не прочитана?'), ch: [M('$\\frac{1}{6}$'), M('$\\frac{1}{4}$'), M('$\\frac{1}{3}$'), M('$\\frac{1}{2}$'), M('$\\frac{2}{3}$')], a: 2,
      ex: T('After Monday, $\\frac{2}{3}$ is left. Half of that is $\\frac{1}{3}$, read on Tuesday, so $\\frac{1}{3}$ is still unread. (A) subtracts $\\frac{1}{2}$ of the whole book, but the half was of the *remaining* part.', 'Dushanbadan keyin $\\frac{2}{3}$ qoladi. Uning yarmi $\\frac{1}{3}$, u seshanba kuni o‘qilgan, demak $\\frac{1}{3}$ o‘qilmagan. (A) butun kitobning $\\frac{1}{2}$ ini ayiradi, lekin yarmi *qolgan* qismdan edi.', 'После понедельника осталось $\\frac{2}{3}$. Половина этого, $\\frac{1}{3}$, прочитана во вторник, значит не прочитано $\\frac{1}{3}$. (A) вычитает $\\frac{1}{2}$ всей книги, а половина была от *оставшейся* части.') }),
  ],
  prac: [
    Q({ d: 'e', shape: 'word', tag: 'lin', q: T('Adult tickets cost \\$12 and child tickets cost \\$7. A group of 9 people paid \\$88 in total. How many adults were in the group?', 'Kattalar chiptasi \\$12, bolalar chiptasi \\$7 turadi. 9 kishilik guruh jami \\$88 to‘ladi. Guruhda nechta katta odam bor edi?', 'Билет для взрослого стоит \\$12, для ребёнка — \\$7. Группа из 9 человек заплатила всего \\$88. Сколько в группе взрослых?'), ch: [M('3'), M('4'), M('5'), M('6'), M('7')], a: 2,
      ex: T('With $a$ adults: $12a + 7(9 - a) = 88$, so $5a + 63 = 88$ and $a = 5$. You could also test the choices: 5 adults and 4 children give $60 + 28 = 88$.', '$a$ ta katta bo‘lsa: $12a + 7(9 - a) = 88$, ya’ni $5a + 63 = 88$ va $a = 5$. Variantlarni sinash ham mumkin: 5 katta va 4 bola $60 + 28 = 88$ beradi.', 'Пусть взрослых $a$: $12a + 7(9 - a) = 88$, то есть $5a + 63 = 88$ и $a = 5$. Можно и проверить варианты: 5 взрослых и 4 ребёнка дают $60 + 28 = 88$.') }),
    Q({ d: 'e', shape: 'calc', tag: 'pct', q: T('What is 30% of 50% of 240?', '240 ning 50% ining 30% i nechaga teng?', 'Сколько составляет 30% от 50% от 240?'), ch: [M('24'), M('36'), M('48'), M('72'), M('120')], a: 1,
      ex: T('50% of 240 is 120, and 30% of 120 is 36.', '240 ning 50% i 120, 120 ning 30% i 36.', '50% от 240 — это 120, а 30% от 120 — это 36.') }),
    Q({ d: 'e', shape: 'word', tag: 'lin', q: T('A number is doubled and then increased by 9. The result is 35. What is the number?', 'Son ikki baravar oshirildi, keyin unga 9 qo‘shildi. Natija 35. Bu qaysi son?', 'Число удвоили, а затем увеличили на 9. Получилось 35. Какое это число?'), ch: [M('13'), M('17'), M('22'), M('26'), M('44')], a: 0,
      ex: T('$2n + 9 = 35$, so $2n = 26$ and $n = 13$. Working backwards also works: undo "+9" to get 26, undo "doubled" to get 13.', '$2n + 9 = 35$, demak $2n = 26$ va $n = 13$. Orqaga ishlash ham mumkin: "+9" ni bekor qilsak 26, "ikki baravar"ni bekor qilsak 13.', '$2n + 9 = 35$, значит $2n = 26$ и $n = 13$. Можно и в обратную сторону: отменяем «+9» — получаем 26, отменяем «удвоили» — 13.') }),
    Q({ d: 'm', shape: 'word', tag: 'lin', q: T('Ali has twice as many books as Bo. After Ali gives Bo 6 books, they have the same number. How many books does Bo have **now**?', 'Alida Bodan ikki baravar ko‘p kitob bor. Ali Boga 6 ta kitob bergach, ularda kitoblar soni tenglashdi. Boda **hozir** nechta kitob bor?', 'У Али вдвое больше книг, чем у Бо. Когда Али отдал Бо 6 книг, книг у них стало поровну. Сколько книг у Бо **сейчас**?'), ch: [M('6'), M('12'), M('15'), M('16'), M('18')], a: 4,
      ex: T('Let Bo start with $b$, so Ali has $2b$. Then $2b - 6 = b + 6$, so $b = 12$. Bo now has $12 + 6 = 18$. (B) is Bo’s starting number: the question asks for now.', 'Boda boshida $b$ ta bo‘lsin, Alida $2b$ ta. Unda $2b - 6 = b + 6$, ya’ni $b = 12$. Boda hozir $12 + 6 = 18$ ta. (B) — Boning boshlang‘ich soni: savol hozirgisini so‘raydi.', 'Пусть у Бо сначала $b$ книг, у Али $2b$. Тогда $2b - 6 = b + 6$, то есть $b = 12$. Сейчас у Бо $12 + 6 = 18$. (B) — начальное число у Бо, а спрашивают про сейчас.') }),
  ],
  cards: [
    card(T('Quant section format?', 'Quant bo‘limi formati?', 'Формат раздела Quant?'), T('21 Problem Solving questions, 45 minutes, 5 choices each, no calculator.', '21 ta Problem Solving savoli, 45 daqiqa, har birida 5 variant, kalkulyatorsiz.', '21 вопрос Problem Solving, 45 минут, по 5 вариантов, без калькулятора.')),
    card(T('Average time per question?', 'Bir savolga o‘rtacha vaqt?', 'Среднее время на вопрос?'), T('About 2:08 ($45 \\div 21$).', 'Taxminan 2:08 ($45 \\div 21$).', 'Около 2:08 ($45 \\div 21$).')),
    card(T('The three steps for every question?', 'Har bir savol uchun uch qadam?', 'Три шага для каждого вопроса?'), T('Understand (given and asked), Plan (pick a method), Solve (and check you answered what was asked).', 'Tushun (berilgan va so‘ralgan), Rejala (usul tanla), Yech (va so‘ralganga javob berganingni tekshir).', 'Понять (что дано и что спрашивают), спланировать (выбрать метод), решить (и проверить, что ответили на вопрос).')),
  ],
  next: T(`**All the Quant, chapter 1.** Read: *Scoring on the GMAT*, *Changing Your Answers*, *Content*, *The Six Problem Types* (only the Problem Solving part), *Content and Strategy on the GMAT* and *Understand, Plan, Solve*.

Skip the Data Sufficiency, Table Analysis, Graphics Interpretation, Multi-Source Reasoning and Two-Part Analysis sections: they belong to Data Insights.`,
    `**All the Quant, 1-bob.** O‘qing: *Scoring on the GMAT*, *Changing Your Answers*, *Content*, *The Six Problem Types* (faqat Problem Solving qismi), *Content and Strategy on the GMAT* va *Understand, Plan, Solve*.

Data Sufficiency, Table Analysis, Graphics Interpretation, Multi-Source Reasoning va Two-Part Analysis qismlarini o‘tkazib yuboring: ular Data Insights bo‘limiga tegishli.`,
    `**All the Quant, глава 1.** Прочитайте: *Scoring on the GMAT*, *Changing Your Answers*, *Content*, *The Six Problem Types* (только часть про Problem Solving), *Content and Strategy on the GMAT* и *Understand, Plan, Solve*.

Пропустите разделы Data Sufficiency, Table Analysis, Graphics Interpretation, Multi-Source Reasoning и Two-Part Analysis: они относятся к Data Insights.`),
};
