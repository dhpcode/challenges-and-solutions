// TODO if1. Butun son berilgan. Agar berilgan son musbat bo`lsa, 1 ga oshiring, aks holda 2 ga kamaytiring. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.

// let number = -5;

// if (number >= 0) {
//   number += 1;
// } else {
//   number -= 2
// }

// console.log(number)


// TODO if2. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat va manfiy son borligini aniqlovchi programma tuzilsin.
// let a = -4;
// let b = -23;
// let c = 22;

// let musbat = 0;
// let manfiy = 0;

// if (a > 0) {
//   musbat += 1
// } else {
//   manfiy += 1
// }

// if (b > 0) {
//   musbat += 1;
// } else {
//   manfiy += 1;
// }

// if (c > 0) {
//   musbat += 1;
// }
// else {
//   manfiy += 1;
// }

// console.log(`Musbat sonlar soni: ${musbat}`);
// console.log(`Manfiy sonlar soni: ${manfiy}`);


// TODO if3. Uchta son berilgan. Shu sonlarni avval kichigini keyin kattasini ekranga chiqaruvchi programma tuzilsin.

// let a = 25;
// let b = 32;
// let c = 13;


// //? shartlar
// // 1) a < b < c
// // 2) a < c < b
// // 3) b < a < c
// // 4) b < c < a
// // 5) c < a < b
// // 6) c < b < a

// if (a < b && b < c) {
//   console.log(a, b, c)
// } else if (a < c && c < b) {
//   console.log(a, c, b)
// } else if (b < a && a < c) {
//   console.log(b, a, c)
// } else if (b < c && c < a) {
//   console.log(b, c, a)
// } else if (c < a && a < b) {
//   console.log(c, a, b)
// } else if (c < b && b < a) {
//   console.log(c, b, a)
// }

// TODO if4. Uchta butun son berilgan. Shu sonlarni ikkitasi o`zaro teng, qolgan bittasini tartib raqami aniqlansin.

// let a = 33;
// let b = 33;
// let c = 33;

// if (a === b && b !== c) {
//   console.log(`${c} uchinchi o'rinda turibdi`)
// } else if (a === c && a !== b) {
//   console.log(`${b} ikkinchi o'rinda turibdi`)
// } else if (b === c && b !== a) {
//   console.log(`${a} birinchi o'rinda turibdi`)
// } else {
//   console.log('Hamma raqam turlicha yoki bir xil')
// }


// TODO if5. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.

// //agar x < -2 yoki x > 2 bo’lsa 2 * x 
// //aks holda -3 * x;

// let x = -1;

// if (x < -2 || x > 2) {
//   x *= 2;
// } else {
//   x *= -3
// }

// console.log(x)


// TODO if6. Butun son berilgan. Berilgan sonni "musbat toq", "musbat juft", "nol", “manfiy juft”, “manfiy toq” ekranga yozadigan programma tuzilsin.
// let number = +prompt('Raqamni kiriting: ')

// if (number > 0 && number % 2 === 0) {
//   console.log(`${number} musbat juft`)
// } else if (number > 0 && number % 2 === 1) {
//   console.log(`${number} musbat toq`)
// } else if (number < 0 && number % 2 === 0) {
//   console.log(`${number} manfiy juft`)
// } else if (number % 2 === -1) {
//   console.log(`%{number} manfiy toq`)
// } else {
//   console.log(`Raqam nolga teng`)
// }


// TODO Case1. 1-7 gacha bo'lgan butun sonlar berilgan. Kiritilgan songa mos ravishda hafta kunlarini so'zda ifodalovchi programma tuzilsin. (1-Dushanba, 2-Seshanba,...h.k)
// let day = new Date().getDay();

// switch(day) {
//   case 1:
//     console.log('Dushanba');
//     break;
//   case 2:
//     console.log('Seshanba');
//     break;
//   case 3:
//     console.log('Chorshanba');
//     break;
//   case 4:
//     console.log('Payshanba');
//     break;
//   case 5:
//     console.log('Juma');
//     break;
//   case 6:
//     console.log('Shanba');
//     break;
//   case 0:
//     console.log('Yakshanba');
//     break;
//   default:
//     console.log('Noto\'g\'ri kun raqami');
// }


// TODO Case2. A, B haqiqiy va amal butun soni berilgan. A va B sonlari ustida arifmetik amallar bajaruvchi programma tuzilsin. Amal quyidagi qiymatlarni qabul qiladi: 1-qo`shish, 2-ayirish, 3-bo`lish, 4- ko`paytirish.

// let a = +prompt('1-raqamni kiriting:');
// let b = +prompt('2-ikkinchi raqamni kiriting:');
// let amal = prompt('Amalni kiriting:')
// switch (amal) {
//   case '+':
//     console.log(a + b);
//     break;
//   case "-":
//     console.log(a - b);
//     break;
//   case '*':
//     console.log(a * b);
//     break;
//   case "/":
//     console.log(a / b);
//     break;
//   case '**':
//     console.log(Math.pow(a, b))
//     break;
//   default:
//     console.log(`Noto'gri amal!!!`)
// }


// TODO Case3. Yoshni yillarda aniqlovchi 20-69 gacha butun son berilgan. Kiritilgan sonni so`zlarda ifodalovchi programma tuzilsin. ("yigirma yosh", "qirq uch yosh❞ va h.k.)

// let yosh = +prompt(`Iltimos 20 dan 69 gacha bo'lgan yosh kiriting`);
// let birlik = yosh % 10;
// let onlik = yosh - yosh % 10;

// let yoshSozda = "";

// switch (onlik) {
//   case 20:
//     yoshSozda += 'yigirma';
//     break;
//   case 30:
//     yoshSozda += "o'ttiz";
//     break;
//   case 40:
//     yoshSozda += "qirq";
//     break;
//   case 50:
//     yoshSozda += "ellik";
//     break;
//   case 60:
//     yoshSozda += "oltmish";
//     break;
// }


// switch (birlik) {
//   case 1:
//     yoshSozda += ' bir';
//     break;
//   case 2:
//     yoshSozda += ' ikki'
//     break;
//   case 3:
//     yoshSozda += ' uch'
//     break;
//   case 4:
//     yoshSozda += ' to\'rt'
//     break;
//   case 5:
//     yoshSozda += ' besh'
//     break;
//   case 6:
//     yoshSozda += ' olti'
//     break;
//   case 7:
//     yoshSozda += ' yetti'
//     break;
//   case 8:
//     yoshSozda += ' sakkiz'
//     break;
//   case 9:
//     yoshSozda += ' to\'qqiz'
//     break;
// }


// console.log(yoshSozda + ' yosh');


// ? UYGA VAZIFA qismi

// TODO if1. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshirilsin, aks holda o`zgartirilmasin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.

// let number = -222;

// if (number > 0) {
//   number += 1;
// }

// console.log(number)


// TODO if2. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshiring, agar manfiy bo`lsa 2 ga kamaytiring. Agar 0 ga teng bo`lsa, 10 ni o`zlashtirsin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.

// let number = -222;

// if (number > 0) {
//   number += 1;
// } else if (number === 0) {
//   number = 10;
// } else if (number < 0) {
//   number -= 2;
// }

// console.log(number)

//TODO if3. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat son borligini aniqlovchi programma tuzilsin.
// let a = 5;
// let b = -60;
// let c = 256;

// let musbat = 0;

// if (a > 0) {
//   musbat += 1;
// }

// if (b > 0) {
//   musbat += 1
// }

// if (c > 0) {
//   musbat += 1;
// }

// console.log(musbat)

// TODO if4. Ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma tuzilsin.
// let a = 56;
// let b = 158;

// if (a > b) {
//   console.log(a);
// } else {
//   console.log(b);
// }


// TODO if5. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi programma tuzilsin.
// let a = 156;
// let b = 88;

// if (a > b) {
//   console.log(`${b} son kichik va u 2-o'rinda turibdi`)
// } else {
//   console.log(`${a} son kichik va u 1-o'rinda turibdi`)
// }

// TODO if6. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini ekranga chiqaruvchi programma tuzilsin.
// let a = 1000;
// let b = 200;

// if (a > b) {
//   console.log(b, a)
// } else {
//   console.log(a, b)
// }

// TODO if7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish kerakki, A son kichik B son katta bo`lsin. A va B ning qiymati ekranga chiqarilsin.

// let a = 56;
// let b = 36;
// if (a > b) {
//   b = b + a;
// } else { null }

// console.log(a, b)

// TODO if8. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B o`zgaruvchilari ularning yig'indisini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.

// let a = 55;
// let b = 66;

// if (a !== b) {
//   a = a + b;
//   b = a;
// } else {
//   a = 0;
//   b = 0;
// }

// console.log(a, b)


//TODO if9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va B bu sonlarning kattasini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.

// let a = 33;
// let b = 33;

// if (a !== b && a > b) {
//   b = a;
// } else if (a !== b && b > a) {
//   a = b
// } else if (a === b) {
//   a = 0;
//   b = 0
// }

// console.log(a, b)

// TODO if10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma tuzilsin.

// let a = 55, b = 22, c = 66;

// if (a <= b && a <= c) {
//   console.log(`Eng kichik son: ${a}`);
// } else if (b <= a && b <= c) {
//   console.log(`Eng kichik son: ${b}`);
// } else {
//   console.log(`Eng kichik son: ${c}`);
// } 

// TODO if11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va kichik sonlar orasidagi son) ni aniqlovchi programma tuzilsin.
// let a = 66;
// let b = 25;
// let c = 55;

// if ((a>b && a<c) || (a>c && a<b)) {
//   console.log(a)
// } else if ((b>a && b<c) || (b>c && b<a)) {
//   console.log(b);
// } else {
//   console.log(c)
// }

// TODO if12. Uchta son berilgan. Shu sonlarning yig'indisi eng katta bo'ladigan ikkitasini ekranga chiqaruvchi programma tuzilsin.

// let a = 14;
// let b = 12;
// let c = 10;

// // biz eng katta va o'rtachasini topsak bo'ldi. Ularning yigindisi eng katta bo'ladi

// if (a > b && b > c) {
//   console.log(a, b);
// } else if (a > c && c > b) {
//   console.log(a, c);
// } else if (b > a && a > c) {
//   console.log(b, a)
// } else if (b > c && c > a) {
//   console.log(b, c)
// } else if (c > a && a > b) {
//   console.log(c, a)
// } else if (c > b && b > a) {
//   console.log(c, b)
// } 

// TODO if13. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o`sish tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.

// let a = 5;
// let b = 11;
// let c = 9;

// if (a < b && b < c) {
//   a *= 2;
//   b *= 2;
//   c *= 2;
// } else {
//   a = -a;
//   b = -b;
//   c = -c;
// }

// console.log(a, b, c)


// TODO if14. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o'sish yoki kamayish tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.

// let a = 13;
// let b = 12;
// let c = 11;

// if ((a < b && b < c) || a > b && b > c) {
//   a *= 2;
//   b *= 2;
//   c *= 2;
// } else {
//   a = -a;
//   b = -b;
//   c = -c;
// }

// console.log(a, b, c)


// TODO if15. To`rtta butun son berilgan. Shu sonlarni uchtasi o`zaro teng, qolgan bittasini tartib raqami aniqlansin.
// let a = 6;
// let b = 5;
// let c = 5;
// let d = 5;

// // a===b===c!==d
// // a===b===d!==c
// // a===c===d!==b
// // b===c===d!==a

// if (a === b && b === c && c !== d) {
//   console.log(`to'rtinchi tartib raqam`);
// } else if (a === b && b === d && d !== c) {
//   console.log(`uchinchi tartib raqam`)
// } else if (a === c & c === d && d !== b) {
//   console.log('Ikkinchi tartib raqam')
// } else if (b === c && c === d && d !== a) {
//   console.log('birinchi tartib raqam')
// }


// TODO if16. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.

// agar x≤ 0 bo’lsa -x;
// agar 0<x<2; x^2
// agar x≥2 bo’lsa 4

// let x = 1.8;
// if (x <= 0) {
//   x = -x;
// } else if (x > 0 && x < 2) {
//   x **= 2
// } else if (x >= 2) {
//   x = 4;
// }  
// console.log(x)


// TODO if17. Yil berilgan (musbat butun son). Berilgan yilda nechta kun borligini aniqlovchi programma tuzilsin. Kabisa yilida 366 kun bor, kabisa bo'lmagan yilda 365 kun bor. Kabisa yil deb 4 ga karrali yillarga aytiladi. Lekin 100 ga karrali yillar ichida faqat 400 ga karrali bo'lganlari kabisa yil hisoblanadi. Masalan 300, 1300 va 1900 kabisa yili emas. 1200 va 2000 kabisa yili.

// // let year = 1900;
// // if (year % 4 === 0) {
// //   console.log(`${year} da 366 kun bor!`)
// // } else if (year % 4 === 0 && year % 100 === 0 && year % 400 === 0) {
// //   console.log(`${year} da `)
// // } else if (year % 400 === 0) {
// //   console.log(`${year} da 366 kun bor`)
// // } else {
// //   console.log(`${year} da 365 kun bor`)
// // }


// let year = 1900;
// let days;

// if (year % 400 === 0) {
//   // 400 ga karrali bo'lsa → kabisa
//   days = 366;
// } else if (year % 100 === 0) {
//   // 100 ga karrali, lekin 400 ga emas → kabisa EMAS
//   days = 365;
// } else if (year % 4 === 0) {
//   // 4 ga karrali (lekin 100 ga emas) → kabisa
//   days = 366;
// } else {
//   // umuman 4 ga bo'linmaydi → kabisa emas
//   days = 365;
// }

// console.log(`${year}-yilda ${days} kun bor.`);


// TODO if18. 1-999 oraliqdagi sonlar berilgan. Berilgan sonni "ikki xonali juft son", "uch xonali toq son" va x.k. ekranga yozadigan programma tuzilsin.

// let number = 500;
// let birXonaliSon = number % 10;
// let ikkiXonaliSon = number % 100;
// let uchXonaliSon = number % 1000;

// if (number % 2 === 0 && birXonaliSon === number) {
//   console.log(`${number} - bir xonali juft son`);
// } else if (number % 2 === 1 && birXonaliSon === number) {
//   console.log(`${number} - bir xonali toq son`);
// } else if (number % 2 === 0 && number === ikkiXonaliSon) {
//   console.log(`${number} - ikki xonali juft son`)
// } else if (number % 2 === 1 && number === ikkiXonaliSon) {
//   console.log(`${number} - ikki xonali toq son`)
// } else if (number % 2 === 0 && number === uchXonaliSon) {
//   console.log(`${number} - uch xonali juft son!`)
// } else {
//   console.log(`${number} - uch xonali toq son`)
// }


//? switch ... case ga bog'lik masalalar

// TODO Case1. K butun soni berilgan. Baho natijalarini chiqaruvchi programma tuzing.(1-yomon, 2-qoniqarsiz, 3-qoniqarli, 4-yahshi, 5-a'lo). Agar k soni 1-5 gacha oraliqqa tegishli bo`lmasa "xato" deb chiqarilsin.

// let k = 6;

// switch (k) {
//   case 1:
//     console.log(`yomon`)
//     break;
//   case 2:
//     console.log(`qoniqarsiz`)
//     break;
//   case 3:
//     console.log(`qoniqarli`)
//     break;
//   case 4:
//     console.log(`yahshi`)
//     break;
//   case 5:
//     console.log(`a'lo`)
//     break;
//   default:
//     console.log(`xato`)
// }

// TODO  Case2. Oy raqamini berilgan. Kiritilgan oy qaysi faslga tegishli ekanligini chiqaruvchi programma tuzilsin. (Masalan: 2 chi oy, "qish")

// let oy = 8;
// let fasl;

// switch (oy) {
//   case 1:
//   case 2:
//   case 12:
//     fasl = 'qish'
//     break;
//   case 3:
//   case 4:
//   case 5:
//     fasl = 'bahor';
//     break;
//   case 6:
//   case 7:
//   case 8:
//     fasl = 'yoz';
//     break;
//   case 9:
//   case 10:
//   case 11:
//     fasl = 'kuz';
//     break;
//   default:
//     fasl = `No'to'gri fasl`
// }

// console.log(`${oy} chi oy, ${fasl}`);

// TODO Case3. Oy raqami berilgan. Shu oyda nechta kun borligini aniqlovchi programma tuzilsin.

// let raqam = 6;
// let kun = 0;
// let oy = "";
// switch (raqam) {
//   case 1:
//     oy = 'yanvar'
//     kun = 31;
//     break;
//   case 2:
//     oy = 'fevral'
//     kun = 28;
//     break;
//   case 3:
//     oy = 'mart';
//     kun = 31;
//   case 4:
//     oy = 'aprel';
//     kun = 30;
//     break;
//   case 5:
//     oy = 'may';
//     kun = 31;
//     break;
//   case 6:
//     oy = 'iyun';
//     kun = 30;
//     break;
//   case 7:
//     oy = 'iyul';
//     kun = 31;
//     break;
//   case 8:
//     oy = 'avgust';
//     kun = 31;
//     break;
//   case 9:
//     oy = 'sentabr';
//     kun = 30;
//     break;
//   case 10:
//     oy = 'oktabr';
//     kun = 31;
//     break;
//   case 11:
//     oy = 'noyabr';
//     kun = 30;
//     break;
//   case 12:
//     oy = 'dekabr';
//     kun = 31;
//     break;
//   default:
//     kun = 0;
//     break;
// }

// console.log(`${oy} oyida ${kun} kun bor`)


// TODO Case4. Uzinlik birliklari quyidagi tartibda berilgan. 1-desimetr, 2-kilometr, 3-metr, 4-millimeter, 5- santimetr. Uzunlik birligini bildiruvchi son berilgan (1 - 5 oraliqda) va shu birlikdagi kesma uzunligi berilgan (haqiqiy son). Kesmaning uzunligini metrlarda ifodalofchi programma tuzilsin.

// let son = 5;
// let birlikOlchov = '';
// const masofa = 50;
// let masofaMetrda = null;


// switch (son) {
//   case 1:
//     birlikOlchov = 'desimetr';
//     masofaMetrda = masofa * 10 / 100;
//     break;
//   case 2:
//     birlikOlchov = 'kilometr';
//     masofaMetrda = masofa * 1000;
//     break;
//   case 3:
//     birlikOlchov = 'metr';
//     masofaMetrda = masofa * 100 / 100;
//     break;
//   case 4:
//     birlikOlchov = "millimeter";
//     masofaMetrda = masofa / 1000;
//     break;
//   case 5:
//     birlikOlchov = 'santimetr';
//     masofaMetrda = masofa / 100;
//     break;
//   default:
//     birlikOlchov = 'xato';
// }

// console.log(`${masofa} ${birlikOlchov} = ${masofaMetrda} metr`)

//TODO Case5. Og'irlik birliklari quyidagi tartibda berilgan. 1-kilogramm, 2-milligramm, 3-gramm, 4-tonna, 5- sentner. Og'irlik birligini bildiruvchi soni berilgan va shu birlikdagi og`irlik qiymati berilgan. Og`irlikni kilogramda ifodalofchi programma tuzilsin.


// let sonBirlik = 6;
// let ogirlikOlchov = '';
// let ogirlik = 100;
// let ogirlikKgda = null;

// switch (sonBirlik) {
//   case 1:
//     ogirlikOlchov = 'kilogramm';
//     ogirlikKgda = ogirlik / 1;
//     break;
//   case 2:
//     ogirlikOlchov = 'milligramm';
//     ogirlikKgda = ogirlik / 1000000;
//     break;
//   case 3:
//     ogirlikOlchov = 'gramm';
//     ogirlikKgda = ogirlik / 1000;
//     break;
//   case 4:
//     ogirlikOlchov = 'tonna';
//     ogirlikKgda = ogirlik * 1000;
//     break;
//   case 5:
//     ogirlikOlchov = 'sentner';
//     ogirlikKgda = ogirlik * 100;
//     break;
//   default:
//     ogirlikOlchov = 'xato';
// }

// console.log(`${ogirlik} ${ogirlikOlchov} = ${ogirlikKgda} kg`);



//! TODO Case6. Sanani bildiruvchi ikkita butun son berilgan D (kun) va M (oy). (Kabisa bo`lmagan yil sanasi kiritiladi). Berilgan sanani ifodalovchi programma tuzilsin. Kabisa yilida 366 kun, kabisa bo'lmagan yilda 365 kun bor bo'ladi.

// let d = 25;
// let m = 6;



//! TODO Case7. Ikkita butun son berilgan D (kun) va M (oy). (Kabisa bo`lmagan yil sanasi kiritiladi). Berilgan sanadan keyingi sanani ifodalovchi programma tuzilsin.


// TODO Case8. Robot faqat to`rtta tomonga ko`cha oladi ("s"-shimol, "j"-janub, "q"-sharq, "g"-g'arb) va uchta raqamli kamanda: 0-harakni davom ettir, 1-chapga buril, 2-o`ngga buril. Y - robot yo`nalishi va K - kamanda berilgan. Berilgan kamanda bajarilgandan keying robot holatini aniqlovchi programma tuzilsin.

// let y = 'shimol';
// let k = 1;

// let yangiYonalish;

// switch (k) {
//   case 0:
//     yangiYonalish = y;
//     break;

//   case 1:
//     yangiYonalish = 'garb';
//     break;

//   case 2:
//     yangiYonalish = 'sharq'
//     break;
//   default:
//     console.log('Xato komanda');
// }


// console.log(`Birinchi yo'nalish: ${y}. Yangi yo'nalish = ${yangiYonalish} `)


// TODO Case9. O'yin kartasi turlari berilgan 1-g`isht, 2-olma, 3-chillak, 4-qarg`a. 10 lik kartadan katta kartalar quyidagi qiymatlarni o`zlashtirgan: 11-valet, 12-dama, 13-qirol, 14-tuz. Ikkita butun son berilgan N-karta qiymati (6≤ N ≤14), M-karta turi(1≤M ≤4) kiritilganda karta nomlarini (masalan: "olti qarg`a”) chiqarib beruvchi programma tuzilsin.

// let n = 14;
// let m = 4;

// let kartaQiymati = '';
// let kartaTuri = '';

// switch (n) {
//   case 6:
//     kartaQiymati = 'olti';
//     break;
//   case 7:
//     kartaQiymati = 'yetti';
//     break;
//   case 8:
//     kartaQiymati = 'sakkiz';
//     break;
//   case 9:
//     kartaQiymati = 'to\'qqiz';
//     break;
//   case 10:
//     kartaQiymati = 'o\'n';
//     break;
//   case 11:
//     kartaQiymati = 'valet';
//     break;
//   case 12:
//     kartaQiymati = 'dama';
//     break;
//   case 13:
//     kartaQiymati = 'qirol'
//     break;
//   case 14:
//     kartaQiymati = 'tuz';
//     break;
//   default:
//     kartaQiymati = 'xato';
// }

// switch (m) {
//   case 1:
//     kartaTuri = 'g\'isht';
//     break;
//   case 2:
//     kartaTuri = 'olma'
//     break;
//   case 3:
//     kartaTuri = 'chillak';
//     break;
//   case 4:
//     kartaTuri = 'qarg\'a';
//     break;
//   default:
//     kartaTuri = 'xato';
// }

// console.log(`${kartaQiymati} ${kartaTuri}`);

// TODO Case10. O`quv masalalarini aniqlovchi 10-40 gacha butun son berilgan. Son kiritilganda unga mos so`zlarda ifodalovchi programma tuzilsin. ("yigirmata masala", "o`n uchta masala" va h.k.)

// let raqam = 40;
// let birlik = raqam % 10;
// let onlik = raqam - raqam % 10

// let masalaSozda = "";

// switch (onlik) {
//   case 10:
//     masalaSozda += `o'n`;
//     break;
//   case 20:
//     masalaSozda += 'yigirma';
//     break;
//   case 30:
//     masalaSozda += `o'ttiz`;
//     break;
//   case 40:
//     masalaSozda += 'qirq';
//     break;
//   default:
//     masalaSozda += "";
// }


// switch (birlik) {
//   case 0:
//     masalaSozda += "";
//     break;
//   case 1:
//     masalaSozda += ' bit';
//     break;
//   case 2:
//     masalaSozda += ' ikki';
//     break;
//   case 3:
//     masalaSozda += ' uch';
//     break;
//   case 4:
//     masalaSozda += ` to'rt`;
//     break;
//   case 5:
//     masalaSozda += ' besh';
//     break;
//   case 6:
//     masalaSozda += ' olti';
//     break;
//   case 7:
//     masalaSozda += ' yetti';
//     break;
//   case 8:
//     masalaSozda += ' sakkiz';
//     break;
//   case 9:
//     masalaSozda += ` to'qqiz`;
//     break;
// }

// console.log(`${masalaSozda}ta masala`);

// TODO Case11. 100-999 gacha oraliqdagi sonlarni so'zlarda ifodalovchi programma tuzilsin. (masalan: 123- "bir yuz yigirma uch").

// let raqam = 786;
// let birlik = raqam % 10
// let onlik = raqam % 100 - raqam % 10;
// let yuzlik = raqam - raqam % 100;

// let raqamSozda = "";

// switch (yuzlik) {
//   case 100:
//     raqamSozda += 'bir yuz';
//     break;
//   case 200:
//     raqamSozda += 'ikki yuz';
//     break;
//   case 300:
//     raqamSozda += 'uch yuz';
//     break;
//   case 400:
//     raqamSozda += 'to\'rt yuz';
//     break;
//   case 500:
//     raqamSozda += 'besh yuz';
//     break;
//   case 600:
//     raqamSozda += 'olti yuz';
//     break;
//   case 700:
//     raqamSozda += 'yetti yuz';
//     break;
//   case 800:
//     raqamSozda += 'sakkiz yuz';
//     break;
//   case 900:
//     raqamSozda += 'to\'qqiz yuz';
//     break;
// }

// switch (onlik) {
//   case 10:
//     raqamSozda += ' o\'n';
//     break;
//   case 20:
//     raqamSozda += ' yigirma';
//     break;
//   case 30:
//     raqamSozda += ' o\'ttiz';
//     break;
//   case 40:
//     raqamSozda += ' qirq';
//     break;
//   case 50:
//     raqamSozda += ' ellik';
//     break;
//   case 60:
//     raqamSozda += ' oltmish';
//     break;
//   case 70:
//     raqamSozda += ' yetmish';
//     break;
//   case 80:
//     raqamSozda += ' sakson';
//     break;
//   case 90:
//     raqamSozda += ' to\'qson';
//     break;
// }
// switch (birlik) {
//   case 1:
//     raqamSozda += ' bir';
//     break;
//   case 2:
//     raqamSozda += ' ikki';
//     break;
//   case 3:
//     raqamSozda += ' uch';
//     break;
//   case 4:
//     raqamSozda += ' to\'rt';
//     break;
//   case 5:
//     raqamSozda += ' besh';
//     break;
//   case 6:
//     raqamSozda += ' olti';
//     break;
//   case 7:
//     raqamSozda += ' yetti';
//     break;
//   case 8:
//     raqamSozda += ' sakkiz';
//     break;
//   case 9:
//     raqamSozda += ' to\'qqiz';
//     break;
// }
// console.log(raqamSozda);

//TODO Case12. Sharq kalendarida 60 yillik davr qabul qilingan. Yil muchali 5 ta rang (yashil, qizil, sariq, oq va qora) va 12 ta hayvon (sichqon, sigir, yo'lbars, quyon, ajdar, ilon, ot, qo`y, maymun, tovuq, it va to’ngizlardan) nomlarining kombinatsiyasidan kelib chiqadi. Yilning raqamiga qarab uning muchalini aniqlovchi programma tuzilsin. 1984-davr boshi: "Yashil sichqon yili".

// 0 - sichqon;
// 1 -sigir;
// 2 - yo'lbars;
// 3 - quyon;
// 4 - ajdar;
// 5 - ilon;
// 6 - ot;
// 7 - qo`y;
// 8 - maymun;
// 9 - tovuq;
// 10 - it;
// 11 - to’ngiz;

// 10 yillik davrda takrorlanadigan raqamlar
// 0,1 - yashil
// 2,3 - qizil
// 4,5 - sariq
// 6,7 - oq
// 8,9 - qora


// let year = 2012;
// let n = year - 1984;
// let hayvonIndex = (n % 12 + 12) % 12;
// let rangIndex = (n % 10 + 10) % 10;

// let hayvon = "";
// let sigir = "";

// switch (hayvonIndex) {
//   case 0:
//     hayvon = 'sichqon';
//     break;
//   case 1:
//     hayvon = 'sigir';
//     break;
//   case 2:
//     hayvon = "yo'lbars";
//     break;
//   case 3:
//     hayvon = 'quyon';
//     break;
//   case 4:
//     hayvon = 'ajdar';
//     break;
//   case 5:
//     hayvon = 'ilon';
//     break;
//   case 6:
//     hayvon = 'ot';
//     break;
//   case 7:
//     hayvon = "qo'y";
//     break;
//   case 8:
//     hayvon = 'maymun';
//     break;
//   case 9:
//     hayvon = 'tovuq';
//     break;
//   case 10:
//     hayvon = 'it';
//     break;
//   case 11:
//     hayvon = "to'ngiz";
//     break;
// }

// switch (rangIndex) {
//   case 0:
//   case 1:
//     rang = 'yashil';
//     break;
//   case 2:
//   case 3:
//     rang = 'qizil';
//     break;
//   case 4:
//   case 5:
//     rang = 'sariq';
//     break;
//   case 6:
//   case 7:
//     rang = 'oq';
//     break;
//   case 8:
//   case 9:
//     rang = 'qora';
//     break;
// }

// console.log(rang + ' ' + hayvon + ' yili');