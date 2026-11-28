import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u2l1', tags: ['lin'], atq: { ch: '11' }, og: { tags: ['lin'], diff: ['e'] },
  title: T(`Linear equations`, `Chiziqli tenglamalar`, `Линейные уравнения`),
  stand: T(
    `After this lesson you tell an expression from an equation, solve any one-variable linear equation in three steps, clear fractions in one move, and turn a sentence into an equation.`,
    `Bu darsdan keyin ifodani tenglamadan ajrata olasiz, istalgan bir noma’lumli chiziqli tenglamani uch qadamda yechasiz, kasrlardan bir harakatda qutulasiz va gapni tenglamaga aylantirasiz.`,
    `После этого урока вы отличаете выражение от уравнения, решаете любое линейное уравнение с одной переменной в три шага, избавляетесь от дробей одним действием и переводите фразу в уравнение.`),
  blocks: [
    h(`Expressions and equations`, `Ifodalar va tenglamalar`, `Выражения и уравнения`),
    p(`An **expression** is a group of numbers, letters and operations with **no equal sign**, such as $3x + 5$. You can simplify an expression, but you cannot solve it: $x$ could be anything.

An **equation** says that two expressions are equal, such as $3x + 5 = 20$. Now there is something to solve: only $x = 5$ makes it true.

To simplify an expression, combine **like terms** (terms with the same letter part): $4x + 7 - x + 2 = 3x + 9$.`,
      `**Ifoda** bu **tenglik belgisi yo‘q** sonlar, harflar va amallar to‘plami, masalan $3x + 5$. Ifodani soddalashtirish mumkin, lekin yechib bo‘lmaydi: $x$ istalgan son bo‘lishi mumkin.

**Tenglama** ikki ifoda teng ekanini aytadi, masalan $3x + 5 = 20$. Endi yechadigan narsa bor: faqat $x = 5$ uni to‘g‘ri qiladi.

Ifodani soddalashtirish uchun **o‘xshash hadlarni** (harf qismi bir xil hadlarni) birlashtiring: $4x + 7 - x + 2 = 3x + 9$.`,
      `**Выражение** — это набор чисел, букв и действий **без знака равенства**, например $3x + 5$. Выражение можно упростить, но решить нельзя: $x$ может быть чем угодно.

**Уравнение** говорит, что два выражения равны, например $3x + 5 = 20$. Теперь есть что решать: верно оно только при $x = 5$.

Чтобы упростить выражение, приведите **подобные слагаемые** (с одинаковой буквенной частью): $4x + 7 - x + 2 = 3x + 9$.`),
    h(`The golden rule: the same thing to both sides`, `Oltin qoida: ikkala tomonga bir xil amal`, `Золотое правило: одно и то же с обеими частями`),
    p(`To solve, you **isolate the variable**: get $x$ alone on one side. You may add, subtract, multiply or divide by any non-zero number, as long as you do it to **both sides**. Work in this order:
1. **Clear** parentheses (distribute) and fractions.
2. **Collect** the $x$ terms on one side and the plain numbers on the other.
3. **Divide** by the number in front of $x$.`,
      `Yechish uchun **o‘zgaruvchini yolg‘iz qoldirasiz**: $x$ ni bir tomonda yakka qoldirasiz. Istalgan noldan farqli songa qo‘shish, ayirish, ko‘paytirish yoki bo‘lish mumkin, faqat buni **ikkala tomonga** qilsangiz. Shu tartibda ishlang:
1. **Tozalang:** qavslarni oching va kasrlardan qutuling.
2. **Yig‘ing:** $x$ li hadlarni bir tomonga, oddiy sonlarni ikkinchi tomonga o‘tkazing.
3. **Bo‘ling:** $x$ oldidagi songa bo‘ling.`,
      `Чтобы решить, нужно **уединить переменную**: оставить $x$ одну в одной части. Можно прибавлять, вычитать, умножать или делить на любое ненулевое число, если делать это с **обеими частями**. Порядок такой:
1. **Очистите:** раскройте скобки и избавьтесь от дробей.
2. **Соберите** слагаемые с $x$ в одной части, а числа в другой.
3. **Разделите** на число перед $x$.`),
    why(`An equation is a balanced scale. If you take 7 away from one pan only, the scale tips and the statement is no longer true. Doing the same thing to both pans keeps it balanced, so every new line you write has exactly the same solution as the first one.`,
      `Tenglama bu muvozanatdagi tarozi. Agar faqat bitta pallasidan 7 ni olsangiz, tarozi og‘adi va tenglik endi to‘g‘ri bo‘lmaydi. Ikkala pallaga bir xil amal qilish muvozanatni saqlaydi, shuning uchun siz yozgan har bir yangi qatorning yechimi birinchisiniki bilan aynan bir xil.`,
      `Уравнение — это весы в равновесии. Если снять 7 только с одной чаши, весы наклонятся и равенство перестанет быть верным. Одно и то же действие с обеими чашами сохраняет равновесие, поэтому у каждой новой строки то же решение, что и у первой.`),
    ex({ title: T(`Three steps in action`, `Uch qadam amalda`, `Три шага в деле`),
      q: T(`If $4(x + 3) - 2 = x + 19$, what is $x$?

(A) 1 (B) 3 (C) 6 (D) 9 (E) 10`, `Agar $4(x + 3) - 2 = x + 19$ bo‘lsa, $x$ nechaga teng?

(A) 1 (B) 3 (C) 6 (D) 9 (E) 10`, `Если $4(x + 3) - 2 = x + 19$, чему равно $x$?

(A) 1 (B) 3 (C) 6 (D) 9 (E) 10`),
      steps: [
        T(`**Clear:** distribute the 4 to both terms: $4x + 12 - 2 = x + 19$, so $4x + 10 = x + 19$.`, `**Tozalang:** 4 ni ikkala hadga ko‘paytiring: $4x + 12 - 2 = x + 19$, demak $4x + 10 = x + 19$.`, `**Очистите:** умножьте 4 на оба слагаемых: $4x + 12 - 2 = x + 19$, значит $4x + 10 = x + 19$.`),
        T(`**Collect:** subtract $x$ and 10 from both sides: $3x = 9$.`, `**Yig‘ing:** ikkala tomondan $x$ va 10 ni ayiring: $3x = 9$.`, `**Соберите:** вычтите $x$ и 10 из обеих частей: $3x = 9$.`),
        T(`**Divide:** $x = 3$. Check in the original: $4(6) - 2 = 22$ and $3 + 19 = 22$.`, `**Bo‘ling:** $x = 3$. Asl tenglamada tekshiring: $4(6) - 2 = 22$ va $3 + 19 = 22$.`, `**Разделите:** $x = 3$. Проверка в исходном уравнении: $4(6) - 2 = 22$ и $3 + 19 = 22$.`),
      ],
      a: T(`**Answer: (B) 3.** (C) 6 is what you get if you multiply only the $x$ by 4 and forget the 3.`, `**Javob: (B) 3.** Agar 4 ni faqat $x$ ga ko‘paytirib, 3 ni unutsangiz, (C) 6 chiqadi.`, `**Ответ: (B) 3.** (C) 6 получится, если умножить на 4 только $x$ и забыть про 3.`) }),
    trap(`**Distributing a minus sign.** $5 - 2(x - 3)$ is $5 - 2x + 6$, not $5 - 2x - 6$: the $-2$ multiplies every term inside, and $(-2)(-3) = +6$. The same happens when you subtract a whole expression: $10 - (x + 4) = 6 - x$.`,
      `**Minus ishorasini qavsga ko‘paytirish.** $5 - 2(x - 3)$ bu $5 - 2x + 6$, $5 - 2x - 6$ emas: $-2$ ichidagi har bir hadga ko‘paytiriladi va $(-2)(-3) = +6$. Butun ifodani ayirganda ham shunday: $10 - (x + 4) = 6 - x$.`,
      `**Раскрытие скобок с минусом.** $5 - 2(x - 3)$ — это $5 - 2x + 6$, а не $5 - 2x - 6$: $-2$ умножается на каждое слагаемое внутри, и $(-2)(-3) = +6$. То же при вычитании целого выражения: $10 - (x + 4) = 6 - x$.`),
    h(`Clearing fractions`, `Kasrlardan qutulish`, `Избавление от дробей`),
    p(`When an equation has fractions, multiply **every term on both sides** by the lowest common denominator. All the fractions disappear in one move:
$$\\frac{x}{3} + \\frac{x}{4} = 14$$
Multiply every term by 12: $4x + 3x = 168$, so $7x = 168$ and $x = 24$.

If the variable is in a denominator, multiply both sides by that denominator: $\\frac{12}{x} = 4$ gives $12 = 4x$, so $x = 3$.`,
      `Tenglamada kasrlar bo‘lsa, **ikkala tomondagi har bir hadni** eng kichik umumiy maxrajga ko‘paytiring. Barcha kasrlar bir harakatda yo‘qoladi:
$$\\frac{x}{3} + \\frac{x}{4} = 14$$
Har bir hadni 12 ga ko‘paytiring: $4x + 3x = 168$, demak $7x = 168$ va $x = 24$.

Agar o‘zgaruvchi maxrajda bo‘lsa, ikkala tomonni shu maxrajga ko‘paytiring: $\\frac{12}{x} = 4$ dan $12 = 4x$, demak $x = 3$.`,
      `Если в уравнении есть дроби, умножьте **каждое слагаемое в обеих частях** на наименьший общий знаменатель. Все дроби исчезают за одно действие:
$$\\frac{x}{3} + \\frac{x}{4} = 14$$
Умножьте каждое слагаемое на 12: $4x + 3x = 168$, значит $7x = 168$ и $x = 24$.

Если переменная в знаменателе, умножьте обе части на этот знаменатель: $\\frac{12}{x} = 4$ даёт $12 = 4x$, значит $x = 3$.`),
    f(T(`\\text{multiply every term by the LCD:} \\qquad \\frac{x}{3} + \\frac{x}{4} = 14 \\;\\to\\; 4x + 3x = 168`, `\\text{umumiy maxrajga ko‘paytiring:} \\qquad \\frac{x}{3} + \\frac{x}{4} = 14 \\;\\to\\; 4x + 3x = 168`, `\\text{умножьте каждое слагаемое на НОЗ:} \\qquad \\frac{x}{3} + \\frac{x}{4} = 14 \\;\\to\\; 4x + 3x = 168`),
      T(`Clearing fractions`, `Kasrlardan qutulish`, `Избавление от дробей`)),
    tip(`"Every term" includes the plain numbers. In the example above, the 14 must also be multiplied by 12. Forgetting it gives $7x = 14$ and $x = 2$, and the GMAT will have 2 among the choices.`,
      `"Har bir had" oddiy sonlarni ham o‘z ichiga oladi. Yuqoridagi misolda 14 ham 12 ga ko‘paytirilishi kerak. Uni unutsangiz $7x = 14$ va $x = 2$ chiqadi, GMAT esa variantlar orasiga albatta 2 ni qo‘yadi.`,
      `«Каждое слагаемое» — это и обычные числа. В примере выше 14 тоже нужно умножить на 12. Если забыть, получится $7x = 14$ и $x = 2$, и GMAT обязательно поставит 2 среди вариантов.`),
    h(`Turning words into equations`, `Gaplarni tenglamaga aylantirish`, `Перевод слов в уравнение`),
    p(`Word problems are linear equations in disguise. Translate piece by piece:

| Words | Math |
|---|---|
| is, equals, will be, results in | $=$ |
| of, times, product | $\\times$ |
| more than, increased by, sum | $+$ |
| less than, decreased by, difference | $-$ |
| per, for each, divided by | $\\div$ |
| a number, how many, what | $x$ |

Watch the order: "5 less than $x$" is $x - 5$, not $5 - x$. "Twice the sum of $x$ and 3" is $2(x + 3)$, but "the sum of twice $x$ and 3" is $2x + 3$.`,
      `Matnli masalalar bu niqoblangan chiziqli tenglamalar. Bo‘lakma-bo‘lak tarjima qiling:

| So‘zlar | Matematika |
|---|---|
| bo‘ladi, teng, chiqadi | $=$ |
| ...ning (ulushi), marta, ko‘paytma | $\\times$ |
| ...dan ko‘p, ortdi, yig‘indi | $+$ |
| ...dan kam, kamaydi, ayirma | $-$ |
| har biriga, ...ga bo‘lingan | $\\div$ |
| son, nechta, qancha | $x$ |

Tartibga e’tibor bering: "$x$ dan 5 ta kam" bu $x - 5$, $5 - x$ emas. "$x$ va 3 yig‘indisining ikki baravari" bu $2(x + 3)$, lekin "$x$ ning ikki baravari va 3 ning yig‘indisi" bu $2x + 3$.`,
      `Текстовые задачи — это замаскированные линейные уравнения. Переводите по кусочкам:

| Слова | Математика |
|---|---|
| есть, равно, будет, получится | $=$ |
| от (доля), раз, произведение | $\\times$ |
| больше на, увеличили на, сумма | $+$ |
| меньше на, уменьшили на, разность | $-$ |
| на каждого, за штуку, делённое на | $\\div$ |
| число, сколько, что | $x$ |

Следите за порядком: «на 5 меньше, чем $x$» — это $x - 5$, а не $5 - x$. «Удвоенная сумма $x$ и 3» — это $2(x + 3)$, а «сумма удвоенного $x$ и 3» — это $2x + 3$.`),
    ex({ title: T(`A word problem in one equation`, `Bitta tenglamadagi matnli masala`, `Текстовая задача в одно уравнение`),
      q: T(`Ali has 3 times as many books as Bek. If Ali gives Bek 10 books, they will have the same number. How many books does Ali have now?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 40`, `Alida Bekdan 3 marta ko‘p kitob bor. Agar Ali Bekka 10 ta kitob bersa, ularda kitoblar soni teng bo‘ladi. Hozir Alida nechta kitob bor?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 40`, `У Али в 3 раза больше книг, чем у Бека. Если Али отдаст Беку 10 книг, у них станет поровну. Сколько книг у Али сейчас?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 40`),
      steps: [
        T(`**Name one unknown:** Bek has $b$ books, so Ali has $3b$.`, `**Bitta noma’lumni belgilang:** Bekda $b$ ta kitob, demak Alida $3b$ ta.`, `**Обозначьте одно неизвестное:** у Бека $b$ книг, значит у Али $3b$.`),
        T(`**After the gift:** Ali has $3b - 10$ and Bek has $b + 10$. They are equal: $3b - 10 = b + 10$.`, `**Sovg‘adan keyin:** Alida $3b - 10$, Bekda $b + 10$. Ular teng: $3b - 10 = b + 10$.`, `**После подарка:** у Али $3b - 10$, у Бека $b + 10$. Они равны: $3b - 10 = b + 10$.`),
        T(`**Solve:** $2b = 20$, so $b = 10$ and Ali has $3b = 30$.`, `**Yeching:** $2b = 20$, demak $b = 10$ va Alida $3b = 30$.`, `**Решите:** $2b = 20$, значит $b = 10$, а у Али $3b = 30$.`),
      ],
      a: T(`**Answer: (D) 30.** (A) 10 is Bek's number. Before you click, re-read what the question asks for.`, `**Javob: (D) 30.** (A) 10 bu Bekning soni. Bosishdan oldin savol nimani so‘rayotganini qayta o‘qing.`, `**Ответ: (D) 30.** (A) 10 — это число Бека. Перед тем как нажать, перечитайте, что спрашивают.`) }),
    trap(`**Answering the wrong unknown.** You often solve for one quantity (Bek's books) while the question asks for another (Ali's). The GMAT always puts the in-between value among the choices. Write the question's target next to your work before you start.`,
      `**Boshqa noma’lumga javob berish.** Ko‘pincha siz bitta miqdorni (Bekning kitoblari) topasiz, savol esa boshqasini (Alinikini) so‘raydi. GMAT oraliq qiymatni doim variantlar orasiga qo‘yadi. Boshlashdan oldin savol nimani so‘rayotganini yozib qo‘ying.`,
      `**Ответ не на тот вопрос.** Часто вы находите одну величину (книги Бека), а спрашивают другую (книги Али). GMAT всегда ставит промежуточное значение среди вариантов. Перед началом запишите, что именно нужно найти.`),
    tip(`Plug your answer back into the **original** equation, not into one of your rewritten lines. It takes ten seconds and catches sign slips. And when the choices are numbers and the algebra looks messy, working backwards from the choices (Lesson 0.3) is a fully valid method.`,
      `Javobingizni o‘zingiz qayta yozgan qatorga emas, **asl** tenglamaga qo‘yib tekshiring. Bu o‘n soniya oladi va ishora xatolarini ushlaydi. Variantlar son bo‘lsa va algebra chalkash ko‘rinsa, variantlardan orqaga ishlash (0.3-dars) to‘liq to‘g‘ri usul.`,
      `Подставляйте ответ в **исходное** уравнение, а не в свою переписанную строку. Это десять секунд, и это ловит ошибки в знаках. А если варианты — числа, а алгебра выглядит запутанной, решение от вариантов (урок 0.3) — вполне законный метод.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`If $5x - 7 = 18$, what is $x$?`, `Agar $5x - 7 = 18$ bo‘lsa, $x$ nechaga teng?`, `Если $5x - 7 = 18$, чему равно $x$?`),
      ch: [M('2.2'), M('5'), M('11'), M('18'), M('25')], a: 1,
      ex: T(`Add 7 to both sides: $5x = 25$. Divide by 5: $x = 5$. (A) 2.2 comes from subtracting 7 instead of adding it; (E) 25 stops one step early.`, `Ikkala tomonga 7 qo‘shing: $5x = 25$. 5 ga bo‘ling: $x = 5$. (A) 2.2 javobi 7 ni qo‘shish o‘rniga ayirishdan chiqadi; (E) 25 bir qadam oldin to‘xtaydi.`, `Прибавьте 7 к обеим частям: $5x = 25$. Разделите на 5: $x = 5$. (A) 2.2 получится, если вычесть 7 вместо прибавления; (E) 25 — остановка на шаг раньше.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $3(x - 4) + 5 = 2x + 9$, what is $x$?`, `Agar $3(x - 4) + 5 = 2x + 9$ bo‘lsa, $x$ nechaga teng?`, `Если $3(x - 4) + 5 = 2x + 9$, чему равно $x$?`),
      ch: [M('2'), M('8'), M('12'), M('16'), M('20')], a: 3,
      ex: T(`Distribute: $3x - 12 + 5 = 2x + 9$, so $3x - 7 = 2x + 9$ and $x = 16$. Check: $3(12) + 5 = 41$ and $32 + 9 = 41$. (B) 8 comes from multiplying only the $x$ by 3.`, `Qavsni oching: $3x - 12 + 5 = 2x + 9$, demak $3x - 7 = 2x + 9$ va $x = 16$. Tekshiruv: $3(12) + 5 = 41$ va $32 + 9 = 41$. (B) 8 javobi 3 ni faqat $x$ ga ko‘paytirishdan chiqadi.`, `Раскройте скобки: $3x - 12 + 5 = 2x + 9$, значит $3x - 7 = 2x + 9$ и $x = 16$. Проверка: $3(12) + 5 = 41$ и $32 + 9 = 41$. (B) 8 получится, если умножить на 3 только $x$.`) }),
    Q({ d: 'e', shape: 'word', q: T(`Five less than twice a number is 17. What is the number?`, `Sonning ikki baravaridan 5 ta kami 17 ga teng. Bu qaysi son?`, `Удвоенное число, уменьшенное на 5, равно 17. Что это за число?`),
      ch: [M('6'), M('8.5'), M('11'), M('13.5'), M('22')], a: 2,
      ex: T(`$2x - 5 = 17$, so $2x = 22$ and $x = 11$. (D) 13.5 reads it as $2(x - 5)$; (E) 22 is twice the number, not the number.`, `$2x - 5 = 17$, demak $2x = 22$ va $x = 11$. (D) 13.5 uni $2(x - 5)$ deb o‘qiydi; (E) 22 sonning o‘zi emas, ikki baravari.`, `$2x - 5 = 17$, значит $2x = 22$ и $x = 11$. (D) 13.5 читает условие как $2(x - 5)$; (E) 22 — удвоенное число, а не само число.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $\\dfrac{x}{3} + \\dfrac{x}{4} = 14$, what is $x$?`, `Agar $\\dfrac{x}{3} + \\dfrac{x}{4} = 14$ bo‘lsa, $x$ nechaga teng?`, `Если $\\dfrac{x}{3} + \\dfrac{x}{4} = 14$, чему равно $x$?`),
      ch: [M('24'), M('28'), M('49'), M('98'), M('168')], a: 0,
      ex: T(`Multiply every term by 12: $4x + 3x = 168$, so $7x = 168$ and $x = 24$. (C) 49 comes from adding the fractions wrongly as $\\frac{2x}{7}$; (E) 168 forgets to divide by 7.`, `Har bir hadni 12 ga ko‘paytiring: $4x + 3x = 168$, demak $7x = 168$ va $x = 24$. (C) 49 kasrlarni noto‘g‘ri $\\frac{2x}{7}$ deb qo‘shishdan chiqadi; (E) 168 da 7 ga bo‘lish unutilgan.`, `Умножьте каждое слагаемое на 12: $4x + 3x = 168$, значит $7x = 168$ и $x = 24$. (C) 49 получится при неверном сложении дробей как $\\frac{2x}{7}$; (E) 168 — забыли разделить на 7.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $5 - 2(x - 3) = 3x - 9$, what is $x$?`, `Agar $5 - 2(x - 3) = 3x - 9$ bo‘lsa, $x$ nechaga teng?`, `Если $5 - 2(x - 3) = 3x - 9$, чему равно $x$?`),
      ch: [M('0.4'), M('1.6'), M('2'), M('4'), M('20')], a: 3,
      ex: T(`The $-2$ multiplies both terms: $5 - 2x + 6 = 3x - 9$, so $11 - 2x = 3x - 9$, $20 = 5x$ and $x = 4$. (B) 1.6 comes from writing $-6$ instead of $+6$.`, `$-2$ ikkala hadga ko‘paytiriladi: $5 - 2x + 6 = 3x - 9$, demak $11 - 2x = 3x - 9$, $20 = 5x$ va $x = 4$. (B) 1.6 javobi $+6$ o‘rniga $-6$ yozishdan chiqadi.`, `$-2$ умножается на оба слагаемых: $5 - 2x + 6 = 3x - 9$, значит $11 - 2x = 3x - 9$, $20 = 5x$ и $x = 4$. (B) 1.6 получится, если написать $-6$ вместо $+6$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Four more than three times a number is equal to the number decreased by 6. What is the number?`, `Sonni 3 ga ko‘paytirib 4 qo‘shsak, shu sondan 6 ni ayirgandagi natija chiqadi. Bu qaysi son?`, `Утроенное число, увеличенное на 4, равно этому числу, уменьшенному на 6. Что это за число?`),
      ch: [M('$-5$'), M('$-1$'), M('1'), M('5'), M('10')], a: 0,
      ex: T(`$3x + 4 = x - 6$, so $2x = -10$ and $x = -5$. Check: $3(-5) + 4 = -11$ and $-5 - 6 = -11$. A negative answer is fine. (D) 5 is the same work with a sign slip.`, `$3x + 4 = x - 6$, demak $2x = -10$ va $x = -5$. Tekshiruv: $3(-5) + 4 = -11$ va $-5 - 6 = -11$. Manfiy javob bo‘lishi mumkin. (D) 5 xuddi shu ish, lekin ishora xatosi bilan.`, `$3x + 4 = x - 6$, значит $2x = -10$ и $x = -5$. Проверка: $3(-5) + 4 = -11$ и $-5 - 6 = -11$. Отрицательный ответ — это нормально. (D) 5 — та же работа с ошибкой в знаке.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`If $\\dfrac{x + 2}{x - 1} = 3$ and $x \\neq 1$, what is $x$?`, `Agar $\\dfrac{x + 2}{x - 1} = 3$ va $x \\neq 1$ bo‘lsa, $x$ nechaga teng?`, `Если $\\dfrac{x + 2}{x - 1} = 3$ и $x \\neq 1$, чему равно $x$?`),
      ch: [M('$-\\frac{1}{2}$'), M('1'), M('$\\frac{3}{2}$'), M('2'), M('$\\frac{5}{2}$')], a: 4,
      ex: T(`Multiply both sides by $x - 1$: $x + 2 = 3(x - 1) = 3x - 3$. Then $5 = 2x$ and $x = \\frac{5}{2}$. (C) $\\frac{3}{2}$ comes from $3x - 1$: the 3 must multiply the whole denominator.`, `Ikkala tomonni $x - 1$ ga ko‘paytiring: $x + 2 = 3(x - 1) = 3x - 3$. Keyin $5 = 2x$ va $x = \\frac{5}{2}$. (C) $\\frac{3}{2}$ javobi $3x - 1$ dan chiqadi: 3 butun maxrajga ko‘paytirilishi kerak.`, `Умножьте обе части на $x - 1$: $x + 2 = 3(x - 1) = 3x - 3$. Тогда $5 = 2x$ и $x = \\frac{5}{2}$. (C) $\\frac{3}{2}$ получится из $3x - 1$: 3 нужно умножать на весь знаменатель.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Pens cost \\$2 each and notebooks cost \\$5 each. Bek bought 3 more pens than notebooks and paid \\$41 in total. How many notebooks did he buy?`, `Ruchka 2 dollar, daftar 5 dollar turadi. Bek daftarlardan 3 ta ko‘p ruchka sotib oldi va jami 41 dollar to‘ladi. U nechta daftar sotib olgan?`, `Ручка стоит 2 доллара, тетрадь 5 долларов. Бек купил на 3 ручки больше, чем тетрадей, и заплатил всего 41 доллар. Сколько тетрадей он купил?`),
      ch: [M('3'), M('5'), M('6'), M('8'), M('11')], a: 1,
      ex: T(`Let $n$ be the notebooks, so there are $n + 3$ pens: $5n + 2(n + 3) = 41$, so $7n + 6 = 41$ and $n = 5$. Check: $5 \\times 5 + 2 \\times 8 = 41$. (D) 8 is the number of pens.`, `Daftarlar $n$ ta bo‘lsin, unda ruchkalar $n + 3$ ta: $5n + 2(n + 3) = 41$, demak $7n + 6 = 41$ va $n = 5$. Tekshiruv: $5 \\times 5 + 2 \\times 8 = 41$. (D) 8 bu ruchkalar soni.`, `Пусть тетрадей $n$, тогда ручек $n + 3$: $5n + 2(n + 3) = 41$, значит $7n + 6 = 41$ и $n = 5$. Проверка: $5 \\times 5 + 2 \\times 8 = 41$. (D) 8 — это число ручек.`) }),
    Q({ d: 'h', shape: 'word', q: T(`One-third of a number is 8 more than one-fifth of the same number. What is the number?`, `Sonning uchdan biri shu sonning beshdan biridan 8 ta ko‘p. Bu qaysi son?`, `Треть числа на 8 больше пятой части этого же числа. Что это за число?`),
      ch: [M('4'), M('15'), M('20'), M('40'), M('60')], a: 4,
      ex: T(`$\\frac{x}{3} = \\frac{x}{5} + 8$. Multiply every term by 15: $5x = 3x + 120$, so $2x = 120$ and $x = 60$. Check: $20 = 12 + 8$. (A) 4 forgets to multiply the 8 by 15; (C) 20 is one-third of the number.`, `$\\frac{x}{3} = \\frac{x}{5} + 8$. Har bir hadni 15 ga ko‘paytiring: $5x = 3x + 120$, demak $2x = 120$ va $x = 60$. Tekshiruv: $20 = 12 + 8$. (A) 4 da 8 ni 15 ga ko‘paytirish unutilgan; (C) 20 sonning uchdan biri.`, `$\\frac{x}{3} = \\frac{x}{5} + 8$. Умножьте каждое слагаемое на 15: $5x = 3x + 120$, значит $2x = 120$ и $x = 60$. Проверка: $20 = 12 + 8$. (A) 4 — забыли умножить 8 на 15; (C) 20 — треть числа.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A phone plan costs \\$15 per month plus \\$0.05 for each text message. Last month Sardor's bill was \\$23. How many messages did he send?`, `Telefon tarifi oyiga 15 dollar va har bir SMS uchun 0.05 dollar turadi. O‘tgan oy Sardorning hisobi 23 dollar bo‘ldi. U nechta SMS yuborgan?`, `Тариф стоит 15 долларов в месяц плюс 0.05 доллара за каждое сообщение. В прошлом месяце счёт Сардора был 23 доллара. Сколько сообщений он отправил?`),
      ch: [M('16'), M('40'), M('160'), M('400'), M('460')], a: 2,
      ex: T(`$15 + 0.05m = 23$, so $0.05m = 8$ and $m = 8 \\div 0.05 = 160$. (E) 460 divides the whole bill by 0.05 and ignores the fixed \\$15.`, `$15 + 0.05m = 23$, demak $0.05m = 8$ va $m = 8 \\div 0.05 = 160$. (E) 460 butun hisobni 0.05 ga bo‘ladi va qat’iy 15 dollarni hisobga olmaydi.`, `$15 + 0.05m = 23$, значит $0.05m = 8$ и $m = 8 \\div 0.05 = 160$. (E) 460 делит весь счёт на 0.05 и забывает про фиксированные 15 долларов.`) }),
  ],
  cards: [
    card(T(`Expression or equation: what is the difference?`, `Ifoda va tenglama: farqi nimada?`, `Выражение или уравнение: в чём разница?`), T(`An expression has no equal sign: you can only simplify it. An equation has one: you can solve it.`, `Ifodada tenglik belgisi yo‘q: uni faqat soddalashtirish mumkin. Tenglamada bor: uni yechish mumkin.`, `В выражении нет знака равенства: его можно только упростить. В уравнении есть: его можно решить.`)),
    card(T(`How do you clear fractions from an equation?`, `Tenglamadagi kasrlardan qanday qutulasiz?`, `Как избавиться от дробей в уравнении?`), T(`Multiply every term on both sides, plain numbers included, by the lowest common denominator.`, `Ikkala tomondagi har bir hadni, oddiy sonlarni ham, eng kichik umumiy maxrajga ko‘paytiring.`, `Умножьте каждое слагаемое в обеих частях, включая обычные числа, на наименьший общий знаменатель.`)),
    card(T(`"5 less than $x$" in math?`, `"$x$ dan 5 ta kam" matematikada?`, `«На 5 меньше, чем $x$» в математике?`), T(`$x - 5$. "Less than" flips the order of the words.`, `$x - 5$. "...dan kam" so‘zlar tartibini teskari qiladi.`, `$x - 5$. «Меньше, чем» меняет порядок слов.`)),
  ],
  next: T(`**All the Quant, chapter 11, Linear Equations and Absolute Value:** read Expressions vs. Equations and Solving One-Variable Equations. Systems of equations and absolute value come in the next two lessons, so leave the problem set until Lesson 2.3.`,
    `**All the Quant, 11-bob, Linear Equations and Absolute Value:** Expressions vs. Equations va Solving One-Variable Equations bo‘limlarini o‘qing. Tenglamalar sistemasi va modul keyingi ikki darsda, shuning uchun bob mashqlarini 2.3-darsgacha qoldiring.`,
    `**All the Quant, глава 11, Linear Equations and Absolute Value:** прочитайте Expressions vs. Equations и Solving One-Variable Equations. Системы уравнений и модуль будут в следующих двух уроках, поэтому задачи главы оставьте до урока 2.3.`),
};
