import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u2l3', tags: ['abs'], atq: { ch: '11' }, og: { tags: ['abs'] },
  title: T(`Absolute value equations`, `Modulli tenglamalar`, `Уравнения с модулем`),
  stand: T(
    `After this lesson you read absolute value as distance, solve any absolute value equation with a four-step recipe, spot equations with no solution, and throw out fake solutions.`,
    `Bu darsdan keyin modulni masofa sifatida o‘qiysiz, istalgan modulli tenglamani to‘rt qadamli usul bilan yechasiz, yechimi yo‘q tenglamalarni darhol ko‘rasiz va soxta yechimlarni chiqarib tashlaysiz.`,
    `После этого урока вы читаете модуль как расстояние, решаете любое уравнение с модулем по рецепту из четырёх шагов, сразу видите уравнения без решений и отбрасываете ложные корни.`),
  blocks: [
    h(`Absolute value is distance`, `Modul bu masofa`, `Модуль — это расстояние`),
    p(`The **absolute value** of a number, written $|x|$, is its distance from 0 on the number line. Distance is never negative, so:
- $|5| = 5$ and $|-5| = 5$
- $|0| = 0$
- $|x| \\geq 0$ for every $x$

Inside the bars, do the arithmetic **first**, then drop the sign: $|3 - 10| = |-7| = 7$.`,
      `Sonning **moduli** (absolyut qiymati) $|x|$ deb yoziladi va u son o‘qida shu sondan 0 gacha bo‘lgan masofa. Masofa hech qachon manfiy bo‘lmaydi, shuning uchun:
- $|5| = 5$ va $|-5| = 5$
- $|0| = 0$
- har qanday $x$ uchun $|x| \\geq 0$

Chiziqlar ichida **avval** hisoblang, keyin ishorani olib tashlang: $|3 - 10| = |-7| = 7$.`,
      `**Модуль** числа, $|x|$, — это его расстояние до 0 на числовой прямой. Расстояние не бывает отрицательным, поэтому:
- $|5| = 5$ и $|-5| = 5$
- $|0| = 0$
- $|x| \\geq 0$ для любого $x$

Внутри палочек **сначала** посчитайте, потом уберите знак: $|3 - 10| = |-7| = 7$.`),
    why(`Two different points sit exactly 7 units from 0: one at 7 and one at $-7$. That is why $|x| = 7$ has **two** solutions. More generally, $|x - c| = d$ asks for the points that are $d$ units away from $c$, which are $c + d$ and $c - d$. So $|x - 3| = 5$ means "$x$ is 5 away from 3": $x = 8$ or $x = -2$.`,
      `0 dan aynan 7 birlik uzoqlikda ikkita nuqta bor: biri 7 da, biri $-7$ da. Shuning uchun $|x| = 7$ ning **ikkita** yechimi bor. Umuman olganda, $|x - c| = d$ $c$ dan $d$ birlik uzoqdagi nuqtalarni so‘raydi, ular $c + d$ va $c - d$. Demak $|x - 3| = 5$ "$x$ 3 dan 5 birlik uzoqda" degani: $x = 8$ yoki $x = -2$.`,
      `Ровно в 7 единицах от 0 находятся две точки: 7 и $-7$. Поэтому у $|x| = 7$ **два** решения. В общем случае $|x - c| = d$ спрашивает о точках на расстоянии $d$ от $c$, а это $c + d$ и $c - d$. Значит $|x - 3| = 5$ означает «$x$ находится в 5 от 3»: $x = 8$ или $x = -2$.`),
    f(T(`|x - c| = d \\;(d > 0) \\qquad \\Downarrow \\qquad x = c + d \\;\\text{ or }\\; x = c - d`, `|x - c| = d \\;(d > 0) \\qquad \\Downarrow \\qquad x = c + d \\;\\text{ yoki }\\; x = c - d`, `|x - c| = d \\;(d > 0) \\qquad \\Downarrow \\qquad x = c + d \\;\\text{ или }\\; x = c - d`),
      T(`Absolute value as distance`, `Modul masofa sifatida`, `Модуль как расстояние`)),
    h(`The four-step recipe`, `To‘rt qadamli usul`, `Рецепт из четырёх шагов`),
    p(`For any equation with absolute value:
1. **Isolate** the absolute value: get $|\\ldots|$ alone on one side.
2. **Split** into two cases: the inside equals the positive number, or the inside equals the negative number.
3. **Solve** each case as a normal linear equation.
4. **Check** each answer in the original equation. This matters most when there is a variable outside the bars.

If step 1 leaves a **negative** number on the other side, stop: there is no solution, because absolute value is never negative.`,
      `Modulli har qanday tenglama uchun:
1. **Yakkalang:** $|\\ldots|$ ni bir tomonda yolg‘iz qoldiring.
2. **Ikkiga ajrating:** ichidagi ifoda musbat songa teng yoki manfiy songa teng.
3. **Yeching:** har bir holatni oddiy chiziqli tenglama kabi yeching.
4. **Tekshiring:** har bir javobni asl tenglamaga qo‘ying. Bu modul tashqarisida o‘zgaruvchi bo‘lganda ayniqsa muhim.

Agar 1-qadamdan keyin ikkinchi tomonda **manfiy** son qolsa, to‘xtang: yechim yo‘q, chunki modul hech qachon manfiy bo‘lmaydi.`,
      `Для любого уравнения с модулем:
1. **Уедините** модуль: оставьте $|\\ldots|$ один в одной части.
2. **Разбейте** на два случая: выражение внутри равно положительному числу или отрицательному.
3. **Решите** каждый случай как обычное линейное уравнение.
4. **Проверьте** каждый ответ в исходном уравнении. Это особенно важно, когда переменная есть и снаружи модуля.

Если после шага 1 в другой части стоит **отрицательное** число, остановитесь: решений нет, потому что модуль не бывает отрицательным.`),
    ex({ title: T(`Isolate, then split`, `Avval yakkalang, keyin ajrating`, `Сначала уедините, потом разбейте`),
      q: T(`If $2|x - 1| + 3 = 15$, what is the product of all possible values of $x$?

(A) $-35$ (B) $-7$ (C) 2 (D) 12 (E) 35`, `Agar $2|x - 1| + 3 = 15$ bo‘lsa, $x$ ning barcha mumkin bo‘lgan qiymatlari ko‘paytmasi nechaga teng?

(A) $-35$ (B) $-7$ (C) 2 (D) 12 (E) 35`, `Если $2|x - 1| + 3 = 15$, чему равно произведение всех возможных значений $x$?

(A) $-35$ (B) $-7$ (C) 2 (D) 12 (E) 35`),
      steps: [
        T(`**Isolate:** subtract 3, then divide by 2: $|x - 1| = 6$.`, `**Yakkalang:** 3 ni ayiring, keyin 2 ga bo‘ling: $|x - 1| = 6$.`, `**Уедините:** вычтите 3, затем разделите на 2: $|x - 1| = 6$.`),
        T(`**Split and solve:** $x - 1 = 6$ gives $x = 7$; $x - 1 = -6$ gives $x = -5$.`, `**Ajrating va yeching:** $x - 1 = 6$ dan $x = 7$; $x - 1 = -6$ dan $x = -5$.`, `**Разбейте и решите:** $x - 1 = 6$ даёт $x = 7$; $x - 1 = -6$ даёт $x = -5$.`),
        T(`**Multiply:** $7 \\times (-5) = -35$.`, `**Ko‘paytiring:** $7 \\times (-5) = -35$.`, `**Перемножьте:** $7 \\times (-5) = -35$.`),
      ],
      a: T(`**Answer: (A) $-35$.** (E) 35 drops the negative case's sign, and (C) 2 is the sum, not the product.`, `**Javob: (A) $-35$.** (E) 35 manfiy holatning ishorasini tushirib qoldiradi, (C) 2 esa ko‘paytma emas, yig‘indi.`, `**Ответ: (A) $-35$.** (E) 35 теряет знак второго случая, а (C) 2 — это сумма, а не произведение.`) }),
    trap(`**Splitting before isolating.** In $3|x + 2| - 5 = 7$ you cannot write $3(x + 2) - 5 = \\pm 7$. The bars only cover $x + 2$, so first get $|x + 2| = 4$, then split. Splitting too early gives a wrong second answer, and that wrong answer will be among the choices.`,
      `**Yakkalashdan oldin ajratish.** $3|x + 2| - 5 = 7$ da $3(x + 2) - 5 = \\pm 7$ deb yozib bo‘lmaydi. Modul faqat $x + 2$ ni qamraydi, shuning uchun avval $|x + 2| = 4$ ni oling, keyin ajrating. Erta ajratish noto‘g‘ri ikkinchi javob beradi va bu noto‘g‘ri javob variantlar orasida bo‘ladi.`,
      `**Разбиение до уединения.** В $3|x + 2| - 5 = 7$ нельзя писать $3(x + 2) - 5 = \\pm 7$. Модуль накрывает только $x + 2$, поэтому сначала получите $|x + 2| = 4$, потом разбивайте. Раннее разбиение даёт неверный второй ответ, и он обязательно будет среди вариантов.`),
    h(`When there is a variable outside the bars`, `Modul tashqarisida o‘zgaruvchi bo‘lganda`, `Когда переменная есть и снаружи`),
    p(`If the other side also contains $x$, such as $|x + 2| = 3x - 2$, the right side might turn out negative for one of your answers. A negative right side is impossible, so that answer is fake. This is why step 4 (check) is not optional here.`,
      `Agar ikkinchi tomonda ham $x$ bo‘lsa, masalan $|x + 2| = 3x - 2$, javoblaringizdan biri uchun o‘ng tomon manfiy chiqishi mumkin. Manfiy o‘ng tomon bo‘lishi mumkin emas, demak bu javob soxta. Shuning uchun bu yerda 4-qadam (tekshirish) majburiy.`,
      `Если в другой части тоже есть $x$, например $|x + 2| = 3x - 2$, правая часть может оказаться отрицательной для одного из ответов. Отрицательная правая часть невозможна, значит такой ответ ложный. Поэтому здесь шаг 4 (проверка) обязателен.`),
    ex({ title: T(`Catching a fake solution`, `Soxta yechimni ushlash`, `Ловим ложный корень`),
      q: T(`Which values of $x$ satisfy $|x + 2| = 3x - 2$?

(A) 0 only (B) 2 only (C) 0 and 2 (D) $-2$ and 0 (E) No value of $x$`, `$|x + 2| = 3x - 2$ ni qaysi $x$ qiymatlari qanoatlantiradi?

(A) Faqat 0 (B) Faqat 2 (C) 0 va 2 (D) $-2$ va 0 (E) Hech qanday $x$`, `Какие значения $x$ удовлетворяют $|x + 2| = 3x - 2$?

(A) Только 0 (B) Только 2 (C) 0 и 2 (D) $-2$ и 0 (E) Ни одно`),
      steps: [
        T(`**Case 1:** $x + 2 = 3x - 2$ gives $x = 2$.`, `**1-holat:** $x + 2 = 3x - 2$ dan $x = 2$.`, `**Случай 1:** $x + 2 = 3x - 2$ даёт $x = 2$.`),
        T(`**Case 2:** $x + 2 = -(3x - 2) = -3x + 2$ gives $4x = 0$, so $x = 0$.`, `**2-holat:** $x + 2 = -(3x - 2) = -3x + 2$ dan $4x = 0$, demak $x = 0$.`, `**Случай 2:** $x + 2 = -(3x - 2) = -3x + 2$ даёт $4x = 0$, значит $x = 0$.`),
        T(`**Check:** $x = 2$: $|4| = 4$ and $3(2) - 2 = 4$, true. $x = 0$: $|2| = 2$ but $3(0) - 2 = -2$, false.`, `**Tekshiring:** $x = 2$: $|4| = 4$ va $3(2) - 2 = 4$, to‘g‘ri. $x = 0$: $|2| = 2$, lekin $3(0) - 2 = -2$, noto‘g‘ri.`, `**Проверьте:** $x = 2$: $|4| = 4$ и $3(2) - 2 = 4$, верно. $x = 0$: $|2| = 2$, но $3(0) - 2 = -2$, неверно.`),
      ],
      a: T(`**Answer: (B) 2 only.** (C) is the answer of someone who skipped the check.`, `**Javob: (B) faqat 2.** (C) tekshirishni o‘tkazib yuborgan odamning javobi.`, `**Ответ: (B) только 2.** (C) — ответ того, кто пропустил проверку.`) }),
    tip(`When a question asks for the **sum** of all solutions of $|x - c| = d$, you do not need the solutions: they sit symmetrically around $c$, so their sum is always $2c$. For $|x - 3| = 5$ the sum is 6 (check: $8 + (-2) = 6$).`,
      `Savol $|x - c| = d$ ning barcha yechimlari **yig‘indisini** so‘rasa, yechimlarning o‘zi kerak emas: ular $c$ atrofida simmetrik joylashgan, shuning uchun yig‘indisi doim $2c$. $|x - 3| = 5$ uchun yig‘indi 6 (tekshiruv: $8 + (-2) = 6$).`,
      `Если спрашивают **сумму** всех решений $|x - c| = d$, сами решения не нужны: они лежат симметрично вокруг $c$, поэтому сумма всегда $2c$. Для $|x - 3| = 5$ сумма равна 6 (проверка: $8 + (-2) = 6$).`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`What is the value of $|-8| - |3 - 5|$?`, `$|-8| - |3 - 5|$ ning qiymati nechaga teng?`, `Чему равно $|-8| - |3 - 5|$?`),
      ch: [M('$-10$'), M('$-6$'), M('2'), M('6'), M('10')], a: 3,
      ex: T(`$|-8| = 8$ and $|3 - 5| = |-2| = 2$, so $8 - 2 = 6$. (E) 10 treats $|3 - 5|$ as $-2$; absolute value is never negative.`, `$|-8| = 8$ va $|3 - 5| = |-2| = 2$, demak $8 - 2 = 6$. (E) 10 $|3 - 5|$ ni $-2$ deb oladi; modul hech qachon manfiy bo‘lmaydi.`, `$|-8| = 8$ и $|3 - 5| = |-2| = 2$, значит $8 - 2 = 6$. (E) 10 считает $|3 - 5|$ равным $-2$; модуль не бывает отрицательным.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $|x - 3| = 5$, what are all possible values of $x$?`, `Agar $|x - 3| = 5$ bo‘lsa, $x$ ning barcha mumkin bo‘lgan qiymatlari qaysilar?`, `Если $|x - 3| = 5$, каковы все возможные значения $x$?`),
      ch: [T(`$-2$ and $8$`, `$-2$ va $8$`, `$-2$ и $8$`), T(`$2$ and $8$`, `$2$ va $8$`, `$2$ и $8$`), T(`$-8$ and $2$`, `$-8$ va $2$`, `$-8$ и $2$`), T(`$8$ only`, `Faqat $8$`, `Только $8$`), T(`$-2$ only`, `Faqat $-2$`, `Только $-2$`)], a: 0,
      ex: T(`$x$ is 5 units from 3: $3 + 5 = 8$ and $3 - 5 = -2$. (D) forgets the negative case.`, `$x$ 3 dan 5 birlik uzoqda: $3 + 5 = 8$ va $3 - 5 = -2$. (D) manfiy holatni unutadi.`, `$x$ находится в 5 единицах от 3: $3 + 5 = 8$ и $3 - 5 = -2$. (D) забывает отрицательный случай.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is the sum of all values of $x$ for which $|2x - 3| = 11$?`, `$|2x - 3| = 11$ bo‘ladigan barcha $x$ qiymatlari yig‘indisi nechaga teng?`, `Чему равна сумма всех значений $x$, при которых $|2x - 3| = 11$?`),
      ch: [M('$-4$'), M('$-3$'), M('3'), M('4'), M('7')], a: 2,
      ex: T(`$2x - 3 = 11$ gives $x = 7$; $2x - 3 = -11$ gives $x = -4$. The sum is $7 + (-4) = 3$. (E) 7 and (A) $-4$ are each one solution only.`, `$2x - 3 = 11$ dan $x = 7$; $2x - 3 = -11$ dan $x = -4$. Yig‘indi $7 + (-4) = 3$. (E) 7 va (A) $-4$ faqat bittadan yechim.`, `$2x - 3 = 11$ даёт $x = 7$; $2x - 3 = -11$ даёт $x = -4$. Сумма $7 + (-4) = 3$. (E) 7 и (A) $-4$ — только по одному решению.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $3|x + 2| - 5 = 7$, what is the least possible value of $x$?`, `Agar $3|x + 2| - 5 = 7$ bo‘lsa, $x$ ning eng kichik mumkin bo‘lgan qiymati nechaga teng?`, `Если $3|x + 2| - 5 = 7$, каково наименьшее возможное значение $x$?`),
      ch: [M('$-14$'), M('$-6$'), M('$-4$'), M('$-\\frac{8}{3}$'), M('2')], a: 1,
      ex: T(`Isolate first: $3|x + 2| = 12$, so $|x + 2| = 4$. Then $x + 2 = 4$ or $x + 2 = -4$: $x = 2$ or $x = -6$. The least is $-6$. (D) comes from splitting before isolating: $3(x + 2) - 5 = -7$. (E) 2 is the greatest value.`, `Avval yakkalang: $3|x + 2| = 12$, demak $|x + 2| = 4$. Keyin $x + 2 = 4$ yoki $x + 2 = -4$: $x = 2$ yoki $x = -6$. Eng kichigi $-6$. (D) yakkalashdan oldin ajratishdan chiqadi: $3(x + 2) - 5 = -7$. (E) 2 eng katta qiymat.`, `Сначала уедините: $3|x + 2| = 12$, значит $|x + 2| = 4$. Тогда $x + 2 = 4$ или $x + 2 = -4$: $x = 2$ или $x = -6$. Наименьшее $-6$. (D) получается при разбиении до уединения: $3(x + 2) - 5 = -7$. (E) 2 — наибольшее значение.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`Which of the following equations has no solution?`, `Quyidagi tenglamalardan qaysi birining yechimi yo‘q?`, `Какое из уравнений не имеет решений?`),
      ch: [M('$|x| = 0$'), M('$|x + 3| = 3$'), M('$|x - 4| + 2 = 0$'), M('$|2x| - 1 = 0$'), M('$5 - |x| = 0$')], a: 2,
      ex: T(`Isolate each one. (C) becomes $|x - 4| = -2$, which is impossible because absolute value is never negative. (A) has one solution, $x = 0$; the others have two.`, `Har birini yakkalang. (C) $|x - 4| = -2$ ga aylanadi, bu mumkin emas, chunki modul hech qachon manfiy bo‘lmaydi. (A) ning bitta yechimi bor, $x = 0$; qolganlarining ikkitadan.`, `Уедините модуль в каждом. (C) превращается в $|x - 4| = -2$, что невозможно: модуль не бывает отрицательным. У (A) одно решение, $x = 0$; у остальных по два.`) }),
    Q({ d: 'm', shape: 'word', q: T(`On a number line, point $P$ is at 3 and point $Q$ is 7 units away from $P$. What is the sum of all possible positions of $Q$?`, `Son o‘qida $P$ nuqta 3 da, $Q$ nuqta esa $P$ dan 7 birlik uzoqlikda. $Q$ ning barcha mumkin bo‘lgan o‘rinlari yig‘indisi nechaga teng?`, `На числовой прямой точка $P$ стоит в 3, а точка $Q$ находится в 7 единицах от $P$. Чему равна сумма всех возможных положений $Q$?`),
      ch: [M('$-4$'), M('0'), M('3'), M('4'), M('6')], a: 4,
      ex: T(`$|q - 3| = 7$, so $q = 10$ or $q = -4$, and the sum is 6. Shortcut: the two positions are symmetric around 3, so the sum is $2 \\times 3 = 6$. (A) $-4$ is only one position.`, `$|q - 3| = 7$, demak $q = 10$ yoki $q = -4$, yig‘indi 6. Yorliq: ikki o‘rin 3 atrofida simmetrik, shuning uchun yig‘indi $2 \\times 3 = 6$. (A) $-4$ faqat bitta o‘rin.`, `$|q - 3| = 7$, значит $q = 10$ или $q = -4$, сумма 6. Короткий путь: два положения симметричны относительно 3, поэтому сумма $2 \\times 3 = 6$. (A) $-4$ — только одно положение.`) }),
  ],
  prac: [
    Q({ d: 'h', shape: 'calc', q: T(`Which values of $x$ satisfy $|x - 1| = 2x + 4$?`, `$|x - 1| = 2x + 4$ ni qaysi $x$ qiymatlari qanoatlantiradi?`, `Какие значения $x$ удовлетворяют $|x - 1| = 2x + 4$?`),
      ch: [T(`$-5$ only`, `Faqat $-5$`, `Только $-5$`), T(`$-1$ only`, `Faqat $-1$`, `Только $-1$`), T(`$-5$ and $-1$`, `$-5$ va $-1$`, `$-5$ и $-1$`), T(`$1$ only`, `Faqat $1$`, `Только $1$`), T(`No value of $x$`, `Hech qanday $x$`, `Ни одно`)], a: 1,
      ex: T(`Case 1: $x - 1 = 2x + 4$ gives $x = -5$. Check: $|-6| = 6$ but $2(-5) + 4 = -6$, false. Case 2: $x - 1 = -(2x + 4)$ gives $3x = -3$, so $x = -1$. Check: $|-2| = 2$ and $2(-1) + 4 = 2$, true. (C) skips the check.`, `1-holat: $x - 1 = 2x + 4$ dan $x = -5$. Tekshiruv: $|-6| = 6$, lekin $2(-5) + 4 = -6$, noto‘g‘ri. 2-holat: $x - 1 = -(2x + 4)$ dan $3x = -3$, demak $x = -1$. Tekshiruv: $|-2| = 2$ va $2(-1) + 4 = 2$, to‘g‘ri. (C) tekshirishni o‘tkazib yuboradi.`, `Случай 1: $x - 1 = 2x + 4$ даёт $x = -5$. Проверка: $|-6| = 6$, но $2(-5) + 4 = -6$, неверно. Случай 2: $x - 1 = -(2x + 4)$ даёт $3x = -3$, значит $x = -1$. Проверка: $|-2| = 2$ и $2(-1) + 4 = 2$, верно. (C) пропускает проверку.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $|x + 4| = 10$ and $x < 0$, what is $x$?`, `Agar $|x + 4| = 10$ va $x < 0$ bo‘lsa, $x$ nechaga teng?`, `Если $|x + 4| = 10$ и $x < 0$, чему равно $x$?`),
      ch: [M('$-14$'), M('$-10$'), M('$-6$'), M('6'), M('14')], a: 0,
      ex: T(`$x + 4 = 10$ gives $x = 6$, which breaks $x < 0$. $x + 4 = -10$ gives $x = -14$. (C) $-6$ comes from $-10 + 4$ instead of $-10 - 4$.`, `$x + 4 = 10$ dan $x = 6$, bu $x < 0$ ga zid. $x + 4 = -10$ dan $x = -14$. (C) $-6$ javobi $-10 - 4$ o‘rniga $-10 + 4$ dan chiqadi.`, `$x + 4 = 10$ даёт $x = 6$, что нарушает $x < 0$. $x + 4 = -10$ даёт $x = -14$. (C) $-6$ получается из $-10 + 4$ вместо $-10 - 4$.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $|x| = 3$ and $|y| = 4$, what is the greatest possible value of $x - y$?`, `Agar $|x| = 3$ va $|y| = 4$ bo‘lsa, $x - y$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Если $|x| = 3$ и $|y| = 4$, каково наибольшее возможное значение $x - y$?`),
      ch: [M('$-7$'), M('$-1$'), M('1'), M('7'), M('12')], a: 3,
      ex: T(`$x$ is 3 or $-3$, and $y$ is 4 or $-4$. To make $x - y$ as big as possible, take the biggest $x$ and the smallest $y$: $3 - (-4) = 7$. (B) $-1$ uses $x = 3$, $y = 4$. (E) 12 multiplies.`, `$x$ 3 yoki $-3$, $y$ esa 4 yoki $-4$. $x - y$ ni eng katta qilish uchun eng katta $x$ va eng kichik $y$ ni oling: $3 - (-4) = 7$. (B) $-1$ da $x = 3$, $y = 4$ olingan. (E) 12 ko‘paytiradi.`, `$x$ равно 3 или $-3$, а $y$ равно 4 или $-4$. Чтобы $x - y$ было наибольшим, возьмите наибольший $x$ и наименьший $y$: $3 - (-4) = 7$. (B) $-1$ использует $x = 3$, $y = 4$. (E) 12 перемножает.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is the value of $|-3| \\times |4 - 9| + |-7|$?`, `$|-3| \\times |4 - 9| + |-7|$ ning qiymati nechaga teng?`, `Чему равно $|-3| \\times |4 - 9| + |-7|$?`),
      ch: [M('$-22$'), M('$-8$'), M('8'), M('15'), M('22')], a: 4,
      ex: T(`$|-3| = 3$, $|4 - 9| = 5$ and $|-7| = 7$, so $3 \\times 5 + 7 = 22$. (B) $-8$ uses $4 - 9 = -5$ without the bars; (D) 15 forgets the $|-7|$.`, `$|-3| = 3$, $|4 - 9| = 5$ va $|-7| = 7$, demak $3 \\times 5 + 7 = 22$. (B) $-8$ modulsiz $4 - 9 = -5$ ni oladi; (D) 15 da $|-7|$ unutilgan.`, `$|-3| = 3$, $|4 - 9| = 5$ и $|-7| = 7$, значит $3 \\times 5 + 7 = 22$. (B) $-8$ берёт $4 - 9 = -5$ без модуля; (D) 15 забывает $|-7|$.`) }),
  ],
  cards: [
    card(T(`How many solutions does $|x| = 7$ have?`, `$|x| = 7$ ning nechta yechimi bor?`, `Сколько решений у $|x| = 7$?`), T(`Two: 7 and $-7$, the two points 7 units from 0.`, `Ikkita: 7 va $-7$, 0 dan 7 birlik uzoqdagi ikki nuqta.`, `Два: 7 и $-7$, две точки на расстоянии 7 от 0.`)),
    card(T(`What does $|x - 4| = -2$ tell you?`, `$|x - 4| = -2$ nimani bildiradi?`, `Что означает $|x - 4| = -2$?`), T(`No solution: absolute value is never negative.`, `Yechim yo‘q: modul hech qachon manfiy bo‘lmaydi.`, `Решений нет: модуль не бывает отрицательным.`)),
    card(T(`First step for $3|x + 2| - 5 = 7$?`, `$3|x + 2| - 5 = 7$ uchun birinchi qadam?`, `Первый шаг для $3|x + 2| - 5 = 7$?`), T(`Isolate the absolute value: $|x + 2| = 4$. Only then split into two cases.`, `Modulni yakkalang: $|x + 2| = 4$. Faqat shundan keyin ikki holatga ajrating.`, `Уедините модуль: $|x + 2| = 4$. Только потом разбивайте на два случая.`)),
  ],
  next: T(`**All the Quant, chapter 11, Linear Equations and Absolute Value:** read Absolute Value Equations, then do the whole chapter 11 problem set, which covers Lessons 2.1 to 2.3. Absolute value with inequalities comes later, in Unit 3.`,
    `**All the Quant, 11-bob, Linear Equations and Absolute Value:** Absolute Value Equations bo‘limini o‘qing, keyin 2.1–2.3-darslarni qamrab oladigan 11-bob mashqlarini to‘liq bajaring. Tengsizliklardagi modul keyinroq, 3-bo‘limda.`,
    `**All the Quant, глава 11, Linear Equations and Absolute Value:** прочитайте Absolute Value Equations, затем решите все задачи главы 11, они охватывают уроки 2.1–2.3. Модуль в неравенствах будет позже, в разделе 3.`),
};
