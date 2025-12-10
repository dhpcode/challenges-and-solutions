// TODO For1. k va n butun sonlari berilgan (n > 0). k sonini n marta chiqaruvchi programma tuzilsin.
// let k = 5;
// let n = 10;

// for (let i = 0; i < 10; i++) {
//   console.log(k);
// }

// TODO For2. Bir kg konfetning narxi berilgan (haqiqiy son). 0.1, 0.2, …, 0.9, 1 kg konfetni narxini chiqaruvchi programma tuzilsin.

// let oneKgPrice = 35_888;

// for (let i = 1; i <= 10; i++) {
//   console.log(`${i / 10} kg narxi = ${oneKgPrice * (i / 10)}`)
// }


// TODO For3. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma tuzilsin.
// S = (n+0)^2 +(n+1)^2+(n+2)^2 + ... +(2*n)^2

// let n = 8;
// let sum = 0
// for (let i = 0; i <= n; i++) {
//   sum += (n + i) ** 2;
// }

// // (8+0)**2 + (8+1)**2 ++ (8+2)**2 + (8+3)**2 + (8+4)**2 + (8+5)**2 + (8+6)**2 + (8+7)**2 + (8+8)**2

// console.log(sum)


// TODO For4. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.

// 1^N+2^(N-1) + ...+ N^1
// Input: N = 5;
// 1 ^ 5 + 2 ^ 4 + 3 ^ 3 + 4 ^ 2 + 5 ^ 1
// Output: 65

// let n = 5;
// let f = n;
// let yigindi = 0;
// for (let i = 1; i <= n; i++) {
//   yigindi += i ** f;
//   f--;
// }
// console.log(yigindi);

// TODO  For5. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun sonlarni chiqaruvchi programma tuzilsin. Bunda har bir son o'zining qiymaticha chiqarilsin. Ya'ni 3 soni 3 marta chiqariladi.

// let a = 3;
// let b = 8;

// for (let i = a; i <= b; i++) {
//   for (let j = 1; j <= i; j++) {
//     console.log(i)
//   }
// }


// TODO For6. Sonning bo’luvchilarini topish;

// let son = 64;
// //1, 2, 4, 8, 16, 32, 64

// for (let i = 1; i <= son; i++) {
//   if (son % i === 0) {
//     console.log(i);
//   }
// }

// TODO For6.2. Sonning bo’luvchilarini sonini topish;
// let son2 = 64;
// let counter = 0;

// for (let i = 1; i <= son2; i++) {
//   if (son2 % i === 0) {
//     counter += 1;
//   }
// }

// console.log(counter);

// TODO While1. N va K butun musbat sonlari berilgan. Faqat ayirish va qo'shish amallarini ishlatib N sonini K soniga bo'lgandagi qoldiq va butun qismini aniqlovchi programma tuzilsin.

// let N = 34;
// let K = 6;

// let qism = 0;   // butun qism
// let qoldiq = N; // boshlanganda butun N qoldiq bo'ladi

// while (qoldiq >= K) {
//   qoldiq = qoldiq - K; // ayiramiz
//   qism = qism + 1;     // nechta ayirganimizni sanaymiz
// }

// console.log("Butun qism:", qism);
// console.log("Qoldiq:", qoldiq);


// TODO While2. 2 sonining qandaydir darajasini bildiruvchi n butun soni berilgan (n > 0). n = 2^k ni aniqlovchi programma tuzilsin.
// Input: 128
// Output: 7

// let n = 128;
// let k = 0;
// while (n > 1) {
//   if (n % 2 !== 0) {
//     console.log(`n=2^k emas!`);
//     break;
//   }
//   n = n / 2;
//   k++;
// }

// if (n === 1) {
//   console.log(`k = ${k}`);
// }


//? UYGA VAZIFA

//TODO For1. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun sonlarni (a va b ni ham) chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi programma tuzilsin. (a va b xam chiqarilsin).

// let a = 5;
// let b = 10;
// let numsCount = 0;
// for (let i = a; i <= b; i++) {
//   console.log(i)
//   numsCount++;
// }
// console.log(`-----------------------`);
// console.log(numsCount);

// TODO For2. a va b butun sonlari berilgan (a < b). a va b sonlari orasidagi barcha butun sonlarni (a va b dan tashqari) kamayish tartibida chiqaruvchi va chiqarilgan sonlar sonini chiqaruvchi progma tuzilsin.
// let a = 8;
// let b = 18;

// let numsCounter = 0

// for (let i = b-1; i > a; i--) {
//   console.log(i)
//   numsCounter++
// }

// console.log(`-----------------`);
// console.log("Raqamlar soni: ", numsCounter);

// TODO For3. Bir kg konfetning narxi berilgan (haqiqiy son). 1, 2, 10 kg konfetni narxini chiqaruvchi programma tuzilsin.

// let konfetNarxiKg = 35_000;

// for (let i = 1; i <= 10; i++) {
//   console.log(`${i} kg konfet narxi = ${konfetNarxiKg * i} so'm`);
// }
// TODO For4. Bir kg konfetning narxi berilgan (haqiqiy son). 1.2, 1.4, ..., 2 kg konfetni narxini chiqaruvchi programma tuzilsin.

// let candyPrice = 40_000;
// // 1 + 0.2, 1 + 0.2 + 0.2,  1 + 0.2 + 0.2 + 0.2, .....2
// let interval = 0.2;

// for (let i = 1; i <= 2; i += 0.2) {
//   console.log(`${i.toFixed(1)} kg konfet narxi = ${(candyPrice * i).toFixed(2)} so'm`);
// }


// console.log(1 + 0.2 + 0.2 + 0.2)

// TODO For5. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun sonlar yig'indisini chiqaruvchi programma tuzilsin.

// let a = 10;
// let b = 25;

// let sum = 0;
// for (let i = a; i <= b; i++) {
//   sum += i;
// }

// console.log(sum)

// TODO For6. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun sonlar ko'paytmasini chiqaruvchi programma tuzilsin.
// let a = 1;
// let b = 15;

// let multipliedSum = 1;

// for (let i = a; i <= b; i++) {
//   multipliedSum *= i;
// }

// console.log(multipliedSum);


// TODO For7. a va b butun sonlari berilgan (a < b). a dan b gacha bo'lgan barcha butun sonlar kvadratlarining yig'indisini chiqaruvchi programma tuzilsin.

// let a = 7;
// let b = 20;

// let sum = 0;

// for (let i = a; i <= b; i++) {
//   sum += i ** 2;
// }

// console.log(sum)

// TODO For8. n butun soni berilgan (n > 0). Quyidagi yig'indini hisoblovchi programma tuzilsin. S=1+1/2+1/3+...+1/n

// let n = 5;
// let sum = 0;

// for (let i = 1; i <= n; i++) {
//   sum += 1 / i;
// }

// console.log(sum)

// TODO For9. n butun soni berilgan (n > 0). Quyidagi ko'paytmani hisoblovchi programma tuzilsin. S=1.1*1.2* 1.3*... *n

// let n = 5;

// let kopaytma = 1;

// for (let i = 1.1; i <= n; i += 0.1) {
//   kopaytma *= i;
// }

// console.log('Ko\'paytma:', kopaytma)

// TODO For10. n butun soni berilgan (n > 0). Shu sonning kvadratini quyidagi formula asosida hisoblovchi programma tuzilsin.
// n^2=1+3+5+... + (2*n-1)
// ! Har bir qo'shiluvchidan keyin natijani ekranga chiqarib boring. Natijda ekranda 1 dan n gacha bo'lgan sonlar kvadrati chiqariladi.

// let n = 10;

// // let nDarajasi = 25
// //25 = 1+3+5+7+(2*5-1)

// let nDarajasi = 0;

// for (let i = 1; i <= (2 * n - 1); i += 2) {
//   nDarajasi += i;
//   console.log(nDarajasi)
// }

// console.log(nDarajasi)

// TODO For11. n butun soni va a haqiqiy soni berilgan (n > 0). a ning n - darajasini aniqlovchi programma tuzilsin.
// a^n=a*a*a...a;

// let n = 7;
// let a = 5;
// let kopaytma = 1;

// for (let i = 1; i <= n; i++) {
//   kopaytma *= a;
// }

// console.log(kopaytma)

// TODO For12. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi programma tuzilsin.

// let n = 15;
// let a = 6;

// for (let i = 1; i <= n; i++) {
//   console.log(a ** i);
// }

// TODO For13. n butun soni va a haqiqiy soni berilgan (n > 0). Bir sikldan foydalanib quyidagi a ning 1 dan n gacha bo'lgan barcha darajalarini chiqaruvchi va yig'indini hisoblovchi programma tuzilsin.
// S = 1+a^1+a^2 + a^3 + ... a^n

// let n = 7;
// let a = 10;

// let S = 0;

// for (let i = 0; i<=n; i++) {
//   console.log(a**i);
//   S+= a**i;
// }

// console.log('Jami:', S);

// TODO For14. n butun soni berilgan (n > 0). Bir sikldan foydalangan holda quyidagi yig'indini hisoblovchi programma tuzilsin.
// S = 1! + 2! + 3! + ... + n!
// S = 1! + 1*2! + 1*2*3! + 1*2*3*4! + 1*2*3*4*5!


// let n = 8;
// let S = 0;
// let factorial = 1;

// for (let i = 1; i<=n; i++) {
//   factorial*=i;
//   S+=factorial;
// }

// console.log(S)

// TODO  For15. N va K butun sonlari berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// S = 1^K + 2^K + ... + N^K

// let n = 5;
// let k = 6;

// let S = 0;
// for (let i = 1; i <= n; i++) {
//   S += i ** k;
// }

// console.log(S);

// TODO For16. N butun soni berilgan. Quyidagi yig'indini chiqaruvchi programma tuzilsin.
// S = 1^1 + 2^2 + … + N^N

// let n = 8;
// let S = 0;

// for (let i = 1; i <= n; i++) {
//   S += i ** i;
// }

// console.log(S)

// TODO For17. A va B butun soni berilgan (A < B). A va B sonlari orasidagi barcha butun sonlarni chiqaruvchi programma tuzilsin.  Bunda A soni 1 marta, (A + 1) soni 2 marta chiqariladi va xokazo.

// let a = 10;
// let b = 20;

// for (let i = a; i <= b; i++) {
//   for (let j = 1; j <= i - a + 1; j++) {
//     console.log(i)
//   }
// }

// TODO For18. Sonning barcha bo’luvchilarini, ularning sonini va yig’indisini chiqaruvchi dastur tuzing.
// let n = 60;

// let S = 0;
// let counter = 0;

// for (let i = 1; i <= n; i++) {
//   if (n % i === 0) {
//     console.log(i);
//     S += i;
//     counter++
//   }
// }

// console.log(S);
// console.log(counter);

// TODO For19. n butun soni berilgan (n > 1). N sonini tub yoki tub emasligini aniqlovchi programma tuzilsin.

// let n = 29;
// let counter = 0;

// for (let i = 1; i <= n; i++) {
//   if (n % i === 0) {
//     counter++
//   }
// }
// if (counter <= 2) {
//   console.log(`${n} soni tub son. Bo'luvchilari soni ${counter} ta`)
// } else {
//   console.log(`${n} soni tub son emas. Bo'luvchilari soni ${counter} ta`);
// }


// TODO For20. Sonlarni quyidagi tartibda chiqaruvchi dastur tuzing. N = 5 bo’lganda,
// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

// let n = 10;
// for (let i = 1; i <= n; i++) {
//   let qator = '';
//   for (let j = 1; j<=i; j++) {
//     qator += j + " ";
//   }
//   console.log(qator.trim());
// }

// TODO O'nta qator va va har birida 10 ta o'rindiq bor. Shularni loop yordamida joylashtiring

let qator = 10;
let stul = 10;

for (let row = 1; row<=qator; row++) {
  for(let seat = 1; seat <= stul; seat++) {
    console.log(`Row ${row} - seat ${seat}`)
  }
}