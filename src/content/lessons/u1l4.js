import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l4', tags: ['pct'], atq: { ch: '6' }, og: { tags: ['pct'], diff: ['e'] },
  title: T(`Percents`, `Foizlar`, `Проценты`),
  stand: T(
    `After this lesson you translate any percent sentence into an equation, find 10%, 5% and 1% in your head, and use the percent swap to make hard numbers easy.`,
    `Bu darsdan keyin istalgan foizli gapni tenglamaga o‘girasiz, 10%, 5% va 1% ni yoddan topasiz va qiyin sonlarni osonlashtirish uchun foiz almashtirishdan foydalanasiz.`,
    `После этого урока вы переводите любую фразу с процентами в уравнение, находите 10%, 5% и 1% в уме и пользуетесь перестановкой процентов, чтобы сделать трудные числа лёгкими.`),
  blocks: [
    h(`Percent means "per hundred"`, `Foiz "yuzdan" degani`, `Процент значит «на сотню»`),
    p(`$35\\%$ means 35 out of every 100: $35\\% = \\frac{35}{100} = 0.35$. To turn a percent into a decimal, move the decimal point **two places left**: $7\\% = 0.07$, $150\\% = 1.5$, $0.4\\% = 0.004$. To go back, move it two places right.`,
      `$35\\%$ har 100 dan 35 degani: $35\\% = \\frac{35}{100} = 0.35$. Foizni o‘nli kasrga aylantirish uchun vergulni **ikki xona chapga** suring: $7\\% = 0.07$, $150\\% = 1.5$, $0.4\\% = 0.004$. Orqaga qaytish uchun ikki xona o‘ngga suring.`,
      `$35\\%$ значит 35 из каждых 100: $35\\% = \\frac{35}{100} = 0.35$. Чтобы перевести проценты в десятичную дробь, сдвиньте запятую **на два знака влево**: $7\\% = 0.07$, $150\\% = 1.5$, $0.4\\% = 0.004$. Обратно — на два знака вправо.`),
    h(`Translate the sentence`, `Gapni tarjima qiling`, `Переведите фразу`),
    p(`Most percent questions are sentences you can translate word by word:
- **of** means multiply ($\\times$)
- **is** means equals ($=$)
- **what** is the unknown ($x$)
- **percent** means divide by 100

Three sentences, three equations:
- "What is 30% of 80?" becomes $x = 0.3 \\times 80 = 24$.
- "12 is what percent of 48?" becomes $12 = \\frac{x}{100} \\times 48$, so $x = 25$.
- "15 is 20% of what number?" becomes $15 = 0.2x$, so $x = 75$.`,
      `Foiz savollarining ko‘pchiligi so‘zma-so‘z tarjima qilinadigan gaplar (inglizcha so‘zlarga e’tibor bering):
- **of** (dan, ning) ko‘paytirish ($\\times$)
- **is** (teng) tenglik ($=$)
- **what** (nima, qancha) noma’lum ($x$)
- **percent** (foiz) 100 ga bo‘lish

Uch gap, uch tenglama:
- "80 ning 30% i qancha?" $x = 0.3 \\times 80 = 24$ bo‘ladi.
- "12 soni 48 ning necha foizi?" $12 = \\frac{x}{100} \\times 48$ bo‘ladi, demak $x = 25$.
- "15 qaysi sonning 20% i?" $15 = 0.2x$ bo‘ladi, demak $x = 75$.`,
      `Большинство вопросов на проценты — фразы, которые переводятся слово за словом (обратите внимание на английские слова):
- **of** («от») — умножение ($\\times$)
- **is** («равно») — знак равенства ($=$)
- **what** («что, сколько») — неизвестное ($x$)
- **percent** («процент») — деление на 100

Три фразы, три уравнения:
- «Сколько составляет 30% от 80?» даёт $x = 0.3 \\times 80 = 24$.
- «12 — это сколько процентов от 48?» даёт $12 = \\frac{x}{100} \\times 48$, значит $x = 25$.
- «15 — это 20% от какого числа?» даёт $15 = 0.2x$, значит $x = 75$.`),
    f(T(`\\text{of} \\to \\times \\qquad \\text{is} \\to \\,= \\qquad \\text{what} \\to x \\qquad \\text{percent} \\to \\div 100`, `\\text{of} \\to \\times \\qquad \\text{is} \\to \\,= \\qquad \\text{what} \\to x \\qquad \\text{percent} \\to \\div 100`, `\\text{of} \\to \\times \\qquad \\text{is} \\to \\,= \\qquad \\text{what} \\to x \\qquad \\text{percent} \\to \\div 100`),
      T(`Percent translation`, `Foizni tarjima qilish`, `Перевод процентов`)),
    ex({ title: T(`What percent of`, `Necha foizi`, `Сколько процентов от`),
      q: T(`18 is what percent of 72?

(A) 4% (B) 18% (C) 25% (D) 40% (E) 400%`, `18 soni 72 ning necha foizi?

(A) 4% (B) 18% (C) 25% (D) 40% (E) 400%`, `18 — это сколько процентов от 72?

(A) 4% (B) 18% (C) 25% (D) 40% (E) 400%`),
      steps: [
        T(`**Translate:** $18 = \\frac{x}{100} \\times 72$.`, `**Tarjima qiling:** $18 = \\frac{x}{100} \\times 72$.`, `**Переведите:** $18 = \\frac{x}{100} \\times 72$.`),
        T(`**Solve:** $\\frac{18}{72} = \\frac{1}{4} = 25\\%$.`, `**Yeching:** $\\frac{18}{72} = \\frac{1}{4} = 25\\%$.`, `**Решите:** $\\frac{18}{72} = \\frac{1}{4} = 25\\%$.`),
      ],
      a: T(`**Answer: (C) 25%.** (E) answers the reverse question: 72 is 400% of 18.`, `**Javob: (C) 25%.** (E) teskari savolga javob: 72 soni 18 ning 400% i.`, `**Ответ: (C) 25%.** (E) отвечает на обратный вопрос: 72 — это 400% от 18.`) }),
    h(`Mental benchmarks: 10%, 5%, 1%`, `Yoddan mezonlar: 10%, 5%, 1%`, `Ориентиры в уме: 10%, 5%, 1%`),
    p(`- **10%**: move the decimal point one place left. 10% of 260 is 26.
- **5%**: half of 10%. 5% of 260 is 13.
- **1%**: move the decimal point two places left. 1% of 260 is 2.6.

Build other percents from these pieces: $35\\% = 10\\% + 10\\% + 10\\% + 5\\%$, so 35% of 260 is $26 + 26 + 26 + 13 = 91$. A 15% tip is 10% plus half of that.`,
      `- **10%**: vergulni bir xona chapga suring. 260 ning 10% i 26.
- **5%**: 10% ning yarmi. 260 ning 5% i 13.
- **1%**: vergulni ikki xona chapga suring. 260 ning 1% i 2.6.

Boshqa foizlarni shu bo‘laklardan yig‘ing: $35\\% = 10\\% + 10\\% + 10\\% + 5\\%$, demak 260 ning 35% i $26 + 26 + 26 + 13 = 91$. 15% choychaqa 10% va uning yarmi.`,
      `- **10%**: сдвиньте запятую на один знак влево. 10% от 260 это 26.
- **5%**: половина от 10%. 5% от 260 это 13.
- **1%**: сдвиньте запятую на два знака влево. 1% от 260 это 2.6.

Остальные проценты собирайте из этих кусочков: $35\\% = 10\\% + 10\\% + 10\\% + 5\\%$, значит 35% от 260 это $26 + 26 + 26 + 13 = 91$. Чаевые 15% — это 10% плюс половина от них.`),
    h(`The percent swap`, `Foiz almashtirish`, `Перестановка процентов`),
    p(`Here is a shortcut that feels like a trick but is plain arithmetic: **$x\\%$ of $y$ equals $y\\%$ of $x$.**

8% of 50 looks awkward, but 50% of 8 is obviously 4. 16% of 25 is 25% of 16, which is 4. Whenever one number is friendly as a percent (50, 25, 20, 10), swap.`,
      `Hiyla kabi tuyuladigan, lekin oddiy arifmetika bo‘lgan qisqa yo‘l: **$y$ ning $x\\%$ i $x$ ning $y\\%$ iga teng.**

50 ning 8% i noqulay ko‘rinadi, lekin 8 ning 50% i aniq 4. 25 ning 16% i 16 ning 25% i, ya’ni 4. Sonlardan biri foiz sifatida qulay bo‘lsa (50, 25, 20, 10), almashtiring.`,
      `Приём, который кажется фокусом, но это простая арифметика: **$x\\%$ от $y$ равно $y\\%$ от $x$.**

8% от 50 выглядит неудобно, а 50% от 8 — очевидно 4. 16% от 25 — это 25% от 16, то есть 4. Если одно из чисел удобно как процент (50, 25, 20, 10), меняйте местами.`),
    why(`Both sides equal $\\frac{x \\times y}{100}$. Multiplication does not care about order, so which number you call "the percent" and which "the amount" is your choice. Pick the version your head can do.`,
      `Ikkala tomon ham $\\frac{x \\times y}{100}$ ga teng. Ko‘paytirish tartibga qaramaydi, shuning uchun qaysi sonni "foiz", qaysini "miqdor" deyishni o‘zingiz tanlaysiz. Boshingiz bajara oladigan variantni tanlang.`,
      `Обе стороны равны $\\frac{x \\times y}{100}$. Умножению всё равно, в каком порядке, поэтому какое число назвать «процентом», а какое «количеством», решаете вы. Выбирайте вариант, который считается в уме.`),
    ex({ title: T(`Benchmarks in action`, `Mezonlar amalda`, `Ориентиры в деле`),
      q: T(`What is 35% of 260?

(A) 78 (B) 85 (C) 91 (D) 96 (E) 104`, `260 ning 35% i nechaga teng?

(A) 78 (B) 85 (C) 91 (D) 96 (E) 104`, `Сколько составляет 35% от 260?

(A) 78 (B) 85 (C) 91 (D) 96 (E) 104`),
      steps: [
        T(`**10%** of 260 is 26, so **30%** is 78.`, `260 ning **10%** i 26, demak **30%** i 78.`, `**10%** от 260 это 26, значит **30%** это 78.`),
        T(`**5%** is half of 26, which is 13. Total: $78 + 13 = 91$.`, `**5%** 26 ning yarmi, ya’ni 13. Jami: $78 + 13 = 91$.`, `**5%** — половина от 26, то есть 13. Итого: $78 + 13 = 91$.`),
      ],
      a: T(`**Answer: (C) 91.** (A) stops at 30%; (E) is 40%.`, `**Javob: (C) 91.** (A) 30% da to‘xtaydi; (E) bu 40%.`, `**Ответ: (C) 91.** (A) останавливается на 30%; (E) — это 40%.`) }),
    h(`A percent of a percent`, `Foizning foizi`, `Процент от процента`),
    p(`"20% of 30% of 500" is a chain of "of"s, so multiply: $0.2 \\times 0.3 \\times 500 = 30$. Notice that 20% of 30% is **6%**, not 50%: percents of percents multiply, they do not add.`,
      `"500 ning 30% ining 20% i" "of" lar zanjiri, shuning uchun ko‘paytiring: $0.2 \\times 0.3 \\times 500 = 30$. E’tibor bering: 30% ning 20% i **6%**, 50% emas: foizning foizi ko‘paytiriladi, qo‘shilmaydi.`,
      `«20% от 30% от 500» — цепочка «от», поэтому умножайте: $0.2 \\times 0.3 \\times 500 = 30$. Заметьте: 20% от 30% — это **6%**, а не 50%: проценты от процентов перемножаются, а не складываются.`),
    ex({ title: T(`Two layers of percent`, `Ikki qavat foiz`, `Два слоя процентов`),
      q: T(`A club has 40 members. 25% of them play chess, and 30% of the chess players also play the piano. How many members play both?`, `Klubda 40 a’zo bor. Ularning 25% i shaxmat o‘ynaydi, shaxmatchilarning 30% i esa pianino ham chaladi. Nechta a’zo ikkalasini qiladi?`, `В клубе 40 участников. 25% из них играют в шахматы, а 30% шахматистов ещё и играют на пианино. Сколько участников делают и то, и другое?`),
      steps: [
        T(`**Chess players:** 25% of 40 is 10.`, `**Shaxmatchilar:** 40 ning 25% i 10.`, `**Шахматисты:** 25% от 40 это 10.`),
        T(`**Both:** 30% of those 10 is 3.`, `**Ikkalasi:** o‘sha 10 ning 30% i 3.`, `**И то и другое:** 30% от этих 10 — это 3.`),
      ],
      a: T(`**Answer: 3.** The second percent is of the chess players, not of the whole club.`, `**Javob: 3.** Ikkinchi foiz butun klubdan emas, shaxmatchilardan olinadi.`, `**Ответ: 3.** Второй процент берётся от шахматистов, а не от всего клуба.`) }),
    trap(`**The wrong base.** In "what percent of A is B", A comes after "of", so A is the whole and the answer is $\\frac{B}{A}$. "12 is what percent of 48?" is 25%, but "48 is what percent of 12?" is 400%. The GMAT puts both among the choices.`,
      `**Noto‘g‘ri asos.** "B soni A ning necha foizi" savolida A butun (inglizchada "of" dan keyin keladi), javob $\\frac{B}{A}$. "12 soni 48 ning necha foizi?" 25%, lekin "48 soni 12 ning necha foizi?" 400%. GMAT ikkalasini ham variantlarga qo‘yadi.`,
      `**Не та база.** В «B — это сколько процентов от A» целое — это A (по-английски стоит после "of"), и ответ $\\frac{B}{A}$. «12 — это сколько процентов от 48?» — 25%, а «48 — это сколько процентов от 12?» — 400%. GMAT кладёт оба среди вариантов.`),
    tip(`Underline the word right after "of" before you calculate. That number is the base: it goes on the bottom of the fraction or gets multiplied. Most percent errors are base errors, not arithmetic errors.`,
      `Hisoblashdan oldin "of" dan keyingi so‘zning tagiga chizing. O‘sha son asos: u kasr maxrajiga tushadi yoki ko‘paytiriladi. Foizdagi xatolarning aksariyati arifmetika emas, asos xatosi.`,
      `Перед расчётом подчеркните слово сразу после "of". Это число — база: оно идёт в знаменатель или на него умножают. Большинство ошибок с процентами — ошибки базы, а не арифметики.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is 30% of 80?`, `80 ning 30% i nechaga teng?`, `Сколько составляет 30% от 80?`),
      ch: [M('2.4'), M('8'), M('18'), M('24'), M('240')], a: 3,
      ex: T(`10% of 80 is 8, so 30% is 24.`, `80 ning 10% i 8, demak 30% i 24.`, `10% от 80 это 8, значит 30% это 24.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`12 is what percent of 48?`, `12 soni 48 ning necha foizi?`, `12 — это сколько процентов от 48?`),
      ch: [M('4%'), M('12%'), M('25%'), M('36%'), M('400%')], a: 2,
      ex: T(`$\\frac{12}{48} = \\frac{1}{4} = 25\\%$. (E) reverses the base.`, `$\\frac{12}{48} = \\frac{1}{4} = 25\\%$. (E) asosni teskari qiladi.`, `$\\frac{12}{48} = \\frac{1}{4} = 25\\%$. (E) переворачивает базу.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`15 is 20% of what number?`, `15 qaysi sonning 20% i?`, `15 — это 20% от какого числа?`),
      ch: [M('3'), M('12'), M('18'), M('30'), M('75')], a: 4,
      ex: T(`$15 = 0.2x$, so $x = 75$. Check: 10% of 75 is 7.5, and 20% is 15. (A) takes 20% of 15 instead.`, `$15 = 0.2x$, demak $x = 75$. Tekshiruv: 75 ning 10% i 7.5, 20% i 15. (A) aksincha 15 ning 20% ini oladi.`, `$15 = 0.2x$, значит $x = 75$. Проверка: 10% от 75 это 7.5, а 20% — 15. (A) берёт наоборот 20% от 15.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is 8% of 50?`, `50 ning 8% i nechaga teng?`, `Сколько составляет 8% от 50?`),
      ch: [M('0.4'), M('4'), M('6.25'), M('40'), M('400')], a: 1,
      ex: T(`Swap: 8% of 50 is 50% of 8, which is 4.`, `Almashtiring: 50 ning 8% i 8 ning 50% iga teng, ya’ni 4.`, `Поменяйте местами: 8% от 50 — это 50% от 8, то есть 4.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is 35% of 260?`, `260 ning 35% i nechaga teng?`, `Сколько составляет 35% от 260?`),
      ch: [M('91'), M('96'), M('104'), M('117'), M('130')], a: 0,
      ex: T(`10% is 26, so 30% is 78; 5% is 13. $78 + 13 = 91$. The other choices are 40%, 45% and 50% of 260, and 96.`, `10% 26, demak 30% 78; 5% 13. $78 + 13 = 91$. Boshqa variantlar 260 ning 40%, 45% va 50% i, hamda 96.`, `10% — это 26, значит 30% — 78; 5% — 13. $78 + 13 = 91$. Остальные варианты — 40%, 45% и 50% от 260, а также 96.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is 20% of 30% of 500?`, `500 ning 30% ining 20% i nechaga teng?`, `Сколько составляет 20% от 30% от 500?`),
      ch: [M('3'), M('6'), M('15'), M('30'), M('250')], a: 3,
      ex: T(`$0.2 \\times 0.3 = 0.06$, and 6% of 500 is 30. (E) adds the percents to 50%.`, `$0.2 \\times 0.3 = 0.06$, va 500 ning 6% i 30. (E) foizlarni qo‘shib 50% qiladi.`, `$0.2 \\times 0.3 = 0.06$, а 6% от 500 это 30. (E) складывает проценты в 50%.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'word', q: T(`In a survey of 250 people, 42 said they prefer tea. What percent of the people surveyed prefer tea?`, `250 kishi o‘rtasidagi so‘rovda 42 kishi choyni afzal ko‘rishini aytdi. So‘ralganlarning necha foizi choyni afzal ko‘radi?`, `В опросе 250 человек 42 сказали, что предпочитают чай. Сколько процентов опрошенных предпочитают чай?`),
      ch: [M('16.8%'), M('18%'), M('21%'), M('42%'), M('59.5%')], a: 0,
      ex: T(`$\\frac{42}{250} = \\frac{168}{1000} = 16.8\\%$. Doubling top and bottom twice turns the bottom into 1,000.`, `$\\frac{42}{250} = \\frac{168}{1000} = 16.8\\%$. Surat va maxrajni ikki marta ikkilantirish maxrajni 1,000 ga aylantiradi.`, `$\\frac{42}{250} = \\frac{168}{1000} = 16.8\\%$. Удвоив числитель и знаменатель дважды, получаем знаменатель 1,000.`) }),
    Q({ d: 'e', shape: 'word', q: T(`A store has 600 items, and 15% of them are on sale. How many items are not on sale?`, `Do‘konda 600 ta mahsulot bor, ularning 15% i chegirmada. Nechta mahsulot chegirmada emas?`, `В магазине 600 товаров, 15% из них по скидке. Сколько товаров не по скидке?`),
      ch: [M('90'), M('510'), M('540'), M('585'), M('590')], a: 1,
      ex: T(`Not on sale is 85%. 10% of 600 is 60 and 5% is 30, so 15% is 90 and $600 - 90 = 510$. (A) answers the wrong question.`, `Chegirmada emas 85%. 600 ning 10% i 60, 5% i 30, demak 15% i 90 va $600 - 90 = 510$. (A) boshqa savolga javob beradi.`, `Не по скидке 85%. 10% от 600 это 60, 5% — 30, значит 15% — 90 и $600 - 90 = 510$. (A) отвечает не на тот вопрос.`) }),
    Q({ d: 'm', shape: 'vars', q: T(`If $x$ is 40% of $y$ and $y$ is 25% of $z$, then $x$ is what percent of $z$?`, `Agar $x$ soni $y$ ning 40% i va $y$ soni $z$ ning 25% i bo‘lsa, $x$ soni $z$ ning necha foizi?`, `Если $x$ составляет 40% от $y$, а $y$ — 25% от $z$, то сколько процентов от $z$ составляет $x$?`),
      ch: [M('1%'), M('6.5%'), M('10%'), M('15%'), M('65%')], a: 2,
      ex: T(`$x = 0.4y = 0.4 \\times 0.25z = 0.1z$, so 10%. With smart numbers: $z = 100$, $y = 25$, $x = 10$.`, `$x = 0.4y = 0.4 \\times 0.25z = 0.1z$, demak 10%. Qulay sonlar bilan: $z = 100$, $y = 25$, $x = 10$.`, `$x = 0.4y = 0.4 \\times 0.25z = 0.1z$, то есть 10%. Удобными числами: $z = 100$, $y = 25$, $x = 10$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If 125% of a number is 80, what is 75% of the number?`, `Agar sonning 125% i 80 bo‘lsa, uning 75% i nechaga teng?`, `Если 125% числа равны 80, чему равны 75% этого числа?`),
      ch: [M('20'), M('32'), M('40'), M('45'), M('48')], a: 4,
      ex: T(`$1.25n = 80$, so $n = 64$ (since $1.25 = \\frac{5}{4}$, $n = 80 \\times \\frac{4}{5}$). Then 75% of 64 is $\\frac{3}{4} \\times 64 = 48$.`, `$1.25n = 80$, demak $n = 64$ ($1.25 = \\frac{5}{4}$ bo‘lgani uchun $n = 80 \\times \\frac{4}{5}$). Keyin 64 ning 75% i $\\frac{3}{4} \\times 64 = 48$.`, `$1.25n = 80$, значит $n = 64$ (так как $1.25 = \\frac{5}{4}$, $n = 80 \\times \\frac{4}{5}$). Тогда 75% от 64 это $\\frac{3}{4} \\times 64 = 48$.`) }),
  ],
  cards: [
    card(T(`Translate a percent sentence?`, `Foizli gapni qanday tarjima qilish kerak?`, `Как перевести фразу с процентами?`), T(`"of" means multiply, "is" means equals, "what" is $x$, "percent" means divide by 100.`, `"of" ko‘paytirish, "is" tenglik, "what" bu $x$, "percent" 100 ga bo‘lish.`, `"of" — умножение, "is" — равно, "what" — это $x$, "percent" — деление на 100.`)),
    card(T(`The percent swap?`, `Foiz almashtirish?`, `Перестановка процентов?`), T(`$x\\%$ of $y$ equals $y\\%$ of $x$. Example: 8% of 50 is 50% of 8, which is 4.`, `$y$ ning $x\\%$ i $x$ ning $y\\%$ iga teng. Misol: 50 ning 8% i 8 ning 50% i, ya’ni 4.`, `$x\\%$ от $y$ равно $y\\%$ от $x$. Пример: 8% от 50 — это 50% от 8, то есть 4.`)),
    card(T(`Find 10%, 5%, 1% quickly?`, `10%, 5%, 1% ni tez topish?`, `Быстро найти 10%, 5%, 1%?`), T(`10%: move the decimal one place left. 5%: half of that. 1%: move the decimal two places left.`, `10%: vergulni bir xona chapga. 5%: uning yarmi. 1%: vergulni ikki xona chapga.`, `10%: запятая на один знак влево. 5%: половина от этого. 1%: запятая на два знака влево.`)),
  ],
  next: T(`**All the Quant, chapter 6, Percents:** read Percents as Decimals, Percent-Of-Is-What and Fast Math: Percent Benchmarks. The percent change sections come in the next lesson.`,
    `**All the Quant, 6-bob, Percents:** Percents as Decimals, Percent-Of-Is-What va Fast Math: Percent Benchmarks bo‘limlarini o‘qing. Foiz o‘zgarishi bo‘limlari keyingi darsda.`,
    `**All the Quant, глава 6, Percents:** прочитайте Percents as Decimals, Percent-Of-Is-What и Fast Math: Percent Benchmarks. Разделы об изменении в процентах — в следующем уроке.`),
};
