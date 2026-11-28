import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const ROMAN = () => [T(`I only`, `Faqat I`, `Только I`), T(`II only`, `Faqat II`, `Только II`), T(`I and II only`, `Faqat I va II`, `Только I и II`), T(`II and III only`, `Faqat II va III`, `Только II и III`), T(`I, II and III`, `I, II va III`, `I, II и III`)];

export default {
  id: 'u3l3', tags: ['ineq'], atq: { ch: '16' }, og: { tags: ['ineq'], diff: ['e', 'm'] },
  title: T(`Inequalities`, `Tengsizliklar`, `Неравенства`),
  stand: T(
    `After this lesson you solve any linear inequality and know exactly when the sign flips, handle three-part inequalities, chain several inequalities into one line, count the integers in a range, and solve inequalities with squares.`,
    `Bu darsdan keyin istalgan chiziqli tengsizlikni yechasiz va belgi qachon teskari bo‘lishini aniq bilasiz, uch qismli tengsizliklar bilan ishlaysiz, bir nechta tengsizlikni bitta qatorga tizasiz, oraliqdagi butun sonlarni sanaysiz va kvadratli tengsizliklarni yechasiz.`,
    `После этого урока вы решаете любое линейное неравенство и точно знаете, когда знак переворачивается, работаете с двойными неравенствами, выстраиваете несколько неравенств в одну цепочку, считаете целые числа в промежутке и решаете неравенства с квадратами.`),
  blocks: [
    h(`Solving an inequality`, `Tengsizlikni yechish`, `Решение неравенства`),
    p(`An inequality compares two sides: $<$ means "less than", $>$ "greater than", $\\le$ "less than or equal to" and $\\ge$ "greater than or equal to". The answer is not one number but a **range** of numbers: $x > 3$ means every number bigger than 3.

You solve an inequality with the same moves as an equation: add or subtract the same thing on both sides, multiply or divide both sides by the same number. There is **one extra rule**.`,
      `Tengsizlik ikki tomonni solishtiradi: $<$ "kichik", $>$ "katta", $\\le$ "kichik yoki teng", $\\ge$ "katta yoki teng" degani. Javob bitta son emas, sonlar **oralig‘i**: $x > 3$ degani 3 dan katta har bir son.

Tengsizlik tenglama bilan bir xil harakatlar bilan yechiladi: ikkala tomonga bir xil narsani qo‘shing yoki ayiring, ikkala tomonni bir xil songa ko‘paytiring yoki bo‘ling. Faqat **bitta qo‘shimcha qoida** bor.`,
      `Неравенство сравнивает две части: $<$ — «меньше», $>$ — «больше», $\\le$ — «меньше или равно», $\\ge$ — «больше или равно». Ответ — не одно число, а **промежуток** чисел: $x > 3$ — это все числа больше 3.

Неравенство решается теми же действиями, что и уравнение: прибавить или вычесть одно и то же из обеих частей, умножить или разделить обе части на одно и то же число. Есть **одно дополнительное правило**.`),
    f(M(`-2x > 6 \\qquad \\Downarrow \\qquad x < -3`),
      T(`Multiply or divide by a negative number: flip the sign`, `Manfiy songa ko‘paytirsangiz yoki bo‘lsangiz, belgini teskari qiling`, `Умножаете или делите на отрицательное число: переверните знак`)),
    why(`Multiplying by a negative number reflects every number across zero on the number line, so the order reverses. $2 < 5$ is true, but after multiplying both sides by $-1$ you get $-2$ and $-5$, and $-2$ is the **bigger** one: $-2 > -5$. The sign has to turn around to stay true.`,
      `Manfiy songa ko‘paytirish son o‘qidagi har bir sonni nolga nisbatan aks ettiradi, shuning uchun tartib teskari bo‘ladi. $2 < 5$ to‘g‘ri, lekin ikkala tomonni $-1$ ga ko‘paytirsangiz $-2$ va $-5$ chiqadi, va $-2$ **kattaroq**: $-2 > -5$. To‘g‘ri qolishi uchun belgi teskari burilishi kerak.`,
      `Умножение на отрицательное число отражает все числа на числовой прямой относительно нуля, поэтому порядок меняется на обратный. $2 < 5$ верно, но после умножения обеих частей на $-1$ получаются $-2$ и $-5$, и **больше** из них $-2$: $-2 > -5$. Чтобы неравенство осталось верным, знак должен развернуться.`),
    ex({ title: T(`One flip`, `Bitta teskari burish`, `Один переворот`),
      q: T(`Which of the following is the solution of $5 - 3x \\le 17$?

(A) $x \\le -4$ (B) $x \\ge -4$ (C) $x \\le 4$ (D) $x \\ge 4$ (E) $x \\ge 4$ or $x \\le -4$`, `$5 - 3x \\le 17$ ning yechimi quyidagilardan qaysi biri?

(A) $x \\le -4$ (B) $x \\ge -4$ (C) $x \\le 4$ (D) $x \\ge 4$ (E) $x \\ge 4$ yoki $x \\le -4$`, `Какое из следующих является решением $5 - 3x \\le 17$?

(A) $x \\le -4$ (B) $x \\ge -4$ (C) $x \\le 4$ (D) $x \\ge 4$ (E) $x \\ge 4$ или $x \\le -4$`),
      steps: [
        T(`Subtract 5 from both sides: $-3x \\le 12$. No flip yet: subtracting never flips.`, `Ikkala tomondan 5 ni ayiring: $-3x \\le 12$. Hali teskari burish yo‘q: ayirish hech qachon belgini o‘zgartirmaydi.`, `Вычтите 5 из обеих частей: $-3x \\le 12$. Знак пока не меняется: вычитание его никогда не меняет.`),
        T(`Divide by $-3$ and **flip**: $x \\ge -4$.`, `$-3$ ga bo‘ling va belgini **teskari qiling**: $x \\ge -4$.`, `Разделите на $-3$ и **переверните** знак: $x \\ge -4$.`),
        T(`Check with a number from the answer, say $x = 0$: $5 - 0 = 5 \\le 17$. True.`, `Javobdagi biror son bilan tekshiring, masalan $x = 0$: $5 - 0 = 5 \\le 17$. To‘g‘ri.`, `Проверьте числом из ответа, например $x = 0$: $5 - 0 = 5 \\le 17$. Верно.`),
      ],
      a: T(`**Answer: (B) $x \\ge -4$.** (A) forgets the flip.`, `**Javob: (B) $x \\ge -4$.** (A) da belgini teskari qilish unutilgan.`, `**Ответ: (B) $x \\ge -4$.** (A) — забыли перевернуть знак.`) }),
    trap(`**Never multiply or divide by a letter unless you know its sign.** From $\\dfrac{x}{y} > 2$ you may write $x > 2y$ only if $y$ is positive. If $y$ is negative the sign flips and $x < 2y$. If you do not know the sign of $y$, you cannot clear it at all.`,
      `**Ishorasini bilmasangiz, hech qachon harfga ko‘paytirmang yoki bo‘lmang.** $\\dfrac{x}{y} > 2$ dan $x > 2y$ deb faqat $y$ musbat bo‘lsa yozish mumkin. Agar $y$ manfiy bo‘lsa, belgi teskari bo‘ladi va $x < 2y$. $y$ ning ishorasini bilmasangiz, uni umuman olib tashlay olmaysiz.`,
      `**Никогда не умножайте и не делите на букву, если не знаете её знак.** Из $\\dfrac{x}{y} > 2$ можно получить $x > 2y$ только при положительном $y$. Если $y$ отрицательное, знак меняется: $x < 2y$. Если знак $y$ неизвестен, избавиться от него нельзя вообще.`),
    h(`Three-part inequalities`, `Uch qismli tengsizliklar`, `Двойные неравенства`),
    p(`$-3 < 2x + 1 < 9$ says that $2x + 1$ sits between $-3$ and 9. To get $x$ alone in the middle, do the same thing to **all three parts**:
- subtract 1 everywhere: $-4 < 2x < 8$
- divide everywhere by 2: $-2 < x < 4$

If you multiply or divide by a negative number, flip **both** signs. Then rewrite the result so the smaller number is on the left.`,
      `$-3 < 2x + 1 < 9$ degani $2x + 1$ $-3$ bilan 9 orasida turibdi. O‘rtada $x$ ni yolg‘iz qoldirish uchun **uchala qismga** bir xil amalni bajaring:
- hamma joydan 1 ni ayiring: $-4 < 2x < 8$
- hamma joyni 2 ga bo‘ling: $-2 < x < 4$

Agar manfiy songa ko‘paytirsangiz yoki bo‘lsangiz, **ikkala** belgini teskari qiling. Keyin natijani kichik son chapda turadigan qilib qayta yozing.`,
      `$-3 < 2x + 1 < 9$ означает, что $2x + 1$ находится между $-3$ и 9. Чтобы оставить $x$ одного в середине, делайте одно и то же со **всеми тремя частями**:
- вычтите 1 везде: $-4 < 2x < 8$
- разделите всё на 2: $-2 < x < 4$

Если умножаете или делите на отрицательное число, переворачивайте **оба** знака. Потом перепишите результат так, чтобы меньшее число стояло слева.`),
    ex({ title: T(`Count the integers`, `Butun sonlarni sanang`, `Считаем целые числа`),
      q: T(`How many integers $x$ satisfy $-5 \\le 3x + 1 < 13$?

(A) 4 (B) 5 (C) 6 (D) 7 (E) 8`, `$-5 \\le 3x + 1 < 13$ ni nechta butun $x$ son qanoatlantiradi?

(A) 4 (B) 5 (C) 6 (D) 7 (E) 8`, `Сколько целых $x$ удовлетворяют $-5 \\le 3x + 1 < 13$?

(A) 4 (B) 5 (C) 6 (D) 7 (E) 8`),
      steps: [
        T(`Subtract 1 from all three parts: $-6 \\le 3x < 12$. Divide all three by 3: $-2 \\le x < 4$.`, `Uchala qismdan 1 ni ayiring: $-6 \\le 3x < 12$. Uchalasini 3 ga bo‘ling: $-2 \\le x < 4$.`, `Вычтите 1 из всех трёх частей: $-6 \\le 3x < 12$. Разделите все три на 3: $-2 \\le x < 4$.`),
        T(`Read the ends carefully: $-2$ is included ($\\le$), 4 is not ($<$). The integers are $-2, -1, 0, 1, 2, 3$.`, `Chetlarini diqqat bilan o‘qing: $-2$ kiradi ($\\le$), 4 kirmaydi ($<$). Butun sonlar: $-2, -1, 0, 1, 2, 3$.`, `Внимательно прочитайте концы: $-2$ входит ($\\le$), 4 не входит ($<$). Целые числа: $-2, -1, 0, 1, 2, 3$.`),
      ],
      a: T(`**Answer: (C) 6.** (D) 7 wrongly includes 4. Write the integers out: on the GMAT the ends decide the answer.`, `**Javob: (C) 6.** (D) 7 da 4 noto‘g‘ri qo‘shilgan. Butun sonlarni yozib chiqing: GMAT da javobni chetlar hal qiladi.`, `**Ответ: (C) 6.** (D) 7 — ошибочно включили 4. Выписывайте числа: на GMAT ответ решают концы промежутка.`) }),
    h(`Chaining inequalities: line them up`, `Tengsizliklarni zanjirga tizish`, `Цепочка неравенств`),
    p(`When a question gives several separate facts, such as $x > y$, $z < y$ and $w > x$, rewrite each one so **all signs point the same way**, then join them into one line:
$$w > x > y > z$$
Now "must be true" questions are easy to read off: $w > z$ must be true, but you know nothing about how $w$ compares with, say, 10.

You can only join two inequalities when they share a term and point the same way. $a > b$ and $c > b$ cannot be joined: both are bigger than $b$, but you do not know which of $a$ and $c$ is bigger.`,
      `Savol $x > y$, $z < y$ va $w > x$ kabi bir nechta alohida faktlarni bersa, har birini **barcha belgilar bir tomonga qaraydigan** qilib qayta yozing, keyin ularni bitta qatorga birlashtiring:
$$w > x > y > z$$
Endi "albatta to‘g‘ri" savollarini o‘qib olish oson: $w > z$ albatta to‘g‘ri, lekin $w$ ni, masalan, 10 bilan solishtirish haqida hech narsa bilmaysiz.

Ikki tengsizlikni faqat ularning umumiy hadi bo‘lsa va ular bir tomonga qarasa birlashtirish mumkin. $a > b$ va $c > b$ ni birlashtirib bo‘lmaydi: ikkalasi ham $b$ dan katta, lekin $a$ va $c$ ning qaysi biri kattaligini bilmaysiz.`,
      `Когда вопрос даёт несколько отдельных фактов, например $x > y$, $z < y$ и $w > x$, перепишите каждый так, чтобы **все знаки смотрели в одну сторону**, и соедините их в одну строку:
$$w > x > y > z$$
Теперь вопросы «что обязательно верно» читаются сразу: $w > z$ обязательно верно, но о том, как $w$ соотносится, скажем, с 10, вы ничего не знаете.

Соединять два неравенства можно, только если у них есть общий член и они смотрят в одну сторону. $a > b$ и $c > b$ соединить нельзя: оба больше $b$, но неизвестно, какое из $a$ и $c$ больше.`),
    h(`Inequalities with squares`, `Kvadratli tengsizliklar`, `Неравенства с квадратами`),
    p(`$x^2 < 9$ is **not** just $x < 3$. A negative number such as $-5$ is less than 3, but $(-5)^2 = 25$ is not less than 9. The square is small only when $x$ is close to zero on **both** sides:
$$\\begin{gathered} x^2 < 9 \\iff -3 < x < 3 \\\\ x^2 > 9 \\iff x > 3 \\text{ or } x < -3 \\end{gathered}$$
The same idea works with a bracket: $(x - 2)^2 \\le 9$ means $-3 \\le x - 2 \\le 3$, so $-1 \\le x \\le 5$.`,
      `$x^2 < 9$ bu shunchaki $x < 3$ **emas**. $-5$ kabi manfiy son 3 dan kichik, lekin $(-5)^2 = 25$ 9 dan kichik emas. Kvadrat faqat $x$ nolga **ikkala** tomondan yaqin bo‘lganda kichik bo‘ladi:
$$\\begin{gathered} x^2 < 9 \\iff -3 < x < 3 \\\\ x^2 > 9 \\iff x > 3 \\text{ yoki } x < -3 \\end{gathered}$$
Xuddi shu g‘oya qavs bilan ham ishlaydi: $(x - 2)^2 \\le 9$ degani $-3 \\le x - 2 \\le 3$, demak $-1 \\le x \\le 5$.`,
      `$x^2 < 9$ — это **не** просто $x < 3$. Отрицательное число, например $-5$, меньше 3, но $(-5)^2 = 25$ не меньше 9. Квадрат мал, только когда $x$ близко к нулю с **обеих** сторон:
$$\\begin{gathered} x^2 < 9 \\iff -3 < x < 3 \\\\ x^2 > 9 \\iff x > 3 \\text{ или } x < -3 \\end{gathered}$$
То же самое работает со скобкой: $(x - 2)^2 \\le 9$ означает $-3 \\le x - 2 \\le 3$, значит $-1 \\le x \\le 5$.`),
    tip(`When you are unsure which way a sign goes, test one easy number. If your answer says $x \\ge -4$, try $x = 0$ in the original. If the original comes out false, you flipped wrongly.`,
      `Belgi qaysi tomonga qarashiga ishonchingiz komil bo‘lmasa, bitta oson sonni sinab ko‘ring. Javobingiz $x \\ge -4$ bo‘lsa, asl tengsizlikda $x = 0$ ni sinang. Agar asl tengsizlik noto‘g‘ri chiqsa, belgini noto‘g‘ri burgansiz.`,
      `Если не уверены, в какую сторону знак, проверьте одно простое число. Если в ответе $x \\ge -4$, подставьте $x = 0$ в исходное неравенство. Если оно получилось неверным, знак перевёрнут неправильно.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following gives all the values of $x$ for which $4 - 2x > 10$?`, `Quyidagilardan qaysi biri $4 - 2x > 10$ bajariladigan barcha $x$ qiymatlarini beradi?`, `Что из следующего задаёт все значения $x$, при которых $4 - 2x > 10$?`),
      ch: [M('$x < -3$'), M('$x > -3$'), M('$x < 3$'), M('$x > 3$'), M('$x < 7$')], a: 0,
      ex: T(`Subtract 4: $-2x > 6$. Divide by $-2$ and flip: $x < -3$. Check $x = -5$: $4 + 10 = 14 > 10$. True. (B) forgets the flip.`, `4 ni ayiring: $-2x > 6$. $-2$ ga bo‘ling va belgini teskari qiling: $x < -3$. $x = -5$ bilan tekshiring: $4 + 10 = 14 > 10$. To‘g‘ri. (B) da belgini teskari qilish unutilgan.`, `Вычтите 4: $-2x > 6$. Разделите на $-2$ и переверните знак: $x < -3$. Проверка $x = -5$: $4 + 10 = 14 > 10$. Верно. (B) — забыли перевернуть знак.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`How many integers $x$ satisfy $-7 \\le 2x - 1 \\le 5$?`, `$-7 \\le 2x - 1 \\le 5$ ni nechta butun $x$ son qanoatlantiradi?`, `Сколько целых $x$ удовлетворяют $-7 \\le 2x - 1 \\le 5$?`),
      ch: [M('5'), M('6'), M('7'), M('12'), M('13')], a: 2,
      ex: T(`Add 1 to all three parts: $-6 \\le 2x \\le 6$. Divide by 2: $-3 \\le x \\le 3$. Both ends are included: $-3, -2, -1, 0, 1, 2, 3$ is 7 integers. (B) 6 is $3 - (-3)$: when both ends count, add 1. (E) 13 counts the integers from $-7$ to 5.`, `Uchala qismga 1 qo‘shing: $-6 \\le 2x \\le 6$. 2 ga bo‘ling: $-3 \\le x \\le 3$. Ikkala chet ham kiradi: $-3, -2, -1, 0, 1, 2, 3$, ya’ni 7 ta butun son. (B) 6 bu $3 - (-3)$: ikkala chet ham sanalsa, 1 qo‘shing. (E) 13 $-7$ dan 5 gacha butun sonlarni sanaydi.`, `Прибавьте 1 ко всем трём частям: $-6 \\le 2x \\le 6$. Разделите на 2: $-3 \\le x \\le 3$. Оба конца включены: $-3, -2, -1, 0, 1, 2, 3$ — это 7 целых чисел. (B) 6 — это $3 - (-3)$: если оба конца входят, прибавьте 1. (E) 13 — посчитали целые от $-7$ до 5.`) }),
    Q({ d: 'm', shape: 'must', q: T(`If $a > b$, $c < b$ and $d > a$, which of the following must be true?`, `Agar $a > b$, $c < b$ va $d > a$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $a > b$, $c < b$ и $d > a$, что из следующего обязательно верно?`),
      ch: [M('$a < c$'), M('$b > d$'), M('$c > a$'), M('$d > c$'), M('$d < b$')], a: 3,
      ex: T(`Point every sign the same way and join: $d > a > b > c$. So $d > c$ must be true. Every other choice contradicts the chain.`, `Barcha belgilarni bir tomonga qaratib birlashtiring: $d > a > b > c$. Demak $d > c$ albatta to‘g‘ri. Qolgan har bir variant zanjirga zid.`, `Разверните все знаки в одну сторону и соедините: $d > a > b > c$. Значит $d > c$ обязательно верно. Все остальные варианты противоречат цепочке.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $x$ is an integer and $x^2 < 20$, what is the least possible value of $x$?`, `Agar $x$ butun son va $x^2 < 20$ bo‘lsa, $x$ ning eng kichik mumkin bo‘lgan qiymati nechaga teng?`, `Если $x$ — целое число и $x^2 < 20$, каково наименьшее возможное значение $x$?`),
      ch: [M('$-4$'), M('0'), M('1'), M('4'), M('20')], a: 0,
      ex: T(`$x^2 < 20$ means $x$ is between $-\\sqrt{20}$ and $\\sqrt{20}$, roughly $-4.5$ and $4.5$. The least integer in that range is $-4$, since $(-4)^2 = 16 < 20$ but $(-5)^2 = 25$. (B) 0 forgets that negative numbers have small squares too; (D) 4 is the greatest value, not the least.`, `$x^2 < 20$ degani $x$ $-\\sqrt{20}$ va $\\sqrt{20}$ orasida, taxminan $-4.5$ va $4.5$ orasida. Bu oraliqdagi eng kichik butun son $-4$, chunki $(-4)^2 = 16 < 20$, lekin $(-5)^2 = 25$. (B) 0 da manfiy sonlarning ham kvadrati kichik bo‘lishi unutilgan; (D) 4 eng katta qiymat, eng kichigi emas.`, `$x^2 < 20$ значит, что $x$ между $-\\sqrt{20}$ и $\\sqrt{20}$, примерно между $-4.5$ и $4.5$. Наименьшее целое в этом промежутке $-4$, так как $(-4)^2 = 16 < 20$, а $(-5)^2 = 25$. (B) 0 — забыли, что у отрицательных чисел тоже бывают маленькие квадраты; (D) 4 — наибольшее значение, а не наименьшее.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`How many integers $x$ satisfy $-4 < 2 - 3x < 11$?`, `$-4 < 2 - 3x < 11$ ni nechta butun $x$ son qanoatlantiradi?`, `Сколько целых $x$ удовлетворяют $-4 < 2 - 3x < 11$?`),
      ch: [M('3'), M('4'), M('5'), M('6'), M('7')], a: 1,
      ex: T(`Subtract 2 everywhere: $-6 < -3x < 9$. Divide by $-3$ and flip both signs: $2 > x > -3$, which reads $-3 < x < 2$. Neither end is included: $-2, -1, 0, 1$ is 4 integers. (D) 6 includes both ends.`, `Hamma joydan 2 ni ayiring: $-6 < -3x < 9$. $-3$ ga bo‘ling va ikkala belgini teskari qiling: $2 > x > -3$, ya’ni $-3 < x < 2$. Chetlarning hech biri kirmaydi: $-2, -1, 0, 1$, ya’ni 4 ta butun son. (D) 6 da ikkala chet ham qo‘shilgan.`, `Вычтите 2 везде: $-6 < -3x < 9$. Разделите на $-3$ и переверните оба знака: $2 > x > -3$, то есть $-3 < x < 2$. Концы не входят: $-2, -1, 0, 1$ — это 4 целых числа. (D) 6 — включили оба конца.`) }),
    Q({ d: 'm', shape: 'must', q: T(`If $\\dfrac{x}{y} > 3$ and $y < 0$, which of the following must be true?`, `Agar $\\dfrac{x}{y} > 3$ va $y < 0$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $\\dfrac{x}{y} > 3$ и $y < 0$, что из следующего обязательно верно?`),
      ch: [M('$x > 3y$'), M('$x < 3y$'), M('$x > -3$'), M('$xy < 0$'), M('$x > y$')], a: 1,
      ex: T(`$y$ is negative, so multiplying both sides by $y$ flips the sign: $x < 3y$. Test it: $y = -1$, $x = -6$ gives $\\frac{-6}{-1} = 6 > 3$ and $-6 < -3$. That same pair rules out (C), and since $x$ and $y$ must have the same sign, $xy > 0$ rules out (D). (A) forgets the flip.`, `$y$ manfiy, shuning uchun ikkala tomonni $y$ ga ko‘paytirish belgini teskari qiladi: $x < 3y$. Sinab ko‘ring: $y = -1$, $x = -6$ da $\\frac{-6}{-1} = 6 > 3$ va $-6 < -3$. Shu juftlik (C) ni rad etadi, $x$ va $y$ bir xil ishorali bo‘lishi kerakligi uchun $xy > 0$, bu (D) ni rad etadi. (A) da belgini teskari qilish unutilgan.`, `$y$ отрицательное, поэтому при умножении обеих частей на $y$ знак меняется: $x < 3y$. Проверка: при $y = -1$, $x = -6$ получаем $\\frac{-6}{-1} = 6 > 3$ и $-6 < -3$. Эта же пара опровергает (C), а так как $x$ и $y$ одного знака, $xy > 0$ опровергает (D). (A) — забыли перевернуть знак.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`If $3 < 2x - 5 \\le 11$ and $x$ is an integer, what is the sum of all possible values of $x$?`, `Agar $3 < 2x - 5 \\le 11$ va $x$ butun son bo‘lsa, $x$ ning barcha mumkin bo‘lgan qiymatlari yig‘indisi nechaga teng?`, `Если $3 < 2x - 5 \\le 11$ и $x$ — целое число, чему равна сумма всех возможных значений $x$?`),
      ch: [M('18'), M('21'), M('26'), M('30'), M('36')], a: 2,
      ex: T(`Add 5: $8 < 2x \\le 16$. Divide by 2: $4 < x \\le 8$. The integers are 5, 6, 7, 8, and their sum is 26. (D) 30 wrongly includes 4; (B) 21 wrongly leaves out 8.`, `5 qo‘shing: $8 < 2x \\le 16$. 2 ga bo‘ling: $4 < x \\le 8$. Butun sonlar 5, 6, 7, 8, ularning yig‘indisi 26. (D) 30 da 4 noto‘g‘ri qo‘shilgan; (B) 21 da 8 noto‘g‘ri tashlab ketilgan.`, `Прибавьте 5: $8 < 2x \\le 16$. Разделите на 2: $4 < x \\le 8$. Целые числа 5, 6, 7, 8, их сумма 26. (D) 30 — ошибочно включили 4; (B) 21 — ошибочно выбросили 8.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $(x - 2)^2 \\le 9$, what is the greatest possible value of $x$?`, `Agar $(x - 2)^2 \\le 9$ bo‘lsa, $x$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Если $(x - 2)^2 \\le 9$, каково наибольшее возможное значение $x$?`),
      ch: [M('$-1$'), M('1'), M('3'), M('5'), M('11')], a: 3,
      ex: T(`A square is at most 9 when the thing being squared is between $-3$ and 3: $-3 \\le x - 2 \\le 3$. Add 2: $-1 \\le x \\le 5$. The greatest value is 5. (C) 3 forgets to add the 2; (E) 11 adds 9 without taking the square root; (A) is the least value.`, `Kvadrat ko‘pi bilan 9 bo‘lishi uchun kvadratga ko‘tarilayotgan narsa $-3$ va 3 orasida bo‘lishi kerak: $-3 \\le x - 2 \\le 3$. 2 qo‘shing: $-1 \\le x \\le 5$. Eng katta qiymat 5. (C) 3 da 2 ni qo‘shish unutilgan; (E) 11 da ildiz olinmasdan 9 qo‘shilgan; (A) eng kichik qiymat.`, `Квадрат не больше 9, когда возводимое в квадрат лежит между $-3$ и 3: $-3 \\le x - 2 \\le 3$. Прибавьте 2: $-1 \\le x \\le 5$. Наибольшее значение 5. (C) 3 — забыли прибавить 2; (E) 11 — прибавили 9, не взяв корень; (A) — наименьшее значение.`) }),
    Q({ d: 'h', shape: 'roman', q: T(`If $a < b < 0$ and $c > 0$, which of the following must be true?

I. $ac < bc$
II. $a^2 > b^2$
III. $a - c < b - c$`, `Agar $a < b < 0$ va $c > 0$ bo‘lsa, quyidagilardan qaysilari albatta to‘g‘ri?

I. $ac < bc$
II. $a^2 > b^2$
III. $a - c < b - c$`, `Если $a < b < 0$ и $c > 0$, что из следующего обязательно верно?

I. $ac < bc$
II. $a^2 > b^2$
III. $a - c < b - c$`),
      ch: ROMAN(), a: 4,
      ex: T(`I: multiply $a < b$ by the positive $c$, no flip: $ac < bc$. True. II: both are negative and $a$ is further from zero, so its square is bigger. Test $a = -3$, $b = -1$: $9 > 1$. True. III: subtracting the same $c$ from both sides never changes the sign. True. All three must be true.`, `I: $a < b$ ni musbat $c$ ga ko‘paytiring, belgi o‘zgarmaydi: $ac < bc$. To‘g‘ri. II: ikkalasi manfiy va $a$ noldan uzoqroq, shuning uchun uning kvadrati kattaroq. $a = -3$, $b = -1$ bilan sinang: $9 > 1$. To‘g‘ri. III: ikkala tomondan bir xil $c$ ni ayirish belgini hech qachon o‘zgartirmaydi. To‘g‘ri. Uchalasi ham albatta to‘g‘ri.`, `I: умножаем $a < b$ на положительное $c$, знак не меняется: $ac < bc$. Верно. II: оба отрицательные, и $a$ дальше от нуля, поэтому его квадрат больше. Проверка $a = -3$, $b = -1$: $9 > 1$. Верно. III: вычитание одного и того же $c$ из обеих частей никогда не меняет знак. Верно. Все три обязательно верны.`) }),
    Q({ d: 'h', shape: 'must', q: T(`If $x^2 < x$, which of the following could be the value of $x$?`, `Agar $x^2 < x$ bo‘lsa, quyidagilardan qaysi biri $x$ ning qiymati bo‘lishi mumkin?`, `Если $x^2 < x$, какое из следующих чисел может быть значением $x$?`),
      ch: [M('$-2$'), M('$-1$'), M('$-\\frac{1}{2}$'), M('0'), M('$\\frac{1}{2}$')], a: 4,
      ex: T(`Do not divide by $x$: you do not know its sign. Move everything to one side instead: $x^2 - x < 0$, so $x(x - 1) < 0$. A product is negative when its two factors have opposite signs, which happens only for $0 < x < 1$. Check $\\frac{1}{2}$: $\\frac{1}{4} < \\frac{1}{2}$. True. Every negative choice has a positive square, which is bigger than the negative number, and $0^2 = 0$ is not less than 0.`, `$x$ ga bo‘lmang: uning ishorasini bilmaysiz. O‘rniga hammasini bir tomonga o‘tkazing: $x^2 - x < 0$, demak $x(x - 1) < 0$. Ko‘paytma ikki ko‘paytuvchisi turli ishorali bo‘lganda manfiy bo‘ladi, bu faqat $0 < x < 1$ da yuz beradi. $\\frac{1}{2}$ ni tekshiring: $\\frac{1}{4} < \\frac{1}{2}$. To‘g‘ri. Har bir manfiy variantning kvadrati musbat va manfiy sondan katta, $0^2 = 0$ esa 0 dan kichik emas.`, `Не делите на $x$: его знак неизвестен. Вместо этого перенесите всё в одну сторону: $x^2 - x < 0$, значит $x(x - 1) < 0$. Произведение отрицательно, когда множители разных знаков, а это бывает только при $0 < x < 1$. Проверка $\\frac{1}{2}$: $\\frac{1}{4} < \\frac{1}{2}$. Верно. У каждого отрицательного варианта квадрат положительный и больше самого числа, а $0^2 = 0$ не меньше 0.`) }),
  ],
  cards: [
    card(T(`When does the inequality sign flip?`, `Tengsizlik belgisi qachon teskari bo‘ladi?`, `Когда переворачивается знак неравенства?`), T(`Only when you multiply or divide both sides by a negative number. Adding and subtracting never flip it.`, `Faqat ikkala tomonni manfiy songa ko‘paytirganda yoki bo‘lganda. Qo‘shish va ayirish uni hech qachon o‘zgartirmaydi.`, `Только при умножении или делении обеих частей на отрицательное число. Сложение и вычитание его никогда не меняют.`)),
    card(T(`$x^2 < 16$ means?`, `$x^2 < 16$ nimani anglatadi?`, `Что означает $x^2 < 16$?`), T(`$-4 < x < 4$. And $x^2 > 16$ means $x > 4$ or $x < -4$.`, `$-4 < x < 4$. $x^2 > 16$ esa $x > 4$ yoki $x < -4$ degani.`, `$-4 < x < 4$. А $x^2 > 16$ означает $x > 4$ или $x < -4$.`)),
    card(T(`How do you solve $-3 < 2x + 1 < 9$?`, `$-3 < 2x + 1 < 9$ qanday yechiladi?`, `Как решить $-3 < 2x + 1 < 9$?`), T(`Do the same move to all three parts: subtract 1, then divide by 2. You get $-2 < x < 4$.`, `Uchala qismga bir xil amalni bajaring: 1 ni ayiring, keyin 2 ga bo‘ling. $-2 < x < 4$ chiqadi.`, `Делайте одно и то же со всеми тремя частями: вычтите 1, затем разделите на 2. Получится $-2 < x < 4$.`)),
  ],
  next: T(`**All the Quant, chapter 16, Inequalities and Max/Min:** read Flip the Sign, Combining Inequalities: Line 'Em Up!, Manipulating Compound Inequalities and Square-Rooting Inequalities. Add 'Em Up and Maximizing and Minimizing come in the next lesson, so leave the problem set until Lesson 3.4.`,
    `**All the Quant, 16-bob, Inequalities and Max/Min:** Flip the Sign, Combining Inequalities: Line 'Em Up!, Manipulating Compound Inequalities va Square-Rooting Inequalities bo‘limlarini o‘qing. Add 'Em Up va Maximizing and Minimizing keyingi darsda, shuning uchun bob mashqlarini 3.4-darsgacha qoldiring.`,
    `**All the Quant, глава 16, Inequalities and Max/Min:** прочитайте Flip the Sign, Combining Inequalities: Line 'Em Up!, Manipulating Compound Inequalities и Square-Rooting Inequalities. Add 'Em Up и Maximizing and Minimizing будут в следующем уроке, поэтому задачи главы оставьте до урока 3.4.`),
};
