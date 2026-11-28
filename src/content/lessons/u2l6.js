import { T, h, p, why, trap, tip, f, ex, Q, card, M } from '../kit.js';

const SP = `\\begin{aligned} x^2 - y^2 &= (x + y)(x - y) \\\\ (x + y)^2 &= x^2 + 2xy + y^2 \\\\ (x - y)^2 &= x^2 - 2xy + y^2 \\end{aligned}`;

export default {
  id: 'u2l6', tags: ['quad'], atq: { ch: '14' }, og: { tags: ['quad'] },
  title: T(`Quadratics and special products`, `Kvadrat tenglamalar va maxsus ko‘paytmalar`, `Квадратные уравнения и особые произведения`),
  stand: T(
    `After this lesson you multiply out brackets with FOIL, factor a quadratic, solve it with the zero product rule, spot disguised and one-solution quadratics, and use the three special products as shortcuts.`,
    `Bu darsdan keyin qavslarni FOIL bilan ochasiz, kvadrat uchhadni ko‘paytuvchilarga ajratasiz, uni nol ko‘paytma qoidasi bilan yechasiz, niqoblangan va bitta yechimli kvadrat tenglamalarni taniysiz hamda uchta maxsus ko‘paytmadan yorliq sifatida foydalanasiz.`,
    `После этого урока вы раскрываете скобки методом FOIL, раскладываете квадратный трёхчлен на множители, решаете уравнение по правилу нулевого произведения, узнаёте замаскированные квадратные уравнения и уравнения с одним корнем и пользуетесь тремя особыми произведениями как короткими путями.`),
  blocks: [
    h(`FOIL: multiplying two brackets`, `FOIL: ikki qavsni ko‘paytirish`, `FOIL: умножение двух скобок`),
    p(`To multiply $(x + 3)(x + 5)$, every term in the first bracket multiplies every term in the second. **FOIL** is a checklist so you miss nothing: **F**irst, **O**uter, **I**nner, **L**ast.
- First: $x \\cdot x = x^2$
- Outer: $x \\cdot 5 = 5x$
- Inner: $3 \\cdot x = 3x$
- Last: $3 \\cdot 5 = 15$

Add them and combine the middle terms: $x^2 + 8x + 15$. An expression like this, with an $x^2$ term, is a **quadratic**.`,
      `$(x + 3)(x + 5)$ ni ko‘paytirish uchun birinchi qavsdagi har bir had ikkinchi qavsdagi har bir hadga ko‘paytiriladi. **FOIL** hech narsani qoldirmaslik uchun ro‘yxat: **F**irst (birinchilar), **O**uter (tashqilar), **I**nner (ichkilar), **L**ast (oxirgilar).
- Birinchilar: $x \\cdot x = x^2$
- Tashqilar: $x \\cdot 5 = 5x$
- Ichkilar: $3 \\cdot x = 3x$
- Oxirgilar: $3 \\cdot 5 = 15$

Ularni qo‘shing va o‘rta hadlarni birlashtiring: $x^2 + 8x + 15$. $x^2$ hadi bor bunday ifoda **kvadrat** ifoda (kvadrat uchhad) deyiladi.`,
      `Чтобы перемножить $(x + 3)(x + 5)$, каждое слагаемое первой скобки умножается на каждое слагаемое второй. **FOIL** — это чек-лист, чтобы ничего не пропустить: **F**irst (первые), **O**uter (внешние), **I**nner (внутренние), **L**ast (последние).
- Первые: $x \\cdot x = x^2$
- Внешние: $x \\cdot 5 = 5x$
- Внутренние: $3 \\cdot x = 3x$
- Последние: $3 \\cdot 5 = 15$

Сложите и приведите средние слагаемые: $x^2 + 8x + 15$. Такое выражение со слагаемым $x^2$ называется **квадратным** (квадратный трёхчлен).`),
    ex({ title: T(`FOIL with a coefficient`, `Koeffitsiyentli FOIL`, `FOIL с коэффициентом`),
      q: T(`Multiply out $(2x - 1)(x + 4)$.`, `$(2x - 1)(x + 4)$ ni ko‘paytirib oching.`, `Раскройте скобки: $(2x - 1)(x + 4)$.`),
      steps: [
        T(`**F:** $2x \\cdot x = 2x^2$. **O:** $2x \\cdot 4 = 8x$. **I:** $-1 \\cdot x = -x$. **L:** $-1 \\cdot 4 = -4$.`, `**F:** $2x \\cdot x = 2x^2$. **O:** $2x \\cdot 4 = 8x$. **I:** $-1 \\cdot x = -x$. **L:** $-1 \\cdot 4 = -4$.`, `**F:** $2x \\cdot x = 2x^2$. **O:** $2x \\cdot 4 = 8x$. **I:** $-1 \\cdot x = -x$. **L:** $-1 \\cdot 4 = -4$.`),
        T(`**Combine the middle terms:** $8x - x = 7x$.`, `**O‘rta hadlarni birlashtiring:** $8x - x = 7x$.`, `**Приведите средние слагаемые:** $8x - x = 7x$.`),
      ],
      a: T(`**Answer:** $2x^2 + 7x - 4$. Keep the minus sign with the 1 the whole way through.`, `**Javob:** $2x^2 + 7x - 4$. Minus ishorasini 1 bilan oxirigacha birga olib boring.`, `**Ответ:** $2x^2 + 7x - 4$. Держите минус при единице на всём пути.`) }),
    h(`Factoring: FOIL in reverse`, `Ko‘paytuvchilarga ajratish: teskari FOIL`, `Разложение на множители: FOIL наоборот`),
    p(`To factor $x^2 + bx + c$, find **two numbers that multiply to $c$ and add to $b$**. For $x^2 + 7x + 12$: $3 \\times 4 = 12$ and $3 + 4 = 7$, so it is $(x + 3)(x + 4)$.

The sign of $c$ tells you where to look:
- $c$ **positive**: both numbers have the same sign, the sign of $b$. $x^2 - 7x + 12 = (x - 3)(x - 4)$.
- $c$ **negative**: the numbers have opposite signs. $x^2 - x - 12 = (x - 4)(x + 3)$, because $-4 \\times 3 = -12$ and $-4 + 3 = -1$.`,
      `$x^2 + bx + c$ ni ko‘paytuvchilarga ajratish uchun **ko‘paytmasi $c$ ga, yig‘indisi $b$ ga teng ikki sonni** toping. $x^2 + 7x + 12$ uchun: $3 \\times 4 = 12$ va $3 + 4 = 7$, demak u $(x + 3)(x + 4)$.

$c$ ning ishorasi qayerdan izlashni aytadi:
- $c$ **musbat**: ikkala son bir xil ishorali, $b$ ning ishorasida. $x^2 - 7x + 12 = (x - 3)(x - 4)$.
- $c$ **manfiy**: sonlar qarama-qarshi ishorali. $x^2 - x - 12 = (x - 4)(x + 3)$, chunki $-4 \\times 3 = -12$ va $-4 + 3 = -1$.`,
      `Чтобы разложить $x^2 + bx + c$, найдите **два числа, произведение которых $c$, а сумма $b$**. Для $x^2 + 7x + 12$: $3 \\times 4 = 12$ и $3 + 4 = 7$, значит это $(x + 3)(x + 4)$.

Знак $c$ подсказывает, где искать:
- $c$ **положительное**: оба числа одного знака, знака $b$. $x^2 - 7x + 12 = (x - 3)(x - 4)$.
- $c$ **отрицательное**: числа разных знаков. $x^2 - x - 12 = (x - 4)(x + 3)$, потому что $-4 \\times 3 = -12$ и $-4 + 3 = -1$.`),
    h(`Solving: set it to zero, then factor`, `Yechish: nolga tenglang, keyin ajrating`, `Решение: приравняйте к нулю, потом разложите`),
    p(`To solve a quadratic equation:
1. Move everything to one side so that the other side is **0**.
2. **Factor.**
3. Set **each factor** equal to 0 and solve.

$x^2 - x = 12$ becomes $x^2 - x - 12 = 0$, so $(x - 4)(x + 3) = 0$, and $x = 4$ or $x = -3$. A quadratic usually has two solutions, often called its **roots**.`,
      `Kvadrat tenglamani yechish uchun:
1. Hammasini bir tomonga o‘tkazing, ikkinchi tomon **0** bo‘lsin.
2. **Ko‘paytuvchilarga ajrating.**
3. **Har bir ko‘paytuvchini** 0 ga tenglab, yeching.

$x^2 - x = 12$ tenglamasi $x^2 - x - 12 = 0$ ga aylanadi, demak $(x - 4)(x + 3) = 0$, va $x = 4$ yoki $x = -3$. Kvadrat tenglamaning odatda ikkita yechimi bo‘ladi, ular ko‘pincha **ildizlar** deyiladi.`,
      `Чтобы решить квадратное уравнение:
1. Перенесите всё в одну часть, чтобы в другой остался **0**.
2. **Разложите** на множители.
3. Приравняйте **каждый множитель** к 0 и решите.

$x^2 - x = 12$ превращается в $x^2 - x - 12 = 0$, значит $(x - 4)(x + 3) = 0$, и $x = 4$ или $x = -3$. У квадратного уравнения обычно два решения, их часто называют **корнями**.`),
    why(`If two numbers multiply to **0**, at least one of them must be 0. That is the only number with this power. So $(x - 4)(x + 3) = 0$ forces $x - 4 = 0$ or $x + 3 = 0$. If the product were 4 instead, it would tell you nothing about each factor (it could be $2 \\times 2$, $1 \\times 4$, $8 \\times \\frac{1}{2}$...). That is why step 1 is "make one side zero".`,
      `Agar ikki sonning ko‘paytmasi **0** bo‘lsa, ulardan kamida bittasi 0 bo‘lishi shart. Bunday kuchga faqat 0 ega. Shuning uchun $(x - 4)(x + 3) = 0$ dan $x - 4 = 0$ yoki $x + 3 = 0$ kelib chiqadi. Agar ko‘paytma 4 bo‘lganida, bu har bir ko‘paytuvchi haqida hech narsa aytmasdi ($2 \\times 2$, $1 \\times 4$, $8 \\times \\frac{1}{2}$... bo‘lishi mumkin). Shuning uchun 1-qadam "bir tomonni nol qiling".`,
      `Если произведение двух чисел равно **0**, хотя бы одно из них равно 0. Такой силой обладает только ноль. Поэтому $(x - 4)(x + 3) = 0$ означает $x - 4 = 0$ или $x + 3 = 0$. Если бы произведение было 4, это ничего не сказало бы о каждом множителе ($2 \\times 2$, $1 \\times 4$, $8 \\times \\frac{1}{2}$...). Вот почему шаг 1 — «сделайте одну часть нулём».`),
    ex({ title: T(`Set to zero, factor, solve`, `Nolga tenglang, ajrating, yeching`, `Ноль, разложение, решение`),
      q: T(`If $x^2 + 3x = 28$, what are the possible values of $x$?

(A) $-7$ and 4 (B) $-4$ and 7 (C) 4 only (D) 7 only (E) $-7$ and $-4$`, `Agar $x^2 + 3x = 28$ bo‘lsa, $x$ ning mumkin bo‘lgan qiymatlari qaysilar?

(A) $-7$ va 4 (B) $-4$ va 7 (C) faqat 4 (D) faqat 7 (E) $-7$ va $-4$`, `Если $x^2 + 3x = 28$, каковы возможные значения $x$?

(A) $-7$ и 4 (B) $-4$ и 7 (C) только 4 (D) только 7 (E) $-7$ и $-4$`),
      steps: [
        T(`**Zero on one side:** $x^2 + 3x - 28 = 0$.`, `**Bir tomonda nol:** $x^2 + 3x - 28 = 0$.`, `**Ноль в одной части:** $x^2 + 3x - 28 = 0$.`),
        T(`**Factor:** two numbers with product $-28$ and sum $3$: $7$ and $-4$. So $(x + 7)(x - 4) = 0$.`, `**Ajrating:** ko‘paytmasi $-28$, yig‘indisi $3$ bo‘lgan ikki son: $7$ va $-4$. Demak $(x + 7)(x - 4) = 0$.`, `**Разложите:** два числа с произведением $-28$ и суммой $3$: $7$ и $-4$. Значит $(x + 7)(x - 4) = 0$.`),
        T(`**Solve each factor:** $x = -7$ or $x = 4$.`, `**Har bir ko‘paytuvchini yeching:** $x = -7$ yoki $x = 4$.`, `**Решите каждый множитель:** $x = -7$ или $x = 4$.`),
      ],
      a: T(`**Answer: (A).** (B) flips both signs: the factor $(x + 7)$ gives $x = -7$, not 7.`, `**Javob: (A).** (B) ikkala ishorani teskari qiladi: $(x + 7)$ ko‘paytuvchisi $x = -7$ beradi, 7 emas.`, `**Ответ: (A).** (B) переворачивает оба знака: множитель $(x + 7)$ даёт $x = -7$, а не 7.`) }),
    trap(`**Disguised quadratics.** Faced with $x^2 = 5x$, never divide both sides by $x$: you would lose the solution $x = 0$. Move everything to one side and factor: $x^2 - 5x = 0$, so $x(x - 5) = 0$, and $x = 0$ or $x = 5$. The same goes for equations like $x^3 = 4x$ or $\\frac{12}{x} = x + 1$: rearrange to "something $= 0$" first.`,
      `**Niqoblangan kvadrat tenglamalar.** $x^2 = 5x$ ni ko‘rganda hech qachon ikkala tomonni $x$ ga bo‘lmang: $x = 0$ yechimini yo‘qotasiz. Hammasini bir tomonga o‘tkazib, ajrating: $x^2 - 5x = 0$, demak $x(x - 5) = 0$, va $x = 0$ yoki $x = 5$. $x^3 = 4x$ yoki $\\frac{12}{x} = x + 1$ kabi tenglamalarda ham shunday: avval "nimadir $= 0$" ko‘rinishiga keltiring.`,
      `**Замаскированные квадратные уравнения.** Увидев $x^2 = 5x$, никогда не делите обе части на $x$: потеряете решение $x = 0$. Перенесите всё в одну часть и разложите: $x^2 - 5x = 0$, значит $x(x - 5) = 0$, и $x = 0$ или $x = 5$. То же с уравнениями вроде $x^3 = 4x$ или $\\frac{12}{x} = x + 1$: сначала приведите к виду «что-то $= 0$».`),
    h(`Square roots, one-solution quadratics and zero denominators`, `Kvadrat ildiz, bitta yechimli tenglamalar va nol maxraj`, `Квадратный корень, один корень и ноль в знаменателе`),
    p(`**Taking the square root.** If a squared bracket equals a number, take the root of both sides and remember **both** signs: $(x - 3)^2 = 16$ gives $x - 3 = 4$ or $x - 3 = -4$, so $x = 7$ or $x = -1$.

**One-solution quadratics.** A perfect square equal to zero has only one solution: $x^2 - 6x + 9 = 0$ is $(x - 3)^2 = 0$, so $x = 3$ only.

**Zero in the denominator.** A denominator can never be 0, so throw out any solution that makes it 0. In $\\frac{x^2 - 9}{x - 3} = 0$, the top gives $x = 3$ or $x = -3$, but $x = 3$ makes the bottom 0, so $x = -3$ only.`,
      `**Kvadrat ildiz olish.** Kvadratga oshirilgan qavs songa teng bo‘lsa, ikkala tomondan ildiz oling va **ikkala** ishorani eslang: $(x - 3)^2 = 16$ dan $x - 3 = 4$ yoki $x - 3 = -4$, demak $x = 7$ yoki $x = -1$.

**Bitta yechimli kvadrat tenglamalar.** Nolga teng to‘liq kvadratning yechimi bitta: $x^2 - 6x + 9 = 0$ bu $(x - 3)^2 = 0$, demak faqat $x = 3$.

**Maxrajda nol.** Maxraj hech qachon 0 bo‘lolmaydi, shuning uchun uni 0 qiladigan yechimni chiqarib tashlang. $\\frac{x^2 - 9}{x - 3} = 0$ da surat $x = 3$ yoki $x = -3$ beradi, lekin $x = 3$ maxrajni 0 qiladi, demak faqat $x = -3$.`,
      `**Извлечение корня.** Если скобка в квадрате равна числу, извлеките корень из обеих частей и помните про **оба** знака: $(x - 3)^2 = 16$ даёт $x - 3 = 4$ или $x - 3 = -4$, значит $x = 7$ или $x = -1$.

**Уравнения с одним корнем.** Полный квадрат, равный нулю, даёт одно решение: $x^2 - 6x + 9 = 0$ — это $(x - 3)^2 = 0$, значит только $x = 3$.

**Ноль в знаменателе.** Знаменатель не может быть 0, поэтому отбросьте решение, которое его обнуляет. В $\\frac{x^2 - 9}{x - 3} = 0$ числитель даёт $x = 3$ или $x = -3$, но $x = 3$ обнуляет знаменатель, значит только $x = -3$.`),
    h(`The three special products`, `Uchta maxsus ko‘paytma`, `Три особых произведения`),
    f(M(SP), T(`Learn these in both directions`, `Bularni ikki tomonga ham o‘rganing`, `Выучите их в обе стороны`)),
    p(`These three patterns appear in a large share of hard algebra questions, usually **in disguise**. Train yourself to see them from either side:
- $x^2 - 16$ is $(x + 4)(x - 4)$; $99^2 - 1$ is $(99 + 1)(99 - 1) = 9{,}800$.
- $(x + y)^2$ contains $xy$: if you know $x + y$ and $xy$, you know $x^2 + y^2$ without finding $x$ or $y$.
- $a^2 - 2ab + b^2$ is $(a - b)^2$, so it is never negative.`,
      `Bu uchta qolip murakkab algebra savollarining katta qismida, odatda **niqoblangan** holda uchraydi. Ularni ikkala tomondan ko‘rishga o‘rganing:
- $x^2 - 16$ bu $(x + 4)(x - 4)$; $99^2 - 1$ bu $(99 + 1)(99 - 1) = 9{,}800$.
- $(x + y)^2$ ichida $xy$ bor: $x + y$ va $xy$ ni bilsangiz, $x$ yoki $y$ ni topmasdan $x^2 + y^2$ ni bilasiz.
- $a^2 - 2ab + b^2$ bu $(a - b)^2$, demak u hech qachon manfiy emas.`,
      `Эти три шаблона встречаются в большой доле сложных вопросов по алгебре, обычно **замаскированными**. Учитесь видеть их с обеих сторон:
- $x^2 - 16$ — это $(x + 4)(x - 4)$; $99^2 - 1$ — это $(99 + 1)(99 - 1) = 9{,}800$.
- В $(x + y)^2$ есть $xy$: зная $x + y$ и $xy$, вы знаете $x^2 + y^2$, не находя $x$ и $y$.
- $a^2 - 2ab + b^2$ — это $(a - b)^2$, поэтому оно никогда не отрицательно.`),
    ex({ title: T(`Difference of squares in disguise`, `Niqoblangan kvadratlar ayirmasi`, `Разность квадратов под маской`),
      q: T(`If $a + b = 9$ and $a^2 - b^2 = 45$, what is $a - b$?

(A) 3 (B) 5 (C) 9 (D) 36 (E) 54`, `Agar $a + b = 9$ va $a^2 - b^2 = 45$ bo‘lsa, $a - b$ nechaga teng?

(A) 3 (B) 5 (C) 9 (D) 36 (E) 54`, `Если $a + b = 9$ и $a^2 - b^2 = 45$, чему равно $a - b$?

(A) 3 (B) 5 (C) 9 (D) 36 (E) 54`),
      steps: [
        T(`**See the pattern:** $a^2 - b^2 = (a + b)(a - b)$.`, `**Qolipni ko‘ring:** $a^2 - b^2 = (a + b)(a - b)$.`, `**Увидьте шаблон:** $a^2 - b^2 = (a + b)(a - b)$.`),
        T(`**Substitute:** $45 = 9(a - b)$, so $a - b = 5$.`, `**O‘rniga qo‘ying:** $45 = 9(a - b)$, demak $a - b = 5$.`, `**Подставьте:** $45 = 9(a - b)$, значит $a - b = 5$.`),
      ],
      a: T(`**Answer: (B) 5.** No need to find $a$ and $b$ (they are 7 and 2). (D) 36 subtracts 9 from 45 instead of dividing.`, `**Javob: (B) 5.** $a$ va $b$ ni topish shart emas (ular 7 va 2). (D) 36 bo‘lish o‘rniga 45 dan 9 ni ayiradi.`, `**Ответ: (B) 5.** Находить $a$ и $b$ не нужно (это 7 и 2). (D) 36 вычитает 9 из 45 вместо деления.`) }),
    tip(`For $x^2 + bx + c = 0$, the two roots always **add up to $-b$** and **multiply to $c$**. For $x^2 - x - 12 = 0$ the roots add to 1 and multiply to $-12$. When a question asks only for the sum or product of the roots, you can answer without factoring. This also gives a quick check after you factor.`,
      `$x^2 + bx + c = 0$ uchun ikki ildizning **yig‘indisi doim $-b$** ga, **ko‘paytmasi $c$** ga teng. $x^2 - x - 12 = 0$ da ildizlar yig‘indisi 1, ko‘paytmasi $-12$. Savol faqat ildizlar yig‘indisi yoki ko‘paytmasini so‘rasa, ajratmasdan javob berish mumkin. Bu ajratgandan keyin tez tekshiruv ham bo‘ladi.`,
      `Для $x^2 + bx + c = 0$ два корня всегда **в сумме дают $-b$**, а **в произведении $c$**. У $x^2 - x - 12 = 0$ сумма корней 1, произведение $-12$. Если спрашивают только сумму или произведение корней, можно ответить без разложения. Это ещё и быстрая проверка после разложения.`),
  ],
  quiz: [
    Q({ d: 'e', shape: 'calc', q: T(`Which of the following is equal to $(x + 3)(x - 5)$?`, `Quyidagilardan qaysi biri $(x + 3)(x - 5)$ ga teng?`, `Какое из выражений равно $(x + 3)(x - 5)$?`),
      ch: [M('$x^2 - 15$'), M('$x^2 - 8x - 15$'), M('$x^2 - 2x - 15$'), M('$x^2 + 2x - 15$'), M('$x^2 + 8x - 15$')], a: 2,
      ex: T(`F: $x^2$. O: $-5x$. I: $3x$. L: $-15$. The middle terms give $-5x + 3x = -2x$: $x^2 - 2x - 15$. (A) skips the Outer and Inner terms; (D) gets the sign of the middle term wrong.`, `F: $x^2$. O: $-5x$. I: $3x$. L: $-15$. O‘rta hadlar $-5x + 3x = -2x$: $x^2 - 2x - 15$. (A) tashqi va ichki hadlarni tushirib qoldiradi; (D) o‘rta hadning ishorasini xato oladi.`, `F: $x^2$. O: $-5x$. I: $3x$. L: $-15$. Средние слагаемые дают $-5x + 3x = -2x$: $x^2 - 2x - 15$. (A) пропускает внешние и внутренние слагаемые; (D) ошибается в знаке среднего.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`If $x^2 - x - 12 = 0$, what is the sum of all possible values of $x$?`, `Agar $x^2 - x - 12 = 0$ bo‘lsa, $x$ ning barcha mumkin bo‘lgan qiymatlari yig‘indisi nechaga teng?`, `Если $x^2 - x - 12 = 0$, чему равна сумма всех возможных значений $x$?`),
      ch: [M('$-7$'), M('$-1$'), M('1'), M('7'), M('12')], a: 2,
      ex: T(`$(x - 4)(x + 3) = 0$, so $x = 4$ or $x = -3$, and $4 + (-3) = 1$. Shortcut: the roots add to $-b = 1$. (B) flips the signs of both roots; (D) adds 4 and 3 and ignores the signs.`, `$(x - 4)(x + 3) = 0$, demak $x = 4$ yoki $x = -3$, va $4 + (-3) = 1$. Yorliq: ildizlar yig‘indisi $-b = 1$. (B) ikkala ildizning ishorasini teskari qiladi; (D) ishoralarni e’tiborsiz qoldirib 4 va 3 ni qo‘shadi.`, `$(x - 4)(x + 3) = 0$, значит $x = 4$ или $x = -3$, и $4 + (-3) = 1$. Короткий путь: сумма корней $-b = 1$. (B) переворачивает знаки обоих корней; (D) складывает 4 и 3, забыв о знаках.`) }),
    Q({ d: 'e', shape: 'calc', q: T(`What are all the solutions of $x^2 = 5x$?`, `$x^2 = 5x$ ning barcha yechimlari qaysilar?`, `Каковы все решения уравнения $x^2 = 5x$?`),
      ch: [T(`5 only`, `Faqat 5`, `Только 5`), T(`$-5$ and 5`, `$-5$ va 5`, `$-5$ и 5`), T(`0 only`, `Faqat 0`, `Только 0`), T(`$-5$ and 0`, `$-5$ va 0`, `$-5$ и 0`), T(`0 and 5`, `0 va 5`, `0 и 5`)], a: 4,
      ex: T(`$x^2 - 5x = 0$, so $x(x - 5) = 0$, and $x = 0$ or $x = 5$. (A) is the answer you get by dividing both sides by $x$, which throws away $x = 0$.`, `$x^2 - 5x = 0$, demak $x(x - 5) = 0$, va $x = 0$ yoki $x = 5$. (A) ikkala tomonni $x$ ga bo‘lganda chiqadi, bu $x = 0$ ni yo‘qotadi.`, `$x^2 - 5x = 0$, значит $x(x - 5) = 0$, и $x = 0$ или $x = 5$. (A) получается делением обеих частей на $x$, что теряет $x = 0$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $(x - 3)^2 = 16$, what is the product of all possible values of $x$?`, `Agar $(x - 3)^2 = 16$ bo‘lsa, $x$ ning barcha mumkin bo‘lgan qiymatlari ko‘paytmasi nechaga teng?`, `Если $(x - 3)^2 = 16$, чему равно произведение всех возможных значений $x$?`),
      ch: [M('$-16$'), M('$-7$'), M('$-1$'), M('7'), M('16')], a: 1,
      ex: T(`$x - 3 = 4$ or $x - 3 = -4$, so $x = 7$ or $x = -1$. The product is $-7$. (D) 7 forgets the negative root and keeps only $x = 7$.`, `$x - 3 = 4$ yoki $x - 3 = -4$, demak $x = 7$ yoki $x = -1$. Ko‘paytma $-7$. (D) 7 manfiy ildizni unutib, faqat $x = 7$ ni oladi.`, `$x - 3 = 4$ или $x - 3 = -4$, значит $x = 7$ или $x = -1$. Произведение $-7$. (D) 7 забывает отрицательный корень и оставляет только $x = 7$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $x + y = 7$ and $x - y = 3$, what is $x^2 - y^2$?`, `Agar $x + y = 7$ va $x - y = 3$ bo‘lsa, $x^2 - y^2$ nechaga teng?`, `Если $x + y = 7$ и $x - y = 3$, чему равно $x^2 - y^2$?`),
      ch: [M('10'), M('21'), M('29'), M('40'), M('58')], a: 1,
      ex: T(`$x^2 - y^2 = (x + y)(x - y) = 7 \\times 3 = 21$. (C) 29 is $x^2 + y^2$ (with $x = 5$, $y = 2$); (D) 40 is $7^2 - 3^2$.`, `$x^2 - y^2 = (x + y)(x - y) = 7 \\times 3 = 21$. (C) 29 bu $x^2 + y^2$ ($x = 5$, $y = 2$ da); (D) 40 bu $7^2 - 3^2$.`, `$x^2 - y^2 = (x + y)(x - y) = 7 \\times 3 = 21$. (C) 29 — это $x^2 + y^2$ (при $x = 5$, $y = 2$); (D) 40 — это $7^2 - 3^2$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $\\dfrac{x^2 - 9}{x - 3} = 0$, what is $x$?`, `Agar $\\dfrac{x^2 - 9}{x - 3} = 0$ bo‘lsa, $x$ nechaga teng?`, `Если $\\dfrac{x^2 - 9}{x - 3} = 0$, чему равно $x$?`),
      ch: [T(`$-3$ only`, `Faqat $-3$`, `Только $-3$`), T(`3 only`, `Faqat 3`, `Только 3`), T(`$-3$ and 3`, `$-3$ va 3`, `$-3$ и 3`), T(`0`, `0`, `0`), T(`No value of $x$`, `Hech qanday $x$`, `Ни одно`)], a: 0,
      ex: T(`A fraction is 0 when its top is 0: $x^2 = 9$, so $x = 3$ or $x = -3$. But $x = 3$ makes the bottom 0, which is not allowed. So $x = -3$ only. (C) forgets to check the denominator.`, `Kasr surati 0 bo‘lganda 0 ga teng: $x^2 = 9$, demak $x = 3$ yoki $x = -3$. Lekin $x = 3$ maxrajni 0 qiladi, bunga ruxsat yo‘q. Demak faqat $x = -3$. (C) maxrajni tekshirishni unutadi.`, `Дробь равна 0, когда числитель равен 0: $x^2 = 9$, значит $x = 3$ или $x = -3$. Но $x = 3$ обнуляет знаменатель, так нельзя. Значит только $x = -3$. (C) забывает проверить знаменатель.`) }),
  ],
  prac: [
    Q({ d: 'm', shape: 'calc', q: T(`What is $101^2 - 99^2$?`, `$101^2 - 99^2$ nechaga teng?`, `Чему равно $101^2 - 99^2$?`),
      ch: [M('2'), M('4'), M('200'), M('400'), M('4,000')], a: 3,
      ex: T(`Difference of squares: $(101 + 99)(101 - 99) = 200 \\times 2 = 400$. No big squaring needed. (B) 4 is $(101 - 99)^2$, which is a different thing.`, `Kvadratlar ayirmasi: $(101 + 99)(101 - 99) = 200 \\times 2 = 400$. Katta sonlarni kvadratga oshirish shart emas. (B) 4 bu $(101 - 99)^2$, bu boshqa narsa.`, `Разность квадратов: $(101 + 99)(101 - 99) = 200 \\times 2 = 400$. Возводить большие числа в квадрат не нужно. (B) 4 — это $(101 - 99)^2$, совсем другое.`) }),
    Q({ d: 'h', shape: 'calc', q: T(`The equation $x^2 - 6x + k = 0$ has exactly one solution. What is $k$?`, `$x^2 - 6x + k = 0$ tenglamaning aynan bitta yechimi bor. $k$ nechaga teng?`, `Уравнение $x^2 - 6x + k = 0$ имеет ровно одно решение. Чему равно $k$?`),
      ch: [M('$-9$'), M('$-3$'), M('3'), M('6'), M('9')], a: 4,
      ex: T(`Exactly one solution means a perfect square: $(x - 3)^2 = x^2 - 6x + 9$. So $k = 9$ and the only solution is $x = 3$. (C) 3 is the solution, not $k$.`, `Aynan bitta yechim to‘liq kvadratni bildiradi: $(x - 3)^2 = x^2 - 6x + 9$. Demak $k = 9$, yagona yechim esa $x = 3$. (C) 3 bu $k$ emas, yechim.`, `Ровно одно решение означает полный квадрат: $(x - 3)^2 = x^2 - 6x + 9$. Значит $k = 9$, а единственное решение $x = 3$. (C) 3 — это решение, а не $k$.`) }),
    Q({ d: 'm', shape: 'calc', q: T(`If $(x + y)^2 = 50$ and $xy = 12$, what is $x^2 + y^2$?`, `Agar $(x + y)^2 = 50$ va $xy = 12$ bo‘lsa, $x^2 + y^2$ nechaga teng?`, `Если $(x + y)^2 = 50$ и $xy = 12$, чему равно $x^2 + y^2$?`),
      ch: [M('26'), M('38'), M('50'), M('62'), M('74')], a: 0,
      ex: T(`$(x + y)^2 = x^2 + 2xy + y^2$, so $50 = x^2 + y^2 + 24$ and $x^2 + y^2 = 26$. (B) 38 subtracts $xy$ once instead of $2xy$; (C) 50 assumes $(x + y)^2 = x^2 + y^2$.`, `$(x + y)^2 = x^2 + 2xy + y^2$, demak $50 = x^2 + y^2 + 24$ va $x^2 + y^2 = 26$. (B) 38 $2xy$ o‘rniga $xy$ ni bir marta ayiradi; (C) 50 $(x + y)^2 = x^2 + y^2$ deb hisoblaydi.`, `$(x + y)^2 = x^2 + 2xy + y^2$, значит $50 = x^2 + y^2 + 24$ и $x^2 + y^2 = 26$. (B) 38 вычитает $xy$ один раз вместо $2xy$; (C) 50 считает, что $(x + y)^2 = x^2 + y^2$.`) }),
    Q({ d: 'm', shape: 'word', q: T(`The product of two consecutive positive integers is 56. What is their sum?`, `Ketma-ket keladigan ikki musbat butun sonning ko‘paytmasi 56 ga teng. Ularning yig‘indisi nechaga teng?`, `Произведение двух последовательных положительных целых чисел равно 56. Чему равна их сумма?`),
      ch: [M('7'), M('8'), M('13'), M('15'), M('17')], a: 3,
      ex: T(`$n(n + 1) = 56$ gives $n^2 + n - 56 = 0$, so $(n + 8)(n - 7) = 0$. Positive, so $n = 7$: the integers are 7 and 8, and their sum is 15. Quicker: which neighbours multiply to 56? $7 \\times 8$. (A) and (B) are the integers themselves.`, `$n(n + 1) = 56$ dan $n^2 + n - 56 = 0$, demak $(n + 8)(n - 7) = 0$. Musbat, demak $n = 7$: sonlar 7 va 8, yig‘indisi 15. Tezroq: qaysi qo‘shni sonlar ko‘paytmasi 56? $7 \\times 8$. (A) va (B) sonlarning o‘zi.`, `$n(n + 1) = 56$ даёт $n^2 + n - 56 = 0$, значит $(n + 8)(n - 7) = 0$. Числа положительные, значит $n = 7$: это 7 и 8, сумма 15. Быстрее: какие соседние числа дают 56? $7 \\times 8$. (A) и (B) — сами числа.`) }),
  ],
  cards: [
    card(T(`How do you factor $x^2 + bx + c$?`, `$x^2 + bx + c$ qanday ajratiladi?`, `Как разложить $x^2 + bx + c$?`), T(`Find two numbers that multiply to $c$ and add to $b$.`, `Ko‘paytmasi $c$ ga, yig‘indisi $b$ ga teng ikki sonni toping.`, `Найдите два числа с произведением $c$ и суммой $b$.`)),
    card(T(`$x^2 = 5x$. Can you divide by $x$?`, `$x^2 = 5x$. $x$ ga bo‘lsa bo‘ladimi?`, `$x^2 = 5x$. Можно делить на $x$?`), T(`No. Factor instead: $x(x - 5) = 0$, so $x = 0$ or $x = 5$.`, `Yo‘q. Ajrating: $x(x - 5) = 0$, demak $x = 0$ yoki $x = 5$.`, `Нет. Разложите: $x(x - 5) = 0$, значит $x = 0$ или $x = 5$.`)),
    card(T(`The three special products?`, `Uchta maxsus ko‘paytma?`, `Три особых произведения?`), T(`$x^2 - y^2 = (x + y)(x - y)$, $(x + y)^2 = x^2 + 2xy + y^2$, $(x - y)^2 = x^2 - 2xy + y^2$.`, `$x^2 - y^2 = (x + y)(x - y)$, $(x + y)^2 = x^2 + 2xy + y^2$, $(x - y)^2 = x^2 - 2xy + y^2$.`, `$x^2 - y^2 = (x + y)(x - y)$, $(x + y)^2 = x^2 + 2xy + y^2$, $(x - y)^2 = x^2 - 2xy + y^2$.`)),
  ],
  next: T(`**All the Quant, chapter 14, Quadratic Equations:** read Factoring, Disguised Quadratics, Taking the Square Root, FOIL, One-Solution Quadratics, Zero in the Denominator and The Three Special Products, then do the chapter problem set. Unit 2 is then complete: take the Unit 2 timed set in Practice.`,
    `**All the Quant, 14-bob, Quadratic Equations:** Factoring, Disguised Quadratics, Taking the Square Root, FOIL, One-Solution Quadratics, Zero in the Denominator va The Three Special Products bo‘limlarini o‘qing, keyin bob mashqlarini bajaring. Shundan keyin 2-bo‘lim tugaydi: Practice bo‘limida 2-bo‘lim bo‘yicha vaqtli to‘plamni bajaring.`,
    `**All the Quant, глава 14, Quadratic Equations:** прочитайте Factoring, Disguised Quadratics, Taking the Square Root, FOIL, One-Solution Quadratics, Zero in the Denominator и The Three Special Products, затем решите задачи главы. На этом раздел 2 закончен: пройдите в Practice набор на время по разделу 2.`),
};
