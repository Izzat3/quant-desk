import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u0l2', tags: ['est'], atq: { ch: '5' }, og: { tags: ['est'] },
  title: T(`Estimation: when close is good enough`, `Taxmin qilish: qachon taxminiy javob yetarli`, `Оценка: когда «примерно» достаточно`),
  stand: T(
    `After this lesson you can tell from the answer choices how exact you need to be, round numbers so the errors cancel, and compare fractions against 1/2 without dividing.`,
    `Bu darsdan keyin javob variantlariga qarab qanchalik aniq hisoblash kerakligini bilasiz, xatolar bir-birini yo‘qotadigan qilib yaxlitlaysiz va kasrlarni bo‘lmasdan 1/2 bilan solishtirasiz.`,
    `После этого урока вы сможете по вариантам ответа понять, насколько точно нужно считать, округлять так, чтобы ошибки гасили друг друга, и сравнивать дроби с 1/2 без деления.`),
  blocks: [
    h(`Why estimation saves points`, `Taxmin nega ball keltiradi`, `Почему оценка приносит баллы`),
    p(`The GMAT gives you no calculator, and it often uses numbers like 39.8 or 6,012. Exact arithmetic with such numbers is slow. But many questions do not need the exact value: the five choices are far apart, so a rough value already points to one of them.

Estimation means **rounding to friendly numbers, calculating quickly, and then picking the closest choice**. It is a skill, not a guess: you control the size of the error.`,
      `GMAT kalkulyator bermaydi va ko‘pincha 39.8 yoki 6,012 kabi sonlardan foydalanadi. Bunday sonlar bilan aniq hisoblash sekin. Lekin ko‘p savollarga aniq qiymat kerak emas: beshta variant bir-biridan uzoq, shuning uchun taxminiy qiymat ham bittasini ko‘rsatib beradi.

Taxmin qilish (estimation) — bu **sonlarni qulay sonlarga yaxlitlash, tez hisoblash va eng yaqin variantni tanlash**. Bu tavakkal emas, ko‘nikma: xatoning kattaligini siz nazorat qilasiz.`,
      `На GMAT нет калькулятора, а числа часто вроде 39.8 или 6,012. Точно считать с ними долго. Но многим вопросам точное значение не нужно: пять вариантов далеко друг от друга, и примерное значение уже указывает на один из них.

Оценка (estimation) — это **округлить до удобных чисел, быстро посчитать и выбрать ближайший вариант**. Это не угадывание, а навык: размер ошибки вы контролируете сами.`),
    h(`When to estimate`, `Qachon taxmin qilish kerak`, `Когда оценивать`),
    p(`Estimate in three situations:
- The question says **approximately**, **closest to** or **about**. That is a direct invitation.
- The **answer choices are spread out**, for example 2, 20, 200, 2,000. Look at the choices before you calculate anything.
- You only need to **eliminate**: even on an exact question, a quick estimate can cross out two or three choices.

Calculate exactly when the choices are close together, such as 24, 25, 26. There, a rounding error of 1 picks the wrong answer.`,
      `Uch holatda taxmin qiling:
- Savolda **approximately** (taxminan), **closest to** (eng yaqin) yoki **about** deyilgan. Bu to‘g‘ridan-to‘g‘ri taklif.
- **Javob variantlari bir-biridan uzoq**, masalan 2, 20, 200, 2,000. Hisoblashdan oldin variantlarga qarang.
- Faqat **variantlarni chiqarib tashlash** kerak: aniq savolda ham tez taxmin ikki-uchta variantni o‘chiradi.

Variantlar bir-biriga yaqin bo‘lsa (masalan 24, 25, 26), aniq hisoblang. U yerda 1 ga teng yaxlitlash xatosi noto‘g‘ri javobni tanlatadi.`,
      `Оценивайте в трёх случаях:
- В вопросе есть **approximately** (примерно), **closest to** (ближе всего к) или **about**. Это прямое приглашение.
- **Варианты ответа далеко друг от друга**, например 2, 20, 200, 2,000. Смотрите на варианты до того, как начнёте считать.
- Нужно только **исключить** варианты: даже в точном вопросе быстрая оценка вычеркнет два-три ответа.

Считайте точно, когда варианты близки, например 24, 25, 26. Там ошибка округления в 1 даёт неверный ответ.`),
    h(`How to round so the errors cancel`, `Xatolar yo‘qolishi uchun qanday yaxlitlash kerak`, `Как округлять, чтобы ошибки гасились`),
    p(`Rounding always adds a small error. The trick is to make the errors pull in **opposite directions**.
- **Multiplying:** round one number **up** and the other **down**. $39.8 \\times 5.1$: use $40 \\times 5 = 200$. The exact answer is 202.98.
- **Dividing:** round **both numbers the same way**. $6{,}012 \\div 2.98$: use $6{,}000 \\div 3 = 2{,}000$. The exact answer is about 2,017.

Why the difference? In a product, making one factor bigger and the other smaller keeps the product steady. In a fraction, making the top and the bottom both bigger keeps the fraction steady.`,
      `Yaxlitlash har doim kichik xato qo‘shadi. Usul shundaki, xatolar **qarama-qarshi tomonga** tortsin.
- **Ko‘paytirishda:** bir sonni **yuqoriga**, ikkinchisini **pastga** yaxlitlang. $39.8 \\times 5.1$: $40 \\times 5 = 200$ oling. Aniq javob 202.98.
- **Bo‘lishda:** **ikkala sonni bir tomonga** yaxlitlang. $6{,}012 \\div 2.98$: $6{,}000 \\div 3 = 2{,}000$ oling. Aniq javob taxminan 2,017.

Farq nimada? Ko‘paytmada bir ko‘paytuvchini kattalashtirib, ikkinchisini kichraytirsangiz, natija deyarli o‘zgarmaydi. Kasrda surat va maxrajni ikkalasini kattalashtirsangiz, kasr deyarli o‘zgarmaydi.`,
      `Округление всегда добавляет небольшую ошибку. Приём в том, чтобы ошибки тянули в **разные стороны**.
- **Умножение:** одно число округляйте **вверх**, другое **вниз**. $39.8 \\times 5.1$: берём $40 \\times 5 = 200$. Точный ответ 202.98.
- **Деление:** округляйте **оба числа в одну сторону**. $6{,}012 \\div 2.98$: берём $6{,}000 \\div 3 = 2{,}000$. Точный ответ около 2,017.

Почему по-разному? В произведении, если один множитель увеличить, а другой уменьшить, результат почти не меняется. В дроби, если увеличить и числитель, и знаменатель, дробь почти не меняется.`),
    f(T(`\\text{Multiply: one up, one down} \\qquad \\text{Divide: both the same way}`, `\\text{Ko‘paytirish: biri yuqoriga, biri pastga} \\qquad \\text{Bo‘lish: ikkalasi bir tomonga}`, `\\text{Умножение: одно вверх, другое вниз} \\qquad \\text{Деление: оба в одну сторону}`),
      T(`The rounding rule`, `Yaxlitlash qoidasi`, `Правило округления`)),
    why(`Think of a rectangle with sides 39.8 and 5.1. Stretching one side and shrinking the other keeps the area close to the same. For a fraction, think of a recipe: doubling both the sugar and the flour keeps the taste. The ratio is what matters, not the size.`,
      `Tomonlari 39.8 va 5.1 bo‘lgan to‘g‘ri to‘rtburchakni tasavvur qiling. Bir tomonni cho‘zib, ikkinchisini qisqartirsangiz, yuzasi deyarli o‘zgarmaydi. Kasr uchun retseptni tasavvur qiling: shakar va unni ikki baravar oshirsangiz, ta’m o‘zgarmaydi. Muhimi nisbat, kattalik emas.`,
      `Представьте прямоугольник со сторонами 39.8 и 5.1. Если одну сторону растянуть, а другую сжать, площадь почти не изменится. Для дроби представьте рецепт: если удвоить и сахар, и муку, вкус не изменится. Важно отношение, а не размер.`),
    ex({ title: T(`Spread-out choices`, `Bir-biridan uzoq variantlar`, `Далёкие варианты`),
      q: T(`Which of the following is closest to $\\dfrac{0.52 \\times 397}{19.6}$?

(A) 1 (B) 10 (C) 20 (D) 100 (E) 200`, `Quyidagilardan qaysi biri $\\dfrac{0.52 \\times 397}{19.6}$ ga eng yaqin?

(A) 1 (B) 10 (C) 20 (D) 100 (E) 200`, `Какое из чисел ближе всего к $\\dfrac{0.52 \\times 397}{19.6}$?

(A) 1 (B) 10 (C) 20 (D) 100 (E) 200`),
      steps: [
        T(`**Look at the choices first.** Each is about 2 to 10 times the next, so a rough value is enough.`, `**Avval variantlarga qarang.** Har biri keyingisidan taxminan 2–10 baravar farq qiladi, demak taxminiy qiymat yetarli.`, `**Сначала посмотрите на варианты.** Соседние отличаются в 2–10 раз, значит, хватит примерного значения.`),
        T(`**Round the top:** $0.52 \\approx 0.5$ (down) and $397 \\approx 400$ (up). One down, one up: $0.5 \\times 400 = 200$.`, `**Suratni yaxlitlang:** $0.52 \\approx 0.5$ (pastga) va $397 \\approx 400$ (yuqoriga). Biri pastga, biri yuqoriga: $0.5 \\times 400 = 200$.`, `**Округлите числитель:** $0.52 \\approx 0.5$ (вниз) и $397 \\approx 400$ (вверх). Одно вниз, другое вверх: $0.5 \\times 400 = 200$.`),
        T(`**Divide:** $19.6 \\approx 20$, so $200 \\div 20 = 10$. The exact value is about 10.5.`, `**Bo‘ling:** $19.6 \\approx 20$, demak $200 \\div 20 = 10$. Aniq qiymat taxminan 10.5.`, `**Разделите:** $19.6 \\approx 20$, значит $200 \\div 20 = 10$. Точное значение около 10.5.`),
      ],
      a: T(`**Answer: (B) 10.** Two roundings and one division, about 20 seconds.`, `**Javob: (B) 10.** Ikki yaxlitlash va bitta bo‘lish, taxminan 20 soniya.`, `**Ответ: (B) 10.** Два округления и одно деление, около 20 секунд.`) }),
    h(`Benchmarks: compare with 1/2 instead of dividing`, `Mezonlar: bo‘lish o‘rniga 1/2 bilan solishtiring`, `Ориентиры: сравнивайте с 1/2 вместо деления`),
    p(`To compare fractions, you rarely need decimals. Compare each one with an easy **benchmark** such as $\\frac{1}{2}$, $\\frac{1}{3}$ or 1.

A fraction $\\frac{a}{b}$ is **more than $\\frac{1}{2}$ when the top is more than half of the bottom**, that is when $2a > b$. So $\\frac{7}{13}$ is more than half (half of 13 is 6.5), while $\\frac{5}{11}$ is less (half of 11 is 5.5).`,
      `Kasrlarni solishtirish uchun o‘nli kasr deyarli kerak emas. Har birini $\\frac{1}{2}$, $\\frac{1}{3}$ yoki 1 kabi oson **mezon** (benchmark) bilan solishtiring.

$\\frac{a}{b}$ kasr **surat maxrajning yarmidan katta bo‘lsa, $\\frac{1}{2}$ dan katta**, ya’ni $2a > b$ bo‘lsa. Demak $\\frac{7}{13}$ yarmidan katta (13 ning yarmi 6.5), $\\frac{5}{11}$ esa kichik (11 ning yarmi 5.5).`,
      `Чтобы сравнить дроби, десятичные почти никогда не нужны. Сравните каждую с удобным **ориентиром** (benchmark): $\\frac{1}{2}$, $\\frac{1}{3}$ или 1.

Дробь $\\frac{a}{b}$ **больше $\\frac{1}{2}$, когда числитель больше половины знаменателя**, то есть когда $2a > b$. Так, $\\frac{7}{13}$ больше половины (половина от 13 это 6.5), а $\\frac{5}{11}$ меньше (половина от 11 это 5.5).`),
    ex({ title: T(`Which fraction is greatest?`, `Qaysi kasr eng katta?`, `Какая дробь больше всех?`),
      q: T(`Which of the following is greatest?

(A) $\\frac{5}{11}$ (B) $\\frac{3}{7}$ (C) $\\frac{7}{13}$ (D) $\\frac{4}{9}$ (E) $\\frac{6}{13}$`, `Quyidagilardan qaysi biri eng katta?

(A) $\\frac{5}{11}$ (B) $\\frac{3}{7}$ (C) $\\frac{7}{13}$ (D) $\\frac{4}{9}$ (E) $\\frac{6}{13}$`, `Какое из чисел наибольшее?

(A) $\\frac{5}{11}$ (B) $\\frac{3}{7}$ (C) $\\frac{7}{13}$ (D) $\\frac{4}{9}$ (E) $\\frac{6}{13}$`),
      steps: [
        T(`**Pick the benchmark.** All five are near $\\frac{1}{2}$, so test each against half.`, `**Mezonni tanlang.** Beshtasi ham $\\frac{1}{2}$ ga yaqin, shuning uchun har birini yarim bilan tekshiring.`, `**Выберите ориентир.** Все пять около $\\frac{1}{2}$, проверим каждую против половины.`),
        T(`**Half of each bottom:** 5.5, 3.5, 6.5, 4.5, 6.5. Only (C) has a top bigger than that: $7 > 6.5$.`, `**Har bir maxrajning yarmi:** 5.5, 3.5, 6.5, 4.5, 6.5. Faqat (C) da surat undan katta: $7 > 6.5$.`, `**Половина каждого знаменателя:** 5.5, 3.5, 6.5, 4.5, 6.5. Только у (C) числитель больше: $7 > 6.5$.`),
      ],
      a: T(`**Answer: (C).** The only fraction above $\\frac{1}{2}$ must be the greatest. No division needed.`, `**Javob: (C).** $\\frac{1}{2}$ dan katta yagona kasr eng katta bo‘lishi shart. Bo‘lish kerak emas.`, `**Ответ: (C).** Единственная дробь больше $\\frac{1}{2}$ и есть наибольшая. Делить не пришлось.`) }),
    ex({ title: T(`Estimating a percent`, `Foizni taxmin qilish`, `Оценка процента`),
      q: T(`A store sold 1,987 items last month, and 31% of them were sold online. Approximately how many items were sold online?

(A) 60 (B) 300 (C) 600 (D) 900 (E) 1,200`, `Do‘kon o‘tgan oy 1,987 ta mahsulot sotdi, ularning 31% i onlayn sotilgan. Taxminan nechta mahsulot onlayn sotilgan?

(A) 60 (B) 300 (C) 600 (D) 900 (E) 1,200`, `Магазин продал в прошлом месяце 1,987 товаров, 31% из них онлайн. Примерно сколько товаров продано онлайн?

(A) 60 (B) 300 (C) 600 (D) 900 (E) 1,200`),
      steps: [
        T(`**Round:** $1{,}987 \\approx 2{,}000$ (up) and $31\\% \\approx 30\\%$ (down). One up, one down.`, `**Yaxlitlang:** $1{,}987 \\approx 2{,}000$ (yuqoriga) va $31\\% \\approx 30\\%$ (pastga). Biri yuqoriga, biri pastga.`, `**Округлите:** $1{,}987 \\approx 2{,}000$ (вверх) и $31\\% \\approx 30\\%$ (вниз). Одно вверх, другое вниз.`),
        T(`**Calculate:** 10% of 2,000 is 200, so 30% is 600. The exact value is 616.`, `**Hisoblang:** 2,000 ning 10% i 200, demak 30% i 600. Aniq qiymat 616.`, `**Посчитайте:** 10% от 2,000 это 200, значит 30% это 600. Точно 616.`),
      ],
      a: T(`**Answer: (C) 600.**`, `**Javob: (C) 600.**`, `**Ответ: (C) 600.**`) }),
    trap(`**Estimating when the choices are close.** If the choices are 24, 25, 26, 27, 28, rounding $4.9 \\times 5.2$ to $5 \\times 5 = 25$ is a guess, not an estimate: the exact value is 25.48, and on another question the rounding error could land on the wrong neighbour. Close choices mean exact work. A second trap: rounding **both** factors up in a product, such as $46 \\times 47 \\approx 50 \\times 50$, overshoots by more than 15%.`,
      `**Variantlar yaqin bo‘lganda taxmin qilish.** Variantlar 24, 25, 26, 27, 28 bo‘lsa, $4.9 \\times 5.2$ ni $5 \\times 5 = 25$ ga yaxlitlash taxmin emas, tavakkal: aniq qiymat 25.48, boshqa savolda esa yaxlitlash xatosi qo‘shni noto‘g‘ri variantga tushishi mumkin. Yaqin variantlar aniq hisobni talab qiladi. Ikkinchi tuzoq: ko‘paytmada **ikkala** ko‘paytuvchini yuqoriga yaxlitlash, masalan $46 \\times 47 \\approx 50 \\times 50$, natijani 15% dan ko‘proq oshirib yuboradi.`,
      `**Оценка при близких вариантах.** Если варианты 24, 25, 26, 27, 28, округлить $4.9 \\times 5.2$ до $5 \\times 5 = 25$ значит угадывать, а не оценивать: точное значение 25.48, и в другой задаче ошибка округления может попасть на соседний неверный ответ. Близкие варианты требуют точного счёта. Вторая ловушка: округлить в произведении **оба** множителя вверх, например $46 \\times 47 \\approx 50 \\times 50$, это завышает результат больше чем на 15%.`),
    tip(`Make glancing at the choices a habit before every calculation. If neighbouring choices differ by a factor of about 1.5 or more, estimate. If they differ by a few percent, calculate exactly, and use estimation only to cross out the far-off choices.`,
      `Har bir hisobdan oldin variantlarga qarashni odat qiling. Qo‘shni variantlar taxminan 1.5 baravar yoki undan ko‘p farq qilsa, taxmin qiling. Bir necha foizga farq qilsa, aniq hisoblang va taxmindan faqat uzoq variantlarni o‘chirish uchun foydalaning.`,
      `Возьмите в привычку смотреть на варианты перед каждым расчётом. Если соседние варианты отличаются примерно в 1.5 раза или больше, оценивайте. Если на несколько процентов, считайте точно, а оценкой пользуйтесь только чтобы вычеркнуть далёкие варианты.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'approx', q: T(`Which of the following is closest to $39.8 \\times 5.1$?`, `Quyidagilardan qaysi biri $39.8 \\times 5.1$ ga eng yaqin?`, `Какое из чисел ближе всего к $39.8 \\times 5.1$?`),
      ch: [M('20'), M('100'), M('200'), M('400'), M('2,000')], a: 2,
      ex: T(`Round one up and one down: $40 \\times 5 = 200$. The exact value is 202.98.`, `Birini yuqoriga, birini pastga yaxlitlang: $40 \\times 5 = 200$. Aniq qiymat 202.98.`, `Одно вверх, другое вниз: $40 \\times 5 = 200$. Точно 202.98.`) }),
    Q({ d: 'e', shape: 'approx', q: T(`Which of the following is closest to $6{,}012 \\div 2.98$?`, `Quyidagilardan qaysi biri $6{,}012 \\div 2.98$ ga eng yaqin?`, `Какое из чисел ближе всего к $6{,}012 \\div 2.98$?`),
      ch: [M('200'), M('2,000'), M('3,000'), M('18,000'), M('20,000')], a: 1,
      ex: T(`For division, round both numbers the same way: $6{,}000 \\div 3 = 2{,}000$. The exact value is about 2,017. (D) multiplies instead of dividing.`, `Bo‘lishda ikkala sonni bir tomonga yaxlitlang: $6{,}000 \\div 3 = 2{,}000$. Aniq qiymat taxminan 2,017. (D) bo‘lish o‘rniga ko‘paytiradi.`, `При делении округляйте оба числа в одну сторону: $6{,}000 \\div 3 = 2{,}000$. Точно около 2,017. (D) получается, если умножить вместо деления.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following fractions is greater than $\\frac{1}{2}$?`, `Quyidagi kasrlardan qaysi biri $\\frac{1}{2}$ dan katta?`, `Какая из дробей больше $\\frac{1}{2}$?`),
      ch: [M('$\\frac{4}{9}$'), M('$\\frac{5}{11}$'), M('$\\frac{7}{15}$'), M('$\\frac{9}{17}$'), M('$\\frac{6}{13}$')], a: 3,
      ex: T(`Half of 17 is 8.5, and $9 > 8.5$. For the others the top is below half the bottom: $4 < 4.5$, $5 < 5.5$, $7 < 7.5$, $6 < 6.5$.`, `17 ning yarmi 8.5, va $9 > 8.5$. Qolganlarida surat maxrajning yarmidan kichik: $4 < 4.5$, $5 < 5.5$, $7 < 7.5$, $6 < 6.5$.`, `Половина от 17 это 8.5, и $9 > 8.5$. У остальных числитель меньше половины знаменателя: $4 < 4.5$, $5 < 5.5$, $7 < 7.5$, $6 < 6.5$.`) }),
    Q({ d: 'e', shape: 'approx', tag: 'pct', q: T(`Approximately what is 24.7% of 81?`, `81 ning 24.7% i taxminan nechaga teng?`, `Примерно сколько составляет 24.7% от 81?`),
      ch: [M('20'), M('25'), M('30'), M('35'), M('40')], a: 0,
      ex: T(`24.7% is almost 25%, which is $\\frac{1}{4}$, and 81 is almost 80. $\\frac{1}{4}$ of 80 is 20. The exact value is about 20.01.`, `24.7% deyarli 25%, ya’ni $\\frac{1}{4}$, 81 esa deyarli 80. 80 ning $\\frac{1}{4}$ qismi 20. Aniq qiymat taxminan 20.01.`, `24.7% это почти 25%, то есть $\\frac{1}{4}$, а 81 почти 80. $\\frac{1}{4}$ от 80 это 20. Точно около 20.01.`) }),
    Q({ d: 'e', shape: 'must', q: T(`In which situation should you calculate exactly instead of estimating?`, `Qaysi holatda taxmin qilish o‘rniga aniq hisoblash kerak?`, `В какой ситуации нужно считать точно, а не оценивать?`),
      ch: [T(`The question says "approximately"`, `Savolda "approximately" deyilgan`, `В вопросе сказано "approximately"`), T(`The choices are 2, 20, 200, 2,000, 20,000`, `Variantlar 2, 20, 200, 2,000, 20,000`, `Варианты 2, 20, 200, 2,000, 20,000`), T(`You only need to cross out some choices`, `Faqat ba’zi variantlarni o‘chirish kerak`, `Нужно только вычеркнуть часть вариантов`), T(`The numbers are awkward, like 39.8`, `Sonlar noqulay, masalan 39.8`, `Числа неудобные, например 39.8`), T(`The choices are 24, 25, 26, 27, 28`, `Variantlar 24, 25, 26, 27, 28`, `Варианты 24, 25, 26, 27, 28`)], a: 4,
      ex: T(`Close choices leave no room for rounding error. In every other situation listed, estimation is the faster and safe choice.`, `Yaqin variantlar yaxlitlash xatosiga joy qoldirmaydi. Qolgan barcha holatlarda taxmin tezroq va xavfsiz.`, `Близкие варианты не оставляют места для ошибки округления. Во всех остальных случаях оценка быстрее и безопасна.`) }),
    Q({ d: 'm', shape: 'approx', q: T(`Which of the following is closest to $\\dfrac{0.49 \\times 802}{19.9}$?`, `Quyidagilardan qaysi biri $\\dfrac{0.49 \\times 802}{19.9}$ ga eng yaqin?`, `Какое из чисел ближе всего к $\\dfrac{0.49 \\times 802}{19.9}$?`),
      ch: [M('4'), M('10'), M('20'), M('40'), M('80')], a: 2,
      ex: T(`Top: $0.5 \\times 800 = 400$ (one up, one down). Bottom: about 20. $400 \\div 20 = 20$. The exact value is about 19.75.`, `Surat: $0.5 \\times 800 = 400$ (biri yuqoriga, biri pastga). Maxraj: taxminan 20. $400 \\div 20 = 20$. Aniq qiymat taxminan 19.75.`, `Числитель: $0.5 \\times 800 = 400$ (одно вверх, другое вниз). Знаменатель: около 20. $400 \\div 20 = 20$. Точно около 19.75.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'word', tag: 'pct', q: T(`A town has 3,970 adults, and 52% of them voted in the election. Approximately how many adults voted?`, `Shaharda 3,970 nafar katta yoshli bor, ularning 52% i saylovda ovoz berdi. Taxminan nechta katta yoshli ovoz bergan?`, `В городе 3,970 взрослых, 52% из них проголосовали на выборах. Примерно сколько взрослых проголосовало?`),
      ch: [M('200'), M('800'), M('1,200'), M('1,600'), M('2,000')], a: 4,
      ex: T(`$52\\% \\approx 50\\% = \\frac{1}{2}$ and $3{,}970 \\approx 4{,}000$. Half of 4,000 is 2,000. The exact value is about 2,064, still closest to 2,000.`, `$52\\% \\approx 50\\% = \\frac{1}{2}$ va $3{,}970 \\approx 4{,}000$. 4,000 ning yarmi 2,000. Aniq qiymat taxminan 2,064, baribir 2,000 ga eng yaqin.`, `$52\\% \\approx 50\\% = \\frac{1}{2}$ и $3{,}970 \\approx 4{,}000$. Половина от 4,000 это 2,000. Точно около 2,064, всё равно ближе всего к 2,000.`) }),
    Q({ d: 'm', shape: 'approx', q: T(`Which of the following is closest to $\\dfrac{1}{0.0499}$?`, `Quyidagilardan qaysi biri $\\dfrac{1}{0.0499}$ ga eng yaqin?`, `Какое из чисел ближе всего к $\\dfrac{1}{0.0499}$?`),
      ch: [M('2'), M('20'), M('50'), M('200'), M('2,000')], a: 1,
      ex: T(`$0.0499 \\approx 0.05 = \\frac{1}{20}$, and $1 \\div \\frac{1}{20} = 20$. Dividing by a small number gives a big result, not a small one.`, `$0.0499 \\approx 0.05 = \\frac{1}{20}$, va $1 \\div \\frac{1}{20} = 20$. Kichik songa bo‘lish katta natija beradi, kichik emas.`, `$0.0499 \\approx 0.05 = \\frac{1}{20}$, и $1 \\div \\frac{1}{20} = 20$. Деление на маленькое число даёт большой результат, а не маленький.`) }),
    Q({ d: 'm', shape: 'calc', tag: 'fdp', q: T(`Which of the following is greatest?`, `Quyidagilardan qaysi biri eng katta?`, `Какое из чисел наибольшее?`),
      ch: [M('$\\frac{5}{12}$'), M('$\\frac{3}{8}$'), M('$\\frac{2}{5}$'), M('$\\frac{4}{11}$'), M('$\\frac{7}{20}$')], a: 0,
      ex: T(`Use the benchmark $\\frac{2}{5} = 0.4$. A fraction beats 0.4 when its top is more than 0.4 times its bottom: $0.4 \\times 12 = 4.8 < 5$, so $\\frac{5}{12}$ wins. $0.4 \\times 8 = 3.2 > 3$, $0.4 \\times 11 = 4.4 > 4$ and $0.4 \\times 20 = 8 > 7$, so those three are below 0.4.`, `$\\frac{2}{5} = 0.4$ mezonidan foydalaning. Kasr 0.4 dan katta bo‘ladi, agar surat maxrajning 0.4 baravaridan katta bo‘lsa: $0.4 \\times 12 = 4.8 < 5$, demak $\\frac{5}{12}$ yutadi. $0.4 \\times 8 = 3.2 > 3$, $0.4 \\times 11 = 4.4 > 4$ va $0.4 \\times 20 = 8 > 7$, demak bu uchtasi 0.4 dan kichik.`, `Возьмите ориентир $\\frac{2}{5} = 0.4$. Дробь больше 0.4, если числитель больше 0.4 знаменателя: $0.4 \\times 12 = 4.8 < 5$, значит $\\frac{5}{12}$ больше. $0.4 \\times 8 = 3.2 > 3$, $0.4 \\times 11 = 4.4 > 4$ и $0.4 \\times 20 = 8 > 7$, значит эти три меньше 0.4.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A gym membership costs \\$1,195 per month. Which of the following is closest to the cost for 12 months?`, `Sport zaliga a’zolik oyiga \\$1,195 turadi. Quyidagilardan qaysi biri 12 oylik narxga eng yaqin?`, `Абонемент в спортзал стоит \\$1,195 в месяц. Какое из чисел ближе всего к стоимости за 12 месяцев?`),
      ch: [M('\\$1,400'), M('\\$12,000'), M('\\$14,000'), M('\\$14,400'), M('\\$16,000')], a: 3,
      ex: T(`$1{,}200 \\times 12 = 14{,}400$, and the exact cost is $14{,}400 - 5 \\times 12 = 14{,}340$. That is 60 away from \\$14,400 but 340 away from \\$14,000. When two choices are close, finish the job: the estimate plus a small correction.`, `$1{,}200 \\times 12 = 14{,}400$, aniq narx esa $14{,}400 - 5 \\times 12 = 14{,}340$. Bu \\$14,400 dan 60 uzoqlikda, \\$14,000 dan esa 340. Ikki variant yaqin bo‘lsa, ishni oxiriga yetkazing: taxmin va kichik tuzatish.`, `$1{,}200 \\times 12 = 14{,}400$, а точная стоимость $14{,}400 - 5 \\times 12 = 14{,}340$. Это 60 от \\$14,400, но 340 от \\$14,000. Когда два варианта близки, доведите дело до конца: оценка плюс небольшая поправка.`) }),
  ],
  cards: [
    card(T(`When should you estimate?`, `Qachon taxmin qilish kerak?`, `Когда оценивать?`), T(`When the question says approximately or closest, when the choices are far apart, or to cross out choices. Not when the choices are close together.`, `Savolda approximately yoki closest deyilganda, variantlar uzoq bo‘lganda yoki variantlarni o‘chirish uchun. Variantlar yaqin bo‘lsa, yo‘q.`, `Когда в вопросе есть approximately или closest, когда варианты далеко друг от друга, или чтобы вычеркнуть варианты. Не тогда, когда варианты близки.`)),
    card(T(`Rounding rule for products and fractions?`, `Ko‘paytma va kasr uchun yaxlitlash qoidasi?`, `Правило округления для произведений и дробей?`), T(`Multiply: round one number up and the other down. Divide: round both the same way.`, `Ko‘paytirish: bir sonni yuqoriga, ikkinchisini pastga. Bo‘lish: ikkalasini bir tomonga.`, `Умножение: одно число вверх, другое вниз. Деление: оба в одну сторону.`)),
    card(T(`Is $\\frac{a}{b}$ more than $\\frac{1}{2}$?`, `$\\frac{a}{b}$ kasr $\\frac{1}{2}$ dan kattami?`, `Больше ли $\\frac{a}{b}$, чем $\\frac{1}{2}$?`), T(`Yes when the top is more than half of the bottom, that is when $2a > b$.`, `Ha, agar surat maxrajning yarmidan katta bo‘lsa, ya’ni $2a > b$.`, `Да, если числитель больше половины знаменателя, то есть $2a > b$.`)),
  ],
  next: T(`**All the Quant, chapter 5, Strategy: Estimation.** Read How to Estimate, When to Estimate and Using Benchmarks to Estimate, then do the problem set without a calculator.`,
    `**All the Quant, 5-bob, Strategy: Estimation.** How to Estimate, When to Estimate va Using Benchmarks to Estimate bo‘limlarini o‘qing, keyin mashqlarni kalkulyatorsiz bajaring.`,
    `**All the Quant, глава 5, Strategy: Estimation.** Прочитайте How to Estimate, When to Estimate и Using Benchmarks to Estimate, затем решите задачи без калькулятора.`),
};
