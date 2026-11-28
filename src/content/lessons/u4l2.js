import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const KM = (n) => T(`${n} km`, `${n} km`, `${n} км`);
const KMH = (n) => T(`${n} km/h`, `${n} km/soat`, `${n} км/ч`);

const RTD = {
  en: `| | Rate (km/h) | Time (h) | Distance (km) |
|---|---|---|---|
| First part | 20 | 3 | 60 |
| Second part | 30 | 2 | 60 |
| **Whole trip** | ? | **5** | **120** |`,
  uz: `| | Tezlik (km/soat) | Vaqt (soat) | Masofa (km) |
|---|---|---|---|
| Birinchi qism | 20 | 3 | 60 |
| Ikkinchi qism | 30 | 2 | 60 |
| **Butun yo‘l** | ? | **5** | **120** |`,
  ru: `| | Скорость (км/ч) | Время (ч) | Расстояние (км) |
|---|---|---|---|
| Первая часть | 20 | 3 | 60 |
| Вторая часть | 30 | 2 | 60 |
| **Весь путь** | ? | **5** | **120** |`,
};

export default {
  id: 'u4l2', tags: ['rate'], atq: { ch: '22' }, og: { tags: ['rate'] },
  title: T(`Rate and motion`, `Tezlik va harakat`, `Скорость и движение`),
  stand: T(
    `After this lesson you set up any motion problem with rate times time equals distance, keep the units matched, find average speed the right way, and handle two travellers moving toward each other or chasing each other.`,
    `Bu darsdan keyin istalgan harakat masalasini "tezlik karra vaqt teng masofa" bilan tuzasiz, birliklarni moslab olasiz, o‘rtacha tezlikni to‘g‘ri topasiz va bir-biriga qarab yoki birin-ketin harakatlanayotgan ikki yo‘lovchi masalalarini yechasiz.`,
    `После этого урока вы составляете любую задачу на движение по формуле «скорость на время равно расстоянию», согласовываете единицы, правильно находите среднюю скорость и решаете задачи о двух движущихся навстречу друг другу или вдогонку.`),
  blocks: [
    h(`Rate × time = distance`, `Tezlik × vaqt = masofa`, `Скорость × время = расстояние`),
    p(`Every motion problem rests on one formula. If a car drives at 60 km per hour for 3 hours, it covers $60 \\times 3 = 180$ km. Knowing any two of the three tells you the third: $T = \\frac{D}{R}$ and $R = \\frac{D}{T}$.

For problems with more than one part, draw a small **RTD table**: one row per traveller or per part of the trip, and columns for rate, time and distance. Fill in what you know and use the formula on each row.`,
      `Har bir harakat masalasi bitta formulaga tayanadi. Agar mashina soatiga 60 km tezlikda 3 soat yursa, u $60 \\times 3 = 180$ km yo‘l bosadi. Uchtadan istalgan ikkitasini bilsangiz, uchinchisini topasiz: $T = \\frac{D}{R}$ va $R = \\frac{D}{T}$.

Bir nechta qismli masalalarda kichik **RTD jadvalini** chizing: har bir yo‘lovchi yoki yo‘lning har bir qismi uchun bitta qator, tezlik, vaqt va masofa uchun ustunlar. Bilganingizni yozing va har bir qatorga formulani qo‘llang.`,
      `Каждая задача на движение держится на одной формуле. Если машина едет со скоростью 60 км в час 3 часа, она проезжает $60 \\times 3 = 180$ км. Зная любые две величины, вы находите третью: $T = \\frac{D}{R}$ и $R = \\frac{D}{T}$.

Для задач из нескольких частей нарисуйте маленькую **таблицу RTD**: строка на каждого участника или каждую часть пути, столбцы для скорости, времени и расстояния. Заполните известное и примените формулу к каждой строке.`),
    f(T(`R \\times T = D \\qquad \\text{average speed} = \\dfrac{\\text{total distance}}{\\text{total time}}`, `R \\times T = D \\qquad \\text{o‘rtacha tezlik} = \\dfrac{\\text{umumiy masofa}}{\\text{umumiy vaqt}}`, `R \\times T = D \\qquad \\text{средняя скорость} = \\dfrac{\\text{весь путь}}{\\text{всё время}}`),
      T(`The two motion formulas`, `Harakatning ikki formulasi`, `Две формулы движения`)),
    trap(`**Match the units before you multiply.** A speed in km per **hour** and a time in **minutes** do not go together. 20 minutes at 60 km/h is not $60 \\times 20$ km; convert first: 20 minutes is $\\frac{1}{3}$ hour, so the distance is 20 km.`,
      `**Ko‘paytirishdan oldin birliklarni moslang.** Km/**soat**dagi tezlik va **daqiqa**dagi vaqt bir-biriga to‘g‘ri kelmaydi. 60 km/soat tezlikda 20 daqiqa bu $60 \\times 20$ km emas; avval o‘tkazing: 20 daqiqa $\\frac{1}{3}$ soat, demak masofa 20 km.`,
      `**Согласуйте единицы до умножения.** Скорость в км в **час** и время в **минутах** не сочетаются. 20 минут при 60 км/ч — это не $60 \\times 20$ км; сначала переведите: 20 минут — это $\\frac{1}{3}$ часа, значит расстояние 20 км.`),
    h(`Average speed is not the average of the speeds`, `O‘rtacha tezlik tezliklarning o‘rtachasi emas`, `Средняя скорость — не среднее скоростей`),
    p(`If you drive 60 km at 20 km/h and then 60 km at 30 km/h, your average speed is **not** $\\frac{20 + 30}{2} = 25$. Fill in the table:`,
      `Agar 60 km ni 20 km/soat bilan, keyin 60 km ni 30 km/soat bilan yursangiz, o‘rtacha tezligingiz $\\frac{20 + 30}{2} = 25$ **emas**. Jadvalni to‘ldiring:`,
      `Если вы проехали 60 км со скоростью 20 км/ч, а потом 60 км со скоростью 30 км/ч, средняя скорость **не** равна $\\frac{20 + 30}{2} = 25$. Заполните таблицу:`),
    p(RTD.en, RTD.uz, RTD.ru),
    p(`The whole trip is 120 km in 5 hours, so the average speed is $\\frac{120}{5} = 24$ km/h. Always find the **total distance** and the **total time**, then divide.`,
      `Butun yo‘l 5 soatda 120 km, demak o‘rtacha tezlik $\\frac{120}{5} = 24$ km/soat. Doim **umumiy masofani** va **umumiy vaqtni** toping, keyin bo‘ling.`,
      `Весь путь — 120 км за 5 часов, значит средняя скорость $\\frac{120}{5} = 24$ км/ч. Всегда находите **весь путь** и **всё время**, затем делите.`),
    why(`You spend more time at the slow speed (3 hours) than at the fast one (2 hours), so the slow speed counts for more. A plain average of 20 and 30 gives them equal weight, which would only be right if you drove each speed for the same **time**, not the same distance.`,
      `Siz sekin tezlikda (3 soat) tezkor tezlikdagidan (2 soat) ko‘proq vaqt o‘tkazasiz, shuning uchun sekin tezlik ko‘proq hisobga olinadi. 20 va 30 ning oddiy o‘rtachasi ularga teng og‘irlik beradi, bu faqat har bir tezlikda bir xil masofa emas, bir xil **vaqt** yurganingizda to‘g‘ri bo‘lardi.`,
      `На медленной скорости вы проводите больше времени (3 часа), чем на быстрой (2 часа), поэтому медленная скорость весит больше. Простое среднее 20 и 30 даёт им равный вес, а это верно только если на каждой скорости вы ехали одинаковое **время**, а не одинаковое расстояние.`),
    h(`Two travellers: add or subtract the rates`, `Ikki yo‘lovchi: tezliklarni qo‘shing yoki ayiring`, `Два участника: складывайте или вычитайте скорости`),
    p(`When two people move at the same time, think about how fast the **gap** between them changes:
- **Toward each other** (or apart, in opposite directions): the gap changes by the **sum** of their speeds.
- **Same direction**, one chasing the other: the gap closes at the **difference** of their speeds.

Then use $\\text{time} = \\dfrac{\\text{gap}}{\\text{speed of the gap}}$.`,
      `Ikki kishi bir vaqtda harakatlansa, ular orasidagi **masofa** qanchalik tez o‘zgarishini o‘ylang:
- **Bir-biriga qarab** (yoki qarama-qarshi tomonlarga): masofa ularning tezliklari **yig‘indisi** bilan o‘zgaradi.
- **Bir tomonga**, biri ikkinchisini quvsa: masofa tezliklar **ayirmasi** bilan qisqaradi.

Keyin $\\text{vaqt} = \\dfrac{\\text{masofa}}{\\text{masofaning o‘zgarish tezligi}}$ dan foydalaning.`,
      `Когда двое движутся одновременно, думайте о том, как быстро меняется **расстояние** между ними:
- **Навстречу друг другу** (или в противоположные стороны): расстояние меняется на **сумму** скоростей.
- **В одну сторону**, один догоняет другого: расстояние сокращается на **разность** скоростей.

Затем используйте $\\text{время} = \\dfrac{\\text{расстояние}}{\\text{скорость сближения}}$.`),
    ex({ title: T(`A chase with a head start`, `Oldinroq chiqqanni quvish`, `Погоня с форой`),
      q: T(`A car leaves a city at 60 km/h. One hour later a second car leaves the same city on the same road at 80 km/h. How many hours after it leaves will the second car catch the first?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`, `Mashina shahardan 60 km/soat tezlikda chiqadi. Bir soatdan keyin ikkinchi mashina xuddi shu shahardan xuddi shu yo‘l bo‘ylab 80 km/soat tezlikda chiqadi. Ikkinchi mashina chiqqanidan necha soat keyin birinchisiga yetib oladi?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`, `Машина выезжает из города со скоростью 60 км/ч. Через час из того же города по той же дороге выезжает вторая машина со скоростью 80 км/ч. Через сколько часов после выезда вторая машина догонит первую?

(A) 1 (B) 2 (C) 3 (D) 4 (E) 6`),
      steps: [
        T(`**The gap when the chase starts:** in its head-start hour the first car covers 60 km.`, `**Quvish boshlanganda oradagi masofa:** oldinroq chiqqan bir soatida birinchi mashina 60 km yuradi.`, `**Расстояние в начале погони:** за час форы первая машина проезжает 60 км.`),
        T(`**How fast the gap closes:** same direction, so subtract: $80 - 60 = 20$ km/h.`, `**Masofa qanchalik tez qisqaradi:** bir tomonga, demak ayiring: $80 - 60 = 20$ km/soat.`, `**Как быстро сокращается расстояние:** в одну сторону, значит вычитаем: $80 - 60 = 20$ км/ч.`),
        T(`**Time:** $\\frac{60}{20} = 3$ hours. Check: in 3 hours the second car covers 240 km; the first car has driven 4 hours, also 240 km.`, `**Vaqt:** $\\frac{60}{20} = 3$ soat. Tekshiruv: 3 soatda ikkinchi mashina 240 km yuradi; birinchi mashina 4 soat yurgan, u ham 240 km.`, `**Время:** $\\frac{60}{20} = 3$ часа. Проверка: за 3 часа вторая машина проезжает 240 км; первая едет уже 4 часа — тоже 240 км.`),
      ],
      a: T(`**Answer: (C) 3.** (D) 4 is the first car's driving time; adding the speeds instead of subtracting gives a much smaller number.`, `**Javob: (C) 3.** (D) 4 birinchi mashinaning yurgan vaqti; tezliklarni ayirish o‘rniga qo‘shsangiz, ancha kichik son chiqadi.`, `**Ответ: (C) 3.** (D) 4 — время в пути первой машины; если сложить скорости вместо вычитания, получится намного меньшее число.`) }),
    tip(`When a question gives a total time or a total distance for two parts, call one part $t$ and the other "total minus $t$". One letter keeps the algebra short: 5 hours in total becomes $t$ and $5 - t$.`,
      `Savol ikki qism uchun umumiy vaqt yoki umumiy masofani bersa, bir qismni $t$, ikkinchisini "jami minus $t$" deb oling. Bitta harf algebrani qisqa qiladi: jami 5 soat $t$ va $5 - t$ bo‘ladi.`,
      `Если дано общее время или общее расстояние для двух частей, обозначьте одну часть $t$, а другую «всего минус $t$». Одна буква сокращает алгебру: 5 часов всего превращаются в $t$ и $5 - t$.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'word', q: T(`A runner runs at a steady 12 km/h. How many minutes does she need to run 3 km?`, `Yuguruvchi bir maromda 12 km/soat tezlikda yuguradi. 3 km yugurishi uchun unga necha daqiqa kerak?`, `Бегунья бежит с постоянной скоростью 12 км/ч. Сколько минут ей нужно, чтобы пробежать 3 км?`),
      ch: [M('4'), M('15'), M('25'), M('36'), M('40')], a: 1,
      ex: T(`$T = \\frac{D}{R} = \\frac{3}{12} = \\frac{1}{4}$ hour, which is 15 minutes. (C) 25 misreads 0.25 hours as 25 minutes; (A) 4 is $12 \\div 3$, upside down.`, `$T = \\frac{D}{R} = \\frac{3}{12} = \\frac{1}{4}$ soat, ya’ni 15 daqiqa. (C) 25 da 0.25 soat 25 daqiqa deb o‘qilgan; (A) 4 bu $12 \\div 3$, teskari bo‘lingan.`, `$T = \\frac{D}{R} = \\frac{3}{12} = \\frac{1}{4}$ часа, то есть 15 минут. (C) 25 — прочитали 0.25 часа как 25 минут; (A) 4 — это $12 \\div 3$, деление наоборот.`) }),
    Q({ d: 'e', shape: 'word', q: T(`Two trains start 300 km apart at the same time and travel toward each other on parallel tracks, one at 70 km/h and the other at 80 km/h. How far has the slower train travelled when they meet?`, `Ikki poyezd bir vaqtda bir-biridan 300 km uzoqlikdan yo‘lga chiqib, parallel yo‘llarda bir-biriga qarab harakatlanadi, biri 70 km/soat, ikkinchisi 80 km/soat tezlikda. Ular uchrashganda sekinroq poyezd qancha yo‘l bosgan bo‘ladi?`, `Два поезда одновременно выходят навстречу друг другу по параллельным путям с расстояния 300 км, один со скоростью 70 км/ч, другой 80 км/ч. Какое расстояние проедет более медленный поезд к моменту встречи?`),
      ch: [KM(140), KM(150), KM(160), KM(210), KM(280)], a: 0,
      ex: T(`Toward each other, so the gap closes at $70 + 80 = 150$ km/h. They meet after $\\frac{300}{150} = 2$ hours. The slower train covers $70 \\times 2 = 140$ km. (C) 160 km is the faster train; (B) 150 km assumes they meet halfway.`, `Bir-biriga qarab, demak masofa $70 + 80 = 150$ km/soat tezlikda qisqaradi. Ular $\\frac{300}{150} = 2$ soatdan keyin uchrashadi. Sekinroq poyezd $70 \\times 2 = 140$ km yuradi. (C) 160 km tezroq poyezd; (B) 150 km da ular yarim yo‘lda uchrashadi deb faraz qilingan.`, `Навстречу друг другу, значит расстояние сокращается со скоростью $70 + 80 = 150$ км/ч. Они встретятся через $\\frac{300}{150} = 2$ часа. Медленный поезд проедет $70 \\times 2 = 140$ км. (C) 160 км — быстрый поезд; (B) 150 км предполагает встречу на середине.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Jasur drives from home to his office at 60 km/h and returns along the same road at 40 km/h. What is his average speed for the round trip, in km/h?`, `Jasur uyidan ishxonasiga 60 km/soat tezlikda boradi va xuddi shu yo‘ldan 40 km/soat tezlikda qaytadi. Borib-kelishdagi o‘rtacha tezligi necha km/soat?`, `Жасур едет из дома в офис со скоростью 60 км/ч и возвращается по той же дороге со скоростью 40 км/ч. Какова его средняя скорость за всю поездку туда и обратно, в км/ч?`),
      ch: [M('40'), M('45'), M('48'), M('50'), M('100')], a: 2,
      ex: T(`The distance is not given, so pick a smart one that both speeds divide: 120 km. Going takes 2 hours, returning takes 3 hours. Total: 240 km in 5 hours, so $\\frac{240}{5} = 48$. (D) 50 is the plain average of the speeds.`, `Masofa berilmagan, shuning uchun ikkala tezlikka bo‘linadigan qulay masofani tanlang: 120 km. Borish 2 soat, qaytish 3 soat oladi. Jami: 5 soatda 240 km, demak $\\frac{240}{5} = 48$. (D) 50 tezliklarning oddiy o‘rtachasi.`, `Расстояние не дано, поэтому выберите удобное, которое делится на обе скорости: 120 км. Туда 2 часа, обратно 3 часа. Всего 240 км за 5 часов, значит $\\frac{240}{5} = 48$. (D) 50 — простое среднее скоростей.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Car A leaves a town at 60 km/h. One hour later, car B leaves the same town on the same road at 80 km/h. How many hours after car B leaves does it catch car A?`, `A mashina shahardan 60 km/soat tezlikda chiqadi. Bir soatdan keyin B mashina xuddi shu shahardan xuddi shu yo‘l bo‘ylab 80 km/soat tezlikda chiqadi. B mashina chiqqanidan necha soat keyin A ga yetib oladi?`, `Машина A выезжает из города со скоростью 60 км/ч. Через час машина B выезжает из того же города по той же дороге со скоростью 80 км/ч. Через сколько часов после выезда машина B догонит A?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('6')], a: 2,
      ex: T(`Head start: 60 km. Closing speed: $80 - 60 = 20$ km/h. Time: $\\frac{60}{20} = 3$ hours. (D) 4 is how long car A has been driving at that moment.`, `Oldinlik: 60 km. Yaqinlashish tezligi: $80 - 60 = 20$ km/soat. Vaqt: $\\frac{60}{20} = 3$ soat. (D) 4 bu o‘sha paytda A mashina qancha yurgani.`, `Фора: 60 км. Скорость сближения: $80 - 60 = 20$ км/ч. Время: $\\frac{60}{20} = 3$ часа. (D) 4 — сколько к этому моменту едет машина A.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Nilufar drove for 5 hours and covered 310 km. She drove part of the time at 70 km/h and the rest at 50 km/h. How many hours did she drive at 70 km/h?`, `Nilufar 5 soat haydab, 310 km yo‘l bosdi. U vaqtning bir qismida 70 km/soat, qolganida 50 km/soat tezlikda haydadi. U necha soat 70 km/soat tezlikda haydagan?`, `Нилуфар ехала 5 часов и проехала 310 км. Часть времени она ехала со скоростью 70 км/ч, остальное — 50 км/ч. Сколько часов она ехала со скоростью 70 км/ч?`),
      ch: [M('1.5'), M('2'), M('2.5'), M('3'), M('3.5')], a: 3,
      ex: T(`Let $t$ be the hours at 70, so $5 - t$ hours at 50. Distances add up: $70t + 50(5 - t) = 310$, so $20t + 250 = 310$ and $t = 3$. Check: $210 + 100 = 310$. (B) 2 is the time at 50 km/h.`, `70 dagi soatlar $t$ bo‘lsin, unda 50 da $5 - t$ soat. Masofalar qo‘shiladi: $70t + 50(5 - t) = 310$, demak $20t + 250 = 310$ va $t = 3$. Tekshiruv: $210 + 100 = 310$. (B) 2 bu 50 km/soatdagi vaqt.`, `Пусть $t$ — часы со скоростью 70, тогда $5 - t$ часов со скоростью 50. Расстояния складываются: $70t + 50(5 - t) = 310$, значит $20t + 250 = 310$ и $t = 3$. Проверка: $210 + 100 = 310$. (B) 2 — время на скорости 50 км/ч.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Bek and Sardor start from the same point at the same time and walk in opposite directions, Bek at 5 km/h and Sardor at 4 km/h. After how many minutes will they be 6 km apart?`, `Bek va Sardor bir nuqtadan bir vaqtda qarama-qarshi tomonlarga yura boshlaydi, Bek 5 km/soat, Sardor 4 km/soat tezlikda. Necha daqiqadan keyin ular orasidagi masofa 6 km bo‘ladi?`, `Бек и Сардор одновременно выходят из одной точки и идут в противоположные стороны: Бек со скоростью 5 км/ч, Сардор 4 км/ч. Через сколько минут расстояние между ними будет 6 км?`),
      ch: [M('24'), M('30'), M('36'), M('40'), M('360')], a: 3,
      ex: T(`Opposite directions, so the gap grows at $5 + 4 = 9$ km/h. Time: $\\frac{6}{9} = \\frac{2}{3}$ hour, which is 40 minutes. (E) 360 subtracts the speeds, as if they walked the same way.`, `Qarama-qarshi tomonlarga, demak masofa $5 + 4 = 9$ km/soat tezlikda o‘sadi. Vaqt: $\\frac{6}{9} = \\frac{2}{3}$ soat, ya’ni 40 daqiqa. (E) 360 da tezliklar ayirilgan, go‘yo ular bir tomonga yurgandek.`, `В противоположные стороны, значит расстояние растёт со скоростью $5 + 4 = 9$ км/ч. Время: $\\frac{6}{9} = \\frac{2}{3}$ часа, то есть 40 минут. (E) 360 — вычли скорости, как будто они идут в одну сторону.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'word', q: T(`A runner covers the first half of a 12 km course at 8 km/h and the second half at 12 km/h. What is her average speed for the whole course, in km/h?`, `Yuguruvchi 12 km lik yo‘lning birinchi yarmini 8 km/soat, ikkinchi yarmini 12 km/soat tezlikda bosib o‘tadi. Butun yo‘ldagi o‘rtacha tezligi necha km/soat?`, `Бегунья пробегает первую половину 12-километровой трассы со скоростью 8 км/ч, а вторую — 12 км/ч. Какова её средняя скорость на всей трассе, в км/ч?`),
      ch: [M('9.6'), M('10'), M('10.4'), M('10.8'), M('11')], a: 0,
      ex: T(`Each half is 6 km. Times: $\\frac{6}{8} = 0.75$ hour and $\\frac{6}{12} = 0.5$ hour, 1.25 hours in total. Average: $\\frac{12}{1.25} = 9.6$. (B) 10 is the plain average of 8 and 12; the true average is lower because she spends longer at the slower speed.`, `Har bir yarmi 6 km. Vaqtlar: $\\frac{6}{8} = 0.75$ soat va $\\frac{6}{12} = 0.5$ soat, jami 1.25 soat. O‘rtacha: $\\frac{12}{1.25} = 9.6$. (B) 10 bu 8 va 12 ning oddiy o‘rtachasi; haqiqiy o‘rtacha pastroq, chunki u sekin tezlikda ko‘proq vaqt o‘tkazadi.`, `Каждая половина — 6 км. Время: $\\frac{6}{8} = 0.75$ часа и $\\frac{6}{12} = 0.5$ часа, всего 1.25 часа. Средняя: $\\frac{12}{1.25} = 9.6$. (B) 10 — простое среднее 8 и 12; настоящая средняя ниже, потому что на медленной скорости она бежит дольше.`) }),
    Q({ d: 'h', shape: 'word', q: T(`A driver wants to average 60 km/h over a 120 km trip. She drives the first 60 km at 40 km/h. At what speed must she drive the remaining 60 km?`, `Haydovchi 120 km lik safarda o‘rtacha 60 km/soat tezlikka erishmoqchi. U birinchi 60 km ni 40 km/soat tezlikda yuradi. Qolgan 60 km ni qanday tezlikda yurishi kerak?`, `Водитель хочет проехать 120 км со средней скоростью 60 км/ч. Первые 60 км она едет со скоростью 40 км/ч. С какой скоростью ей нужно проехать оставшиеся 60 км?`),
      ch: [KMH(60), KMH(80), KMH(90), KMH(100), KMH(120)], a: 4,
      ex: T(`An average of 60 over 120 km means a total time of $\\frac{120}{60} = 2$ hours. The first part already took $\\frac{60}{40} = 1.5$ hours, leaving 0.5 hour for 60 km: $\\frac{60}{0.5} = 120$ km/h. (B) 80 is the speed that "balances" 40 to make 60 in a plain average, which ignores time.`, `120 km da o‘rtacha 60 degani umumiy vaqt $\\frac{120}{60} = 2$ soat. Birinchi qism allaqachon $\\frac{60}{40} = 1.5$ soat oldi, 60 km uchun 0.5 soat qoldi: $\\frac{60}{0.5} = 120$ km/soat. (B) 80 oddiy o‘rtachada 40 ni 60 ga "tenglashtiradigan" tezlik, u vaqtni hisobga olmaydi.`, `Средняя 60 на 120 км означает общее время $\\frac{120}{60} = 2$ часа. Первая часть уже заняла $\\frac{60}{40} = 1.5$ часа, на 60 км осталось 0.5 часа: $\\frac{60}{0.5} = 120$ км/ч. (B) 80 — скорость, которая в простом среднем «уравновешивает» 40 до 60, но это не учитывает время.`) }),
    Q({ d: 'h', shape: 'word', q: T(`Sara leaves home walking at 4 km/h. Thirty minutes later her brother leaves home by bicycle along the same path at 12 km/h. How many minutes after he leaves does he catch up with her?`, `Sara uyidan 4 km/soat tezlikda piyoda chiqadi. O‘ttiz daqiqadan keyin akasi uydan xuddi shu yo‘l bo‘ylab velosipedda 12 km/soat tezlikda chiqadi. U chiqqanidan necha daqiqa keyin Saraga yetib oladi?`, `Сара выходит из дома пешком со скоростью 4 км/ч. Через тридцать минут её брат выезжает из дома на велосипеде по той же дороге со скоростью 12 км/ч. Через сколько минут после выезда он её догонит?`),
      ch: [M('10'), M('15'), M('20'), M('30'), M('45')], a: 1,
      ex: T(`In her 30-minute head start Sara walks $4 \\times 0.5 = 2$ km. The gap closes at $12 - 4 = 8$ km/h. Time: $\\frac{2}{8} = 0.25$ hour, which is 15 minutes. (C) 20 forgets to convert the head start to hours.`, `30 daqiqalik oldinligida Sara $4 \\times 0.5 = 2$ km yuradi. Masofa $12 - 4 = 8$ km/soat tezlikda qisqaradi. Vaqt: $\\frac{2}{8} = 0.25$ soat, ya’ni 15 daqiqa. (C) 20 da oldinlik soatga o‘tkazilmagan.`, `За 30 минут форы Сара проходит $4 \\times 0.5 = 2$ км. Расстояние сокращается со скоростью $12 - 4 = 8$ км/ч. Время: $\\frac{2}{8} = 0.25$ часа, то есть 15 минут. (C) 20 — не перевели фору в часы.`) }),
    Q({ d: 'h', shape: 'word', q: T(`Two cars start at the same time from towns 360 km apart and drive toward each other. One car is 20 km/h faster than the other. They meet after 3 hours. What is the speed of the faster car?`, `Ikki mashina bir vaqtda bir-biridan 360 km uzoqlikdagi shaharlardan chiqib, bir-biriga qarab yuradi. Bir mashina ikkinchisidan 20 km/soat tezroq. Ular 3 soatdan keyin uchrashadi. Tezroq mashinaning tezligi qancha?`, `Две машины одновременно выезжают навстречу друг другу из городов на расстоянии 360 км. Одна машина на 20 км/ч быстрее другой. Они встречаются через 3 часа. Какова скорость более быстрой машины?`),
      ch: [KMH(50), KMH(55), KMH(60), KMH(65), KMH(70)], a: 4,
      ex: T(`Their combined speed covers 360 km in 3 hours: $\\frac{360}{3} = 120$ km/h. So $v + (v + 20) = 120$, $v = 50$, and the faster car goes 70 km/h. (A) 50 is the slower car; (C) 60 ignores the 20 km/h difference.`, `Ularning umumiy tezligi 3 soatda 360 km ni bosadi: $\\frac{360}{3} = 120$ km/soat. Demak $v + (v + 20) = 120$, $v = 50$, tezroq mashina esa 70 km/soat yuradi. (A) 50 sekinroq mashina; (C) 60 da 20 km/soatlik farq hisobga olinmagan.`, `Вместе они проезжают 360 км за 3 часа: $\\frac{360}{3} = 120$ км/ч. Значит $v + (v + 20) = 120$, $v = 50$, а быстрая машина едет 70 км/ч. (A) 50 — медленная машина; (C) 60 не учитывает разницу в 20 км/ч.`) }),
  ],
  cards: [
    card(T(`How do you find average speed?`, `O‘rtacha tezlik qanday topiladi?`, `Как найти среднюю скорость?`), T(`Total distance divided by total time. Never just average the speeds.`, `Umumiy masofani umumiy vaqtga bo‘ling. Hech qachon tezliklarning oddiy o‘rtachasini olmang.`, `Весь путь разделить на всё время. Никогда не берите просто среднее скоростей.`)),
    card(T(`Two people move toward each other. Rate of the gap?`, `Ikki kishi bir-biriga qarab harakatlanmoqda. Oradagi masofa qanday tezlikda o‘zgaradi?`, `Двое движутся навстречу. С какой скоростью меняется расстояние?`), T(`The sum of their speeds. If one chases the other in the same direction, the difference.`, `Tezliklari yig‘indisi bilan. Agar biri ikkinchisini bir tomonga quvsa, ayirmasi bilan.`, `Сумма их скоростей. Если один догоняет другого в одном направлении — разность.`)),
    card(T(`20 minutes at 60 km/h is how far?`, `60 km/soat tezlikda 20 daqiqa qancha masofa?`, `20 минут при 60 км/ч — это сколько?`), T(`20 km. Convert minutes to hours first: 20 minutes is $\\frac{1}{3}$ hour.`, `20 km. Avval daqiqani soatga o‘tkazing: 20 daqiqa $\\frac{1}{3}$ soat.`, `20 км. Сначала переведите минуты в часы: 20 минут — это $\\frac{1}{3}$ часа.`)),
  ],
  next: T(`**All the Quant, chapter 22, Rates and Work:** read Basic Motion, Matching Units in the RTD Chart, Multiple Rates, Relative Rates and Average Rate: Find the Total Time. Work problems come in the next lesson, so leave the problem set until Lesson 4.3.`,
    `**All the Quant, 22-bob, Rates and Work:** Basic Motion, Matching Units in the RTD Chart, Multiple Rates, Relative Rates va Average Rate: Find the Total Time bo‘limlarini o‘qing. Ish masalalari keyingi darsda, shuning uchun bob mashqlarini 4.3-darsgacha qoldiring.`,
    `**All the Quant, глава 22, Rates and Work:** прочитайте Basic Motion, Matching Units in the RTD Chart, Multiple Rates, Relative Rates и Average Rate: Find the Total Time. Задачи на работу будут в следующем уроке, поэтому задачи главы оставьте до урока 4.3.`),
};
