// TODO Begin1. Doiraning radiusi R berilgan. Uning uzunligi L va yuzasi S aniqlansin.  L= 2 * π * R, S = π * R^2

// const r = 5;
// const l = 2 * Math.PI * r;
// console.log(l)

// TODO Begin2. Ikkita manfiy bo`lmagan son a va b berilgan. Ularning o`rta geometrigi G aniqlansin. G = a * b

// let num1 = 4;
// let num2 = 16;

// const G = Math.sqrt(num1 * num2);
// console.log(G);

// TODO Begin3. x ning qiymati berilganda y funksiyaning qiymati aniqlansin. y = 3 * x^6 - 6 * x^2 - 7

// let x = 3;
// let y = (3 * x ** 6) - (6 * x ** 2) - 7;
// console.log(y);


// TODO Begin4. X kg konfet A so`m turadi. 1 kg va Y kg konfet qancha turishini aniqlovchi programma tuzilsin.

// let xKg = 7;
// let aPrice = 42_000;
// let oneKg = aPrice / xKg;
// console.log(oneKg);

//TODO Begin5. Berilgan A va B sonlarining qiymatlarini almashtiring. A va B ning yangi qiymati ekranga chiqarilsin.

// let a = 22;
// let b = 33;
// //my code
// let c = b;
// b = a;
// a = c;
// console.log(a)
// console.log(b);

// TODO Integer1. Ikki xonali son berilgan. Oldin uning o'nliklar xonasidagi raqamini, so`ng birlar xonasidagi raqamini hamda ularning yig’indisini chiqaruvchi programma tuzilsin.

// let raqam = 23;
// let birliklar = raqam % 10;
// let onliklar = (raqam - birliklar) / 10;
// let yigindi = birliklar + onliklar;
// console.log(birliklar);
// console.log(onliklar);
// console.log(yigindi);


// TODO Integer2. Ikki xonali son berilgan. Uning raqamlari o'rnini almashtirishdan hosil bo`lgan sonni aniqlovchi programma tuzilsin.
// let twoDigitNum = 23;
// let birliklar = twoDigitNum % 10;
// let onliklar = (twoDigitNum - birliklar) / 10;

// console.log(`${birliklar}${onliklar}`);

// TODO Integer3. Uch xonali son berilgan. Uning yuzlar xonasidagi raqamini aniqlovchi programma tuzilsin.
// let raqam = 732;
// let yuzlar = (raqam - raqam % 100) / 100;
// console.log(yuzlar)


// TODO Integer4. 999 dan katta bo`lgan son berilgan. Bir marta bo`lib butunni va bo`lib qoldiqni olish operatsiyasidan foydalanib, berilgan sonni yuzliklar xonasidagi sonni aniqlovchi programma tuzilsin.
// * Input: 1239
// * Output: 2

// const number = 1239;
// let yuzliklar = ((number % 1000) - ((number % 1000) % 100)) / 100;
// console.log(yuzliklar)

// TODO  Integer5. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha soat, minut va sekund o'tganini aniqlovchi programma tuzilsin.

// const seconds = 12_856;

// const hours = Math.floor(seconds / 3600);
// let remaining = seconds % 3600;
// const minutes = Math.floor(remaining / 60);
// const secondsLeft = remaining % 60;

// console.log(`Kun boshlangandan buyon ${hours} soat, ${minutes} minut va ${secondsLeft} sekund vaqt o'tdi`);



// * UYGA VAZIFA QISMI

// TODO Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.
// * S = a * b
// * P = 2 * (a + b)

// let a = 12;
// let b = 17;

// let s = a * b;
// let p = 2 * (a + b);

// console.log(`Yuzasi: ${s}`);
// console.log(`Perimetri: ${p}`)


// TODO Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.

// let d = 12;
// let l = 2 * Math.PI * (d / 2);
// let s = Math.PI * (d / 2) ** 2;
// console.log(`Aylana uzunligi: ${l} va yuzasi ${s} ga teng`)

// TODO Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.
// let a = 12;

// let v = a ** 3;
// let areaCube = 6 * (a ** 2);

// console.log(`Kub hajmi ${v} ga va yuzasi ${areaCube} ga teng!`)
// TODO Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.
// let a = 5;
// let b = 7;
// let c = 3;
// let v = a * b * c;
// let s = 2 * (a * b + a * c + b * c);

// console.log(`Parallelepiped hajmi ${v} ga va yuzasi ${s} ga teng!`)


// TODO Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin. M = (a + b) / 2
// let a = 11
// let b = 13;

// let m = Math.sqrt(a * b);
// console.log(`a va b sonlarining o'rta arifmetigi ${m} ga teng`);

// TODO Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.
// let katet1 = 5;
// let katet2 = 12;

// let gipotenuza = Math.sqrt(katet1 ** 2 + katet2 ** 2);
// let perimetr = katet1 + katet2 + gipotenuza;
// console.log(`Gipotenuza: ${gipotenuza}`);
// console.log(`Perimetr: ${perimetr}`);


// TODO Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.

// let r1 = 7;
// let r2 = 5;

// let s1 = Math.PI * r1 ** 2;
// let s2 = Math.PI * r2 ** 2;

// let s = s1 - s2;
// console.log(`Qolgan yuza: ${s}`)

// TODO Begin8. Aylananing uzunligi L berilgan. Uning radiusi R va yuzasi S aniqlansin.
// const l = 24 * Math.PI;
// let radius = l / (2 * Math.PI);
// let s = Math.PI * radius ** 2;

// console.log(`Aylana radiusi ${radius} ga va yuzasi ${s} ga teng`);


// TODO Begin9. Tekislikdagi berilgan ikki nuqta (x1, y1) va (x2, y2) orasidagi L masofa topilsin.

// let x1 = 3;
// let y1 = 2;

// let x2 = 9;
// let y2 = 8;

// let d = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);

// console.log(`Ikki nuqta orasidagi masofa ${d} ga teng!`)


// TODO Begin10. A, B va C sonlari berilgan. A ni qiymati B ga, B ni qiymati C ga va C ni qiymati A ga almashtirilsin. A, B va C ning yangi qiymatilari ekranga chiqarilsin.

// let a = 11; b = 22; c = 33;
// let d = c;
// c = b;
// b = a;
// a = d;
// console.log(a, b, c)


// TODO Begin11. x ning qiymati berilganda y funksiyaning qiymati aniqlansin. y = 4 * (x - 3)^6 - 7 * (x - 3)^3 + 2

// const x = 11;
// let y = 4 * (x - 3) ** 6 - 7 * (x - 3) ** 3 + 2;
// console.log(`y ning qiymati ${y} ga teng`)


// TODO Begin12. A soni berilgan. A ning darajalarini aniqlovchi programma tuzilsin. A^3‚ A^6‚ A^9, A^15

// let a = 4;

// let a3 = a ** 3;
// let a6 = a ** 6;
// let a9 = a ** 9;
// let a15 = a ** 15;


// console.log(a3, a6, a9, a15);


// TODO Begin13. Temperatura Tf (farengeyt) da berilgan. Temperatura qiymatini Tc (gradus selsiy) ga o`tkazuvchi programma tuzilsin.
// Tc = (Tf - 32) * 5/9

// const tf = 80;

// let tc = (tf - 32) * 5 / 9;
// console.log(tc);


// TODO Begin14. X kg shokolad A so`m turadi va Y kg konfet B so`m turadi. 1 kg shokolad 1 kg konfetdan qancha qimmat turishini aniqlovchi programma tuzilsin.
// let x = 5;
// let a = 50_000;
// let y = 6;
// let b = 36_000;

// let oneKgChocolate = a / x;
// let oneKgCandy = b / y;

// let difference = oneKgChocolate - oneKgCandy;

// console.log(`Bir kg shokolat bir kg konfetda ${difference} ga qimmatroq`);


//TODO Begin15. Abdulaziz X kg olmani A so’mdan, Y kg olmani B so’mdan sotib oldi. Abdulaziz jami qancha savdo qilgan?

// let x = 5;
// let olma1Price = 6_000;

// let y = 8;
// let olma2Price = 9_000;

// let sum = x * olma1Price + y * olma2Price;

// console.log(`Abdulaziz jami ${sum} savdo qilgan`)


// TODO Integer1. Uch xonali son berilgan. Oldin uni birliklar xonasidagi raqamni so`ng o`nliklar xonasidagi raqamni chiqaruvchi programma tuzilsin.

// let number = 321;

// let birliklar = number % 10;
// let onliklar = ((number % 100) - birliklar) / 10;

// console.log(`Birlik: ${birliklar}`);
// console.log(`Onliklar: ${onliklar}`);


//TODO Integer2. Uch xonali son berilgan. Uning raqamlar yig`indisini aniqlovchi programma tuzilsin.
// let number = 567;
// let birlik = number % 10;
// let onlik = (number % 100 - birlik) / 10;
// let yuzlik = (number - number % 100) / 100;

// let raqamlarYigindisi = birlik + onlik + yuzlik;
// console.log(raqamlarYigindisi);


// TODO Integer3. Uch xonali son berilgan. Uning raqamlarini teskari tartibda yozishdan hosil bo`lgan sonni aniqlovchi program tuzilsin.

// let number = 789;

// let birlik = number % 10;
// let onlik = (number % 100 - birlik) / 10;
// let yuzlik = (number - number % 100) / 100;


// console.log(`${birlik}${onlik}${yuzlik}`);


//TODO Integer4. Uch xonali son berilgan. Uning o`nliklar xonasidagi raqam bilan yuzliklar xonasidagi raqamni almashtirishdan hosil bo`lgan sonni aniqlovchi programma tuzilsin.
// * Input: 123
// * Output: 213

// let number = 123;

// let birlik = number % 10;
// let onlik = (number % 100 - birlik) / 10;
// let yuzlik = (number - number % 100) / 100

// let yangiRaqam = "" + onlik + yuzlik + birlik;

// console.log(yangiRaqam)


// TODO Integer5. Uch xonali son berilgan. Uning o`nliklar xonasidagi raqam bilan birliklar xonasidagi raqamni almashtirishdan hosil bo`lgan sonni aniqlovchi programma tuzilsin.
// * Input: 123
// * Output: 132

// let number = 123;
// let birlik = number % 10;
// let onlik = (number % 100 - number % 10) / 10;
// let yuzlik = (number - number % 100) / 100;

// let yangiRaqam = "" + yuzlik + birlik + onlik;
// console.log(yangiRaqam);


// TODO Integer6. 999 dan katta bo`lgan son berilgan. Bir marta bo`lib butunni va bo`lib qoldiqni olish operatsiyasidan foydalanib berilgan sonni mingliklar xonasidagi sonni aniqlovchi programma tuzilsin.
//* Input: 98123
//* Output: 8

// let number = 98123;
// let minglik = (number % 10000 - (number % 10000) % 1000) / 1000;
// console.log(minglik)

// TODO Integer7. Kun boshidan boshlab N sekund vaqt o'tti. Kun boshidan boshlab qancha minut to'la o`tganligini aniqlovchi programma tuzilsin.

// let seconds = 17563;
// let minutes = Math.floor(seconds / 60);
// console.log(minutes);


// TODO Integer8. Kun boshidan boshlab N sekund vaqt o'tti. Kun boshidan boshlab qancha to'la soat o`tganligini aniqlovchi programma tuzilsin.

// let seconds = 18965;

// let hours = Math.floor(seconds / 3600);
// console.log(hours)


//TODO Integer9. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha minut va sekund o'tganini aniqlovchi programma tuzilsin.

// let seconds = 36_987;
// let minutes = Math.floor(seconds / 60);
// let secondsLeft = seconds % 60;

// console.log(`Kun boshidan buyon ${minutes} minut va ${secondsLeft} sekund vaqt o'tdi`);


// TODO Integer10. Kun boshidan boshlab N sekund vaqt o`tti. Kun boshidan boshlab qancha soat va sekund o'tganini aniqlovchi programma tuzilsin.

// let seconds = 69_879;
// let hours = Math.floor(seconds / 3600);
// let remainingSeconds = seconds % 3600;
// console.log(`Kun boshidan beri ${hours} soat va ${remainingSeconds} sekund vaqt o'tdi`);