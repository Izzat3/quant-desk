import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const RULES = (r, e) => `| ${r} | ${e} |
|---|---|
| $a^m \\cdot a^n = a^{m+n}$ | $2^3 \\cdot 2^4 = 2^7$ |
| $\\dfrac{a^m}{a^n} = a^{m-n}$ | $\\dfrac{5^6}{5^2} = 5^4$ |
| $(a^m)^n = a^{mn}$ | $(3^2)^4 = 3^8$ |
| $a^0 = 1 \\;(a \\neq 0)$ | $7^0 = 1$ |
| $a^{-n} = \\dfrac{1}{a^n}$ | $2^{-3} = \\dfrac{1}{8}$ |
| $(ab)^n = a^n b^n$ | $(2x)^3 = 8x^3$ |
| $\\left(\\dfrac{a}{b}\\right)^n = \\dfrac{a^n}{b^n}$ | $\\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}$ |`;

export default {
  id: 'u2l4', tags: ['exp'], atq: { ch: '12' }, og: { tags: ['exp'] },
  title: T(`Exponents`, `Darajalar`, `Степени`),
  stand: T(
    `After this lesson you use all seven exponent rules, rewrite numbers with a common base, factor out a common term instead of adding powers, and solve equations where the unknown is in the exponent.`,
    `Bu darsdan keyin darajalarning yettita qoidasidan foydalanasiz, sonlarni umumiy asosga keltirasiz, darajalarni qo‘shish o‘rniga umumiy ko‘paytuvchini qavsdan chiqarasiz va noma’lum daraja ko‘rsatkichida turgan tenglamalarni yechasiz.`,
    `После этого урока вы пользуетесь всеми семью правилами степеней, приводите числа к общему основанию, выносите общий множитель вместо сложения степеней и решаете уравнения, где неизвестное стоит в показателе.`),
  blocks: [
    h(`Base and exponent`, `Asos va daraja ko‘rsatkichi`, `Основание и показатель`),
    p(`In $2^5$ the **base** is 2 and the **exponent** is 5. The exponent says how many copies of the base you multiply: $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.

Watch the sign of the base:
- $(-3)^2 = (-3)(-3) = 9$, but $-3^2 = -(3 \\times 3) = -9$. Without parentheses the exponent applies to the 3 only.
- A negative base to an **even** power is positive: $(-2)^4 = 16$. To an **odd** power it stays negative: $(-2)^3 = -8$.

Some bases behave in special ways: $1^n = 1$ and $0^n = 0$ for any positive $n$, and $(-1)^n$ is 1 or $-1$. A fraction between 0 and 1 gets **smaller** when you raise it: $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.`,
      `$2^5$ da **asos** 2, **daraja ko‘rsatkichi** esa 5. Ko‘rsatkich asosni necha marta ko‘paytirishni aytadi: $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.

Asosning ishorasiga e’tibor bering:
- $(-3)^2 = (-3)(-3) = 9$, lekin $-3^2 = -(3 \\times 3) = -9$. Qavssiz daraja faqat 3 ga tegishli.
- Manfiy asos **juft** darajada musbat: $(-2)^4 = 16$. **Toq** darajada manfiy qoladi: $(-2)^3 = -8$.

Ba’zi asoslar o‘ziga xos: istalgan musbat $n$ uchun $1^n = 1$ va $0^n = 0$, $(-1)^n$ esa 1 yoki $-1$. 0 va 1 orasidagi kasr darajaga oshirilganda **kichrayadi**: $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.`,
      `В $2^5$ **основание** 2, а **показатель** 5. Показатель говорит, сколько раз умножить основание: $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$.

Следите за знаком основания:
- $(-3)^2 = (-3)(-3) = 9$, но $-3^2 = -(3 \\times 3) = -9$. Без скобок степень относится только к 3.
- Отрицательное основание в **чётной** степени положительно: $(-2)^4 = 16$. В **нечётной** остаётся отрицательным: $(-2)^3 = -8$.

Некоторые основания ведут себя особо: $1^n = 1$ и $0^n = 0$ для любого положительного $n$, а $(-1)^n$ равно 1 или $-1$. Дробь между 0 и 1 при возведении в степень **уменьшается**: $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$.`),
    h(`The seven rules`, `Yettita qoida`, `Семь правил`),
    p(`Every rule below works **only when the bases are the same** (or, for the last two, when the exponents are the same).

${RULES('Rule', 'Example')}`,
      `Quyidagi har bir qoida **faqat asoslar bir xil bo‘lganda** ishlaydi (oxirgi ikkitasi esa ko‘rsatkichlar bir xil bo‘lganda).

${RULES('Qoida', 'Misol')}`,
      `Каждое правило ниже работает **только при одинаковых основаниях** (а последние два — при одинаковых показателях).

${RULES('Правило', 'Пример')}`),
    why(`The rules are just counting. $2^3 \\cdot 2^4$ is three 2s times four 2s, which is seven 2s: $2^7$. Dividing cancels copies: six 5s over two 5s leaves four. And $2^{-3}$ follows the pattern $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$: every step down divides by 2. You never need to memorise them blindly; you can rebuild any rule in ten seconds.`,
      `Qoidalar shunchaki sanash. $2^3 \\cdot 2^4$ bu uchta 2 ko‘paytirilgan to‘rtta 2, ya’ni yettita 2: $2^7$. Bo‘lish nusxalarni qisqartiradi: oltita 5 ni ikkita 5 ga bo‘lsangiz, to‘rttasi qoladi. $2^{-3}$ esa $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$ qatoriga amal qiladi: har bir pastga qadam 2 ga bo‘ladi. Ularni ko‘r-ko‘rona yodlash shart emas; istalgan qoidani o‘n soniyada qayta tiklay olasiz.`,
      `Правила — это просто счёт. $2^3 \\cdot 2^4$ — это три двойки на четыре двойки, то есть семь двоек: $2^7$. Деление сокращает копии: шесть пятёрок на две пятёрки оставляют четыре. А $2^{-3}$ продолжает ряд $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$: каждый шаг вниз делит на 2. Зубрить вслепую не нужно; любое правило восстанавливается за десять секунд.`),
    trap(`A **negative exponent** does not make a number negative. $2^{-3} = \\frac{1}{8}$, a small positive number. It flips the base: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.`,
      `**Manfiy daraja ko‘rsatkichi** sonni manfiy qilmaydi. $2^{-3} = \\frac{1}{8}$, kichik musbat son. U asosni ag‘daradi: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.`,
      `**Отрицательный показатель** не делает число отрицательным. $2^{-3} = \\frac{1}{8}$ — маленькое положительное число. Он переворачивает основание: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.`),
    h(`All about the base: rewrite with a common base`, `Hammasi asosda: umumiy asosga keltiring`, `Всё дело в основании: приведите к общему`),
    p(`When the bases look different, break them into primes so that the rules apply. Know these by heart:
- $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$, $64 = 2^6$
- $9 = 3^2$, $27 = 3^3$, $81 = 3^4$
- $25 = 5^2$, $125 = 5^3$
- $6^4 = 2^4 \\cdot 3^4$ and $12 = 2^2 \\cdot 3$`,
      `Asoslar har xil ko‘rinsa, qoidalar ishlashi uchun ularni tub ko‘paytuvchilarga ajrating. Bularni yoddan biling:
- $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$, $64 = 2^6$
- $9 = 3^2$, $27 = 3^3$, $81 = 3^4$
- $25 = 5^2$, $125 = 5^3$
- $6^4 = 2^4 \\cdot 3^4$ va $12 = 2^2 \\cdot 3$`,
      `Если основания выглядят разными, разложите их на простые множители, чтобы правила заработали. Знайте наизусть:
- $4 = 2^2$, $8 = 2^3$, $16 = 2^4$, $32 = 2^5$, $64 = 2^6$
- $9 = 3^2$, $27 = 3^3$, $81 = 3^4$
- $25 = 5^2$, $125 = 5^3$
- $6^4 = 2^4 \\cdot 3^4$ и $12 = 2^2 \\cdot 3$`),
    ex({ title: T(`One base for everything`, `Hammasi uchun bitta asos`, `Одно основание для всего`),
      q: T(`What is $\\dfrac{9^4 \\cdot 3^2}{27^3}$?

(A) $\\frac{1}{3}$ (B) 1 (C) 3 (D) 9 (E) 27`, `$\\dfrac{9^4 \\cdot 3^2}{27^3}$ nechaga teng?

(A) $\\frac{1}{3}$ (B) 1 (C) 3 (D) 9 (E) 27`, `Чему равно $\\dfrac{9^4 \\cdot 3^2}{27^3}$?

(A) $\\frac{1}{3}$ (B) 1 (C) 3 (D) 9 (E) 27`),
      steps: [
        T(`**Rewrite in base 3:** $9^4 = (3^2)^4 = 3^8$ and $27^3 = (3^3)^3 = 3^9$.`, `**3 asosga keltiring:** $9^4 = (3^2)^4 = 3^8$ va $27^3 = (3^3)^3 = 3^9$.`, `**Перейдите к основанию 3:** $9^4 = (3^2)^4 = 3^8$ и $27^3 = (3^3)^3 = 3^9$.`),
        T(`**Combine:** $\\frac{3^8 \\cdot 3^2}{3^9} = \\frac{3^{10}}{3^9} = 3^1$.`, `**Birlashtiring:** $\\frac{3^8 \\cdot 3^2}{3^9} = \\frac{3^{10}}{3^9} = 3^1$.`, `**Объедините:** $\\frac{3^8 \\cdot 3^2}{3^9} = \\frac{3^{10}}{3^9} = 3^1$.`),
      ],
      a: T(`**Answer: (C) 3.** No big numbers were needed at any point.`, `**Javob: (C) 3.** Hech bir bosqichda katta sonlar kerak bo‘lmadi.`, `**Ответ: (C) 3.** Больших чисел не понадобилось ни на одном шаге.`) }),
    h(`Adding powers: factor out a common term`, `Darajalarni qo‘shish: umumiy ko‘paytuvchini chiqaring`, `Сложение степеней: вынесите общий множитель`),
    p(`There is **no rule** for adding or subtracting powers. $2^3 + 2^3$ is not $2^6$; it is $2 \\cdot 2^3 = 2^4$. When you see a sum or difference of powers with the same base, **factor out the smallest power**:
$$3^{10} + 3^{11} = 3^{10}(1 + 3) = 4 \\cdot 3^{10}$$
$$2^{20} - 2^{18} = 2^{18}(2^2 - 1) = 3 \\cdot 2^{18}$$`,
      `Darajalarni qo‘shish yoki ayirish uchun **qoida yo‘q**. $2^3 + 2^3$ bu $2^6$ emas; u $2 \\cdot 2^3 = 2^4$. Bir xil asosli darajalar yig‘indisi yoki ayirmasini ko‘rsangiz, **eng kichik darajani qavsdan chiqaring**:
$$3^{10} + 3^{11} = 3^{10}(1 + 3) = 4 \\cdot 3^{10}$$
$$2^{20} - 2^{18} = 2^{18}(2^2 - 1) = 3 \\cdot 2^{18}$$`,
      `Для сложения и вычитания степеней **правила нет**. $2^3 + 2^3$ — это не $2^6$, а $2 \\cdot 2^3 = 2^4$. Увидев сумму или разность степеней с одним основанием, **вынесите наименьшую степень**:
$$3^{10} + 3^{11} = 3^{10}(1 + 3) = 4 \\cdot 3^{10}$$
$$2^{20} - 2^{18} = 2^{18}(2^2 - 1) = 3 \\cdot 2^{18}$$`),
    ex({ title: T(`Factor, then cancel`, `Chiqaring, keyin qisqartiring`, `Вынесите, потом сократите`),
      q: T(`What is $\\dfrac{5^8 - 5^6}{5^6}$?

(A) 4 (B) 20 (C) 24 (D) 25 (E) 125`, `$\\dfrac{5^8 - 5^6}{5^6}$ nechaga teng?

(A) 4 (B) 20 (C) 24 (D) 25 (E) 125`, `Чему равно $\\dfrac{5^8 - 5^6}{5^6}$?

(A) 4 (B) 20 (C) 24 (D) 25 (E) 125`),
      steps: [
        T(`**Factor out the smallest power:** $5^8 - 5^6 = 5^6(5^2 - 1) = 5^6 \\cdot 24$.`, `**Eng kichik darajani chiqaring:** $5^8 - 5^6 = 5^6(5^2 - 1) = 5^6 \\cdot 24$.`, `**Вынесите наименьшую степень:** $5^8 - 5^6 = 5^6(5^2 - 1) = 5^6 \\cdot 24$.`),
        T(`**Cancel:** $\\frac{5^6 \\cdot 24}{5^6} = 24$.`, `**Qisqartiring:** $\\frac{5^6 \\cdot 24}{5^6} = 24$.`, `**Сократите:** $\\frac{5^6 \\cdot 24}{5^6} = 24$.`),
      ],
      a: T(`**Answer: (C) 24.** (D) 25 is $\\frac{5^8}{5^6}$ alone: it forgets the $-5^6$ in the top.`, `**Javob: (C) 24.** (D) 25 bu yolg‘iz $\\frac{5^8}{5^6}$: suratdagi $-5^6$ unutilgan.`, `**Ответ: (C) 24.** (D) 25 — это только $\\frac{5^8}{5^6}$: забыто $-5^6$ в числителе.`) }),
    h(`Equations with exponents`, `Darajali tenglamalar`, `Уравнения со степенями`),
    p(`**Same base:** if $a^x = a^y$, then $x = y$ (for any base other than 0, 1 and $-1$). So rewrite both sides with the same base, then set the exponents equal: $2^{x+1} = 8^2 = 2^6$ gives $x + 1 = 6$, so $x = 5$.

**Same exponent:** if $a^3 = b^3$, then $a = b$. But an **even** exponent hides the sign: $x^2 = 16$ gives $x = 4$ **or** $x = -4$. An odd exponent does not: $x^3 = -8$ gives only $x = -2$.`,
      `**Bir xil asos:** agar $a^x = a^y$ bo‘lsa, $x = y$ (0, 1 va $-1$ dan boshqa istalgan asos uchun). Shuning uchun ikkala tomonni bir xil asosga keltiring, keyin ko‘rsatkichlarni tenglang: $2^{x+1} = 8^2 = 2^6$ dan $x + 1 = 6$, demak $x = 5$.

**Bir xil ko‘rsatkich:** agar $a^3 = b^3$ bo‘lsa, $a = b$. Lekin **juft** ko‘rsatkich ishorani yashiradi: $x^2 = 16$ dan $x = 4$ **yoki** $x = -4$. Toq ko‘rsatkich yashirmaydi: $x^3 = -8$ dan faqat $x = -2$.`,
      `**Одинаковые основания:** если $a^x = a^y$, то $x = y$ (для любого основания, кроме 0, 1 и $-1$). Поэтому приведите обе части к одному основанию и приравняйте показатели: $2^{x+1} = 8^2 = 2^6$ даёт $x + 1 = 6$, значит $x = 5$.

**Одинаковые показатели:** если $a^3 = b^3$, то $a = b$. Но **чётный** показатель прячет знак: $x^2 = 16$ даёт $x = 4$ **или** $x = -4$. Нечётный не прячет: $x^3 = -8$ даёт только $x = -2$.`),
    ex({ title: T(`Unknown in the exponent`, `Noma’lum daraja ko‘rsatkichida`, `Неизвестное в показателе`),
      q: T(`If $3^{2x - 1} = 27^{x - 2}$, what is $x$?

(A) $-5$ (B) 1 (C) 3 (D) 5 (E) 7`, `Agar $3^{2x - 1} = 27^{x - 2}$ bo‘lsa, $x$ nechaga teng?

(A) $-5$ (B) 1 (C) 3 (D) 5 (E) 7`, `Если $3^{2x - 1} = 27^{x - 2}$, чему равно $x$?

(A) $-5$ (B) 1 (C) 3 (D) 5 (E) 7`),
      steps: [
        T(`**Same base:** $27^{x - 2} = (3^3)^{x - 2} = 3^{3x - 6}$.`, `**Bir xil asos:** $27^{x - 2} = (3^3)^{x - 2} = 3^{3x - 6}$.`, `**Одно основание:** $27^{x - 2} = (3^3)^{x - 2} = 3^{3x - 6}$.`),
        T(`**Set the exponents equal:** $2x - 1 = 3x - 6$, so $x = 5$.`, `**Ko‘rsatkichlarni tenglang:** $2x - 1 = 3x - 6$, demak $x = 5$.`, `**Приравняйте показатели:** $2x - 1 = 3x - 6$, значит $x = 5$.`),
      ],
      a: T(`**Answer: (D) 5.** The 3 must multiply the whole exponent $x - 2$, not just the $x$.`, `**Javob: (D) 5.** 3 ko‘rsatkichning faqat $x$ qismiga emas, butun $x - 2$ ga ko‘paytiriladi.`, `**Ответ: (D) 5.** 3 умножается на весь показатель $x - 2$, а не только на $x$.`) }),
    tip(`On hard exponent questions, the first move is almost always the same: **rewrite every base as a power of a prime**. Once everything is in base 2 or base 3, the question usually solves itself.`,
      `Murakkab daraja savollarida birinchi harakat deyarli doim bir xil: **har bir asosni tub sonning darajasi sifatida qayta yozing**. Hammasi 2 yoki 3 asosga kelgach, savol odatda o‘zi yechiladi.`,
      `В сложных вопросах на степени первый ход почти всегда один и тот же: **перепишите каждое основание как степень простого числа**. Когда всё в основании 2 или 3, вопрос обычно решается сам.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is $(-2)^3 + (-2)^2$?`, `$(-2)^3 + (-2)^2$ nechaga teng?`, `Чему равно $(-2)^3 + (-2)^2$?`),
      ch: [M('$-12$'), M('$-4$'), M('0'), M('4'), M('12')], a: 1,
      ex: T(`$(-2)^3 = -8$ (odd power, stays negative) and $(-2)^2 = 4$ (even power, positive). $-8 + 4 = -4$. (A) treats $(-2)^2$ as $-4$; (E) treats $(-2)^3$ as 8.`, `$(-2)^3 = -8$ (toq daraja, manfiy qoladi) va $(-2)^2 = 4$ (juft daraja, musbat). $-8 + 4 = -4$. (A) $(-2)^2$ ni $-4$ deb oladi; (E) $(-2)^3$ ni 8 deb oladi.`, `$(-2)^3 = -8$ (нечётная степень, остаётся отрицательным) и $(-2)^2 = 4$ (чётная, положительна). $-8 + 4 = -4$. (A) считает $(-2)^2$ равным $-4$; (E) считает $(-2)^3$ равным 8.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is equal to $\\dfrac{3^4 \\cdot 3^5}{3^6}$?`, `Quyidagilardan qaysi biri $\\dfrac{3^4 \\cdot 3^5}{3^6}$ ga teng?`, `Какое из чисел равно $\\dfrac{3^4 \\cdot 3^5}{3^6}$?`),
      ch: [M('$3^3$'), M('$3^9$'), M('$3^{14}$'), M('$3^{15}$'), M('$3^{26}$')], a: 0,
      ex: T(`Multiplying adds exponents: $3^{4+5} = 3^9$. Dividing subtracts: $3^{9-6} = 3^3$. (C) multiplies $4 \\times 5$ instead of adding; (B) forgets the division.`, `Ko‘paytirishda ko‘rsatkichlar qo‘shiladi: $3^{4+5} = 3^9$. Bo‘lishda ayiriladi: $3^{9-6} = 3^3$. (C) qo‘shish o‘rniga $4 \\times 5$ ni ko‘paytiradi; (B) bo‘lishni unutadi.`, `При умножении показатели складываются: $3^{4+5} = 3^9$. При делении вычитаются: $3^{9-6} = 3^3$. (C) перемножает $4 \\times 5$ вместо сложения; (B) забывает про деление.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $(2^3)^2 \\cdot 2^{-4}$?`, `$(2^3)^2 \\cdot 2^{-4}$ nechaga teng?`, `Чему равно $(2^3)^2 \\cdot 2^{-4}$?`),
      ch: [M('$\\frac{1}{4}$'), M('2'), M('4'), M('16'), M('32')], a: 2,
      ex: T(`A power of a power multiplies: $(2^3)^2 = 2^6$. Then $2^6 \\cdot 2^{-4} = 2^2 = 4$. (B) adds $3 + 2$ instead of multiplying.`, `Darajaning darajasida ko‘rsatkichlar ko‘paytiriladi: $(2^3)^2 = 2^6$. Keyin $2^6 \\cdot 2^{-4} = 2^2 = 4$. (B) ko‘paytirish o‘rniga $3 + 2$ ni qo‘shadi.`, `Степень степени — показатели перемножаются: $(2^3)^2 = 2^6$. Затем $2^6 \\cdot 2^{-4} = 2^2 = 4$. (B) складывает $3 + 2$ вместо умножения.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $\\dfrac{8^3}{4^2}$?`, `$\\dfrac{8^3}{4^2}$ nechaga teng?`, `Чему равно $\\dfrac{8^3}{4^2}$?`),
      ch: [M('32'), M('64'), M('128'), M('256'), M('512')], a: 0,
      ex: T(`Base 2: $8^3 = 2^9$ and $4^2 = 2^4$, so $2^{9-4} = 2^5 = 32$. (C) 128 writes $4^2$ as $2^2$; (E) 512 is just $8^3$.`, `2 asosda: $8^3 = 2^9$ va $4^2 = 2^4$, demak $2^{9-4} = 2^5 = 32$. (C) 128 $4^2$ ni $2^2$ deb yozadi; (E) 512 bu shunchaki $8^3$.`, `В основании 2: $8^3 = 2^9$ и $4^2 = 2^4$, значит $2^{9-4} = 2^5 = 32$. (C) 128 записывает $4^2$ как $2^2$; (E) 512 — это просто $8^3$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`Which of the following is equal to $3^{10} + 3^{11}$?`, `Quyidagilardan qaysi biri $3^{10} + 3^{11}$ ga teng?`, `Какое из выражений равно $3^{10} + 3^{11}$?`),
      ch: [M('$2 \\cdot 3^{10}$'), M('$3^{11}$'), M('$4 \\cdot 3^{10}$'), M('$3^{21}$'), M('$9^{21}$')], a: 2,
      ex: T(`Factor out the smaller power: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. (D) adds the exponents, which works only for multiplication.`, `Kichikroq darajani chiqaring: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. (D) ko‘rsatkichlarni qo‘shadi, bu faqat ko‘paytirishda ishlaydi.`, `Вынесите меньшую степень: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. (D) складывает показатели, а это работает только при умножении.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $2^{x + 1} = 8^2$, what is $x$?`, `Agar $2^{x + 1} = 8^2$ bo‘lsa, $x$ nechaga teng?`, `Если $2^{x + 1} = 8^2$, чему равно $x$?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('5')], a: 4,
      ex: T(`$8^2 = (2^3)^2 = 2^6$, so $x + 1 = 6$ and $x = 5$. (D) 4 adds $3 + 2$ instead of multiplying.`, `$8^2 = (2^3)^2 = 2^6$, demak $x + 1 = 6$ va $x = 5$. (D) 4 ko‘paytirish o‘rniga $3 + 2$ ni qo‘shadi.`, `$8^2 = (2^3)^2 = 2^6$, значит $x + 1 = 6$ и $x = 5$. (D) 4 складывает $3 + 2$ вместо умножения.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`What is $\\left(\\dfrac{2}{3}\\right)^{-2}$?`, `$\\left(\\dfrac{2}{3}\\right)^{-2}$ nechaga teng?`, `Чему равно $\\left(\\dfrac{2}{3}\\right)^{-2}$?`),
      ch: [M('$-\\frac{9}{4}$'), M('$-\\frac{4}{9}$'), M('$\\frac{4}{9}$'), M('$\\frac{9}{4}$'), M('3')], a: 3,
      ex: T(`A negative exponent flips the base: $\\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$. It never makes the answer negative, so (A) and (B) are out. (E) 3 multiplies $\\frac{3}{2}$ by 2 instead of squaring.`, `Manfiy ko‘rsatkich asosni ag‘daradi: $\\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$. U javobni hech qachon manfiy qilmaydi, shuning uchun (A) va (B) chiqib ketadi. (E) 3 kvadratga oshirish o‘rniga $\\frac{3}{2}$ ni 2 ga ko‘paytiradi.`, `Отрицательный показатель переворачивает основание: $\\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$. Ответ от этого не становится отрицательным, поэтому (A) и (B) отпадают. (E) 3 умножает $\\frac{3}{2}$ на 2 вместо возведения в квадрат.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`If $4^x = 2^{x + 3}$, what is $x$?`, `Agar $4^x = 2^{x + 3}$ bo‘lsa, $x$ nechaga teng?`, `Если $4^x = 2^{x + 3}$, чему равно $x$?`),
      ch: [M('1'), M('3'), M('4'), M('6'), M('8')], a: 1,
      ex: T(`$4^x = (2^2)^x = 2^{2x}$. So $2x = x + 3$ and $x = 3$. Check: $4^3 = 64$ and $2^6 = 64$. (A) 1 treats $4^x$ as $4x$.`, `$4^x = (2^2)^x = 2^{2x}$. Demak $2x = x + 3$ va $x = 3$. Tekshiruv: $4^3 = 64$ va $2^6 = 64$. (A) 1 $4^x$ ni $4x$ deb oladi.`, `$4^x = (2^2)^x = 2^{2x}$. Значит $2x = x + 3$ и $x = 3$. Проверка: $4^3 = 64$ и $2^6 = 64$. (A) 1 принимает $4^x$ за $4x$.`) }),
    Q({ d: 'm', shape: 'vars', q: T(`If $0 < x < 1$, which of the following is the greatest?`, `Agar $0 < x < 1$ bo‘lsa, quyidagilardan qaysi biri eng katta?`, `Если $0 < x < 1$, какое из выражений наибольшее?`),
      ch: [M('$x^3$'), M('$x^2$'), M('$x$'), M('$-x$'), M('$\\frac{1}{x}$')], a: 4,
      ex: T(`Test $x = \\frac{1}{2}$: $x^3 = \\frac{1}{8}$, $x^2 = \\frac{1}{4}$, $x = \\frac{1}{2}$, $-x = -\\frac{1}{2}$ and $\\frac{1}{x} = 2$. Between 0 and 1, powers make a number smaller, while $\\frac{1}{x} = x^{-1}$ is bigger than 1.`, `$x = \\frac{1}{2}$ ni sinang: $x^3 = \\frac{1}{8}$, $x^2 = \\frac{1}{4}$, $x = \\frac{1}{2}$, $-x = -\\frac{1}{2}$ va $\\frac{1}{x} = 2$. 0 va 1 orasida darajalar sonni kichraytiradi, $\\frac{1}{x} = x^{-1}$ esa 1 dan katta.`, `Проверьте $x = \\frac{1}{2}$: $x^3 = \\frac{1}{8}$, $x^2 = \\frac{1}{4}$, $x = \\frac{1}{2}$, $-x = -\\frac{1}{2}$ и $\\frac{1}{x} = 2$. Между 0 и 1 степени уменьшают число, а $\\frac{1}{x} = x^{-1}$ больше 1.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $5^0 + 5^{-1}$?`, `$5^0 + 5^{-1}$ nechaga teng?`, `Чему равно $5^0 + 5^{-1}$?`),
      ch: [M('$-5$'), M('$-4$'), M('$\\frac{1}{5}$'), M('$\\frac{6}{5}$'), M('$\\frac{26}{5}$')], a: 3,
      ex: T(`$5^0 = 1$ (any non-zero number to the power 0) and $5^{-1} = \\frac{1}{5}$. The sum is $\\frac{6}{5}$. (C) treats $5^0$ as 0; (B) treats $5^{-1}$ as $-5$.`, `$5^0 = 1$ (noldan farqli har qanday sonning nolinchi darajasi) va $5^{-1} = \\frac{1}{5}$. Yig‘indi $\\frac{6}{5}$. (C) $5^0$ ni 0 deb oladi; (B) $5^{-1}$ ni $-5$ deb oladi.`, `$5^0 = 1$ (любое ненулевое число в нулевой степени) и $5^{-1} = \\frac{1}{5}$. Сумма $\\frac{6}{5}$. (C) считает $5^0$ равным 0; (B) считает $5^{-1}$ равным $-5$.`) }),
  ],
  cards: [
    card(T(`$a^m \\cdot a^n$ and $(a^m)^n$?`, `$a^m \\cdot a^n$ va $(a^m)^n$?`, `$a^m \\cdot a^n$ и $(a^m)^n$?`), T(`Multiplying adds exponents: $a^{m+n}$. A power of a power multiplies them: $a^{mn}$.`, `Ko‘paytirishda ko‘rsatkichlar qo‘shiladi: $a^{m+n}$. Darajaning darajasida ko‘paytiriladi: $a^{mn}$.`, `При умножении показатели складываются: $a^{m+n}$. Степень степени — перемножаются: $a^{mn}$.`)),
    card(T(`What is $2^{-3}$?`, `$2^{-3}$ nechaga teng?`, `Чему равно $2^{-3}$?`), T(`$\\frac{1}{8}$. A negative exponent flips the base; it does not make the number negative.`, `$\\frac{1}{8}$. Manfiy ko‘rsatkich asosni ag‘daradi; sonni manfiy qilmaydi.`, `$\\frac{1}{8}$. Отрицательный показатель переворачивает основание, а не делает число отрицательным.`)),
    card(T(`How do you simplify $3^{10} + 3^{11}$?`, `$3^{10} + 3^{11}$ qanday soddalashtiriladi?`, `Как упростить $3^{10} + 3^{11}$?`), T(`Factor out the smallest power: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. There is no rule for adding powers.`, `Eng kichik darajani chiqaring: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. Darajalarni qo‘shish qoidasi yo‘q.`, `Вынесите наименьшую степень: $3^{10}(1 + 3) = 4 \\cdot 3^{10}$. Правила сложения степеней нет.`)),
  ],
  next: T(`**All the Quant, chapter 12, Exponents:** read All About the Base, Combining Terms with Common Bases, Fractions and Exponents, Factoring Out a Common Term, Equations with Exponents and Same Base or Same Exponent, then do the chapter problem set.`,
    `**All the Quant, 12-bob, Exponents:** All About the Base, Combining Terms with Common Bases, Fractions and Exponents, Factoring Out a Common Term, Equations with Exponents va Same Base or Same Exponent bo‘limlarini o‘qing, keyin bob mashqlarini bajaring.`,
    `**All the Quant, глава 12, Exponents:** прочитайте All About the Base, Combining Terms with Common Bases, Fractions and Exponents, Factoring Out a Common Term, Equations with Exponents и Same Base or Same Exponent, затем решите задачи главы.`),
};
