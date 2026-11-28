import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l2', tags: ['fdp'], atq: { ch: '4' }, og: { tags: ['fdp'], diff: ['m', 'h'] },
  title: T(`Fractions`, `Kasrlar`, `Дроби`),
  stand: T(
    `After this lesson you multiply, divide, add and compare fractions quickly, cancel before you multiply, and handle stacked fractions without errors.`,
    `Bu darsdan keyin kasrlarni tez ko‘paytirasiz, bo‘lasiz, qo‘shasiz va solishtirasiz, ko‘paytirishdan oldin qisqartirasiz va ko‘p qavatli kasrlarni xatosiz yechasiz.`,
    `После этого урока вы быстро умножаете, делите, складываете и сравниваете дроби, сокращаете до умножения и без ошибок работаете с многоэтажными дробями.`),
  blocks: [
    h(`Fraction words`, `Kasr atamalari`, `Термины дробей`),
    p(`In $\\frac{3}{8}$, 3 is the **numerator** (top) and 8 is the **denominator** (bottom). A **proper** fraction is less than 1, such as $\\frac{3}{8}$. An **improper** fraction is more than 1, such as $\\frac{7}{3}$. A **mixed number** like $2\\frac{1}{3}$ means $2 + \\frac{1}{3}$.

To calculate with a mixed number, first turn it into an improper fraction: $2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$.`,
      `$\\frac{3}{8}$ da 3 **surat** (yuqori), 8 esa **maxraj** (pastki). **To‘g‘ri** kasr 1 dan kichik, masalan $\\frac{3}{8}$. **Noto‘g‘ri** kasr 1 dan katta, masalan $\\frac{7}{3}$. $2\\frac{1}{3}$ kabi **aralash son** $2 + \\frac{1}{3}$ ni bildiradi.

Aralash son bilan hisoblashdan oldin uni noto‘g‘ri kasrga aylantiring: $2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$.`,
      `В $\\frac{3}{8}$ число 3 — **числитель** (сверху), 8 — **знаменатель** (снизу). **Правильная** дробь меньше 1, например $\\frac{3}{8}$. **Неправильная** больше 1, например $\\frac{7}{3}$. **Смешанное число** $2\\frac{1}{3}$ означает $2 + \\frac{1}{3}$.

Чтобы считать со смешанным числом, сначала превратите его в неправильную дробь: $2\\frac{1}{3} = \\frac{2 \\times 3 + 1}{3} = \\frac{7}{3}$.`),
    h(`Multiplying: cancel first`, `Ko‘paytirish: avval qisqartiring`, `Умножение: сначала сократите`),
    p(`To multiply fractions, multiply tops and multiply bottoms. But **cancel common factors first**, across the whole product, so the numbers stay small:
$$\\frac{8}{15} \\times \\frac{25}{12} = \\frac{\\cancel{8}^{\\,2}}{\\cancel{15}^{\\,3}} \\times \\frac{\\cancel{25}^{\\,5}}{\\cancel{12}^{\\,3}} = \\frac{2 \\times 5}{3 \\times 3} = \\frac{10}{9}$$
Here 8 and 12 share a 4, and 25 and 15 share a 5. Any top may cancel with any bottom.`,
      `Kasrlarni ko‘paytirish uchun suratlarni va maxrajlarni ko‘paytiring. Lekin sonlar kichik qolishi uchun **avval umumiy ko‘paytuvchilarni qisqartiring**, butun ko‘paytma bo‘ylab:
$$\\frac{8}{15} \\times \\frac{25}{12} = \\frac{\\cancel{8}^{\\,2}}{\\cancel{15}^{\\,3}} \\times \\frac{\\cancel{25}^{\\,5}}{\\cancel{12}^{\\,3}} = \\frac{2 \\times 5}{3 \\times 3} = \\frac{10}{9}$$
Bu yerda 8 va 12 da umumiy 4, 25 va 15 da umumiy 5 bor. Istalgan surat istalgan maxraj bilan qisqarishi mumkin.`,
      `Чтобы умножить дроби, перемножьте числители и знаменатели. Но **сначала сократите общие множители** по всему произведению, чтобы числа оставались маленькими:
$$\\frac{8}{15} \\times \\frac{25}{12} = \\frac{\\cancel{8}^{\\,2}}{\\cancel{15}^{\\,3}} \\times \\frac{\\cancel{25}^{\\,5}}{\\cancel{12}^{\\,3}} = \\frac{2 \\times 5}{3 \\times 3} = \\frac{10}{9}$$
Здесь у 8 и 12 общий множитель 4, у 25 и 15 общий множитель 5. Любой числитель можно сократить с любым знаменателем.`),
    ex({ title: T(`Cancel across`, `Kesishgan qisqartirish`, `Сокращение крест-накрест`),
      q: T(`What is $\\frac{14}{9} \\times \\frac{27}{35}$?

(A) $\\frac{2}{5}$ (B) $\\frac{3}{5}$ (C) $\\frac{6}{5}$ (D) $\\frac{7}{5}$ (E) $\\frac{9}{5}$`, `$\\frac{14}{9} \\times \\frac{27}{35}$ nechaga teng?

(A) $\\frac{2}{5}$ (B) $\\frac{3}{5}$ (C) $\\frac{6}{5}$ (D) $\\frac{7}{5}$ (E) $\\frac{9}{5}$`, `Чему равно $\\frac{14}{9} \\times \\frac{27}{35}$?

(A) $\\frac{2}{5}$ (B) $\\frac{3}{5}$ (C) $\\frac{6}{5}$ (D) $\\frac{7}{5}$ (E) $\\frac{9}{5}$`),
      steps: [
        T(`**14 and 35** share 7: they become 2 and 5.`, `**14 va 35** da umumiy 7: ular 2 va 5 ga aylanadi.`, `**14 и 35** делятся на 7: остаются 2 и 5.`),
        T(`**27 and 9** share 9: they become 3 and 1.`, `**27 va 9** da umumiy 9: ular 3 va 1 ga aylanadi.`, `**27 и 9** делятся на 9: остаются 3 и 1.`),
        T(`**Multiply what is left:** $\\frac{2 \\times 3}{1 \\times 5} = \\frac{6}{5}$.`, `**Qolganini ko‘paytiring:** $\\frac{2 \\times 3}{1 \\times 5} = \\frac{6}{5}$.`, `**Перемножьте остаток:** $\\frac{2 \\times 3}{1 \\times 5} = \\frac{6}{5}$.`),
      ],
      a: T(`**Answer: (C) $\\frac{6}{5}$.** Without cancelling you would face $\\frac{378}{315}$.`, `**Javob: (C) $\\frac{6}{5}$.** Qisqartirmasangiz, $\\frac{378}{315}$ bilan ishlashga to‘g‘ri kelardi.`, `**Ответ: (C) $\\frac{6}{5}$.** Без сокращения пришлось бы возиться с $\\frac{378}{315}$.`) }),
    h(`Adding and subtracting: a common denominator`, `Qo‘shish va ayirish: umumiy maxraj`, `Сложение и вычитание: общий знаменатель`),
    p(`You can add fractions only when the bottoms match. Find a common denominator (the smallest number both bottoms divide into), rewrite, then add the tops:
$$\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$$
**Never add the bottoms**: $\\frac{1}{4} + \\frac{1}{6}$ is not $\\frac{2}{10}$. Adding two positive things cannot give less than either of them, and $\\frac{2}{10}$ is less than $\\frac{1}{4}$.`,
      `Kasrlarni faqat maxrajlari bir xil bo‘lganda qo‘shish mumkin. Umumiy maxrajni toping (ikkala maxraj bo‘linadigan eng kichik son), qayta yozing, keyin suratlarni qo‘shing:
$$\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$$
**Maxrajlarni hech qachon qo‘shmang**: $\\frac{1}{4} + \\frac{1}{6}$ bu $\\frac{2}{10}$ emas. Ikki musbat sonning yig‘indisi ularning har biridan kichik bo‘lolmaydi, $\\frac{2}{10}$ esa $\\frac{1}{4}$ dan kichik.`,
      `Складывать дроби можно, только когда знаменатели одинаковы. Найдите общий знаменатель (наименьшее число, которое делится на оба знаменателя), перепишите и сложите числители:
$$\\frac{1}{4} + \\frac{1}{6} = \\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$$
**Никогда не складывайте знаменатели**: $\\frac{1}{4} + \\frac{1}{6}$ не равно $\\frac{2}{10}$. Сумма двух положительных чисел не может быть меньше каждого из них, а $\\frac{2}{10}$ меньше $\\frac{1}{4}$.`),
    h(`Dividing: flip and multiply`, `Bo‘lish: ag‘daring va ko‘paytiring`, `Деление: переверните и умножьте`),
    p(`Dividing by a fraction is the same as multiplying by its **reciprocal** (the fraction flipped):
$$\\frac{3}{4} \\div \\frac{9}{8} = \\frac{3}{4} \\times \\frac{8}{9} = \\frac{2}{3}$$
A **double-decker** fraction, a fraction over a fraction, is just a division written vertically: $\\dfrac{a/b}{c/d} = \\frac{a}{b} \\times \\frac{d}{c}$.`,
      `Kasrga bo‘lish uning **teskarisiga** (ag‘darilgan kasrga) ko‘paytirish bilan bir xil:
$$\\frac{3}{4} \\div \\frac{9}{8} = \\frac{3}{4} \\times \\frac{8}{9} = \\frac{2}{3}$$
**Ikki qavatli** kasr, ya’ni kasr ustida kasr, vertikal yozilgan bo‘lish xolos: $\\dfrac{a/b}{c/d} = \\frac{a}{b} \\times \\frac{d}{c}$.`,
      `Деление на дробь — то же, что умножение на **обратную** дробь (перевёрнутую):
$$\\frac{3}{4} \\div \\frac{9}{8} = \\frac{3}{4} \\times \\frac{8}{9} = \\frac{2}{3}$$
**Двухэтажная** дробь, дробь над дробью, — просто деление, записанное вертикально: $\\dfrac{a/b}{c/d} = \\frac{a}{b} \\times \\frac{d}{c}$.`),
    f(T(`\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\qquad \\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}`, `\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\qquad \\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}`, `\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} \\qquad \\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}`),
      T(`Divide and add`, `Bo‘lish va qo‘shish`, `Деление и сложение`)),
    ex({ title: T(`A stack of fractions`, `Kasrlar qavati`, `Многоэтажная дробь`),
      q: T(`What is $\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{5}{9}}$?

(A) $\\frac{5}{18}$ (B) $\\frac{2}{3}$ (C) $\\frac{25}{54}$ (D) $\\frac{3}{2}$ (E) 2`, `$\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{5}{9}}$ nechaga teng?

(A) $\\frac{5}{18}$ (B) $\\frac{2}{3}$ (C) $\\frac{25}{54}$ (D) $\\frac{3}{2}$ (E) 2`, `Чему равно $\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{5}{9}}$?

(A) $\\frac{5}{18}$ (B) $\\frac{2}{3}$ (C) $\\frac{25}{54}$ (D) $\\frac{3}{2}$ (E) 2`),
      steps: [
        T(`**Top first:** $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`, `**Avval surat:** $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`, `**Сначала числитель:** $\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.`),
        T(`**Divide by flipping:** $\\frac{5}{6} \\times \\frac{9}{5}$. The 5s cancel, and 9 and 6 share 3: $\\frac{3}{2}$.`, `**Ag‘darib bo‘ling:** $\\frac{5}{6} \\times \\frac{9}{5}$. 5 lar qisqaradi, 9 va 6 da umumiy 3: $\\frac{3}{2}$.`, `**Делите, перевернув:** $\\frac{5}{6} \\times \\frac{9}{5}$. Пятёрки сокращаются, 9 и 6 делятся на 3: $\\frac{3}{2}$.`),
      ],
      a: T(`**Answer: (D) $\\frac{3}{2}$.** (C) multiplies by $\\frac{5}{9}$ instead of dividing.`, `**Javob: (D) $\\frac{3}{2}$.** (C) bo‘lish o‘rniga $\\frac{5}{9}$ ga ko‘paytiradi.`, `**Ответ: (D) $\\frac{3}{2}$.** (C) умножает на $\\frac{5}{9}$ вместо деления.`) }),
    h(`How the top and bottom move a fraction`, `Surat va maxraj kasrni qanday o‘zgartiradi`, `Как числитель и знаменатель двигают дробь`),
    p(`For positive fractions:
- A **bigger top** makes the fraction bigger.
- A **bigger bottom** makes the fraction smaller: a pizza cut into more slices gives smaller slices.
- Adding the **same positive number** to the top and the bottom moves a fraction **closer to 1**: $\\frac{1}{3} \\to \\frac{2}{4} \\to \\frac{3}{5}$ grows toward 1, while $\\frac{5}{3} \\to \\frac{6}{4} \\to \\frac{7}{5}$ shrinks toward 1.`,
      `Musbat kasrlar uchun:
- **Katta surat** kasrni kattalashtiradi.
- **Katta maxraj** kasrni kichraytiradi: ko‘proq bo‘lakka kesilgan pitsa kichikroq bo‘laklar beradi.
- Surat va maxrajga **bir xil musbat son** qo‘shish kasrni **1 ga yaqinlashtiradi**: $\\frac{1}{3} \\to \\frac{2}{4} \\to \\frac{3}{5}$ 1 ga qarab o‘sadi, $\\frac{5}{3} \\to \\frac{6}{4} \\to \\frac{7}{5}$ esa 1 ga qarab kamayadi.`,
      `Для положительных дробей:
- **Больше числитель** — больше дробь.
- **Больше знаменатель** — меньше дробь: пицца, разрезанная на большее число кусков, даёт куски меньше.
- Прибавление **одного и того же положительного числа** к числителю и знаменателю приближает дробь **к 1**: $\\frac{1}{3} \\to \\frac{2}{4} \\to \\frac{3}{5}$ растёт к 1, а $\\frac{5}{3} \\to \\frac{6}{4} \\to \\frac{7}{5}$ уменьшается к 1.`),
    h(`Comparing fractions: cross-multiply`, `Kasrlarni solishtirish: kesishgan ko‘paytirish`, `Сравнение дробей: перемножьте крест-накрест`),
    p(`To compare $\\frac{a}{b}$ and $\\frac{c}{d}$ (all positive), compare $a \\times d$ with $c \\times b$. The bigger product sits on the side of the bigger fraction.

Example: $\\frac{5}{7}$ or $\\frac{7}{10}$? $5 \\times 10 = 50$ and $7 \\times 7 = 49$. Since $50 > 49$, $\\frac{5}{7}$ is bigger.`,
      `$\\frac{a}{b}$ va $\\frac{c}{d}$ ni solishtirish uchun (hammasi musbat) $a \\times d$ ni $c \\times b$ bilan solishtiring. Katta ko‘paytma katta kasr tomonida turadi.

Misol: $\\frac{5}{7}$ mi yoki $\\frac{7}{10}$ mi? $5 \\times 10 = 50$ va $7 \\times 7 = 49$. $50 > 49$ bo‘lgani uchun $\\frac{5}{7}$ katta.`,
      `Чтобы сравнить $\\frac{a}{b}$ и $\\frac{c}{d}$ (все положительные), сравните $a \\times d$ и $c \\times b$. Большее произведение стоит на стороне большей дроби.

Пример: $\\frac{5}{7}$ или $\\frac{7}{10}$? $5 \\times 10 = 50$ и $7 \\times 7 = 49$. Так как $50 > 49$, больше $\\frac{5}{7}$.`),
    why(`Cross-multiplying is a shortcut for giving both fractions the common bottom $b \\times d$. Then $\\frac{a}{b} = \\frac{ad}{bd}$ and $\\frac{c}{d} = \\frac{bc}{bd}$. With equal bottoms, only the tops matter, and the tops are exactly the two cross products.`,
      `Kesishgan ko‘paytirish ikkala kasrga umumiy $b \\times d$ maxrajni berishning qisqa yo‘li. Unda $\\frac{a}{b} = \\frac{ad}{bd}$ va $\\frac{c}{d} = \\frac{bc}{bd}$. Maxrajlar teng bo‘lsa, faqat suratlar muhim, suratlar esa aynan ikki kesishgan ko‘paytma.`,
      `Перемножение крест-накрест — сокращённый способ привести обе дроби к общему знаменателю $b \\times d$. Тогда $\\frac{a}{b} = \\frac{ad}{bd}$ и $\\frac{c}{d} = \\frac{bc}{bd}$. При равных знаменателях важны только числители, а это ровно два перекрёстных произведения.`),
    trap(`**Adding the bottoms** ($\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$) and **splitting a bottom** ($\\frac{1}{a + b} \\neq \\frac{1}{a} + \\frac{1}{b}$) are the classic fraction mistakes, and the GMAT puts both results among the choices. A quick sense check catches the first: a sum must be bigger than each part.`,
      `**Maxrajlarni qo‘shish** ($\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$) va **maxrajni bo‘lish** ($\\frac{1}{a + b} \\neq \\frac{1}{a} + \\frac{1}{b}$) kasrlardagi klassik xatolar, GMAT ikkala natijani ham variantlar orasiga qo‘yadi. Tez mantiqiy tekshiruv birinchisini ushlaydi: yig‘indi har bir qismdan katta bo‘lishi kerak.`,
      `**Сложить знаменатели** ($\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$) и **разбить знаменатель** ($\\frac{1}{a + b} \\neq \\frac{1}{a} + \\frac{1}{b}$) — классические ошибки с дробями, и GMAT кладёт оба результата среди вариантов. Первую ловит быстрая проверка здравым смыслом: сумма должна быть больше каждой части.`),
    tip(`For any stack of fractions, work in this order: rewrite each division as multiplication by the reciprocal, cancel everything you can, and only then multiply. Most fraction questions shrink to one-digit arithmetic this way.`,
      `Har qanday kasrlar qavatida shu tartibda ishlang: har bir bo‘lishni teskarisiga ko‘paytirish sifatida qayta yozing, mumkin bo‘lgan hamma narsani qisqartiring va faqat shundan keyin ko‘paytiring. Kasr savollarining aksariyati shu yo‘l bilan bir xonali hisobga qisqaradi.`,
      `В любой многоэтажной дроби действуйте так: перепишите каждое деление как умножение на обратную дробь, сократите всё, что можно, и только потом умножайте. Так большинство вопросов с дробями сводится к однозначной арифметике.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is $\\frac{8}{15} \\times \\frac{25}{12}$?`, `$\\frac{8}{15} \\times \\frac{25}{12}$ nechaga teng?`, `Чему равно $\\frac{8}{15} \\times \\frac{25}{12}$?`),
      ch: [M('$\\frac{1}{2}$'), M('$\\frac{2}{3}$'), M('$\\frac{10}{9}$'), M('$\\frac{4}{3}$'), M('$\\frac{3}{2}$')], a: 2,
      ex: T(`Cancel 8 with 12 (by 4) and 25 with 15 (by 5): $\\frac{2}{3} \\times \\frac{5}{3} = \\frac{10}{9}$.`, `8 ni 12 bilan (4 ga) va 25 ni 15 bilan (5 ga) qisqartiring: $\\frac{2}{3} \\times \\frac{5}{3} = \\frac{10}{9}$.`, `Сократите 8 и 12 (на 4) и 25 и 15 (на 5): $\\frac{2}{3} \\times \\frac{5}{3} = \\frac{10}{9}$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $\\frac{1}{4} + \\frac{1}{6}$?`, `$\\frac{1}{4} + \\frac{1}{6}$ nechaga teng?`, `Чему равно $\\frac{1}{4} + \\frac{1}{6}$?`),
      ch: [M('$\\frac{1}{10}$'), M('$\\frac{1}{5}$'), M('$\\frac{2}{5}$'), M('$\\frac{5}{12}$'), M('$\\frac{1}{2}$')], a: 3,
      ex: T(`Common denominator 12: $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$. (B) is $\\frac{2}{10}$, the result of adding tops and bottoms.`, `Umumiy maxraj 12: $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$. (B) $\\frac{2}{10}$, suratlar va maxrajlarni qo‘shish natijasi.`, `Общий знаменатель 12: $\\frac{3}{12} + \\frac{2}{12} = \\frac{5}{12}$. (B) это $\\frac{2}{10}$, результат сложения числителей и знаменателей.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $\\frac{3}{4} \\div \\frac{9}{8}$?`, `$\\frac{3}{4} \\div \\frac{9}{8}$ nechaga teng?`, `Чему равно $\\frac{3}{4} \\div \\frac{9}{8}$?`),
      ch: [M('$\\frac{2}{3}$'), M('$\\frac{27}{32}$'), M('1'), M('$\\frac{32}{27}$'), M('$\\frac{3}{2}$')], a: 0,
      ex: T(`Flip and multiply: $\\frac{3}{4} \\times \\frac{8}{9}$. Cancel 3 with 9 and 4 with 8: $\\frac{1}{1} \\times \\frac{2}{3} = \\frac{2}{3}$. (B) multiplies without flipping.`, `Ag‘daring va ko‘paytiring: $\\frac{3}{4} \\times \\frac{8}{9}$. 3 ni 9 bilan, 4 ni 8 bilan qisqartiring: $\\frac{1}{1} \\times \\frac{2}{3} = \\frac{2}{3}$. (B) ag‘darmasdan ko‘paytiradi.`, `Переверните и умножьте: $\\frac{3}{4} \\times \\frac{8}{9}$. Сократите 3 с 9 и 4 с 8: $\\frac{1}{1} \\times \\frac{2}{3} = \\frac{2}{3}$. (B) умножает, не перевернув.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $2\\frac{1}{3} - 1\\frac{3}{4}$?`, `$2\\frac{1}{3} - 1\\frac{3}{4}$ nechaga teng?`, `Чему равно $2\\frac{1}{3} - 1\\frac{3}{4}$?`),
      ch: [M('$\\frac{5}{12}$'), M('$\\frac{7}{12}$'), M('$\\frac{2}{3}$'), M('$\\frac{3}{4}$'), M('$\\frac{13}{12}$')], a: 1,
      ex: T(`Improper fractions: $\\frac{7}{3} - \\frac{7}{4} = \\frac{28}{12} - \\frac{21}{12} = \\frac{7}{12}$.`, `Noto‘g‘ri kasrlar: $\\frac{7}{3} - \\frac{7}{4} = \\frac{28}{12} - \\frac{21}{12} = \\frac{7}{12}$.`, `Неправильные дроби: $\\frac{7}{3} - \\frac{7}{4} = \\frac{28}{12} - \\frac{21}{12} = \\frac{7}{12}$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`Which of the following is greatest?`, `Quyidagilardan qaysi biri eng katta?`, `Какое из чисел наибольшее?`),
      ch: [M('$\\frac{2}{3}$'), M('$\\frac{11}{16}$'), M('$\\frac{9}{13}$'), M('$\\frac{7}{10}$'), M('$\\frac{5}{7}$')], a: 4,
      ex: T(`Cross-multiply the leaders: $\\frac{5}{7}$ vs $\\frac{7}{10}$: $50 > 49$, so $\\frac{5}{7}$ wins. $\\frac{7}{10}$ vs $\\frac{9}{13}$: $91 > 90$. In decimals the five are about 0.667, 0.688, 0.692, 0.700 and 0.714.`, `Yetakchilarni kesishgan ko‘paytiring: $\\frac{5}{7}$ va $\\frac{7}{10}$: $50 > 49$, demak $\\frac{5}{7}$ yutadi. $\\frac{7}{10}$ va $\\frac{9}{13}$: $91 > 90$. O‘nli kasrda beshtasi taxminan 0.667, 0.688, 0.692, 0.700 va 0.714.`, `Сравните лидеров крест-накрест: $\\frac{5}{7}$ и $\\frac{7}{10}$: $50 > 49$, значит больше $\\frac{5}{7}$. $\\frac{7}{10}$ и $\\frac{9}{13}$: $91 > 90$. В десятичных пятёрка примерно 0.667, 0.688, 0.692, 0.700 и 0.714.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $x = \\dfrac{1}{\\frac{1}{2} + \\frac{1}{3}}$, what is $x$?`, `Agar $x = \\dfrac{1}{\\frac{1}{2} + \\frac{1}{3}}$ bo‘lsa, $x$ nechaga teng?`, `Если $x = \\dfrac{1}{\\frac{1}{2} + \\frac{1}{3}}$, чему равно $x$?`),
      ch: [M('$\\frac{1}{5}$'), M('$\\frac{5}{6}$'), M('1'), M('$\\frac{6}{5}$'), M('5')], a: 3,
      ex: T(`The bottom is $\\frac{5}{6}$, and $1 \\div \\frac{5}{6} = \\frac{6}{5}$. (E) splits the bottom: $2 + 3 = 5$, which is not allowed.`, `Maxraj $\\frac{5}{6}$, va $1 \\div \\frac{5}{6} = \\frac{6}{5}$. (E) maxrajni bo‘ladi: $2 + 3 = 5$, bunga yo‘l qo‘yilmaydi.`, `Знаменатель $\\frac{5}{6}$, и $1 \\div \\frac{5}{6} = \\frac{6}{5}$. (E) разбивает знаменатель: $2 + 3 = 5$, так нельзя.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`If 1 is added to both the numerator and the denominator of $\\frac{3}{5}$, by how much does the value of the fraction increase?`, `$\\frac{3}{5}$ ning surati va maxrajiga 1 qo‘shilsa, kasr qiymati qanchaga oshadi?`, `Если к числителю и знаменателю $\\frac{3}{5}$ прибавить 1, на сколько увеличится дробь?`),
      ch: [M('$\\frac{1}{15}$'), M('$\\frac{1}{10}$'), M('$\\frac{1}{6}$'), M('$\\frac{1}{5}$'), M('$\\frac{1}{3}$')], a: 0,
      ex: T(`The new fraction is $\\frac{4}{6} = \\frac{2}{3}$. Then $\\frac{2}{3} - \\frac{3}{5} = \\frac{10}{15} - \\frac{9}{15} = \\frac{1}{15}$. It grew because adding the same number moves a fraction toward 1.`, `Yangi kasr $\\frac{4}{6} = \\frac{2}{3}$. Keyin $\\frac{2}{3} - \\frac{3}{5} = \\frac{10}{15} - \\frac{9}{15} = \\frac{1}{15}$. U o‘sdi, chunki bir xil son qo‘shish kasrni 1 ga yaqinlashtiradi.`, `Новая дробь $\\frac{4}{6} = \\frac{2}{3}$. Тогда $\\frac{2}{3} - \\frac{3}{5} = \\frac{10}{15} - \\frac{9}{15} = \\frac{1}{15}$. Дробь выросла, потому что прибавление одного числа приближает её к 1.`) }),
    Q({ d: 'e', shape: 'word', q: T(`A recipe uses $\\frac{3}{4}$ of a cup of sugar per batch. How many full batches can be made with 6 cups of sugar?`, `Retseptda bir porsiyaga $\\frac{3}{4}$ stakan shakar ishlatiladi. 6 stakan shakar bilan nechta to‘liq porsiya tayyorlash mumkin?`, `В рецепте на одну порцию уходит $\\frac{3}{4}$ стакана сахара. Сколько полных порций выйдет из 6 стаканов сахара?`),
      ch: [M('4.5'), M('8'), M('9'), M('12'), M('24')], a: 1,
      ex: T(`$6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8$. (A) multiplies: $6 \\times \\frac{3}{4} = 4.5$. Sense check: each batch needs less than a cup, so 6 cups make more than 6 batches.`, `$6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8$. (A) ko‘paytiradi: $6 \\times \\frac{3}{4} = 4.5$. Mantiqiy tekshiruv: har porsiyaga bir stakandan kam kerak, demak 6 stakan 6 tadan ko‘p porsiya beradi.`, `$6 \\div \\frac{3}{4} = 6 \\times \\frac{4}{3} = 8$. (A) умножает: $6 \\times \\frac{3}{4} = 4.5$. Проверка здравым смыслом: на порцию нужно меньше стакана, значит, из 6 стаканов выйдет больше 6 порций.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{1}{4}}$?`, `$\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{1}{4}}$ nechaga teng?`, `Чему равно $\\dfrac{\\frac{1}{2} + \\frac{1}{3}}{\\frac{1}{4}}$?`),
      ch: [M('$\\frac{5}{24}$'), M('$\\frac{5}{6}$'), M('$\\frac{10}{3}$'), M('4'), M('5')], a: 2,
      ex: T(`Top: $\\frac{5}{6}$. Dividing by $\\frac{1}{4}$ means multiplying by 4: $\\frac{5}{6} \\times 4 = \\frac{20}{6} = \\frac{10}{3}$. (A) multiplies by $\\frac{1}{4}$.`, `Surat: $\\frac{5}{6}$. $\\frac{1}{4}$ ga bo‘lish 4 ga ko‘paytirish demak: $\\frac{5}{6} \\times 4 = \\frac{20}{6} = \\frac{10}{3}$. (A) $\\frac{1}{4}$ ga ko‘paytiradi.`, `Числитель: $\\frac{5}{6}$. Делить на $\\frac{1}{4}$ значит умножать на 4: $\\frac{5}{6} \\times 4 = \\frac{20}{6} = \\frac{10}{3}$. (A) умножает на $\\frac{1}{4}$.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`Which of the following is the least?`, `Quyidagilardan qaysi biri eng kichik?`, `Какое из чисел наименьшее?`),
      ch: [M('$\\frac{7}{15}$'), M('$\\frac{6}{13}$'), M('$\\frac{5}{11}$'), M('$\\frac{4}{9}$'), M('$\\frac{3}{7}$')], a: 4,
      ex: T(`All are just under $\\frac{1}{2}$. Each is $\\frac{1}{2}$ minus a small gap: $\\frac{3}{7} = \\frac{1}{2} - \\frac{1}{14}$, $\\frac{4}{9} = \\frac{1}{2} - \\frac{1}{18}$, $\\frac{5}{11} = \\frac{1}{2} - \\frac{1}{22}$, and so on. The biggest gap, $\\frac{1}{14}$, belongs to $\\frac{3}{7}$, so it is the least.`, `Hammasi $\\frac{1}{2}$ dan biroz kichik. Har biri $\\frac{1}{2}$ minus kichik farq: $\\frac{3}{7} = \\frac{1}{2} - \\frac{1}{14}$, $\\frac{4}{9} = \\frac{1}{2} - \\frac{1}{18}$, $\\frac{5}{11} = \\frac{1}{2} - \\frac{1}{22}$ va hokazo. Eng katta farq, $\\frac{1}{14}$, $\\frac{3}{7}$ ga tegishli, demak u eng kichik.`, `Все чуть меньше $\\frac{1}{2}$. Каждая равна $\\frac{1}{2}$ минус небольшой зазор: $\\frac{3}{7} = \\frac{1}{2} - \\frac{1}{14}$, $\\frac{4}{9} = \\frac{1}{2} - \\frac{1}{18}$, $\\frac{5}{11} = \\frac{1}{2} - \\frac{1}{22}$ и так далее. Самый большой зазор, $\\frac{1}{14}$, у $\\frac{3}{7}$, поэтому она наименьшая.`) }),
  ],
  cards: [
    card(T(`How do you divide by a fraction?`, `Kasrga qanday bo‘linadi?`, `Как делить на дробь?`), T(`Multiply by its reciprocal: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.`, `Uning teskarisiga ko‘paytiring: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.`, `Умножить на обратную: $\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}$.`)),
    card(T(`How do you add fractions?`, `Kasrlar qanday qo‘shiladi?`, `Как складывать дроби?`), T(`Rewrite with a common denominator, then add the tops. Never add the bottoms.`, `Umumiy maxrajga keltiring, keyin suratlarni qo‘shing. Maxrajlarni hech qachon qo‘shmang.`, `Приведите к общему знаменателю и сложите числители. Знаменатели никогда не складывают.`)),
    card(T(`Compare $\\frac{a}{b}$ and $\\frac{c}{d}$ quickly?`, `$\\frac{a}{b}$ va $\\frac{c}{d}$ ni tez solishtirish?`, `Быстро сравнить $\\frac{a}{b}$ и $\\frac{c}{d}$?`), T(`Cross-multiply: compare $ad$ with $bc$. The bigger product is on the side of the bigger fraction.`, `Kesishgan ko‘paytiring: $ad$ ni $bc$ bilan solishtiring. Katta ko‘paytma katta kasr tomonida.`, `Перемножьте крест-накрест: сравните $ad$ и $bc$. Большее произведение на стороне большей дроби.`)),
  ],
  next: T(`**All the Quant, chapter 4, Fractions and Ratios**, the fraction sections: Types of Fractions, Numerator and Denominator Rules, Simplifying, Simplify Before You Multiply, Add and Subtract, Dividing Fractions, Split Up Double-Decker Fractions, Comparing Fractions and Complex Fractions. Leave the ratio sections for the next lesson.`,
    `**All the Quant, 4-bob, Fractions and Ratios**, kasr bo‘limlari: Types of Fractions, Numerator and Denominator Rules, Simplifying, Simplify Before You Multiply, Add and Subtract, Dividing Fractions, Split Up Double-Decker Fractions, Comparing Fractions va Complex Fractions. Nisbat bo‘limlarini keyingi darsga qoldiring.`,
    `**All the Quant, глава 4, Fractions and Ratios**, разделы о дробях: Types of Fractions, Numerator and Denominator Rules, Simplifying, Simplify Before You Multiply, Add and Subtract, Dividing Fractions, Split Up Double-Decker Fractions, Comparing Fractions и Complex Fractions. Разделы об отношениях оставьте на следующий урок.`),
};
