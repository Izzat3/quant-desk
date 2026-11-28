import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const HEAD = (a, b) => `| ${a} | ${b} |
|---|---|
`;

const TBL = {
  en: HEAD('Words', 'Math') + `| is, was, will be, equals | $=$ |
| of (with a fraction or percent) | $\\times$ |
| more than, increased by, older than | $+$ |
| less than, decreased by, younger than | $-$, in reverse order |
| times as many, twice | $\\times$ |
| per, for each, out of | $\\div$ |
| what, how many, a number | a letter such as $x$ |`,
  uz: HEAD('So‘zlar', 'Matematika') + `| teng, bo‘ladi, edi | $=$ |
| ...ning (kasr yoki foiz bilan) | $\\times$ |
| ...dan ko‘p, ...ga oshdi, ...dan katta (yoshda) | $+$ |
| ...dan kam, ...ga kamaydi, ...dan kichik (yoshda) | $-$, teskari tartibda |
| ... marta ko‘p, ikki baravar | $\\times$ |
| har bir ... uchun, ...dan | $\\div$ |
| nima, nechta, qandaydir son | $x$ kabi harf |`,
  ru: HEAD('Слова', 'Математика') + `| равно, есть, был, будет | $=$ |
| от (с дробью или процентом) | $\\times$ |
| больше на, увеличили на, старше на | $+$ |
| меньше на, уменьшили на, младше на | $-$, в обратном порядке |
| в ... раз больше, вдвое | $\\times$ |
| за каждый, на каждый, из | $\\div$ |
| что, сколько, некоторое число | буква, например $x$ |`,
};

export default {
  id: 'u4l1', tags: ['word'], atq: { ch: '17' }, og: { tags: ['word'], diff: ['e', 'm'] },
  title: T(`Translations`, `Matnni tenglamaga o‘girish`, `Перевод текста в уравнения`),
  stand: T(
    `After this lesson you turn GMAT sentences into equations word by word, keep units straight, set up age and money problems with a small table, and solve "only whole numbers make sense" problems by writing out the possible cases.`,
    `Bu darsdan keyin GMAT jumlalarini so‘zma-so‘z tenglamaga aylantirasiz, o‘lchov birliklarini chalkashtirmaysiz, yosh va pul masalalarini kichik jadval bilan tuzasiz, "faqat butun sonlar ma’noga ega" masalalarni esa mumkin bo‘lgan holatlarni yozib chiqib yechasiz.`,
    `После этого урока вы переводите фразы GMAT в уравнения слово за словом, не путаете единицы измерения, решаете задачи на возраст и деньги с помощью маленькой таблицы и задачи, где имеют смысл только целые числа, перебирая возможные случаи.`),
  blocks: [
    h(`Words into math`, `So‘zlardan matematikaga`, `Из слов в математику`),
    p(`About a third of GMAT Quant questions are word problems. The math inside them is usually easy; the hard part is writing the right equation. Go **one phrase at a time**: name each unknown with a letter, write down what that letter means (for example "$t$ = price of the tie in dollars"), and translate each phrase with the dictionary below.`,
      `GMAT Quant savollarining taxminan uchdan biri matnli masalalar. Ularning ichidagi matematika odatda oson; qiyini to‘g‘ri tenglamani yozish. **Bir vaqtda bitta ibora** bilan ishlang: har bir noma’lumni harf bilan belgilang, shu harf nimani anglatishini yozib qo‘ying (masalan, "$t$ = galstuk narxi, dollarda") va har bir iborani quyidagi lug‘at bilan tarjima qiling.`,
      `Примерно треть вопросов GMAT Quant — текстовые задачи. Математика внутри обычно простая; трудно составить правильное уравнение. Идите **по одной фразе**: обозначьте каждое неизвестное буквой, запишите, что эта буква значит (например, «$t$ = цена галстука в долларах»), и переведите каждую фразу по словарю ниже.`),
    p(TBL.en, TBL.uz, TBL.ru),
    trap(`**"Less than" flips the order.** "8 less than twice the price of the tie" is $2t - 8$, not $8 - 2t$. Read it as "start with twice the price, then take 8 away". The same goes for "subtracted from": "5 subtracted from $x$" is $x - 5$.`,
      `**"...dan kam" tartibni teskari qiladi.** "Galstuk narxining ikki baravaridan 8 kam" bu $2t - 8$, $8 - 2t$ emas. Uni "narxning ikki baravarini oling, keyin 8 ni olib tashlang" deb o‘qing. "...dan ayirilgan" ham shunday: "$x$ dan 5 ayirilgan" bu $x - 5$.`,
      `**«Меньше на» переворачивает порядок.** «На 8 меньше удвоенной цены галстука» — это $2t - 8$, а не $8 - 2t$. Читайте так: «возьмите удвоенную цену и отнимите 8». То же с «вычесть из»: «из $x$ вычесть 5» — это $x - 5$.`),
    ex({ title: T(`Two prices`, `Ikki narx`, `Две цены`),
      q: T(`The price of a shirt is \\$8 less than twice the price of a tie. Together the shirt and the tie cost \\$52. What is the price of the shirt?

(A) \\$20 (B) \\$24 (C) \\$28 (D) \\$32 (E) \\$36`, `Ko‘ylak narxi galstuk narxining ikki baravaridan 8 dollar kam. Ko‘ylak va galstuk birga 52 dollar turadi. Ko‘ylak narxi qancha?

(A) 20 dollar (B) 24 dollar (C) 28 dollar (D) 32 dollar (E) 36 dollar`, `Рубашка стоит на 8 долларов меньше, чем удвоенная цена галстука. Вместе рубашка и галстук стоят 52 доллара. Сколько стоит рубашка?

(A) 20 долларов (B) 24 доллара (C) 28 долларов (D) 32 доллара (E) 36 долларов`),
      steps: [
        T(`**Name the unknowns:** $s$ = shirt, $t$ = tie, in dollars.`, `**Noma’lumlarni belgilang:** $s$ = ko‘ylak, $t$ = galstuk, dollarda.`, `**Обозначьте неизвестные:** $s$ — рубашка, $t$ — галстук, в долларах.`),
        T(`**Translate each sentence:** $s = 2t - 8$ and $s + t = 52$.`, `**Har bir jumlani tarjima qiling:** $s = 2t - 8$ va $s + t = 52$.`, `**Переведите каждое предложение:** $s = 2t - 8$ и $s + t = 52$.`),
        T(`**Solve:** substitute: $2t - 8 + t = 52$, so $3t = 60$ and $t = 20$. Then $s = 2(20) - 8 = 32$.`, `**Yeching:** o‘rniga qo‘ying: $2t - 8 + t = 52$, demak $3t = 60$ va $t = 20$. Keyin $s = 2(20) - 8 = 32$.`, `**Решите:** подставьте: $2t - 8 + t = 52$, значит $3t = 60$ и $t = 20$. Тогда $s = 2(20) - 8 = 32$.`),
      ],
      a: T(`**Answer: (D) \\$32.** (A) \\$20 is the tie. Before you click, reread what the question asks for.`, `**Javob: (D) 32 dollar.** (A) 20 dollar bu galstuk narxi. Bosishdan oldin savol nimani so‘rayotganini qayta o‘qing.`, `**Ответ: (D) 32 доллара.** (A) 20 долларов — это галстук. Прежде чем нажать, перечитайте, что спрашивают.`) }),
    h(`Keep the units straight`, `O‘lchov birliklarini chalkashtirmang`, `Следите за единицами`),
    p(`Word problems mix units on purpose: minutes and hours, cents and dollars, meters and kilometers. Write the unit next to every number and convert **before** you combine numbers. A printer that prints 40 pages per minute needs $6{,}000 \\div 40 = 150$ minutes for 6,000 pages. If the question asks for hours, the answer is $150 \\div 60 = 2.5$, and 150 will certainly be among the wrong choices.`,
      `Matnli masalalar birliklarni ataylab aralashtiradi: daqiqa va soat, sent va dollar, metr va kilometr. Har bir son yoniga birligini yozing va sonlarni birlashtirishdan **oldin** o‘tkazing. Daqiqasiga 40 bet chop etadigan printerga 6,000 bet uchun $6{,}000 \\div 40 = 150$ daqiqa kerak. Savol soatni so‘rasa, javob $150 \\div 60 = 2.5$, 150 esa albatta noto‘g‘ri variantlar orasida bo‘ladi.`,
      `Текстовые задачи нарочно смешивают единицы: минуты и часы, центы и доллары, метры и километры. Пишите единицу рядом с каждым числом и переводите **до того**, как складывать числа. Принтеру, который печатает 40 страниц в минуту, на 6,000 страниц нужно $6{,}000 \\div 40 = 150$ минут. Если спрашивают часы, ответ $150 \\div 60 = 2.5$, а 150 наверняка будет среди неверных вариантов.`),
    h(`Ages: draw a small table`, `Yoshlar: kichik jadval chizing`, `Возраст: нарисуйте маленькую таблицу`),
    p(`Age problems talk about "now", "$n$ years ago" and "in $n$ years". Make one row per person and one column per time. The key fact: **everyone ages by the same number of years.** If Laylo is $L$ now, she was $L - 5$ five years ago and will be $L + 6$ in six years.`,
      `Yosh masalalari "hozir", "$n$ yil oldin" va "$n$ yildan keyin" haqida gapiradi. Har bir odam uchun bitta qator, har bir vaqt uchun bitta ustun qiling. Asosiy fakt: **hamma bir xil yilga qariydi.** Agar Laylo hozir $L$ yoshda bo‘lsa, besh yil oldin $L - 5$ yoshda bo‘lgan va olti yildan keyin $L + 6$ yoshda bo‘ladi.`,
      `Задачи на возраст говорят о «сейчас», «$n$ лет назад» и «через $n$ лет». Сделайте по строке на человека и по столбцу на момент времени. Главный факт: **все стареют на одинаковое число лет.** Если Лайло сейчас $L$ лет, пять лет назад ей было $L - 5$, а через шесть лет будет $L + 6$.`),
    ex({ title: T(`An age problem`, `Yosh masalasi`, `Задача на возраст`),
      q: T(`Kamol is 3 times as old as Laylo. In 6 years, Kamol will be twice as old as Laylo. How old is Laylo now?

(A) 3 (B) 6 (C) 9 (D) 12 (E) 18`, `Kamol Laylodan 3 marta katta. 6 yildan keyin Kamol Laylodan 2 marta katta bo‘ladi. Laylo hozir necha yoshda?

(A) 3 (B) 6 (C) 9 (D) 12 (E) 18`, `Камол в 3 раза старше Лайло. Через 6 лет Камол будет вдвое старше Лайло. Сколько лет Лайло сейчас?

(A) 3 (B) 6 (C) 9 (D) 12 (E) 18`),
      steps: [
        T(`**Table:** now, Laylo is $L$ and Kamol is $3L$. In 6 years, Laylo is $L + 6$ and Kamol is $3L + 6$.`, `**Jadval:** hozir Laylo $L$, Kamol $3L$ yoshda. 6 yildan keyin Laylo $L + 6$, Kamol $3L + 6$ yoshda.`, `**Таблица:** сейчас Лайло $L$, Камолу $3L$. Через 6 лет Лайло $L + 6$, Камолу $3L + 6$.`),
        T(`**The future sentence:** $3L + 6 = 2(L + 6) = 2L + 12$, so $L = 6$.`, `**Kelajak haqidagi jumla:** $3L + 6 = 2(L + 6) = 2L + 12$, demak $L = 6$.`, `**Фраза о будущем:** $3L + 6 = 2(L + 6) = 2L + 12$, значит $L = 6$.`),
        T(`**Check:** Kamol is 18. In 6 years: 24 and 12, and 24 is twice 12.`, `**Tekshiruv:** Kamol 18 yoshda. 6 yildan keyin: 24 va 12, 24 esa 12 ning ikki baravari.`, `**Проверка:** Камолу 18. Через 6 лет: 24 и 12, и 24 вдвое больше 12.`),
      ],
      a: T(`**Answer: (B) 6.** (E) 18 is Kamol's age. The most common mistake is adding the 6 years to only one person: $3L + 6 = 2L$.`, `**Javob: (B) 6.** (E) 18 bu Kamolning yoshi. Eng ko‘p uchraydigan xato 6 yilni faqat bitta odamga qo‘shish: $3L + 6 = 2L$.`, `**Ответ: (B) 6.** (E) 18 — возраст Камола. Самая частая ошибка — прибавить 6 лет только одному: $3L + 6 = 2L$.`) }),
    h(`Write out the scenarios`, `Holatlarni yozib chiqing`, `Выпишите случаи`),
    p(`Sometimes you get one equation with two unknowns, which normally has endless solutions. But if the unknowns count **whole things** (people, tickets, pencils), only a few solutions are possible. Then the method is simple: list the cases in a small table and check each one.`,
      `Ba’zan ikki noma’lumli bitta tenglama beriladi, odatda uning yechimlari cheksiz. Lekin noma’lumlar **butun narsalarni** (odamlar, chiptalar, qalamlar) sanasa, faqat bir nechta yechim bo‘lishi mumkin. Unda usul oddiy: holatlarni kichik jadvalga yozing va har birini tekshiring.`,
      `Иногда дано одно уравнение с двумя неизвестными, у которого обычно бесконечно много решений. Но если неизвестные считают **целые предметы** (людей, билеты, карандаши), возможны лишь несколько решений. Тогда способ простой: выпишите случаи в маленькую таблицу и проверьте каждый.`),
    ex({ title: T(`Only whole pencils`, `Faqat butun qalamlar`, `Только целые карандаши`),
      q: T(`Pencils cost \\$3 each and notebooks cost \\$5 each. Aziz spent exactly \\$38 and bought at least one of each. What is the greatest total number of items he could have bought?

(A) 8 (B) 10 (C) 11 (D) 12 (E) 13`, `Qalam 3 dollar, daftar 5 dollar turadi. Aziz aynan 38 dollar sarfladi va har biridan kamida bittadan sotib oldi. U jami eng ko‘pi bilan nechta narsa sotib olgan bo‘lishi mumkin?

(A) 8 (B) 10 (C) 11 (D) 12 (E) 13`, `Карандаш стоит 3 доллара, тетрадь 5 долларов. Азиз потратил ровно 38 долларов и купил хотя бы по одному того и другого. Какое наибольшее общее число предметов он мог купить?

(A) 8 (B) 10 (C) 11 (D) 12 (E) 13`),
      steps: [
        T(`**Equation:** $3p + 5n = 38$, with $p$ and $n$ whole numbers, at least 1.`, `**Tenglama:** $3p + 5n = 38$, $p$ va $n$ butun sonlar, kamida 1.`, `**Уравнение:** $3p + 5n = 38$, где $p$ и $n$ — целые числа, не меньше 1.`),
        T(`**List the cases by notebooks** (the bigger price gives fewer cases). $38 - 5n$ must be divisible by 3: $n = 1$ gives $33$, so $p = 11$; $n = 4$ gives $18$, so $p = 6$; $n = 7$ gives $3$, so $p = 1$.`, `**Holatlarni daftar bo‘yicha sanang** (katta narx kamroq holat beradi). $38 - 5n$ 3 ga bo‘linishi kerak: $n = 1$ da $33$, demak $p = 11$; $n = 4$ da $18$, demak $p = 6$; $n = 7$ da $3$, demak $p = 1$.`, `**Перебирайте по тетрадям** (большая цена даёт меньше случаев). $38 - 5n$ должно делиться на 3: при $n = 1$ получается $33$, значит $p = 11$; при $n = 4$ — $18$, значит $p = 6$; при $n = 7$ — $3$, значит $p = 1$.`),
        T(`**Totals:** 12, 10 and 8 items. The greatest is 12.`, `**Jami:** 12, 10 va 8 ta narsa. Eng kattasi 12.`, `**Итого:** 12, 10 и 8 предметов. Наибольшее 12.`),
      ],
      a: T(`**Answer: (D) 12.** (A) 8 and (B) 10 are the other real cases; (C) 11 is just the number of pencils in the best case.`, `**Javob: (D) 12.** (A) 8 va (B) 10 boshqa haqiqiy holatlar; (C) 11 eng yaxshi holatdagi qalamlar soni, xolos.`, `**Ответ: (D) 12.** (A) 8 и (B) 10 — другие реальные случаи; (C) 11 — это только карандаши в лучшем случае.`) }),
    tip(`Before you solve, ask "what exactly is the question asking for?" and write it next to your work, for example "shirt price?". GMAT wrong choices are full of correct values for the **wrong** quantity.`,
      `Yechishdan oldin "savol aynan nimani so‘rayapti?" deb so‘rang va uni ishingiz yoniga yozing, masalan "ko‘ylak narxi?". GMAT ning noto‘g‘ri variantlari **boshqa** miqdor uchun to‘g‘ri qiymatlarga to‘la.`,
      `Прежде чем решать, спросите себя «что именно спрашивают?» и запишите это рядом, например «цена рубашки?». Неверные варианты GMAT полны правильных значений **не той** величины.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'word', q: T(`Bek's salary is \\$600 more than half of Ali's salary. Together they earn \\$3,000. What is Ali's salary?`, `Bekning maoshi Ali maoshining yarmidan 600 dollar ko‘p. Ular birgalikda 3,000 dollar topadi. Alining maoshi qancha?`, `Зарплата Бека на 600 долларов больше половины зарплаты Али. Вместе они зарабатывают 3,000 долларов. Какая зарплата у Али?`),
      ch: [M('\\$1,200'), M('\\$1,400'), M('\\$1,500'), M('\\$1,600'), M('\\$2,400')], a: 3,
      ex: T(`Let $a$ be Ali's salary. Bek earns $\\frac{a}{2} + 600$. Then $a + \\frac{a}{2} + 600 = 3000$, so $\\frac{3a}{2} = 2400$ and $a = 1600$. Bek earns 1,400. (B) is Bek's salary; (C) splits the \\$3,000 equally; (E) forgets the $\\frac{1}{2}$ when combining.`, `Alining maoshi $a$ bo‘lsin. Bek $\\frac{a}{2} + 600$ topadi. Keyin $a + \\frac{a}{2} + 600 = 3000$, demak $\\frac{3a}{2} = 2400$ va $a = 1600$. Bek 1,400 topadi. (B) Bekning maoshi; (C) da 3,000 dollar teng bo‘lingan; (E) da birlashtirishda $\\frac{1}{2}$ unutilgan.`, `Пусть $a$ — зарплата Али. Бек получает $\\frac{a}{2} + 600$. Тогда $a + \\frac{a}{2} + 600 = 3000$, значит $\\frac{3a}{2} = 2400$ и $a = 1600$. Бек получает 1,400. (B) — зарплата Бека; (C) — разделили 3,000 долларов поровну; (E) — потеряли $\\frac{1}{2}$ при сложении.`) }),
    Q({ d: 'e', shape: 'word', q: T(`A printer prints 40 pages per minute. How many hours does it need to print 6,000 pages?`, `Printer daqiqasiga 40 bet chop etadi. 6,000 betni chop etish uchun unga necha soat kerak?`, `Принтер печатает 40 страниц в минуту. Сколько часов ему нужно, чтобы напечатать 6,000 страниц?`),
      ch: [M('1.5'), M('2.5'), M('4'), M('150'), M('240')], a: 1,
      ex: T(`$6000 \\div 40 = 150$ minutes, and $150 \\div 60 = 2.5$ hours. (D) 150 is the answer in minutes.`, `$6000 \\div 40 = 150$ daqiqa, $150 \\div 60 = 2.5$ soat. (D) 150 bu daqiqadagi javob.`, `$6000 \\div 40 = 150$ минут, и $150 \\div 60 = 2.5$ часа. (D) 150 — ответ в минутах.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Five years ago, Dilnoza was twice as old as Bobur. Today the sum of their ages is 40. How old is Dilnoza today?`, `Besh yil oldin Dilnoza Boburdan ikki marta katta edi. Bugun ularning yoshlari yig‘indisi 40 ga teng. Dilnoza bugun necha yoshda?`, `Пять лет назад Дильноза была вдвое старше Бобура. Сегодня сумма их возрастов равна 40. Сколько лет Дильнозе сегодня?`),
      ch: [M('15'), M('20'), M('25'), M('27'), M('30')], a: 2,
      ex: T(`Now: $D + B = 40$. Five years ago both were 5 years younger: $D - 5 = 2(B - 5)$, so $D = 2B - 5$. Substitute: $2B - 5 + B = 40$, so $B = 15$ and $D = 25$. Check: five years ago, 20 and 10. (A) 15 is Bobur.`, `Hozir: $D + B = 40$. Besh yil oldin ikkalasi 5 yosh kichik edi: $D - 5 = 2(B - 5)$, demak $D = 2B - 5$. O‘rniga qo‘ying: $2B - 5 + B = 40$, demak $B = 15$ va $D = 25$. Tekshiruv: besh yil oldin 20 va 10. (A) 15 bu Bobur.`, `Сейчас: $D + B = 40$. Пять лет назад оба были на 5 лет младше: $D - 5 = 2(B - 5)$, значит $D = 2B - 5$. Подставьте: $2B - 5 + B = 40$, значит $B = 15$ и $D = 25$. Проверка: пять лет назад 20 и 10. (A) 15 — это Бобур.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Ten less than three times a number is equal to the number increased by 14. What is the number?`, `Sonning uch baravaridan o‘n kam shu sonning 14 ga oshirilganiga teng. Bu qaysi son?`, `Утроенное число, уменьшенное на десять, равно этому числу, увеличенному на 14. Что это за число?`),
      ch: [M('12'), M('14'), M('18'), M('22'), M('24')], a: 0,
      ex: T(`"Ten less than three times a number" is $3x - 10$. So $3x - 10 = x + 14$, $2x = 24$ and $x = 12$. (D) 22 reads it as $3(x - 10)$; (E) 24 stops at $2x$.`, `"Sonning uch baravaridan o‘n kam" bu $3x - 10$. Demak $3x - 10 = x + 14$, $2x = 24$ va $x = 12$. (D) 22 uni $3(x - 10)$ deb o‘qiydi; (E) 24 $2x$ da to‘xtaydi.`, `«Утроенное число, уменьшенное на десять» — это $3x - 10$. Значит $3x - 10 = x + 14$, $2x = 24$ и $x = 12$. (D) 22 читает условие как $3(x - 10)$; (E) 24 — остановились на $2x$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`Adult tickets cost \\$7 and child tickets cost \\$4. A group paid exactly \\$50 and bought at least one of each kind. Which of the following could be the number of child tickets?`, `Kattalar chiptasi 7 dollar, bolalar chiptasi 4 dollar turadi. Guruh aynan 50 dollar to‘ladi va har bir turdan kamida bittadan oldi. Quyidagilardan qaysi biri bolalar chiptalari soni bo‘lishi mumkin?`, `Взрослый билет стоит 7 долларов, детский 4 доллара. Группа заплатила ровно 50 долларов и купила хотя бы по одному билету каждого вида. Какое из следующих чисел может быть числом детских билетов?`),
      ch: [M('3'), M('5'), M('6'), M('8'), M('9')], a: 4,
      ex: T(`$7a + 4c = 50$. List the adults: $a = 2$ leaves $36 = 4 \\times 9$, so $c = 9$; $a = 6$ leaves $8$, so $c = 2$. Every other $a$ leaves an amount not divisible by 4. So $c$ is 9 or 2, and only 9 is among the choices.`, `$7a + 4c = 50$. Kattalarni sanang: $a = 2$ da $36 = 4 \\times 9$ qoladi, demak $c = 9$; $a = 6$ da $8$ qoladi, demak $c = 2$. Boshqa har qanday $a$ 4 ga bo‘linmaydigan qoldiq beradi. Demak $c$ 9 yoki 2, variantlar orasida faqat 9 bor.`, `$7a + 4c = 50$. Перебирайте взрослых: при $a = 2$ остаётся $36 = 4 \\times 9$, значит $c = 9$; при $a = 6$ остаётся $8$, значит $c = 2$. Любое другое $a$ оставляет сумму, не делящуюся на 4. Значит $c$ равно 9 или 2, а среди вариантов есть только 9.`) }),
    Q({ d: 'm', shape: 'word', q: T(`A shop buys pens for \\$1.20 each and sells them for \\$2 each. It also pays a fixed cost of \\$40 per week. How many pens must it sell in a week to make a profit of \\$200 that week?`, `Do‘kon ruchkalarni 1.20 dollardan sotib olib, 2 dollardan sotadi. U yana haftasiga 40 dollar doimiy xarajat qiladi. O‘sha haftada 200 dollar foyda olish uchun haftasiga nechta ruchka sotishi kerak?`, `Магазин покупает ручки по 1.20 доллара и продаёт по 2 доллара. Ещё он платит 40 долларов постоянных расходов в неделю. Сколько ручек нужно продать за неделю, чтобы получить за эту неделю 200 долларов прибыли?`),
      ch: [M('120'), M('150'), M('200'), M('250'), M('300')], a: 4,
      ex: T(`Profit = revenue minus all costs. Each pen earns $2 - 1.20 = 0.80$. So $0.80n - 40 = 200$, $0.80n = 240$ and $n = 300$. (D) 250 forgets the fixed \\$40; (A) 120 divides 240 by the selling price instead of the profit per pen.`, `Foyda = tushum minus barcha xarajatlar. Har bir ruchka $2 - 1.20 = 0.80$ dollar keltiradi. Demak $0.80n - 40 = 200$, $0.80n = 240$ va $n = 300$. (D) 250 da doimiy 40 dollar unutilgan; (A) 120 da 240 bitta ruchka foydasiga emas, sotish narxiga bo‘lingan.`, `Прибыль = выручка минус все расходы. Каждая ручка приносит $2 - 1.20 = 0.80$. Значит $0.80n - 40 = 200$, $0.80n = 240$ и $n = 300$. (D) 250 — забыли постоянные 40 долларов; (A) 120 — разделили 240 на цену продажи, а не на прибыль с ручки.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'word', q: T(`Aziza is 4 times as old as her son. In 10 years she will be twice as old as her son. How old is her son now?`, `Aziza o‘g‘lidan 4 marta katta. 10 yildan keyin u o‘g‘lidan 2 marta katta bo‘ladi. O‘g‘li hozir necha yoshda?`, `Азиза в 4 раза старше сына. Через 10 лет она будет вдвое старше сына. Сколько лет сыну сейчас?`),
      ch: [M('5'), M('10'), M('15'), M('20'), M('30')], a: 0,
      ex: T(`Son $s$, mother $4s$. In 10 years: $4s + 10 = 2(s + 10)$, so $2s = 10$ and $s = 5$. Check: 20 and 5 now, 30 and 15 in ten years. (D) 20 is the mother now; (C) 15 is the son in ten years.`, `O‘g‘li $s$, onasi $4s$. 10 yildan keyin: $4s + 10 = 2(s + 10)$, demak $2s = 10$ va $s = 5$. Tekshiruv: hozir 20 va 5, o‘n yildan keyin 30 va 15. (D) 20 hozirgi ona yoshi; (C) 15 o‘g‘lining o‘n yildan keyingi yoshi.`, `Сын $s$, мать $4s$. Через 10 лет: $4s + 10 = 2(s + 10)$, значит $2s = 10$ и $s = 5$. Проверка: сейчас 20 и 5, через десять лет 30 и 15. (D) 20 — мать сейчас; (C) 15 — сын через десять лет.`) }),
    Q({ d: 'h', shape: 'maxmin', q: T(`Apples are packed in bags that hold either 6 or 9 apples. 60 apples are packed so that every bag is full and no apples are left over. What is the least possible number of bags?`, `Olmalar 6 yoki 9 tadan sig‘adigan qoplarga joylanadi. 60 ta olma har bir qop to‘la va ortiqcha olma qolmaydigan qilib joylandi. Qoplarning eng kam mumkin bo‘lgan soni nechta?`, `Яблоки раскладывают в пакеты по 6 или по 9 штук. 60 яблок разложили так, что каждый пакет полный и лишних яблок нет. Какое наименьшее возможное число пакетов?`),
      ch: [M('6'), M('7'), M('8'), M('9'), M('10')], a: 1,
      ex: T(`$6a + 9b = 60$, or $2a + 3b = 20$. To use few bags, use many big bags. $b$ must be even: $b = 6$ gives $a = 1$ (7 bags); $b = 4$ gives $a = 4$ (8 bags); and so on up to $b = 0$, $a = 10$. The least is 7. (A) 6 is impossible: six bags hold at most $6 \\times 9 = 54$ apples.`, `$6a + 9b = 60$, ya’ni $2a + 3b = 20$. Qoplar kam bo‘lishi uchun katta qoplardan ko‘p foydalaning. $b$ juft bo‘lishi kerak: $b = 6$ da $a = 1$ (7 qop); $b = 4$ da $a = 4$ (8 qop) va hokazo $b = 0$, $a = 10$ gacha. Eng kami 7. (A) 6 mumkin emas: oltita qopga ko‘pi bilan 54 ta olma sig‘adi.`, `$6a + 9b = 60$, то есть $2a + 3b = 20$. Чтобы пакетов было мало, берите побольше больших. $b$ должно быть чётным: $b = 6$ даёт $a = 1$ (7 пакетов); $b = 4$ даёт $a = 4$ (8 пакетов) и так далее до $b = 0$, $a = 10$. Наименьшее 7. (A) 6 невозможно: в шесть пакетов помещается не больше 54 яблок.`) }),
    Q({ d: 'h', shape: 'word', q: T(`A phone call costs 15 cents for the first 3 minutes and 4 cents for each additional minute. A call cost \\$1.03. How many minutes did it last?`, `Telefon qo‘ng‘irog‘i dastlabki 3 daqiqa uchun 15 sent va har bir qo‘shimcha daqiqa uchun 4 sent turadi. Qo‘ng‘iroq 1.03 dollar turdi. U necha daqiqa davom etgan?`, `Телефонный звонок стоит 15 центов за первые 3 минуты и 4 цента за каждую следующую минуту. Звонок стоил 1.03 доллара. Сколько минут он длился?`),
      ch: [M('22'), M('23'), M('25'), M('26'), M('28')], a: 2,
      ex: T(`Work in cents: \\$1.03 is 103 cents. After the first 15 cents, $103 - 15 = 88$ cents pay for $88 \\div 4 = 22$ additional minutes. Add the first 3: $22 + 3 = 25$. (A) 22 counts only the additional minutes.`, `Sentda ishlang: 1.03 dollar bu 103 sent. Dastlabki 15 sentdan keyin $103 - 15 = 88$ sent $88 \\div 4 = 22$ ta qo‘shimcha daqiqaga to‘lanadi. Dastlabki 3 daqiqani qo‘shing: $22 + 3 = 25$. (A) 22 faqat qo‘shimcha daqiqalarni sanaydi.`, `Считайте в центах: 1.03 доллара — это 103 цента. После первых 15 центов остаётся $103 - 15 = 88$ центов, это $88 \\div 4 = 22$ дополнительные минуты. Прибавьте первые 3: $22 + 3 = 25$. (A) 22 — это только дополнительные минуты.`) }),
    Q({ d: 'h', shape: 'maxmin', q: T(`Three different positive integers have a sum of 10. What is the greatest possible value of their product?`, `Uchta turli musbat butun sonning yig‘indisi 10 ga teng. Ularning ko‘paytmasining eng katta mumkin bo‘lgan qiymati nechaga teng?`, `Сумма трёх разных натуральных чисел равна 10. Каково наибольшее возможное значение их произведения?`),
      ch: [M('14'), M('18'), M('20'), M('30'), M('36')], a: 3,
      ex: T(`Write out every set: $1 + 2 + 7$ (product 14), $1 + 3 + 6$ (18), $1 + 4 + 5$ (20), $2 + 3 + 5$ (30). There are no others. The greatest product is 30. (E) 36 comes from $3 \\times 3 \\times 4$, but the numbers must be different.`, `Har bir to‘plamni yozib chiqing: $1 + 2 + 7$ (ko‘paytma 14), $1 + 3 + 6$ (18), $1 + 4 + 5$ (20), $2 + 3 + 5$ (30). Boshqasi yo‘q. Eng katta ko‘paytma 30. (E) 36 $3 \\times 3 \\times 4$ dan chiqadi, lekin sonlar turli bo‘lishi kerak.`, `Выпишите все наборы: $1 + 2 + 7$ (произведение 14), $1 + 3 + 6$ (18), $1 + 4 + 5$ (20), $2 + 3 + 5$ (30). Других нет. Наибольшее произведение 30. (E) 36 получается из $3 \\times 3 \\times 4$, но числа должны быть разными.`) }),
  ],
  cards: [
    card(T(`"8 less than twice $t$" in math?`, `"$t$ ning ikki baravaridan 8 kam" matematikada?`, `«На 8 меньше, чем удвоенное $t$» в математике?`), T(`$2t - 8$. "Less than" reverses the order of the words.`, `$2t - 8$. "...dan kam" so‘zlar tartibini teskari qiladi.`, `$2t - 8$. «Меньше, чем» меняет порядок слов.`)),
    card(T(`The key fact in age problems?`, `Yosh masalalaridagi asosiy fakt?`, `Главный факт в задачах на возраст?`), T(`Everyone ages by the same number of years. Use a table: one row per person, one column per time.`, `Hamma bir xil yilga qariydi. Jadvaldan foydalaning: har bir odam uchun qator, har bir vaqt uchun ustun.`, `Все стареют на одинаковое число лет. Используйте таблицу: строка на человека, столбец на момент времени.`)),
    card(T(`One equation, two unknowns, but they count whole things?`, `Bitta tenglama, ikki noma’lum, lekin ular butun narsalarni sanaydi?`, `Одно уравнение, два неизвестных, но они считают целые предметы?`), T(`List the possible whole-number cases, starting with the unknown that has the bigger coefficient.`, `Mumkin bo‘lgan butun sonli holatlarni sanab chiqing, koeffitsienti katta noma’lumdan boshlang.`, `Переберите возможные целые случаи, начиная с неизвестного с большим коэффициентом.`)),
  ],
  next: T(`**All the Quant, chapter 17, Translations:** read all five sections (Pay Attention to Units, Common Relationships, Draw It Out, Maximizing and Minimizing, Write Out the Scenarios) and do the problem set.`,
    `**All the Quant, 17-bob, Translations:** beshta bo‘limning hammasini o‘qing (Pay Attention to Units, Common Relationships, Draw It Out, Maximizing and Minimizing, Write Out the Scenarios) va mashqlarni bajaring.`,
    `**All the Quant, глава 17, Translations:** прочитайте все пять разделов (Pay Attention to Units, Common Relationships, Draw It Out, Maximizing and Minimizing, Write Out the Scenarios) и решите задачи.`),
};
