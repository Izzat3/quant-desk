import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u0l4', tags: ['strat'], atq: null, og: null,
  title: T(`Timing and the guess rule`, `Vaqt va taxminiy javob qoidasi`, `Время и правило догадки`),
  stand: T(
    `After this lesson you know your pace checkpoints, the two time rules (45 seconds and 3 minutes), and how to guess with better than one-in-five odds.`,
    `Bu darsdan keyin sur’at nazorat nuqtalarini, ikkita vaqt qoidasini (45 soniya va 3 daqiqa) va beshdan birdan yaxshiroq ehtimol bilan qanday taxmin qilishni bilasiz.`,
    `После этого урока вы знаете контрольные точки темпа, два правила времени (45 секунд и 3 минуты) и как угадывать с шансом выше, чем один из пяти.`),
  blocks: [
    h(`The clock is part of the test`, `Soat ham imtihonning bir qismi`, `Часы — часть экзамена`),
    p(`You have 45 minutes for 21 questions, about **2 minutes 8 seconds** each. That is an average, not a rule for every question: easy questions should take 1 to 1.5 minutes, which buys time for hard ones that take up to 3.

Check your pace at two moments only, so the clock does not distract you:

| After question | Time left should be about |
|---|---|
| 7 | 30 minutes |
| 14 | 15 minutes |
| 21 | 0 minutes |

If you are more than 2 minutes behind at a checkpoint, apply the 3-minute rule strictly for the next few questions.`,
      `21 ta savolga 45 daqiqa, har biriga taxminan **2 daqiqa 8 soniya**. Bu o‘rtacha, har bir savol uchun qoida emas: oson savollar 1–1.5 daqiqa olishi kerak, bu esa 3 daqiqagacha cho‘ziladigan qiyin savollar uchun vaqt beradi.

Soat chalg‘itmasligi uchun sur’atni faqat ikki marta tekshiring:

| Savoldan keyin | Qolgan vaqt taxminan |
|---|---|
| 7 | 30 daqiqa |
| 14 | 15 daqiqa |
| 21 | 0 daqiqa |

Nazorat nuqtasida 2 daqiqadan ko‘proq orqada bo‘lsangiz, keyingi bir necha savolda 3 daqiqa qoidasini qat’iy qo‘llang.`,
      `На 21 вопрос 45 минут, около **2 минут 8 секунд** на каждый. Это среднее, а не правило для каждого вопроса: лёгкие вопросы должны занимать 1–1.5 минуты, и это даёт время сложным, которые занимают до 3 минут.

Проверяйте темп только в два момента, чтобы часы не отвлекали:

| После вопроса | Должно остаться примерно |
|---|---|
| 7 | 30 минут |
| 14 | 15 минут |
| 21 | 0 минут |

Если на контрольной точке вы отстаёте больше чем на 2 минуты, на следующих нескольких вопросах строго применяйте правило 3 минут.`),
    h(`Rule 1: a plan within 45 seconds`, `1-qoida: 45 soniya ichida reja`, `Правило 1: план за 45 секунд`),
    p(`After reading the question and jotting down what is given and what is asked, you should know **how** you will solve it: which formula, which strategy (algebra, smart numbers, working backwards, estimation). That usually takes under **45 seconds**.

If 45 seconds pass and you have no plan, that is a signal. Reread the question once. If a plan still does not come, this is a strong candidate for an educated guess. Guessing early costs 45 seconds; guessing late costs 3 minutes.`,
      `Savolni o‘qib, nima berilgani va nima so‘ralganini yozib olgach, uni **qanday** yechishingizni bilishingiz kerak: qaysi formula, qaysi strategiya (algebra, qulay sonlar, orqadan yechish, taxmin). Bu odatda **45 soniyadan** kam vaqt oladi.

45 soniya o‘tib, reja bo‘lmasa, bu belgi. Savolni yana bir marta o‘qing. Reja baribir kelmasa, bu asosli taxmin uchun kuchli nomzod. Erta taxmin 45 soniya turadi; kech taxmin 3 daqiqa turadi.`,
      `Прочитав вопрос и записав, что дано и что спрашивают, вы должны понимать, **как** будете решать: какая формула, какая стратегия (алгебра, удобные числа, с конца, оценка). Обычно это меньше **45 секунд**.

Если прошло 45 секунд, а плана нет, это сигнал. Перечитайте вопрос один раз. Если план так и не появился, это хороший кандидат для обоснованной догадки. Ранняя догадка стоит 45 секунд, поздняя — 3 минуты.`),
    h(`Rule 2: bail out at 3 minutes`, `2-qoida: 3 daqiqada to‘xtang`, `Правило 2: уходите на 3 минутах`),
    p(`At about **3 minutes**, ask yourself one question: *am I one or two steps from the answer?* If yes, finish. If no, stop: eliminate what you can, pick a letter, bookmark the question if you might return, and move on.`,
      `Taxminan **3 daqiqada** o‘zingizga bitta savol bering: *javobga bir-ikki qadam qoldimi?* Ha bo‘lsa, tugating. Yo‘q bo‘lsa, to‘xtang: chiqarib tashlash mumkin bo‘lganini o‘chiring, harf tanlang, qaytishingiz mumkin bo‘lsa savolni belgilab qo‘ying va keyingisiga o‘ting.`,
      `Примерно на **3 минутах** задайте себе один вопрос: *мне до ответа один-два шага?* Если да, доведите. Если нет, остановитесь: исключите, что можете, выберите букву, поставьте закладку, если может быть вернётесь, и идите дальше.`),
    why(`The test is adaptive and every question carries roughly the same weight for your score, while **unanswered questions at the end are penalised heavily**. Three extra minutes on one lost question are the minutes you would need to solve one or two easier questions later. Leaving one question costs one; running out of time costs several.`,
      `Imtihon adaptiv va har bir savol balingiz uchun taxminan bir xil og‘irlikka ega, **oxirida javobsiz qolgan savollar esa qattiq jazolanadi**. Bitta yo‘qotilgan savolga sarflangan qo‘shimcha uch daqiqa keyinroq bir-ikkita osonroq savolni yechish uchun kerak bo‘ladigan daqiqalardir. Bitta savolni tashlash bittaga tushadi; vaqt tugashi bir nechtaga tushadi.`,
      `Экзамен адаптивный, и каждый вопрос весит для балла примерно одинаково, а **неотвеченные вопросы в конце сильно штрафуются**. Три лишние минуты на одном потерянном вопросе — это те минуты, которых потом не хватит на один-два более лёгких вопроса. Бросить один вопрос стоит одного; нехватка времени стоит нескольких.`),
    f(T(`\\text{45 s: no plan?} \\to \\text{consider a guess} \\qquad \\text{3 min: not close?} \\to \\text{guess and move on}`, `\\text{45 s: reja yo‘qmi?} \\to \\text{taxminni o‘ylang} \\qquad \\text{3 daq: yaqin emas?} \\to \\text{taxmin qiling, o‘ting}`, `\\text{45 с: нет плана?} \\to \\text{подумайте о догадке} \\qquad \\text{3 мин: не близко?} \\to \\text{угадайте и дальше}`),
      T(`The two time rules`, `Ikki vaqt qoidasi`, `Два правила времени`)),
    h(`How to guess smart`, `Qanday aqlli taxmin qilish kerak`, `Как угадывать с умом`),
    p(`A blind guess has a 1 in 5 chance. Cross out two choices first and your chance becomes 1 in 3. Quick ways to cross out:
- **Size:** estimate roughly. A part cannot be bigger than the whole; a discounted price is below the original.
- **Sign:** if the answer must be positive, drop the negative choices.
- **Odd or even:** an even number times anything is even.
- **Units digit:** in a product of whole numbers, the last digit depends only on the last digits of the factors.
- **Too easy on a hard question:** a choice you get from one obvious step (for example, simply adding two percents) is often the trap.`,
      `Ko‘r-ko‘rona taxminning ehtimoli 5 dan 1. Avval ikkita variantni o‘chirsangiz, ehtimol 3 dan 1 bo‘ladi. O‘chirishning tez usullari:
- **Kattalik:** taxminan baholang. Qism butundan katta bo‘lolmaydi; chegirmali narx asl narxdan past.
- **Ishora:** javob musbat bo‘lishi kerak bo‘lsa, manfiy variantlarni tashlang.
- **Toq yoki juft:** juft sonning istalgan songa ko‘paytmasi juft.
- **Oxirgi raqam:** butun sonlar ko‘paytmasida oxirgi raqam faqat ko‘paytuvchilarning oxirgi raqamlariga bog‘liq.
- **Qiyin savolda juda oson:** bitta ochiq-oydin qadamdan chiqadigan variant (masalan, ikki foizni shunchaki qo‘shish) ko‘pincha tuzoq.`,
      `Слепая догадка даёт шанс 1 из 5. Вычеркните сначала два варианта, и шанс станет 1 из 3. Быстрые способы вычеркнуть:
- **Размер:** грубо оцените. Часть не может быть больше целого; цена со скидкой ниже исходной.
- **Знак:** если ответ должен быть положительным, уберите отрицательные варианты.
- **Чётность:** чётное число, умноженное на что угодно, чётно.
- **Последняя цифра:** в произведении целых чисел последняя цифра зависит только от последних цифр множителей.
- **Слишком просто для сложного вопроса:** вариант, получаемый одним очевидным действием (например, просто сложить два процента), часто ловушка.`),
    ex({ title: T(`Units digit plus size`, `Oxirgi raqam va kattalik`, `Последняя цифра плюс размер`),
      q: T(`Which of the following is equal to $37 \\times 43 \\times 12$?

(A) 17,762 (B) 18,084 (C) 19,092 (D) 19,098 (E) 21,092`, `Quyidagilardan qaysi biri $37 \\times 43 \\times 12$ ga teng?

(A) 17,762 (B) 18,084 (C) 19,092 (D) 19,098 (E) 21,092`, `Какое из чисел равно $37 \\times 43 \\times 12$?

(A) 17,762 (B) 18,084 (C) 19,092 (D) 19,098 (E) 21,092`),
      steps: [
        T(`**Units digit:** $7 \\times 3 = 21$, ends in 1; then $1 \\times 2 = 2$. The answer ends in 2, so (B) and (D) are out.`, `**Oxirgi raqam:** $7 \\times 3 = 21$, 1 bilan tugaydi; keyin $1 \\times 2 = 2$. Javob 2 bilan tugaydi, demak (B) va (D) chiqadi.`, `**Последняя цифра:** $7 \\times 3 = 21$, оканчивается на 1; затем $1 \\times 2 = 2$. Ответ оканчивается на 2, значит (B) и (D) отпадают.`),
        T(`**Size:** $37 \\times 43 \\approx 40 \\times 40 = 1{,}600$, and $1{,}600 \\times 12 = 19{,}200$. Of (A), (C) and (E), only (C) is near 19,200.`, `**Kattalik:** $37 \\times 43 \\approx 40 \\times 40 = 1{,}600$, va $1{,}600 \\times 12 = 19{,}200$. (A), (C) va (E) dan faqat (C) 19,200 ga yaqin.`, `**Размер:** $37 \\times 43 \\approx 40 \\times 40 = 1{,}600$, и $1{,}600 \\times 12 = 19{,}200$. Из (A), (C) и (E) только (C) близко к 19,200.`),
        T(`**Check if you like:** $37 \\times 43 = 1{,}591$ and $1{,}591 \\times 12 = 19{,}092$.`, `**Xohlasangiz tekshiring:** $37 \\times 43 = 1{,}591$ va $1{,}591 \\times 12 = 19{,}092$.`, `**Проверка по желанию:** $37 \\times 43 = 1{,}591$ и $1{,}591 \\times 12 = 19{,}092$.`),
      ],
      a: T(`**Answer: (C) 19,092.** Two checks, no long multiplication.`, `**Javob: (C) 19,092.** Ikki tekshiruv, uzun ko‘paytirishsiz.`, `**Ответ: (C) 19,092.** Две проверки, без длинного умножения.`) }),
    ex({ title: T(`Reading the clock`, `Soatni o‘qish`, `Как читать часы`),
      q: T(`You are about to start question 9 and 24 minutes are left. Are you on pace, and what should you do?`, `Siz 9-savolni boshlamoqchisiz va 24 daqiqa qoldi. Sur’atdamisiz va nima qilish kerak?`, `Вы начинаете вопрос 9, осталось 24 минуты. Вы в темпе, и что делать?`),
      steps: [
        T(`**Questions done:** 8. At 2:08 each, that should take about $8 \\times 2.14 \\approx 17$ minutes, leaving about 28.`, `**Bajarilgan savollar:** 8. Har biriga 2:08 dan, bu taxminan $8 \\times 2.14 \\approx 17$ daqiqa, qoladi taxminan 28.`, `**Решено вопросов:** 8. По 2:08 на каждый это около $8 \\times 2.14 \\approx 17$ минут, должно остаться около 28.`),
        T(`**Compare:** you have 24, so you are about 4 minutes behind.`, `**Solishtiring:** sizda 24, demak taxminan 4 daqiqa orqadasiz.`, `**Сравните:** у вас 24, вы отстаёте примерно на 4 минуты.`),
      ],
      a: T(`**Behind by about 4 minutes.** Apply the 3-minute rule strictly, and guess early on the next question that gives you no plan in 45 seconds. Do not rush the easy ones: careless errors on easy questions are the most expensive.`, `**Taxminan 4 daqiqa orqada.** 3 daqiqa qoidasini qat’iy qo‘llang va 45 soniyada reja bermagan keyingi savolda erta taxmin qiling. Oson savollarda shoshilmang: oson savoldagi e’tiborsizlik xatosi eng qimmati.`, `**Отставание около 4 минут.** Строго применяйте правило 3 минут и угадывайте рано на следующем вопросе, где за 45 секунд нет плана. Не гоните лёгкие: небрежные ошибки на лёгких вопросах стоят дороже всего.`) }),
    trap(`**The sunk-cost trap.** "I have already spent 3 minutes, leaving now wastes them." Those minutes are gone either way. The only question is where the **next** minute earns more: here, where you are stuck, or on a fresh question. A second trap is the opposite: rushing the last questions in panic and missing easy points.`,
      `**Sarflangan xarajat tuzog‘i.** "Allaqachon 3 daqiqa sarfladim, hozir ketsam, ular behuda ketadi." O‘sha daqiqalar baribir ketdi. Yagona savol: **keyingi** daqiqa qayerda ko‘proq foyda beradi — qotib qolgan joyingizdami yoki yangi savoldami. Ikkinchi tuzoq teskarisi: oxirgi savollarni vahimada shoshib yechib, oson ballarni yo‘qotish.`,
      `**Ловушка потраченного.** «Я уже потратил 3 минуты, если уйду сейчас, они пропадут». Эти минуты ушли в любом случае. Вопрос только в том, где **следующая** минута принесёт больше: здесь, где вы застряли, или на новом вопросе. Вторая ловушка обратная: в панике гнать последние вопросы и терять лёгкие баллы.`),
    tip(`Make the guess a routine, not a decision: **cross out, pick, bookmark, move.** In the real section you can bookmark questions and change up to 3 answers at the end, so bookmark only guesses where you had real progress. In practice sets the app counts answers over 3:30 as "stuck": keep that number near zero.`,
      `Taxminni qaror emas, odat qiling: **o‘chiring, tanlang, belgilang, o‘ting.** Haqiqiy bo‘limda savollarni belgilab, oxirida 3 tagacha javobni o‘zgartirish mumkin, shuning uchun faqat haqiqiy yutuq bo‘lgan taxminlarni belgilang. Mashq to‘plamlarida ilova 3:30 dan uzoq javoblarni "qotib qolgan" deb sanaydi: bu sonni nolga yaqin saqlang.`,
      `Сделайте догадку привычкой, а не решением: **вычеркнуть, выбрать, закладка, дальше.** В настоящем разделе можно ставить закладки и изменить до 3 ответов в конце, поэтому закладку ставьте только там, где был реальный прогресс. В тренировочных наборах приложение считает ответы дольше 3:30 «застрявшими»: держите это число около нуля.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`You are about to start question 15 of 21. Roughly how much time should be left?`, `Siz 21 tadan 15-savolni boshlamoqchisiz. Taxminan qancha vaqt qolishi kerak?`, `Вы начинаете вопрос 15 из 21. Примерно сколько времени должно остаться?`),
      ch: [T(`5 minutes`, `5 daqiqa`, `5 минут`), T(`10 minutes`, `10 daqiqa`, `10 минут`), T(`15 minutes`, `15 daqiqa`, `15 минут`), T(`20 minutes`, `20 daqiqa`, `20 минут`), T(`25 minutes`, `25 daqiqa`, `25 минут`)], a: 2,
      ex: T(`14 questions are done. $14 \\times 2.14 \\approx 30$ minutes used, so about 15 are left. This is the second checkpoint.`, `14 ta savol bajarildi. $14 \\times 2.14 \\approx 30$ daqiqa ishlatildi, demak taxminan 15 qoldi. Bu ikkinchi nazorat nuqtasi.`, `Решено 14 вопросов. $14 \\times 2.14 \\approx 30$ минут ушло, значит осталось около 15. Это вторая контрольная точка.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`About how long should it take you to have a plan for solving a question?`, `Savolni yechish rejasiga ega bo‘lish uchun taxminan qancha vaqt kerak?`, `Примерно за какое время у вас должен появиться план решения?`),
      ch: [T(`10 seconds`, `10 soniya`, `10 секунд`), T(`45 seconds`, `45 soniya`, `45 секунд`), T(`2 minutes`, `2 daqiqa`, `2 минуты`), T(`3 minutes`, `3 daqiqa`, `3 минуты`), T(`5 minutes`, `5 daqiqa`, `5 минут`)], a: 1,
      ex: T(`About 45 seconds. No plan by then is the signal to reread once and, if still stuck, to consider an early guess.`, `Taxminan 45 soniya. Shu vaqtgacha reja bo‘lmasa, bir marta qayta o‘qish va baribir qotib qolsangiz, erta taxminni o‘ylash belgisi.`, `Около 45 секунд. Если к этому моменту плана нет, перечитайте один раз и, если всё ещё не ясно, подумайте о ранней догадке.`) }),
    Q({ d: 'e', shape: 'calc', tag: 'digits', q: T(`Which of the following could be equal to $23 \\times 17 \\times 9$?`, `Quyidagilardan qaysi biri $23 \\times 17 \\times 9$ ga teng bo‘lishi mumkin?`, `Какое из чисел может равняться $23 \\times 17 \\times 9$?`),
      ch: [M('3,512'), M('3,515'), M('3,516'), M('3,519'), M('3,524')], a: 3,
      ex: T(`Units digits only: $3 \\times 7 = 21$ ends in 1, and $1 \\times 9 = 9$. Only 3,519 ends in 9. (Indeed $23 \\times 17 = 391$ and $391 \\times 9 = 3{,}519$.)`, `Faqat oxirgi raqamlar: $3 \\times 7 = 21$ 1 bilan tugaydi, $1 \\times 9 = 9$. Faqat 3,519 9 bilan tugaydi. (Haqiqatan $23 \\times 17 = 391$ va $391 \\times 9 = 3{,}519$.)`, `Только последние цифры: $3 \\times 7 = 21$ оканчивается на 1, $1 \\times 9 = 9$. На 9 оканчивается только 3,519. (Действительно, $23 \\times 17 = 391$ и $391 \\times 9 = 3{,}519$.)`) }),
    Q({ d: 'e', shape: 'must', q: T(`You have spent 3 minutes on a question and still cannot see how to finish. What is the best move?`, `Bitta savolga 3 daqiqa sarfladingiz va hali ham qanday tugatishni ko‘rmayapsiz. Eng yaxshi harakat qaysi?`, `Вы потратили на вопрос 3 минуты и всё ещё не видите, как закончить. Какой ход лучший?`),
      ch: [T(`Keep working until it is solved`, `Yechilguncha ishlashda davom etish`, `Решать, пока не получится`), T(`Start again from the beginning`, `Boshidan qayta boshlash`, `Начать заново`), T(`Leave it unanswered`, `Javobsiz qoldirish`, `Оставить без ответа`), T(`Pick (C) without looking at the choices`, `Variantlarga qaramay (C) ni tanlash`, `Выбрать (C), не глядя на варианты`), T(`Cross out what you can, guess and move on`, `Mumkin bo‘lganini o‘chirib, taxmin qilib, keyingisiga o‘tish`, `Вычеркнуть, что можно, угадать и идти дальше`)], a: 4,
      ex: T(`At 3 minutes and not close, an educated guess is best. Blanks are penalised, and a blind (C) wastes the information you already have about the choices.`, `3 daqiqada va yaqin bo‘lmasa, asosli taxmin eng yaxshisi. Javobsiz savollar jazolanadi, ko‘r-ko‘rona (C) esa variantlar haqida bilganingizni behuda qiladi.`, `На 3 минутах, если не близко, лучше всего обоснованная догадка. Пропуски штрафуются, а слепое (C) выбрасывает то, что вы уже знаете о вариантах.`) }),
    Q({ d: 'e', shape: 'calc', tag: 'fdp', q: T(`A question asks what fraction of a company’s 240 employees work in sales. Which of these choices can you cross out without any calculation?`, `Savol kompaniyaning 240 xodimidan qancha qismi savdo bo‘limida ishlashini so‘raydi. Quyidagi variantlardan qaysi birini hisoblamasdan o‘chirish mumkin?`, `Вопрос: какая доля из 240 сотрудников компании работает в отделе продаж? Какой из вариантов можно вычеркнуть без вычислений?`),
      ch: [M('$\\frac{5}{4}$'), M('$\\frac{5}{12}$'), M('$\\frac{3}{8}$'), M('$\\frac{1}{4}$'), M('$\\frac{1}{8}$')], a: 0,
      ex: T(`A fraction of a group cannot be more than 1, the whole group. $\\frac{5}{4}$ is more than 1, so it is impossible.`, `Guruhning qismi 1 dan, ya’ni butun guruhdan katta bo‘lolmaydi. $\\frac{5}{4}$ 1 dan katta, demak bu mumkin emas.`, `Доля группы не может быть больше 1, то есть всей группы. $\\frac{5}{4}$ больше 1, значит это невозможно.`) }),
    Q({ d: 'm', shape: 'must', q: T(`You are about to start question 8 and 33 minutes are left. Which statement is right?`, `Siz 8-savolni boshlamoqchisiz va 33 daqiqa qoldi. Qaysi gap to‘g‘ri?`, `Вы начинаете вопрос 8, осталось 33 минуты. Какое утверждение верно?`),
      ch: [T(`You are 3 minutes behind; start guessing`, `3 daqiqa orqadasiz; taxmin qilishni boshlang`, `Вы отстаёте на 3 минуты; начинайте угадывать`), T(`You are exactly on pace`, `Aynan sur’atdasiz`, `Вы точно в темпе`), T(`You must guess the next question`, `Keyingi savolni albatta taxmin qilishingiz kerak`, `Следующий вопрос обязательно угадать`), T(`You are about 3 minutes ahead; keep working carefully`, `Taxminan 3 daqiqa oldindasiz; ehtiyotkorlik bilan davom eting`, `Вы впереди примерно на 3 минуты; продолжайте аккуратно`), T(`You cannot finish the section in time`, `Bo‘limni vaqtida tugata olmaysiz`, `Вы не успеете закончить раздел`)], a: 3,
      ex: T(`7 questions are done. The checkpoint says about 30 minutes should be left after question 7; you have 33, so you are about 3 minutes ahead. Use the spare time for careful checking, not for slowing down everywhere.`, `7 ta savol bajarildi. Nazorat nuqtasiga ko‘ra 7-savoldan keyin taxminan 30 daqiqa qolishi kerak; sizda 33, demak taxminan 3 daqiqa oldindasiz. Ortiqcha vaqtni hamma joyda sekinlashish uchun emas, puxta tekshirish uchun ishlating.`, `Решено 7 вопросов. По контрольной точке после вопроса 7 должно остаться около 30 минут; у вас 33, вы впереди примерно на 3 минуты. Тратьте запас на аккуратную проверку, а не на замедление везде.`) }),
  ],
  prac: [
    Q({ d: 'e', shape: 'calc', tag: 'digits', q: T(`Which of the following could be equal to $14 \\times 26 \\times 33$?`, `Quyidagilardan qaysi biri $14 \\times 26 \\times 33$ ga teng bo‘lishi mumkin?`, `Какое из чисел может равняться $14 \\times 26 \\times 33$?`),
      ch: [M('12,012'), M('12,014'), M('12,016'), M('12,018'), M('12,021')], a: 0,
      ex: T(`$4 \\times 6 = 24$ ends in 4, and $4 \\times 3 = 12$ ends in 2. Only 12,012 ends in 2. Also, the product is even (14 is even), which removes 12,021 at once.`, `$4 \\times 6 = 24$ 4 bilan tugaydi, $4 \\times 3 = 12$ esa 2 bilan. Faqat 12,012 2 bilan tugaydi. Bundan tashqari, ko‘paytma juft (14 juft), bu 12,021 ni darhol chiqaradi.`, `$4 \\times 6 = 24$ оканчивается на 4, а $4 \\times 3 = 12$ на 2. На 2 оканчивается только 12,012. К тому же произведение чётно (14 чётно), что сразу убирает 12,021.`) }),
    Q({ d: 'e', shape: 'must', q: T(`Three questions are left and only 2 minutes remain. What is the best plan?`, `Uchta savol qoldi va faqat 2 daqiqa bor. Eng yaxshi reja qaysi?`, `Осталось три вопроса и всего 2 минуты. Какой план лучший?`),
      ch: [T(`Solve the first one carefully and leave the other two blank`, `Birinchisini puxta yechib, qolgan ikkitasini bo‘sh qoldirish`, `Аккуратно решить первый, а два других оставить пустыми`), T(`Give each about 40 seconds and answer all three`, `Har biriga taxminan 40 soniya berib, uchalasiga javob berish`, `Дать каждому около 40 секунд и ответить на все три`), T(`Jump to the last question first`, `Avval oxirgi savolga o‘tish`, `Сначала перейти к последнему вопросу`), T(`Use the time to change earlier answers`, `Vaqtni oldingi javoblarni o‘zgartirishga sarflash`, `Потратить время на изменение прежних ответов`), T(`Leave them blank, because blanks are not penalised`, `Bo‘sh qoldirish, chunki bo‘sh javob jazolanmaydi`, `Оставить пустыми, ведь пропуски не штрафуются`)], a: 1,
      ex: T(`Unanswered questions are penalised more than wrong ones, so every question needs a letter. About 40 seconds each is enough to cross out a choice or two and pick.`, `Javobsiz savollar noto‘g‘ri javoblardan ko‘proq jazolanadi, shuning uchun har bir savolga harf kerak. Har biriga taxminan 40 soniya bir-ikkita variantni o‘chirib, tanlash uchun yetarli.`, `Неотвеченные вопросы штрафуются сильнее неверных, поэтому на каждый вопрос нужна буква. Около 40 секунд на каждый хватит, чтобы вычеркнуть один-два варианта и выбрать.`) }),
    Q({ d: 'm', shape: 'approx', tag: 'pct', q: T(`Which of the following is closest to 52% of 298 plus 24% of 401?`, `Quyidagilardan qaysi biri 298 ning 52% i va 401 ning 24% i yig‘indisiga eng yaqin?`, `Какое из чисел ближе всего к сумме 52% от 298 и 24% от 401?`),
      ch: [M('150'), M('200'), M('250'), M('300'), M('350')], a: 2,
      ex: T(`52% of 298 is about half of 300, which is 150. 24% of 401 is about a quarter of 400, which is 100. Total about 250 (exactly 251.2).`, `298 ning 52% i taxminan 300 ning yarmi, ya’ni 150. 401 ning 24% i taxminan 400 ning choragi, ya’ni 100. Jami taxminan 250 (aniq 251.2).`, `52% от 298 это примерно половина от 300, то есть 150. 24% от 401 это примерно четверть от 400, то есть 100. Всего около 250 (точно 251.2).`) }),
    Q({ d: 'm', shape: 'calc', q: T(`Exactly half of the section time, 22.5 minutes, has passed. About how many questions should you have finished?`, `Bo‘lim vaqtining aynan yarmi, 22.5 daqiqa o‘tdi. Taxminan nechta savolni tugatgan bo‘lishingiz kerak?`, `Прошла ровно половина времени раздела, 22.5 минуты. Примерно сколько вопросов вы должны были решить?`),
      ch: [M('5'), M('7'), M('8'), M('9'), M('10')], a: 4,
      ex: T(`Half the time should cover about half the questions: $21 \\div 2 = 10.5$. Of the choices, 10 is closest.`, `Vaqtning yarmi savollarning taxminan yarmini qoplashi kerak: $21 \\div 2 = 10.5$. Variantlardan 10 eng yaqin.`, `За половину времени нужно решить примерно половину вопросов: $21 \\div 2 = 10.5$. Из вариантов ближе всего 10.`) }),
  ],
  cards: [
    card(T(`Pace checkpoints?`, `Sur’at nazorat nuqtalari?`, `Контрольные точки темпа?`), T(`About 30 minutes left after question 7, about 15 minutes left after question 14.`, `7-savoldan keyin taxminan 30 daqiqa, 14-savoldan keyin taxminan 15 daqiqa qolishi kerak.`, `После вопроса 7 должно остаться около 30 минут, после вопроса 14 около 15.`)),
    card(T(`The two time rules?`, `Ikki vaqt qoidasi?`, `Два правила времени?`), T(`45 seconds: no plan yet, reread once or consider a guess. 3 minutes: not one or two steps from the answer, guess and move on.`, `45 soniya: reja yo‘q bo‘lsa, bir marta qayta o‘qing yoki taxminni o‘ylang. 3 daqiqa: javobga bir-ikki qadam qolmagan bo‘lsa, taxmin qilib o‘ting.`, `45 секунд: нет плана — перечитайте один раз или подумайте о догадке. 3 минуты: до ответа не один-два шага — угадайте и идите дальше.`)),
    card(T(`How do you guess smart?`, `Qanday aqlli taxmin qilinadi?`, `Как угадывать с умом?`), T(`Cross out by size, sign, odd or even, and units digit. Distrust the too-easy choice on a hard question. Pick, bookmark if useful, move on.`, `Kattalik, ishora, toq-juft va oxirgi raqam bo‘yicha o‘chiring. Qiyin savoldagi juda oson variantga ishonmang. Tanlang, kerak bo‘lsa belgilang, o‘ting.`, `Вычёркивайте по размеру, знаку, чётности и последней цифре. Не доверяйте слишком простому варианту на сложном вопросе. Выберите, при пользе поставьте закладку, идите дальше.`)),
  ],
  next: T(`**Advanced Quant (Manhattan), chapter 2, Problem Solving: Strategies & Tactics.** Read Advanced Guessing Tactics now; the rest of the chapter fits better in Unit 8. Then take one 10-question timed set in the app and watch your "stuck" count.`,
    `**Advanced Quant (Manhattan), 2-bob, Problem Solving: Strategies & Tactics.** Hozir Advanced Guessing Tactics bo‘limini o‘qing; bobning qolgan qismi 8-bo‘limga mosroq. Keyin ilovada 10 savollik vaqtli to‘plamni bajaring va "qotib qolgan" sonini kuzating.`,
    `**Advanced Quant (Manhattan), глава 2, Problem Solving: Strategies & Tactics.** Сейчас прочитайте Advanced Guessing Tactics; остальная часть главы лучше подходит к разделу 8. Затем пройдите в приложении набор из 10 вопросов на время и следите за числом «застрявших».`),
};
