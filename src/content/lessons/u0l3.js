import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u0l3', tags: ['strat'], atq: { ch: '7' }, og: { tags: ['word'], diff: ['m', 'h'] },
  title: T(`Smart numbers, test cases, working backwards`, `Qulay sonlar, sinov holatlari, orqadan yechish`, `Удобные числа, проверка случаев, решение с конца`),
  stand: T(
    `After this lesson you have three ways around messy algebra, and you know which one each question calls for.`,
    `Bu darsdan keyin chalkash algebrani chetlab o‘tishning uchta usulini bilasiz va qaysi savolga qaysi biri mosligini ajrata olasiz.`,
    `После этого урока у вас будет три способа обойти запутанную алгебру, и вы будете понимать, какой из них нужен в каждом вопросе.`),
  blocks: [
    h(`Three ways around algebra`, `Algebrani chetlab o‘tishning uch yo‘li`, `Три способа обойти алгебру`),
    p(`Algebra always works, but it is not always the fastest or the safest route. Many GMAT questions are easier with **real numbers**. There are three strategies:
- **Smart numbers (SN):** you choose values for unknowns, then test the choices.
- **Test cases (TC):** you try several allowed numbers to see what *must* or *could* be true.
- **Work backwards (WB):** you plug the answer choices into the question.

Each one fits a different kind of question. Learn the signal for each, and you will spend less time stuck.`,
      `Algebra har doim ishlaydi, lekin har doim eng tez yoki eng xavfsiz yo‘l emas. Ko‘p GMAT savollari **haqiqiy sonlar** bilan osonroq. Uchta strategiya bor:
- **Qulay sonlar (Smart numbers, SN):** noma’lumlarga qiymat tanlaysiz, keyin variantlarni tekshirasiz.
- **Sinov holatlari (Test cases, TC):** nima *albatta* yoki *bo‘lishi mumkin* ekanini ko‘rish uchun ruxsat etilgan bir nechta sonni sinab ko‘rasiz.
- **Orqadan yechish (Work backwards, WB):** javob variantlarini savolga qo‘yib ko‘rasiz.

Har biri boshqa turdagi savolga mos. Har birining belgisini o‘rganing, shunda kamroq vaqt qotib qolasiz.`,
      `Алгебра работает всегда, но не всегда это самый быстрый или надёжный путь. Многие вопросы GMAT проще решать на **реальных числах**. Есть три стратегии:
- **Удобные числа (Smart numbers, SN):** вы выбираете значения неизвестных и проверяете варианты.
- **Проверка случаев (Test cases, TC):** вы пробуете несколько допустимых чисел, чтобы понять, что *обязательно* или *может быть* верно.
- **Решение с конца (Work backwards, WB):** вы подставляете варианты ответа в условие.

Каждая подходит своему типу вопросов. Выучите сигнал для каждой, и вы реже будете застревать.`),
    h(`Smart numbers`, `Qulay sonlar`, `Удобные числа`),
    p(`**Signal:** the answer choices contain **variables** (like $\\frac{60xz}{y}$), or the question talks about percents or fractions of an amount it never gives.

**Method:**
1. Pick easy values for the unknowns. For percents, start with **100**. For fractions, use a number all the denominators divide into. Avoid 0 and 1, and avoid numbers already in the problem.
2. Work out the answer to the question with your numbers. Box it on the noteboard: this is your **target**.
3. Put the same values into **every** choice. The choice that hits the target is correct. If two choices hit it, pick new numbers and test only those two.`,
      `**Belgi:** javob variantlarida **o‘zgaruvchilar** bor (masalan $\\frac{60xz}{y}$), yoki savol berilmagan miqdorning foizi yoki kasri haqida.

**Usul:**
1. Noma’lumlarga oson qiymat tanlang. Foizlar uchun **100** dan boshlang. Kasrlar uchun barcha maxrajlarga bo‘linadigan son oling. 0 va 1 dan, shuningdek masalada bor sonlardan qoching.
2. Sizning sonlaringiz bilan savol javobini toping. Uni yozuv taxtasida ramkaga oling: bu sizning **nishoningiz**.
3. Shu qiymatlarni **har bir** variantga qo‘ying. Nishonga tushgan variant to‘g‘ri. Ikkita variant tushsa, yangi sonlar tanlab, faqat o‘sha ikkitasini tekshiring.`,
      `**Сигнал:** в вариантах ответа есть **переменные** (например, $\\frac{60xz}{y}$), или в вопросе говорится о процентах или долях величины, которая не дана.

**Метод:**
1. Выберите удобные значения неизвестных. Для процентов начинайте со **100**. Для дробей берите число, которое делится на все знаменатели. Избегайте 0 и 1, а также чисел, которые уже есть в задаче.
2. Найдите ответ на вопрос со своими числами. Обведите его на доске: это ваша **цель**.
3. Подставьте те же значения в **каждый** вариант. Вариант, совпавший с целью, верный. Если совпали два, выберите новые числа и проверьте только эти два.`),
    why(`A correct formula is true for **every** allowed value of its letters. So it must be true for the values you picked. A wrong formula can match by accident for one choice of numbers, which is why you check all five choices and avoid 0 and 1: multiplying by 1 or adding 0 hides differences between formulas.`,
      `To‘g‘ri formula harflarning **har qanday** ruxsat etilgan qiymati uchun to‘g‘ri. Demak u siz tanlagan qiymatlar uchun ham to‘g‘ri bo‘lishi shart. Noto‘g‘ri formula bitta sonlar to‘plamida tasodifan mos kelishi mumkin, shuning uchun beshala variantni tekshirasiz va 0 bilan 1 dan qochasiz: 1 ga ko‘paytirish yoki 0 qo‘shish formulalar orasidagi farqni yashiradi.`,
      `Верная формула верна при **любых** допустимых значениях букв. Значит, она верна и при выбранных вами значениях. Неверная формула может случайно совпасть при одном наборе чисел, поэтому проверяйте все пять вариантов и избегайте 0 и 1: умножение на 1 и прибавление 0 скрывают разницу между формулами.`),
    ex({ title: T(`Variables in the choices`, `Variantlarda o‘zgaruvchilar`, `Переменные в вариантах`),
      q: T(`A machine makes $x$ widgets every $y$ minutes. At this rate, how many widgets does it make in $z$ hours?

(A) $\\frac{xz}{60y}$ (B) $\\frac{60xz}{y}$ (C) $\\frac{60yz}{x}$ (D) $\\frac{xyz}{60}$ (E) $\\frac{60x}{yz}$`, `Mashina har $y$ daqiqada $x$ ta detal ishlab chiqaradi. Shu tezlikda $z$ soatda nechta detal ishlab chiqaradi?

(A) $\\frac{xz}{60y}$ (B) $\\frac{60xz}{y}$ (C) $\\frac{60yz}{x}$ (D) $\\frac{xyz}{60}$ (E) $\\frac{60x}{yz}$`, `Станок делает $x$ деталей каждые $y$ минут. Сколько деталей он сделает за $z$ часов при той же скорости?

(A) $\\frac{xz}{60y}$ (B) $\\frac{60xz}{y}$ (C) $\\frac{60yz}{x}$ (D) $\\frac{xyz}{60}$ (E) $\\frac{60x}{yz}$`),
      steps: [
        T(`**Pick numbers:** $x = 2$, $y = 3$, $z = 2$. We avoid $z = 1$ on purpose: with it, (B) and (E) would give the same value.`, `**Son tanlang:** $x = 2$, $y = 3$, $z = 2$. $z = 1$ dan ataylab qochamiz: unda (B) va (E) bir xil qiymat berardi.`, `**Выберите числа:** $x = 2$, $y = 3$, $z = 2$. $z = 1$ избегаем специально: при нём (B) и (E) дали бы одно и то же.`),
        T(`**Target:** 2 widgets every 3 minutes. Two hours is 120 minutes, which is 40 blocks of 3 minutes, so $40 \\times 2 = 80$ widgets.`, `**Nishon:** har 3 daqiqada 2 ta detal. Ikki soat 120 daqiqa, ya’ni 3 daqiqalik 40 ta bo‘lak, demak $40 \\times 2 = 80$ ta detal.`, `**Цель:** 2 детали каждые 3 минуты. Два часа это 120 минут, то есть 40 отрезков по 3 минуты, значит $40 \\times 2 = 80$ деталей.`),
        T(`**Test all five:** (A) $\\frac{4}{180}$, (B) $\\frac{240}{3} = 80$, (C) $\\frac{360}{2} = 180$, (D) $\\frac{12}{60}$, (E) $\\frac{120}{6} = 20$. Only (B) hits 80.`, `**Beshtasini tekshiring:** (A) $\\frac{4}{180}$, (B) $\\frac{240}{3} = 80$, (C) $\\frac{360}{2} = 180$, (D) $\\frac{12}{60}$, (E) $\\frac{120}{6} = 20$. Faqat (B) 80 ga tushadi.`, `**Проверьте все пять:** (A) $\\frac{4}{180}$, (B) $\\frac{240}{3} = 80$, (C) $\\frac{360}{2} = 180$, (D) $\\frac{12}{60}$, (E) $\\frac{120}{6} = 20$. Только (B) даёт 80.`),
      ],
      a: T(`**Answer: (B).**`, `**Javob: (B).**`, `**Ответ: (B).**`) }),
    ex({ title: T(`Percents of an unknown price`, `Noma’lum narxning foizlari`, `Проценты от неизвестной цены`),
      q: T(`A coat costs $d$ dollars. It is discounted by 20%, and then the sale price is reduced by another 25%. What is the final price?

(A) $0.45d$ (B) $0.55d$ (C) $0.6d$ (D) $0.65d$ (E) $0.8d$`, `Palto $d$ dollar turadi. Unga 20% chegirma qilindi, keyin chegirmali narx yana 25% ga kamaytirildi. Yakuniy narx qancha?

(A) $0.45d$ (B) $0.55d$ (C) $0.6d$ (D) $0.65d$ (E) $0.8d$`, `Пальто стоит $d$ долларов. Его уценили на 20%, а затем цену со скидкой снизили ещё на 25%. Какова итоговая цена?

(A) $0.45d$ (B) $0.55d$ (C) $0.6d$ (D) $0.65d$ (E) $0.8d$`),
      steps: [
        T(`**Pick** $d = 100$. A 20% discount gives 80. Then 25% of 80 is 20, so the final price is 60.`, `$d = 100$ **tanlang**. 20% chegirma 80 beradi. Keyin 80 ning 25% i 20, demak yakuniy narx 60.`, `**Возьмите** $d = 100$. Скидка 20% даёт 80. Затем 25% от 80 это 20, итоговая цена 60.`),
        T(`**Test:** with $d = 100$ the choices are 45, 55, 60, 65, 80. Only (C) gives 60. (B) is the trap: $20\\% + 25\\% = 45\\%$ off, but the second discount was taken from a smaller price.`, `**Tekshiring:** $d = 100$ da variantlar 45, 55, 60, 65, 80. Faqat (C) 60 beradi. (B) tuzoq: $20\\% + 25\\% = 45\\%$ chegirma, lekin ikkinchi chegirma kichikroq narxdan olingan.`, `**Проверка:** при $d = 100$ варианты равны 45, 55, 60, 65, 80. Только (C) даёт 60. (B) ловушка: $20\\% + 25\\% = 45\\%$ скидки, но вторая скидка считалась от меньшей цены.`),
      ],
      a: T(`**Answer: (C) $0.6d$.**`, `**Javob: (C) $0.6d$.**`, `**Ответ: (C) $0.6d$.**`) }),
    h(`Test cases`, `Sinov holatlari`, `Проверка случаев`),
    p(`**Signal:** the question asks what **must be true** or **could be true**, or it is about properties of numbers (odd, even, positive, negative, integer).

**Method:** try allowed numbers of **different kinds**: positive and negative, zero, a fraction, odd and even. For a *must be true* question, one number that breaks a choice eliminates it. Keep testing until one choice is left.`,
      `**Belgi:** savol nima **albatta to‘g‘ri** yoki nima **to‘g‘ri bo‘lishi mumkin** ekanini so‘raydi, yoki sonlarning xossalari haqida (toq, juft, musbat, manfiy, butun).

**Usul:** **har xil turdagi** ruxsat etilgan sonlarni sinang: musbat va manfiy, nol, kasr, toq va juft. *Albatta to‘g‘ri* savolida variantni buzadigan bitta son uni chiqarib tashlaydi. Bitta variant qolguncha sinashda davom eting.`,
      `**Сигнал:** вопрос спрашивает, что **обязательно верно** или что **может быть верно**, или речь о свойствах чисел (чётные, нечётные, положительные, отрицательные, целые).

**Метод:** пробуйте допустимые числа **разных видов**: положительные и отрицательные, ноль, дробь, чётные и нечётные. В вопросе *обязательно верно* одно число, которое ломает вариант, исключает его. Проверяйте, пока не останется один вариант.`),
    ex({ title: T(`What must be even?`, `Nima albatta juft?`, `Что обязательно чётно?`),
      q: T(`If $n$ is an odd integer, which of the following must be even?

(A) $n + 2$ (B) $3n$ (C) $n^2$ (D) $2n + 1$ (E) $n + 3$`, `Agar $n$ toq butun son bo‘lsa, quyidagilardan qaysi biri albatta juft?

(A) $n + 2$ (B) $3n$ (C) $n^2$ (D) $2n + 1$ (E) $n + 3$`, `Если $n$ нечётное целое число, какое из выражений обязательно чётное?

(A) $n + 2$ (B) $3n$ (C) $n^2$ (D) $2n + 1$ (E) $n + 3$`),
      steps: [
        T(`**Test** $n = 1$: the choices give 3, 3, 1, 3, 4. Only (E) is even, so (A) to (D) are out.`, `$n = 1$ ni **sinang**: variantlar 3, 3, 1, 3, 4 beradi. Faqat (E) juft, demak (A)–(D) chiqib ketadi.`, `**Проверьте** $n = 1$: варианты дают 3, 3, 1, 3, 4. Чётное только (E), значит (A)–(D) отпадают.`),
        T(`**Confirm** with $n = -3$: $n + 3 = 0$, which is even. Odd plus odd is always even.`, `$n = -3$ bilan **tasdiqlang**: $n + 3 = 0$, bu juft. Toq qo‘shuv toq har doim juft.`, `**Подтвердите** при $n = -3$: $n + 3 = 0$, это чётное число. Нечётное плюс нечётное всегда чётно.`),
      ],
      a: T(`**Answer: (E).**`, `**Javob: (E).**`, `**Ответ: (E).**`) }),
    h(`Work backwards`, `Orqadan yechish`, `Решение с конца`),
    p(`**Signal:** the choices are plain numbers, the question asks for one value, and checking a value is easier than setting up the equation.

**Method:** choices are listed in increasing order, so start with the **middle one, (C)**. Put it into the story. If the result is too big, the answer is smaller: try (B). If it is too small, try (D). You need at most three tries.`,
      `**Belgi:** variantlar oddiy sonlar, savol bitta qiymatni so‘raydi va qiymatni tekshirish tenglama tuzishdan osonroq.

**Usul:** variantlar o‘sish tartibida yoziladi, shuning uchun **o‘rtadagisidan, (C) dan** boshlang. Uni masalaga qo‘ying. Natija juda katta bo‘lsa, javob kichikroq: (B) ni sinang. Juda kichik bo‘lsa, (D) ni sinang. Ko‘pi bilan uch marta sinash kerak.`,
      `**Сигнал:** варианты — обычные числа, вопрос спрашивает одно значение, и проверить значение проще, чем составить уравнение.

**Метод:** варианты идут по возрастанию, поэтому начинайте со **среднего, (C)**. Подставьте его в условие. Если результат слишком большой, ответ меньше: пробуйте (B). Если слишком маленький, пробуйте (D). Нужно не больше трёх попыток.`),
    ex({ title: T(`Plug in the choices`, `Variantlarni qo‘yib ko‘ring`, `Подставьте варианты`),
      q: T(`When a number is tripled and then decreased by 8, the result is 12 more than the number. What is the number?

(A) 4 (B) 6 (C) 8 (D) 10 (E) 12`, `Son uch baravar oshirilib, keyin 8 ga kamaytirilsa, natija shu sondan 12 ta ko‘p bo‘ladi. Bu qaysi son?

(A) 4 (B) 6 (C) 8 (D) 10 (E) 12`, `Если число утроить и уменьшить на 8, получится на 12 больше, чем само число. Что это за число?

(A) 4 (B) 6 (C) 8 (D) 10 (E) 12`),
      steps: [
        T(`**Try (C) 8:** $3 \\times 8 - 8 = 16$, but $8 + 12 = 20$. The left side is too small.`, `**(C) 8 ni sinang:** $3 \\times 8 - 8 = 16$, lekin $8 + 12 = 20$. Chap tomon juda kichik.`, `**Пробуем (C) 8:** $3 \\times 8 - 8 = 16$, а $8 + 12 = 20$. Левая часть слишком мала.`),
        T(`**Go bigger, (D) 10:** $3 \\times 10 - 8 = 22$ and $10 + 12 = 22$. They match.`, `**Kattaroqqa o‘ting, (D) 10:** $3 \\times 10 - 8 = 22$ va $10 + 12 = 22$. Teng.`, `**Берём больше, (D) 10:** $3 \\times 10 - 8 = 22$ и $10 + 12 = 22$. Совпало.`),
      ],
      a: T(`**Answer: (D) 10.** Algebra gives the same: $3n - 8 = n + 12$, so $n = 10$.`, `**Javob: (D) 10.** Algebra ham shuni beradi: $3n - 8 = n + 12$, demak $n = 10$.`, `**Ответ: (D) 10.** Алгебра даёт то же: $3n - 8 = n + 12$, значит $n = 10$.`) }),
    f(T(`\\text{Variables in choices} \\to \\text{SN} \\quad \\text{Must/could be true} \\to \\text{TC} \\quad \\text{Numbers in choices} \\to \\text{WB}`, `\\text{Variantda harf} \\to \\text{SN} \\quad \\text{Albatta/mumkin} \\to \\text{TC} \\quad \\text{Variantda son} \\to \\text{WB}`, `\\text{Буквы в вариантах} \\to \\text{SN} \\quad \\text{Обязательно/может} \\to \\text{TC} \\quad \\text{Числа в вариантах} \\to \\text{WB}`),
      T(`Which strategy, at a glance`, `Bir qarashda qaysi strategiya`, `Какая стратегия, с одного взгляда`)),
    trap(`**Stopping at the first match.** With smart numbers, a wrong choice can hit your target by coincidence. Always test all five choices. Also make sure your numbers obey the problem: if it says $x > 1$ or "$n$ is odd", picking 0 or 2 proves nothing.`,
      `**Birinchi moslikda to‘xtash.** Qulay sonlarda noto‘g‘ri variant ham tasodifan nishonga tushishi mumkin. Har doim beshala variantni tekshiring. Sonlaringiz shartga bo‘ysunishini ham tekshiring: agar $x > 1$ yoki "$n$ toq" deyilgan bo‘lsa, 0 yoki 2 ni tanlash hech narsani isbotlamaydi.`,
      `**Остановиться на первом совпадении.** В удобных числах неверный вариант может случайно попасть в цель. Всегда проверяйте все пять. И следите, чтобы числа подчинялись условию: если сказано $x > 1$ или «$n$ нечётное», выбор 0 или 2 ничего не доказывает.`),
    tip(`On the noteboard, write your chosen values in one line (x = 2, y = 3, z = 2), box the target, then list A to E with a value next to each. If you are interrupted by a doubt, the table shows exactly where you were.`,
      `Yozuv taxtasida tanlagan qiymatlaringizni bir qatorga yozing (x = 2, y = 3, z = 2), nishonni ramkaga oling, keyin A dan E gacha har birining yoniga qiymatini yozing. Shubha tug‘ilib, chalg‘isangiz, jadval qayerda to‘xtaganingizni aniq ko‘rsatadi.`,
      `На доске запишите выбранные значения в одну строку (x = 2, y = 3, z = 2), обведите цель, затем выпишите A–E и значение рядом с каждым. Если отвлечётесь на сомнение, таблица покажет, где вы остановились.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'vars', q: T(`The answer choices of a question look like $\\frac{3x}{y}$ and $\\frac{x + y}{2}$. Which strategy fits best?`, `Savolning javob variantlari $\\frac{3x}{y}$ va $\\frac{x + y}{2}$ ko‘rinishida. Qaysi strategiya eng mos?`, `Варианты ответа выглядят как $\\frac{3x}{y}$ и $\\frac{x + y}{2}$. Какая стратегия подходит лучше всего?`),
      ch: [T(`Work backwards`, `Orqadan yechish`, `Решение с конца`), T(`Smart numbers`, `Qulay sonlar`, `Удобные числа`), T(`Estimation`, `Taxmin qilish`, `Оценка`), T(`Test cases`, `Sinov holatlari`, `Проверка случаев`), T(`Guess and move on`, `Taxmin qilib, keyingisiga o‘tish`, `Угадать и идти дальше`)], a: 1,
      ex: T(`Variables in the choices are the signal for smart numbers: pick values, find the target, test each choice. Working backwards needs plain numbers in the choices.`, `Variantlardagi o‘zgaruvchilar qulay sonlar belgisi: qiymat tanlang, nishonni toping, har bir variantni tekshiring. Orqadan yechish uchun variantlarda oddiy sonlar bo‘lishi kerak.`, `Переменные в вариантах — сигнал для удобных чисел: выберите значения, найдите цель, проверьте каждый вариант. Для решения с конца в вариантах должны быть обычные числа.`) }),
    Q({ d: 'e', shape: 'vars', tag: 'pct', q: T(`The price of an item is $p$ dollars. It is increased by 10%, and then the new price is increased by another 10%. What is the final price?`, `Mahsulot narxi $p$ dollar. U 10% ga oshirildi, keyin yangi narx yana 10% ga oshirildi. Yakuniy narx qancha?`, `Цена товара $p$ долларов. Её подняли на 10%, а затем новую цену подняли ещё на 10%. Какова итоговая цена?`),
      ch: [M('$1.01p$'), M('$1.1p$'), M('$1.2p$'), M('$1.21p$'), M('$1.25p$')], a: 3,
      ex: T(`Take $p = 100$: 10% more is 110, and 10% of 110 is 11, so the final price is 121. Only $1.21p$ gives 121. (C) forgets that the second increase is on a bigger price.`, `$p = 100$ oling: 10% ko‘pi 110, 110 ning 10% i 11, demak yakuniy narx 121. Faqat $1.21p$ 121 beradi. (C) ikkinchi oshirish kattaroq narxdan ekanini unutadi.`, `Возьмите $p = 100$: на 10% больше это 110, 10% от 110 это 11, итог 121. Только $1.21p$ даёт 121. (C) забывает, что второе повышение считается от большей цены.`) }),
    Q({ d: 'e', shape: 'word', tag: 'lin', q: T(`Ann is 4 times as old as her son. In 20 years, she will be twice as old as he will be. How old is her son now?`, `Ann o‘g‘lidan 4 baravar katta. 20 yildan keyin u o‘g‘lidan 2 baravar katta bo‘ladi. O‘g‘li hozir necha yoshda?`, `Анна в 4 раза старше сына. Через 20 лет она будет вдвое старше его. Сколько лет сыну сейчас?`),
      ch: [M('5'), M('8'), M('10'), M('12'), M('15')], a: 2,
      ex: T(`Work backwards from (C) 10: Ann is 40. In 20 years they are 60 and 30, and 60 is twice 30. Algebra: $4s + 20 = 2(s + 20)$, so $s = 10$.`, `(C) 10 dan orqaga yeching: Ann 40 yoshda. 20 yildan keyin ular 60 va 30 yoshda, 60 esa 30 ning ikki baravari. Algebra: $4s + 20 = 2(s + 20)$, demak $s = 10$.`, `С конца, начиная с (C) 10: Анне 40. Через 20 лет им 60 и 30, и 60 вдвое больше 30. Алгебра: $4s + 20 = 2(s + 20)$, значит $s = 10$.`) }),
    Q({ d: 'm', shape: 'must', tag: 'np', q: T(`If $x$ is a negative number, which of the following must be positive?`, `Agar $x$ manfiy son bo‘lsa, quyidagilardan qaysi biri albatta musbat?`, `Если $x$ отрицательное число, какое из выражений обязательно положительно?`),
      ch: [M('$x^2$'), M('$x + 1$'), M('$2x$'), M('$x^3$'), M('$\\frac{1}{x}$')], a: 0,
      ex: T(`A negative number squared is positive. Test $x = -2$: $x + 1 = -1$, $2x = -4$, $x^3 = -8$, $\\frac{1}{x} = -\\frac{1}{2}$. Only $x^2 = 4$ is positive. Note that $x + 1$ is positive for $x = -\\frac{1}{2}$, so it *could* be positive but does not have to be.`, `Manfiy sonning kvadrati musbat. $x = -2$ ni sinang: $x + 1 = -1$, $2x = -4$, $x^3 = -8$, $\\frac{1}{x} = -\\frac{1}{2}$. Faqat $x^2 = 4$ musbat. E’tibor bering: $x = -\\frac{1}{2}$ da $x + 1$ musbat, ya’ni u musbat *bo‘lishi mumkin*, lekin shart emas.`, `Квадрат отрицательного числа положителен. Проверьте $x = -2$: $x + 1 = -1$, $2x = -4$, $x^3 = -8$, $\\frac{1}{x} = -\\frac{1}{2}$. Положительно только $x^2 = 4$. Заметьте: при $x = -\\frac{1}{2}$ выражение $x + 1$ положительно, то есть *может* быть положительным, но не обязано.`) }),
    Q({ d: 'm', shape: 'word', tag: 'fdp', q: T(`Maria spent $\\frac{1}{3}$ of her money on books and then $\\frac{1}{4}$ of the remaining money on lunch. What fraction of her original money does she have left?`, `Mariya pulining $\\frac{1}{3}$ qismini kitoblarga, keyin qolgan pulning $\\frac{1}{4}$ qismini tushlikka sarfladi. Dastlabki pulining qancha qismi qoldi?`, `Мария потратила $\\frac{1}{3}$ своих денег на книги, а затем $\\frac{1}{4}$ оставшихся денег на обед. Какая часть первоначальной суммы у неё осталась?`),
      ch: [M('$\\frac{1}{12}$'), M('$\\frac{1}{6}$'), M('$\\frac{1}{4}$'), M('$\\frac{5}{12}$'), M('$\\frac{1}{2}$')], a: 4,
      ex: T(`Pick a total that 3 and 4 divide into: \\$12. Books cost 4, leaving 8. Lunch is $\\frac{1}{4}$ of 8, which is 2, leaving 6. She has $\\frac{6}{12} = \\frac{1}{2}$ left. (D) takes $\\frac{1}{4}$ of the whole instead of the rest.`, `3 va 4 ga bo‘linadigan summa oling: \\$12. Kitoblar 4, qoladi 8. Tushlik 8 ning $\\frac{1}{4}$ qismi, ya’ni 2, qoladi 6. Unda $\\frac{6}{12} = \\frac{1}{2}$ qoldi. (D) qolgan pul o‘rniga butun pulning $\\frac{1}{4}$ qismini oladi.`, `Возьмите сумму, которая делится на 3 и 4: \\$12. Книги 4, остаётся 8. Обед — $\\frac{1}{4}$ от 8, то есть 2, остаётся 6. Осталось $\\frac{6}{12} = \\frac{1}{2}$. (D) берёт $\\frac{1}{4}$ от всей суммы, а не от остатка.`) }),
    Q({ d: 'm', shape: 'must', tag: 'np', q: T(`If $0 < x < 1$, which of the following must be true?`, `Agar $0 < x < 1$ bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $0 < x < 1$, какое из утверждений обязательно верно?`),
      ch: [M('$x^2 > x$'), M('$\\frac{1}{x} < 1$'), M('$x^2 < x$'), M('$2x > 1$'), M('$x^3 > x^2$')], a: 2,
      ex: T(`Test $x = \\frac{1}{2}$: $x^2 = \\frac{1}{4}$, smaller than $x$. Squaring a number between 0 and 1 makes it smaller, and $\\frac{1}{x} = 2 > 1$. (D) holds for $x = 0.9$ but fails for $x = 0.1$.`, `$x = \\frac{1}{2}$ ni sinang: $x^2 = \\frac{1}{4}$, $x$ dan kichik. 0 va 1 orasidagi sonni kvadratga oshirish uni kichraytiradi, $\\frac{1}{x} = 2 > 1$. (D) $x = 0.9$ da bajariladi, $x = 0.1$ da esa yo‘q.`, `Проверьте $x = \\frac{1}{2}$: $x^2 = \\frac{1}{4}$, меньше $x$. Возведение в квадрат числа между 0 и 1 уменьшает его, а $\\frac{1}{x} = 2 > 1$. (D) верно при $x = 0.9$, но неверно при $x = 0.1$.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'word', tag: 'lin', q: T(`5 pens and 3 notebooks cost \\$38 in total. A notebook costs \\$2 more than a pen. How much does one pen cost?`, `5 ta ruchka va 3 ta daftar jami \\$38 turadi. Daftar ruchkadan \\$2 qimmat. Bitta ruchka qancha turadi?`, `5 ручек и 3 тетради стоят всего \\$38. Тетрадь на \\$2 дороже ручки. Сколько стоит одна ручка?`),
      ch: [M('\\$4'), M('\\$5'), M('\\$6'), M('\\$7'), M('\\$8')], a: 0,
      ex: T(`Start with (C) \\$6: $5 \\times 6 + 3 \\times 8 = 54$, too big. (B) \\$5: $25 + 21 = 46$, still too big. (A) \\$4: $20 + 18 = 38$. Algebra: $5p + 3(p + 2) = 38$, so $8p = 32$ and $p = 4$.`, `(C) \\$6 dan boshlang: $5 \\times 6 + 3 \\times 8 = 54$, juda katta. (B) \\$5: $25 + 21 = 46$, hali ham katta. (A) \\$4: $20 + 18 = 38$. Algebra: $5p + 3(p + 2) = 38$, demak $8p = 32$ va $p = 4$.`, `Начните с (C) \\$6: $5 \\times 6 + 3 \\times 8 = 54$, слишком много. (B) \\$5: $25 + 21 = 46$, всё ещё много. (A) \\$4: $20 + 18 = 38$. Алгебра: $5p + 3(p + 2) = 38$, значит $8p = 32$ и $p = 4$.`) }),
    Q({ d: 'm', shape: 'vars', tag: 'rate', q: T(`A car travels $m$ miles on $g$ gallons of fuel. At this rate, how many gallons does it need to travel $d$ miles?`, `Avtomobil $g$ gallon yoqilg‘ida $m$ mil yuradi. Shu sarfda $d$ mil yurish uchun necha gallon kerak?`, `Машина проезжает $m$ миль на $g$ галлонах топлива. Сколько галлонов нужно при том же расходе, чтобы проехать $d$ миль?`),
      ch: [M('$\\frac{dm}{g}$'), M('$\\frac{dg}{m}$'), M('$\\frac{m}{dg}$'), M('$\\frac{gm}{d}$'), M('$\\frac{d}{gm}$')], a: 1,
      ex: T(`Pick $m = 60$ and $g = 2$, so the car does 30 miles per gallon. For $d = 90$ it needs 3 gallons. Test: $\\frac{dg}{m} = \\frac{180}{60} = 3$. The others give 2,700, about 0.33, about 1.33 and 0.75.`, `$m = 60$ va $g = 2$ tanlang, demak avtomobil gallonga 30 mil yuradi. $d = 90$ uchun 3 gallon kerak. Tekshiring: $\\frac{dg}{m} = \\frac{180}{60} = 3$. Qolganlari 2,700, taxminan 0.33, taxminan 1.33 va 0.75 beradi.`, `Возьмите $m = 60$ и $g = 2$: машина проезжает 30 миль на галлон. Для $d = 90$ нужно 3 галлона. Проверка: $\\frac{dg}{m} = \\frac{180}{60} = 3$. Остальные дают 2,700, около 0.33, около 1.33 и 0.75.`) }),
    Q({ d: 'm', shape: 'must', tag: 'np', q: T(`If $x$ and $y$ are integers and $xy$ is odd, which of the following must be true?`, `Agar $x$ va $y$ butun sonlar va $xy$ toq bo‘lsa, quyidagilardan qaysi biri albatta to‘g‘ri?`, `Если $x$ и $y$ целые и $xy$ нечётно, какое из утверждений обязательно верно?`),
      ch: [T(`$x$ is even`, `$x$ juft`, `$x$ чётное`), T(`$x + y$ is odd`, `$x + y$ toq`, `$x + y$ нечётное`), T(`$x - y$ is odd`, `$x - y$ toq`, `$x - y$ нечётное`), T(`$x + y$ is even`, `$x + y$ juft`, `$x + y$ чётное`), T(`$xy + 1$ is odd`, `$xy + 1$ toq`, `$xy + 1$ нечётное`)], a: 3,
      ex: T(`A product is odd only when both numbers are odd. Test $x = 1$, $y = 3$: $x + y = 4$ is even, $x - y = -2$ is even, $xy + 1 = 4$ is even. Odd plus odd is always even.`, `Ko‘paytma faqat ikkala son toq bo‘lganda toq bo‘ladi. $x = 1$, $y = 3$ ni sinang: $x + y = 4$ juft, $x - y = -2$ juft, $xy + 1 = 4$ juft. Toq qo‘shuv toq har doim juft.`, `Произведение нечётно, только если оба числа нечётны. Проверьте $x = 1$, $y = 3$: $x + y = 4$ чётно, $x - y = -2$ чётно, $xy + 1 = 4$ чётно. Нечётное плюс нечётное всегда чётно.`) }),
    Q({ d: 'm', shape: 'word', tag: 'pct', q: T(`A shop’s sales fell by 20% in January and then rose by 20% in February. Compared with the level before January, sales at the end of February were`, `Do‘kon savdosi yanvarda 20% ga tushdi, fevralda esa 20% ga oshdi. Yanvardan oldingi darajaga nisbatan fevral oxiridagi savdo`, `Продажи магазина упали на 20% в январе, а в феврале выросли на 20%. По сравнению с уровнем до января продажи в конце февраля`),
      ch: [T(`20% higher`, `20% yuqori`, `на 20% выше`), T(`4% higher`, `4% yuqori`, `на 4% выше`), T(`the same`, `bir xil`, `такие же`), T(`2% lower`, `2% past`, `на 2% ниже`), T(`4% lower`, `4% past`, `на 4% ниже`)], a: 4,
      ex: T(`Start with 100. A 20% fall gives 80. A 20% rise on 80 adds 16, giving 96. That is 4% below 100. The rise is smaller because it is taken from a smaller number.`, `100 dan boshlang. 20% tushish 80 beradi. 80 ga 20% oshish 16 qo‘shadi, natija 96. Bu 100 dan 4% past. Oshish kichikroq, chunki u kichikroq sondan olinadi.`, `Начните со 100. Падение на 20% даёт 80. Рост на 20% от 80 добавляет 16, получается 96. Это на 4% ниже 100. Рост меньше, потому что берётся от меньшего числа.`) }),
  ],
  cards: [
    card(T(`Smart numbers: when and how?`, `Qulay sonlar: qachon va qanday?`, `Удобные числа: когда и как?`), T(`Variables in the choices, or percents and fractions of an unknown amount. Pick easy values (100 for percents), avoid 0 and 1, find the target, test all five choices.`, `Variantlarda o‘zgaruvchilar yoki noma’lum miqdorning foizi va kasri. Oson qiymat tanlang (foiz uchun 100), 0 va 1 dan qoching, nishonni toping, beshala variantni tekshiring.`, `Переменные в вариантах или проценты и доли неизвестной величины. Берите удобные значения (100 для процентов), избегайте 0 и 1, найдите цель, проверьте все пять вариантов.`)),
    card(T(`Test cases: when and how?`, `Sinov holatlari: qachon va qanday?`, `Проверка случаев: когда и как?`), T(`Must be true or could be true, and number properties. Try different kinds of numbers: positive, negative, zero, fractions, odd and even. One failure eliminates a must-be-true choice.`, `Albatta to‘g‘ri yoki to‘g‘ri bo‘lishi mumkin savollari va sonlar xossalari. Har xil sonlarni sinang: musbat, manfiy, nol, kasr, toq va juft. Bitta xato albatta-to‘g‘ri variantni chiqarib tashlaydi.`, `Обязательно верно или может быть верно, а также свойства чисел. Пробуйте разные числа: положительные, отрицательные, ноль, дроби, чётные и нечётные. Одна неудача исключает вариант «обязательно верно».`)),
    card(T(`Work backwards: how?`, `Orqadan yechish: qanday?`, `Решение с конца: как?`), T(`Numbers in the choices and an easy check. Start with (C). Too big: go smaller. Too small: go bigger. At most three tries.`, `Variantlarda sonlar va oson tekshiruv. (C) dan boshlang. Juda katta: kichigiga o‘ting. Juda kichik: kattasiga. Ko‘pi bilan uch urinish.`, `Числа в вариантах и простая проверка. Начинайте с (C). Слишком много: берите меньше. Слишком мало: больше. Не больше трёх попыток.`)),
  ],
  next: T(`**All the Quant, chapter 7, Strategy: Arithmetic vs. Algebra 101.** Read Test Cases, Choose Smart Numbers, Work Backwards, the summary and the two "Good numbers" sections, then do the PS Pop Quiz.`,
    `**All the Quant, 7-bob, Strategy: Arithmetic vs. Algebra 101.** Test Cases, Choose Smart Numbers, Work Backwards, xulosa va ikkita "Good numbers" bo‘limini o‘qing, keyin PS Pop Quiz ni bajaring.`,
    `**All the Quant, глава 7, Strategy: Arithmetic vs. Algebra 101.** Прочитайте Test Cases, Choose Smart Numbers, Work Backwards, итог и два раздела "Good numbers", затем решите PS Pop Quiz.`),
};
