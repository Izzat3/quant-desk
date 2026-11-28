import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u3l1', tags: ['func'], atq: { ch: '15' }, og: { tags: ['func'] },
  title: T(`Formulas and functions`, `Formulalar va funksiyalar`, `Формулы и функции`),
  stand: T(
    `After this lesson you plug numbers into any formula without sign slips, work with made-up symbols such as $a \\star b$, read function notation including $f(g(x))$, and tell how a result changes when its inputs are doubled or halved.`,
    `Bu darsdan keyin istalgan formulaga sonlarni ishora xatosisiz qo‘yasiz, $a \\star b$ kabi o‘ylab topilgan belgilar bilan ishlaysiz, funksiya yozuvini, jumladan $f(g(x))$ ni o‘qiysiz va kirish qiymatlari ikki baravar oshsa yoki kamaysa natija qanday o‘zgarishini aytasiz.`,
    `После этого урока вы подставляете числа в любую формулу без ошибок в знаках, работаете с придуманными значками вроде $a \\star b$, читаете запись функций, включая $f(g(x))$, и понимаете, как меняется результат, если входные значения удвоить или уменьшить вдвое.`),
  blocks: [
    h(`Plug-in formulas`, `Formulaga qo‘yish`, `Подстановка в формулу`),
    p(`Many GMAT questions hand you a formula and ask you to use it. Nothing needs to be memorised: the work is to **replace each letter with its value and calculate carefully**.

The one habit that prevents most mistakes: when you replace a letter, put the value **in parentheses**. If $y = x^2 - 4x$ and $x = -3$, write $y = (-3)^2 - 4(-3) = 9 + 12 = 21$. Without the parentheses it is easy to write $-3^2$, which is $-9$, or $-4 - 3$, which is $-7$.`,
      `Ko‘p GMAT savollari sizga formula beradi va undan foydalanishni so‘raydi. Hech narsani yodlash shart emas: vazifa **har bir harf o‘rniga uning qiymatini qo‘yib, diqqat bilan hisoblash**.

Ko‘p xatolarning oldini oladigan bitta odat: harf o‘rniga qiymat qo‘yganda uni **qavsga oling**. Agar $y = x^2 - 4x$ va $x = -3$ bo‘lsa, $y = (-3)^2 - 4(-3) = 9 + 12 = 21$ deb yozing. Qavssiz $-3^2$ deb yozib yuborish oson, bu esa $-9$, yoki $-4 - 3$ deb yozish oson, bu esa $-7$.`,
      `Многие вопросы GMAT дают формулу и просят ею воспользоваться. Ничего заучивать не нужно: задача в том, чтобы **заменить каждую букву её значением и аккуратно посчитать**.

Одна привычка предотвращает большинство ошибок: подставляя значение вместо буквы, берите его **в скобки**. Если $y = x^2 - 4x$ и $x = -3$, пишите $y = (-3)^2 - 4(-3) = 9 + 12 = 21$. Без скобок легко написать $-3^2$, а это $-9$, или $-4 - 3$, а это $-7$.`),
    trap(`**$-3^2$ is not $(-3)^2$.** The exponent applies only to what it touches. $-3^2 = -(3^2) = -9$, while $(-3)^2 = 9$. Every time a negative number goes into a formula with a square, wrap it in parentheses first.`,
      `**$-3^2$ bu $(-3)^2$ emas.** Daraja faqat o‘zi tegib turgan narsaga tegishli. $-3^2 = -(3^2) = -9$, $(-3)^2 = 9$ esa. Manfiy son kvadrat bor formulaga tushganda har safar uni avval qavsga oling.`,
      `**$-3^2$ — это не $(-3)^2$.** Степень относится только к тому, к чему она прикреплена. $-3^2 = -(3^2) = -9$, а $(-3)^2 = 9$. Каждый раз, когда отрицательное число попадает в формулу с квадратом, сначала возьмите его в скобки.`),
    h(`Made-up symbols`, `O‘ylab topilgan belgilar`, `Придуманные значки`),
    p(`The GMAT likes to invent a symbol and define it on the spot, for example: "for all numbers $a$ and $b$, $a \\star b = a^2 - 2b$". The symbol means nothing outside this question. It is just a formula with two inputs: the number on the **left** goes where $a$ is, the number on the **right** goes where $b$ is.

So $5 \\star 3 = 5^2 - 2(3) = 25 - 6 = 19$, and $3 \\star 5 = 9 - 10 = -1$. Order matters.`,
      `GMAT belgini o‘ylab topib, uni o‘sha joyda aniqlashni yaxshi ko‘radi, masalan: "barcha $a$ va $b$ sonlar uchun $a \\star b = a^2 - 2b$". Bu belgi shu savoldan tashqarida hech narsani anglatmaydi. U shunchaki ikki kirishli formula: **chapdagi** son $a$ o‘rniga, **o‘ngdagi** son $b$ o‘rniga qo‘yiladi.

Demak $5 \\star 3 = 5^2 - 2(3) = 25 - 6 = 19$, $3 \\star 5 = 9 - 10 = -1$ esa. Tartib muhim.`,
      `GMAT любит придумать значок и тут же дать ему определение, например: «для любых чисел $a$ и $b$ $a \\star b = a^2 - 2b$». Вне этого вопроса значок ничего не означает. Это просто формула с двумя входами: число **слева** ставится вместо $a$, число **справа** вместо $b$.

Значит $5 \\star 3 = 5^2 - 2(3) = 25 - 6 = 19$, а $3 \\star 5 = 9 - 10 = -1$. Порядок важен.`),
    ex({ title: T(`A symbol used twice`, `Ikki marta ishlatilgan belgi`, `Значок дважды`),
      q: T(`For all numbers $a$ and $b$, $a \\star b = a^2 - 2b$. What is the value of $(1 \\star 2) \\star 4$?

(A) $-17$ (B) $-1$ (C) 1 (D) 9 (E) 17`, `Barcha $a$ va $b$ sonlar uchun $a \\star b = a^2 - 2b$. $(1 \\star 2) \\star 4$ ning qiymati nechaga teng?

(A) $-17$ (B) $-1$ (C) 1 (D) 9 (E) 17`, `Для любых чисел $a$ и $b$ $a \\star b = a^2 - 2b$. Чему равно $(1 \\star 2) \\star 4$?

(A) $-17$ (B) $-1$ (C) 1 (D) 9 (E) 17`),
      steps: [
        T(`**Inside first,** like any parentheses: $1 \\star 2 = 1^2 - 2(2) = 1 - 4 = -3$.`, `**Avval ichkarisi,** har qanday qavs kabi: $1 \\star 2 = 1^2 - 2(2) = 1 - 4 = -3$.`, `**Сначала внутри,** как с любыми скобками: $1 \\star 2 = 1^2 - 2(2) = 1 - 4 = -3$.`),
        T(`**Now use that result as the left input:** $(-3) \\star 4 = (-3)^2 - 2(4) = 9 - 8 = 1$.`, `**Endi shu natijani chap kirish sifatida ishlating:** $(-3) \\star 4 = (-3)^2 - 2(4) = 9 - 8 = 1$.`, `**Теперь этот результат — левый вход:** $(-3) \\star 4 = (-3)^2 - 2(4) = 9 - 8 = 1$.`),
      ],
      a: T(`**Answer: (C) 1.** (A) $-17$ is what you get by writing $-3^2 = -9$ without parentheses.`, `**Javob: (C) 1.** Qavssiz $-3^2 = -9$ deb yozsangiz, (A) $-17$ chiqadi.`, `**Ответ: (C) 1.** (A) $-17$ получится, если написать $-3^2 = -9$ без скобок.`) }),
    h(`Functions`, `Funksiyalar`, `Функции`),
    p(`A **function** is a rule that turns an input into an output. $f(x) = x^2 - 3x$ means: "take the input, square it, then subtract three times the input". The letter $f$ is the name of the rule; $x$ just marks where the input goes.

$f(4)$ means "use 4 as the input": $f(4) = 4^2 - 3(4) = 16 - 12 = 4$.

The input can be an expression. To find $f(a + 1)$, replace **every** $x$ with $(a + 1)$:
$$\\begin{aligned} f(a + 1) &= (a + 1)^2 - 3(a + 1) \\\\ &= a^2 + 2a + 1 - 3a - 3 \\\\ &= a^2 - a - 2 \\end{aligned}$$`,
      `**Funksiya** bu kirish qiymatini natijaga aylantiradigan qoida. $f(x) = x^2 - 3x$ degani: "kirishni oling, kvadratga ko‘taring, keyin kirishning uch baravarini ayiring". $f$ harfi qoidaning nomi; $x$ esa kirish qayerga qo‘yilishini ko‘rsatadi, xolos.

$f(4)$ degani "kirish sifatida 4 ni oling": $f(4) = 4^2 - 3(4) = 16 - 12 = 4$.

Kirish ifoda ham bo‘lishi mumkin. $f(a + 1)$ ni topish uchun **har bir** $x$ ni $(a + 1)$ bilan almashtiring:
$$\\begin{aligned} f(a + 1) &= (a + 1)^2 - 3(a + 1) \\\\ &= a^2 + 2a + 1 - 3a - 3 \\\\ &= a^2 - a - 2 \\end{aligned}$$`,
      `**Функция** — это правило, которое превращает вход в выход. $f(x) = x^2 - 3x$ означает: «возьмите вход, возведите в квадрат, затем вычтите утроенный вход». Буква $f$ — имя правила; $x$ просто показывает, куда ставится вход.

$f(4)$ означает «вход равен 4»: $f(4) = 4^2 - 3(4) = 16 - 12 = 4$.

Входом может быть выражение. Чтобы найти $f(a + 1)$, замените **каждый** $x$ на $(a + 1)$:
$$\\begin{aligned} f(a + 1) &= (a + 1)^2 - 3(a + 1) \\\\ &= a^2 + 2a + 1 - 3a - 3 \\\\ &= a^2 - a - 2 \\end{aligned}$$`),
    f(T(`f(x) = x^2 - 3x \\qquad \\Downarrow \\qquad f(\\,\\square\\,) = (\\,\\square\\,)^2 - 3(\\,\\square\\,)`, `f(x) = x^2 - 3x \\qquad \\Downarrow \\qquad f(\\,\\square\\,) = (\\,\\square\\,)^2 - 3(\\,\\square\\,)`, `f(x) = x^2 - 3x \\qquad \\Downarrow \\qquad f(\\,\\square\\,) = (\\,\\square\\,)^2 - 3(\\,\\square\\,)`),
      T(`Whatever goes in the box replaces every x, in parentheses`, `Qutichaga nima tushsa, har bir x o‘rniga qavs ichida qo‘yiladi`, `Что стоит в квадратике, заменяет каждый x, в скобках`)),
    why(`Thinking of $x$ as an empty box stops the most common function error. People see $f(a + 1)$ and write $a^2 - 3a + 1$, as if the “$+ 1$” sat outside. The box picture forces the whole input into every slot.`,
      `$x$ ni bo‘sh quticha deb tasavvur qilish funksiyalardagi eng ko‘p uchraydigan xatoning oldini oladi. Odamlar $f(a + 1)$ ni ko‘rib, “$+ 1$” tashqarida turgandek $a^2 - 3a + 1$ deb yozadi. Quticha tasviri butun kirishni har bir joyga qo‘yishga majbur qiladi.`,
      `Если представлять $x$ пустым квадратиком, исчезает самая частая ошибка с функциями. Люди видят $f(a + 1)$ и пишут $a^2 - 3a + 1$, как будто «$+ 1$» стоит снаружи. Картинка с квадратиком заставляет вставлять весь вход в каждое место.`),
    h(`A function inside a function`, `Funksiya ichida funksiya`, `Функция внутри функции`),
    p(`$f(g(x))$ means: apply $g$ first, then feed its output into $f$. Work from the **inside out**, exactly as with parentheses. $f(g(x))$ and $g(f(x))$ are usually different numbers.`,
      `$f(g(x))$ degani: avval $g$ ni qo‘llang, keyin uning natijasini $f$ ga bering. Qavslardagi kabi **ichkaridan tashqariga** ishlang. $f(g(x))$ va $g(f(x))$ odatda turli sonlar.`,
      `$f(g(x))$ означает: сначала примените $g$, затем передайте её результат в $f$. Работайте **изнутри наружу**, как со скобками. $f(g(x))$ и $g(f(x))$ обычно дают разные числа.`),
    ex({ title: T(`Inside out`, `Ichkaridan tashqariga`, `Изнутри наружу`),
      q: T(`If $f(x) = 2x + 1$ and $g(x) = x^2$, what is $f(g(-2)) - g(f(-2))$?

(A) $-18$ (B) $-6$ (C) 0 (D) 6 (E) 18`, `Agar $f(x) = 2x + 1$ va $g(x) = x^2$ bo‘lsa, $f(g(-2)) - g(f(-2))$ nechaga teng?

(A) $-18$ (B) $-6$ (C) 0 (D) 6 (E) 18`, `Если $f(x) = 2x + 1$ и $g(x) = x^2$, чему равно $f(g(-2)) - g(f(-2))$?

(A) $-18$ (B) $-6$ (C) 0 (D) 6 (E) 18`),
      steps: [
        T(`**First part:** $g(-2) = (-2)^2 = 4$, then $f(4) = 2(4) + 1 = 9$.`, `**Birinchi qism:** $g(-2) = (-2)^2 = 4$, keyin $f(4) = 2(4) + 1 = 9$.`, `**Первая часть:** $g(-2) = (-2)^2 = 4$, затем $f(4) = 2(4) + 1 = 9$.`),
        T(`**Second part:** $f(-2) = 2(-2) + 1 = -3$, then $g(-3) = (-3)^2 = 9$.`, `**Ikkinchi qism:** $f(-2) = 2(-2) + 1 = -3$, keyin $g(-3) = (-3)^2 = 9$.`, `**Вторая часть:** $f(-2) = 2(-2) + 1 = -3$, затем $g(-3) = (-3)^2 = 9$.`),
        T(`**Subtract:** $9 - 9 = 0$.`, `**Ayiring:** $9 - 9 = 0$.`, `**Вычтите:** $9 - 9 = 0$.`),
      ],
      a: T(`**Answer: (C) 0.** Here the two orders happen to give the same number, but only because of $-2$. With $x = 1$ they give 3 and 9. Never assume the order does not matter.`, `**Javob: (C) 0.** Bu yerda ikki tartib tasodifan bir xil son berdi, lekin faqat $-2$ tufayli. $x = 1$ da ular 3 va 9 beradi. Tartib muhim emas deb hech qachon o‘ylamang.`, `**Ответ: (C) 0.** Здесь оба порядка случайно дали одно число, но только из-за $-2$. При $x = 1$ получится 3 и 9. Никогда не считайте, что порядок неважен.`) }),
    trap(`**$f(2x)$ is not $2f(x)$.** If $f(x) = x + 5$, then $f(2x) = 2x + 5$, but $2f(x) = 2x + 10$. In the same way $f(a + b)$ is usually not $f(a) + f(b)$. Write out the input in the box every time.`,
      `**$f(2x)$ bu $2f(x)$ emas.** Agar $f(x) = x + 5$ bo‘lsa, $f(2x) = 2x + 5$, lekin $2f(x) = 2x + 10$. Xuddi shunday $f(a + b)$ odatda $f(a) + f(b)$ ga teng emas. Har safar kirishni qutichaga yozib chiqing.`,
      `**$f(2x)$ — это не $2f(x)$.** Если $f(x) = x + 5$, то $f(2x) = 2x + 5$, а $2f(x) = 2x + 10$. Точно так же $f(a + b)$ обычно не равно $f(a) + f(b)$. Каждый раз вписывайте вход в квадратик.`),
    h(`When the inputs change`, `Kirish qiymatlari o‘zgarganda`, `Когда меняются входные значения`),
    p(`A popular question gives a formula and asks what happens to the result when one input is doubled, tripled or halved, without giving any actual values. Example: $y = \\dfrac{kx^2}{z}$, where $k$ is a constant. If $x$ doubles and $z$ triples, what happens to $y$?

The cleanest way is to **pick 1 for everything**, then change only what the question changes:
- before: $x = 1$, $z = 1$, $k = 1$, so $y = \\dfrac{1 \\cdot 1^2}{1} = 1$
- after: $x = 2$, $z = 3$, so $y = \\dfrac{1 \\cdot 2^2}{3} = \\dfrac{4}{3}$

$y$ is multiplied by $\\frac{4}{3}$. You did not need to know what $k$ is, because it is the same before and after.`,
      `Mashhur savol formulani beradi va bitta kirish ikki, uch baravar oshsa yoki ikki baravar kamaysa natija nima bo‘lishini so‘raydi, hech qanday aniq qiymat bermasdan. Misol: $y = \\dfrac{kx^2}{z}$, bu yerda $k$ o‘zgarmas. Agar $x$ ikki baravar, $z$ uch baravar oshsa, $y$ ga nima bo‘ladi?

Eng toza yo‘l: **hamma narsa uchun 1 ni tanlang**, keyin faqat savol o‘zgartirgan narsani o‘zgartiring:
- oldin: $x = 1$, $z = 1$, $k = 1$, demak $y = \\dfrac{1 \\cdot 1^2}{1} = 1$
- keyin: $x = 2$, $z = 3$, demak $y = \\dfrac{1 \\cdot 2^2}{3} = \\dfrac{4}{3}$

$y$ $\\frac{4}{3}$ ga ko‘payadi. $k$ nimaligini bilish shart emas edi, chunki u oldin ham, keyin ham bir xil.`,
      `Популярный вопрос даёт формулу и спрашивает, что будет с результатом, если один вход удвоить, утроить или уменьшить вдвое, не давая никаких конкретных значений. Пример: $y = \\dfrac{kx^2}{z}$, где $k$ — константа. Если $x$ удвоить, а $z$ утроить, что будет с $y$?

Самый чистый способ — **взять 1 для всего**, а потом изменить только то, что меняет вопрос:
- до: $x = 1$, $z = 1$, $k = 1$, значит $y = \\dfrac{1 \\cdot 1^2}{1} = 1$
- после: $x = 2$, $z = 3$, значит $y = \\dfrac{1 \\cdot 2^2}{3} = \\dfrac{4}{3}$

$y$ умножается на $\\frac{4}{3}$. Знать $k$ не нужно: оно одинаковое до и после.`),
    tip(`Remember what a square does: doubling an input that is **squared** multiplies the result by 4, tripling it multiplies by 9. An input in the **denominator** works the other way: doubling it halves the result.`,
      `Kvadrat nima qilishini eslang: **kvadratga ko‘tarilgan** kirishni ikki baravar oshirish natijani 4 ga, uch baravar oshirish 9 ga ko‘paytiradi. **Maxrajdagi** kirish teskari ishlaydi: uni ikki baravar oshirish natijani ikki baravar kamaytiradi.`,
      `Помните, что делает квадрат: удвоение входа, который **возводится в квадрат**, умножает результат на 4, утроение — на 9. Вход в **знаменателе** работает наоборот: если его удвоить, результат уменьшится вдвое.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`For all numbers $a$ and $b$, $a \\star b = a^2 - 2b$. What is $(-3) \\star 4$?`, `Barcha $a$ va $b$ sonlar uchun $a \\star b = a^2 - 2b$. $(-3) \\star 4$ nechaga teng?`, `Для любых чисел $a$ и $b$ $a \\star b = a^2 - 2b$. Чему равно $(-3) \\star 4$?`),
      ch: [M('$-17$'), M('$-1$'), M('1'), M('7'), M('17')], a: 2,
      ex: T(`$(-3)^2 - 2(4) = 9 - 8 = 1$. (A) $-17$ writes $-3^2 = -9$; (E) 17 adds the $2b$ instead of subtracting it.`, `$(-3)^2 - 2(4) = 9 - 8 = 1$. (A) $-17$ da $-3^2 = -9$ deb yozilgan; (E) 17 da $2b$ ayirish o‘rniga qo‘shilgan.`, `$(-3)^2 - 2(4) = 9 - 8 = 1$. (A) $-17$ — записали $-3^2 = -9$; (E) 17 — прибавили $2b$ вместо вычитания.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $f(x) = x^2 - 3x + 2$, what is $f(-2)$?`, `Agar $f(x) = x^2 - 3x + 2$ bo‘lsa, $f(-2)$ nechaga teng?`, `Если $f(x) = x^2 - 3x + 2$, чему равно $f(-2)$?`),
      ch: [M('0'), M('4'), M('8'), M('12'), M('16')], a: 3,
      ex: T(`$(-2)^2 - 3(-2) + 2 = 4 + 6 + 2 = 12$. (A) 0 comes from $4 - 6 + 2$, forgetting that $-3$ times $-2$ is $+6$; (B) 4 writes $-2^2 = -4$.`, `$(-2)^2 - 3(-2) + 2 = 4 + 6 + 2 = 12$. (A) 0 javobi $4 - 6 + 2$ dan chiqadi: $-3$ ni $-2$ ga ko‘paytirsa $+6$ bo‘lishi unutilgan; (B) 4 da $-2^2 = -4$ deb yozilgan.`, `$(-2)^2 - 3(-2) + 2 = 4 + 6 + 2 = 12$. (A) 0 получится из $4 - 6 + 2$: забыли, что $-3$ на $-2$ даёт $+6$; (B) 4 — записали $-2^2 = -4$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $f(x) = 2x + 3$ and $g(x) = x^2 - 1$, what is $f(g(2))$?`, `Agar $f(x) = 2x + 3$ va $g(x) = x^2 - 1$ bo‘lsa, $f(g(2))$ nechaga teng?`, `Если $f(x) = 2x + 3$ и $g(x) = x^2 - 1$, чему равно $f(g(2))$?`),
      ch: [M('7'), M('9'), M('15'), M('48'), M('49')], a: 1,
      ex: T(`Inside first: $g(2) = 4 - 1 = 3$. Then $f(3) = 2(3) + 3 = 9$. (D) 48 is $g(f(2)) = g(7)$, the wrong order; (A) 7 is $f(2)$ alone.`, `Avval ichkarisi: $g(2) = 4 - 1 = 3$. Keyin $f(3) = 2(3) + 3 = 9$. (D) 48 bu $g(f(2)) = g(7)$, noto‘g‘ri tartib; (A) 7 bu yolg‘iz $f(2)$.`, `Сначала внутри: $g(2) = 4 - 1 = 3$. Затем $f(3) = 2(3) + 3 = 9$. (D) 48 — это $g(f(2)) = g(7)$, неверный порядок; (A) 7 — это просто $f(2)$.`) }),
    Q({ d: 'm', shape: 'vars', q: T(`If $f(x) = 3x - 5$, what is $f(2a) - 2f(a)$?`, `Agar $f(x) = 3x - 5$ bo‘lsa, $f(2a) - 2f(a)$ nechaga teng?`, `Если $f(x) = 3x - 5$, чему равно $f(2a) - 2f(a)$?`),
      ch: [M('$-10$'), M('$-5$'), M('0'), M('5'), M('$6a - 5$')], a: 3,
      ex: T(`$f(2a) = 3(2a) - 5 = 6a - 5$ and $2f(a) = 2(3a - 5) = 6a - 10$. The difference is $(6a - 5) - (6a - 10) = 5$. (C) 0 assumes $f(2a) = 2f(a)$; (B) $-5$ subtracts in the wrong order.`, `$f(2a) = 3(2a) - 5 = 6a - 5$ va $2f(a) = 2(3a - 5) = 6a - 10$. Ayirma $(6a - 5) - (6a - 10) = 5$. (C) 0 da $f(2a) = 2f(a)$ deb faraz qilingan; (B) $-5$ da noto‘g‘ri tartibda ayirilgan.`, `$f(2a) = 3(2a) - 5 = 6a - 5$ и $2f(a) = 2(3a - 5) = 6a - 10$. Разность $(6a - 5) - (6a - 10) = 5$. (C) 0 предполагает, что $f(2a) = 2f(a)$; (B) $-5$ — вычли в обратном порядке.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`For all numbers $x$ and $y$ with $x \\neq y$, $x \\oplus y = \\dfrac{x + y}{x - y}$. What is $(5 \\oplus 3) \\oplus 2$?`, `$x \\neq y$ bo‘lgan barcha $x$ va $y$ sonlar uchun $x \\oplus y = \\dfrac{x + y}{x - y}$. $(5 \\oplus 3) \\oplus 2$ nechaga teng?`, `Для любых чисел $x$ и $y$, где $x \\neq y$, $x \\oplus y = \\dfrac{x + y}{x - y}$. Чему равно $(5 \\oplus 3) \\oplus 2$?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('6')], a: 2,
      ex: T(`Inside first: $5 \\oplus 3 = \\frac{8}{2} = 4$. Then $4 \\oplus 2 = \\frac{6}{2} = 3$. (D) 4 stops after the first step; (E) 6 forgets the denominator.`, `Avval ichkarisi: $5 \\oplus 3 = \\frac{8}{2} = 4$. Keyin $4 \\oplus 2 = \\frac{6}{2} = 3$. (D) 4 birinchi qadamdan keyin to‘xtaydi; (E) 6 da maxraj unutilgan.`, `Сначала внутри: $5 \\oplus 3 = \\frac{8}{2} = 4$. Затем $4 \\oplus 2 = \\frac{6}{2} = 3$. (D) 4 — остановка после первого шага; (E) 6 — забыли знаменатель.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`In the formula $y = \\dfrac{kx^2}{z}$, $k$ is a positive constant. If $x$ is doubled and $z$ is halved, $y$ is multiplied by which of the following?`, `$y = \\dfrac{kx^2}{z}$ formulasida $k$ musbat o‘zgarmas. Agar $x$ ikki baravar oshirilsa va $z$ ikki baravar kamaytirilsa, $y$ quyidagilardan qaysi biriga ko‘payadi?`, `В формуле $y = \\dfrac{kx^2}{z}$ $k$ — положительная константа. Если $x$ удвоить, а $z$ уменьшить вдвое, на что умножится $y$?`),
      ch: [M('$\\frac{1}{2}$'), M('1'), M('2'), M('4'), M('8')], a: 4,
      ex: T(`Pick 1s: before, $y = \\frac{1 \\cdot 1}{1} = 1$. After, $x = 2$ and $z = \\frac{1}{2}$: $y = \\frac{4}{1/2} = 8$. Doubling the squared $x$ gives $\\times 4$, and halving the denominator gives another $\\times 2$. (D) 4 ignores the change in $z$; (C) 2 multiplies by $\\frac{1}{2}$ instead of dividing.`, `1 larni tanlang: oldin $y = \\frac{1 \\cdot 1}{1} = 1$. Keyin $x = 2$ va $z = \\frac{1}{2}$: $y = \\frac{4}{1/2} = 8$. Kvadratdagi $x$ ni ikki baravar oshirish $\\times 4$ beradi, maxrajni ikki baravar kamaytirish yana $\\times 2$ beradi. (D) 4 da $z$ ning o‘zgarishi hisobga olinmagan; (C) 2 da bo‘lish o‘rniga $\\frac{1}{2}$ ga ko‘paytirilgan.`, `Возьмите единицы: до $y = \\frac{1 \\cdot 1}{1} = 1$. После $x = 2$ и $z = \\frac{1}{2}$: $y = \\frac{4}{1/2} = 8$. Удвоение $x$ в квадрате даёт $\\times 4$, уменьшение знаменателя вдвое даёт ещё $\\times 2$. (D) 4 не учитывает изменение $z$; (C) 2 — умножили на $\\frac{1}{2}$ вместо деления.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`If $f(x) = x^2 + 4x$ and $f(a) = 21$ for a positive number $a$, what is $a$?`, `Agar $f(x) = x^2 + 4x$ va musbat $a$ son uchun $f(a) = 21$ bo‘lsa, $a$ nechaga teng?`, `Если $f(x) = x^2 + 4x$ и $f(a) = 21$ для положительного числа $a$, чему равно $a$?`),
      ch: [M('3'), M('5'), M('7'), M('17'), M('21')], a: 0,
      ex: T(`$a^2 + 4a = 21$, so $a^2 + 4a - 21 = 0$ and $(a + 7)(a - 3) = 0$. The roots are $-7$ and 3; $a$ is positive, so $a = 3$. Check: $9 + 12 = 21$. (C) 7 drops the minus sign of the root $-7$.`, `$a^2 + 4a = 21$, demak $a^2 + 4a - 21 = 0$ va $(a + 7)(a - 3) = 0$. Ildizlar $-7$ va 3; $a$ musbat, demak $a = 3$. Tekshiruv: $9 + 12 = 21$. (C) 7 da $-7$ ildizning minus ishorasi tashlab yuborilgan.`, `$a^2 + 4a = 21$, значит $a^2 + 4a - 21 = 0$ и $(a + 7)(a - 3) = 0$. Корни $-7$ и 3; $a$ положительное, значит $a = 3$. Проверка: $9 + 12 = 21$. (C) 7 — потеряли минус у корня $-7$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $f(x) = 2x - 1$ and $f(f(a)) = 13$, what is $a$?`, `Agar $f(x) = 2x - 1$ va $f(f(a)) = 13$ bo‘lsa, $a$ nechaga teng?`, `Если $f(x) = 2x - 1$ и $f(f(a)) = 13$, чему равно $a$?`),
      ch: [M('4'), M('7'), M('13'), M('25'), M('49')], a: 0,
      ex: T(`Work backwards from the outside: $f(\\text{something}) = 13$ means $2(\\text{something}) - 1 = 13$, so the something, $f(a)$, is 7. Then $2a - 1 = 7$ gives $a = 4$. Check: $f(4) = 7$ and $f(7) = 13$. (B) 7 is $f(a)$, one step short; (D) 25 is $f(13)$, the wrong direction.`, `Tashqaridan orqaga ishlang: $f(\\text{nimadir}) = 13$ degani $2(\\text{nimadir}) - 1 = 13$, demak o‘sha nimadir, ya’ni $f(a)$, 7 ga teng. Keyin $2a - 1 = 7$ dan $a = 4$. Tekshiruv: $f(4) = 7$ va $f(7) = 13$. (B) 7 bu $f(a)$, bir qadam kam; (D) 25 bu $f(13)$, noto‘g‘ri yo‘nalish.`, `Идите от внешней функции назад: $f(\\text{что-то}) = 13$ значит $2(\\text{что-то}) - 1 = 13$, то есть это «что-то», $f(a)$, равно 7. Тогда $2a - 1 = 7$ даёт $a = 4$. Проверка: $f(4) = 7$ и $f(7) = 13$. (B) 7 — это $f(a)$, на шаг меньше; (D) 25 — это $f(13)$, не в ту сторону.`) }),
    Q({ d: 'h', shape: 'word', q: T(`When each of $n$ people shakes hands exactly once with each of the others, the number of handshakes is $\\dfrac{n(n - 1)}{2}$. At a meeting there were 45 handshakes. How many people were there?`, `$n$ kishining har biri qolganlarning har biri bilan aynan bir marta qo‘l berib ko‘rishsa, qo‘l berishlar soni $\\dfrac{n(n - 1)}{2}$ ga teng. Uchrashuvda 45 marta qo‘l berib ko‘rishildi. U yerda necha kishi bo‘lgan?`, `Когда каждый из $n$ человек ровно один раз пожимает руку каждому из остальных, число рукопожатий равно $\\dfrac{n(n - 1)}{2}$. На встрече было 45 рукопожатий. Сколько было человек?`),
      ch: [M('9'), M('10'), M('15'), M('45'), M('90')], a: 1,
      ex: T(`$\\frac{n(n - 1)}{2} = 45$, so $n(n - 1) = 90$. You need two consecutive numbers that multiply to 90: $10 \\times 9$. So $n = 10$. Testing the choices works too: $n = 10$ gives $\\frac{10 \\times 9}{2} = 45$. (A) 9 is the smaller of the pair; (E) 90 forgets the formula.`, `$\\frac{n(n - 1)}{2} = 45$, demak $n(n - 1) = 90$. Ko‘paytmasi 90 bo‘lgan ikki ketma-ket son kerak: $10 \\times 9$. Demak $n = 10$. Variantlarni sinab ko‘rish ham ishlaydi: $n = 10$ da $\\frac{10 \\times 9}{2} = 45$. (A) 9 juftlikning kichigi; (E) 90 da formula unutilgan.`, `$\\frac{n(n - 1)}{2} = 45$, значит $n(n - 1) = 90$. Нужны два последовательных числа с произведением 90: $10 \\times 9$. Значит $n = 10$. Проверка вариантов тоже работает: при $n = 10$ получается $\\frac{10 \\times 9}{2} = 45$. (A) 9 — меньшее из пары; (E) 90 — забыли формулу.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`In the formula $F = \\dfrac{km}{d^2}$, $k$ is a positive constant. If $m$ is tripled and $d$ is halved, $F$ is multiplied by which of the following?`, `$F = \\dfrac{km}{d^2}$ formulasida $k$ musbat o‘zgarmas. Agar $m$ uch baravar oshirilsa va $d$ ikki baravar kamaytirilsa, $F$ quyidagilardan qaysi biriga ko‘payadi?`, `В формуле $F = \\dfrac{km}{d^2}$ $k$ — положительная константа. Если $m$ утроить, а $d$ уменьшить вдвое, на что умножится $F$?`),
      ch: [M('1.5'), M('3'), M('6'), M('9'), M('12')], a: 4,
      ex: T(`Pick 1s: before, $F = \\frac{1}{1} = 1$. After, $m = 3$ and $d = \\frac{1}{2}$, so $d^2 = \\frac{1}{4}$ and $F = \\frac{3}{1/4} = 12$. (C) 6 forgets that $d$ is squared; (A) 1.5 multiplies by the new $d$ instead of dividing.`, `1 larni tanlang: oldin $F = \\frac{1}{1} = 1$. Keyin $m = 3$ va $d = \\frac{1}{2}$, demak $d^2 = \\frac{1}{4}$ va $F = \\frac{3}{1/4} = 12$. (C) 6 da $d$ kvadratga ko‘tarilgani unutilgan; (A) 1.5 da yangi $d$ ga bo‘lish o‘rniga ko‘paytirilgan.`, `Возьмите единицы: до $F = \\frac{1}{1} = 1$. После $m = 3$ и $d = \\frac{1}{2}$, значит $d^2 = \\frac{1}{4}$ и $F = \\frac{3}{1/4} = 12$. (C) 6 — забыли, что $d$ в квадрате; (A) 1.5 — умножили на новое $d$ вместо деления.`) }),
  ],
  cards: [
    card(T(`What is the safest way to plug a number into a formula?`, `Formulaga sonni qo‘yishning eng xavfsiz yo‘li qanday?`, `Как надёжнее всего подставить число в формулу?`), T(`Replace each letter with its value in parentheses, especially negatives: $(-3)^2 = 9$, but $-3^2 = -9$.`, `Har bir harf o‘rniga qiymatini qavs ichida qo‘ying, ayniqsa manfiylarni: $(-3)^2 = 9$, lekin $-3^2 = -9$.`, `Заменяйте каждую букву её значением в скобках, особенно отрицательные: $(-3)^2 = 9$, а $-3^2 = -9$.`)),
    card(T(`How do you compute $f(g(x))$?`, `$f(g(x))$ qanday hisoblanadi?`, `Как вычислить $f(g(x))$?`), T(`Inside out: find $g(x)$ first, then use that number as the input of $f$.`, `Ichkaridan tashqariga: avval $g(x)$ ni toping, keyin shu sonni $f$ ning kirishi sifatida ishlating.`, `Изнутри наружу: сначала найдите $g(x)$, затем используйте это число как вход $f$.`)),
    card(T(`A formula's input is doubled. How do you find the effect?`, `Formulaning kirishi ikki baravar oshdi. Ta’sirini qanday topasiz?`, `Вход формулы удвоили. Как найти результат?`), T(`Set every letter to 1, compute, then change only the doubled input and compute again. Compare the two results.`, `Har bir harfni 1 deb oling, hisoblang, keyin faqat ikki baravar oshgan kirishni o‘zgartirib, yana hisoblang. Ikki natijani solishtiring.`, `Примите все буквы за 1, посчитайте, затем измените только удвоенный вход и посчитайте снова. Сравните два результата.`)),
  ],
  next: T(`**All the Quant, chapter 15, Formulas:** read Plug-In Formulas, Functions and Variable Substitution in Functions. Sequences come in the next lesson, so leave the chapter problem set until Lesson 3.2.`,
    `**All the Quant, 15-bob, Formulas:** Plug-In Formulas, Functions va Variable Substitution in Functions bo‘limlarini o‘qing. Ketma-ketliklar keyingi darsda, shuning uchun bob mashqlarini 3.2-darsgacha qoldiring.`,
    `**All the Quant, глава 15, Formulas:** прочитайте Plug-In Formulas, Functions и Variable Substitution in Functions. Последовательности будут в следующем уроке, поэтому задачи главы оставьте до урока 3.2.`),
};
