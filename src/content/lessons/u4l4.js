import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const L_ = (n) => T(`${n} liters`, `${n} litr`, `${n} л`);
const MIX = {
  en: `| | Liters | Acid % | Liters of pure acid |
|---|---|---|---|
| 10% solution | 30 | 10% | 3 |
| 40% solution | $x$ | 40% | $0.4x$ |
| **Mixture** | $30 + x$ | **20%** | $3 + 0.4x$ |`,
  uz: `| | Litr | Kislota % | Sof kislota, litr |
|---|---|---|---|
| 10% eritma | 30 | 10% | 3 |
| 40% eritma | $x$ | 40% | $0.4x$ |
| **Aralashma** | $30 + x$ | **20%** | $3 + 0.4x$ |`,
  ru: `| | Литры | Кислота, % | Чистая кислота, л |
|---|---|---|---|
| Раствор 10% | 30 | 10% | 3 |
| Раствор 40% | $x$ | 40% | $0.4x$ |
| **Смесь** | $30 + x$ | **20%** | $3 + 0.4x$ |`,
};

export default {
  id: 'u4l4', tags: ['wavg'], atq: { ch: '20' }, og: { tags: ['wavg', 'stats'] },
  title: T(`Weighted averages and mixtures`, `Vaznli o‘rtacha va aralashmalar`, `Взвешенное среднее и смеси`),
  stand: T(
    `After this lesson you combine two groups into one average, use the see-saw picture to get a ratio without algebra, and solve mixture problems by tracking the amount of the pure ingredient.`,
    `Bu darsdan keyin ikki guruhni bitta o‘rtachaga birlashtirasiz, algebrasiz nisbat topish uchun "arg‘imchoq" tasviridan foydalanasiz va aralashma masalalarini sof modda miqdorini kuzatib yechasiz.`,
    `После этого урока вы объединяете две группы в одно среднее, по картинке «качелей» находите соотношение без алгебры и решаете задачи на смеси, следя за количеством чистого вещества.`),
  blocks: [
    h(`Two groups, one average`, `Ikki guruh, bitta o‘rtacha`, `Две группы, одно среднее`),
    p(`A class of 20 students averages 70 on a test, and a class of 30 students averages 80. The average of all 50 students is **not** 75, because the second class is bigger. Go back to totals:
$$\\frac{20 \\times 70 + 30 \\times 80}{20 + 30} = \\frac{3800}{50} = 76$$
Each group's average is multiplied by its size, its **weight**. That is a weighted average.`,
      `20 o‘quvchili sinf testda o‘rtacha 70, 30 o‘quvchili sinf o‘rtacha 80 ball oladi. Barcha 50 o‘quvchining o‘rtachasi 75 **emas**, chunki ikkinchi sinf kattaroq. Jamilarga qayting:
$$\\frac{20 \\times 70 + 30 \\times 80}{20 + 30} = \\frac{3800}{50} = 76$$
Har bir guruhning o‘rtachasi o‘z hajmiga, ya’ni **vazniga** ko‘paytiriladi. Bu vaznli o‘rtacha.`,
      `Класс из 20 учеников в среднем набрал 70 баллов, класс из 30 учеников — 80. Среднее всех 50 учеников **не** 75, потому что второй класс больше. Вернитесь к суммам:
$$\\frac{20 \\times 70 + 30 \\times 80}{20 + 30} = \\frac{3800}{50} = 76$$
Среднее каждой группы умножается на её размер — её **вес**. Это и есть взвешенное среднее.`),
    f(M(`\\text{average} = \\frac{w_1 a_1 + w_2 a_2}{w_1 + w_2}`), T(`Weighted average of two groups: sizes w, averages a`, `Ikki guruhning vaznli o‘rtachasi: hajmlar w, o‘rtachalar a`, `Взвешенное среднее двух групп: размеры w, средние a`)),
    h(`The see-saw: a shortcut for the ratio`, `Arg‘imchoq: nisbat uchun qisqa yo‘l`, `Качели: быстрый путь к соотношению`),
    p(`Picture the two group averages at the ends of a see-saw and the combined average as the point where it balances. The balance point always sits **closer to the bigger group**. In the example, 76 is 6 away from 70 and 4 away from 80.

The rule: **the sizes are in the opposite ratio to the distances.** Distances 6 and 4 give sizes 4 to 6, that is $2 : 3$, which matches 20 and 30 students. You can use this backwards to get a ratio in seconds.`,
      `Ikki guruh o‘rtachasini arg‘imchoqning ikki uchida, umumiy o‘rtachani esa u muvozanatda turadigan nuqta sifatida tasavvur qiling. Muvozanat nuqtasi doim **kattaroq guruhga yaqinroq** turadi. Misolda 76 70 dan 6 ga, 80 dan 4 ga uzoq.

Qoida: **hajmlar masofalarga teskari nisbatda.** 6 va 4 masofalar 4 ga 6, ya’ni $2 : 3$ hajmni beradi, bu 20 va 30 o‘quvchiga mos keladi. Buni teskari ishlatib, nisbatni bir necha soniyada topishingiz mumkin.`,
      `Представьте средние двух групп на концах качелей, а общее среднее — точкой, где качели уравновешены. Точка равновесия всегда **ближе к большей группе**. В примере 76 отстоит от 70 на 6, а от 80 на 4.

Правило: **размеры групп обратно пропорциональны расстояниям.** Расстояния 6 и 4 дают размеры 4 к 6, то есть $2 : 3$ — как 20 и 30 учеников. Этим можно пользоваться в обратную сторону и находить соотношение за секунды.`),
    why(`At the balance point the total "pull" on each side is equal: 20 students each 6 points below make $20 \\times 6 = 120$ points, and 30 students each 4 points above make $30 \\times 4 = 120$ points. Equal pull means the bigger group must sit closer.`,
      `Muvozanat nuqtasida har bir tomondagi umumiy "tortish" teng: har biri 6 ball past bo‘lgan 20 o‘quvchi $20 \\times 6 = 120$ ball, har biri 4 ball yuqori bo‘lgan 30 o‘quvchi $30 \\times 4 = 120$ ball beradi. Tortish teng bo‘lgani uchun kattaroq guruh yaqinroq turishi kerak.`,
      `В точке равновесия общая «тяга» с каждой стороны одинакова: 20 учеников по 6 баллов ниже дают $20 \\times 6 = 120$ баллов, 30 учеников по 4 балла выше — $30 \\times 4 = 120$ баллов. Тяга равна, значит большая группа должна быть ближе.`),
    h(`Mixtures: follow the pure ingredient`, `Aralashmalar: sof moddani kuzating`, `Смеси: следите за чистым веществом`),
    p(`In a mixture problem, the amount of the **pure ingredient** is percent times volume: 30 liters of a 10% acid solution contain $0.10 \\times 30 = 3$ liters of pure acid. When you pour solutions together, the volumes add and the pure amounts add. The percents do not.

A table keeps it straight. For example, how much 40% acid must be added to 30 liters of 10% acid to get a 20% mixture?`,
      `Aralashma masalasida **sof modda** miqdori foiz karra hajm: 10% li kislota eritmasining 30 litrida $0.10 \\times 30 = 3$ litr sof kislota bor. Eritmalarni qo‘shganda hajmlar qo‘shiladi va sof miqdorlar qo‘shiladi. Foizlar qo‘shilmaydi.

Jadval tartibni saqlaydi. Masalan, 20% li aralashma olish uchun 30 litr 10% li kislotaga qancha 40% li kislota qo‘shish kerak?`,
      `В задаче на смеси количество **чистого вещества** равно процент на объём: в 30 литрах 10%-го раствора кислоты $0.10 \\times 30 = 3$ литра чистой кислоты. Когда растворы сливают, объёмы складываются и количества чистого вещества складываются. Проценты — нет.

Таблица помогает не запутаться. Например, сколько 40%-й кислоты нужно добавить к 30 литрам 10%-й, чтобы получить 20%-ю смесь?`),
    p(MIX.en, MIX.uz, MIX.ru),
    ex({ title: T(`Two ways to the same mixture`, `Bitta aralashmaga ikki yo‘l`, `Два пути к одной смеси`),
      q: T(`How many liters of a 40% acid solution must be added to 30 liters of a 10% acid solution to make a 20% acid solution?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 60`, `20% li kislota eritmasini olish uchun 30 litr 10% li kislota eritmasiga necha litr 40% li kislota eritmasi qo‘shish kerak?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 60`, `Сколько литров 40%-го раствора кислоты нужно добавить к 30 литрам 10%-го раствора, чтобы получить 20%-й раствор?

(A) 10 (B) 15 (C) 20 (D) 30 (E) 60`),
      steps: [
        T(`**Table:** the last row must be 20% pure: $3 + 0.4x = 0.2(30 + x) = 6 + 0.2x$. So $0.2x = 3$ and $x = 15$.`, `**Jadval:** oxirgi qator 20% sof bo‘lishi kerak: $3 + 0.4x = 0.2(30 + x) = 6 + 0.2x$. Demak $0.2x = 3$ va $x = 15$.`, `**Таблица:** последняя строка должна быть 20%-й: $3 + 0.4x = 0.2(30 + x) = 6 + 0.2x$. Значит $0.2x = 3$ и $x = 15$.`),
        T(`**See-saw:** 20% is 10 away from 10% and 20 away from 40%. The amounts are in the opposite ratio, $20 : 10 = 2 : 1$, so there is twice as much 10% solution as 40%. Half of 30 liters is 15.`, `**Arg‘imchoq:** 20% 10% dan 10 ga, 40% dan 20 ga uzoq. Miqdorlar teskari nisbatda, $20 : 10 = 2 : 1$, demak 10% li eritma 40% lidan ikki baravar ko‘p. 30 litrning yarmi 15.`, `**Качели:** 20% отстоит от 10% на 10, а от 40% на 20. Количества в обратном отношении, $20 : 10 = 2 : 1$, значит 10%-го раствора вдвое больше, чем 40%-го. Половина от 30 литров — 15.`),
      ],
      a: T(`**Answer: (B) 15.** (E) 60 flips the ratio, putting more of the 40% solution in; then the mixture would be closer to 40% than to 10%.`, `**Javob: (B) 15.** (E) 60 nisbatni teskari qiladi va 40% li eritmani ko‘proq qo‘shadi; unda aralashma 10% dan ko‘ra 40% ga yaqinroq bo‘lardi.`, `**Ответ: (B) 15.** (E) 60 переворачивает соотношение и берёт больше 40%-го раствора; тогда смесь была бы ближе к 40%, чем к 10%.`) }),
    trap(`**Never average the percents.** Mixing equal **volumes** of 10% and 40% gives 25%, but mixing unequal volumes does not. Always weight by volume, or use the see-saw.`,
      `**Hech qachon foizlarning o‘rtachasini olmang.** 10% va 40% ning teng **hajmlarini** aralashtirish 25% beradi, lekin teng bo‘lmagan hajmlarni aralashtirish bunday emas. Doim hajm bo‘yicha vazn bering yoki arg‘imchoqdan foydalaning.`,
      `**Никогда не усредняйте проценты.** Смешав равные **объёмы** 10% и 40%, получите 25%, но с неравными объёмами так не выйдет. Всегда взвешивайте по объёму или используйте качели.`),
    tip(`Adding pure water is mixing with a 0% solution: the pure amount stays the same and only the total grows. Adding pure acid is mixing with a 100% solution.`,
      `Toza suv qo‘shish bu 0% li eritma bilan aralashtirish: sof miqdor o‘zgarmaydi, faqat jami hajm o‘sadi. Toza kislota qo‘shish bu 100% li eritma bilan aralashtirish.`,
      `Добавить чистую воду — значит смешать с 0%-м раствором: количество чистого вещества не меняется, растёт только общий объём. Добавить чистую кислоту — значит смешать со 100%-м раствором.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'stats', q: T(`In a club, the 10 men have an average weight of 80 kg and the 15 women have an average weight of 60 kg. What is the average weight of all 25 members, in kg?`, `Klubdagi 10 nafar erkakning o‘rtacha vazni 80 kg, 15 nafar ayolning o‘rtacha vazni 60 kg. Barcha 25 a’zoning o‘rtacha vazni necha kg?`, `В клубе средний вес 10 мужчин — 80 кг, а 15 женщин — 60 кг. Каков средний вес всех 25 членов клуба, в кг?`),
      ch: [M('66'), M('68'), M('70'), M('72'), M('75')], a: 1,
      ex: T(`Totals: $10 \\times 80 + 15 \\times 60 = 800 + 900 = 1700$ kg. Average: $\\frac{1700}{25} = 68$. (C) 70 is the plain average of 80 and 60; the answer must be closer to 60, because there are more women.`, `Jamilar: $10 \\times 80 + 15 \\times 60 = 800 + 900 = 1700$ kg. O‘rtacha: $\\frac{1700}{25} = 68$. (C) 70 bu 80 va 60 ning oddiy o‘rtachasi; javob 60 ga yaqinroq bo‘lishi kerak, chunki ayollar ko‘proq.`, `Суммы: $10 \\times 80 + 15 \\times 60 = 800 + 900 = 1700$ кг. Среднее: $\\frac{1700}{25} = 68$. (C) 70 — простое среднее 80 и 60; ответ должен быть ближе к 60, потому что женщин больше.`) }),
    Q({ d: 'e', shape: 'word', q: T(`40 liters of juice that is 15% fruit are mixed with 60 liters of juice that is 25% fruit. What percent of the mixture is fruit?`, `Tarkibining 15% i meva bo‘lgan 40 litr sharbat tarkibining 25% i meva bo‘lgan 60 litr sharbat bilan aralashtiriladi. Aralashmaning necha foizi meva?`, `40 литров сока с 15% фруктов смешивают с 60 литрами сока с 25% фруктов. Сколько процентов фруктов в смеси?`),
      ch: [M('15%'), M('17%'), M('18%'), M('20%'), M('21%')], a: 4,
      ex: T(`Pure fruit: $0.15 \\times 40 + 0.25 \\times 60 = 6 + 15 = 21$ liters out of 100 liters, which is 21%. (D) 20% averages the percents and ignores that there is more of the 25% juice.`, `Sof meva: $0.15 \\times 40 + 0.25 \\times 60 = 6 + 15 = 21$ litr, 100 litrdan, ya’ni 21%. (D) 20% foizlarning o‘rtachasi, 25% li sharbat ko‘proq ekanini hisobga olmaydi.`, `Чистых фруктов: $0.15 \\times 40 + 0.25 \\times 60 = 6 + 15 = 21$ литр из 100 литров, то есть 21%. (D) 20% — среднее процентов без учёта того, что 25%-го сока больше.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A shop mixes coffee that costs \\$8 per kg with coffee that costs \\$14 per kg to get a blend worth \\$10 per kg. What is the ratio of the cheaper coffee to the more expensive coffee in the blend?`, `Do‘kon kilogrammi 8 dollarlik qahvani kilogrammi 14 dollarlik qahva bilan aralashtirib, kilogrammi 10 dollarlik aralashma tayyorlaydi. Aralashmada arzon qahvaning qimmat qahvaga nisbati qanday?`, `Магазин смешивает кофе по 8 долларов за кг с кофе по 14 долларов за кг, чтобы получить смесь стоимостью 10 долларов за кг. Каково соотношение дешёвого кофе к дорогому в смеси?`),
      ch: [M('$1 : 3$'), M('$1 : 2$'), M('$1 : 1$'), M('$2 : 1$'), M('$3 : 1$')], a: 3,
      ex: T(`See-saw: \\$10 is 2 away from \\$8 and 4 away from \\$14. The amounts are in the opposite ratio: cheap to expensive is $4 : 2 = 2 : 1$. It makes sense: the blend price is closer to the cheap coffee, so there is more of it. (B) $1 : 2$ flips the ratio.`, `Arg‘imchoq: 10 dollar 8 dollardan 2 ga, 14 dollardan 4 ga uzoq. Miqdorlar teskari nisbatda: arzonning qimmatga nisbati $4 : 2 = 2 : 1$. Bu mantiqan to‘g‘ri: aralashma narxi arzon qahvaga yaqinroq, demak u ko‘proq. (B) $1 : 2$ nisbatni teskari qiladi.`, `Качели: 10 долларов отстоят от 8 на 2, а от 14 на 4. Количества в обратном отношении: дешёвый к дорогому $4 : 2 = 2 : 1$. Это логично: цена смеси ближе к дешёвому кофе, значит его больше. (B) $1 : 2$ — соотношение наоборот.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A 20-liter solution is 25% salt. How many liters of pure water must be added to make it 20% salt?`, `20 litrlik eritmaning 25% i tuz. Uni 20% li tuz eritmasiga aylantirish uchun necha litr toza suv qo‘shish kerak?`, `20-литровый раствор содержит 25% соли. Сколько литров чистой воды нужно добавить, чтобы раствор стал 20%-м?`),
      ch: [L_(5), L_(6), L_(8), L_(10), L_(25)], a: 0,
      ex: T(`The salt stays the same: $0.25 \\times 20 = 5$ liters. After adding $w$ liters of water, 5 liters must be 20% of the total: $5 = 0.2(20 + w)$, so $20 + w = 25$ and $w = 5$. (E) 25 is the new total volume, not the water added.`, `Tuz o‘zgarmaydi: $0.25 \\times 20 = 5$ litr. $w$ litr suv qo‘shgandan keyin 5 litr jamining 20% i bo‘lishi kerak: $5 = 0.2(20 + w)$, demak $20 + w = 25$ va $w = 5$. (E) 25 qo‘shilgan suv emas, yangi umumiy hajm.`, `Соль не меняется: $0.25 \\times 20 = 5$ литров. После добавления $w$ литров воды 5 литров должны составлять 20% от общего объёма: $5 = 0.2(20 + w)$, значит $20 + w = 25$ и $w = 5$. (E) 25 — новый общий объём, а не добавленная вода.`) }),
    Q({ d: 'm', shape: 'stats', q: T(`The average of 8 numbers is 15. When one more number is added, the average of the 9 numbers is 16. What number was added?`, `8 ta sonning o‘rtachasi 15. Yana bitta son qo‘shilganda 9 ta sonning o‘rtachasi 16 bo‘ladi. Qanday son qo‘shilgan?`, `Среднее 8 чисел равно 15. Когда добавили ещё одно число, среднее 9 чисел стало 16. Какое число добавили?`),
      ch: [M('16'), M('17'), M('23'), M('24'), M('25')], a: 3,
      ex: T(`Work with totals. Before: $8 \\times 15 = 120$. After: $9 \\times 16 = 144$. The new number is $144 - 120 = 24$. (A) 16 is the new average. The new number must lift all nine by 1, so it is $16 + 8 = 24$.`, `Jamilar bilan ishlang. Oldin: $8 \\times 15 = 120$. Keyin: $9 \\times 16 = 144$. Yangi son $144 - 120 = 24$. (A) 16 yangi o‘rtacha. Yangi son to‘qqiztasini 1 ga ko‘tarishi kerak, demak u $16 + 8 = 24$.`, `Работайте с суммами. До: $8 \\times 15 = 120$. После: $9 \\times 16 = 144$. Новое число $144 - 120 = 24$. (A) 16 — новое среднее. Новое число должно поднять все девять на 1, значит оно равно $16 + 8 = 24$.`) }),
    Q({ d: 'm', shape: 'stats', q: T(`Bek's average score on 4 tests is 82. What score does he need on the 5th test to raise his average to 85?`, `Bekning 4 ta testdagi o‘rtacha bali 82. O‘rtachasini 85 ga ko‘tarish uchun 5-testda qancha ball olishi kerak?`, `Средний балл Бека за 4 теста — 82. Сколько ему нужно набрать в 5-м тесте, чтобы поднять средний балл до 85?`),
      ch: [M('85'), M('88'), M('90'), M('94'), M('97')], a: 4,
      ex: T(`Needed total: $5 \\times 85 = 425$. Current total: $4 \\times 82 = 328$. The 5th score is $425 - 328 = 97$. (B) 88 adds only the 3-point gap once; the 5th test has to cover a 3-point gap for each of the 4 old tests as well.`, `Kerakli jami: $5 \\times 85 = 425$. Hozirgi jami: $4 \\times 82 = 328$. 5-ball $425 - 328 = 97$. (B) 88 da 3 balllik farq faqat bir marta qo‘shilgan; 5-test 4 ta eski testning har biri uchun ham 3 balllik farqni qoplashi kerak.`, `Нужная сумма: $5 \\times 85 = 425$. Текущая сумма: $4 \\times 82 = 328$. Пятый балл $425 - 328 = 97$. (B) 88 добавляет разницу в 3 балла только один раз; пятый тест должен покрыть по 3 балла ещё и за каждый из 4 старых тестов.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'stats', q: T(`In a company, 60% of the employees work in sales and earn an average of \\$50,000 a year. The rest earn an average of \\$40,000. What is the average salary of all employees?`, `Kompaniya xodimlarining 60% i savdoda ishlaydi va yiliga o‘rtacha 50,000 dollar oladi. Qolganlari o‘rtacha 40,000 dollar oladi. Barcha xodimlarning o‘rtacha maoshi qancha?`, `В компании 60% сотрудников работают в продажах и получают в среднем 50,000 долларов в год. Остальные получают в среднем 40,000. Какова средняя зарплата всех сотрудников?`),
      ch: [M('\\$44,000'), M('\\$45,000'), M('\\$46,000'), M('\\$47,000'), M('\\$48,000')], a: 2,
      ex: T(`The percents are the weights: $0.6 \\times 50{,}000 + 0.4 \\times 40{,}000 = 30{,}000 + 16{,}000 = 46{,}000$. (B) \\$45,000 is the plain average; the answer leans toward \\$50,000 because more people are in sales.`, `Foizlar vaznlar: $0.6 \\times 50{,}000 + 0.4 \\times 40{,}000 = 30{,}000 + 16{,}000 = 46{,}000$. (B) 45,000 dollar oddiy o‘rtacha; javob 50,000 dollarga yaqinroq, chunki savdoda ko‘proq odam ishlaydi.`, `Проценты — это веса: $0.6 \\times 50{,}000 + 0.4 \\times 40{,}000 = 30{,}000 + 16{,}000 = 46{,}000$. (B) 45,000 долларов — простое среднее; ответ ближе к 50,000, потому что в продажах больше людей.`) }),
    Q({ d: 'h', shape: 'stats', q: T(`Group A has an average score of 60 and group B has an average score of 90. The combined average of the two groups is 72. If group A has 30 people, how many people are in group B?`, `A guruhning o‘rtacha bali 60, B guruhniki 90. Ikki guruhning umumiy o‘rtachasi 72. Agar A guruhda 30 kishi bo‘lsa, B guruhda necha kishi bor?`, `Средний балл группы A — 60, группы B — 90. Общее среднее двух групп — 72. Если в группе A 30 человек, сколько человек в группе B?`),
      ch: [M('12'), M('18'), M('20'), M('30'), M('45')], a: 2,
      ex: T(`See-saw: 72 is 12 away from 60 and 18 away from 90. Sizes are in the opposite ratio: $A : B = 18 : 12 = 3 : 2$. With 30 in A, B has 20. Check: $\\frac{30 \\times 60 + 20 \\times 90}{50} = \\frac{3600}{50} = 72$. (E) 45 flips the ratio.`, `Arg‘imchoq: 72 60 dan 12 ga, 90 dan 18 ga uzoq. Hajmlar teskari nisbatda: $A : B = 18 : 12 = 3 : 2$. A da 30 kishi bo‘lsa, B da 20 kishi. Tekshiruv: $\\frac{30 \\times 60 + 20 \\times 90}{50} = \\frac{3600}{50} = 72$. (E) 45 nisbatni teskari qiladi.`, `Качели: 72 отстоит от 60 на 12, а от 90 на 18. Размеры в обратном отношении: $A : B = 18 : 12 = 3 : 2$. Если в A 30 человек, в B — 20. Проверка: $\\frac{30 \\times 60 + 20 \\times 90}{50} = \\frac{3600}{50} = 72$. (E) 45 — соотношение наоборот.`) }),
    Q({ d: 'h', shape: 'word', q: T(`A tank holds 50 liters of a solution that is 20% alcohol. 10 liters of the solution are removed and replaced with pure alcohol. What percent of the new solution is alcohol?`, `Idishda 50 litr eritma bor, uning 20% i spirt. Eritmadan 10 litr olinib, o‘rniga toza spirt quyiladi. Yangi eritmaning necha foizi spirt?`, `В баке 50 литров раствора, содержащего 20% спирта. 10 литров раствора отливают и заменяют чистым спиртом. Сколько процентов спирта в новом растворе?`),
      ch: [M('30%'), M('36%'), M('40%'), M('44%'), M('50%')], a: 1,
      ex: T(`After removing 10 liters, 40 liters remain with $0.2 \\times 40 = 8$ liters of alcohol. Adding 10 liters of pure alcohol makes 18 liters of alcohol in 50 liters: $\\frac{18}{50} = 36\\%$. (C) 40% forgets that the removed 10 liters also took 2 liters of alcohol away.`, `10 litr olingandan keyin 40 litr qoladi, unda $0.2 \\times 40 = 8$ litr spirt. 10 litr toza spirt qo‘shilsa, 50 litrda 18 litr spirt bo‘ladi: $\\frac{18}{50} = 36\\%$. (C) 40% da olingan 10 litr bilan 2 litr spirt ham chiqib ketgani unutilgan.`, `После того как отлили 10 литров, осталось 40 литров с $0.2 \\times 40 = 8$ литрами спирта. Добавив 10 литров чистого спирта, получаем 18 литров спирта в 50 литрах: $\\frac{18}{50} = 36\\%$. (C) 40% — забыли, что вместе с 10 литрами ушли 2 литра спирта.`) }),
    Q({ d: 'h', shape: 'word', q: T(`$x$ liters of a 30% solution are mixed with $y$ liters of a 60% solution to make a 50% solution. What is the ratio $x : y$?`, `30% li eritmadan $x$ litr 60% li eritmadan $y$ litr bilan aralashtirilib, 50% li eritma olinadi. $x : y$ nisbat qanday?`, `$x$ литров 30%-го раствора смешивают с $y$ литрами 60%-го и получают 50%-й раствор. Каково отношение $x : y$?`),
      ch: [M('$1 : 2$'), M('$2 : 3$'), M('$1 : 1$'), M('$3 : 2$'), M('$2 : 1$')], a: 0,
      ex: T(`50% is 20 away from 30% and 10 away from 60%. The amounts are in the opposite ratio: $x : y = 10 : 20 = 1 : 2$. The mix is closer to 60%, so there is more of the 60% solution. (E) $2 : 1$ flips it.`, `50% 30% dan 20 ga, 60% dan 10 ga uzoq. Miqdorlar teskari nisbatda: $x : y = 10 : 20 = 1 : 2$. Aralashma 60% ga yaqinroq, demak 60% li eritma ko‘proq. (E) $2 : 1$ uni teskari qiladi.`, `50% отстоит от 30% на 20, а от 60% на 10. Количества в обратном отношении: $x : y = 10 : 20 = 1 : 2$. Смесь ближе к 60%, значит 60%-го раствора больше. (E) $2 : 1$ — наоборот.`) }),
  ],
  cards: [
    card(T(`Class of 20 averages 70, class of 30 averages 80. Combined?`, `20 kishilik sinf o‘rtachasi 70, 30 kishilikniki 80. Umumiy?`, `Класс из 20 — среднее 70, класс из 30 — среднее 80. Вместе?`), T(`$\\frac{20 \\times 70 + 30 \\times 80}{50} = 76$, closer to the bigger class.`, `$\\frac{20 \\times 70 + 30 \\times 80}{50} = 76$, kattaroq sinfga yaqinroq.`, `$\\frac{20 \\times 70 + 30 \\times 80}{50} = 76$, ближе к большему классу.`)),
    card(T(`The see-saw rule?`, `Arg‘imchoq qoidasi?`, `Правило качелей?`), T(`Group sizes are in the opposite ratio to their distances from the combined average.`, `Guruhlar hajmi umumiy o‘rtachadan masofalariga teskari nisbatda.`, `Размеры групп обратно пропорциональны их расстояниям до общего среднего.`)),
    card(T(`What stays the same when you add water to a solution?`, `Eritmaga suv qo‘shganda nima o‘zgarmaydi?`, `Что не меняется, когда добавляют воду в раствор?`), T(`The amount of the pure ingredient. Only the total volume grows.`, `Sof modda miqdori. Faqat umumiy hajm o‘sadi.`, `Количество чистого вещества. Растёт только общий объём.`)),
  ],
  next: T(`**All the Quant, chapter 20, Weighted Averages:** read The Algebraic Method, The Teeter-Totter Method and Mixtures, Percents, and Ratios, then do the problem set.`,
    `**All the Quant, 20-bob, Weighted Averages:** The Algebraic Method, The Teeter-Totter Method va Mixtures, Percents, and Ratios bo‘limlarini o‘qing, keyin mashqlarni bajaring.`,
    `**All the Quant, глава 20, Weighted Averages:** прочитайте The Algebraic Method, The Teeter-Totter Method и Mixtures, Percents, and Ratios, затем решите задачи.`),
};
