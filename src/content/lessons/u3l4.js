import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const RANGE = `\\begin{aligned} \\max(x + y) &= \\max x + \\max y \\\\ \\max(x - y) &= \\max x - \\min y \\\\ \\min(x - y) &= \\min x - \\max y \\end{aligned}`;

export default {
  id: 'u3l4', tags: ['ineq'], atq: { ch: '16' }, og: { tags: ['ineq'], diff: ['m', 'h'] },
  title: T(`Max and min`, `Maksimum va minimum`, `Максимум и минимум`),
  stand: T(
    `After this lesson you add inequalities to get a new one, find the greatest and least possible values of $x + y$, $x - y$, $xy$ and $x^2$ from given ranges, and solve "greatest possible" word problems by making everything else as small as it can be.`,
    `Bu darsdan keyin tengsizliklarni qo‘shib yangisini hosil qilasiz, berilgan oraliqlardan $x + y$, $x - y$, $xy$ va $x^2$ ning eng katta va eng kichik qiymatlarini topasiz, "eng katta mumkin bo‘lgan" matnli masalalarni esa qolgan hamma narsani iloji boricha kichik qilib yechasiz.`,
    `После этого урока вы складываете неравенства, чтобы получить новое, находите наибольшее и наименьшее значения $x + y$, $x - y$, $xy$ и $x^2$ по заданным промежуткам и решаете текстовые задачи на «наибольшее возможное», делая всё остальное как можно меньше.`),
  blocks: [
    h(`Adding inequalities`, `Tengsizliklarni qo‘shish`, `Сложение неравенств`),
    p(`Two inequalities that point **the same way** can be added, side by side, just like a system of equations:
$$\\begin{gathered} x + y > 10 \\quad\\text{and}\\quad x - y > 2 \\\\ \\Rightarrow\\; 2x > 12 \\;\\Rightarrow\\; x > 6 \\end{gathered}$$
If they point opposite ways, first turn one around: $b < 3$ is the same fact as $3 > b$, and also as $-b > -3$.`,
      `**Bir tomonga qaragan** ikki tengsizlikni tenglamalar sistemasi kabi yonma-yon qo‘shish mumkin:
$$\\begin{gathered} x + y > 10 \\quad\\text{va}\\quad x - y > 2 \\\\ \\Rightarrow\\; 2x > 12 \\;\\Rightarrow\\; x > 6 \\end{gathered}$$
Agar ular qarama-qarshi tomonga qarasa, avval birini burib oling: $b < 3$ bu $3 > b$ bilan, shuningdek $-b > -3$ bilan bir xil fakt.`,
      `Два неравенства, которые смотрят **в одну сторону**, можно сложить почленно, как систему уравнений:
$$\\begin{gathered} x + y > 10 \\quad\\text{и}\\quad x - y > 2 \\\\ \\Rightarrow\\; 2x > 12 \\;\\Rightarrow\\; x > 6 \\end{gathered}$$
Если они смотрят в разные стороны, сначала разверните одно: $b < 3$ — тот же факт, что $3 > b$, и что $-b > -3$.`),
    ex({ title: T(`Add them up`, `Qo‘shib chiqing`, `Складываем`),
      q: T(`If $2a + b > 11$ and $a - b > 4$, which of the following must be true?

(A) $a < 5$ (B) $a > 5$ (C) $b > 1$ (D) $b < 1$ (E) $a > 15$`, `Agar $2a + b > 11$ va $a - b > 4$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?

(A) $a < 5$ (B) $a > 5$ (C) $b > 1$ (D) $b < 1$ (E) $a > 15$`, `Если $2a + b > 11$ и $a - b > 4$, что из следующего обязательно верно?

(A) $a < 5$ (B) $a > 5$ (C) $b > 1$ (D) $b < 1$ (E) $a > 15$`),
      steps: [
        T(`Both point the same way, and the $b$ terms cancel when you add: $(2a + b) + (a - b) > 11 + 4$, so $3a > 15$.`, `Ikkalasi bir tomonga qaraydi, qo‘shganda $b$ hadlar qisqaradi: $(2a + b) + (a - b) > 11 + 4$, demak $3a > 15$.`, `Оба смотрят в одну сторону, и при сложении члены с $b$ сокращаются: $(2a + b) + (a - b) > 11 + 4$, значит $3a > 15$.`),
        T(`Divide by 3: $a > 5$.`, `3 ga bo‘ling: $a > 5$.`, `Разделите на 3: $a > 5$.`),
      ],
      a: T(`**Answer: (B) $a > 5$.** (E) forgets to divide by 3. Nothing fixes $b$: with $a = 100$, $b$ can be 0 or 50, so (C) and (D) can both fail.`, `**Javob: (B) $a > 5$.** (E) da 3 ga bo‘lish unutilgan. $b$ esa aniqlanmaydi: $a = 100$ bo‘lsa, $b$ 0 ham, 50 ham bo‘lishi mumkin, demak (C) ham, (D) ham bajarilmasligi mumkin.`, `**Ответ: (B) $a > 5$.** (E) — забыли разделить на 3. А $b$ не определено: при $a = 100$ оно может быть и 0, и 50, так что (C) и (D) могут не выполняться.`) }),
    trap(`**Never subtract one inequality from another.** $5 > 1$ and $4 > 0$ are both true, but subtracting them gives $1 > 1$, which is false. If you need a difference, flip one inequality by multiplying it by $-1$, then **add**.`,
      `**Hech qachon bir tengsizlikdan boshqasini ayirmang.** $5 > 1$ va $4 > 0$ ikkalasi ham to‘g‘ri, lekin ularni ayirsangiz $1 > 1$ chiqadi, bu noto‘g‘ri. Ayirma kerak bo‘lsa, bitta tengsizlikni $-1$ ga ko‘paytirib burib oling, keyin **qo‘shing**.`,
      `**Никогда не вычитайте одно неравенство из другого.** $5 > 1$ и $4 > 0$ оба верны, но их разность даёт $1 > 1$, а это неверно. Если нужна разность, разверните одно неравенство умножением на $-1$, а потом **складывайте**.`),
    h(`Greatest and least values from ranges`, `Oraliqlardan eng katta va eng kichik qiymatlar`, `Наибольшее и наименьшее значения по промежуткам`),
    p(`A common question gives a range for each letter, for example $-2 \\le x \\le 4$ and $-3 \\le y \\le 1$, and asks for the greatest or least possible value of a combination. The extremes always happen at the **ends** of the ranges, so you only need to try the end values.

- For $x + y$: biggest plus biggest, smallest plus smallest.
- For $x - y$: to make a difference big, take the **biggest** $x$ and subtract the **smallest** $y$.
- For $xy$: signs can flip things, so multiply **all four** pairs of end values and pick the biggest and smallest result.`,
      `Ko‘p uchraydigan savol har bir harf uchun oraliq beradi, masalan $-2 \\le x \\le 4$ va $-3 \\le y \\le 1$, va kombinatsiyaning eng katta yoki eng kichik mumkin bo‘lgan qiymatini so‘raydi. Ekstremal qiymatlar doim oraliqlarning **chetlarida** bo‘ladi, shuning uchun faqat chetki qiymatlarni sinash kifoya.

- $x + y$ uchun: kattasiga kattasi, kichigiga kichigi.
- $x - y$ uchun: ayirmani katta qilish uchun **eng katta** $x$ ni olib, undan **eng kichik** $y$ ni ayiring.
- $xy$ uchun: ishoralar natijani o‘zgartirishi mumkin, shuning uchun chetki qiymatlarning **to‘rttala** juftligini ko‘paytiring va eng katta hamda eng kichik natijani tanlang.`,
      `Частый вопрос даёт промежуток для каждой буквы, например $-2 \\le x \\le 4$ и $-3 \\le y \\le 1$, и спрашивает наибольшее или наименьшее возможное значение комбинации. Крайние значения всегда достигаются на **концах** промежутков, поэтому достаточно перебрать концы.

- Для $x + y$: наибольшее плюс наибольшее, наименьшее плюс наименьшее.
- Для $x - y$: чтобы разность была большой, возьмите **наибольшее** $x$ и вычтите **наименьшее** $y$.
- Для $xy$: знаки могут всё перевернуть, поэтому перемножьте **все четыре** пары концов и выберите наибольший и наименьший результат.`),
    f(M(RANGE), T(`Extremes of sums and differences`, `Yig‘indi va ayirmaning ekstremumlari`, `Крайние значения суммы и разности`)),
    ex({ title: T(`Biggest difference, then the product`, `Eng katta ayirma, keyin ko‘paytma`, `Наибольшая разность, затем произведение`),
      q: T(`If $-2 \\le x \\le 4$ and $-3 \\le y \\le 1$, what is the greatest possible value of $x - y$?

(A) 1 (B) 3 (C) 5 (D) 6 (E) 7`, `Agar $-2 \\le x \\le 4$ va $-3 \\le y \\le 1$ bo‘lsa, $x - y$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?

(A) 1 (B) 3 (C) 5 (D) 6 (E) 7`, `Если $-2 \\le x \\le 4$ и $-3 \\le y \\le 1$, каково наибольшее возможное значение $x - y$?

(A) 1 (B) 3 (C) 5 (D) 6 (E) 7`),
      steps: [
        T(`Biggest $x$ minus smallest $y$: $4 - (-3) = 7$.`, `Eng katta $x$ minus eng kichik $y$: $4 - (-3) = 7$.`, `Наибольшее $x$ минус наименьшее $y$: $4 - (-3) = 7$.`),
        T(`For comparison, the product $xy$: the four corners are $(-2)(-3) = 6$, $(-2)(1) = -2$, $4(-3) = -12$ and $4(1) = 4$. So $xy$ runs from $-12$ to 6. Notice that the biggest product came from two **negative** ends.`, `Taqqoslash uchun $xy$ ko‘paytma: to‘rtta burchak $(-2)(-3) = 6$, $(-2)(1) = -2$, $4(-3) = -12$ va $4(1) = 4$. Demak $xy$ $-12$ dan 6 gacha. E’tibor bering: eng katta ko‘paytma ikkita **manfiy** chetdan chiqdi.`, `Для сравнения произведение $xy$: четыре угла дают $(-2)(-3) = 6$, $(-2)(1) = -2$, $4(-3) = -12$ и $4(1) = 4$. Значит $xy$ лежит от $-12$ до 6. Заметьте: наибольшее произведение дали два **отрицательных** конца.`),
      ],
      a: T(`**Answer: (E) 7.** (B) 3 is $4 - 1$: subtracting the biggest $y$ makes the difference smaller, not bigger.`, `**Javob: (E) 7.** (B) 3 bu $4 - 1$: eng katta $y$ ni ayirish ayirmani kattalashtirmaydi, kichraytiradi.`, `**Ответ: (E) 7.** (B) 3 — это $4 - 1$: вычитание наибольшего $y$ делает разность меньше, а не больше.`) }),
    trap(`**Squares and ranges that cross zero.** If $-4 \\le x \\le 3$, the least value of $x^2$ is **0** (at $x = 0$), not 9 or 16. Whenever a range contains 0, test 0 for anything squared or multiplied.`,
      `**Kvadratlar va noldan o‘tadigan oraliqlar.** Agar $-4 \\le x \\le 3$ bo‘lsa, $x^2$ ning eng kichik qiymati 9 yoki 16 emas, **0** ($x = 0$ da). Oraliq 0 ni o‘z ichiga olsa, kvadratga ko‘tarilgan yoki ko‘paytirilgan har qanday narsa uchun 0 ni sinab ko‘ring.`,
      `**Квадраты и промежутки, проходящие через ноль.** Если $-4 \\le x \\le 3$, наименьшее значение $x^2$ равно **0** (при $x = 0$), а не 9 и не 16. Если промежуток содержит 0, проверяйте 0 для всего, что возводится в квадрат или перемножается.`),
    tip(`Watch the ends. With $2 < x < 7$ and $x$ an integer, the biggest $x$ is 6, not 7. A strict sign ($<$) shuts the end out.`,
      `Chetlarga e’tibor bering. $2 < x < 7$ va $x$ butun son bo‘lsa, eng katta $x$ 7 emas, 6. Qat’iy belgi ($<$) chetni chiqarib tashlaydi.`,
      `Следите за концами. При $2 < x < 7$ и целом $x$ наибольшее $x$ равно 6, а не 7. Строгий знак ($<$) исключает конец.`),
    h(`"Greatest possible" in word problems`, `Matnli masalalarda "eng katta mumkin bo‘lgan"`, `«Наибольшее возможное» в текстовых задачах`),
    p(`Many word problems ask for the greatest (or least) possible value of one item when the **total** is fixed. The rule: **to make one item as big as possible, make every other item as small as the rules allow.** Read the rules carefully: "different", "positive", "integer" and "at least" all limit how small the others can be.`,
      `Ko‘p matnli masalalar **jami** belgilangan bo‘lganda bitta narsaning eng katta (yoki eng kichik) mumkin bo‘lgan qiymatini so‘raydi. Qoida: **bitta narsani iloji boricha katta qilish uchun qolgan hammasini shartlar ruxsat bergancha kichik qiling.** Shartlarni diqqat bilan o‘qing: "turli", "musbat", "butun" va "kamida" so‘zlari qolganlar qanchalik kichik bo‘lishini cheklaydi.`,
      `Многие текстовые задачи спрашивают наибольшее (или наименьшее) возможное значение одной величины, когда **сумма** фиксирована. Правило: **чтобы одна величина была как можно больше, сделайте все остальные настолько малыми, насколько позволяют условия.** Внимательно читайте условия: «разные», «положительные», «целые» и «не меньше» ограничивают, насколько малыми могут быть остальные.`),
    ex({ title: T(`Make the others small`, `Qolganlarini kichik qiling`, `Делаем остальные маленькими`),
      q: T(`The average of five different positive integers is 10. What is the greatest possible value of the largest of them?

(A) 26 (B) 30 (C) 36 (D) 40 (E) 46`, `Beshta turli musbat butun sonning o‘rtachasi 10 ga teng. Ularning eng kattasining eng katta mumkin bo‘lgan qiymati nechaga teng?

(A) 26 (B) 30 (C) 36 (D) 40 (E) 46`, `Среднее пяти разных натуральных чисел равно 10. Каково наибольшее возможное значение самого большого из них?

(A) 26 (B) 30 (C) 36 (D) 40 (E) 46`),
      steps: [
        T(`**Total:** the average is 10, so the five numbers add up to $5 \\times 10 = 50$.`, `**Jami:** o‘rtacha 10, demak beshta son yig‘indisi $5 \\times 10 = 50$.`, `**Сумма:** среднее 10, значит пять чисел в сумме дают $5 \\times 10 = 50$.`),
        T(`**Make the other four as small as possible.** They must be different positive integers, so the smallest choice is 1, 2, 3 and 4, which add to 10.`, `**Qolgan to‘rttasini iloji boricha kichik qiling.** Ular turli musbat butun sonlar bo‘lishi kerak, demak eng kichik tanlov 1, 2, 3 va 4, ularning yig‘indisi 10.`, `**Сделайте остальные четыре как можно меньше.** Это должны быть разные натуральные числа, значит наименьший выбор — 1, 2, 3 и 4, в сумме 10.`),
        T(`**What is left:** $50 - 10 = 40$.`, `**Qolgani:** $50 - 10 = 40$.`, `**Остаётся:** $50 - 10 = 40$.`),
      ],
      a: T(`**Answer: (D) 40.** (E) 46 sets the other four to 1, 1, 1, 1, which breaks the word "different".`, `**Javob: (D) 40.** (E) 46 da qolgan to‘rttasi 1, 1, 1, 1 qilib olingan, bu "turli" so‘zini buzadi.`, `**Ответ: (D) 40.** (E) 46 берёт остальные четыре как 1, 1, 1, 1, а это нарушает слово «разные».`) }),
    why(`The total is fixed, so every unit you take away from the other items is a unit you can give to the one you want to maximise. Pushing the others to their minimum frees up the most for the target.`,
      `Jami belgilangan, shuning uchun boshqa narsalardan olgan har bir birlikni maksimal qilmoqchi bo‘lgan narsangizga bera olasiz. Qolganlarni minimumga tushirish maqsad uchun eng ko‘p joy bo‘shatadi.`,
      `Сумма фиксирована, поэтому каждую единицу, отнятую у остальных, можно отдать той величине, которую вы хотите сделать наибольшей. Опуская остальные до минимума, вы освобождаете для цели больше всего.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'must', q: T(`If $x + y > 12$ and $x - y > 4$, which of the following must be true?`, `Agar $x + y > 12$ va $x - y > 4$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $x + y > 12$ и $x - y > 4$, что из следующего обязательно верно?`),
      ch: [M('$x < 8$'), M('$y > 4$'), M('$x > 8$'), M('$y < 4$'), M('$x > 16$')], a: 2,
      ex: T(`Add the two inequalities: $2x > 16$, so $x > 8$. (E) forgets to divide by 2. Nothing pins down $y$: $x = 20$ works with $y = 0$ and with $y = 10$, so (B) and (D) can both fail.`, `Ikki tengsizlikni qo‘shing: $2x > 16$, demak $x > 8$. (E) da 2 ga bo‘lish unutilgan. $y$ esa aniqlanmaydi: $x = 20$ bo‘lsa, $y = 0$ ham, $y = 10$ ham mos keladi, demak (B) ham, (D) ham bajarilmasligi mumkin.`, `Сложите два неравенства: $2x > 16$, значит $x > 8$. (E) — забыли разделить на 2. А $y$ не определено: при $x = 20$ подходят и $y = 0$, и $y = 10$, так что (B) и (D) могут не выполняться.`) }),
    Q({ d: 'e', shape: 'maxmin', q: T(`If $3 \\le a \\le 7$ and $1 \\le b \\le 4$, what is the greatest possible value of $a - b$?`, `Agar $3 \\le a \\le 7$ va $1 \\le b \\le 4$ bo‘lsa, $a - b$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Если $3 \\le a \\le 7$ и $1 \\le b \\le 4$, каково наибольшее возможное значение $a - b$?`),
      ch: [M('2'), M('3'), M('4'), M('6'), M('11')], a: 3,
      ex: T(`Biggest $a$ minus smallest $b$: $7 - 1 = 6$. (B) 3 is $7 - 4$, subtracting the biggest $b$; (E) 11 is $a + b$.`, `Eng katta $a$ minus eng kichik $b$: $7 - 1 = 6$. (B) 3 bu $7 - 4$, eng katta $b$ ayirilgan; (E) 11 bu $a + b$.`, `Наибольшее $a$ минус наименьшее $b$: $7 - 1 = 6$. (B) 3 — это $7 - 4$, вычли наибольшее $b$; (E) 11 — это $a + b$.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $-2 \\le x \\le 3$ and $-5 \\le y \\le 1$, what is the least possible value of $xy$?`, `Agar $-2 \\le x \\le 3$ va $-5 \\le y \\le 1$ bo‘lsa, $xy$ ning eng kichik mumkin bo‘lgan qiymati nechaga teng?`, `Если $-2 \\le x \\le 3$ и $-5 \\le y \\le 1$, каково наименьшее возможное значение $xy$?`),
      ch: [M('$-15$'), M('$-10$'), M('$-2$'), M('0'), M('10')], a: 0,
      ex: T(`Try all four corners: $(-2)(-5) = 10$, $(-2)(1) = -2$, $3(-5) = -15$, $3(1) = 3$. The least is $-15$. (E) 10 multiplies the two smallest ends, which gives the **biggest** product here.`, `To‘rttala burchakni sinang: $(-2)(-5) = 10$, $(-2)(1) = -2$, $3(-5) = -15$, $3(1) = 3$. Eng kichigi $-15$. (E) 10 ikki eng kichik chetni ko‘paytiradi, bu yerda u **eng katta** ko‘paytmani beradi.`, `Переберите все четыре угла: $(-2)(-5) = 10$, $(-2)(1) = -2$, $3(-5) = -15$, $3(1) = 3$. Наименьшее $-15$. (E) 10 — произведение двух наименьших концов, здесь это как раз **наибольшее** произведение.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $-4 \\le x \\le 3$, what is the difference between the greatest and the least possible values of $x^2$?`, `Agar $-4 \\le x \\le 3$ bo‘lsa, $x^2$ ning eng katta va eng kichik mumkin bo‘lgan qiymatlari ayirmasi nechaga teng?`, `Если $-4 \\le x \\le 3$, чему равна разность наибольшего и наименьшего возможных значений $x^2$?`),
      ch: [M('4'), M('7'), M('9'), M('12'), M('16')], a: 4,
      ex: T(`The greatest square is at the end furthest from zero: $(-4)^2 = 16$. The range contains 0, so the least square is $0^2 = 0$. The difference is 16. (B) 7 is $16 - 9$: it uses the other end instead of testing 0.`, `Eng katta kvadrat noldan eng uzoq chetda: $(-4)^2 = 16$. Oraliq 0 ni o‘z ichiga oladi, shuning uchun eng kichik kvadrat $0^2 = 0$. Ayirma 16. (B) 7 bu $16 - 9$: 0 ni sinash o‘rniga ikkinchi chet olingan.`, `Наибольший квадрат на конце, самом далёком от нуля: $(-4)^2 = 16$. Промежуток содержит 0, поэтому наименьший квадрат $0^2 = 0$. Разность 16. (B) 7 — это $16 - 9$: взяли другой конец вместо проверки 0.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`The average of six different positive integers is 12. What is the greatest possible value of the largest of them?`, `Oltita turli musbat butun sonning o‘rtachasi 12 ga teng. Ularning eng kattasining eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Среднее шести разных натуральных чисел равно 12. Каково наибольшее возможное значение самого большого из них?`),
      ch: [M('52'), M('57'), M('62'), M('66'), M('67')], a: 1,
      ex: T(`The total is $6 \\times 12 = 72$. The other five must be different positive integers, so at least $1 + 2 + 3 + 4 + 5 = 15$. That leaves $72 - 15 = 57$. (E) 67 makes the other five all equal to 1, which breaks "different"; (C) 62 uses only four other numbers.`, `Jami $6 \\times 12 = 72$. Qolgan beshtasi turli musbat butun sonlar bo‘lishi kerak, demak kamida $1 + 2 + 3 + 4 + 5 = 15$. Qoladi $72 - 15 = 57$. (E) 67 da qolgan beshtasi 1 ga teng qilingan, bu "turli" shartini buzadi; (C) 62 da faqat to‘rtta boshqa son olingan.`, `Сумма $6 \\times 12 = 72$. Остальные пять — разные натуральные числа, значит их сумма не меньше $1 + 2 + 3 + 4 + 5 = 15$. Остаётся $72 - 15 = 57$. (E) 67 делает остальные пять равными 1, что нарушает «разные»; (C) 62 берёт только четыре других числа.`) }),
    Q({ d: 'm', shape: 'maxmin', q: T(`If $x$ and $y$ are integers with $2 < x < 7$ and $3 < y < 9$, what is the greatest possible value of $x - y$?`, `Agar $x$ va $y$ butun sonlar bo‘lib, $2 < x < 7$ va $3 < y < 9$ bo‘lsa, $x - y$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Если $x$ и $y$ — целые числа, $2 < x < 7$ и $3 < y < 9$, каково наибольшее возможное значение $x - y$?`),
      ch: [M('2'), M('3'), M('4'), M('5'), M('10')], a: 0,
      ex: T(`Both signs are strict, so $x$ can be 3 to 6 and $y$ can be 4 to 8. Biggest $x$ minus smallest $y$: $6 - 4 = 2$. (C) 4 uses the excluded ends, $7 - 3$; (B) 3 uses only one of them.`, `Ikkala belgi ham qat’iy, shuning uchun $x$ 3 dan 6 gacha, $y$ 4 dan 8 gacha bo‘lishi mumkin. Eng katta $x$ minus eng kichik $y$: $6 - 4 = 2$. (C) 4 da chiqarib tashlangan chetlar olingan, $7 - 3$; (B) 3 da ulardan faqat bittasi olingan.`, `Оба знака строгие, поэтому $x$ может быть от 3 до 6, а $y$ от 4 до 8. Наибольшее $x$ минус наименьшее $y$: $6 - 4 = 2$. (C) 4 — взяли исключённые концы, $7 - 3$; (B) 3 — взяли один из них.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'must', q: T(`If $a > 5$ and $b < 3$, which of the following must be true?`, `Agar $a > 5$ va $b < 3$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $a > 5$ и $b < 3$, что из следующего обязательно верно?`),
      ch: [M('$a + b > 2$'), M('$a + b > 8$'), M('$a - b < 2$'), M('$a - b < 8$'), M('$a - b > 2$')], a: 4,
      ex: T(`The two signs point opposite ways, so turn one around: $b < 3$ means $-b > -3$. Now add: $a + (-b) > 5 - 3$, so $a - b > 2$. Test (A): $a = 6$, $b = -10$ gives $a + b = -4$, so (A) and (B) can fail. (C) and (D) fail for $a = 100$, $b = 0$.`, `Ikki belgi qarama-qarshi tomonga qaraydi, shuning uchun birini burib oling: $b < 3$ degani $-b > -3$. Endi qo‘shing: $a + (-b) > 5 - 3$, demak $a - b > 2$. (A) ni sinang: $a = 6$, $b = -10$ da $a + b = -4$, demak (A) va (B) bajarilmasligi mumkin. (C) va (D) $a = 100$, $b = 0$ da bajarilmaydi.`, `Знаки смотрят в разные стороны, поэтому разверните одно: $b < 3$ значит $-b > -3$. Теперь сложите: $a + (-b) > 5 - 3$, значит $a - b > 2$. Проверьте (A): при $a = 6$, $b = -10$ получаем $a + b = -4$, так что (A) и (B) могут не выполняться. (C) и (D) не выполняются при $a = 100$, $b = 0$.`) }),
    Q({ d: 'h', shape: 'maxmin', q: T(`Seven friends have 100 books in total. Each friend has a different number of books, and each has at least one. What is the greatest number of books that one friend could have?`, `Yetti do‘stda jami 100 ta kitob bor. Har bir do‘stdagi kitoblar soni har xil va har birida kamida bitta kitob bor. Bitta do‘stda eng ko‘pi bilan nechta kitob bo‘lishi mumkin?`, `У семи друзей всего 100 книг. У каждого разное число книг, и у каждого есть хотя бы одна. Какое наибольшее число книг может быть у одного друга?`),
      ch: [M('72'), M('79'), M('85'), M('93'), M('94')], a: 1,
      ex: T(`Make the other six as small as possible: different and at least 1, so 1, 2, 3, 4, 5 and 6, which add to 21. That leaves $100 - 21 = 79$. (E) 94 gives each of the other six one book, which breaks "different".`, `Qolgan oltitasini iloji boricha kichik qiling: har xil va kamida 1, demak 1, 2, 3, 4, 5 va 6, yig‘indisi 21. Qoladi $100 - 21 = 79$. (E) 94 da qolgan oltitaning har biriga bittadan kitob berilgan, bu "har xil" shartini buzadi.`, `Сделайте остальных шестерых как можно меньше: разные и не меньше 1, то есть 1, 2, 3, 4, 5 и 6, в сумме 21. Остаётся $100 - 21 = 79$. (E) 94 даёт каждому из шестерых по одной книге, что нарушает «разное число».`) }),
    Q({ d: 'h', shape: 'must', q: T(`If $-3 < x < 2$ and $-1 < y < 4$, which of the following could be the value of $xy$?`, `Agar $-3 < x < 2$ va $-1 < y < 4$ bo‘lsa, quyidagilardan qaysi biri $xy$ ning qiymati bo‘lishi mumkin?`, `Если $-3 < x < 2$ и $-1 < y < 4$, какое из следующих чисел может быть значением $xy$?`),
      ch: [M('$-13$'), M('$-12$'), M('7'), M('8'), M('9')], a: 2,
      ex: T(`The corners are $(-3)(-1) = 3$, $(-3)(4) = -12$, $2(-1) = -2$ and $2(4) = 8$. Because every sign is strict, $xy$ can get as close as you like to $-12$ and 8 but never reach them: $-12 < xy < 8$. Only 7 fits, for example $x = 1.9$ and $y = \\frac{7}{1.9} \\approx 3.68$, both inside their ranges. (B) $-12$ and (D) 8 are the ends that are shut out.`, `Burchaklar $(-3)(-1) = 3$, $(-3)(4) = -12$, $2(-1) = -2$ va $2(4) = 8$. Barcha belgilar qat’iy bo‘lgani uchun $xy$ $-12$ va 8 ga istalgancha yaqinlashishi mumkin, lekin ularga yetmaydi: $-12 < xy < 8$. Faqat 7 mos keladi, masalan $x = 1.9$, $y = \\frac{7}{1.9} \\approx 3.68$. (B) $-12$ va (D) 8 chiqarib tashlangan chetlar.`, `Углы: $(-3)(-1) = 3$, $(-3)(4) = -12$, $2(-1) = -2$ и $2(4) = 8$. Все знаки строгие, поэтому $xy$ может сколь угодно близко подойти к $-12$ и 8, но не достичь их: $-12 < xy < 8$. Подходит только 7, например $x = 1.9$, $y = \\frac{7}{1.9} \\approx 3.68$. (B) $-12$ и (D) 8 — исключённые концы.`) }),
    Q({ d: 'h', shape: 'maxmin', q: T(`If $a$ and $b$ are integers with $-4 \\le a \\le 2$ and $-3 \\le b \\le 5$, what is the greatest possible value of $a^2 - b^2$?`, `Agar $a$ va $b$ butun sonlar bo‘lib, $-4 \\le a \\le 2$ va $-3 \\le b \\le 5$ bo‘lsa, $a^2 - b^2$ ning eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Если $a$ и $b$ — целые числа, $-4 \\le a \\le 2$ и $-3 \\le b \\le 5$, каково наибольшее возможное значение $a^2 - b^2$?`),
      ch: [M('$-9$'), M('4'), M('7'), M('16'), M('41')], a: 3,
      ex: T(`Make $a^2$ as big as possible and $b^2$ as small as possible. The biggest $a^2$ is $(-4)^2 = 16$. The range of $b$ contains 0, so the smallest $b^2$ is 0. Then $16 - 0 = 16$. (C) 7 takes $b = -3$ instead of testing 0; (B) 4 uses $a = 2$; (E) 41 adds the squares.`, `$a^2$ ni iloji boricha katta, $b^2$ ni iloji boricha kichik qiling. Eng katta $a^2$ bu $(-4)^2 = 16$. $b$ oralig‘i 0 ni o‘z ichiga oladi, demak eng kichik $b^2$ 0 ga teng. Keyin $16 - 0 = 16$. (C) 7 da 0 ni sinash o‘rniga $b = -3$ olingan; (B) 4 da $a = 2$ olingan; (E) 41 da kvadratlar qo‘shilgan.`, `Сделайте $a^2$ как можно больше, а $b^2$ как можно меньше. Наибольшее $a^2$ равно $(-4)^2 = 16$. Промежуток для $b$ содержит 0, значит наименьшее $b^2$ равно 0. Тогда $16 - 0 = 16$. (C) 7 — взяли $b = -3$ вместо проверки 0; (B) 4 — взяли $a = 2$; (E) 41 — сложили квадраты.`) }),
  ],
  cards: [
    card(T(`Greatest possible $x - y$?`, `$x - y$ ning eng katta qiymati?`, `Наибольшее возможное $x - y$?`), T(`Biggest $x$ minus smallest $y$. For $xy$, multiply all four pairs of ends.`, `Eng katta $x$ minus eng kichik $y$. $xy$ uchun chetlarning to‘rttala juftligini ko‘paytiring.`, `Наибольшее $x$ минус наименьшее $y$. Для $xy$ перемножьте все четыре пары концов.`)),
    card(T(`Can you subtract two inequalities?`, `Ikki tengsizlikni ayirish mumkinmi?`, `Можно ли вычитать неравенства?`), T(`No. Flip one by multiplying by $-1$, then add them.`, `Yo‘q. Birini $-1$ ga ko‘paytirib burib oling, keyin qo‘shing.`, `Нет. Разверните одно умножением на $-1$, затем сложите.`)),
    card(T(`How do you maximise one item when the total is fixed?`, `Jami belgilangan bo‘lsa, bitta narsani qanday maksimal qilasiz?`, `Как сделать одну величину наибольшей при фиксированной сумме?`), T(`Make every other item as small as the rules allow (different, positive, integer), then subtract from the total.`, `Qolgan har birini shartlar ruxsat bergancha kichik qiling (turli, musbat, butun), keyin jamidan ayiring.`, `Сделайте все остальные как можно меньше, насколько позволяют условия (разные, положительные, целые), и вычтите из суммы.`)),
  ],
  next: T(`**All the Quant, chapter 16, Inequalities and Max/Min:** read Combining Inequalities: Add 'Em Up! and Maximizing and Minimizing, then do the whole chapter problem set. Unit 3 is then complete: take the Unit 3 timed set in Practice.`,
    `**All the Quant, 16-bob, Inequalities and Max/Min:** Combining Inequalities: Add 'Em Up! va Maximizing and Minimizing bo‘limlarini o‘qing, keyin bobning barcha mashqlarini bajaring. Shundan keyin 3-bo‘lim tugaydi: Practice bo‘limida 3-bo‘lim bo‘yicha vaqtli to‘plamni bajaring.`,
    `**All the Quant, глава 16, Inequalities and Max/Min:** прочитайте Combining Inequalities: Add 'Em Up! и Maximizing and Minimizing, затем решите все задачи главы. На этом раздел 3 закончен: пройдите в Practice набор на время по разделу 3.`),
};
