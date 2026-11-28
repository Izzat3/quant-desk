import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

export default {
  id: 'u1l6', tags: ['digits'], atq: { ch: '9' }, og: { tags: ['digits'] },
  title: T(`Digits and decimals`, `Raqamlar va o‘nli kasrlar`, `Цифры и десятичные дроби`),
  stand: T(
    `After this lesson you name every place value, round correctly in one step, shift decimals with powers of 10, and multiply and divide decimals without a calculator.`,
    `Bu darsdan keyin har bir xona qiymatini ayta olasiz, bir qadamda to‘g‘ri yaxlitlaysiz, 10 ning darajalari bilan vergulni surasiz va o‘nli kasrlarni kalkulyatorsiz ko‘paytirasiz va bo‘lasiz.`,
    `После этого урока вы называете любой разряд, правильно округляете за один шаг, сдвигаете запятую степенями 10 и умножаете и делите десятичные дроби без калькулятора.`),
  blocks: [
    h(`Digits and place value`, `Raqamlar va xona qiymati`, `Цифры и разряды`),
    p(`There are ten **digits**: 0 to 9. A number is built from digits, and each position has a **place value**. In $4{,}682.37$:

| 4 | 6 | 8 | 2 | . | 3 | 7 |
|---|---|---|---|---|---|---|
| thousands | hundreds | tens | units | | tenths | hundredths |

The **units digit** (also called the ones digit) is the last digit before the decimal point. GMAT questions about digits often hide a small equation: "the tens digit is 3 more than the units digit".`,
      `O‘nta **raqam** bor: 0 dan 9 gacha. Son raqamlardan tuziladi va har bir o‘rinning **xona qiymati** bor. $4{,}682.37$ da:

| 4 | 6 | 8 | 2 | . | 3 | 7 |
|---|---|---|---|---|---|---|
| minglar | yuzlar | o‘nlar | birlar | | o‘ndan birlar | yuzdan birlar |

**Birlar raqami** (units digit) vergul oldidagi oxirgi raqam. Raqamlar haqidagi GMAT savollari ko‘pincha kichik tenglamani yashiradi: "o‘nlar raqami birlar raqamidan 3 ta ko‘p".`,
      `Цифр десять: от 0 до 9. Число состоит из цифр, и у каждой позиции есть **разряд**. В $4{,}682.37$:

| 4 | 6 | 8 | 2 | . | 3 | 7 |
|---|---|---|---|---|---|---|
| тысячи | сотни | десятки | единицы | | десятые | сотые |

**Цифра единиц** (units digit) — последняя цифра перед запятой. Вопросы GMAT о цифрах часто прячут небольшое уравнение: «цифра десятков на 3 больше цифры единиц».`),
    ex({ title: T(`A digit puzzle`, `Raqamli jumboq`, `Головоломка с цифрами`),
      q: T(`In a two-digit number, the tens digit is 3 more than the units digit, and the sum of the two digits is 11. What is the number?

(A) 38 (B) 56 (C) 74 (D) 83 (E) 92`, `Ikki xonali sonda o‘nlar raqami birlar raqamidan 3 ta ko‘p, ikki raqam yig‘indisi esa 11. Bu qaysi son?

(A) 38 (B) 56 (C) 74 (D) 83 (E) 92`, `В двузначном числе цифра десятков на 3 больше цифры единиц, а сумма цифр равна 11. Что это за число?

(A) 38 (B) 56 (C) 74 (D) 83 (E) 92`),
      steps: [
        T(`**Name the digits:** tens $= t$, units $= u$. Then $t = u + 3$ and $t + u = 11$.`, `**Raqamlarni belgilang:** o‘nlar $= t$, birlar $= u$. Unda $t = u + 3$ va $t + u = 11$.`, `**Обозначьте цифры:** десятки $= t$, единицы $= u$. Тогда $t = u + 3$ и $t + u = 11$.`),
        T(`**Solve:** $2u + 3 = 11$, so $u = 4$ and $t = 7$.`, `**Yeching:** $2u + 3 = 11$, demak $u = 4$ va $t = 7$.`, `**Решите:** $2u + 3 = 11$, значит $u = 4$ и $t = 7$.`),
      ],
      a: T(`**Answer: (C) 74.** Every choice has digits adding to 11; only 74 has the tens digit 3 more than the units digit.`, `**Javob: (C) 74.** Har bir variantda raqamlar yig‘indisi 11; faqat 74 da o‘nlar raqami birlardan 3 ta ko‘p.`, `**Ответ: (C) 74.** У всех вариантов сумма цифр 11; только у 74 цифра десятков на 3 больше единиц.`) }),
    h(`Rounding in one step`, `Bir qadamda yaxlitlash`, `Округление за один шаг`),
    p(`To round to a place, look at **only the next digit to the right**. If it is 5 or more, round up; if it is 4 or less, keep the digit.

$3.4651$ to the nearest hundredth: the hundredths digit is 6, the next digit is 5, so round up to $3.47$.
$7.0849$ to the nearest hundredth: the next digit is 4, so it is $7.08$.

Never round in stages. Rounding $7.0849$ first to $7.085$ and then to $7.09$ is wrong: the original number is closer to 7.08.`,
      `Biror xonaga yaxlitlash uchun **faqat o‘ng tomondagi keyingi raqamga** qarang. U 5 yoki undan katta bo‘lsa, yuqoriga yaxlitlang; 4 yoki kichik bo‘lsa, raqamni o‘zgartirmang.

$3.4651$ ni yuzdan birlargacha: yuzdan birlar raqami 6, keyingisi 5, demak $3.47$ ga yaxlitlanadi.
$7.0849$ ni yuzdan birlargacha: keyingi raqam 4, demak $7.08$.

Hech qachon bosqichma-bosqich yaxlitlamang. $7.0849$ ni avval $7.085$ ga, keyin $7.09$ ga yaxlitlash noto‘g‘ri: asl son 7.08 ga yaqinroq.`,
      `Чтобы округлить до разряда, смотрите **только на следующую цифру справа**. Если она 5 или больше, округляйте вверх; если 4 или меньше, цифру оставляйте.

$3.4651$ до сотых: цифра сотых 6, следующая 5, значит округляем до $3.47$.
$7.0849$ до сотых: следующая цифра 4, значит $7.08$.

Никогда не округляйте поэтапно. Округлить $7.0849$ сначала до $7.085$, а потом до $7.09$ неверно: исходное число ближе к 7.08.`),
    h(`Powers of 10 move the decimal point`, `10 ning darajalari vergulni suradi`, `Степени 10 двигают запятую`),
    p(`Multiplying by $10^n$ moves the decimal point $n$ places **right**; dividing by $10^n$ (or multiplying by $10^{-n}$) moves it $n$ places **left**.
- $0.0045 \\times 10^3 = 4.5$
- $37{,}800 \\div 10^4 = 3.78$
- $4.5 \\times 10^{-3} = 0.0045$`,
      `$10^n$ ga ko‘paytirish vergulni $n$ xona **o‘ngga** suradi; $10^n$ ga bo‘lish (yoki $10^{-n}$ ga ko‘paytirish) uni $n$ xona **chapga** suradi.
- $0.0045 \\times 10^3 = 4.5$
- $37{,}800 \\div 10^4 = 3.78$
- $4.5 \\times 10^{-3} = 0.0045$`,
      `Умножение на $10^n$ сдвигает запятую на $n$ знаков **вправо**; деление на $10^n$ (или умножение на $10^{-n}$) — на $n$ знаков **влево**.
- $0.0045 \\times 10^3 = 4.5$
- $37{,}800 \\div 10^4 = 3.78$
- $4.5 \\times 10^{-3} = 0.0045$`),
    f(T(`\\times 10^n: \\text{ point moves } n \\text{ right} \\qquad \\div 10^n: \\text{ point moves } n \\text{ left}`, `\\times 10^n: \\text{ vergul } n \\text{ o‘ngga} \\qquad \\div 10^n: \\text{ vergul } n \\text{ chapga}`, `\\times 10^n: \\text{ запятая на } n \\text{ вправо} \\qquad \\div 10^n: \\text{ запятая на } n \\text{ влево}`),
      T(`Shifting the decimal`, `Vergulni surish`, `Сдвиг запятой`)),
    h(`Multiplying decimals`, `O‘nli kasrlarni ko‘paytirish`, `Умножение десятичных`),
    p(`Ignore the decimal points, multiply the whole numbers, then put back as many decimal places as the two numbers had **in total**.

$0.3 \\times 0.02$: $3 \\times 2 = 6$, and there are $1 + 2 = 3$ decimal places, so the answer is $0.006$.
$(0.2)^3 = 0.2 \\times 0.2 \\times 0.2$: $2^3 = 8$ with 3 places, so $0.008$.`,
      `Vergullarga e’tibor bermay, butun sonlarni ko‘paytiring, keyin ikkala sonda **jami** nechta o‘nli xona bo‘lsa, shuncha xonani qaytaring.

$0.3 \\times 0.02$: $3 \\times 2 = 6$, o‘nli xonalar $1 + 2 = 3$ ta, demak javob $0.006$.
$(0.2)^3 = 0.2 \\times 0.2 \\times 0.2$: $2^3 = 8$, 3 xona, demak $0.008$.`,
      `Не обращайте внимания на запятые, перемножьте целые числа, затем отделите столько знаков после запятой, сколько их было у двух чисел **всего**.

$0.3 \\times 0.02$: $3 \\times 2 = 6$, знаков после запятой $1 + 2 = 3$, значит ответ $0.006$.
$(0.2)^3 = 0.2 \\times 0.2 \\times 0.2$: $2^3 = 8$, 3 знака, значит $0.008$.`),
    h(`Dividing decimals`, `O‘nli kasrlarni bo‘lish`, `Деление десятичных`),
    p(`Move the decimal point in **both** numbers the same number of places to the right, until the number you divide by is a whole number:
$$1.2 \\div 0.04 = 120 \\div 4 = 30$$
Both points moved two places.`,
      `**Ikkala** sonda vergulni bir xil xonaga o‘ngga suring, toki bo‘luvchi butun son bo‘lsin:
$$1.2 \\div 0.04 = 120 \\div 4 = 30$$
Ikkala vergul ikki xonaga surildi.`,
      `Сдвиньте запятую в **обоих** числах на одинаковое число знаков вправо, пока делитель не станет целым:
$$1.2 \\div 0.04 = 120 \\div 4 = 30$$
Обе запятые сдвинулись на два знака.`),
    why(`A division is a fraction: $\\frac{1.2}{0.04}$. Moving both points two places right multiplies the top and the bottom by 100, and multiplying top and bottom by the same number never changes a fraction. You simply trade an ugly fraction for a friendly one.`,
      `Bo‘lish bu kasr: $\\frac{1.2}{0.04}$. Ikkala vergulni ikki xona o‘ngga surish surat va maxrajni 100 ga ko‘paytiradi, surat va maxrajni bir xil songa ko‘paytirish esa kasrni hech qachon o‘zgartirmaydi. Siz shunchaki xunuk kasrni qulay kasrga almashtirasiz.`,
      `Деление — это дробь: $\\frac{1.2}{0.04}$. Сдвиг обеих запятых на два знака вправо умножает числитель и знаменатель на 100, а умножение числителя и знаменателя на одно число дробь не меняет. Вы просто меняете неудобную дробь на удобную.`),
    ex({ title: T(`Small decimals divided`, `Kichik o‘nli kasrlarni bo‘lish`, `Деление маленьких десятичных`),
      q: T(`What is $\\dfrac{0.0036}{0.009}$?

(A) 0.4 (B) 2.5 (C) 4 (D) 25 (E) 40`, `$\\dfrac{0.0036}{0.009}$ nechaga teng?

(A) 0.4 (B) 2.5 (C) 4 (D) 25 (E) 40`, `Чему равно $\\dfrac{0.0036}{0.009}$?

(A) 0.4 (B) 2.5 (C) 4 (D) 25 (E) 40`),
      steps: [
        T(`**Make the bottom whole:** move both points 3 places right: $\\frac{3.6}{9}$.`, `**Maxrajni butun qiling:** ikkala vergulni 3 xona o‘ngga suring: $\\frac{3.6}{9}$.`, `**Сделайте знаменатель целым:** сдвиньте обе запятые на 3 знака вправо: $\\frac{3.6}{9}$.`),
        T(`**Divide:** $36 \\div 9 = 4$, so $3.6 \\div 9 = 0.4$.`, `**Bo‘ling:** $36 \\div 9 = 4$, demak $3.6 \\div 9 = 0.4$.`, `**Разделите:** $36 \\div 9 = 4$, значит $3.6 \\div 9 = 0.4$.`),
      ],
      a: T(`**Answer: (A) 0.4.** (B) is the fraction upside down. Sense check: 0.0036 is less than 0.009, so the answer is less than 1.`, `**Javob: (A) 0.4.** (B) ag‘darilgan kasr. Mantiqiy tekshiruv: 0.0036 soni 0.009 dan kichik, demak javob 1 dan kichik.`, `**Ответ: (A) 0.4.** (B) — перевёрнутая дробь. Проверка здравым смыслом: 0.0036 меньше 0.009, значит ответ меньше 1.`) }),
    trap(`**Rounding in stages** and **miscounting decimal places** are the two traps here. The GMAT likes choices that differ only by a power of 10 (0.006, 0.06, 0.6), so one misplaced point always lands on a wrong choice. Finish with a size check: is the answer about the size you expect?`,
      `**Bosqichma-bosqich yaxlitlash** va **o‘nli xonalarni noto‘g‘ri sanash** bu yerdagi ikki tuzoq. GMAT faqat 10 ning darajasiga farq qiladigan variantlarni yaxshi ko‘radi (0.006, 0.06, 0.6), shuning uchun bitta noto‘g‘ri vergul doim noto‘g‘ri variantga tushadi. Kattalik tekshiruvi bilan tugating: javob siz kutgan kattalikdami?`,
      `**Поэтапное округление** и **неверный подсчёт знаков после запятой** — две ловушки здесь. GMAT любит варианты, отличающиеся только степенью 10 (0.006, 0.06, 0.6), поэтому одна сдвинутая запятая всегда попадает на неверный ответ. Заканчивайте проверкой размера: ответ того порядка, какого вы ждёте?`),
    tip(`Rewrite awkward decimals as a whole number times a power of 10: $0.0036 = 36 \\times 10^{-4}$ and $0.009 = 9 \\times 10^{-3}$. Then divide the whole numbers and the powers separately: $4 \\times 10^{-1} = 0.4$. This works for long chains of decimals too.`,
      `Noqulay o‘nli kasrlarni butun son va 10 ning darajasi ko‘paytmasi sifatida qayta yozing: $0.0036 = 36 \\times 10^{-4}$ va $0.009 = 9 \\times 10^{-3}$. Keyin butun sonlarni va darajalarni alohida bo‘ling: $4 \\times 10^{-1} = 0.4$. Bu uzun o‘nli kasr zanjirlari uchun ham ishlaydi.`,
      `Перепишите неудобные десятичные как целое число на степень 10: $0.0036 = 36 \\times 10^{-4}$ и $0.009 = 9 \\times 10^{-3}$. Затем разделите отдельно целые и степени: $4 \\times 10^{-1} = 0.4$. Это работает и для длинных цепочек десятичных.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`In the number 6,428.193, which digit is in the hundredths place?`, `6,428.193 sonida yuzdan birlar xonasida qaysi raqam turibdi?`, `Какая цифра стоит в разряде сотых в числе 6,428.193?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('9')], a: 4,
      ex: T(`After the point: 1 is tenths, 9 is hundredths, 3 is thousandths. (D) 4 is in the hundreds place, before the point.`, `Verguldan keyin: 1 o‘ndan birlar, 9 yuzdan birlar, 3 mingdan birlar. (D) 4 verguldan oldin, yuzlar xonasida.`, `После запятой: 1 — десятые, 9 — сотые, 3 — тысячные. (D) 4 стоит в разряде сотен, до запятой.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is 3.4651 rounded to the nearest hundredth?`, `3.4651 ni yuzdan birlargacha yaxlitlang.`, `Округлите 3.4651 до сотых.`),
      ch: [M('3.46'), M('3.465'), M('3.4651'), M('3.47'), M('3.5')], a: 3,
      ex: T(`The hundredths digit is 6 and the next digit is 5, so round up to 3.47.`, `Yuzdan birlar raqami 6, keyingisi 5, demak 3.47 ga yuqoriga yaxlitlanadi.`, `Цифра сотых 6, следующая 5, значит округляем вверх до 3.47.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $0.3 \\times 0.02$?`, `$0.3 \\times 0.02$ nechaga teng?`, `Чему равно $0.3 \\times 0.02$?`),
      ch: [M('0.0006'), M('0.006'), M('0.06'), M('0.6'), M('6')], a: 1,
      ex: T(`$3 \\times 2 = 6$ with $1 + 2 = 3$ decimal places: 0.006.`, `$3 \\times 2 = 6$, o‘nli xonalar $1 + 2 = 3$: 0.006.`, `$3 \\times 2 = 6$, знаков после запятой $1 + 2 = 3$: 0.006.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What is $1.2 \\div 0.04$?`, `$1.2 \\div 0.04$ nechaga teng?`, `Чему равно $1.2 \\div 0.04$?`),
      ch: [M('0.03'), M('0.3'), M('3'), M('30'), M('300')], a: 3,
      ex: T(`Move both points two places: $120 \\div 4 = 30$. Sense check: 0.04 fits into 1.2 many times, so the answer is big.`, `Ikkala vergulni ikki xona suring: $120 \\div 4 = 30$. Mantiqiy tekshiruv: 0.04 soni 1.2 ga ko‘p marta sig‘adi, demak javob katta.`, `Сдвиньте обе запятые на два знака: $120 \\div 4 = 30$. Проверка: 0.04 укладывается в 1.2 много раз, значит ответ большой.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is equal to $4.5 \\times 10^{-3}$?`, `Quyidagilardan qaysi biri $4.5 \\times 10^{-3}$ ga teng?`, `Какое из чисел равно $4.5 \\times 10^{-3}$?`),
      ch: [M('0.0045'), M('0.045'), M('0.45'), M('4,500'), M('45,000')], a: 0,
      ex: T(`A negative power of 10 moves the point left: 3 places left from 4.5 gives 0.0045. (D) moves it right.`, `10 ning manfiy darajasi vergulni chapga suradi: 4.5 dan 3 xona chapga 0.0045. (D) uni o‘ngga suradi.`, `Отрицательная степень 10 сдвигает запятую влево: на 3 знака влево от 4.5 будет 0.0045. (D) сдвигает вправо.`) }),
    Q({ d: 'm', shape: 'word', q: T(`In a two-digit number, the tens digit is 3 more than the units digit, and the digits add up to 11. What is the number?`, `Ikki xonali sonda o‘nlar raqami birlar raqamidan 3 ta ko‘p, raqamlar yig‘indisi esa 11. Bu qaysi son?`, `В двузначном числе цифра десятков на 3 больше цифры единиц, а сумма цифр 11. Что это за число?`),
      ch: [M('38'), M('56'), M('74'), M('83'), M('92')], a: 2,
      ex: T(`$t = u + 3$ and $t + u = 11$ give $u = 4$, $t = 7$: 74. In 38 and 56 the units digit is the bigger one.`, `$t = u + 3$ va $t + u = 11$ dan $u = 4$, $t = 7$: 74. 38 va 56 da birlar raqami kattaroq.`, `$t = u + 3$ и $t + u = 11$ дают $u = 4$, $t = 7$: 74. В 38 и 56 больше цифра единиц.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`What is $\\dfrac{0.0036}{0.009}$?`, `$\\dfrac{0.0036}{0.009}$ nechaga teng?`, `Чему равно $\\dfrac{0.0036}{0.009}$?`),
      ch: [M('0.4'), M('2.5'), M('4'), M('25'), M('40')], a: 0,
      ex: T(`Move both points 3 places: $\\frac{3.6}{9} = 0.4$. The top is smaller than the bottom, so the answer must be below 1.`, `Ikkala vergulni 3 xona suring: $\\frac{3.6}{9} = 0.4$. Surat maxrajdan kichik, demak javob 1 dan kichik bo‘lishi shart.`, `Сдвиньте обе запятые на 3 знака: $\\frac{3.6}{9} = 0.4$. Числитель меньше знаменателя, значит ответ меньше 1.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is 7.0849 rounded to the nearest hundredth?`, `7.0849 ni yuzdan birlargacha yaxlitlang.`, `Округлите 7.0849 до сотых.`),
      ch: [M('7.0'), M('7.08'), M('7.085'), M('7.09'), M('7.1')], a: 1,
      ex: T(`Look only at the thousandths digit, 4: keep 7.08. (D) comes from rounding in stages: 7.0849 to 7.085 to 7.09.`, `Faqat mingdan birlar raqamiga, 4 ga qarang: 7.08 qoladi. (D) bosqichma-bosqich yaxlitlashdan chiqadi: 7.0849 dan 7.085 ga, keyin 7.09 ga.`, `Смотрите только на цифру тысячных, 4: остаётся 7.08. (D) получается при поэтапном округлении: 7.0849 до 7.085, затем до 7.09.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $3.78 \\times 10^k = 37{,}800$, what is $k$?`, `Agar $3.78 \\times 10^k = 37{,}800$ bo‘lsa, $k$ nechaga teng?`, `Если $3.78 \\times 10^k = 37{,}800$, чему равно $k$?`),
      ch: [M('1'), M('2'), M('3'), M('4'), M('5')], a: 3,
      ex: T(`From 3.78 to 37,800 the point moves 4 places right (37.8, 378, 3,780, 37,800), so $k = 4$.`, `3.78 dan 37,800 gacha vergul 4 xona o‘ngga suriladi (37.8, 378, 3,780, 37,800), demak $k = 4$.`, `От 3.78 до 37,800 запятая сдвигается на 4 знака вправо (37.8, 378, 3,780, 37,800), значит $k = 4$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`What is $(0.2)^3$?`, `$(0.2)^3$ nechaga teng?`, `Чему равно $(0.2)^3$?`),
      ch: [M('0.000008'), M('0.00008'), M('0.0008'), M('0.006'), M('0.008')], a: 4,
      ex: T(`$2^3 = 8$, and three factors with one decimal place each give 3 places: 0.008. (D) multiplies by 3 instead of cubing.`, `$2^3 = 8$, har birida bitta o‘nli xona bo‘lgan uchta ko‘paytuvchi 3 xona beradi: 0.008. (D) kubga oshirish o‘rniga 3 ga ko‘paytiradi.`, `$2^3 = 8$, три множителя по одному знаку после запятой дают 3 знака: 0.008. (D) умножает на 3 вместо возведения в куб.`) }),
  ],
  cards: [
    card(T(`How do you multiply decimals?`, `O‘nli kasrlar qanday ko‘paytiriladi?`, `Как умножать десятичные?`), T(`Multiply as whole numbers, then give the answer as many decimal places as both numbers had in total.`, `Butun sonlardek ko‘paytiring, keyin javobga ikkala sonda jami nechta o‘nli xona bo‘lsa, shuncha xona bering.`, `Перемножьте как целые, затем отделите столько знаков, сколько было у обоих чисел вместе.`)),
    card(T(`How do you divide by a decimal?`, `O‘nli kasrga qanday bo‘linadi?`, `Как делить на десятичную?`), T(`Move the point in both numbers to the right by the same number of places until the divisor is whole.`, `Ikkala sonda vergulni bir xil xonaga o‘ngga suring, toki bo‘luvchi butun bo‘lsin.`, `Сдвиньте запятую в обоих числах вправо на одинаковое число знаков, пока делитель не станет целым.`)),
    card(T(`What does $\\times 10^n$ do?`, `$\\times 10^n$ nima qiladi?`, `Что делает $\\times 10^n$?`), T(`Moves the decimal point $n$ places right. Dividing by $10^n$ moves it $n$ places left.`, `Vergulni $n$ xona o‘ngga suradi. $10^n$ ga bo‘lish $n$ xona chapga suradi.`, `Сдвигает запятую на $n$ знаков вправо. Деление на $10^n$ — на $n$ знаков влево.`)),
  ],
  next: T(`**All the Quant, chapter 9, Digits and Decimals:** read all six sections (Digits, Decimals, Place Value, Rounding, Powers of 10, Decimal Operations) and do the problem set. Unit 1 is then complete: take the Unit 1 timed set in Practice.`,
    `**All the Quant, 9-bob, Digits and Decimals:** oltita bo‘limning hammasini o‘qing (Digits, Decimals, Place Value, Rounding, Powers of 10, Decimal Operations) va mashqlarni bajaring. Shundan keyin 1-bo‘lim tugaydi: Practice bo‘limida 1-bo‘lim bo‘yicha vaqtli to‘plamni bajaring.`,
    `**All the Quant, глава 9, Digits and Decimals:** прочитайте все шесть разделов (Digits, Decimals, Place Value, Rounding, Powers of 10, Decimal Operations) и решите задачи. На этом раздел 1 закончен: пройдите в Practice набор на время по разделу 1.`),
};
