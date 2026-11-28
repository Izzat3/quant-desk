import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l3', tags: ['ratio'], atq: { ch: '4' }, og: { tags: ['ratio'] },
  title: T(`Ratios and the unknown multiplier`, `Nisbatlar va noma’lum ko‘paytuvchi`, `Отношения и неизвестный множитель`),
  stand: T(
    `After this lesson you turn any ratio into real numbers with one letter, handle ratios that change, and join two ratios into one.`,
    `Bu darsdan keyin istalgan nisbatni bitta harf bilan haqiqiy sonlarga aylantirasiz, o‘zgaradigan nisbatlarni yechasiz va ikkita nisbatni bittaga birlashtirasiz.`,
    `После этого урока вы превращаете любое отношение в реальные числа с помощью одной буквы, решаете задачи с меняющимся отношением и объединяете два отношения в одно.`),
  blocks: [
    h(`What a ratio tells you`, `Nisbat nimani bildiradi`, `Что говорит отношение`),
    p(`A **ratio** compares the sizes of groups. "3 boys for every 5 girls" is the ratio boys : girls $= 3 : 5$, also written $\\frac{3}{5}$.

A ratio gives **relative** sizes, not actual counts. The class could have 3 boys and 5 girls, or 30 and 50. Always write **labels** next to a ratio (B : G = 3 : 5), because mixing up the order is an easy way to lose a point.

Ratios can be **part to part** (boys to girls, 3 : 5) or **part to whole** (boys to everyone, 3 : 8). From a part-to-part ratio, the whole is the sum of the parts.`,
      `**Nisbat** guruhlar kattaligini solishtiradi. "Har 5 qizga 3 o‘g‘il" bu o‘g‘illar : qizlar $= 3 : 5$ nisbati, $\\frac{3}{5}$ deb ham yoziladi.

Nisbat haqiqiy sonni emas, **nisbiy** kattalikni beradi. Sinfda 3 o‘g‘il va 5 qiz yoki 30 va 50 bo‘lishi mumkin. Nisbat yoniga har doim **belgilarni** yozing (O‘ : Q = 3 : 5), chunki tartibni chalkashtirish ball yo‘qotishning oson yo‘li.

Nisbat **qism va qism** (o‘g‘illar va qizlar, 3 : 5) yoki **qism va butun** (o‘g‘illar va hamma, 3 : 8) bo‘lishi mumkin. Qism-qism nisbatidan butun qismlar yig‘indisiga teng.`,
      `**Отношение** сравнивает размеры групп. «3 мальчика на каждые 5 девочек» — это отношение мальчики : девочки $= 3 : 5$, или $\\frac{3}{5}$.

Отношение даёт **относительные** размеры, а не количества. В классе может быть 3 мальчика и 5 девочек, а может 30 и 50. Всегда подписывайте отношение (М : Д = 3 : 5): перепутать порядок — лёгкий способ потерять балл.

Отношение бывает **часть к части** (мальчики к девочкам, 3 : 5) или **часть к целому** (мальчики ко всем, 3 : 8). Из отношения частей целое равно сумме частей.`),
    h(`The unknown multiplier`, `Noma’lum ko‘paytuvchi`, `Неизвестный множитель`),
    p(`Here is the one idea that solves most ratio questions. If B : G $= 3 : 5$, then for some positive number $x$:
$$B = 3x \\qquad G = 5x \\qquad \\text{Total} = 8x$$
Think of $x$ as the size of one **share**. Boys get 3 shares, girls get 5. Once you know any one real number, you find $x$, and then everything else.`,
      `Ko‘p nisbat savollarini yechadigan bitta g‘oya. Agar O‘ : Q $= 3 : 5$ bo‘lsa, qandaydir musbat $x$ son uchun:
$$\\text{O‘} = 3x \\qquad \\text{Q} = 5x \\qquad \\text{Jami} = 8x$$
$x$ ni bitta **ulush** kattaligi deb tasavvur qiling. O‘g‘illar 3 ulush, qizlar 5 ulush oladi. Bitta haqiqiy sonni bilsangiz, $x$ ni topasiz, keyin qolgan hammasini.`,
      `Вот одна идея, которая решает большинство задач на отношения. Если М : Д $= 3 : 5$, то для некоторого положительного числа $x$:
$$\\text{М} = 3x \\qquad \\text{Д} = 5x \\qquad \\text{Всего} = 8x$$
Считайте $x$ размером одной **доли**. Мальчикам 3 доли, девочкам 5. Зная любое одно реальное число, вы находите $x$, а затем всё остальное.`),
    f(T(`a : b \\;\\Rightarrow\\; ax \\text{ and } bx, \\quad \\text{total} = (a + b)x`, `a : b \\;\\Rightarrow\\; ax \\text{ va } bx, \\quad \\text{jami} = (a + b)x`, `a : b \\;\\Rightarrow\\; ax \\text{ и } bx, \\quad \\text{всего} = (a + b)x`),
      T(`The unknown multiplier`, `Noma’lum ko‘paytuvchi`, `Неизвестный множитель`)),
    why(`A ratio is a fraction in disguise. B : G $= 3 : 5$ means that out of every 8 children, 3 are boys, so boys are $\\frac{3}{8}$ of the class. The multiplier just counts how many groups of 8 there are.`,
      `Nisbat — niqoblangan kasr. O‘ : Q $= 3 : 5$ har 8 boladan 3 tasi o‘g‘il ekanini bildiradi, demak o‘g‘illar sinfning $\\frac{3}{8}$ qismi. Ko‘paytuvchi shunchaki 8 talik guruhlar sonini sanaydi.`,
      `Отношение — это замаскированная дробь. М : Д $= 3 : 5$ значит, что из каждых 8 детей 3 мальчика, то есть мальчики составляют $\\frac{3}{8}$ класса. Множитель просто считает, сколько таких групп по 8.`),
    ex({ title: T(`From ratio to counts`, `Nisbatdan sonlarga`, `От отношения к количествам`),
      q: T(`The ratio of cats to dogs at a shelter is 4 : 7. There are 33 animals, all cats or dogs. How many more dogs than cats are there?

(A) 3 (B) 7 (C) 9 (D) 12 (E) 21`, `Boshpanadagi mushuklar va itlar nisbati 4 : 7. Jami 33 ta hayvon bor, hammasi mushuk yoki it. Itlar mushuklardan nechta ko‘p?

(A) 3 (B) 7 (C) 9 (D) 12 (E) 21`, `В приюте кошки и собаки относятся как 4 : 7. Всего 33 животных, все — кошки или собаки. На сколько собак больше, чем кошек?

(A) 3 (B) 7 (C) 9 (D) 12 (E) 21`),
      steps: [
        T(`**Multiplier:** cats $= 4x$, dogs $= 7x$, total $= 11x = 33$, so $x = 3$.`, `**Ko‘paytuvchi:** mushuklar $= 4x$, itlar $= 7x$, jami $= 11x = 33$, demak $x = 3$.`, `**Множитель:** кошки $= 4x$, собаки $= 7x$, всего $= 11x = 33$, значит $x = 3$.`),
        T(`**Counts:** 12 cats and 21 dogs. The difference is $3x = 9$.`, `**Sonlar:** 12 mushuk va 21 it. Farq $3x = 9$.`, `**Количества:** 12 кошек и 21 собака. Разница $3x = 9$.`),
      ],
      a: T(`**Answer: (C) 9.** (A) is $7 - 4$, the difference in shares, not in animals.`, `**Javob: (C) 9.** (A) bu $7 - 4$, hayvonlar emas, ulushlar farqi.`, `**Ответ: (C) 9.** (A) это $7 - 4$, разница в долях, а не в животных.`) }),
    h(`When the numbers change`, `Sonlar o‘zgarganda`, `Когда числа меняются`),
    p(`If some items are added or removed, the ratio changes but the original multiplier does not. Write the original amounts with $x$, apply the change, and set up the new ratio as an equation.`,
      `Ba’zi narsalar qo‘shilsa yoki olinsa, nisbat o‘zgaradi, lekin dastlabki ko‘paytuvchi o‘zgarmaydi. Dastlabki miqdorlarni $x$ bilan yozing, o‘zgarishni qo‘llang va yangi nisbatni tenglama qilib tuzing.`,
      `Если что-то добавили или убрали, отношение меняется, а исходный множитель — нет. Запишите исходные количества через $x$, примените изменение и составьте уравнение для нового отношения.`),
    ex({ title: T(`A changing ratio`, `O‘zgaruvchi nisbat`, `Меняющееся отношение`),
      q: T(`The ratio of red to blue marbles in a jar is 2 : 3. After 10 red marbles are added, the ratio becomes 4 : 3. How many blue marbles are in the jar?

(A) 5 (B) 10 (C) 15 (D) 20 (E) 30`, `Bankadagi qizil va ko‘k sharchalar nisbati 2 : 3. 10 ta qizil sharcha qo‘shilgach, nisbat 4 : 3 bo‘ldi. Bankada nechta ko‘k sharcha bor?

(A) 5 (B) 10 (C) 15 (D) 20 (E) 30`, `В банке красные и синие шарики относятся как 2 : 3. После того как добавили 10 красных, отношение стало 4 : 3. Сколько в банке синих шариков?

(A) 5 (B) 10 (C) 15 (D) 20 (E) 30`),
      steps: [
        T(`**Before:** red $= 2x$, blue $= 3x$. **After:** red $= 2x + 10$, blue still $3x$.`, `**Oldin:** qizil $= 2x$, ko‘k $= 3x$. **Keyin:** qizil $= 2x + 10$, ko‘k hali ham $3x$.`, `**До:** красных $= 2x$, синих $= 3x$. **После:** красных $= 2x + 10$, синих по-прежнему $3x$.`),
        T(`**New ratio:** $\\frac{2x + 10}{3x} = \\frac{4}{3}$. Cross-multiply: $6x + 30 = 12x$, so $x = 5$.`, `**Yangi nisbat:** $\\frac{2x + 10}{3x} = \\frac{4}{3}$. Kesishgan ko‘paytiring: $6x + 30 = 12x$, demak $x = 5$.`, `**Новое отношение:** $\\frac{2x + 10}{3x} = \\frac{4}{3}$. Крест-накрест: $6x + 30 = 12x$, значит $x = 5$.`),
        T(`**Blue** $= 3x = 15$. Check: red goes from 10 to 20, and $20 : 15 = 4 : 3$.`, `**Ko‘k** $= 3x = 15$. Tekshiruv: qizil 10 dan 20 ga, va $20 : 15 = 4 : 3$.`, `**Синих** $= 3x = 15$. Проверка: красных было 10, стало 20, и $20 : 15 = 4 : 3$.`),
      ],
      a: T(`**Answer: (C) 15.** (A) is $x$ itself.`, `**Javob: (C) 15.** (A) bu $x$ ning o‘zi.`, `**Ответ: (C) 15.** (A) — это сам $x$.`) }),
    h(`Joining two ratios`, `Ikki nisbatni birlashtirish`, `Объединение двух отношений`),
    p(`If you know $a : b$ and $b : c$, you can build $a : b : c$, but only after the shared term $b$ has the same number in both. Scale each ratio so that $b$ matches.`,
      `$a : b$ va $b : c$ ni bilsangiz, $a : b : c$ ni tuzishingiz mumkin, lekin faqat umumiy had $b$ ikkalasida bir xil son bo‘lgandan keyin. Har bir nisbatni $b$ mos keladigan qilib kattalashtiring.`,
      `Зная $a : b$ и $b : c$, можно построить $a : b : c$, но только когда общий член $b$ в обоих выражен одним числом. Умножьте каждое отношение так, чтобы $b$ совпало.`),
    ex({ title: T(`Make a common term`, `Umumiy had yarating`, `Сделайте общий член`),
      q: T(`If $a : b = 2 : 3$ and $b : c = 4 : 5$, what is $a : c$?`, `Agar $a : b = 2 : 3$ va $b : c = 4 : 5$ bo‘lsa, $a : c$ nechaga teng?`, `Если $a : b = 2 : 3$ и $b : c = 4 : 5$, чему равно $a : c$?`),
      steps: [
        T(`**$b$ is 3 in one ratio and 4 in the other.** The smallest common multiple is 12.`, `**$b$ bir nisbatda 3, ikkinchisida 4.** Eng kichik umumiy karrali 12.`, `**$b$ в одном отношении 3, в другом 4.** Наименьшее общее кратное 12.`),
        T(`**Scale:** $a : b = 8 : 12$ and $b : c = 12 : 15$. Together, $a : b : c = 8 : 12 : 15$.`, `**Kattalashtiring:** $a : b = 8 : 12$ va $b : c = 12 : 15$. Birgalikda $a : b : c = 8 : 12 : 15$.`, `**Умножьте:** $a : b = 8 : 12$ и $b : c = 12 : 15$. Вместе $a : b : c = 8 : 12 : 15$.`),
      ],
      a: T(`**Answer: $a : c = 8 : 15$.** Multiplying the fractions works too: $\\frac{a}{b} \\times \\frac{b}{c} = \\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$.`, `**Javob: $a : c = 8 : 15$.** Kasrlarni ko‘paytirish ham ishlaydi: $\\frac{a}{b} \\times \\frac{b}{c} = \\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$.`, `**Ответ: $a : c = 8 : 15$.** Можно и перемножить дроби: $\\frac{a}{b} \\times \\frac{b}{c} = \\frac{2}{3} \\times \\frac{4}{5} = \\frac{8}{15}$.`) }),
    trap(`**Reading a ratio as a count**, or mixing part-to-part with part-to-whole. If boys : girls $= 3 : 5$, boys are $\\frac{3}{8}$ of the class, not $\\frac{3}{5}$. Both $\\frac{3}{5}$ and the raw share numbers usually appear among the wrong choices.`,
      `**Nisbatni son deb o‘qish** yoki qism-qismni qism-butun bilan chalkashtirish. Agar o‘g‘illar : qizlar $= 3 : 5$ bo‘lsa, o‘g‘illar sinfning $\\frac{3}{8}$ qismi, $\\frac{3}{5}$ emas. Odatda $\\frac{3}{5}$ ham, ulush sonlari ham noto‘g‘ri variantlar orasida bo‘ladi.`,
      `**Принять отношение за количество** или спутать «часть к части» с «частью к целому». Если мальчики : девочки $= 3 : 5$, мальчики составляют $\\frac{3}{8}$ класса, а не $\\frac{3}{5}$. И $\\frac{3}{5}$, и сами числа долей обычно стоят среди неверных вариантов.`),
    tip(`The moment you read a ratio, write two things on the noteboard: the labelled ratio (R : B = 2 : 3) and the multiplier version (R = 2x, B = 3x). That second line turns almost every ratio question into a one-variable equation.`,
      `Nisbatni o‘qishingiz bilan yozuv taxtasiga ikki narsani yozing: belgilangan nisbat (Q : K = 2 : 3) va ko‘paytuvchili ko‘rinish (Q = 2x, K = 3x). Shu ikkinchi qator deyarli har bir nisbat savolini bir noma’lumli tenglamaga aylantiradi.`,
      `Как только прочитали отношение, запишите на доске две вещи: подписанное отношение (К : С = 2 : 3) и версию с множителем (К = 2x, С = 3x). Вторая строка превращает почти любой вопрос на отношения в уравнение с одной переменной.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'word', q: T(`The ratio of boys to girls in a class is 3 : 5. What fraction of the class are boys?`, `Sinfdagi o‘g‘il va qizlar nisbati 3 : 5. Sinfning qancha qismi o‘g‘il bolalar?`, `Мальчики и девочки в классе относятся как 3 : 5. Какую часть класса составляют мальчики?`),
      ch: [M('$\\frac{1}{3}$'), M('$\\frac{3}{8}$'), M('$\\frac{2}{5}$'), M('$\\frac{3}{5}$'), M('$\\frac{5}{8}$')], a: 1,
      ex: T(`Boys $= 3x$, total $= 8x$, so boys are $\\frac{3}{8}$. (D) is boys to girls, not boys to the whole class.`, `O‘g‘illar $= 3x$, jami $= 8x$, demak o‘g‘illar $\\frac{3}{8}$. (D) o‘g‘illarning qizlarga nisbati, butun sinfga emas.`, `Мальчики $= 3x$, всего $= 8x$, значит мальчики — $\\frac{3}{8}$. (D) — отношение мальчиков к девочкам, а не ко всему классу.`) }),
    Q({ d: 'e', shape: 'word', q: T(`The ratio of cats to dogs at a shelter is 4 : 7, and there are 33 animals in total, all cats or dogs. How many dogs are there?`, `Boshpanadagi mushuklar va itlar nisbati 4 : 7, jami 33 ta hayvon bor, hammasi mushuk yoki it. Nechta it bor?`, `В приюте кошки и собаки относятся как 4 : 7, всего 33 животных, все — кошки или собаки. Сколько собак?`),
      ch: [M('7'), M('12'), M('14'), M('21'), M('28')], a: 3,
      ex: T(`$11x = 33$, so $x = 3$ and dogs $= 7x = 21$.`, `$11x = 33$, demak $x = 3$ va itlar $= 7x = 21$.`, `$11x = 33$, значит $x = 3$ и собак $= 7x = 21$.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`The ratio of $a$ to $b$ is 2 : 3. If $b = 18$, what is $a$?`, `$a$ ning $b$ ga nisbati 2 : 3. Agar $b = 18$ bo‘lsa, $a$ nechaga teng?`, `$a$ относится к $b$ как 2 : 3. Если $b = 18$, чему равно $a$?`),
      ch: [M('6'), M('9'), M('12'), M('27'), M('36')], a: 2,
      ex: T(`$b = 3x = 18$ gives $x = 6$, so $a = 2x = 12$. (D) mixes up the order: $\\frac{3}{2} \\times 18$.`, `$b = 3x = 18$ dan $x = 6$, demak $a = 2x = 12$. (D) tartibni chalkashtiradi: $\\frac{3}{2} \\times 18$.`, `$b = 3x = 18$ даёт $x = 6$, значит $a = 2x = 12$. (D) путает порядок: $\\frac{3}{2} \\times 18$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A bowl holds red and green apples in the ratio 5 : 3. After 8 red apples are eaten, the ratio becomes 1 : 1. How many green apples are in the bowl?`, `Idishda qizil va yashil olmalar 5 : 3 nisbatda. 8 ta qizil olma yeyilgach, nisbat 1 : 1 bo‘ldi. Idishda nechta yashil olma bor?`, `В вазе красные и зелёные яблоки в отношении 5 : 3. После того как съели 8 красных, отношение стало 1 : 1. Сколько в вазе зелёных яблок?`),
      ch: [M('12'), M('15'), M('16'), M('20'), M('24')], a: 0,
      ex: T(`Red $= 5x$, green $= 3x$. After: $5x - 8 = 3x$, so $x = 4$ and green $= 12$. Check: red goes from 20 to 12, equal to green.`, `Qizil $= 5x$, yashil $= 3x$. Keyin: $5x - 8 = 3x$, demak $x = 4$ va yashil $= 12$. Tekshiruv: qizil 20 dan 12 ga tushadi, yashilga teng.`, `Красных $= 5x$, зелёных $= 3x$. После: $5x - 8 = 3x$, значит $x = 4$ и зелёных $= 12$. Проверка: красных было 20, стало 12, столько же, сколько зелёных.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $a : b = 3 : 4$ and $b : c = 6 : 5$, what is $a : c$?`, `Agar $a : b = 3 : 4$ va $b : c = 6 : 5$ bo‘lsa, $a : c$ nechaga teng?`, `Если $a : b = 3 : 4$ и $b : c = 6 : 5$, чему равно $a : c$?`),
      ch: [M('1 : 2'), M('3 : 5'), M('4 : 5'), M('5 : 6'), M('9 : 10')], a: 4,
      ex: T(`Make $b$ equal to 12: $a : b = 9 : 12$ and $b : c = 12 : 10$. So $a : c = 9 : 10$. Or multiply: $\\frac{3}{4} \\times \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}$.`, `$b$ ni 12 ga tenglang: $a : b = 9 : 12$ va $b : c = 12 : 10$. Demak $a : c = 9 : 10$. Yoki ko‘paytiring: $\\frac{3}{4} \\times \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}$.`, `Сделайте $b$ равным 12: $a : b = 9 : 12$ и $b : c = 12 : 10$. Значит, $a : c = 9 : 10$. Или перемножьте: $\\frac{3}{4} \\times \\frac{6}{5} = \\frac{18}{20} = \\frac{9}{10}$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`At a meeting, the ratio of men to women is 7 : 4, and there are 21 more men than women. How many people are at the meeting?`, `Yig‘ilishda erkaklar va ayollar nisbati 7 : 4, erkaklar ayollardan 21 ta ko‘p. Yig‘ilishda necha kishi bor?`, `На собрании мужчины и женщины относятся как 7 : 4, мужчин на 21 больше, чем женщин. Сколько человек на собрании?`),
      ch: [M('55'), M('66'), M('77'), M('88'), M('99')], a: 2,
      ex: T(`The difference is $7x - 4x = 3x = 21$, so $x = 7$. Total $= 11x = 77$.`, `Farq $7x - 4x = 3x = 21$, demak $x = 7$. Jami $= 11x = 77$.`, `Разница $7x - 4x = 3x = 21$, значит $x = 7$. Всего $= 11x = 77$.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'word', q: T(`A recipe uses flour and sugar in the ratio 5 : 2. How many cups of sugar go with 15 cups of flour?`, `Retseptda un va shakar 5 : 2 nisbatda ishlatiladi. 15 stakan unga necha stakan shakar kerak?`, `В рецепте мука и сахар в отношении 5 : 2. Сколько стаканов сахара нужно на 15 стаканов муки?`),
      ch: [M('6'), M('7.5'), M('10'), M('12'), M('37.5')], a: 0,
      ex: T(`Flour $= 5x = 15$, so $x = 3$ and sugar $= 2x = 6$.`, `Un $= 5x = 15$, demak $x = 3$ va shakar $= 2x = 6$.`, `Мука $= 5x = 15$, значит $x = 3$ и сахар $= 2x = 6$.`) }),
    Q({ d: 'e', shape: 'word', q: T(`Each month, a person splits an income of \\$2,700 between savings and spending in the ratio 2 : 7. How much is saved each month?`, `Bir kishi har oy \\$2,700 daromadini jamg‘arma va xarajat o‘rtasida 2 : 7 nisbatda taqsimlaydi. Har oy qancha jamg‘aradi?`, `Каждый месяц человек делит доход \\$2,700 между сбережениями и тратами в отношении 2 : 7. Сколько он откладывает в месяц?`),
      ch: [M('\\$300'), M('\\$600'), M('\\$700'), M('\\$900'), M('\\$2,100')], a: 1,
      ex: T(`$9x = 2{,}700$, so $x = 300$ and savings $= 2x = 600$. (A) is one share.`, `$9x = 2{,}700$, demak $x = 300$ va jamg‘arma $= 2x = 600$. (A) bitta ulush.`, `$9x = 2{,}700$, значит $x = 300$ и сбережения $= 2x = 600$. (A) — одна доля.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $a : b : c = 2 : 3 : 5$ and $a + b + c = 70$, what is $c - a$?`, `Agar $a : b : c = 2 : 3 : 5$ va $a + b + c = 70$ bo‘lsa, $c - a$ nechaga teng?`, `Если $a : b : c = 2 : 3 : 5$ и $a + b + c = 70$, чему равно $c - a$?`),
      ch: [M('7'), M('14'), M('15'), M('21'), M('35')], a: 3,
      ex: T(`$10x = 70$, so $x = 7$. $c - a = 5x - 2x = 3x = 21$.`, `$10x = 70$, demak $x = 7$. $c - a = 5x - 2x = 3x = 21$.`, `$10x = 70$, значит $x = 7$. $c - a = 5x - 2x = 3x = 21$.`) }),
    Q({ d: 'h', shape: 'word', q: T(`At a school, the ratio of teachers to students is 1 : 12. After 6 more teachers are hired and the number of students stays the same, the ratio becomes 1 : 9. How many students are there?`, `Maktabda o‘qituvchilar va o‘quvchilar nisbati 1 : 12. Yana 6 ta o‘qituvchi ishga olingach va o‘quvchilar soni o‘zgarmagach, nisbat 1 : 9 bo‘ldi. Nechta o‘quvchi bor?`, `В школе учителя и ученики относятся как 1 : 12. После того как наняли ещё 6 учителей, а число учеников не изменилось, отношение стало 1 : 9. Сколько учеников?`),
      ch: [M('108'), M('144'), M('162'), M('198'), M('216')], a: 4,
      ex: T(`Teachers $= x$, students $= 12x$. After: $\\frac{x + 6}{12x} = \\frac{1}{9}$, so $9x + 54 = 12x$ and $x = 18$. Students $= 12 \\times 18 = 216$. Check: $24 : 216 = 1 : 9$.`, `O‘qituvchilar $= x$, o‘quvchilar $= 12x$. Keyin: $\\frac{x + 6}{12x} = \\frac{1}{9}$, demak $9x + 54 = 12x$ va $x = 18$. O‘quvchilar $= 12 \\times 18 = 216$. Tekshiruv: $24 : 216 = 1 : 9$.`, `Учителей $= x$, учеников $= 12x$. После: $\\frac{x + 6}{12x} = \\frac{1}{9}$, значит $9x + 54 = 12x$ и $x = 18$. Учеников $= 12 \\times 18 = 216$. Проверка: $24 : 216 = 1 : 9$.`) }),
  ],
  cards: [
    card(T(`The unknown multiplier?`, `Noma’lum ko‘paytuvchi?`, `Неизвестный множитель?`), T(`If $a : b$ is the ratio, the amounts are $ax$ and $bx$, and the total is $(a + b)x$.`, `Nisbat $a : b$ bo‘lsa, miqdorlar $ax$ va $bx$, jami $(a + b)x$.`, `Если отношение $a : b$, то количества равны $ax$ и $bx$, а всего $(a + b)x$.`)),
    card(T(`Boys : girls = 3 : 5. Boys as a fraction of the class?`, `O‘g‘illar : qizlar = 3 : 5. O‘g‘illar sinfning qancha qismi?`, `Мальчики : девочки = 3 : 5. Какая доля класса — мальчики?`), M(`$\\frac{3}{8}$`)),
    card(T(`How do you join $a : b$ and $b : c$?`, `$a : b$ va $b : c$ qanday birlashtiriladi?`, `Как объединить $a : b$ и $b : c$?`), T(`Scale both so that $b$ is the same number, usually the least common multiple of its two values.`, `Ikkalasini $b$ bir xil son bo‘ladigan qilib kattalashtiring, odatda uning ikki qiymatining eng kichik umumiy karralisi.`, `Умножьте оба так, чтобы $b$ стало одним числом, обычно наименьшим общим кратным двух его значений.`)),
  ],
  next: T(`**All the Quant, chapter 4, Fractions and Ratios**, the ratio sections: Ratio Labels, The Unknown Multiplier and Multiple Ratios: Make a Common Term. Then finish the chapter problem set.`,
    `**All the Quant, 4-bob, Fractions and Ratios**, nisbat bo‘limlari: Ratio Labels, The Unknown Multiplier va Multiple Ratios: Make a Common Term. Keyin bob mashqlarini tugating.`,
    `**All the Quant, глава 4, Fractions and Ratios**, разделы об отношениях: Ratio Labels, The Unknown Multiplier и Multiple Ratios: Make a Common Term. Затем закончите задачи главы.`),
};
