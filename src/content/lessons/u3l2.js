import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u3l2', tags: ['func'], atq: { ch: '15' }, og: { tags: ['func'], diff: ['m', 'h'] },
  title: T(`Sequences`, `Ketma-ketliklar`, `Последовательности`),
  stand: T(
    `After this lesson you read sequence notation such as $a_n$, build terms from a direct or a recursive rule, find any term of a linear or exponential sequence by counting jumps, and spot sums that cancel.`,
    `Bu darsdan keyin $a_n$ kabi ketma-ketlik yozuvini o‘qiysiz, to‘g‘ridan-to‘g‘ri yoki rekursiv qoidadan hadlarni topasiz, chiziqli yoki eksponensial ketma-ketlikning istalgan hadini sakrashlarni sanab topasiz va qisqarib ketadigan yig‘indilarni ko‘rasiz.`,
    `После этого урока вы читаете запись вроде $a_n$, получаете члены по прямой или рекуррентной формуле, находите любой член линейной или показательной последовательности, считая шаги, и замечаете суммы, которые сокращаются.`),
  blocks: [
    h(`What a sequence is`, `Ketma-ketlik nima`, `Что такое последовательность`),
    p(`A **sequence** is a list of numbers in a fixed order. Each number is a **term**. The GMAT names the terms with a letter and a small number underneath: $a_1$ is the first term, $a_2$ the second, and $a_n$ the term in position $n$.

A **direct rule** tells you how to get any term from its position. If $a_n = 3n + 2$, then $a_1 = 3(1) + 2 = 5$, $a_2 = 8$, $a_3 = 11$, and $a_{10} = 32$. This is just a function whose input is the position $n$.`,
      `**Ketma-ketlik** bu aniq tartibdagi sonlar ro‘yxati. Har bir son **had** deyiladi. GMAT hadlarni harf va uning ostidagi kichik son bilan belgilaydi: $a_1$ birinchi had, $a_2$ ikkinchi had, $a_n$ esa $n$-o‘rindagi had.

**To‘g‘ridan-to‘g‘ri qoida** istalgan hadni uning o‘rnidan qanday topishni aytadi. Agar $a_n = 3n + 2$ bo‘lsa, $a_1 = 3(1) + 2 = 5$, $a_2 = 8$, $a_3 = 11$ va $a_{10} = 32$. Bu shunchaki kirishi $n$ o‘rin bo‘lgan funksiya.`,
      `**Последовательность** — это список чисел в определённом порядке. Каждое число — **член** последовательности. GMAT обозначает члены буквой с маленьким номером внизу: $a_1$ — первый член, $a_2$ — второй, $a_n$ — член на месте $n$.

**Прямая формула** говорит, как получить любой член по его номеру. Если $a_n = 3n + 2$, то $a_1 = 3(1) + 2 = 5$, $a_2 = 8$, $a_3 = 11$, а $a_{10} = 32$. Это просто функция, у которой вход — номер $n$.`),
    h(`Recursive rules`, `Rekursiv qoidalar`, `Рекуррентные формулы`),
    p(`A **recursive rule** tells you how to get each term from the one **before** it, for example $a_n = 2a_{n-1} - 3$. Read $a_{n-1}$ as "the previous term". A recursive rule always comes with a starting term, because you need somewhere to begin.

There is no shortcut: build the terms one by one and write each one down.`,
      `**Rekursiv qoida** har bir hadni o‘zidan **oldingi** haddan qanday olishni aytadi, masalan $a_n = 2a_{n-1} - 3$. $a_{n-1}$ ni "oldingi had" deb o‘qing. Rekursiv qoida doim boshlang‘ich had bilan birga beriladi, chunki qayerdandir boshlash kerak.

Qisqa yo‘l yo‘q: hadlarni birma-bir hosil qiling va har birini yozib boring.`,
      `**Рекуррентная формула** говорит, как получить каждый член из **предыдущего**, например $a_n = 2a_{n-1} - 3$. Читайте $a_{n-1}$ как «предыдущий член». Такая формула всегда даётся вместе с начальным членом, потому что нужно с чего-то начать.

Короткого пути нет: стройте члены по одному и записывайте каждый.`),
    ex({ title: T(`Build it term by term`, `Hadma-had quring`, `Строим по одному члену`),
      q: T(`In a sequence, $a_1 = 4$ and $a_n = 2a_{n-1} - 3$ for every $n > 1$. What is $a_5$?

(A) 11 (B) 13 (C) 19 (D) 29 (E) 35`, `Ketma-ketlikda $a_1 = 4$ va har bir $n > 1$ uchun $a_n = 2a_{n-1} - 3$. $a_5$ nechaga teng?

(A) 11 (B) 13 (C) 19 (D) 29 (E) 35`, `В последовательности $a_1 = 4$ и $a_n = 2a_{n-1} - 3$ для всех $n > 1$. Чему равно $a_5$?

(A) 11 (B) 13 (C) 19 (D) 29 (E) 35`),
      steps: [
        T(`$a_2 = 2(4) - 3 = 5$`, `$a_2 = 2(4) - 3 = 5$`, `$a_2 = 2(4) - 3 = 5$`),
        T(`$a_3 = 2(5) - 3 = 7$, then $a_4 = 2(7) - 3 = 11$`, `$a_3 = 2(5) - 3 = 7$, keyin $a_4 = 2(7) - 3 = 11$`, `$a_3 = 2(5) - 3 = 7$, затем $a_4 = 2(7) - 3 = 11$`),
        T(`$a_5 = 2(11) - 3 = 19$`, `$a_5 = 2(11) - 3 = 19$`, `$a_5 = 2(11) - 3 = 19$`),
      ],
      a: T(`**Answer: (C) 19.** (A) 11 is $a_4$: count the terms you have built before you stop.`, `**Javob: (C) 19.** (A) 11 bu $a_4$: to‘xtashdan oldin nechta had qurganingizni sanang.`, `**Ответ: (C) 19.** (A) 11 — это $a_4$: прежде чем остановиться, пересчитайте построенные члены.`) }),
    tip(`A recursive rule also works backwards. If $a_n = a_{n-1} + a_{n-2}$ and you know $a_4$ and $a_5$, then $a_3 = a_5 - a_4$, and so on down to $a_1$.`,
      `Rekursiv qoida orqaga ham ishlaydi. Agar $a_n = a_{n-1} + a_{n-2}$ bo‘lsa va siz $a_4$ bilan $a_5$ ni bilsangiz, $a_3 = a_5 - a_4$, va shu tarzda $a_1$ gacha tushasiz.`,
      `Рекуррентная формула работает и в обратную сторону. Если $a_n = a_{n-1} + a_{n-2}$ и вы знаете $a_4$ и $a_5$, то $a_3 = a_5 - a_4$, и так далее вниз до $a_1$.`),
    h(`Linear sequences: add the same number`, `Chiziqli ketma-ketliklar: bir xil son qo‘shiladi`, `Линейные последовательности: прибавляем одно и то же`),
    p(`In a **linear sequence** (also called arithmetic) you add the same number $d$ every time: 5, 9, 13, 17, ... has $d = 4$. To get from one term to another you make a number of equal **jumps**.

From term 3 to term 10 there are $10 - 3 = 7$ jumps, not 8. From the first term to term $n$ there are $n - 1$ jumps, which gives the formula below.`,
      `**Chiziqli ketma-ketlikda** (arifmetik progressiya ham deyiladi) har safar bir xil $d$ son qo‘shiladi: 5, 9, 13, 17, ... da $d = 4$. Bir haddan boshqasiga o‘tish uchun bir nechta teng **sakrash** qilasiz.

3-haddan 10-hadgacha $10 - 3 = 7$ ta sakrash bor, 8 ta emas. Birinchi haddan $n$-hadgacha $n - 1$ ta sakrash bor, quyidagi formula shundan kelib chiqadi.`,
      `В **линейной последовательности** (её ещё называют арифметической прогрессией) каждый раз прибавляется одно и то же число $d$: у 5, 9, 13, 17, ... $d = 4$. Чтобы перейти от одного члена к другому, вы делаете несколько одинаковых **шагов**.

От 3-го члена до 10-го $10 - 3 = 7$ шагов, а не 8. От первого члена до $n$-го $n - 1$ шаг, отсюда формула ниже.`),
    f(T(`\\text{linear: } a_n = a_1 + (n - 1)d \\qquad \\text{exponential: } a_n = a_1 \\cdot r^{\\,n - 1}`, `\\text{chiziqli: } a_n = a_1 + (n - 1)d \\qquad \\text{eksponensial: } a_n = a_1 \\cdot r^{\\,n - 1}`, `\\text{линейная: } a_n = a_1 + (n - 1)d \\qquad \\text{показательная: } a_n = a_1 \\cdot r^{\\,n - 1}`),
      T(`Linear and exponential sequences`, `Chiziqli va eksponensial ketma-ketliklar`, `Линейные и показательные последовательности`)),
    ex({ title: T(`Count the jumps`, `Sakrashlarni sanang`, `Считаем шаги`),
      q: T(`In a linear sequence, $a_4 = 11$ and $a_9 = 31$. What is $a_{20}$?

(A) 71 (B) 75 (C) 79 (D) 80 (E) 83`, `Chiziqli ketma-ketlikda $a_4 = 11$ va $a_9 = 31$. $a_{20}$ nechaga teng?

(A) 71 (B) 75 (C) 79 (D) 80 (E) 83`, `В линейной последовательности $a_4 = 11$ и $a_9 = 31$. Чему равно $a_{20}$?

(A) 71 (B) 75 (C) 79 (D) 80 (E) 83`),
      steps: [
        T(`**Find one jump:** from $a_4$ to $a_9$ is 5 jumps, and the value grows by $31 - 11 = 20$. One jump is $20 \\div 5 = 4$.`, `**Bitta sakrashni toping:** $a_4$ dan $a_9$ gacha 5 ta sakrash, qiymat $31 - 11 = 20$ ga oshadi. Bitta sakrash $20 \\div 5 = 4$.`, `**Найдите один шаг:** от $a_4$ до $a_9$ 5 шагов, значение растёт на $31 - 11 = 20$. Один шаг равен $20 \\div 5 = 4$.`),
        T(`**Jump to the target:** from $a_9$ to $a_{20}$ is 11 jumps: $31 + 11 \\times 4 = 75$.`, `**Kerakli hadga sakrang:** $a_9$ dan $a_{20}$ gacha 11 ta sakrash: $31 + 11 \\times 4 = 75$.`, `**Дойдите до цели:** от $a_9$ до $a_{20}$ 11 шагов: $31 + 11 \\times 4 = 75$.`),
      ],
      a: T(`**Answer: (B) 75.** (C) 79 counts 12 jumps from $a_9$ instead of 11; (D) 80 is $20 \\times 4$, as if the sequence started at 0. You never needed $a_1$.`, `**Javob: (B) 75.** (C) 79 da $a_9$ dan 11 o‘rniga 12 ta sakrash sanalgan; (D) 80 bu $20 \\times 4$, go‘yo ketma-ketlik 0 dan boshlangandek. $a_1$ umuman kerak bo‘lmadi.`, `**Ответ: (B) 75.** (C) 79 — насчитали от $a_9$ 12 шагов вместо 11; (D) 80 — это $20 \\times 4$, как будто последовательность начинается с 0. $a_1$ так и не понадобился.`) }),
    why(`The jump method works because a linear sequence grows by the same amount at every step, so the change between two terms is always "number of jumps times one jump". Thinking in jumps saves you from memorising the formula and from the classic off-by-one slip.`,
      `Sakrash usuli ishlaydi, chunki chiziqli ketma-ketlik har qadamda bir xil miqdorga o‘sadi, shuning uchun ikki had orasidagi o‘zgarish doim "sakrashlar soni karra bitta sakrash". Sakrashlar bilan o‘ylash sizni formulani yodlashdan ham, bittaga adashishdan ham qutqaradi.`,
      `Метод шагов работает, потому что линейная последовательность на каждом шаге растёт на одну и ту же величину, поэтому разница между двумя членами всегда равна «число шагов на один шаг». Думая шагами, вы не зубрите формулу и не ошибаетесь на единицу.`),
    h(`Exponential sequences: multiply by the same number`, `Eksponensial ketma-ketliklar: bir xil songa ko‘paytiriladi`, `Показательные последовательности: умножаем на одно и то же`),
    p(`In an **exponential sequence** (also called geometric) you **multiply** by the same number $r$ every time: 3, 6, 12, 24, ... has $r = 2$. The jumps idea still works, but each jump multiplies. From $a_1$ to $a_6$ is 5 jumps, so $a_6 = 3 \\cdot 2^5 = 96$.

If $r$ is negative, the signs alternate: with $a_1 = 3$ and $r = -2$ you get 3, $-6$, 12, $-24$, ... Even jumps keep the sign, odd jumps flip it.`,
      `**Eksponensial ketma-ketlikda** (geometrik progressiya ham deyiladi) har safar bir xil $r$ songa **ko‘paytiriladi**: 3, 6, 12, 24, ... da $r = 2$. Sakrash g‘oyasi bu yerda ham ishlaydi, lekin har bir sakrash ko‘paytiradi. $a_1$ dan $a_6$ gacha 5 ta sakrash, demak $a_6 = 3 \\cdot 2^5 = 96$.

Agar $r$ manfiy bo‘lsa, ishoralar almashinib keladi: $a_1 = 3$ va $r = -2$ bo‘lsa, 3, $-6$, 12, $-24$, ... hosil bo‘ladi. Juft sondagi sakrashlar ishorani saqlaydi, toq sondagilar o‘zgartiradi.`,
      `В **показательной последовательности** (её ещё называют геометрической прогрессией) каждый раз **умножают** на одно и то же число $r$: у 3, 6, 12, 24, ... $r = 2$. Идея шагов работает и здесь, но каждый шаг умножает. От $a_1$ до $a_6$ 5 шагов, значит $a_6 = 3 \\cdot 2^5 = 96$.

Если $r$ отрицательное, знаки чередуются: при $a_1 = 3$ и $r = -2$ получается 3, $-6$, 12, $-24$, ... Чётное число шагов сохраняет знак, нечётное меняет.`),
    trap(`**Off by one.** The 10th term is 9 jumps after the first, not 10. When a question gives "the $n$th term", count jumps as $n - 1$ from the start, or as the difference of the two positions.`,
      `**Bittaga adashish.** 10-had birinchisidan 10 emas, 9 ta sakrash keyin. Savolda "$n$-had" deyilsa, boshidan $n - 1$ ta sakrash sanang yoki ikki o‘rinning ayirmasini oling.`,
      `**Ошибка на единицу.** 10-й член отстоит от первого на 9 шагов, а не на 10. Когда в вопросе «$n$-й член», считайте от начала $n - 1$ шаг или берите разность двух номеров.`),
    h(`Sums that cancel`, `Qisqarib ketadigan yig‘indilar`, `Суммы, которые сокращаются`),
    p(`Some hard questions ask for the sum of many terms of a strange rule, such as $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$. Do not try to add 10 fractions. **Write out the first few terms** and look:
$$\\left(1 - \\tfrac{1}{2}\\right) + \\left(\\tfrac{1}{2} - \\tfrac{1}{3}\\right) + \\left(\\tfrac{1}{3} - \\tfrac{1}{4}\\right) + \\dots$$
Every middle piece cancels with the next one. Only the very first and very last pieces survive.`,
      `Ba’zi qiyin savollar $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$ kabi g‘alati qoidaning ko‘p hadlari yig‘indisini so‘raydi. 10 ta kasrni qo‘shishga urinmang. **Dastlabki bir nechta hadni yozib chiqing** va qarang:
$$\\left(1 - \\tfrac{1}{2}\\right) + \\left(\\tfrac{1}{2} - \\tfrac{1}{3}\\right) + \\left(\\tfrac{1}{3} - \\tfrac{1}{4}\\right) + \\dots$$
Har bir o‘rtadagi bo‘lak keyingisi bilan qisqaradi. Faqat eng birinchi va eng oxirgi bo‘laklar qoladi.`,
      `Некоторые трудные вопросы просят сумму многих членов странной формулы, например $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$. Не пытайтесь складывать 10 дробей. **Выпишите первые несколько членов** и посмотрите:
$$\\left(1 - \\tfrac{1}{2}\\right) + \\left(\\tfrac{1}{2} - \\tfrac{1}{3}\\right) + \\left(\\tfrac{1}{3} - \\tfrac{1}{4}\\right) + \\dots$$
Каждый средний кусок сокращается со следующим. Остаются только самый первый и самый последний.`),
    tip(`When a sequence question looks too long to compute, the GMAT has hidden a pattern in it. Writing out three or four terms is almost always the first move.`,
      `Ketma-ketlik savoli hisoblash uchun juda uzun ko‘rinsa, GMAT unda qolip yashirgan. Uch-to‘rtta hadni yozib chiqish deyarli har doim birinchi qadam.`,
      `Если вопрос о последовательности кажется слишком длинным для вычислений, GMAT спрятал в нём закономерность. Выписать три-четыре члена — почти всегда первый шаг.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`If $a_n = 3n - 2$ for every positive integer $n$, what is $a_{10}$?`, `Agar har bir musbat butun $n$ uchun $a_n = 3n - 2$ bo‘lsa, $a_{10}$ nechaga teng?`, `Если $a_n = 3n - 2$ для любого натурального $n$, чему равно $a_{10}$?`),
      ch: [M('25'), M('27'), M('28'), M('30'), M('32')], a: 2,
      ex: T(`Put 10 in place of $n$: $3(10) - 2 = 28$. (A) 25 uses $n = 9$; (D) 30 forgets the $-2$.`, `$n$ o‘rniga 10 ni qo‘ying: $3(10) - 2 = 28$. (A) 25 da $n = 9$ olingan; (D) 30 da $-2$ unutilgan.`, `Подставьте 10 вместо $n$: $3(10) - 2 = 28$. (A) 25 — взяли $n = 9$; (D) 30 — забыли $-2$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`In a sequence, $a_1 = 2$ and $a_n = 3a_{n-1} - 1$ for every $n > 1$. What is $a_4$?`, `Ketma-ketlikda $a_1 = 2$ va har bir $n > 1$ uchun $a_n = 3a_{n-1} - 1$. $a_4$ nechaga teng?`, `В последовательности $a_1 = 2$ и $a_n = 3a_{n-1} - 1$ для всех $n > 1$. Чему равно $a_4$?`),
      ch: [M('5'), M('14'), M('23'), M('32'), M('41')], a: 4,
      ex: T(`$a_2 = 3(2) - 1 = 5$, $a_3 = 3(5) - 1 = 14$, $a_4 = 3(14) - 1 = 41$. (B) 14 is $a_3$, one term short.`, `$a_2 = 3(2) - 1 = 5$, $a_3 = 3(5) - 1 = 14$, $a_4 = 3(14) - 1 = 41$. (B) 14 bu $a_3$, bitta had kam.`, `$a_2 = 3(2) - 1 = 5$, $a_3 = 3(5) - 1 = 14$, $a_4 = 3(14) - 1 = 41$. (B) 14 — это $a_3$, на член меньше.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`In a linear sequence, $a_5 = 17$ and $a_{12} = 45$. What is $a_1$?`, `Chiziqli ketma-ketlikda $a_5 = 17$ va $a_{12} = 45$. $a_1$ nechaga teng?`, `В линейной последовательности $a_5 = 17$ и $a_{12} = 45$. Чему равно $a_1$?`),
      ch: [M('$-3$'), M('1'), M('4'), M('5'), M('13')], a: 1,
      ex: T(`From $a_5$ to $a_{12}$ is 7 jumps and the value grows by 28, so one jump is 4. From $a_5$ back to $a_1$ is 4 jumps: $17 - 4 \\times 4 = 1$. (A) $-3$ goes back 5 jumps; (C) 4 is the size of the jump.`, `$a_5$ dan $a_{12}$ gacha 7 ta sakrash, qiymat 28 ga oshadi, demak bitta sakrash 4. $a_5$ dan $a_1$ gacha orqaga 4 ta sakrash: $17 - 4 \\times 4 = 1$. (A) $-3$ da 5 ta sakrash orqaga qaytilgan; (C) 4 bu sakrashning kattaligi.`, `От $a_5$ до $a_{12}$ 7 шагов, значение растёт на 28, значит один шаг равен 4. От $a_5$ назад до $a_1$ 4 шага: $17 - 4 \\times 4 = 1$. (A) $-3$ — отступили на 5 шагов; (C) 4 — это величина шага.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`The first term of a sequence is 3, and each term after the first is $-2$ times the term before it. What is the 7th term?`, `Ketma-ketlikning birinchi hadi 3, birinchisidan keyingi har bir had o‘zidan oldingi hadning $-2$ barobariga teng. 7-had nechaga teng?`, `Первый член последовательности равен 3, а каждый следующий член равен предыдущему, умноженному на $-2$. Чему равен 7-й член?`),
      ch: [M('$-384$'), M('$-192$'), M('$-96$'), M('96'), M('192')], a: 4,
      ex: T(`From the 1st to the 7th term is 6 jumps: $3 \\cdot (-2)^6 = 3 \\cdot 64 = 192$. Six jumps is even, so the sign is positive. (B) $-192$ gets the sign wrong; (C) $-96$ is the 6th term.`, `1-haddan 7-hadgacha 6 ta sakrash: $3 \\cdot (-2)^6 = 3 \\cdot 64 = 192$. Olti juft son, demak ishora musbat. (B) $-192$ da ishora noto‘g‘ri; (C) $-96$ bu 6-had.`, `От 1-го до 7-го члена 6 шагов: $3 \\cdot (-2)^6 = 3 \\cdot 64 = 192$. Шесть шагов — чётное число, значит знак плюс. (B) $-192$ — ошибка в знаке; (C) $-96$ — это 6-й член.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`In a sequence, each term after the second is the sum of the two terms before it. If the 4th term is 7 and the 5th term is 11, what is the 1st term?`, `Ketma-ketlikda ikkinchisidan keyingi har bir had o‘zidan oldingi ikki hadning yig‘indisiga teng. Agar 4-had 7 va 5-had 11 bo‘lsa, 1-had nechaga teng?`, `В последовательности каждый член после второго равен сумме двух предыдущих. Если 4-й член равен 7, а 5-й равен 11, чему равен 1-й член?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('7')], a: 0,
      ex: T(`Work backwards: $a_5 = a_4 + a_3$, so $a_3 = 11 - 7 = 4$. Then $a_2 = a_4 - a_3 = 3$, and $a_1 = a_3 - a_2 = 1$. Check: 1, 3, 4, 7, 11. (D) 4 is $a_3$; (C) 3 is $a_2$.`, `Orqaga ishlang: $a_5 = a_4 + a_3$, demak $a_3 = 11 - 7 = 4$. Keyin $a_2 = a_4 - a_3 = 3$ va $a_1 = a_3 - a_2 = 1$. Tekshiruv: 1, 3, 4, 7, 11. (D) 4 bu $a_3$; (C) 3 bu $a_2$.`, `Идите назад: $a_5 = a_4 + a_3$, значит $a_3 = 11 - 7 = 4$. Тогда $a_2 = a_4 - a_3 = 3$ и $a_1 = a_3 - a_2 = 1$. Проверка: 1, 3, 4, 7, 11. (D) 4 — это $a_3$; (C) 3 — это $a_2$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Ali saves \\$40 in the first week of the year, and every week after that he saves \\$15 more than the week before. How much does he save in the 12th week?`, `Ali yilning birinchi haftasida 40 dollar jamg‘aradi, undan keyin har hafta oldingi haftadan 15 dollar ko‘p jamg‘aradi. U 12-haftada qancha jamg‘aradi?`, `Али откладывает 40 долларов в первую неделю года, а каждую следующую неделю на 15 долларов больше, чем в предыдущую. Сколько он отложит в 12-ю неделю?`),
      ch: [M('\\$175'), M('\\$180'), M('\\$190'), M('\\$205'), M('\\$220')], a: 3,
      ex: T(`This is a linear sequence with first term 40 and jump 15. The 12th week is 11 jumps after the first: $40 + 11 \\times 15 = 205$. (E) \\$220 counts 12 jumps; (B) \\$180 is $12 \\times 15$ and drops the starting \\$40.`, `Bu birinchi hadi 40 va sakrashi 15 bo‘lgan chiziqli ketma-ketlik. 12-hafta birinchisidan 11 ta sakrash keyin: $40 + 11 \\times 15 = 205$. (E) 220 dollarda 12 ta sakrash sanalgan; (B) 180 dollar bu $12 \\times 15$, boshlang‘ich 40 dollar tashlab ketilgan.`, `Это линейная последовательность с первым членом 40 и шагом 15. 12-я неделя на 11 шагов позже первой: $40 + 11 \\times 15 = 205$. (E) 220 долларов — насчитали 12 шагов; (B) 180 долларов — это $12 \\times 15$ без начальных 40.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'vars', q: T(`If $a_n = n^2 - n$ for every positive integer $n$, what is $a_{k+1} - a_k$ in terms of $k$?`, `Agar har bir musbat butun $n$ uchun $a_n = n^2 - n$ bo‘lsa, $a_{k+1} - a_k$ ni $k$ orqali ifodalang.`, `Если $a_n = n^2 - n$ для любого натурального $n$, чему равно $a_{k+1} - a_k$ через $k$?`),
      ch: [M('$2k$'), M('$2k + 1$'), M('$k^2 + k$'), M('$k^2 + 2k$'), M('$2k^2$')], a: 0,
      ex: T(`Replace every $n$ with $(k + 1)$: $a_{k+1} = (k + 1)^2 - (k + 1) = k^2 + 2k + 1 - k - 1 = k^2 + k$. Subtract $a_k = k^2 - k$: the difference is $2k$. Check with $k = 2$: $a_3 - a_2 = 6 - 2 = 4 = 2(2)$. (B) $2k + 1$ forgets to put $k + 1$ in the second slot; (C) is $a_{k+1}$ itself.`, `Har bir $n$ ni $(k + 1)$ bilan almashtiring: $a_{k+1} = (k + 1)^2 - (k + 1) = k^2 + 2k + 1 - k - 1 = k^2 + k$. $a_k = k^2 - k$ ni ayiring: ayirma $2k$. $k = 2$ bilan tekshiring: $a_3 - a_2 = 6 - 2 = 4 = 2(2)$. (B) $2k + 1$ da ikkinchi joyga $k + 1$ qo‘yish unutilgan; (C) bu $a_{k+1}$ ning o‘zi.`, `Замените каждый $n$ на $(k + 1)$: $a_{k+1} = (k + 1)^2 - (k + 1) = k^2 + 2k + 1 - k - 1 = k^2 + k$. Вычтите $a_k = k^2 - k$: разность равна $2k$. Проверка при $k = 2$: $a_3 - a_2 = 6 - 2 = 4 = 2(2)$. (B) $2k + 1$ — забыли подставить $k + 1$ во второе место; (C) — это само $a_{k+1}$.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`If $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$ for every positive integer $n$, what is the sum of the first 10 terms?`, `Agar har bir musbat butun $n$ uchun $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$ bo‘lsa, dastlabki 10 ta had yig‘indisi nechaga teng?`, `Если $a_n = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$ для любого натурального $n$, чему равна сумма первых 10 членов?`),
      ch: [M('$\\frac{1}{11}$'), M('$\\frac{1}{10}$'), M('$\\frac{9}{10}$'), M('$\\frac{10}{11}$'), M('1')], a: 3,
      ex: T(`Write it out: $(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{10} - \\frac{1}{11})$. Every middle piece cancels, leaving $1 - \\frac{1}{11} = \\frac{10}{11}$. (C) $\\frac{9}{10}$ stops at the 9th term; (A) is only the last piece.`, `Yozib chiqing: $(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{10} - \\frac{1}{11})$. Har bir o‘rtadagi bo‘lak qisqaradi, $1 - \\frac{1}{11} = \\frac{10}{11}$ qoladi. (C) $\\frac{9}{10}$ 9-hadda to‘xtaydi; (A) faqat oxirgi bo‘lak.`, `Выпишите: $(1 - \\frac{1}{2}) + (\\frac{1}{2} - \\frac{1}{3}) + \\dots + (\\frac{1}{10} - \\frac{1}{11})$. Все средние куски сокращаются, остаётся $1 - \\frac{1}{11} = \\frac{10}{11}$. (C) $\\frac{9}{10}$ — остановились на 9-м члене; (A) — только последний кусок.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`How many terms are in the sequence 7, 11, 15, 19, ..., 99?`, `7, 11, 15, 19, ..., 99 ketma-ketligida nechta had bor?`, `Сколько членов в последовательности 7, 11, 15, 19, ..., 99?`),
      ch: [M('22'), M('23'), M('24'), M('25'), M('92')], a: 2,
      ex: T(`The jump is 4. From 7 to 99 the value grows by 92, which is $92 \\div 4 = 23$ jumps. 23 jumps connect 24 terms. (B) 23 counts the jumps, not the terms; (E) 92 is the distance.`, `Sakrash 4 ga teng. 7 dan 99 gacha qiymat 92 ga oshadi, bu $92 \\div 4 = 23$ ta sakrash. 23 ta sakrash 24 ta hadni bog‘laydi. (B) 23 hadlarni emas, sakrashlarni sanaydi; (E) 92 bu masofa.`, `Шаг равен 4. От 7 до 99 значение растёт на 92, это $92 \\div 4 = 23$ шага. 23 шага соединяют 24 члена. (B) 23 — это число шагов, а не членов; (E) 92 — расстояние.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`In an exponential sequence each term after the first is the previous term multiplied by the same positive number. If the 3rd term is 12 and the 6th term is 96, what is the 1st term?`, `Eksponensial ketma-ketlikda birinchisidan keyingi har bir had oldingi hadni bir xil musbat songa ko‘paytirishdan hosil bo‘ladi. Agar 3-had 12 va 6-had 96 bo‘lsa, 1-had nechaga teng?`, `В показательной последовательности каждый член после первого равен предыдущему, умноженному на одно и то же положительное число. Если 3-й член равен 12, а 6-й равен 96, чему равен 1-й член?`),
      ch: [M('$\\frac{3}{4}$'), M('3'), M('4'), M('6'), M('8')], a: 1,
      ex: T(`From the 3rd to the 6th term is 3 jumps, and $96 \\div 12 = 8 = r^3$, so $r = 2$. Back 2 jumps from the 3rd term: $12 \\div 2^2 = 3$. Check: 3, 6, 12, 24, 48, 96. (D) 6 goes back only one jump; (E) 8 is $r^3$.`, `3-haddan 6-hadgacha 3 ta sakrash va $96 \\div 12 = 8 = r^3$, demak $r = 2$. 3-haddan 2 ta sakrash orqaga: $12 \\div 2^2 = 3$. Tekshiruv: 3, 6, 12, 24, 48, 96. (D) 6 faqat bitta sakrash orqaga qaytadi; (E) 8 bu $r^3$.`, `От 3-го до 6-го члена 3 шага, и $96 \\div 12 = 8 = r^3$, значит $r = 2$. Назад от 3-го члена на 2 шага: $12 \\div 2^2 = 3$. Проверка: 3, 6, 12, 24, 48, 96. (D) 6 — отступили только на один шаг; (E) 8 — это $r^3$.`) }),
  ],
  cards: [
    card(T(`How many jumps from term 4 to term 11?`, `4-haddan 11-hadgacha nechta sakrash bor?`, `Сколько шагов от 4-го члена до 11-го?`), T(`$11 - 4 = 7$ jumps. From the first term to term $n$: $n - 1$ jumps.`, `$11 - 4 = 7$ ta sakrash. Birinchi haddan $n$-hadgacha: $n - 1$ ta sakrash.`, `$11 - 4 = 7$ шагов. От первого члена до $n$-го: $n - 1$ шаг.`)),
    card(T(`Linear vs exponential sequence?`, `Chiziqli va eksponensial ketma-ketlik farqi?`, `Линейная и показательная последовательность: в чём разница?`), T(`Linear: add the same $d$ each time, $a_n = a_1 + (n - 1)d$. Exponential: multiply by the same $r$, $a_n = a_1 \\cdot r^{n-1}$.`, `Chiziqli: har safar bir xil $d$ qo‘shiladi, $a_n = a_1 + (n - 1)d$. Eksponensial: bir xil $r$ ga ko‘paytiriladi, $a_n = a_1 \\cdot r^{n-1}$.`, `Линейная: каждый раз прибавляем одно и то же $d$, $a_n = a_1 + (n - 1)d$. Показательная: умножаем на одно и то же $r$, $a_n = a_1 \\cdot r^{n-1}$.`)),
    card(T(`How many terms in 7, 11, ..., 99?`, `7, 11, ..., 99 da nechta had bor?`, `Сколько членов в 7, 11, ..., 99?`), T(`$\\frac{99 - 7}{4} + 1 = 24$: jumps plus one.`, `$\\frac{99 - 7}{4} + 1 = 24$: sakrashlar soni plyus bir.`, `$\\frac{99 - 7}{4} + 1 = 24$: число шагов плюс один.`)),
  ],
  next: T(`**All the Quant, chapter 15, Formulas:** read Sequence Formulas, Recursive Sequences and Linear Sequence Problems: Alternative Method, then do the whole chapter problem set.`,
    `**All the Quant, 15-bob, Formulas:** Sequence Formulas, Recursive Sequences va Linear Sequence Problems: Alternative Method bo‘limlarini o‘qing, keyin bobning barcha mashqlarini bajaring.`,
    `**All the Quant, глава 15, Formulas:** прочитайте Sequence Formulas, Recursive Sequences и Linear Sequence Problems: Alternative Method, затем решите все задачи главы.`),
};
