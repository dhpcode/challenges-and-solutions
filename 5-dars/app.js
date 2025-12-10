// TODO While1. N va K butun musbat sonlari berilgan. Faqat ayirish va qo'shish amallarini ishlatib N sonini K soniga bo'lgandagi qoldiq va butun qismini aniqlovchi programma tuzilsin.

// let n = 34;
// let k = 6;

// let  butunQism = 0;
// let qoldiq = n;

// while (qoldiq >= k) {
//   qoldiq -= k;
//   butunQism++;
// }

// console.log(`Qoldiq: `, qoldiq);
// console.log(`Butun qism: `, butunQism);

// ? shu misolni oddiy usulda bajarish. if ... else bilan

// let n = 34;
// let k = 6;

// let qoldiq = 0;
// let butunQism = 0;

// if (n >= k) {
//   butunQism = Math.floor(n / k);
//   qoldiq = n % k;
// }

// console.log(`Butun qism: `, butunQism);
// console.log(`Qoldiq: `, qoldiq);

//? Agar k ni tekshirib olish kerak bo'lsa

// let n = 34;
// let k = 0;

// let butunQism = 0;
// let qoldiq = n;

// if (k === 0) {
//   console.log(`0 ga bo'lish mumkin emas`)
// } else {
//   while (qoldiq >= k) {
//     qoldiq -= k;
//     butunQism++;
//   }

//   console.log(`Butun qism: `, butunQism);
//   console.log(`Qoldiq: `, qoldiq);
// }


// ? for loop yordamida bajarish

// let n = 34;
// let k = 6;


// let qoldiq = n;
// let butunQism = 0;

// for (let i = 0; qoldiq >= k; i++) {
//   qoldiq -= k;
//   butunQism++;
// }
// console.log(`Butun qism:`, butunQism);
// console.log(`Qoldiq`, qoldiq);


// TODO While2. 2 sonining qandaydir darajasini bildiruvchi n butun soni berilgan (n > 0). n = 2^k ni aniqlovchi programma tuzilsin.
// Input: 128
// Output: 7
// let n = 2000;
// let k = 0;
// temp = n;

// while (temp > 1) {
//   if (temp % 2 !== 0) {
//     k = null;
//     break;
//   }

//   temp = temp / 2;
//   k++
// }
// if (k == null) {
//   console.log('Son 2 ning darajasi emas')
// } else {
//   console.log(n + " = 2^" + k);
// }

//? 2-usul

// while (temp > 1) {
//   if (temp % 2 !== 0) {
//     console.log(`${n} soni 2 ning darajasi emas`);
//     break;
//   }
//   temp /= 2;
//   k++
// }

// if (temp === 1) {
//   console.log(`${n} soni 2^${k} siga teng`)
// }


// TODO While1. A va B butun musbat sonlari berilgan (A> B). A usunlikdagi kesmada maksimal darajada B kesma joylashtirilgan. A kesmaning bo'sh qismini aniqlovchi programma tuzilsin. Ko'paytirish va bo'lish amallarini ishlatmang.

// let a = 17;
// let b = 3;

// // let bushQism = a % b;
// // console.log(bushQism)

// let joylanganQism = 0;
// let bushQism = a;


// while (bushQism > b) {
//   bushQism -= b;
// }

// console.log(`Kesmaning bo'sh qismi: ${bushQism}`)

// TODO While2. A va B butun musbat sonlari berilgan (A > B). A usunlikdagi kesmada B kesmadan nechta joylashtirish mumkinligini aniqlovchi programma tuzilsin. Ko'paytirish va bo'lish amallarini ishlatmang.

// let A = 50;
// let B = 7;

// let joylashtirishSoni = 0;

// while (A >= B) {
//   A = A - B;
//   joylashtirishSoni++;
// }

// console.log(`${joylashtirishSoni} ta joylashtirish mumkin`)


// TODO While3. n butun soni berilgan (n > 0). Agar n soni 3 ning darajasi bo'lsa "3 - ning darajasi", aks xolda "3 - ning darajasi emas” degan natija chiqaruvchi programma tuzilsin. Qoldiqli bo'lish va bo'lish amallarini ishlatmang.

// let n = 27;
// let temp = n;

// while (temp > 1) {
//   if (temp % 3 !== 0) {
//     console.log(`${n} soni 3 ning darajasi emas`);
//     break;
//   }
//   temp /= 3;
// }

// if (temp === 1) {
//   console.log(`${n} soni 3 ning darajasi`)
// }


// TODO While4. n va m butun musbat sonlari berilgan (n > m). n sonini m soniga bo'lib butun va qoldiq qismlarini - bo'lish va qoldiqni olish amallarini ishlatmasdan - topuvchi programma tuzilsin.

// let n = 35;
// let m = 6;

// let butun_qism = 0;
// let qoldiq = n;

// while (qoldiq >= m) {
//   qoldiq = qoldiq - m;
//   butun_qism++
// }
// console.log(`Butun qism: ${butun_qism}`);
// console.log(`Qoldiq: ${qoldiq}`);


// TODO While5. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash orqali, berilgan son raqamlarini teskari tartibda chiqaruvchi programma tuzilsin.

// let son = 356;
// let newSon = 0;

// while (son > 0) {
//   newSon = newSon * 10 + (son % 10);
//   son = Math.floor(son / 10);
// }
// console.log(newSon)

// TODO While6. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash orqali, berilgan son raqamlari yig'indisini va raqamlari sonini chiqaruvchi programma tuzilsin.

// let n = 5689974;

// let sum = 0;
// let count = 0;

// while (n >=1) {
//   sum += n % 10;
//   count++;
//   n = Math.floor(n / 10);
// }

// console.log(`Raqamlar yig'indisi: ${sum}`);
// console.log(`Raqamlar soni: ${count}`);

// TODO While7. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash orqali, berilgan son raqamlarining orasida 2 raqami bor-yo'qligini aniqlovchi programma tuzilsin.

// let n = 565784545;
// let natija = false;

// while (n >= 1) {
//   if (n % 10 === 2) {
//     natija = true;
//     break;
//   }
//   n = Math.floor(n / 10);
// }

// if (natija) {
//   console.log(`✅ Ikki raqami bor!!!`)
// } else {
//   console.log(`❌ Ikki raqami yo'q ekan!`)
// }


// TODO While8. n butun soni berilgan (n > 0). Bo'lib butun va qoldiq qismlarini aniqlash orqali, berilgan son raqamlarining orasida toq raqamlar bor-yo'qligini aniqlovchi programma tuzilsin.

// let n = 864788;
// let natija = false;
// while (n >= 1) {
//   if (n % 2 === 1) {
//     natija = true;
//   }
//   n = Math.floor(n / 10);
// }

// if(natija) {
//   console.log(`✅ Berilgan son raqamlari orasida toq son bor!`)
// } else {
//   console.log(`❌ Berilgan son raqamlari orasida toq son yo'q`)
// }

// TODO While9. Palindromik songa tekshirish dasturini yozing. True yoki False qaytarsin.
// Palindromik son – boshidan va oxiridan o’qilish bir xil bo’lgan son, masalan 1345431, 45788754


// let son = 1234554321;
// let newSon = 0;
// let temp = son;

// while (temp > 0) {
//   newSon = newSon * 10 + (temp % 10);
//   temp = Math.floor(temp / 10);
// }

// if (son === newSon) {
//   console.log(true)
// } else {
//   console.log(false)
// }

// TODO While10. n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi programma tuzilsin.

let n = 211;

// let boluvchilarSoni = 0;
// let i = 1

// while (i <= n) {
//   if (n % i === 0) {
//     boluvchilarSoni += 1
//   }
//   i++
// }

// if (boluvchilarSoni > 2) {
//   console.log(`✅ ${n} tub son emas`)
// } else {
//   console.log(`❌ ${n} tub son`)
// }