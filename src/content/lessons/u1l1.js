import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l1', tags: ['fdp'], atq: { ch: '2' }, og: { tags: ['fdp'], diff: ['e'] },
  title: T(`Math fundamentals: order, signs and FDP`, `Matematika asoslari: tartib, ishoralar va KO‘F`, `Основы: порядок действий, знаки и ДДП`),
  stand: T(
    `After this lesson you apply the order of operations without slips, subtract whole expressions correctly, know what a fraction bar does, and switch between fractions, decimals and percents (FDP) from memory.`,
    `Bu darsdan keyin amallar tartibini xatosiz qo‘llaysiz, butun ifodalarni to‘g‘ri ayirasiz, kasr chizig‘i nima qilishini bilasiz va kasr, o‘nli kasr va foiz (KO‘F, inglizcha FDP) orasida yoddan o‘tasiz.`,
    `После этого урока вы без ошибок соблюдаете порядок действий, правильно вычитаете целые выражения, понимаете, что делает черта дроби, и по памяти переходите между дробями, десятичными и процентами (ДДП, по-английски FDP).`),
  blocks: [
    h(`Order of operations`, `Amallar tartibi`, `Порядок действий`),
    p(`When an expression has several operations, do them in this order, often remembered as **PEMDAS**:
1. **P**arentheses: anything in brackets first.
2. **E**xponents: powers and roots.
3. **M**ultiplication and **D**ivision, together, **from left to right**.
4. **A**ddition and **S**ubtraction, together, **from left to right**.

So $3 + 4 \\times 2^2 = 3 + 4 \\times 4 = 3 + 16 = 19$, and $12 \\div 3 \\times 2 = 4 \\times 2 = 8$, not 2. Multiplication does not beat division; whichever comes first from the left goes first.`,
      `Ifodada bir nechta amal bo‘lsa, ularni shu tartibda bajaring (inglizcha **PEMDAS** deb eslab qolinadi):
1. **Qavslar** (Parentheses): qavs ichidagi hamma narsa birinchi.
2. **Darajalar** (Exponents): darajalar va ildizlar.
3. **Ko‘paytirish va bo‘lish** birgalikda, **chapdan o‘ngga**.
4. **Qo‘shish va ayirish** birgalikda, **chapdan o‘ngga**.

Demak $3 + 4 \\times 2^2 = 3 + 4 \\times 4 = 3 + 16 = 19$, va $12 \\div 3 \\times 2 = 4 \\times 2 = 8$, 2 emas. Ko‘paytirish bo‘lishdan ustun emas: chapdan qaysi biri oldin kelsa, o‘sha birinchi bajariladi.`,
      `Если в выражении несколько действий, выполняйте их в таком порядке (по-английски запоминают как **PEMDAS**):
1. **Скобки** (Parentheses): всё в скобках сначала.
2. **Степени** (Exponents): степени и корни.
3. **Умножение и деление** вместе, **слева направо**.
4. **Сложение и вычитание** вместе, **слева направо**.

Поэтому $3 + 4 \\times 2^2 = 3 + 4 \\times 4 = 3 + 16 = 19$, а $12 \\div 3 \\times 2 = 4 \\times 2 = 8$, а не 2. Умножение не главнее деления: первым идёт то, что левее.`),
    f(T(`\\text{Parentheses} \\to \\text{Exponents} \\qquad \\to \\times\\,\\div \\text{ (left to right)} \\qquad \\to +\\,- \\text{ (left to right)}`, `\\text{Qavslar} \\to \\text{Darajalar} \\qquad \\to \\times\\,\\div \\text{ (chapdan o‘ngga)} \\qquad \\to +\\,- \\text{ (chapdan o‘ngga)}`, `\\text{Скобки} \\to \\text{Степени} \\qquad \\to \\times\\,\\div \\text{ (слева направо)} \\qquad \\to +\\,- \\text{ (слева направо)}`),
      T(`PEMDAS`, `PEMDAS`, `PEMDAS`)),
    ex({ title: T(`Step by step`, `Qadam-baqadam`, `Шаг за шагом`),
      q: T(`What is the value of $20 - 3 \\times (4 - 6)^2 \\div 2$?

(A) 2 (B) 14 (C) 17 (D) 34 (E) 38`, `$20 - 3 \\times (4 - 6)^2 \\div 2$ ning qiymati nechaga teng?

(A) 2 (B) 14 (C) 17 (D) 34 (E) 38`, `Чему равно $20 - 3 \\times (4 - 6)^2 \\div 2$?

(A) 2 (B) 14 (C) 17 (D) 34 (E) 38`),
      steps: [
        T(`**Parentheses:** $4 - 6 = -2$.`, `**Qavslar:** $4 - 6 = -2$.`, `**Скобки:** $4 - 6 = -2$.`),
        T(`**Exponent:** $(-2)^2 = 4$. The expression is now $20 - 3 \\times 4 \\div 2$.`, `**Daraja:** $(-2)^2 = 4$. Endi ifoda $20 - 3 \\times 4 \\div 2$.`, `**Степень:** $(-2)^2 = 4$. Теперь выражение $20 - 3 \\times 4 \\div 2$.`),
        T(`**Multiply and divide, left to right:** $3 \\times 4 = 12$, then $12 \\div 2 = 6$.`, `**Chapdan o‘ngga ko‘paytirish va bo‘lish:** $3 \\times 4 = 12$, keyin $12 \\div 2 = 6$.`, `**Умножение и деление слева направо:** $3 \\times 4 = 12$, затем $12 \\div 2 = 6$.`),
        T(`**Subtract:** $20 - 6 = 14$.`, `**Ayiring:** $20 - 6 = 14$.`, `**Вычтите:** $20 - 6 = 14$.`),
      ],
      a: T(`**Answer: (B) 14.** (D) comes from doing $20 - 3 = 17$ first and then $17 \\times 4 \\div 2 = 34$.`, `**Javob: (B) 14.** (D) avval $20 - 3 = 17$ ni, keyin $17 \\times 4 \\div 2 = 34$ ni bajarishdan chiqadi.`, `**Ответ: (B) 14.** (D) получается, если сначала сделать $20 - 3 = 17$, а потом $17 \\times 4 \\div 2 = 34$.`) }),
    h(`Subtracting a whole expression`, `Butun ifodani ayirish`, `Вычитание целого выражения`),
    p(`A minus sign in front of parentheses applies to **every** term inside. It flips each sign:
$$10 - (3 - x) = 10 - 3 + x = 7 + x$$
The most common slip is to change only the first sign and write $7 - x$. When you subtract an expression, put it in parentheses first, then distribute the minus.`,
      `Qavs oldidagi minus ishorasi ichidagi **har bir** hadga tegishli. U har bir ishorani teskarisiga o‘zgartiradi:
$$10 - (3 - x) = 10 - 3 + x = 7 + x$$
Eng ko‘p uchraydigan xato faqat birinchi ishorani o‘zgartirib, $7 - x$ deb yozish. Ifodani ayirganda avval uni qavsga oling, keyin minusni tarqating.`,
      `Минус перед скобками относится к **каждому** члену внутри. Он меняет каждый знак:
$$10 - (3 - x) = 10 - 3 + x = 7 + x$$
Самая частая ошибка — поменять только первый знак и написать $7 - x$. Когда вычитаете выражение, сначала возьмите его в скобки, потом раскройте минус.`),
    ex({ title: T(`Minus in front of brackets`, `Qavs oldida minus`, `Минус перед скобками`),
      q: T(`Simplify $(5x - 3) - (2x - 7)$.`, `$(5x - 3) - (2x - 7)$ ni soddalashtiring.`, `Упростите $(5x - 3) - (2x - 7)$.`),
      steps: [
        T(`**Distribute the minus:** $-(2x - 7) = -2x + 7$.`, `**Minusni tarqating:** $-(2x - 7) = -2x + 7$.`, `**Раскройте минус:** $-(2x - 7) = -2x + 7$.`),
        T(`**Combine:** $5x - 2x = 3x$ and $-3 + 7 = 4$.`, `**Birlashtiring:** $5x - 2x = 3x$ va $-3 + 7 = 4$.`, `**Соберите:** $5x - 2x = 3x$ и $-3 + 7 = 4$.`),
      ],
      a: T(`**Answer: $3x + 4$.** Check with $x = 1$: $(5 - 3) - (2 - 7) = 2 + 5 = 7$, and $3 + 4 = 7$.`, `**Javob: $3x + 4$.** $x = 1$ bilan tekshiring: $(5 - 3) - (2 - 7) = 2 + 5 = 7$, va $3 + 4 = 7$.`, `**Ответ: $3x + 4$.** Проверка при $x = 1$: $(5 - 3) - (2 - 7) = 2 + 5 = 7$, и $3 + 4 = 7$.`) }),
    h(`A fraction bar groups`, `Kasr chizig‘i guruhlaydi`, `Черта дроби группирует`),
    p(`A fraction bar works like parentheses around the top and around the bottom. In $\\frac{12 + 3x}{3}$ the whole top is divided by 3, so you may **split the top**:
$$\\frac{12 + 3x}{3} = \\frac{12}{3} + \\frac{3x}{3} = 4 + x$$
You may **never split the bottom**: $\\frac{6}{2 + 1}$ is $\\frac{6}{3} = 2$, not $\\frac{6}{2} + \\frac{6}{1} = 9$.`,
      `Kasr chizig‘i surat va maxrajni qavsga olgandek ishlaydi. $\\frac{12 + 3x}{3}$ da butun surat 3 ga bo‘linadi, shuning uchun **suratni bo‘lish** mumkin:
$$\\frac{12 + 3x}{3} = \\frac{12}{3} + \\frac{3x}{3} = 4 + x$$
**Maxrajni hech qachon bo‘lmang**: $\\frac{6}{2 + 1}$ bu $\\frac{6}{3} = 2$, $\\frac{6}{2} + \\frac{6}{1} = 9$ emas.`,
      `Черта дроби работает как скобки вокруг числителя и вокруг знаменателя. В $\\frac{12 + 3x}{3}$ на 3 делится весь числитель, поэтому **числитель можно разбить**:
$$\\frac{12 + 3x}{3} = \\frac{12}{3} + \\frac{3x}{3} = 4 + x$$
**Знаменатель разбивать нельзя никогда**: $\\frac{6}{2 + 1}$ это $\\frac{6}{3} = 2$, а не $\\frac{6}{2} + \\frac{6}{1} = 9$.`),
    h(`Fractions, decimals, percents: one number, three outfits`, `Kasr, o‘nli kasr, foiz: bitta son, uch ko‘rinish`, `Дроби, десятичные, проценты: одно число, три наряда`),
    p(`$\\frac{1}{4}$, $0.25$ and $25\\%$ are the same number. To convert:
- **Fraction to decimal:** divide the top by the bottom.
- **Decimal to percent:** multiply by 100 (move the point two places right): $0.375 = 37.5\\%$.
- **Percent to fraction:** write it over 100 and simplify: $35\\% = \\frac{35}{100} = \\frac{7}{20}$.

Learn these by heart; they turn long division into recall:

| Fraction | Decimal | Percent |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/3, 2/3 | 0.333…, 0.666… | 33.3%, 66.7% |
| 1/4, 3/4 | 0.25, 0.75 | 25%, 75% |
| 1/5 | 0.2 | 20% |
| 1/6 | 0.1666… | 16.7% |
| 1/8, 3/8 | 0.125, 0.375 | 12.5%, 37.5% |
| 5/8, 7/8 | 0.625, 0.875 | 62.5%, 87.5% |
| 1/9 | 0.111… | 11.1% |
| 1/10, 1/20, 1/25 | 0.1, 0.05, 0.04 | 10%, 5%, 4% |`,
      `$\\frac{1}{4}$, $0.25$ va $25\\%$ bir xil son. O‘tkazish:
- **Kasrdan o‘nli kasrga:** suratni maxrajga bo‘ling.
- **O‘nli kasrdan foizga:** 100 ga ko‘paytiring (vergulni ikki xona o‘ngga suring): $0.375 = 37.5\\%$.
- **Foizdan kasrga:** 100 ga bo‘lib yozing va qisqartiring: $35\\% = \\frac{35}{100} = \\frac{7}{20}$.

Bularni yod oling; ular uzun bo‘lishni eslashga aylantiradi:

| Kasr | O‘nli kasr | Foiz |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/3, 2/3 | 0.333…, 0.666… | 33.3%, 66.7% |
| 1/4, 3/4 | 0.25, 0.75 | 25%, 75% |
| 1/5 | 0.2 | 20% |
| 1/6 | 0.1666… | 16.7% |
| 1/8, 3/8 | 0.125, 0.375 | 12.5%, 37.5% |
| 5/8, 7/8 | 0.625, 0.875 | 62.5%, 87.5% |
| 1/9 | 0.111… | 11.1% |
| 1/10, 1/20, 1/25 | 0.1, 0.05, 0.04 | 10%, 5%, 4% |`,
      `$\\frac{1}{4}$, $0.25$ и $25\\%$ — одно и то же число. Переходы:
- **Дробь в десятичную:** разделите числитель на знаменатель.
- **Десятичную в проценты:** умножьте на 100 (сдвиньте запятую на два знака вправо): $0.375 = 37.5\\%$.
- **Проценты в дробь:** запишите над 100 и сократите: $35\\% = \\frac{35}{100} = \\frac{7}{20}$.

Выучите наизусть; это превращает деление столбиком в воспоминание:

| Дробь | Десятичная | Проценты |
|---|---|---|
| 1/2 | 0.5 | 50% |
| 1/3, 2/3 | 0.333…, 0.666… | 33.3%, 66.7% |
| 1/4, 3/4 | 0.25, 0.75 | 25%, 75% |
| 1/5 | 0.2 | 20% |
| 1/6 | 0.1666… | 16.7% |
| 1/8, 3/8 | 0.125, 0.375 | 12.5%, 37.5% |
| 5/8, 7/8 | 0.625, 0.875 | 62.5%, 87.5% |
| 1/9 | 0.111… | 11.1% |
| 1/10, 1/20, 1/25 | 0.1, 0.05, 0.04 | 10%, 5%, 4% |`),
    h(`Which form to use`, `Qaysi ko‘rinishdan foydalanish kerak`, `Какую форму выбрать`),
    p(`- **Multiplying or dividing:** use fractions, because you can cancel before you multiply.
- **Adding, subtracting or comparing:** decimals are often easiest.
- **"Percent of" questions:** if the percent is a friendly fraction, switch to the fraction. $37.5\\%$ of 64 is $\\frac{3}{8} \\times 64 = 24$, much faster than $0.375 \\times 64$.`,
      `- **Ko‘paytirish yoki bo‘lish:** kasrlardan foydalaning, chunki ko‘paytirishdan oldin qisqartirish mumkin.
- **Qo‘shish, ayirish yoki solishtirish:** ko‘pincha o‘nli kasrlar eng oson.
- **"Foizi" savollari:** foiz qulay kasr bo‘lsa, kasrga o‘ting. 64 ning $37.5\\%$ i $\\frac{3}{8} \\times 64 = 24$, bu $0.375 \\times 64$ dan ancha tez.`,
      `- **Умножение и деление:** используйте дроби, потому что можно сократить до умножения.
- **Сложение, вычитание, сравнение:** чаще всего проще десятичные.
- **Вопросы «процент от»:** если процент — удобная дробь, переходите к дроби. $37.5\\%$ от 64 это $\\frac{3}{8} \\times 64 = 24$, намного быстрее, чем $0.375 \\times 64$.`),
    why(`Each form makes a different operation easy. Fractions keep numbers whole, so you can cancel factors before multiplying. Decimals line up place values, so adding and comparing are natural. Percents are fractions with a fixed bottom of 100, which suits "out of" language. Choosing the form is choosing the easy road.`,
      `Har bir ko‘rinish boshqa amalni osonlashtiradi. Kasrlar sonlarni butun saqlaydi, shuning uchun ko‘paytirishdan oldin ko‘paytuvchilarni qisqartirish mumkin. O‘nli kasrlar xona qiymatlarini tekislaydi, shuning uchun qo‘shish va solishtirish tabiiy. Foizlar maxraji 100 ga teng kasrlar, bu "dan" (out of) tiliga mos. Ko‘rinishni tanlash oson yo‘lni tanlash demakdir.`,
      `Каждая форма облегчает своё действие. Дроби держат числа целыми, поэтому множители можно сократить до умножения. Десятичные выравнивают разряды, поэтому складывать и сравнивать естественно. Проценты — дроби со знаменателем 100, что подходит к языку «из». Выбрать форму значит выбрать лёгкий путь.`),
    ex({ title: T(`Percent as a fraction`, `Foiz kasr sifatida`, `Процент как дробь`),
      q: T(`What is 62.5% of 48?

(A) 24 (B) 28 (C) 30 (D) 32 (E) 36`, `48 ning 62.5% i nechaga teng?

(A) 24 (B) 28 (C) 30 (D) 32 (E) 36`, `Сколько составляет 62.5% от 48?

(A) 24 (B) 28 (C) 30 (D) 32 (E) 36`),
      steps: [
        T(`**Recall:** $62.5\\% = \\frac{5}{8}$.`, `**Eslang:** $62.5\\% = \\frac{5}{8}$.`, `**Вспомните:** $62.5\\% = \\frac{5}{8}$.`),
        T(`**Cancel, then multiply:** $\\frac{5}{8} \\times 48 = 5 \\times 6 = 30$.`, `**Qisqartiring, keyin ko‘paytiring:** $\\frac{5}{8} \\times 48 = 5 \\times 6 = 30$.`, `**Сократите, потом умножьте:** $\\frac{5}{8} \\times 48 = 5 \\times 6 = 30$.`),
      ],
      a: T(`**Answer: (C) 30.**`, `**Javob: (C) 30.**`, `**Ответ: (C) 30.**`) }),
    trap(`**Splitting the bottom of a fraction** and **forgetting to flip every sign** after a minus are the two most common fundamentals errors. Both produce a choice that looks reasonable, because the GMAT puts those exact wrong values among the choices.`,
      `**Kasr maxrajini bo‘lish** va minusdan keyin **har bir ishorani o‘zgartirishni unutish** asoslardagi eng ko‘p uchraydigan ikki xato. Ikkalasi ham ishonarli ko‘rinadigan variant beradi, chunki GMAT aynan shu noto‘g‘ri qiymatlarni variantlar orasiga qo‘yadi.`,
      `**Разбить знаменатель дроби** и **забыть поменять все знаки** после минуса — две самые частые ошибки в основах. Обе дают правдоподобный вариант, потому что GMAT кладёт именно эти неверные значения среди ответов.`),
    tip(`Write the FDP table out from memory once a day for a week, then check it. The formula cards from this lesson come back in Review, so the table stays fresh until exam day.`,
      `KO‘F jadvalini bir hafta davomida kuniga bir marta yoddan yozing va tekshiring. Bu darsning formula kartochkalari Review bo‘limida qaytadi, shuning uchun jadval imtihon kunigacha yangi turadi.`,
      `Неделю пишите таблицу ДДП по памяти раз в день, затем сверяйте. Карточки с формулами из этого урока возвращаются в Review, так что таблица останется свежей до экзамена.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is the value of $8 + 2 \\times 3^2$?`, `$8 + 2 \\times 3^2$ ning qiymati nechaga teng?`, `Чему равно $8 + 2 \\times 3^2$?`),
      ch: [M('14'), M('26'), M('44'), M('54'), M('90')], a: 1,
      ex: T(`Exponent first: $3^2 = 9$. Then multiply: $2 \\times 9 = 18$. Then add: $8 + 18 = 26$. (E) adds first: $10 \\times 9$. (C) squares $2 \\times 3$.`, `Avval daraja: $3^2 = 9$. Keyin ko‘paytirish: $2 \\times 9 = 18$. Keyin qo‘shish: $8 + 18 = 26$. (E) avval qo‘shadi: $10 \\times 9$. (C) $2 \\times 3$ ni kvadratga oshiradi.`, `Сначала степень: $3^2 = 9$. Затем умножение: $2 \\times 9 = 18$. Затем сложение: $8 + 18 = 26$. (E) складывает сначала: $10 \\times 9$. (C) возводит в квадрат $2 \\times 3$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is the value of $12 \\div 4 \\times 3$?`, `$12 \\div 4 \\times 3$ ning qiymati nechaga teng?`, `Чему равно $12 \\div 4 \\times 3$?`),
      ch: [M('1'), M('3'), M('4'), M('9'), M('36')], a: 3,
      ex: T(`Multiplication and division go left to right: $12 \\div 4 = 3$, then $3 \\times 3 = 9$. (A) multiplies first: $12 \\div 12$.`, `Ko‘paytirish va bo‘lish chapdan o‘ngga: $12 \\div 4 = 3$, keyin $3 \\times 3 = 9$. (A) avval ko‘paytiradi: $12 \\div 12$.`, `Умножение и деление слева направо: $12 \\div 4 = 3$, затем $3 \\times 3 = 9$. (A) умножает сначала: $12 \\div 12$.`) }),
    Q({ d: 'e', shape: 'vars', tag: 'lin', q: T(`Which of the following is equal to $10 - (4 - x)$?`, `Quyidagilardan qaysi biri $10 - (4 - x)$ ga teng?`, `Какое из выражений равно $10 - (4 - x)$?`),
      ch: [M('$6 - x$'), M('$14 - x$'), M('$6 + x$'), M('$14 + x$'), M('$-6 + x$')], a: 2,
      ex: T(`The minus flips both signs inside: $10 - 4 + x = 6 + x$. (A) flips only the first sign.`, `Minus ichidagi ikkala ishorani o‘zgartiradi: $10 - 4 + x = 6 + x$. (A) faqat birinchi ishorani o‘zgartiradi.`, `Минус меняет оба знака внутри: $10 - 4 + x = 6 + x$. (A) меняет только первый знак.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is equal to 0.375?`, `Quyidagilardan qaysi biri 0.375 ga teng?`, `Какое из чисел равно 0.375?`),
      ch: [M('$\\frac{3}{8}$'), M('$\\frac{2}{5}$'), M('$\\frac{5}{12}$'), M('$\\frac{3}{7}$'), M('$\\frac{7}{16}$')], a: 0,
      ex: T(`$\\frac{1}{8} = 0.125$, so $\\frac{3}{8} = 3 \\times 0.125 = 0.375$. The others are 0.4, about 0.417, about 0.429 and 0.4375.`, `$\\frac{1}{8} = 0.125$, demak $\\frac{3}{8} = 3 \\times 0.125 = 0.375$. Qolganlari 0.4, taxminan 0.417, taxminan 0.429 va 0.4375.`, `$\\frac{1}{8} = 0.125$, значит $\\frac{3}{8} = 3 \\times 0.125 = 0.375$. Остальные: 0.4, около 0.417, около 0.429 и 0.4375.`) }),
    Q({ d: 'm', shape: 'vars', tag: 'lin', q: T(`Which of the following is equal to $\\dfrac{15 + 5x}{5}$?`, `Quyidagilardan qaysi biri $\\dfrac{15 + 5x}{5}$ ga teng?`, `Какое из выражений равно $\\dfrac{15 + 5x}{5}$?`),
      ch: [M('$3x$'), M('$4x$'), M('$15 + x$'), M('$3 + 5x$'), M('$3 + x$')], a: 4,
      ex: T(`Split the top: $\\frac{15}{5} + \\frac{5x}{5} = 3 + x$. (D) divides only the first term. (A) adds 15 and $5x$ as if they were like terms.`, `Suratni bo‘ling: $\\frac{15}{5} + \\frac{5x}{5} = 3 + x$. (D) faqat birinchi hadni bo‘ladi. (A) 15 va $5x$ ni o‘xshash hadlardek qo‘shadi.`, `Разбейте числитель: $\\frac{15}{5} + \\frac{5x}{5} = 3 + x$. (D) делит только первый член. (A) складывает 15 и $5x$, будто это подобные члены.`) }),
    Q({ d: 'm', shape: 'calc', tag: 'pct', q: T(`What is 62.5% of 56?`, `56 ning 62.5% i nechaga teng?`, `Сколько составляет 62.5% от 56?`),
      ch: [M('28'), M('32'), M('35'), M('36'), M('42')], a: 2,
      ex: T(`$62.5\\% = \\frac{5}{8}$, and $\\frac{5}{8} \\times 56 = 5 \\times 7 = 35$.`, `$62.5\\% = \\frac{5}{8}$, va $\\frac{5}{8} \\times 56 = 5 \\times 7 = 35$.`, `$62.5\\% = \\frac{5}{8}$, и $\\frac{5}{8} \\times 56 = 5 \\times 7 = 35$.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'vars', tag: 'lin', q: T(`Which of the following is equal to $(7x + 2) - (3x - 5)$?`, `Quyidagilardan qaysi biri $(7x + 2) - (3x - 5)$ ga teng?`, `Какое из выражений равно $(7x + 2) - (3x - 5)$?`),
      ch: [M('$4x + 7$'), M('$4x - 3$'), M('$4x + 3$'), M('$10x - 3$'), M('$10x + 7$')], a: 0,
      ex: T(`$-(3x - 5) = -3x + 5$. So $7x - 3x = 4x$ and $2 + 5 = 7$. (B) keeps the $-5$ unflipped.`, `$-(3x - 5) = -3x + 5$. Demak $7x - 3x = 4x$ va $2 + 5 = 7$. (B) $-5$ ni o‘zgartirmay qoldiradi.`, `$-(3x - 5) = -3x + 5$. Значит $7x - 3x = 4x$ и $2 + 5 = 7$. (B) оставляет $-5$ без смены знака.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is greatest?`, `Quyidagilardan qaysi biri eng katta?`, `Какое из чисел наибольшее?`),
      ch: [M('$\\frac{3}{10}$'), M('$\\frac{1}{3}$'), M('32%'), M('0.33'), M('0.303')], a: 1,
      ex: T(`In decimals: 0.3, 0.333…, 0.32, 0.33, 0.303. $\\frac{1}{3} = 0.3333…$ is just above 0.33.`, `O‘nli kasrlarda: 0.3, 0.333…, 0.32, 0.33, 0.303. $\\frac{1}{3} = 0.3333…$ 0.33 dan biroz katta.`, `В десятичных: 0.3, 0.333…, 0.32, 0.33, 0.303. $\\frac{1}{3} = 0.3333…$ чуть больше 0.33.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is the value of $18 \\div (2 + 1) \\times 3 - 4$?`, `$18 \\div (2 + 1) \\times 3 - 4$ ning qiymati nechaga teng?`, `Чему равно $18 \\div (2 + 1) \\times 3 - 4$?`),
      ch: [M('−2'), M('2'), M('10'), M('14'), M('50')], a: 3,
      ex: T(`Parentheses: $2 + 1 = 3$. Then left to right: $18 \\div 3 = 6$, $6 \\times 3 = 18$. Then $18 - 4 = 14$. (A) multiplies $3 \\times 3$ before dividing.`, `Qavs: $2 + 1 = 3$. Keyin chapdan o‘ngga: $18 \\div 3 = 6$, $6 \\times 3 = 18$. Keyin $18 - 4 = 14$. (A) bo‘lishdan oldin $3 \\times 3$ ni ko‘paytiradi.`, `Скобки: $2 + 1 = 3$. Затем слева направо: $18 \\div 3 = 6$, $6 \\times 3 = 18$. Затем $18 - 4 = 14$. (A) умножает $3 \\times 3$ до деления.`) }),
    Q({ d: 'm', shape: 'calc', tag: 'pct', q: T(`What is 0.6% of 500?`, `500 ning 0.6% i nechaga teng?`, `Сколько составляет 0.6% от 500?`),
      ch: [M('0.003'), M('0.03'), M('0.3'), M('0.6'), M('3')], a: 4,
      ex: T(`$0.6\\% = \\frac{0.6}{100} = 0.006$, and $0.006 \\times 500 = 3$. Or: 1% of 500 is 5, so 0.6% is $0.6 \\times 5 = 3$.`, `$0.6\\% = \\frac{0.6}{100} = 0.006$, va $0.006 \\times 500 = 3$. Yoki: 500 ning 1% i 5, demak 0.6% i $0.6 \\times 5 = 3$.`, `$0.6\\% = \\frac{0.6}{100} = 0.006$, и $0.006 \\times 500 = 3$. Или: 1% от 500 это 5, значит 0.6% это $0.6 \\times 5 = 3$.`) }),
  ],
  cards: [
    card(T(`Order of operations?`, `Amallar tartibi?`, `Порядок действий?`), T(`Parentheses, exponents, then multiplication and division from left to right, then addition and subtraction from left to right.`, `Qavslar, darajalar, keyin chapdan o‘ngga ko‘paytirish va bo‘lish, keyin chapdan o‘ngga qo‘shish va ayirish.`, `Скобки, степени, затем умножение и деление слева направо, затем сложение и вычитание слева направо.`)),
    card(T(`Can you split a fraction?`, `Kasrni bo‘lish mumkinmi?`, `Можно ли разбить дробь?`), T(`Split the top: $\\frac{a + b}{c} = \\frac{a}{c} + \\frac{b}{c}$. Never split the bottom.`, `Suratni bo‘lish mumkin: $\\frac{a + b}{c} = \\frac{a}{c} + \\frac{b}{c}$. Maxrajni hech qachon.`, `Числитель можно: $\\frac{a + b}{c} = \\frac{a}{c} + \\frac{b}{c}$. Знаменатель никогда.`)),
    card(T(`$\\frac{1}{8}$, $\\frac{3}{8}$, $\\frac{5}{8}$, $\\frac{7}{8}$ as percents?`, `$\\frac{1}{8}$, $\\frac{3}{8}$, $\\frac{5}{8}$, $\\frac{7}{8}$ foizda?`, `$\\frac{1}{8}$, $\\frac{3}{8}$, $\\frac{5}{8}$, $\\frac{7}{8}$ в процентах?`), M(`12.5%, 37.5%, 62.5%, 87.5%`)),
  ],
  next: T(`**All the Quant, chapter 2, Math Fundamentals.** Read Subtraction of Expressions, Fraction Bars as Grouping Symbols, and the three FDP sections, then do the problem set.`,
    `**All the Quant, 2-bob, Math Fundamentals.** Subtraction of Expressions, Fraction Bars as Grouping Symbols va KO‘F haqidagi uchta bo‘limni o‘qing, keyin mashqlarni bajaring.`,
    `**All the Quant, глава 2, Math Fundamentals.** Прочитайте Subtraction of Expressions, Fraction Bars as Grouping Symbols и три раздела о ДДП, затем решите задачи.`),
};
