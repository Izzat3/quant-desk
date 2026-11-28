import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l5', tags: ['pct'], atq: { ch: '6' }, og: { tags: ['pct'], diff: ['m', 'h'] },
  title: T(`Percent change and successive changes`, `Foiz o‘zgarishi va ketma-ket o‘zgarishlar`, `Изменение в процентах и последовательные изменения`),
  stand: T(
    `After this lesson you compute percent change from the right base, use multipliers instead of long arithmetic, find an original price, and chain several changes correctly.`,
    `Bu darsdan keyin foiz o‘zgarishini to‘g‘ri asosdan hisoblaysiz, uzun arifmetika o‘rniga ko‘paytuvchilardan foydalanasiz, dastlabki narxni topasiz va bir nechta o‘zgarishni to‘g‘ri zanjirlaysiz.`,
    `После этого урока вы считаете изменение в процентах от правильной базы, пользуетесь множителями вместо длинной арифметики, находите исходную цену и правильно соединяете несколько изменений.`),
  blocks: [
    h(`Percent change: always from the original`, `Foiz o‘zgarishi: har doim dastlabkidan`, `Изменение в процентах: всегда от исходного`),
    p(`Percent change compares the change with the **original** value, the one you start **from**:
$$\\text{Percent change} = \\frac{\\text{new} - \\text{original}}{\\text{original}} \\times 100\\%$$
From 40 to 50 is a change of 10 on a base of 40: **25% increase**. From 50 to 40 is the same gap of 10, but on a base of 50: **20% decrease**. Same gap, different base, different percent.`,
      `Foiz o‘zgarishi o‘zgarishni **dastlabki** qiymat bilan, ya’ni **qaysidan** boshlangan qiymat bilan solishtiradi:
$$\\text{Foiz o‘zgarishi} = \\frac{\\text{yangi} - \\text{dastlabki}}{\\text{dastlabki}} \\times 100\\%$$
40 dan 50 ga: 40 asosida 10 ga o‘zgarish, **25% oshish**. 50 dan 40 ga: xuddi shu 10 farq, lekin 50 asosida: **20% kamayish**. Farq bir xil, asos boshqa, foiz boshqa.`,
      `Изменение в процентах сравнивает изменение с **исходным** значением, тем, **от** которого начали:
$$\\text{Изменение} = \\frac{\\text{новое} - \\text{исходное}}{\\text{исходное}} \\times 100\\%$$
От 40 до 50 — изменение на 10 при базе 40: **рост на 25%**. От 50 до 40 — тот же разрыв 10, но при базе 50: **снижение на 20%**. Разрыв тот же, база другая, процент другой.`),
    h(`Multipliers: the fast way`, `Ko‘paytuvchilar: tez yo‘l`, `Множители: быстрый путь`),
    p(`Instead of computing the change and then adding it, multiply once:
- An **increase of $p\\%$** means multiply by $1 + \\frac{p}{100}$. Up 15%: $\\times 1.15$.
- A **decrease of $p\\%$** means multiply by $1 - \\frac{p}{100}$. Down 15%: $\\times 0.85$.

So 240 increased by 15% is $240 \\times 1.15 = 276$, in one step.`,
      `O‘zgarishni hisoblab, keyin qo‘shish o‘rniga bir marta ko‘paytiring:
- **$p\\%$ ga oshish** $1 + \\frac{p}{100}$ ga ko‘paytirish. 15% oshish: $\\times 1.15$.
- **$p\\%$ ga kamayish** $1 - \\frac{p}{100}$ ga ko‘paytirish. 15% kamayish: $\\times 0.85$.

Demak 240 ni 15% ga oshirish $240 \\times 1.15 = 276$, bir qadamda.`,
      `Вместо того чтобы считать изменение и потом прибавлять, умножьте один раз:
- **Рост на $p\\%$** — умножить на $1 + \\frac{p}{100}$. Рост на 15%: $\\times 1.15$.
- **Снижение на $p\\%$** — умножить на $1 - \\frac{p}{100}$. Снижение на 15%: $\\times 0.85$.

Так, 240, увеличенное на 15%, — это $240 \\times 1.15 = 276$, за один шаг.`),
    f(T(`\\text{up } p\\% \\to \\times\\left(1 + \\tfrac{p}{100}\\right) \\qquad \\text{down } p\\% \\to \\times\\left(1 - \\tfrac{p}{100}\\right)`, `p\\% \\text{ oshish} \\to \\times\\left(1 + \\tfrac{p}{100}\\right) \\qquad p\\% \\text{ kamayish} \\to \\times\\left(1 - \\tfrac{p}{100}\\right)`, `\\text{рост на } p\\% \\to \\times\\left(1 + \\tfrac{p}{100}\\right) \\qquad \\text{снижение на } p\\% \\to \\times\\left(1 - \\tfrac{p}{100}\\right)`),
      T(`Change multipliers`, `O‘zgarish ko‘paytuvchilari`, `Множители изменения`)),
    ex({ title: T(`Up and down are not symmetric`, `Oshish va kamayish simmetrik emas`, `Рост и снижение несимметричны`),
      q: T(`A price rises from \\$80 to \\$100. By what percent did it rise, and by what percent must it fall to return to \\$80?`, `Narx \\$80 dan \\$100 ga ko‘tarildi. U necha foizga ko‘tarildi va \\$80 ga qaytish uchun necha foizga tushishi kerak?`, `Цена выросла с \\$80 до \\$100. На сколько процентов она выросла и на сколько процентов должна упасть, чтобы вернуться к \\$80?`),
      steps: [
        T(`**Rise:** change 20 on a base of 80: $\\frac{20}{80} = 25\\%$.`, `**Ko‘tarilish:** 80 asosida 20 ga o‘zgarish: $\\frac{20}{80} = 25\\%$.`, `**Рост:** изменение 20 при базе 80: $\\frac{20}{80} = 25\\%$.`),
        T(`**Fall back:** change 20 on a base of 100: $\\frac{20}{100} = 20\\%$.`, `**Qaytib tushish:** 100 asosida 20 ga o‘zgarish: $\\frac{20}{100} = 20\\%$.`, `**Падение обратно:** изменение 20 при базе 100: $\\frac{20}{100} = 20\\%$.`),
      ],
      a: T(`**Up 25%, then down 20%.** The fall is a smaller percent because it starts from a bigger number.`, `**25% yuqoriga, keyin 20% pastga.** Tushish kichikroq foiz, chunki u kattaroq sondan boshlanadi.`, `**Вверх на 25%, потом вниз на 20%.** Падение меньше в процентах, потому что начинается с большего числа.`) }),
    h(`Going backwards: the original value`, `Orqaga: dastlabki qiymat`, `Обратно: исходное значение`),
    p(`If you know the value **after** a change, divide by the multiplier to undo it. After a 20% increase a price is \\$96. The original $x$ satisfies $1.2x = 96$, so $x = 80$.

Do **not** subtract 20% of 96. That gives 76.80, because 20% of the new price is bigger than 20% of the old one.`,
      `O‘zgarishdan **keyingi** qiymatni bilsangiz, uni bekor qilish uchun ko‘paytuvchiga bo‘ling. 20% oshishdan keyin narx \\$96. Dastlabki $x$ uchun $1.2x = 96$, demak $x = 80$.

96 ning 20% ini **ayirmang**. Bu 76.80 beradi, chunki yangi narxning 20% i eskisining 20% idan katta.`,
      `Если известно значение **после** изменения, разделите на множитель, чтобы его отменить. После повышения на 20% цена \\$96. Исходное $x$: $1.2x = 96$, значит $x = 80$.

**Не** вычитайте 20% от 96. Получится 76.80, ведь 20% от новой цены больше, чем 20% от старой.`),
    ex({ title: T(`Find the original price`, `Dastlabki narxni toping`, `Найдите исходную цену`),
      q: T(`After a 20% discount, a jacket costs \\$96. What was the original price?

(A) \\$76.80 (B) \\$100 (C) \\$112 (D) \\$115.20 (E) \\$120`, `20% chegirmadan keyin kurtka \\$96 turadi. Dastlabki narx qancha edi?

(A) \\$76.80 (B) \\$100 (C) \\$112 (D) \\$115.20 (E) \\$120`, `После скидки 20% куртка стоит \\$96. Какой была исходная цена?

(A) \\$76.80 (B) \\$100 (C) \\$112 (D) \\$115.20 (E) \\$120`),
      steps: [
        T(`**Multiplier:** a 20% discount means you pay 80%: $0.8x = 96$.`, `**Ko‘paytuvchi:** 20% chegirma 80% to‘lash demak: $0.8x = 96$.`, `**Множитель:** скидка 20% значит, что платите 80%: $0.8x = 96$.`),
        T(`**Undo:** $x = 96 \\div 0.8 = 120$. Check: 20% of 120 is 24, and $120 - 24 = 96$.`, `**Bekor qiling:** $x = 96 \\div 0.8 = 120$. Tekshiruv: 120 ning 20% i 24, va $120 - 24 = 96$.`, `**Отмените:** $x = 96 \\div 0.8 = 120$. Проверка: 20% от 120 это 24, и $120 - 24 = 96$.`),
      ],
      a: T(`**Answer: (E) \\$120.** (D) adds 20% of 96, using the wrong base.`, `**Javob: (E) \\$120.** (D) 96 ning 20% ini qo‘shadi, noto‘g‘ri asosdan.`, `**Ответ: (E) \\$120.** (D) прибавляет 20% от 96, то есть берёт не ту базу.`) }),
    h(`Successive changes multiply`, `Ketma-ket o‘zgarishlar ko‘paytiriladi`, `Последовательные изменения перемножаются`),
    p(`When one change follows another, the second one applies to the **new** amount. So the multipliers multiply:
- Up 20%, then down 20%: $1.2 \\times 0.8 = 0.96$, a **4% decrease** overall, not zero.
- Up 10%, then up 10%: $1.1 \\times 1.1 = 1.21$, a **21% increase**, not 20%.

The order does not matter: down 20% then up 20% is also $0.96$.`,
      `Bir o‘zgarishdan keyin boshqasi kelsa, ikkinchisi **yangi** miqdorga qo‘llanadi. Shuning uchun ko‘paytuvchilar ko‘paytiriladi:
- 20% oshish, keyin 20% kamayish: $1.2 \\times 0.8 = 0.96$, umumiy **4% kamayish**, nol emas.
- 10% oshish, keyin yana 10%: $1.1 \\times 1.1 = 1.21$, **21% oshish**, 20% emas.

Tartib ahamiyatsiz: 20% kamayish, keyin 20% oshish ham $0.96$.`,
      `Когда одно изменение следует за другим, второе применяется к **новой** величине. Поэтому множители перемножаются:
- Рост на 20%, затем снижение на 20%: $1.2 \\times 0.8 = 0.96$, в итоге **снижение на 4%**, а не ноль.
- Рост на 10%, затем ещё на 10%: $1.1 \\times 1.1 = 1.21$, **рост на 21%**, а не на 20%.

Порядок не важен: снижение на 20%, затем рост на 20% — тоже $0.96$.`),
    why(`Each percent is "of" whatever amount exists at that moment. After a 20% rise there is more to take 20% from, so the fall removes more than the rise added. Writing each step as a multiplier keeps track of the changing base automatically.`,
      `Har bir foiz o‘sha paytda mavjud bo‘lgan miqdorning foizi. 20% oshishdan keyin 20% olinadigan miqdor ko‘proq, shuning uchun kamayish oshish qo‘shganidan ko‘proq oladi. Har bir qadamni ko‘paytuvchi qilib yozish o‘zgaruvchan asosni avtomatik hisobga oladi.`,
      `Каждый процент берётся «от» той величины, которая есть в этот момент. После роста на 20% есть больше, от чего брать 20%, поэтому падение забирает больше, чем добавил рост. Если записывать каждый шаг множителем, меняющаяся база учитывается сама.`),
    ex({ title: T(`Up 50%, down 40%`, `50% yuqoriga, 40% pastga`, `Вверх на 50%, вниз на 40%`),
      q: T(`A stock price rises by 50% and then falls by 40%. What is the overall change?

(A) a 10% decrease (B) a 4% decrease (C) no change (D) a 10% increase (E) a 20% increase`, `Aksiya narxi 50% ga ko‘tarilib, keyin 40% ga tushdi. Umumiy o‘zgarish qanday?

(A) 10% kamayish (B) 4% kamayish (C) o‘zgarishsiz (D) 10% oshish (E) 20% oshish`, `Цена акции выросла на 50%, а затем упала на 40%. Каково общее изменение?

(A) снижение на 10% (B) снижение на 4% (C) без изменений (D) рост на 10% (E) рост на 20%`),
      steps: [
        T(`**Multipliers:** $1.5 \\times 0.6 = 0.9$.`, `**Ko‘paytuvchilar:** $1.5 \\times 0.6 = 0.9$.`, `**Множители:** $1.5 \\times 0.6 = 0.9$.`),
        T(`**Read it:** 0.9 of the start is 10% below it. With 100: up to 150, then 40% of 150 is 60, down to 90.`, `**O‘qing:** boshlang‘ichning 0.9 qismi undan 10% past. 100 bilan: 150 ga ko‘tariladi, keyin 150 ning 40% i 60, 90 ga tushadi.`, `**Прочитайте:** 0.9 от начального — на 10% ниже. Со 100: до 150, затем 40% от 150 это 60, вниз до 90.`),
      ],
      a: T(`**Answer: (A).** (D) adds the percents: $50 - 40 = 10$.`, `**Javob: (A).** (D) foizlarni qo‘shadi: $50 - 40 = 10$.`, `**Ответ: (A).** (D) просто складывает проценты: $50 - 40 = 10$.`) }),
    h(`"Percent more than" turned around`, `"Foiz ko‘p" teskari tomondan`, `«На процент больше» наоборот`),
    p(`"A is 25% more than B" means $A = 1.25B$. Then B compared with A is $\\frac{B}{A} = \\frac{1}{1.25} = 0.8$, so **B is 20% less than A**, not 25%. The base switched from B to A.`,
      `"A soni B dan 25% ko‘p" $A = 1.25B$ degani. Unda B ning A ga nisbati $\\frac{B}{A} = \\frac{1}{1.25} = 0.8$, demak **B soni A dan 20% kam**, 25% emas. Asos B dan A ga almashdi.`,
      `«A на 25% больше B» значит $A = 1.25B$. Тогда B по сравнению с A: $\\frac{B}{A} = \\frac{1}{1.25} = 0.8$, то есть **B на 20% меньше A**, а не на 25%. База сменилась с B на A.`),
    trap(`**Adding successive percents** and **using the new value as the base** are the two classic percent-change errors. "Up 20% then down 20%" is not "no change", and "the price after a 20% rise is 96" does not mean "subtract 20% of 96".`,
      `**Ketma-ket foizlarni qo‘shish** va **yangi qiymatni asos qilib olish** foiz o‘zgarishidagi ikki klassik xato. "20% oshib, keyin 20% kamaydi" "o‘zgarishsiz" emas, "20% oshgandan keyingi narx 96" esa "96 ning 20% ini ayiring" degani emas.`,
      `**Складывать последовательные проценты** и **брать новое значение за базу** — две классические ошибки. «Вырос на 20%, потом упал на 20%» — это не «без изменений», а «цена после роста на 20% равна 96» не значит «вычтите 20% от 96».`),
    tip(`For any chain of changes, start with 100 and apply each multiplier in turn. You will see the overall percent directly (100 to 90 is −10%), and you avoid every base error.`,
      `Har qanday o‘zgarishlar zanjirida 100 dan boshlang va har bir ko‘paytuvchini navbat bilan qo‘llang. Umumiy foizni to‘g‘ridan-to‘g‘ri ko‘rasiz (100 dan 90 ga bu −10%) va barcha asos xatolaridan qochasiz.`,
      `В любой цепочке изменений начинайте со 100 и применяйте множители по очереди. Итоговый процент виден сразу (со 100 до 90 — это −10%), и ошибок базы не будет.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`A price rises from \\$40 to \\$50. What is the percent increase?`, `Narx \\$40 dan \\$50 ga ko‘tarildi. Foiz oshishi qancha?`, `Цена выросла с \\$40 до \\$50. На сколько процентов?`),
      ch: [M('10%'), M('20%'), M('25%'), M('50%'), M('125%')], a: 2,
      ex: T(`Change 10, original 40: $\\frac{10}{40} = 25\\%$. (B) divides by the new price, 50.`, `O‘zgarish 10, dastlabki 40: $\\frac{10}{40} = 25\\%$. (B) yangi narx 50 ga bo‘ladi.`, `Изменение 10, исходное 40: $\\frac{10}{40} = 25\\%$. (B) делит на новую цену 50.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is 240 increased by 15%?`, `240 ni 15% ga oshirsak, qancha bo‘ladi?`, `Сколько будет 240, увеличенное на 15%?`),
      ch: [M('204'), M('255'), M('264'), M('276'), M('288')], a: 3,
      ex: T(`$240 \\times 1.15$: 10% is 24, 5% is 12, so add 36: $240 + 36 = 276$. (A) is a 15% decrease.`, `$240 \\times 1.15$: 10% bu 24, 5% bu 12, demak 36 qo‘shing: $240 + 36 = 276$. (A) 15% kamayish.`, `$240 \\times 1.15$: 10% — 24, 5% — 12, значит прибавьте 36: $240 + 36 = 276$. (A) — снижение на 15%.`) }),
    Q({ d: 'e', shape: 'word', q: T(`After a 20% discount, a jacket costs \\$96. What was the original price?`, `20% chegirmadan keyin kurtka \\$96 turadi. Dastlabki narx qancha edi?`, `После скидки 20% куртка стоит \\$96. Какой была исходная цена?`),
      ch: [M('\\$76.80'), M('\\$100'), M('\\$112'), M('\\$115.20'), M('\\$120')], a: 4,
      ex: T(`$0.8x = 96$, so $x = 120$. Check: $120 \\times 0.8 = 96$. (D) adds 20% of 96.`, `$0.8x = 96$, demak $x = 120$. Tekshiruv: $120 \\times 0.8 = 96$. (D) 96 ning 20% ini qo‘shadi.`, `$0.8x = 96$, значит $x = 120$. Проверка: $120 \\times 0.8 = 96$. (D) прибавляет 20% от 96.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A stock price rises by 50% and then falls by 40%. What is the overall change?`, `Aksiya narxi 50% ga ko‘tarilib, keyin 40% ga tushdi. Umumiy o‘zgarish qanday?`, `Цена акции выросла на 50%, а затем упала на 40%. Каково общее изменение?`),
      ch: [T(`a 10% decrease`, `10% kamayish`, `снижение на 10%`), T(`a 4% decrease`, `4% kamayish`, `снижение на 4%`), T(`no change`, `o‘zgarishsiz`, `без изменений`), T(`a 10% increase`, `10% oshish`, `рост на 10%`), T(`a 20% increase`, `20% oshish`, `рост на 20%`)], a: 0,
      ex: T(`$1.5 \\times 0.6 = 0.9$, which is 10% below the start.`, `$1.5 \\times 0.6 = 0.9$, bu boshlang‘ichdan 10% past.`, `$1.5 \\times 0.6 = 0.9$, это на 10% ниже начального.`) }),
    Q({ d: 'm', shape: 'vars', q: T(`If $A$ is 25% more than $B$, then $B$ is what percent less than $A$?`, `Agar $A$ soni $B$ dan 25% ko‘p bo‘lsa, $B$ soni $A$ dan necha foiz kam?`, `Если $A$ на 25% больше $B$, то на сколько процентов $B$ меньше $A$?`),
      ch: [M('15%'), M('20%'), M('25%'), M('30%'), M('80%')], a: 1,
      ex: T(`Take $B = 100$, so $A = 125$. B is 25 less than A, and $\\frac{25}{125} = 20\\%$. The base is now A.`, `$B = 100$ oling, demak $A = 125$. B soni A dan 25 kam, va $\\frac{25}{125} = 20\\%$. Endi asos A.`, `Возьмите $B = 100$, тогда $A = 125$. B меньше A на 25, и $\\frac{25}{125} = 20\\%$. Теперь база — A.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A town of 50,000 people grows by 10% each year. What will its population be after 2 years?`, `50,000 aholili shahar har yili 10% ga o‘sadi. 2 yildan keyin aholisi qancha bo‘ladi?`, `Население города 50,000 человек растёт на 10% в год. Каким оно будет через 2 года?`),
      ch: [M('55,000'), M('60,000'), M('60,500'), M('61,000'), M('66,550')], a: 2,
      ex: T(`$50{,}000 \\times 1.1 = 55{,}000$, then $55{,}000 \\times 1.1 = 60{,}500$. (B) adds 10% twice to the original. (E) applies three years.`, `$50{,}000 \\times 1.1 = 55{,}000$, keyin $55{,}000 \\times 1.1 = 60{,}500$. (B) dastlabkiga ikki marta 10% qo‘shadi. (E) uch yilni qo‘llaydi.`, `$50{,}000 \\times 1.1 = 55{,}000$, затем $55{,}000 \\times 1.1 = 60{,}500$. (B) дважды прибавляет 10% от исходного. (E) считает три года.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'calc', q: T(`A town’s population fell from 2,500 to 2,000. What was the percent decrease?`, `Shahar aholisi 2,500 dan 2,000 ga kamaydi. Foiz kamayishi qancha?`, `Население города сократилось с 2,500 до 2,000. На сколько процентов?`),
      ch: [M('20%'), M('25%'), M('50%'), M('80%'), M('125%')], a: 0,
      ex: T(`Change 500, original 2,500: $\\frac{500}{2500} = 20\\%$. (B) divides by 2,000.`, `O‘zgarish 500, dastlabki 2,500: $\\frac{500}{2500} = 20\\%$. (B) 2,000 ga bo‘ladi.`, `Изменение 500, исходное 2,500: $\\frac{500}{2500} = 20\\%$. (B) делит на 2,000.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`A quantity is increased by 20% and then decreased by 25%. What is the overall change?`, `Miqdor 20% ga oshirilib, keyin 25% ga kamaytirildi. Umumiy o‘zgarish qanday?`, `Величину увеличили на 20%, а затем уменьшили на 25%. Каково общее изменение?`),
      ch: [T(`a 15% decrease`, `15% kamayish`, `снижение на 15%`), T(`a 10% decrease`, `10% kamayish`, `снижение на 10%`), T(`a 5% decrease`, `5% kamayish`, `снижение на 5%`), T(`no change`, `o‘zgarishsiz`, `без изменений`), T(`a 5% increase`, `5% oshish`, `рост на 5%`)], a: 1,
      ex: T(`$1.2 \\times 0.75 = 0.9$, a 10% decrease. With 100: 120, then 25% of 120 is 30, down to 90. (C) adds the percents.`, `$1.2 \\times 0.75 = 0.9$, 10% kamayish. 100 bilan: 120, keyin 120 ning 25% i 30, 90 ga tushadi. (C) foizlarni qo‘shadi.`, `$1.2 \\times 0.75 = 0.9$, снижение на 10%. Со 100: 120, затем 25% от 120 это 30, вниз до 90. (C) складывает проценты.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A price was increased by 25% to \\$150. What was the price before the increase?`, `Narx 25% ga oshirilib, \\$150 bo‘ldi. Oshirishdan oldin narx qancha edi?`, `Цену повысили на 25%, и она стала \\$150. Какой была цена до повышения?`),
      ch: [M('\\$100'), M('\\$112.50'), M('\\$115'), M('\\$120'), M('\\$125')], a: 3,
      ex: T(`$1.25x = 150$. Since $1.25 = \\frac{5}{4}$, $x = 150 \\times \\frac{4}{5} = 120$. (B) subtracts 25% of 150.`, `$1.25x = 150$. $1.25 = \\frac{5}{4}$ bo‘lgani uchun $x = 150 \\times \\frac{4}{5} = 120$. (B) 150 ning 25% ini ayiradi.`, `$1.25x = 150$. Так как $1.25 = \\frac{5}{4}$, $x = 150 \\times \\frac{4}{5} = 120$. (B) вычитает 25% от 150.`) }),
    Q({ d: 'h', shape: 'vars', q: T(`When $x$ is increased by 20%, the result is $y$. When $y$ is decreased by 20%, the result is $z$. Then $z$ is what percent of $x$?`, `$x$ 20% ga oshirilsa, natija $y$. $y$ 20% ga kamaytirilsa, natija $z$. $z$ soni $x$ ning necha foizi?`, `Если $x$ увеличить на 20%, получится $y$. Если $y$ уменьшить на 20%, получится $z$. Сколько процентов от $x$ составляет $z$?`),
      ch: [M('80%'), M('90%'), M('92%'), M('94%'), M('96%')], a: 4,
      ex: T(`$z = x \\times 1.2 \\times 0.8 = 0.96x$, so 96%. With $x = 100$: $y = 120$, $z = 96$.`, `$z = x \\times 1.2 \\times 0.8 = 0.96x$, demak 96%. $x = 100$ bilan: $y = 120$, $z = 96$.`, `$z = x \\times 1.2 \\times 0.8 = 0.96x$, то есть 96%. При $x = 100$: $y = 120$, $z = 96$.`) }),
  ],
  cards: [
    card(T(`Percent change formula?`, `Foiz o‘zgarishi formulasi?`, `Формула изменения в процентах?`), T(`$\\frac{\\text{new} - \\text{original}}{\\text{original}} \\times 100\\%$. The base is always the starting value.`, `$\\frac{\\text{yangi} - \\text{dastlabki}}{\\text{dastlabki}} \\times 100\\%$. Asos har doim boshlang‘ich qiymat.`, `$\\frac{\\text{новое} - \\text{исходное}}{\\text{исходное}} \\times 100\\%$. База всегда начальное значение.`)),
    card(T(`Up 20%, then down 20%?`, `20% oshish, keyin 20% kamayish?`, `Рост на 20%, затем снижение на 20%?`), T(`$1.2 \\times 0.8 = 0.96$: a 4% decrease overall. Successive changes multiply.`, `$1.2 \\times 0.8 = 0.96$: umumiy 4% kamayish. Ketma-ket o‘zgarishlar ko‘paytiriladi.`, `$1.2 \\times 0.8 = 0.96$: в итоге снижение на 4%. Последовательные изменения перемножаются.`)),
    card(T(`Original value after a $p\\%$ increase?`, `$p\\%$ oshishdan keyin dastlabki qiymat?`, `Исходное значение после роста на $p\\%$?`), T(`Divide the new value by $1 + \\frac{p}{100}$. Never subtract $p\\%$ of the new value.`, `Yangi qiymatni $1 + \\frac{p}{100}$ ga bo‘ling. Yangi qiymatning $p\\%$ ini hech qachon ayirmang.`, `Разделите новое значение на $1 + \\frac{p}{100}$. Никогда не вычитайте $p\\%$ от нового значения.`)),
  ],
  next: T(`**All the Quant, chapter 6, Percents:** read Percent Increase and Decrease, Increasing or Decreasing from the Original and Successive Percent Change, then do the chapter problem set.`,
    `**All the Quant, 6-bob, Percents:** Percent Increase and Decrease, Increasing or Decreasing from the Original va Successive Percent Change bo‘limlarini o‘qing, keyin bob mashqlarini bajaring.`,
    `**All the Quant, глава 6, Percents:** прочитайте Percent Increase and Decrease, Increasing or Decreasing from the Original и Successive Percent Change, затем решите задачи главы.`),
};
