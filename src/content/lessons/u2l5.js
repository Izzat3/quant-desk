import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const SQ = `| $n$ | 11 | 12 | 13 | 14 | 15 | 16 | 20 | 25 |
|---|---|---|---|---|---|---|---|---|
| $n^2$ | 121 | 144 | 169 | 196 | 225 | 256 | 400 | 625 |

| $n$ | 2 | 3 | 4 | 5 | 10 |
|---|---|---|---|---|---|
| $n^3$ | 8 | 27 | 64 | 125 | 1,000 |`;

export default {
  id: 'u2l5', tags: ['root'], atq: { ch: '13' }, og: { tags: ['root'] },
  title: T(`Roots`, `Ildizlar`, `Корни`),
  stand: T(
    `After this lesson you turn roots into fractional exponents and back, simplify and combine roots, avoid the two classic root traps, and estimate a root without a calculator.`,
    `Bu darsdan keyin ildizlarni kasr ko‘rsatkichli darajaga va aksincha aylantirasiz, ildizlarni soddalashtirasiz va birlashtirasiz, ikki klassik tuzoqdan qochasiz va ildizni kalkulyatorsiz taxmin qilasiz.`,
    `После этого урока вы переводите корни в дробные степени и обратно, упрощаете и складываете корни, обходите две классические ловушки и оцениваете корень без калькулятора.`),
  blocks: [
    h(`What a root means`, `Ildiz nimani anglatadi`, `Что такое корень`),
    p(`$\\sqrt{25}$ asks: which non-negative number squared gives 25? The answer is 5. The cube root $\\sqrt[3]{8}$ asks which number cubed gives 8: the answer is 2.

Two rules about signs:
- On the GMAT, $\\sqrt{\\;}$ always means the **non-negative** root: $\\sqrt{25} = 5$, never $-5$.
- You cannot take an **even** root of a negative number ($\\sqrt{-4}$ is not a real number), but an **odd** root is fine: $\\sqrt[3]{-8} = -2$.`,
      `$\\sqrt{25}$ so‘raydi: qaysi manfiy bo‘lmagan son kvadratda 25 beradi? Javob 5. Kub ildiz $\\sqrt[3]{8}$ esa qaysi son kubda 8 berishini so‘raydi: javob 2.

Ishoralar haqida ikki qoida:
- GMAT da $\\sqrt{\\;}$ doim **manfiy bo‘lmagan** ildizni bildiradi: $\\sqrt{25} = 5$, hech qachon $-5$ emas.
- Manfiy sondan **juft** darajali ildiz chiqarib bo‘lmaydi ($\\sqrt{-4}$ haqiqiy son emas), lekin **toq** darajali ildiz mumkin: $\\sqrt[3]{-8} = -2$.`,
      `$\\sqrt{25}$ спрашивает: какое неотрицательное число в квадрате даёт 25? Ответ 5. Кубический корень $\\sqrt[3]{8}$ спрашивает, какое число в кубе даёт 8: ответ 2.

Два правила о знаках:
- На GMAT $\\sqrt{\\;}$ всегда означает **неотрицательный** корень: $\\sqrt{25} = 5$, никогда не $-5$.
- **Чётный** корень из отрицательного числа извлечь нельзя ($\\sqrt{-4}$ — не действительное число), а **нечётный** можно: $\\sqrt[3]{-8} = -2$.`),
    why(`Why does $x^2 = 25$ have two answers ($x = 5$ or $x = -5$) while $\\sqrt{25}$ has only one? Because they ask different questions. The equation asks for **every** number whose square is 25. The root symbol is defined to give **one** value, the non-negative one, so that an expression like $\\sqrt{25} + 1$ has a single meaning.`,
      `Nega $x^2 = 25$ ning ikki javobi bor ($x = 5$ yoki $x = -5$), $\\sqrt{25}$ ning esa bitta? Chunki ular turli savollar beradi. Tenglama kvadrati 25 bo‘lgan **barcha** sonlarni so‘raydi. Ildiz belgisi esa **bitta** qiymat, manfiy bo‘lmaganini beradigan qilib aniqlangan, toki $\\sqrt{25} + 1$ kabi ifodaning bitta ma’nosi bo‘lsin.`,
      `Почему у $x^2 = 25$ два ответа ($x = 5$ или $x = -5$), а у $\\sqrt{25}$ один? Потому что это разные вопросы. Уравнение спрашивает о **всех** числах с квадратом 25. А знак корня по определению даёт **одно** значение, неотрицательное, чтобы выражение вроде $\\sqrt{25} + 1$ имело единственный смысл.`),
    h(`Roots are fractional exponents`, `Ildizlar kasr ko‘rsatkichli darajalar`, `Корни — это дробные степени`),
    p(`A root is just an exponent written differently: $\\sqrt{x} = x^{\\frac{1}{2}}$ and $\\sqrt[3]{x} = x^{\\frac{1}{3}}$. In general the **bottom** of the fraction is the root and the **top** is the power:
$$x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m$$
Take the root first, then the power, because the numbers stay small: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$. All the exponent rules from the last lesson still work.`,
      `Ildiz bu boshqacha yozilgan daraja: $\\sqrt{x} = x^{\\frac{1}{2}}$ va $\\sqrt[3]{x} = x^{\\frac{1}{3}}$. Umuman olganda kasrning **maxraji** ildiz, **surati** esa daraja:
$$x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m$$
Avval ildiz chiqaring, keyin darajaga oshiring, shunda sonlar kichik qoladi: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$. Oldingi darsdagi barcha daraja qoidalari bu yerda ham ishlaydi.`,
      `Корень — это просто степень в другой записи: $\\sqrt{x} = x^{\\frac{1}{2}}$ и $\\sqrt[3]{x} = x^{\\frac{1}{3}}$. В общем случае **знаменатель** дроби — это корень, а **числитель** — степень:
$$x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m$$
Сначала извлеките корень, потом возводите в степень: числа останутся маленькими. $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 2^2 = 4$. Все правила степеней из прошлого урока здесь тоже работают.`),
    f(T(`x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m \\qquad x^{-\\frac{m}{n}} = \\frac{1}{x^{\\frac{m}{n}}}`, `x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m \\qquad x^{-\\frac{m}{n}} = \\frac{1}{x^{\\frac{m}{n}}}`, `x^{\\frac{m}{n}} = \\left(\\sqrt[n]{x}\\right)^m \\qquad x^{-\\frac{m}{n}} = \\frac{1}{x^{\\frac{m}{n}}}`),
      T(`Fractional exponents`, `Kasr ko‘rsatkichlar`, `Дробные показатели`)),
    ex({ title: T(`Root first, then power`, `Avval ildiz, keyin daraja`, `Сначала корень, потом степень`),
      q: T(`What is $8^{\\frac{2}{3}} + 16^{\\frac{1}{2}}$?

(A) 4 (B) 8 (C) 12 (D) 16 (E) 20`, `$8^{\\frac{2}{3}} + 16^{\\frac{1}{2}}$ nechaga teng?

(A) 4 (B) 8 (C) 12 (D) 16 (E) 20`, `Чему равно $8^{\\frac{2}{3}} + 16^{\\frac{1}{2}}$?

(A) 4 (B) 8 (C) 12 (D) 16 (E) 20`),
      steps: [
        T(`$8^{\\frac{2}{3}}$: the cube root of 8 is 2, and $2^2 = 4$.`, `$8^{\\frac{2}{3}}$: 8 ning kub ildizi 2, $2^2 = 4$.`, `$8^{\\frac{2}{3}}$: кубический корень из 8 равен 2, а $2^2 = 4$.`),
        T(`$16^{\\frac{1}{2}} = \\sqrt{16} = 4$. The sum is $4 + 4 = 8$.`, `$16^{\\frac{1}{2}} = \\sqrt{16} = 4$. Yig‘indi $4 + 4 = 8$.`, `$16^{\\frac{1}{2}} = \\sqrt{16} = 4$. Сумма $4 + 4 = 8$.`),
      ],
      a: T(`**Answer: (B) 8.** Multiplying the base by the exponent ($8 \\times \\frac{2}{3}$) is the classic wrong move.`, `**Javob: (B) 8.** Asosni ko‘rsatkichga ko‘paytirish ($8 \\times \\frac{2}{3}$) klassik noto‘g‘ri harakat.`, `**Ответ: (B) 8.** Умножать основание на показатель ($8 \\times \\frac{2}{3}$) — классическая ошибка.`) }),
    h(`Simplifying and combining roots`, `Ildizlarni soddalashtirish va birlashtirish`, `Упрощение и сложение корней`),
    p(`Roots split over **multiplication and division**: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ and $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$. Use this to **simplify**: pull out the largest perfect square.
- $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$
- $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$

You can only **add or subtract like roots** (the same number under the root), just as $5x + 3x = 8x$: $5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$.

For decimals, the number of decimal places halves: $\\sqrt{0.09} = 0.3$ and $\\sqrt{0.0004} = 0.02$.`,
      `Ildizlar **ko‘paytirish va bo‘lishda** ajraladi: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ va $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$. Bundan **soddalashtirish** uchun foydalaning: eng katta to‘liq kvadratni tashqariga chiqaring.
- $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$
- $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$

Faqat **o‘xshash ildizlarni** (ildiz ostida bir xil son) qo‘shish yoki ayirish mumkin, xuddi $5x + 3x = 8x$ kabi: $5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$.

O‘nli kasrlarda verguldan keyingi xonalar soni ikki baravar kamayadi: $\\sqrt{0.09} = 0.3$ va $\\sqrt{0.0004} = 0.02$.`,
      `Корни разбиваются при **умножении и делении**: $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ и $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}$. Этим пользуются для **упрощения**: выносите наибольший полный квадрат.
- $\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$
- $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$

Складывать и вычитать можно только **подобные корни** (одно и то же число под корнем), как $5x + 3x = 8x$: $5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$.

У десятичных число знаков после запятой уменьшается вдвое: $\\sqrt{0.09} = 0.3$ и $\\sqrt{0.0004} = 0.02$.`),
    ex({ title: T(`Simplify, then combine`, `Soddalashtiring, keyin birlashtiring`, `Упростите, затем сложите`),
      q: T(`What is $\\sqrt{75} - \\sqrt{27} + \\sqrt{12}$?

(A) $2\\sqrt{3}$ (B) $4\\sqrt{3}$ (C) $\\sqrt{60}$ (D) $6\\sqrt{3}$ (E) $10\\sqrt{3}$`, `$\\sqrt{75} - \\sqrt{27} + \\sqrt{12}$ nechaga teng?

(A) $2\\sqrt{3}$ (B) $4\\sqrt{3}$ (C) $\\sqrt{60}$ (D) $6\\sqrt{3}$ (E) $10\\sqrt{3}$`, `Чему равно $\\sqrt{75} - \\sqrt{27} + \\sqrt{12}$?

(A) $2\\sqrt{3}$ (B) $4\\sqrt{3}$ (C) $\\sqrt{60}$ (D) $6\\sqrt{3}$ (E) $10\\sqrt{3}$`),
      steps: [
        T(`**Pull out perfect squares:** $\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{12} = 2\\sqrt{3}$.`, `**To‘liq kvadratlarni chiqaring:** $\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{12} = 2\\sqrt{3}$.`, `**Вынесите полные квадраты:** $\\sqrt{75} = 5\\sqrt{3}$, $\\sqrt{27} = 3\\sqrt{3}$, $\\sqrt{12} = 2\\sqrt{3}$.`),
        T(`**Combine like roots:** $5\\sqrt{3} - 3\\sqrt{3} + 2\\sqrt{3} = 4\\sqrt{3}$.`, `**O‘xshash ildizlarni birlashtiring:** $5\\sqrt{3} - 3\\sqrt{3} + 2\\sqrt{3} = 4\\sqrt{3}$.`, `**Сложите подобные корни:** $5\\sqrt{3} - 3\\sqrt{3} + 2\\sqrt{3} = 4\\sqrt{3}$.`),
      ],
      a: T(`**Answer: (B) $4\\sqrt{3}$.** (C) $\\sqrt{60}$ combines the numbers under the roots, which is never allowed.`, `**Javob: (B) $4\\sqrt{3}$.** (C) $\\sqrt{60}$ ildiz ostidagi sonlarni birlashtiradi, bunga hech qachon ruxsat yo‘q.`, `**Ответ: (B) $4\\sqrt{3}$.** (C) $\\sqrt{60}$ складывает числа под корнями, а так делать нельзя никогда.`) }),
    trap(`**Roots do not split over addition.** $\\sqrt{9 + 16} = \\sqrt{25} = 5$, not $\\sqrt{9} + \\sqrt{16} = 7$. The same mistake in reverse: $(\\sqrt{3} + \\sqrt{12})^2$ is not $3 + 12$. Simplify inside first, or expand the square fully.`,
      `**Ildizlar qo‘shishda ajralmaydi.** $\\sqrt{9 + 16} = \\sqrt{25} = 5$, $\\sqrt{9} + \\sqrt{16} = 7$ emas. Teskari ko‘rinishdagi xuddi shu xato: $(\\sqrt{3} + \\sqrt{12})^2$ bu $3 + 12$ emas. Avval ichini soddalashtiring yoki kvadratni to‘liq oching.`,
      `**Корни не разбиваются при сложении.** $\\sqrt{9 + 16} = \\sqrt{25} = 5$, а не $\\sqrt{9} + \\sqrt{16} = 7$. Та же ошибка наоборот: $(\\sqrt{3} + \\sqrt{12})^2$ — это не $3 + 12$. Сначала упростите внутри или полностью раскройте квадрат.`),
    h(`Memorise squares and cubes`, `Kvadrat va kublarni yodlang`, `Выучите квадраты и кубы`),
    p(`Knowing these by heart makes simplifying and estimating instant. You should also know $1^2$ to $10^2$ cold.

${SQ}

To estimate a root, find the perfect squares on either side: $\\sqrt{50}$ is between $\\sqrt{49} = 7$ and $\\sqrt{64} = 8$, and very close to 7. Two values worth remembering: $\\sqrt{2} \\approx 1.4$ and $\\sqrt{3} \\approx 1.7$.`,
      `Bularni yoddan bilish soddalashtirish va taxmin qilishni bir zumda qiladi. $1^2$ dan $10^2$ gacha esa mutlaqo yoddan bilishingiz kerak.

${SQ}

Ildizni taxmin qilish uchun ikki tomondagi to‘liq kvadratlarni toping: $\\sqrt{50}$ soni $\\sqrt{49} = 7$ va $\\sqrt{64} = 8$ orasida, 7 ga juda yaqin. Eslab qolishga arziydigan ikki qiymat: $\\sqrt{2} \\approx 1.4$ va $\\sqrt{3} \\approx 1.7$.`,
      `Если знать это наизусть, упрощение и оценка занимают секунду. А $1^2$–$10^2$ нужно знать безупречно.

${SQ}

Чтобы оценить корень, найдите полные квадраты по обе стороны: $\\sqrt{50}$ лежит между $\\sqrt{49} = 7$ и $\\sqrt{64} = 8$, очень близко к 7. Два значения стоит запомнить: $\\sqrt{2} \\approx 1.4$ и $\\sqrt{3} \\approx 1.7$.`),
    tip(`If a root is left in a denominator, multiply the top and bottom by that root: $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. For a sum or difference such as $\\frac{1}{\\sqrt{3} - 1}$, multiply by the **conjugate** $\\sqrt{3} + 1$: the bottom becomes $3 - 1 = 2$. Answer choices are almost always written without roots in the denominator.`,
      `Agar maxrajda ildiz qolsa, surat va maxrajni shu ildizga ko‘paytiring: $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. $\\frac{1}{\\sqrt{3} - 1}$ kabi yig‘indi yoki ayirma uchun **qo‘shma ifoda** $\\sqrt{3} + 1$ ga ko‘paytiring: maxraj $3 - 1 = 2$ bo‘ladi. Javob variantlari deyarli doim maxrajida ildizsiz yoziladi.`,
      `Если корень остался в знаменателе, умножьте числитель и знаменатель на этот корень: $\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. Для суммы или разности вроде $\\frac{1}{\\sqrt{3} - 1}$ умножайте на **сопряжённое** $\\sqrt{3} + 1$: знаменатель станет $3 - 1 = 2$. Варианты ответов почти всегда записаны без корня в знаменателе.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is $\\sqrt{16 + 9}$?`, `$\\sqrt{16 + 9}$ nechaga teng?`, `Чему равно $\\sqrt{16 + 9}$?`),
      ch: [M('5'), M('7'), M('12'), M('25'), M('49')], a: 0,
      ex: T(`Add first: $\\sqrt{25} = 5$. (B) 7 splits the root over addition, $\\sqrt{16} + \\sqrt{9}$, which is not allowed. (D) 25 forgets the root.`, `Avval qo‘shing: $\\sqrt{25} = 5$. (B) 7 ildizni qo‘shishda ajratadi, $\\sqrt{16} + \\sqrt{9}$, bunga ruxsat yo‘q. (D) 25 ildizni unutadi.`, `Сначала сложите: $\\sqrt{25} = 5$. (B) 7 разбивает корень по сложению, $\\sqrt{16} + \\sqrt{9}$, так нельзя. (D) 25 забывает про корень.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is equal to $\\sqrt{72}$?`, `Quyidagilardan qaysi biri $\\sqrt{72}$ ga teng?`, `Какое из чисел равно $\\sqrt{72}$?`),
      ch: [M('$3\\sqrt{2}$'), M('$2\\sqrt{6}$'), M('$4\\sqrt{3}$'), M('$6\\sqrt{2}$'), M('$36\\sqrt{2}$')], a: 3,
      ex: T(`The largest perfect square in 72 is 36: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. (E) takes the 36 out without taking its root. Quick check: $\\sqrt{72}$ is a little more than $\\sqrt{64} = 8$, and $6\\sqrt{2} \\approx 8.4$.`, `72 dagi eng katta to‘liq kvadrat 36: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. (E) 36 ni ildizini olmasdan tashqariga chiqaradi. Tez tekshiruv: $\\sqrt{72}$ soni $\\sqrt{64} = 8$ dan biroz katta, $6\\sqrt{2} \\approx 8.4$.`, `Наибольший полный квадрат в 72 — это 36: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$. (E) выносит 36, не извлекая из него корень. Быстрая проверка: $\\sqrt{72}$ чуть больше $\\sqrt{64} = 8$, а $6\\sqrt{2} \\approx 8.4$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $27^{\\frac{2}{3}}$?`, `$27^{\\frac{2}{3}}$ nechaga teng?`, `Чему равно $27^{\\frac{2}{3}}$?`),
      ch: [M('3'), M('6'), M('9'), M('18'), M('81')], a: 2,
      ex: T(`The bottom, 3, is the root: $\\sqrt[3]{27} = 3$. The top, 2, is the power: $3^2 = 9$. (D) 18 multiplies $27 \\times \\frac{2}{3}$; (A) 3 stops after the root.`, `Maxraj 3 bu ildiz: $\\sqrt[3]{27} = 3$. Surat 2 bu daraja: $3^2 = 9$. (D) 18 $27 \\times \\frac{2}{3}$ ni ko‘paytiradi; (A) 3 ildizdan keyin to‘xtaydi.`, `Знаменатель 3 — это корень: $\\sqrt[3]{27} = 3$. Числитель 2 — степень: $3^2 = 9$. (D) 18 умножает $27 \\times \\frac{2}{3}$; (A) 3 останавливается после корня.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $\\sqrt{50} + \\sqrt{18}$?`, `$\\sqrt{50} + \\sqrt{18}$ nechaga teng?`, `Чему равно $\\sqrt{50} + \\sqrt{18}$?`),
      ch: [M('$\\sqrt{68}$'), M('$8\\sqrt{2}$'), M('$15\\sqrt{2}$'), M('34'), M('68')], a: 1,
      ex: T(`$\\sqrt{50} = 5\\sqrt{2}$ and $\\sqrt{18} = 3\\sqrt{2}$, which are like roots: $8\\sqrt{2}$. (A) adds under the root; (C) multiplies $5 \\times 3$ instead of adding.`, `$\\sqrt{50} = 5\\sqrt{2}$ va $\\sqrt{18} = 3\\sqrt{2}$, bular o‘xshash ildizlar: $8\\sqrt{2}$. (A) ildiz ostida qo‘shadi; (C) qo‘shish o‘rniga $5 \\times 3$ ni ko‘paytiradi.`, `$\\sqrt{50} = 5\\sqrt{2}$ и $\\sqrt{18} = 3\\sqrt{2}$ — подобные корни: $8\\sqrt{2}$. (A) складывает под корнем; (C) умножает $5 \\times 3$ вместо сложения.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $(\\sqrt{3} + \\sqrt{12})^2$?`, `$(\\sqrt{3} + \\sqrt{12})^2$ nechaga teng?`, `Чему равно $(\\sqrt{3} + \\sqrt{12})^2$?`),
      ch: [M('15'), M('18'), M('27'), M('36'), M('45')], a: 2,
      ex: T(`Simplify inside first: $\\sqrt{12} = 2\\sqrt{3}$, so the sum is $3\\sqrt{3}$, and $(3\\sqrt{3})^2 = 9 \\times 3 = 27$. (A) 15 squares each term separately and forgets the middle term.`, `Avval ichini soddalashtiring: $\\sqrt{12} = 2\\sqrt{3}$, demak yig‘indi $3\\sqrt{3}$ va $(3\\sqrt{3})^2 = 9 \\times 3 = 27$. (A) 15 har bir hadni alohida kvadratga oshiradi va o‘rta hadni unutadi.`, `Сначала упростите внутри: $\\sqrt{12} = 2\\sqrt{3}$, значит сумма $3\\sqrt{3}$, и $(3\\sqrt{3})^2 = 9 \\times 3 = 27$. (A) 15 возводит в квадрат каждое слагаемое отдельно и теряет среднее слагаемое.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $16^{-\\frac{3}{4}}$?`, `$16^{-\\frac{3}{4}}$ nechaga teng?`, `Чему равно $16^{-\\frac{3}{4}}$?`),
      ch: [M('$-12$'), M('$-8$'), M('$\\frac{1}{12}$'), M('$\\frac{1}{8}$'), M('8')], a: 3,
      ex: T(`$16^{\\frac{1}{4}} = 2$ (because $2^4 = 16$), and $2^3 = 8$. The minus sign flips it: $\\frac{1}{8}$. (B) makes the answer negative; (E) ignores the minus sign.`, `$16^{\\frac{1}{4}} = 2$ (chunki $2^4 = 16$) va $2^3 = 8$. Minus ishorasi uni ag‘daradi: $\\frac{1}{8}$. (B) javobni manfiy qiladi; (E) minus ishorasini e’tiborsiz qoldiradi.`, `$16^{\\frac{1}{4}} = 2$ (так как $2^4 = 16$), и $2^3 = 8$. Минус переворачивает: $\\frac{1}{8}$. (B) делает ответ отрицательным; (E) игнорирует минус.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'approx', q: T(`Which of the following is closest to $\\sqrt{80} + \\sqrt{15}$?`, `Quyidagilardan qaysi biri $\\sqrt{80} + \\sqrt{15}$ ga eng yaqin?`, `Какое из чисел ближе всего к $\\sqrt{80} + \\sqrt{15}$?`),
      ch: [M('9'), M('10'), M('11'), M('12'), M('13')], a: 4,
      ex: T(`$\\sqrt{80}$ is just under $\\sqrt{81} = 9$ (about 8.9) and $\\sqrt{15}$ is just under $\\sqrt{16} = 4$ (about 3.9). The sum is about 12.8, closest to 13. (B) 10 is about $\\sqrt{95}$, adding under the root; (C) 11 rounds both roots down to 8 and 3.`, `$\\sqrt{80}$ soni $\\sqrt{81} = 9$ dan sal kichik (taxminan 8.9), $\\sqrt{15}$ esa $\\sqrt{16} = 4$ dan sal kichik (taxminan 3.9). Yig‘indi taxminan 12.8, 13 ga eng yaqin. (B) 10 taxminan $\\sqrt{95}$, ildiz ostida qo‘shish; (C) 11 ikkala ildizni 8 va 3 gacha pastga yaxlitlaydi.`, `$\\sqrt{80}$ чуть меньше $\\sqrt{81} = 9$ (около 8.9), а $\\sqrt{15}$ чуть меньше $\\sqrt{16} = 4$ (около 3.9). Сумма около 12.8, ближе всего к 13. (B) 10 — это примерно $\\sqrt{95}$, сложение под корнем; (C) 11 округляет оба корня вниз до 8 и 3.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`If $x > 0$ and $x^{\\frac{1}{2}} = 2\\sqrt{2}$, what is $x^{\\frac{3}{2}}$?`, `Agar $x > 0$ va $x^{\\frac{1}{2}} = 2\\sqrt{2}$ bo‘lsa, $x^{\\frac{3}{2}}$ nechaga teng?`, `Если $x > 0$ и $x^{\\frac{1}{2}} = 2\\sqrt{2}$, чему равно $x^{\\frac{3}{2}}$?`),
      ch: [M('$6\\sqrt{2}$'), M('$16\\sqrt{2}$'), M('24'), M('64'), M('512')], a: 1,
      ex: T(`$x^{\\frac{3}{2}} = \\left(x^{\\frac{1}{2}}\\right)^3 = (2\\sqrt{2})^3 = 8 \\cdot 2\\sqrt{2} = 16\\sqrt{2}$. Or find $x$ first: $x = (2\\sqrt{2})^2 = 8$ and $8^{\\frac{3}{2}} = 8\\sqrt{8} = 16\\sqrt{2}$. (A) multiplies by 3 instead of cubing.`, `$x^{\\frac{3}{2}} = \\left(x^{\\frac{1}{2}}\\right)^3 = (2\\sqrt{2})^3 = 8 \\cdot 2\\sqrt{2} = 16\\sqrt{2}$. Yoki avval $x$ ni toping: $x = (2\\sqrt{2})^2 = 8$ va $8^{\\frac{3}{2}} = 8\\sqrt{8} = 16\\sqrt{2}$. (A) kubga oshirish o‘rniga 3 ga ko‘paytiradi.`, `$x^{\\frac{3}{2}} = \\left(x^{\\frac{1}{2}}\\right)^3 = (2\\sqrt{2})^3 = 8 \\cdot 2\\sqrt{2} = 16\\sqrt{2}$. Или сначала найдите $x$: $x = (2\\sqrt{2})^2 = 8$ и $8^{\\frac{3}{2}} = 8\\sqrt{8} = 16\\sqrt{2}$. (A) умножает на 3 вместо возведения в куб.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`Which of the following is equal to $\\dfrac{6}{\\sqrt{3}}$?`, `Quyidagilardan qaysi biri $\\dfrac{6}{\\sqrt{3}}$ ga teng?`, `Какое из чисел равно $\\dfrac{6}{\\sqrt{3}}$?`),
      ch: [M('$2\\sqrt{3}$'), M('$3\\sqrt{2}$'), M('$3\\sqrt{3}$'), M('6'), M('$6\\sqrt{3}$')], a: 0,
      ex: T(`Multiply top and bottom by $\\sqrt{3}$: $\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. (E) multiplies only the top by $\\sqrt{3}$. Check: $2\\sqrt{3} \\approx 3.4$ and $6 \\div 1.7 \\approx 3.5$.`, `Surat va maxrajni $\\sqrt{3}$ ga ko‘paytiring: $\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. (E) faqat suratni $\\sqrt{3}$ ga ko‘paytiradi. Tekshiruv: $2\\sqrt{3} \\approx 3.4$ va $6 \\div 1.7 \\approx 3.5$.`, `Умножьте числитель и знаменатель на $\\sqrt{3}$: $\\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$. (E) умножает на $\\sqrt{3}$ только числитель. Проверка: $2\\sqrt{3} \\approx 3.4$ и $6 \\div 1.7 \\approx 3.5$.`) }),
    Q({ d: 'm', shape: 'must', q: T(`If $x^2 = 49$ and $\\sqrt{y} = 3$, which of the following could be the value of $x + y$?`, `Agar $x^2 = 49$ va $\\sqrt{y} = 3$ bo‘lsa, quyidagilardan qaysi biri $x + y$ ning qiymati bo‘lishi mumkin?`, `Если $x^2 = 49$ и $\\sqrt{y} = 3$, какое из чисел может быть значением $x + y$?`),
      ch: [M('$-16$'), M('$-10$'), M('$-4$'), M('$-2$'), M('2')], a: 4,
      ex: T(`$x^2 = 49$ gives $x = 7$ or $x = -7$, but $\\sqrt{y} = 3$ gives only $y = 9$. So $x + y$ is 16 or 2, and only 2 is listed. (C) $-4$ uses $y = 3$ instead of 9.`, `$x^2 = 49$ dan $x = 7$ yoki $x = -7$, lekin $\\sqrt{y} = 3$ dan faqat $y = 9$. Demak $x + y$ 16 yoki 2, ro‘yxatda faqat 2 bor. (C) $-4$ da 9 o‘rniga $y = 3$ olingan.`, `$x^2 = 49$ даёт $x = 7$ или $x = -7$, а $\\sqrt{y} = 3$ даёт только $y = 9$. Значит $x + y$ равно 16 или 2, и в списке есть только 2. (C) $-4$ берёт $y = 3$ вместо 9.`) }),
  ],
  cards: [
    card(T(`Is $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$?`, `$\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ mi?`, `Верно ли $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$?`), T(`No. $\\sqrt{9 + 16} = 5$, not 7. Roots split only over multiplication and division.`, `Yo‘q. $\\sqrt{9 + 16} = 5$, 7 emas. Ildizlar faqat ko‘paytirish va bo‘lishda ajraladi.`, `Нет. $\\sqrt{9 + 16} = 5$, а не 7. Корни разбиваются только при умножении и делении.`)),
    card(T(`What is $x^{\\frac{m}{n}}$?`, `$x^{\\frac{m}{n}}$ nima?`, `Что такое $x^{\\frac{m}{n}}$?`), T(`The $n$-th root of $x$, raised to the power $m$: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 4$.`, `$x$ ning $n$-darajali ildizi, $m$-darajaga oshirilgan: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 4$.`, `Корень $n$-й степени из $x$, возведённый в степень $m$: $8^{\\frac{2}{3}} = (\\sqrt[3]{8})^2 = 4$.`)),
    card(T(`How do you simplify $\\sqrt{72}$?`, `$\\sqrt{72}$ qanday soddalashtiriladi?`, `Как упростить $\\sqrt{72}$?`), T(`Pull out the largest perfect square: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.`, `Eng katta to‘liq kvadratni chiqaring: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.`, `Вынесите наибольший полный квадрат: $\\sqrt{36 \\cdot 2} = 6\\sqrt{2}$.`)),
  ],
  next: T(`**All the Quant, chapter 13, Roots:** read Roots and Fractional Exponents, Simplifying a Root and the sections on perfect squares and on memorising squares and cubes, then do the chapter problem set.`,
    `**All the Quant, 13-bob, Roots:** Roots and Fractional Exponents, Simplifying a Root hamda to‘liq kvadratlar va kvadrat-kublarni yodlash haqidagi bo‘limlarni o‘qing, keyin bob mashqlarini bajaring.`,
    `**All the Quant, глава 13, Roots:** прочитайте Roots and Fractional Exponents, Simplifying a Root и разделы о полных квадратах и о том, какие квадраты и кубы выучить, затем решите задачи главы.`),
};
