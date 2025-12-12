// TODO Func1. Tomoni a va b ga teng bo’lgan to’g’ri to’rtburchakning yuzasi va perimetrini hisoblovchi rectangle(a, b) nomli funksiya hosil qiling. QYM
// Input: rectangle(6, 9)
// Output: 54, 30


// let a = 6;
// let b = 9;

// function rectangle(a, b) {
//   return a * b;
// }

// console.log(rectangle(6,9));
// console.log(rectangle(5,6));


// TODO Func2. Tomoni a ga teng bo’lgan teng tomonli uchburchakning yuzasi va perimetrini hisoblovchi triangle(a) nomli funksiya hosil qiling. QYM: triangle (6)

// let a = 6;

// const trianglePerimeter = function (a) {
//   return 3 * a;
// }

// const triagnleArea = (a) => {
//   return (Math.sqrt(3) / 4) * a ** 2;
// }

// console.log(trianglePerimeter(6));
// console.log(triagnleArea(6).toFixed(2));


// TODO Func3.  1 dan n ga sonlar yig’indisini qaytaruvchi sum(n) nomli funksiya hosil qiling. QY

// let n = 10;
// function sum(x) {
//   return x * (x + 1) / 2;
// }

// console.log(sum(n));

//TODO Func4. isSquare (k) mantiqiy funksiyasini hosil qiling. (k > 0). Agar k biror butun sonning kvadrati bo'lsa - true, aks holda false qiymat qaytarilsin. QY
// isSquare(10) => false
// isSquare(25) => true


// let k = 500;

//? 1-usul
// function isSquare(k) {
//   if (k > 0 && Number.isInteger(Math.sqrt(k))) {
//     return true
//   } else return false;
// }

//? 2-usul
// function isSquare(k) {
//   if (k <= 0) return false;

//   return Number.isInteger(Math.sqrt(k));
// }

//? 3-usul
// function isSquare(k) {
//   if (k <= 0) return false;

//   for (let i = 1; i * i <= k; i++) {
//     if (i * i === k) {
//       return true;
//     }
//   }

//   return false;
// }
// console.log(isSquare(k));


// TODO Func5. Butun qiymat qaytaruvchi digitCount(k) funksiyasini hosil qiling. (k > 0). Funksiya k ning raqamlari sonini qaytarsin. QY
// digitCount(8791) => 4

//? 1-usul

// function digitCount(k) {
//   if (k <= 0) {
//     return "Qiymat nolga teng yoki manfiy";
//   }

//   else {
//     let str = k.toString();
//     let array = str.split('');
//     return array.length;
//   }
// }

//? 2-usul

// function digitCount(k) {
//   if (k <= 0 || !Number.isInteger(k)) return 'k nolga teng yoki butun son emas!!!';

//   let count = 0;
//   while (k > 0) {
//     count++;
//     k = Math.floor(k / 10);
//   }

//   return count;
// }

// console.log(digitCount(86856))


//TODO Func6. n natural sonning raqamlari yig'indisini hisoblovchi getDigitSum(n) nomli funksiya hosil qiling. QY
// getDigitSum (456) => 15

// function getDigitSum(n) {
//   let sum = 0;

//   while (n >= 1) {
//     sum += n % 10;
//     n = Math.floor(n / 10);

//   }
//   return sum;
// }
// console.log(getDigitSum(123456));


// TODO Func7. timeToHMS(T) funksiyasini hosil qiling. Funksiya berilgan T sekundni, H - soat, M - minut, S - sekundlarga ajratsin. QY

// function timeToHMS(T) {
//   let qoldiq = T % 3600;
//   let H = Math.floor(T / 3600);
//   let M = Math.floor(qoldiq / 60);
//   let S = qoldiq - (M * 60);

//   console.log(`${T} sekund - ${H} soat, ${M} minut, ${S} sekundga teng!!!`);
// }


// timeToHMS(400);


// TODO Func8. incTime(H, M, S) funksiyasini hosil qiling. H - soat, M - minut, S - sekund. Funksiya berilgan vaqtdan 1 sekund keyingi vaqtni ko’rsatsin. QY
// incTime(0, 6, 40) => 00:06:41
// incTime(0, 6, 59) => 00:07:00
// incTime(1, 59, 59) => 02:00:00
// incTime(23, 59, 59) => 00:00:00


// function incTime(H, M, S) {
//   S++;
//   if (S === 60) {
//     S = 0;
//     M++;
//   }
//   if (M === 60) {
//     M = 0;
//     H++;
//   }
//   if (H === 24) {
//     H = 0;
//   }

//   return `${H}:${M}:${S}`;
// }

// console.log(incTime(23, 59, 59));


//! UYGA VAZIFA
//! UYGA VAZIFA
//! UYGA VAZIFA


//TODO Func1. a sonning ixtiyoriy n-darajasini hisoblovchi power(a, n) nomli funksiya hosil qiling. QY power(3, 5) => 243

// function power(a, n) {
//   return Math.pow(a, n);
// }

// console.log(power(3,4));


//TODO Func2. 2 ta a va b sonning o'rta arifmetigi (a + b) / 2 va geometrigi (a + b) ^ (1 / 2) hisoblovchi mean(a, b) nomli funksiya hosil qiling. QYM
// mean(12, 48) => 30, 24


// function average(a, b) {
//   return (a + b) / 2;
// }
// console.log( average(4, 12));


// const mean = (a, b) => (a + b) ** (1 / 2);
// console.log(mean(4, 12));


//TODO Func3. Haqiqiy sonning ishorasini aniqlovchi sign(n) nomli funksiya hosil qiling. Funksiya argumenti noldan kichik bo'lsa -1; noldan katta bo'lsa 1; nolga teng bo'lsa 0 qiymat qaytarsin. QY
// sign(10) => 1


// function sign(n) {
//   if (n > 0) {
//     return 1;
//   } else if (n < 0) {
//     return -1
//   } else {
//     return 0
//   }
// }


// console.log(sign(0));

// TODO Func4. A*x^2 + B*x + C = 0 ko'rinishidagi tenglama kvadrat tenglama deyiladi. (A noldan farqli son). Kvadrat tenglamaning ildizlar sonini aniqlovchi numberOfRoots(A, B, C) nomli funksiya hosil qiling. D = B^2 - 4*A*C. Agar D > 0 bo’lsa 2 ta, D = 0 bo’lsa 1 ta, D < 0 bo’lsa 0 ta. QY
// numberOfRoots (1, -6, 9) => 1


// const numberOfRoots = function (A, B, C) {
//   let D = B ** 2 - 4 * A * C;
//   if (D > 0) {
//     return 2
//   } else if (D === 0) {
//     return 1
//   }
//   return 0;
// }

// console.log("Kvadrat tenglamaning ildizlari soni: ", numberOfRoots(1, -6, 9))

// TODO Func5. Doiraning yuzini hisoblovchi areaCircle(R) nomli funksiya hosil qiling. Doiraning yuzi S = π*R^2 orqali hisoblanadi. QY

// const areaCircle = function (r) {
//   return Math.PI * (r ** 2);
// }

// console.log(areaCircle(10));


//TODO Func6. A va B sonlari orasidagi sonlar yig'indisini hisoblovchi sumRange(A, B) nomli funksiya hosil qiling. Agar A > B bo'lsa, funksiya 0 qiymat qaytaradi. QY
// sumRange(8, 10) => 27

// const sumRange = (a, b) => {
//   if (a > b) return 0;

//   let sum = 0;

//   for (let i = a; i <= b; i++) {
//     sum += i;
//   }

//   return sum;
// }


// console.log(sumRange(8, 18));


// TODO Func7. Arifmetik amallarni bajaruvchi calc(A, B, S) funksiyasini hosil qiling. A va B haqiqiy sonlar. S o'zgaruchisi orqali bajariladigan arifmetik amal aniqlanadi. “-” – ayirish, “*” – ko'paytirish, “/” - bo'lish, “+” - qo'shish va boshqa belgilar uchun 0 qaytarsin. QY
// calc(10, 15, “*”) => 150
// calc(7, 8, “+”) => 15

// function calc(a, b, s) {
//   let result = 0;
//   switch (s) {
//     case "+":
//       result = a + b;
//       break;
//     case "-":
//       result = a - b;
//       break;
//     case "*":
//       result = a * b;
//       break;
//     case "/":
//       result = a / b;
//       break;
//     default:
//       result = 0;
//   }

//   return result;
// }

// console.log(calc(15, 10, "*"));

// TODO Func8. Butun sonning juft - toqligini aniqlovchi isEven(K) funksiyasini hosil qiling. Funksiya K juft son bo'lsa - true, aks xolda false qiymat qaytarsin. QY
// // isEven(10) => true
// function isEven(number) {
//   return number % 2 === 0 ? true : false;
// }

// console.log(isEven(32));


// TODO Func9. Kiritilgan 3 ta a, b, c sonlarning eng kichigini, o’rtachasini va eng kattasini chiqaruvchi sortABC(a, b, c) nomli dastur tuzing. QYM
// sortABC(10, 5, 8) => 5, 8, 10

// function sortABC(a, b, c) {
//   const arr = [a, b, c];
//   arr.sort((x, y) => x - y);
//   return arr.join(', '); l
// }

// console.log(sortABC(39, 8, 15));


// TODO Func10. isPowerN(K, N) mantiqiy funksiyasini hosil qiling. (K > 0). Agar K soni N soninig biror darajasi bo'lsa - true, aks xolda false qiymat qaytarilsin. QY

// K = N ^ M;

// function isPowerN(K, N) {
//   if (K <= 0 || N <= 1) return false;

//   while (K % N === 0) {
//     K /= N;
//   }

//   return K === 1;
// }

// console.log(isPowerN(1024, 2));


// TODO Func11. isPrime(N) mantiqiy funksiyasini hosil qiling. (N > 0). Agar N soni tub bo'lsa - true, aks holda false qiymat qaytarilsin. QY
// isPrime(7)  => true

// function isPrime(n) {
//   let counter = 0;

//   for (let i = 1; i <= n; i++) {
//     if (n % i === 0) {
//       counter++
//     }
//   }

//   if (counter === 2) { return true }
//   else { return false };
// }

// console.log(isPrime(20));


// TODO Func12. isPrime funksiyasi orqali N gacha bo’lgan sonlar ichidan nechtasi tub ekanini aniqlovchi numberOfPrime(N) nomli dastur tuzilsin. QY
// numberOfPrime(10) => 4


// let N = 100;

// function isPrime(x) {
//   let counter = 0;

//   for (let i = 1; i <= x; i++) {
//     if (x % i === 0) {
//       counter++
//     }
//   }

//   if (counter === 2) { return true }
//   else { return false };
// }


// function numberOfPrimes(N) {
//   let primes = 0;

//   for (let i = 2; i <= N; i++) {
//     if (isPrime(i)) {
//       primes++;
//     }
//   }

//   return primes;
// }


// console.log(numberOfPrimes(1000));


// TODO Func13. Butun qiymat qaytaruvchi digitNth(K, N) funksiyasini hosil qiling. (K > 0). Funksiya K sonining N-raqamini qaytarsin. Agar K soni raqamlari N dan kichik bo'lsa, -1 qaytarilsin. digitCount funksiyasidan foydalaning.QY
// digitNth(105782, 5) => 8
// digitNth(1057, 5) => -1



// function digitCount(k) {
//   if (k <= 0 || !Number.isInteger(k)) return 'k nolga teng yoki butun son emas!!!';

//   let count = 0;
//   while (k > 0) {
//     count++;
//     k = Math.floor(k / 10);
//   }

//   return count;
// }



// function digitNth(k, n) {
//   let count = digitCount(k);

//   if (n > count) return -1;

//   let shift = count - n;

//   for (let i = 0; i < shift; i++) {
//     k = Math.floor(k / 10)
//   }


//   return k % 10;
// }

// console.log(digitNth(58341, 1)); // 5
// console.log(digitNth(58341, 2)); // 8
// console.log(digitNth(58341, 3)); // 3
// console.log(digitNth(58341, 4)); // 4
// console.log(digitNth(58341, 5)); // 1

// console.log(digitNth(58341, 6));

//? 🧠 Tushuntirish

// Agar sonning uzunligi 5 bo‘lsa va siz 2-raqamni olmoqchi bo‘lsangiz:

// Chapdan 2-raqam

// Demak o‘ngga 5 − 2 = 3 marta bo‘lib tashlaymiz

// 58341 → 5834 → 583 → 58
// 58 % 10 = 8


//TODO Func14. N sonining raqamlaridan teskari tartibda hosil bo’ladigan sonni qaytaruvchi inverseNumber(N) nomli funksiya hosil qiling. QY
// inverseNumber(56814) => 41865
// let number = 54321;

//? 1-usul
// function inverseNumber(n) {
//   return +n.toString().split('').reverse().join('');
// }

// console.log(inverseNumber(number));


//? 2-usul
// function inverseNumber(N) {
//   let reversed = 0;

//   while (N > 0) {
//     let digit = N % 10;           // oxirgi raqam
//     reversed = reversed * 10 + digit;
//     N = Math.floor(N / 10);       // oxirgi raqamni olib tashlash
//   }

//   return reversed;
// }

// //? 3-usul

// function inverseNumber(num) {
//   let reversed = 0;

//   for (; num > 0; num = Math.floor(num / 10)) {
//     let digit = num % 10;
//     reversed = reversed * 10 + digit;
//   }

//   return reversed;
// }


// console.log(inverseNumber(789456))



// TODO Func15. isPalindrom(N) mantiqiy funksiyasini hosil qiling. (N > 0). Agar N soni palindrom bo'lsa - true, aks holda false qiymat qaytarilsin. inverseNumber funksiyasidan foydalaning. Palindromik son - chapda ham, o’ngdan ham o’qilganda bir xil bo’ladigan son. Masalan, 123321, 78987. QY
// isPalindrom(1678761) => true

// function isPalindrom(num) {
//   if (num < 0) return "Number is negative!!!"

//   let copyNum = num;
//   let reversed = 0;

//   while (num > 0) {
//     let digit = num % 10;
//     reversed = reversed * 10 + digit;
//     num = Math.floor(num / 10);
//   }

//   return reversed === copyNum;
// }



// console.log(isPalindrom(1678761));

//TODO Func16. 1 dan N ga sonlar ko’paytmasini qaytaruvchi factorial(N) nomli funksiya hosil qiling. Agar N manfiy bo’lib qolsa, 1 qaytarilsin. QY


//? 1-usul

// function factorial(n) {
//   if (n <= 0) return 1;

//   let result = 1;

//   for (let i = 1; i <= n; i++) {
//     result *= i;
//   }

//   return result;

// }

// console.log(factorial());

//? 2-usul

// function factorial(n) {
//   if (n <= 0) return 1;

//   let result = 1;
//   for (let i = n; i >= 1; i--) {
//     result *= i;
//   }

//   return result;
// }

// console.log(factorial(5));


//?  3-usul rekursiv funksiya bilan

// function factorial(n) {
//   if (n <= 0) return 1;

//   return n * factorial(n - 1);
// }

// console.log(factorial(4))


// TODO Func17. 1 dan N bo’lgan sonlar ichida 3 bo’linadigan sonlar yig’indisini hisoblovchi getSum3(N) nomli dastur yozing.
// getSum3(15) => 45

// function getSum3(n) {
//   let sum = 0;

//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0) {
//       sum +=i;
//     }
//   }

//   return sum;
// }


// console.log(getSum3(20));

//? 2-usul, chiroyliroq variant

// function getSum3(n) {
//   let sum = 0;
//   let count3 = 0;

//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0) {
//       sum += i;
//       count3++;
//     }
//   }

//   return [sum, count3];
// }

// let result = getSum3(15);

// console.log(`Yi'gindi: ${result[0]} ga, 3 ga bo'linadigan sonlar: ${result[1]} ta`)


//? 2-usul, chiroyliroq variant, yuqoridan ham zo'ri

// function getSum3(n) {
//   let sum = 0;
//   let count3 = [];


//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0) {
//       sum += i;
//       count3.push(i);
//     }
//   }

//   return [sum, count3];
// }

// let result = getSum3(15);

// console.log(`Yi'gindi: ${result[0]} ga, 3 ga bo'linadigan sonlar: ${result[1].join(',')}`)


// TODO Func18. 1 dan N ga sonlar bo’lgan juft va toqlar sonlar yig’indisini qaytaruvchi sumOddEven(N) nomli funksiya hosil qiling. QYM
// sumOddEven(10) => 30, 25

// function sumOddEven(n) {
//   let sumOdd = 0;
//   let sumEven = 0;

//   for (let i = 1; i <= n; i++) {
//     if (i % 2 === 1) {
//       sumOdd += i;
//     } else {
//       sumEven += i;
//     }
//   }

//   console.log(`1 dan ${n} gacha bo'lgan toq sonlar yigindisi: ${sumOdd}ga, juft sonlar yig'indisi: ${sumEven} ga teng`)
// }


// sumOddEven(10);


// TODO Func19. invertTime(H, M, S) funksiyasini hosil qiling. H - soat, M - minut, S - sekund. Funksiya orqali berilgan soat, minut va sekundni T sekundga almashtiruvchi programma tuzilsin.
// invertTime(0, 6, 40) => 400

// function invertTime(H, M, S) {
//   let T = H * 3600 + M * 60 + S;
//   return T;
// }

// console.log(invertTime(0, 6, 40));


// TODO Func20. decTime(H, M, S) funksiyasini hosil qiling. H - soat, M - minut, S - sekund. Funksiya berilgan vaqtdan 1 sekund oldingi vaqtni ko’rsatsin.
// decTime(0, 6, 40) => 00:06:39


// const decTime = (H, M, S) => {
//   // 1. Sekundni kamaytirish
//   S--;

//   // 2. Agar sekund -1 bo'lsa, minutga o‘tamiz
//   if (S < 0) {
//     S = 59;
//     M--;
//   }

//   // 3. Agar minut -1 bo'lsa, soatga o‘tamiz
//   if (M < 0) {
//     M = 59;
//     H--;
//   }

//   // 4. Agar soat -1 bo‘lsa, kun oxiriga qaytamiz
//   if (H < 0) {
//     H = 23;
//   }

//   return `${H}:${M}:${S}`;
// }


// console.log(decTime(0, 0, 0))


// TODO Func21. Mantiqiy qiymat qaytaruvchi isLeapYear(Y) funksiyasini hosil qiling. Funksiya berilgan Y - yil kabisa yili bo'lsa true, aks holda false qiymat qaytarsin.

// function isLeapYear(year) {
//   if (year % 400 === 0) return true;
//   if (year % 100 === 0) return false;
//   if (year % 4 === 0) return true;
//   return false;
// }


// console.log(isLeapYear(1900))


// TODO Func22. isLeapYear(Y) funksiyasidan foydalangan xolda, butun qiymat qaytaruvchi monthDays(M, Y) funksiyasini hosil qiling. Funksiya berilgan Y - yilning M - oyi kunlar sonini qaytarsin.
// monthDays(2, 2020) => 28
// monthDays(3, 2021) => 31


// function isLeapYear(year) {
//   if (year % 400 === 0) return true;
//   if (year % 100 === 0) return false;
//   if (year % 4 === 0) return true;
//   return false;
// }

// function monthDays(m, year) {
//   let isLepyear = isLeapYear(year);
//   let day = 0;
//   switch (m) {
//     case 1: day = 31; break;
//     case 2: day = isLepyear ? 29 : 28; break;
//     case 3: day = 31; break;
//     case 4: day = 30; break;
//     case 5: day = 31; break;
//     case 6: day = 30; break;
//     case 7: day = 31; break;
//     case 8: day = 31; break;
//     case 9: day = 30; break;
//     case 10: day = 31; break;
//     case 11: day = 30; break;
//     case 12: day = 31; break;
//     default:
//       day = 0;
//   }
//   return day;
// }

// console.log(monthDays(2, 2028));


// TODO Func23. monthDays funksiyasidan foydalangan xolda, prevDate (D, M, Y) funksiyasini hosil qiling. Funksiya berilgan sanadan oldingi sanani aniqlasin, D - kun, Y - yil, M - oyini qaytarsin. QY
// prevDate (10, 3, 2022) => 09.03.2022



// function isLeapYear(year) {
//   if (year % 400 === 0) return true;
//   if (year % 100 === 0) return false;
//   if (year % 4 === 0) return true;
//   return false;
// }

// function monthDays(m, year) {
//   let isLepyear = isLeapYear(year);
//   let day = 0;
//   switch (m) {
//     case 1: day = 31; break;
//     case 2: day = isLepyear ? 29 : 28; break;
//     case 3: day = 31; break;
//     case 4: day = 30; break;
//     case 5: day = 31; break;
//     case 6: day = 30; break;
//     case 7: day = 31; break;
//     case 8: day = 31; break;
//     case 9: day = 30; break;
//     case 10: day = 31; break;
//     case 11: day = 30; break;
//     case 12: day = 31; break;
//     default:
//       day = 0;
//   }
//   return day;
// }


// function prevDate(d, m, year) {
//   d--;
//   if (d===0) {

//   }
// }


// TODO Func24. monthDays funksiyasidan foydalangan xolda, nextDate(D, M, Y) funksiyasini hosil qiling. Funksiya berilgan sanadan keying sanani aniqlasin, D-kun, Y yil, M - oyini qaytarsin. QY
// nextDate (10, 3, 2022) => 11.03.2022


// TODO Func25. N sonining bo’luvchilari soni va bo’luvchilari yi’gindisini chiqaruvchi getDividersNumberAndSum(N) nomli funksiya yozing. QYM
// getDividersNumberAndSum(12) => 6, 24


// TODO Func25. N sonining bo’luvchilari soni va bo’luvchilari yi’gindisini chiqaruvchi getDividersNumberAndSum(N) nomli funksiya yozing. QYM
// getDividersNumberAndSum(12) => 6, 24


function getDividersNumberAndSum(num) {
  let count = 0;
  let sum = 0;

  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      count++;
      sum += i;
    }
  }

  return [count, sum].join(', ');
}

console.log(getDividersNumberAndSum(12));