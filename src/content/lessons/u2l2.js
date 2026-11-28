import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u2l2', tags: ['lin'], atq: { ch: '11' }, og: { tags: ['lin'], diff: ['m', 'h'] },
  title: T(`Systems of equations and combos`, `Tenglamalar sistemasi va kombinatsiyalar`, `Системы уравнений и комбинации`),
  stand: T(
    `After this lesson you solve two equations with two unknowns by substitution or elimination, pick the faster method at a glance, and find a combination such as $x + y$ without finding $x$ and $y$.`,
    `Bu darsdan keyin ikki noma’lumli ikki tenglamani o‘rniga qo‘yish yoki yo‘qotish usuli bilan yechasiz, bir qarashda tezroq usulni tanlaysiz va $x$ bilan $y$ ni topmasdan $x + y$ kabi kombinatsiyani topasiz.`,
    `После этого урока вы решаете два уравнения с двумя неизвестными подстановкой или сложением, с первого взгляда выбираете более быстрый способ и находите комбинацию вроде $x + y$, не находя $x$ и $y$ по отдельности.`),
  blocks: [
    h(`Two unknowns need two equations`, `Ikki noma’lum ikki tenglamani talab qiladi`, `Двум неизвестным нужны два уравнения`),
    p(`One equation such as $x + y = 10$ has endless solutions: 1 and 9, 4 and 6, 2.5 and 7.5. A second, different equation such as $x - y = 2$ pins down a single pair: $x = 6$, $y = 4$. That pair of equations is called a **system**.

There are two ways to solve a system. Both end the same way: you turn two equations with two letters into one equation with one letter, which you already know how to solve.`,
      `$x + y = 10$ kabi bitta tenglamaning cheksiz yechimi bor: 1 va 9, 4 va 6, 2.5 va 7.5. $x - y = 2$ kabi ikkinchi, boshqacha tenglama bitta juftlikni aniqlaydi: $x = 6$, $y = 4$. Bunday tenglamalar juftligi **sistema** deyiladi.

Sistemani yechishning ikki usuli bor. Ikkalasi bir xil tugaydi: ikki harfli ikki tenglamani bir harfli bitta tenglamaga aylantirasiz, uni esa yechishni allaqachon bilasiz.`,
      `Одно уравнение вроде $x + y = 10$ имеет бесконечно много решений: 1 и 9, 4 и 6, 2.5 и 7.5. Второе, другое уравнение вроде $x - y = 2$ задаёт одну пару: $x = 6$, $y = 4$. Такая пара уравнений называется **системой**.

Есть два способа решить систему. Оба заканчиваются одинаково: два уравнения с двумя буквами превращаются в одно уравнение с одной буквой, которое вы уже умеете решать.`),
    why(`Each equation is one fact about the unknowns. Each unknown needs one fact to pin it down, so two unknowns need two separate facts. If the second equation is just the first one multiplied (such as $2x + 2y = 20$), it adds no new fact and the system still has endless solutions.`,
      `Har bir tenglama noma’lumlar haqida bitta fakt. Har bir noma’lumni aniqlash uchun bitta fakt kerak, demak ikki noma’lumga ikkita alohida fakt kerak. Agar ikkinchi tenglama shunchaki birinchisining ko‘paytirilgani bo‘lsa (masalan $2x + 2y = 20$), u yangi fakt qo‘shmaydi va sistemaning yechimlari hamon cheksiz.`,
      `Каждое уравнение — один факт о неизвестных. Чтобы найти одно неизвестное, нужен один факт, значит двум неизвестным нужны два разных факта. Если второе уравнение — просто первое, умноженное на число (например $2x + 2y = 20$), оно не добавляет нового факта, и решений по-прежнему бесконечно много.`),
    h(`Method 1: substitution`, `1-usul: o‘rniga qo‘yish`, `Способ 1: подстановка`),
    p(`Solve one equation for one letter, then put that expression into the **other** equation. Use it when one letter is already alone, or has no number in front of it.`,
      `Bitta tenglamadan bitta harfni ifodalang, keyin shu ifodani **boshqa** tenglamaga qo‘ying. Bir harf allaqachon yakka turganda yoki oldida son bo‘lmaganda shu usuldan foydalaning.`,
      `Выразите одну букву из одного уравнения и подставьте это выражение в **другое** уравнение. Пользуйтесь этим, когда буква уже стоит одна или перед ней нет числа.`),
    ex({ title: T(`Substitution`, `O‘rniga qo‘yish`, `Подстановка`),
      q: T(`If $x = 3y + 1$ and $2x + y = 23$, what is $x + y$?

(A) 3 (B) 10 (C) 13 (D) 16 (E) 23`, `Agar $x = 3y + 1$ va $2x + y = 23$ bo‘lsa, $x + y$ nechaga teng?

(A) 3 (B) 10 (C) 13 (D) 16 (E) 23`, `Если $x = 3y + 1$ и $2x + y = 23$, чему равно $x + y$?

(A) 3 (B) 10 (C) 13 (D) 16 (E) 23`),
      steps: [
        T(`**Substitute:** $x$ is already alone, so replace it in the second equation: $2(3y + 1) + y = 23$.`, `**O‘rniga qo‘ying:** $x$ allaqachon yakka, uni ikkinchi tenglamaga qo‘ying: $2(3y + 1) + y = 23$.`, `**Подставьте:** $x$ уже выражен, замените его во втором уравнении: $2(3y + 1) + y = 23$.`),
        T(`**Solve:** $7y + 2 = 23$, so $y = 3$. Then $x = 3(3) + 1 = 10$.`, `**Yeching:** $7y + 2 = 23$, demak $y = 3$. Keyin $x = 3(3) + 1 = 10$.`, `**Решите:** $7y + 2 = 23$, значит $y = 3$. Тогда $x = 3(3) + 1 = 10$.`),
      ],
      a: T(`**Answer: (C) 13.** (A) and (B) are $y$ and $x$ alone. The question asks for their sum.`, `**Javob: (C) 13.** (A) va (B) bu alohida $y$ va $x$. Savol ularning yig‘indisini so‘raydi.`, `**Ответ: (C) 13.** (A) и (B) — это $y$ и $x$ по отдельности. Спрашивают их сумму.`) }),
    h(`Method 2: elimination`, `2-usul: yo‘qotish`, `Способ 2: сложение (исключение)`),
    p(`Add or subtract the two equations so that one letter cancels out. If no letter cancels yet, first multiply one equation so that a pair of numbers in front of a letter match:
- $2x + 3y = 23$ and $2x - y = 3$: subtract to cancel $2x$.
- $5x + 2y = 24$ and $3x - y = 10$: multiply the second by 2 to get $-2y$, then add.

Use elimination when the numbers in front of a letter already match or are easy to match.`,
      `Ikki tenglamani qo‘shing yoki ayiring, shunda bitta harf yo‘qoladi. Agar hali hech bir harf yo‘qolmasa, avval bitta tenglamani shunday songa ko‘paytiringki, bir harf oldidagi sonlar mos kelsin:
- $2x + 3y = 23$ va $2x - y = 3$: $2x$ ni yo‘qotish uchun ayiring.
- $5x + 2y = 24$ va $3x - y = 10$: $-2y$ hosil qilish uchun ikkinchisini 2 ga ko‘paytiring, keyin qo‘shing.

Bir harf oldidagi sonlar allaqachon mos bo‘lsa yoki osongina moslashsa, yo‘qotish usulini tanlang.`,
      `Сложите или вычтите уравнения так, чтобы одна буква сократилась. Если пока ничего не сокращается, сначала умножьте одно уравнение, чтобы числа перед одной буквой совпали:
- $2x + 3y = 23$ и $2x - y = 3$: вычтите, чтобы убрать $2x$.
- $5x + 2y = 24$ и $3x - y = 10$: умножьте второе на 2, чтобы получить $-2y$, затем сложите.

Выбирайте сложение, когда числа перед буквой уже совпадают или их легко уравнять.`),
    ex({ title: T(`Elimination with a multiplier`, `Ko‘paytuvchi bilan yo‘qotish`, `Исключение с множителем`),
      q: T(`If $5x + 2y = 24$ and $3x - y = 10$, what is $y$?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`, `Agar $5x + 2y = 24$ va $3x - y = 10$ bo‘lsa, $y$ nechaga teng?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`, `Если $5x + 2y = 24$ и $3x - y = 10$, чему равно $y$?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`),
      steps: [
        T(`**Match a pair:** multiply the second equation by 2: $6x - 2y = 20$.`, `**Juftlikni moslang:** ikkinchi tenglamani 2 ga ko‘paytiring: $6x - 2y = 20$.`, `**Уравняйте пару:** умножьте второе уравнение на 2: $6x - 2y = 20$.`),
        T(`**Add:** $(5x + 2y) + (6x - 2y) = 24 + 20$, so $11x = 44$ and $x = 4$.`, `**Qo‘shing:** $(5x + 2y) + (6x - 2y) = 24 + 20$, demak $11x = 44$ va $x = 4$.`, `**Сложите:** $(5x + 2y) + (6x - 2y) = 24 + 20$, значит $11x = 44$ и $x = 4$.`),
        T(`**Back-substitute:** $3(4) - y = 10$, so $y = 2$.`, `**Qaytib qo‘ying:** $3(4) - y = 10$, demak $y = 2$.`, `**Подставьте обратно:** $3(4) - y = 10$, значит $y = 2$.`),
      ],
      a: T(`**Answer: (B) 2.** (D) 4 is $x$.`, `**Javob: (B) 2.** (D) 4 bu $x$.`, `**Ответ: (B) 2.** (D) 4 — это $x$.`) }),
    trap(`**Subtracting only part of an equation.** When you subtract $2x - y = 3$ from $2x + 3y = 23$, every term changes sign: $3y - (-y) = 4y$, not $2y$. Put the equation you subtract in parentheses before you start.`,
      `**Tenglamaning faqat bir qismini ayirish.** $2x + 3y = 23$ dan $2x - y = 3$ ni ayirganda har bir hadning ishorasi o‘zgaradi: $3y - (-y) = 4y$, $2y$ emas. Boshlashdan oldin ayiriladigan tenglamani qavsga oling.`,
      `**Вычитание только части уравнения.** Когда вы вычитаете $2x - y = 3$ из $2x + 3y = 23$, у каждого слагаемого меняется знак: $3y - (-y) = 4y$, а не $2y$. Перед вычитанием заключите вычитаемое уравнение в скобки.`),
    h(`Solving for the combo`, `Kombinatsiyani topish`, `Ищем комбинацию`),
    p(`Many GMAT questions do not ask for $x$ or $y$. They ask for a **combination** such as $x + y$, $x - y$ or $2a + b$. Before you solve anything, look for a way to build that combination directly:
- Asked for $x + y$ and the equations look like mirror images? **Add** them.
- Asked for $x - y$? Try **subtracting** them.
- Only one equation, such as $2a + 6b = 18$, and asked for $a + 3b$? **Divide** by 2: $a + 3b = 9$. You can never find $a$ or $b$ here, but you do not need to.`,
      `GMAT savollarining ko‘pi $x$ yoki $y$ ni so‘ramaydi. Ular $x + y$, $x - y$ yoki $2a + b$ kabi **kombinatsiyani** so‘raydi. Biror narsani yechishdan oldin shu kombinatsiyani to‘g‘ridan-to‘g‘ri hosil qilish yo‘lini qidiring:
- $x + y$ so‘ralgan va tenglamalar bir-birining ko‘zgudagi aksiga o‘xshaydimi? Ularni **qo‘shing**.
- $x - y$ so‘ralganmi? **Ayirib** ko‘ring.
- Faqat bitta tenglama bor, masalan $2a + 6b = 18$, va $a + 3b$ so‘ralganmi? 2 ga **bo‘ling**: $a + 3b = 9$. Bu yerda $a$ yoki $b$ ni hech qachon topib bo‘lmaydi, lekin bunga ehtiyoj ham yo‘q.`,
      `Многие вопросы GMAT спрашивают не $x$ или $y$, а **комбинацию**: $x + y$, $x - y$ или $2a + b$. Прежде чем что-то решать, поищите способ получить эту комбинацию напрямую:
- Спрашивают $x + y$, а уравнения выглядят как зеркальные? **Сложите** их.
- Спрашивают $x - y$? Попробуйте **вычесть**.
- Только одно уравнение, например $2a + 6b = 18$, а спрашивают $a + 3b$? **Разделите** на 2: $a + 3b = 9$. Найти $a$ или $b$ здесь невозможно, но и не нужно.`),
    f(T(`\\text{asked for } x + y \\Rightarrow \\text{add the equations} \\qquad \\text{asked for } x - y \\Rightarrow \\text{subtract them}`, `x + y \\text{ so‘ralsa} \\Rightarrow \\text{qo‘shing} \\qquad x - y \\text{ so‘ralsa} \\Rightarrow \\text{ayiring}`, `\\text{нужно } x + y \\Rightarrow \\text{сложите уравнения} \\qquad \\text{нужно } x - y \\Rightarrow \\text{вычтите}`),
      T(`The combo shortcut`, `Kombinatsiya yorlig‘i`, `Короткий путь к комбинации`)),
    ex({ title: T(`Add, don't solve`, `Yechmang, qo‘shing`, `Не решайте, сложите`),
      q: T(`If $4a + b = 19$ and $a + 4b = 16$, what is $a + b$?

(A) 1 (B) 3 (C) 4 (D) 7 (E) 35`, `Agar $4a + b = 19$ va $a + 4b = 16$ bo‘lsa, $a + b$ nechaga teng?

(A) 1 (B) 3 (C) 4 (D) 7 (E) 35`, `Если $4a + b = 19$ и $a + 4b = 16$, чему равно $a + b$?

(A) 1 (B) 3 (C) 4 (D) 7 (E) 35`),
      steps: [
        T(`**Spot the mirror:** the numbers 4 and 1 swap places, so adding gives equal amounts of $a$ and $b$.`, `**Ko‘zgu aksini ko‘ring:** 4 va 1 o‘rin almashgan, shuning uchun qo‘shsangiz $a$ va $b$ teng miqdorda chiqadi.`, `**Заметьте зеркальность:** числа 4 и 1 поменялись местами, поэтому сложение даст поровну $a$ и $b$.`),
        T(`**Add:** $5a + 5b = 35$. Divide by 5: $a + b = 7$.`, `**Qo‘shing:** $5a + 5b = 35$. 5 ga bo‘ling: $a + b = 7$.`, `**Сложите:** $5a + 5b = 35$. Разделите на 5: $a + b = 7$.`),
      ],
      a: T(`**Answer: (D) 7.** Two lines instead of a full solve. (E) 35 forgets to divide by 5, and (A) 1 is $a - b$.`, `**Javob: (D) 7.** To‘liq yechim o‘rniga ikki qator. (E) 35 da 5 ga bo‘lish unutilgan, (A) 1 esa $a - b$.`, `**Ответ: (D) 7.** Две строки вместо полного решения. (E) 35 — забыли разделить на 5, а (A) 1 — это $a - b$.`) }),
    h(`Word problems with two unknowns`, `Ikki noma’lumli matnli masalalar`, `Текстовые задачи с двумя неизвестными`),
    p(`When a story has two unknown amounts, give each its own letter and write **one equation per fact**. A classic: "Adult tickets cost \\$8 and child tickets \\$5. 40 tickets were sold for \\$275." Facts: $a + c = 40$ (count) and $8a + 5c = 275$ (money). Substitute $c = 40 - a$: $8a + 200 - 5a = 275$, so $a = 25$ and $c = 15$.`,
      `Masalada ikkita noma’lum miqdor bo‘lsa, har biriga alohida harf bering va **har bir fakt uchun bitta tenglama** yozing. Klassik misol: "Kattalar chiptasi 8 dollar, bolalar chiptasi 5 dollar. 40 ta chipta 275 dollarga sotildi." Faktlar: $a + c = 40$ (soni) va $8a + 5c = 275$ (pul). $c = 40 - a$ ni qo‘ying: $8a + 200 - 5a = 275$, demak $a = 25$ va $c = 15$.`,
      `Если в задаче две неизвестные величины, дайте каждой свою букву и напишите **по одному уравнению на каждый факт**. Классика: «Взрослый билет стоит 8 долларов, детский 5. Продано 40 билетов на 275 долларов». Факты: $a + c = 40$ (количество) и $8a + 5c = 275$ (деньги). Подставьте $c = 40 - a$: $8a + 200 - 5a = 275$, значит $a = 25$ и $c = 15$.`),
    tip(`Read the last line of the question **first**. If it asks for a combination, spend five seconds looking for an add, subtract or divide shortcut before you start a full solve. If it asks for one letter, choose the method that cancels the other letter fastest.`,
      `Savolning oxirgi qatorini **birinchi** o‘qing. Agar kombinatsiya so‘ralsa, to‘liq yechishdan oldin besh soniya qo‘shish, ayirish yoki bo‘lish yorlig‘ini qidiring. Agar bitta harf so‘ralsa, ikkinchi harfni eng tez yo‘qotadigan usulni tanlang.`,
      `Сначала прочитайте **последнюю** строку вопроса. Если спрашивают комбинацию, потратьте пять секунд на поиск короткого пути через сложение, вычитание или деление, прежде чем решать полностью. Если спрашивают одну букву, выберите способ, который быстрее всего убирает другую.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`If $y = 2x - 1$ and $3x + 2y = 19$, what is $x$?`, `Agar $y = 2x - 1$ va $3x + 2y = 19$ bo‘lsa, $x$ nechaga teng?`, `Если $y = 2x - 1$ и $3x + 2y = 19$, чему равно $x$?`),
      ch: [M('1'), M('2'), M('3'), M('5'), M('7')], a: 2,
      ex: T(`Substitute: $3x + 2(2x - 1) = 19$, so $7x - 2 = 19$ and $x = 3$. (D) 5 is $y$.`, `O‘rniga qo‘ying: $3x + 2(2x - 1) = 19$, demak $7x - 2 = 19$ va $x = 3$. (D) 5 bu $y$.`, `Подставьте: $3x + 2(2x - 1) = 19$, значит $7x - 2 = 19$ и $x = 3$. (D) 5 — это $y$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $2x + 3y = 23$ and $2x - y = 3$, what is $x$?`, `Agar $2x + 3y = 23$ va $2x - y = 3$ bo‘lsa, $x$ nechaga teng?`, `Если $2x + 3y = 23$ и $2x - y = 3$, чему равно $x$?`),
      ch: [M('2'), M('4'), M('5'), M('7'), M('10')], a: 1,
      ex: T(`Subtract: $3y - (-y) = 4y$ and $23 - 3 = 20$, so $y = 5$. Then $2x - 5 = 3$ and $x = 4$. (C) 5 is $y$.`, `Ayiring: $3y - (-y) = 4y$ va $23 - 3 = 20$, demak $y = 5$. Keyin $2x - 5 = 3$ va $x = 4$. (C) 5 bu $y$.`, `Вычтите: $3y - (-y) = 4y$ и $23 - 3 = 20$, значит $y = 5$. Тогда $2x - 5 = 3$ и $x = 4$. (C) 5 — это $y$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $3x + 2y = 17$ and $2x + 3y = 13$, what is $x + y$?`, `Agar $3x + 2y = 17$ va $2x + 3y = 13$ bo‘lsa, $x + y$ nechaga teng?`, `Если $3x + 2y = 17$ и $2x + 3y = 13$, чему равно $x + y$?`),
      ch: [M('1'), M('4'), M('5'), M('6'), M('30')], a: 3,
      ex: T(`Add the equations: $5x + 5y = 30$, so $x + y = 6$. (B) 4 is $x - y$ (subtract the equations), and (E) 30 forgets to divide by 5.`, `Tenglamalarni qo‘shing: $5x + 5y = 30$, demak $x + y = 6$. (B) 4 bu $x - y$ (tenglamalarni ayirsangiz), (E) 30 da esa 5 ga bo‘lish unutilgan.`, `Сложите уравнения: $5x + 5y = 30$, значит $x + y = 6$. (B) 4 — это $x - y$ (если вычесть уравнения), а (E) 30 — забыли разделить на 5.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $2a + 6b = 18$, what is the value of $a + 3b$?`, `Agar $2a + 6b = 18$ bo‘lsa, $a + 3b$ ning qiymati nechaga teng?`, `Если $2a + 6b = 18$, чему равно $a + 3b$?`),
      ch: [M('9'), M('12'), M('18'), M('27'), M('36')], a: 0,
      ex: T(`$a + 3b$ is exactly half of $2a + 6b$, so it is $18 \\div 2 = 9$. You cannot find $a$ or $b$, and you do not need to. (E) 36 multiplies by 2 instead of dividing.`, `$a + 3b$ aynan $2a + 6b$ ning yarmi, demak u $18 \\div 2 = 9$. $a$ yoki $b$ ni topib bo‘lmaydi, bunga ehtiyoj ham yo‘q. (E) 36 bo‘lish o‘rniga 2 ga ko‘paytiradi.`, `$a + 3b$ — ровно половина $2a + 6b$, значит это $18 \\div 2 = 9$. Найти $a$ или $b$ нельзя, и не нужно. (E) 36 умножает на 2 вместо деления.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Adult tickets cost \\$8 and child tickets cost \\$5. A cinema sold 40 tickets for a total of \\$275. How many child tickets were sold?`, `Kattalar chiptasi 8 dollar, bolalar chiptasi 5 dollar turadi. Kinoteatr jami 275 dollarga 40 ta chipta sotdi. Nechta bolalar chiptasi sotilgan?`, `Взрослый билет стоит 8 долларов, детский 5 долларов. Кинотеатр продал 40 билетов на 275 долларов. Сколько продано детских билетов?`),
      ch: [M('10'), M('15'), M('20'), M('25'), M('30')], a: 1,
      ex: T(`$a + c = 40$ and $8a + 5c = 275$. With $a = 40 - c$: $320 - 8c + 5c = 275$, so $3c = 45$ and $c = 15$. (D) 25 is the number of adult tickets.`, `$a + c = 40$ va $8a + 5c = 275$. $a = 40 - c$ bilan: $320 - 8c + 5c = 275$, demak $3c = 45$ va $c = 15$. (D) 25 bu kattalar chiptalari soni.`, `$a + c = 40$ и $8a + 5c = 275$. При $a = 40 - c$: $320 - 8c + 5c = 275$, значит $3c = 45$ и $c = 15$. (D) 25 — число взрослых билетов.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $3x + 2y = 16$ and $x - y = 2$, what is $xy$?`, `Agar $3x + 2y = 16$ va $x - y = 2$ bo‘lsa, $xy$ nechaga teng?`, `Если $3x + 2y = 16$ и $x - y = 2$, чему равно $xy$?`),
      ch: [M('2'), M('4'), M('6'), M('8'), M('12')], a: 3,
      ex: T(`Multiply the second equation by 2 and add: $5x = 20$, so $x = 4$ and $y = 2$. Then $xy = 8$. (C) 6 is $x + y$.`, `Ikkinchi tenglamani 2 ga ko‘paytirib qo‘shing: $5x = 20$, demak $x = 4$ va $y = 2$. Unda $xy = 8$. (C) 6 bu $x + y$.`, `Умножьте второе уравнение на 2 и сложите: $5x = 20$, значит $x = 4$ и $y = 2$. Тогда $xy = 8$. (C) 6 — это $x + y$.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'calc', q: T(`If $x + 2y = 11$ and $3x - 2y = 1$, what is $y$?`, `Agar $x + 2y = 11$ va $3x - 2y = 1$ bo‘lsa, $y$ nechaga teng?`, `Если $x + 2y = 11$ и $3x - 2y = 1$, чему равно $y$?`),
      ch: [M('1'), M('3'), M('4'), M('6'), M('12')], a: 2,
      ex: T(`Add: the $2y$ terms cancel and $4x = 12$, so $x = 3$. Then $3 + 2y = 11$ and $y = 4$. (B) 3 is $x$.`, `Qo‘shing: $2y$ hadlar yo‘qoladi va $4x = 12$, demak $x = 3$. Keyin $3 + 2y = 11$ va $y = 4$. (B) 3 bu $x$.`, `Сложите: слагаемые $2y$ сокращаются и $4x = 12$, значит $x = 3$. Тогда $3 + 2y = 11$ и $y = 4$. (B) 3 — это $x$.`) }),
    Q({ d: 'h', shape: 'word', q: T(`At a market, 2 kg of apples and 3 kg of pears cost \\$13, and 3 kg of apples and 2 kg of pears cost \\$12. What is the total price of 1 kg of apples and 1 kg of pears?`, `Bozorda 2 kg olma va 3 kg nok 13 dollar, 3 kg olma va 2 kg nok esa 12 dollar turadi. 1 kg olma va 1 kg nok birgalikda necha dollar turadi?`, `На рынке 2 кг яблок и 3 кг груш стоят 13 долларов, а 3 кг яблок и 2 кг груш стоят 12 долларов. Сколько вместе стоят 1 кг яблок и 1 кг груш?`),
      ch: [M('\\$5'), M('\\$10'), M('\\$12.50'), M('\\$13'), M('\\$25')], a: 0,
      ex: T(`Add the two purchases: 5 kg of apples and 5 kg of pears cost \\$25, so 1 kg of each costs \\$5. (E) \\$25 forgets to divide by 5. (For the record, apples are \\$2 and pears \\$3.)`, `Ikki xaridni qo‘shing: 5 kg olma va 5 kg nok 25 dollar, demak har biridan 1 kg 5 dollar. (E) 25 dollarda 5 ga bo‘lish unutilgan. (Aytgancha, olma 2 dollar, nok 3 dollar.)`, `Сложите две покупки: 5 кг яблок и 5 кг груш стоят 25 долларов, значит по 1 кг стоят 5 долларов. (E) 25 долларов — забыли разделить на 5. (Для справки: яблоки по 2 доллара, груши по 3.)`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $4x - 3y = 5$ and $2x + y = 15$, what is $x + y$?`, `Agar $4x - 3y = 5$ va $2x + y = 15$ bo‘lsa, $x + y$ nechaga teng?`, `Если $4x - 3y = 5$ и $2x + y = 15$, чему равно $x + y$?`),
      ch: [M('2'), M('5'), M('7.5'), M('9'), M('10')], a: 4,
      ex: T(`Multiply the second equation by 3: $6x + 3y = 45$. Add the first: $10x = 50$, so $x = 5$. Then $y = 15 - 10 = 5$ and $x + y = 10$. (B) 5 is $x$ or $y$ alone.`, `Ikkinchi tenglamani 3 ga ko‘paytiring: $6x + 3y = 45$. Birinchisini qo‘shing: $10x = 50$, demak $x = 5$. Keyin $y = 15 - 10 = 5$ va $x + y = 10$. (B) 5 bu alohida $x$ yoki $y$.`, `Умножьте второе уравнение на 3: $6x + 3y = 45$. Прибавьте первое: $10x = 50$, значит $x = 5$. Тогда $y = 15 - 10 = 5$ и $x + y = 10$. (B) 5 — это $x$ или $y$ по отдельности.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $\\dfrac{x}{y} = 3$ and $x + y = 20$, what is $x$?`, `Agar $\\dfrac{x}{y} = 3$ va $x + y = 20$ bo‘lsa, $x$ nechaga teng?`, `Если $\\dfrac{x}{y} = 3$ и $x + y = 20$, чему равно $x$?`),
      ch: [M('4'), M('5'), M('10'), M('12'), M('15')], a: 4,
      ex: T(`$\\frac{x}{y} = 3$ means $x = 3y$. Substitute: $3y + y = 20$, so $y = 5$ and $x = 15$. (B) 5 is $y$; it is also what you get if you flip the ratio to $y = 3x$.`, `$\\frac{x}{y} = 3$ degani $x = 3y$. O‘rniga qo‘ying: $3y + y = 20$, demak $y = 5$ va $x = 15$. (B) 5 bu $y$; nisbatni teskari $y = 3x$ deb olsangiz ham shu chiqadi.`, `$\\frac{x}{y} = 3$ означает $x = 3y$. Подставьте: $3y + y = 20$, значит $y = 5$ и $x = 15$. (B) 5 — это $y$; то же получится, если перевернуть отношение в $y = 3x$.`) }),
  ],
  cards: [
    card(T(`When do you use substitution?`, `O‘rniga qo‘yish usuli qachon qo‘llanadi?`, `Когда использовать подстановку?`), T(`When one letter is already alone or has no number in front of it.`, `Bir harf allaqachon yakka turganda yoki oldida son bo‘lmaganda.`, `Когда одна буква уже выражена или перед ней нет числа.`)),
    card(T(`When do you use elimination?`, `Yo‘qotish usuli qachon qo‘llanadi?`, `Когда использовать сложение (исключение)?`), T(`When the numbers in front of one letter match, or can be matched by multiplying one equation.`, `Bir harf oldidagi sonlar mos kelganda yoki bitta tenglamani ko‘paytirib moslash mumkin bo‘lganda.`, `Когда числа перед одной буквой совпадают или их можно уравнять, умножив одно уравнение.`)),
    card(T(`The question asks for $x + y$. First move?`, `Savol $x + y$ ni so‘rayapti. Birinchi qadam?`, `Спрашивают $x + y$. Первый шаг?`), T(`Try adding the equations (or dividing a single one) before solving for each letter.`, `Har bir harfni topishdan oldin tenglamalarni qo‘shib (yoki bittasini bo‘lib) ko‘ring.`, `Попробуйте сложить уравнения (или разделить одно) до того, как искать каждую букву.`)),
  ],
  next: T(`**All the Quant, chapter 11, Linear Equations and Absolute Value:** read Solving Two Equations (Substitution and Elimination) and Solving for the Combo. Absolute value is next.`,
    `**All the Quant, 11-bob, Linear Equations and Absolute Value:** ikki tenglamani yechish (Substitution va Elimination) va Solving for the Combo bo‘limlarini o‘qing. Keyingi dars modul haqida.`,
    `**All the Quant, глава 11, Linear Equations and Absolute Value:** прочитайте разделы о решении двух уравнений (Substitution и Elimination) и Solving for the Combo. Дальше модуль.`),
};
