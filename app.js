// TODO Array1. n natural soni berilgan. Dastlabki n ta toq sondan tashkil topgan massiv qaytaruvchi getInitialOdds(n) nomli funksiya tuzing.
// Input: getInitialOdds(5)
// Output: [1, 3, 5, 7, 9]

//? 1-usul. bo'lmagur usul 
// function getInitialOdds(n) {
//   let arr = [];

//   for (let i = 0; i <= Infinity; i++) {
//     if (i % 2 === 1) {
//       arr.push(i);
//     }

//     if (arr.length === 5) {
//       break
//     }
//   }

//   return arr;
// }


// console.log(getInitialOdds(5));

//? 2 usul

// function getInitialOdds(n) {
//   let arr = [];

//   for (let i = 0; i < n; i++) {
//     arr.push(2 * i + 1)
//   }

//   return arr;
// }


// console.log(getInitialOdds(5))


// TODO Array2. arr nomli massiv berilgan. Massiv elementlari orasidan juftlarini indekslari kamayish tartibidan hosil bo’lgan massivni qaytaruvchi getEvenReverse(arr) programma tuzilsin.
// Input: [4, 5, 7, 8, 6, 9]
// Output: [6, 8, 4]

// let arr = [4, 5, 7, 8, 6, 9];

//?
// function getEvenReverse(arr) {
//   let result = [];

//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] % 2 === 0) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }


// console.log(getEvenReverse(arr))


//? 2-usul 

// function getEvenReverse(arr) {
//   return arr
//     .filter(num => num % 2 === 0)
//     .reverse();
// }


// TODO Array3. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlarini quyidagicha chiqaruvchi programma tuzilsin.
// A[0], A[n-1], A[1], A[n-2], A[2], A[n-3],...
Input: [4, 5, 7, 8, 6, 9]
Output: 4, 9, 5, 6, 7, 8, 8, 7, 6, 5, 9, 4


// function getSpecialArray(arr) {
//   let temp = [];
//   let n = arr.length;

//   for (let i = 0; i < Math.ceil(n / 2); i++) {
//     temp.push(arr[i]);
//     if (i !== n - 1 - i) {
//       temp.push(arr[n - 1 - i]);
//     }
//   }

//   let result = temp.concat([...temp].reverse());

//   return result;
// }


// console.log(getSpecialArray([4, 5, 7, 8, 6, 9]));


// TODO Array4. N ta elementdan tashkil topgan arr nomli massiv va K, L butun sonlari berilgan. (0 <= K <= L < N). Massivning K va L indekslari orasidagi elementlari yig'indisini chiqaruvchi rangeSum(arr, K, L) programma tuzilsin.
// Input: arr = [1, 6, 9, 5, 8, 10, 15];
// Ouput: rangeSum(arr, 2, 5) => 32


//? 1-usul

// let arr = [1, 6, 9, 5, 8, 10, 15];

// function rangeSum(arr, k, l) {
//   let slicedArr = arr.slice(k, l + 1);
//   let sum = 0;

//   for (let i = 0; i < slicedArr.length; i++) {
//     sum += slicedArr[i];
//   }

//   return sum;
// }

// console.log(rangeSum(arr, 2, 5))


//? 2-usul 

// function rangeSum(arr, k,l) {

//   let sum = 0;

//   for (i = k; i<=l; i++) {
//     sum +=arr[i];
//   }

//   return sum;
// }

// console.log(rangeSum(arr, 2, 5));

//? 3-usul

// function rangeSum(arr, K, L) {
//   return arr.slice(K, L + 1).reduce((sum, val) => sum + val, 0);
// }

// console.log(rangeSum(arr, 2, 5));


// TODO Array5. n ta elementdan tashkil topgan massiv berilgan. Massivda qatnashgan sonlardan faqat bittadan chiqaruvchi getSingleArr(arr) tuzilsin.
// Input: let arr =  [7, 4, 2, 3, 1, 4, 5, 2, 4, 5, 7]
// Output: [7, 4, 2, 3, 1, 5]


// let arr = [7, 4, 2, 3, 1, 4, 5, 2, 4, 5, 7];

//? 1-usul

// function getSingleArr(arr) {
//   let uniques = [];

//   for (let num of arr) {
//     if (!uniques.includes(num)) {
//       uniques.push(num);
//     }
//   }

//   return uniques;
// }

// console.log(getSingleArr(arr))


//? 2-usul

// function getSingleArr(arr) {
//   return [...new Set(arr)];
// }

// console.log(getSingleArr(arr));


// TODO Array6. n ta elementdan iborat massiv berilgan. Massivning eng kichik va eng katta elementlari topilsin va o'rni almashtirilsin.
Input: [7, 4, 9, 2, 3, 1, 5]
Output: [7, 4, 1, 2, 3, 9, 5]
Max: 9
Min: 1



// let arr = [7, 4, 9, 2, 3, 1, 5];


//? 1-usul

// function swapMinMax(arr) {
//   let min = Math.min(...arr);
//   let max = Math.max(...arr);

//   let minIndex = arr.indexOf(min);
//   let maxIndex = arr.indexOf(max);

//   let temp = arr[minIndex];
//   arr[minIndex] = arr[maxIndex];
//   arr[maxIndex] = temp;


//   return arr;
// }

// console.log(swapMinMax(arr));

//? 2-usul

// function swapMinMax(arr) {
//   let min = arr[0];
//   let max = arr[0];
//   let minIndex = 0;
//   let maxIndex = 0;

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] < min) {
//       min = arr[i];
//       minIndex = i;
//     }

//     if (arr[i] > max) {
//       max = arr[i];
//       maxIndex = i;
//     }
//   }

//   let temp = arr[minIndex];
//   arr[minIndex] = arr[maxIndex];
//   arr[maxIndex] = temp;

//   return arr;
// }

// console.log(swapMinMax(arr));


// TODO Array7. n ta elementdan tashkil topgan berilgan. Massiv elementlarini 1 ta o'rin ongga siklik siljituvchi programma tuzilsin. a[0] element qiymati a[1] ga o'tadi, a[1] esa a[2] ga, ..., a[n – 1] qiymati a[0] ga o'tadi.
Input: [1, 5, 8, 9, 10]
Output: [10, 1, 5, 8, 9]


// function shiftArr(arr) {
//   let n = arr.length;
//   let last = arr[n - 1];

//   for (let i = n - 1; i > 0; i--) {
//     arr[i] = arr[i - 1]
//   }

//   arr[0] = last;

//   return arr;
// }

// console.log(shiftArr([1, 5, 8, 9, 10]))


//! UYGA VAZIFA
//! UYGA VAZIFA
//! UYGA VAZIFA


// TODO Array1. n natural soni berilgan. 2 sonining dastlabki n ta darajasidan tashkil topgan massivni qaytaruvchi getLevel2(n) nomli funksiya tuzing.
Input: 5
Output: [2, 4, 16, 32, 62]

// function getLevel2(n) {
//   let arr = [];

//   for (let i = 1; i <= n; i++) {
//     arr.push(2 ** i);
//   }

//   return arr;
// }

// console.log(getLevel2(5));


// TODO Array2. n natural soni va A, B butun sonlari berilgan (n > 2). a[0] = A; a[1] = B; boshqa elementlari o'zidan oldingi barcha elementlari yig'indisiga teng bo'lgan massivni hosil qiling va elementlarini chiqaring.
Input: n = 5, A = 2, B = 3
Output: [2, 3, 5, 10, 20]


// function getSumOfPrevElsArr(n, A, B) {
//   let arr = [];
//   arr[0] = A;
//   arr[1] = B;

//   let sum = A + B;


//   for (let i = 2; i < n; i++) {
//     arr[i] = sum; //5 //10 //20
//     sum += arr[i] // sum = 10 // sum = 20 //sum = 40
//   }

//   return arr;
// }

// console.log(getSumOfPrevElsArr(5, 2, 3));



// TODO Array3. n ta elementdan tashkil topgan massiv berilgan. Uning elementlarini teskari tartibda chiqaruvchi programma tuzilsin.

//? 1-usul
// function reverseArray(arr) {
//   return arr.reverse();
// }

// console.log(reverseArray([5, 6, 3, 9, 32, 88]));

//? 2-usul

// let arr = [5, 6, 3, 9, 32, 88];
// function reverseArray(arr) {
//   let reversed = [];

//   for(let i = arr.length-1; i>=0; i--) {
//     reversed.push(arr[i]);
//   }

//   return reversed;
// }

// console.log(reverseArray(arr));


//TODO Array4. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlari orasidan toqlarini indekslari o'sish tartibida chiqaruvchi va ularning sonini chiqaruvchi programma tuzilsin.
// Massiv elementlar: 4 5 7 8 6 9
// Natija: 5 7 9 toqlar soni = 3

// let array = [3, 4, 5, 6, 8, 7, 9, 11];
// function getArrayOfOdds(arr) {
//   let odds = [];
//   for(num of arr) {
//     if(num%2===1) {
//       odds.push(num);
//     }
//   }

// console.log(`Toq sonlar: ${odds}`)
// console.log(`Toq sonlar soni: ${odds.length}`)
// }

// getArrayOfOdds(array);

// TODO Array5. n ta elementdan tashkil topgan massiv berilgan. Dastlab massiv elementlari orasidan juftlarini indekslari o'sish tartibida chiqaruvchi, keyin massiv elementlari orasidan toqlarini indekslari kamayish tartibida chiqaruvchi programma tuzilsin.
// Massiv elementlar: 4 5 7 8 6 9
// Natija: 4 8 6 9 7 5

// function getArrOfEvensThenOdds(array) {
//   let arr = [];

//   for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 === 0) {
//       arr.push(array[i])
//     }
//   }


//   for (let i = array.length - 1; i >= 0; i--) {
//     if (array[i] % 2 === 1) {
//       arr.push(array[i])
//     }
//   }

//   return arr;
// }

// console.log(getArrOfEvensThenOdds([4, 5, 7, 8, 6, 9]));


// TODO Array6. n ta elementdan tashkil topgan massiv berilgan (n juft son). Massiv elementlari orasidan quyidagilarini chiqaruvchi programma tuzilsin. A[0], A[2], A[4], ... Shart operatori ishlatilmasin.

// let array = [3, 5, 8, 33, 2, 53, 23, 90, 25, 35];

// function getElementsOfArr(arr) {
//   for (let i = 0; i< arr.length; i+=2) {
//     console.log(arr[i])
//   }
// }

// getElementsOfArr(array);

// TODO Array7. n ta elementdan tashkil topgan massiv berilgan (n juft son). Massiv elementlari orasidan quyidagilarini chiqaruvchi programma tuzilsin. A[n-1], A[n-3], ... A[1]. Shart operatori ishlatilmasin.

// let array = [3, 5, 8, 33, 2, 53, 23, 90, 25, 35];

// function getOddIndexElsOfArr(arr) {
//   for(let i = arr.length -1; i>=1; i-=2) {
//     console.log(arr[i]);
//   }
// }

// getOddIndexElsOfArr(array);


// TODO Array8. n ta elementdan tashkil topgan massiv berilgan. Dastlab massiv elementlari orasidan juft indekslilarini keyin toq indekslilarini chiqaruvchi programma tuzilsin.
// A[0], A[2], A[4], ... A[1], A[3], A[5],.... Shart operatori ishlatilmasin.

// let array = [3, 5, 8, 33, 2, 53, 23, 90, 25, 35];

// function printEvenAndOddIndexEls(arr) {
//   for (let i = 0; i < arr.length; i += 2) {
//     console.log(arr[i]);
//   }

//   for(let i = 1; i<arr.length; i+=2) {
//     console.log(arr[i])
//   }
// }


// printEvenAndOddIndexEls(array);


// TODO Array9. n ta elementdan tashkil topgan massiv berilgan (n juft son). Dastlab massiv elementlari orasidan toq indekslilarini o'shish tartibida keyin juft indekslilarini kamayish tartibida chiqaruvchi programma tuzilsin. A[1], A[3], A[5],.. A[6], A[4], A[2], A[0]. Shart operatori ishlatilmasin.



// let array = [3, 5, 8, 33, 2, 53, 23, 90, 25, 35];


// function printOddIndexAndEvenReverseIndex(arr) {
//   for (let i = 1; i < arr.length; i += 2) {
//     console.log(arr[i]);
//   }

//   for (let i = arr.length - 2; i >= 0; i -= 2) {
//     console.log(arr[i]);
//   }
// }

// printOddIndexAndEvenReverseIndex(array);

//! TODO Array10. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlarini quyidagicha chiqaruvchi programma tuzilsin. A[0], A[1], A[n-1], A[n-2], A[2], A[3], A[n-3], A[n-4], ...



// TODO Array11. N ta elementdan tashkil topgan arr nomli massiv va K, L butun sonlari berilgan. (0 <= K <= L < N). Massivning K va L indekslari orasidagi elementlaridan tashqari elementlari yig'indisini qaytaruvchi rangeOutSum(arr) nomli funksiya tuzilsin.


// let k = 2;
// let l = 4;
// let array = [5, 55, 3, 24, 8, 34, 23, 89, 23]

//? 1-usul

// function rangeOutSum(arr, k, l) {
//   let sumArrEls = 0;
//   for (let num of arr) {
//     sumArrEls += num;
//   }

//   //sliced
//   let sliced = arr.slice(k, l + 1);
//   let sumOfSliced = 0;
//   for (let num1 of sliced) {
//     sumOfSliced += num1;
//   }
//   return sumArrEls - sumOfSliced;
// }

// console.log(rangeOutSum(array, k, l))



//?2-usul

// function rangeOutSum(arr, k, l) {
//   let sum = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (i < k || i > l) {
//       sum += arr[i];
//     }
//   }

//   return sum;
// }


// console.log(rangeOutSum(array, k, l));



// TODO Array12. Massivga kiritilgan qiymatlardan truthy va falsy elementlaridan iborat alohida 2 ta massiv hosil qiling.
// Input: [10, false, “”, “Abdulaziz”, null]
// Output:
// Truthy: [10, “Abdulaziz”]
// Falsy: [false, “”, null]

//? 1-usul
// let mixedArray = [10, false, '', 'Abdulaziz', null];

// function splitArray(arr) {
//   let truthies = [];
//   let falsies = [];

//   for (let element of arr) {
//     if (Boolean(element) === true) {
//       truthies.push(element)
//     } else {
//       falsies.push(element)
//     }
//   }
//   return [falsies, truthies];
// }

// let result = splitArray(mixedArray);

// let falsyValues = result[0];
// let truthyValues = result[1];

// console.log(falsyValues)
// console.log(truthyValues)


//? 2-usul
// let mixedArray = [10, false, '', 'Abdulaziz', null];

// function splitTruthyFalsy(arr) {
//   let truthies = [];
//   let falsies = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i]) {
//       truthies.push(arr[i]);
//     } else {
//       falsies.push(arr[i]);
//     }
//   }
//   return { truthies, falsies };
// }

// let result = splitTruthyFalsy(mixedArray);

// console.log(`Truthy values:`, result.truthies)
// console.log(`Falsy values:`, result.falsies)


//? 3-usul

// function separateTruthyFalsy(arr) {
//   let truthy = arr.filter(item => item);
//   let falsy = arr.filter(item => !item);
//   return { truthy, falsy };
// }

// let result = splitTruthyFalsy(mixedArray);

// console.log(`Truthy values:`, result.truthies)
// console.log(`Falsy values:`, result.falsies)


//TODO Array13. n ta elementdan tashkil topgan arr nomli massiv berilgan. Massiv juft indeksli elementlari orasidan kichigini aniqlovchi getOddMin(arr) nomli funksiya tuzilsin.

// const arr = [3, 5, 6, 9, -9, 6, 8, 7];

// function getOddMin(arr) {
//   let oddsArr = [];

//   for (let i = 0; i < arr.length; i += 2) {
//     oddsArr.push(arr[i]);
//   }

//   // return Math.min(...oddsArr);
//   return oddsArr.sort((a,b)=>a-b)[0];
// }

// console.log(getOddMin(arr));


// TODO Array14. n ta elementdan tashkil topgan arr nomli massiv berilgan. Massiv toq indeksli elementlari orasidan kattasini aniqlovchi getEvenMax(arr) tuzilsin.


// let array14 = [6, 8, 9, 14, 12, 17, 29, 45, 23, 33, 3, 47];

// function getEvenMax(arr) {
//   let evensArr = [];

//   for (let i = 1; i < arr.length; i += 2) {
//     evensArr.push(arr[i]);
//   }

//   // return Math.max(...evensArr);
//   // return evensArr.sort((a, b) => a - b)[evensArr.length - 1];
//   return evensArr.sort((a, b)=> b-a)[0];
// }

// console.log(getEvenMax(array14));


// TODO Array15. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlari orasidan oxirgi lokal maksimum elementi indeksini chiqaruvchi programma tuzilsin. Lokal maksimum - o'ng va chap qo'shinisidan katta bo'lgan element.


// let array15 = [34, 22, 23, 88, 87, 12, 34, 23, 24, 25, 35, 36];


// function lastLocalIndex(arr) {
//   let index = -1;

//   for (let i = 1; i < arr.length - 1; i++) {
//     if (arr[i] > arr[i - 1] && arr[i] > arr[i + 1]) {
//       index = i;
//     }
//   }

//   return index;
// }

// console.log(lastLocalIndex(array15));


//! birinchi lokal maksimumni topishda birinchisi topilishi bilan qaytarib yuboramiz

// function firstLocalIndex(arr) {
//   let index = -1;

//   for (let i = 1; i < arr.length - 1; i++) {
//     if (arr[i] > arr[i - 1] && arr[i] > arr[i + 1]) {
//       return i;
//     }
//   }

//   return index;
// }

// console.log(firstLocalIndex(array15));


// TODO Array16. n ta elementdan tashkil topgan massiv va R butun soni berilgan. Massiv elementlari orasidan R soniga eng yaqin sonni topuvchi programma tuzilsin.

// let array16 = [34, 22, 23, 88, 87, 12, 34, 23, 24, 25, 35, 36];
// let r = 29;

// function nearestRNumber(arr, r) {
//   let closest = arr[0];
//   let minDiff = Math.abs(arr[0] - r);

//   for (let i = 0; i < arr.length; i++) {
//     let diff = Math.abs(arr[i] - r);

//     if (diff < minDiff) {
//       minDiff = diff;
//       closest = arr[i];
//     }
//   }

//   return closest;
// }


// console.log(nearestRNumber(array16, r));

// TODO Array17. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlari orasidan yig'indisi eng katta bo'ladigan 2 ta qo'shni elementni chiqaruvchi programma tuzilsin.

// let array17 = [34, 22, 23, 88, 87, 12, 34, 23, 24, 25, 35, 36];


// function maxSumOfNearEls(arr) {
//   let maxSum = arr[0] + arr[1];
//   let first = arr[0];
//   let second = arr[1]

//   for (let i = 0; i < arr.length; i++) {
//     let sumOfTwoEls = arr[i] + arr[i + 1];
//     if (sumOfTwoEls > maxSum) {
//       maxSum = sumOfTwoEls;
//       first = arr[i];
//       second = arr[i + 1];
//     }
//   }

//   return [`Yigindi: ${maxSum}`, `Elemant1: ${first}`, `Element2: ${second}`];
// }


// console.log(maxSumOfNearEls(array17));


// TODO Array18. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlari orasida aniq 2 ta bir xil qiymatli element bor. Shu bir xil qiymatli elementlar indeksini chiqaruvchi programma tuzilsin.

// let array17 = [34, 22, 23, 88, 87, 12, 39, 29, 24, 25, 35, 23, 88];

// function findIndexOfTwoEquals(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     let first = arr.indexOf(arr[i]);
//     let last = arr.lastIndexOf(arr[i]);

//     if (first !== last) { return [first, last] };
//   }
// }

// console.log(findIndexOfTwoEquals(array17));



// //*********************** 

// let arrayMix = [34, 22, 23, 88, 87, 12, 39, 29, 24, 25, 35, 23, 88];
// if (arrayMix.indexOf(23) !== arrayMix.lastIndexOf(23)) {
//   console.log(`33 takrorlangan`)
// }


//? 2-usul 
// function findDuplicateIndexes(arr) {
//   for (let i = 0; i < arr.length - 1; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         return [i, j];
//       }
//     }
//   }
// }


// TODO Array19. n ta elementdan tashkil topgan massiv berilgan. Massivda eng ko'p qatnashgan bir xil qiymatli elementni va uning sonini chiqaruvchi programma tuzilsin.

// let array19 = [34, 22, 23, 88, 23, 87, 23];

// function findMostRepeatedEl(arr) {
//   let maxCount = 0;
//   let maxElement = arr[0];

//   for (let i = 0; i < arr.length; i++) {
//     let count = 0;

//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         count++;
//       }
//     }

//     if(count > maxCount) {
//       maxCount = count;
//       maxElement = arr[i];
//     }
//   }

//   return [maxElement, maxCount]
// }


// console.log(findMostRepeatedEl(array19))


// //******************************************************

// for (let i = 1; i <= 5; i++) {
//   let stars = '';

//   for (let j = 1; j <= i; j++) {
//     stars += "*"
//   }

//   console.log(stars);
// }

// //**********************************************************

// let matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

// for (let i = 0; i < matrix.length; i++) {
//   for (let j = 0; j < matrix[i].length; j++) {
//     console.log(matrix[i][j])
//   }
// }

// for (let i = 1; i <= 9; i++) {
//   console.log(i);
// }


// //************************************************************

// for (let i = 1; i <= 10; i++) {
//   for (let j = 1; j <= 10; j++) {
//     console.log(`${i} x ${j} = ${i * j}`);
//   }
// }


// TODO Array20. n ta elementdan iborat butun sonlardan tashkil topgan a massiv berilgan. a massivning juft elementlaridan tashkil topgan b massivini hosil qiling. b massiv elementlari soni va elementlari chiqarilsin.


// let a = [34, 22, 23, 88, 87, 12, 39, 29, 24, 25, 35, 23, 88];

// function createArrFromEvens(arr) {
//   let b = [];

//   for (let i = 0; i < arr.length; i++) {
//     if(arr[i]%2===0) {
//       b.push(arr[i]);
//     }
//   }

//   console.log(b);
//   console.log(`Elementlar soni: ${b.length}`);
// }

// createArrFromEvens(a);


// TODO Array21. n ta butun sonlardan iborat a massiv va k butun soni berilgan. Massivning har bir elementini k ga orttiruvchi programma tuzilsin.

// let array21 = [34, 22, 23, 88, 23, 87, 23];
// let k = 2;

//? 1-usul
// function addK(arr, k) {
//   return arr.map(el => (el + k));
// }
// console.log(addK(array21, k));



// //? 2-usul

// function addK(arr, k) {
//   for (let i = 0; i < arr.length; i++) {
//     arr[i] = arr[i] + k;
//   }

//   return arr;
// }

// console.log(addK(array21, k));


// //? 3-usul

// function addK(arr, k) {
//   let b = []

//   for (let i = 0; i < arr.length; i++) {
//     b.push(arr[i] + k);
//   }

//   return b;
// }

// console.log(addK(array21, k));


//? 4-usul

// function addK(arr, k) {
//   return arr.reduce((acc, curr) => {
//     acc.push(curr + k);
//     return acc;
//   }, [])
// }

// console.log(addK(array21, k));


// TODO Array22. n ta elementdan iborat massiv berilgan (n juft son). Massivning birinchi yarmi va ikkinchi yarmi qiymatlari almashtirilsin.

// let array22 = [34, 22, 23, 88, 23, 87, 23, 45, 89, 99, 33, 44];

// function splitHalfAndChange(arr) {
//   let firstHalf = [];
//   let secondHalf = [];

//   for (let i = 0; i < arr.length / 2; i++) {
//     firstHalf.push(arr[i]);
//   }

//   for (let i = arr.length / 2; i < arr.length; i++) {
//     secondHalf.push(arr[i]);
//   }

//   return [...secondHalf, ...firstHalf];
// }


// console.log(splitHalfAndChange(array22));


//? 2-usul

// function splitHalfAndChange(arr) {
//   let mid = arr.length/2;

//   return [...arr.slice(mid), ...arr.slice(0,mid)];
// }

// console.log(splitHalfAndChange(array22));

//? 3-usul

// let array22 = [34, 22, 23, 88, 23, 87, 23, 45, 89, 99, 33, 44];

// function splitHalfAndChange(arr) {
//   let mid = arr.length / 2;

//   for (let i = 0; i < mid; i++) {
//     let temp = arr[i];
//     arr[i] = arr[i + mid];
//     arr[i + mid] = temp;
//   }

//   return arr;
// }

// console.log(splitHalfAndChange(array22));


// TODO Array23. n ta elementdan iborat massiv berilgan. Massivning elementlari teskari tartibda joylashtirilsin. (DIQQAT: Sizdan teskari tartibda chiqarish talab qilinayotgani yo'q. a[0] element a[n-1] bilan almashsin, va hakazo, teskari tartibda joylashtirish talab qilinyapti)

// let array22 = [34, 22, 23, 88, 23, 87, 23, 45, 89, 99, 33, 44]; 

// function reverseArray(arr) {
//   let left = 0;
//   let right = arr.length - 1;

//   while (left < right) {
//     let temp = arr[left];
//     arr[left] = arr[right];
//     arr[right] = temp;

//     left++;
//     right--;
//   }

//   return arr;
// }

// console.log(reverseArray(array22));



// TODO Array24. n ta butun sonlardan iborat a massiv berilgan. Massivning eng kichik va eng katta elementlari orasidagilarini nolga almashtiruvchi programma tuzilsin. Eng kichik va eng katta elementlari o'zgarishsiz qoldirilsin.

// let array24 = [34, 57, 32, 23, 37, 27, 29, 38, 21, 49];

// function replaceBetweenMinMaxWithZero(arr) {
//   let min = arr[0];
//   let max = arr[0];
//   let minIndex = 0;
//   let maxIndex = 0;

//   // min va max ni topamiz
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < min) {
//       min = arr[i];
//       minIndex = i;
//     }

//     if (arr[i] > max) {
//       max = arr[i];
//       maxIndex = i;
//     }
//   }

//   // min va max indexlarni topamiz
//   let start = Math.min(minIndex, maxIndex);
//   let end = Math.max(minIndex, maxIndex);


//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0;
//   }

//   return arr;
// }

// console.log(replaceBetweenMinMaxWithZero(array24));


// TODO Array25. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlarini bir qadam chapga siklik siljituvchi programma tuzilsin. a[n-1] element qiymati a[n-2] ga o'tadi, a[n-2] esa a[n-3] ga, ... a[0] esa a [n-1] ga o'tadi.

// let array25 = [4, 8, 9, 11, 14, 17];

// function shiftLleftEls(arr) {
//   let first = arr[0];

//   for (let i = 0; i < arr.length - 1; i++) {
//     arr[i] = arr[i + 1];
//   }

//   arr[arr.length - 1] = first;
//   return arr;
// }

// console.log(shiftLleftEls(array25));


// TODO Array26. n ta elementdan tashkil topgan massiv va k butun soni berilgan (0<= k < n). Indeksi k ga teng bo'lgan elementni o'chiruvchi va yangi massiv qaytaruvchi deleteElementWithIndex(arr, k) nomli funksiya tuzilsin.

// let array25 = [4, 8, 9, 11, 14, 17];
// let k = 3;

//? 1-usul
// function deleteElementWithIndex(arr,k) {
//   return [...arr.slice(0, k), ...arr.slice(k+1)];
// }

// console.log(deleteElementWithIndex(array25, k));


// ? 2-usul
// function deleteElementWithIndex(arr, k) {
//   return arr.filter((_, index) => index !== k);
// }

// console.log(deleteElementWithIndex(array25, k));


// TODO Array27. n ta elementdan tashkil topgan massiv va k, m butun sonlari berilgan (0< k < m < n). Indeksi k dan m gacha bo'lgan elementlarni o'chiruvchi programma tuzilsin. Hosil bo'lgan massiv elementlar soni va elementlari chiqarilsin.

// let array25 = [4, 8, 9, 11, 14, 17, 24, 26, 28, 33];
// let k = 3, m = 5;

// function deleteBetweenKandM(arr, k, m) {
//   let arrLeft = arr.slice(0, k);
//   let arrRight = arr.slice(m + 1);

//   let result =  [...arrLeft, ...arrRight];
//   console.log("Elementlar soni: ", result.length)
//   console.log("Elementlar ", result);
//   return result;
// }

// console.log(deleteBetweenKandM(array25, k, m));

//? 2-usul

// function deleteBetweenKandM(arr, k, m) {
//   let arr2 = arr.splice(k, m - k + 1);
//   console.log(arr2)
//   return arr;
// }

// console.log(deleteBetweenKandM(array25, k, m));


// TODO Array28. n ta elementdan tashkil topgan massiv berilgan. Massiv elementlari orasidan bir xil qo'shnilarning birini o'chiruvchi programma tuzilsin.

// let array28 = [1, 1, 2, 2, 3, 4, 5, 5, 5, 7, 7, 8];

// function removeAdjacentDuplicate(arr) {
//   if (arr.length === 0) return [];

//   let result = [arr[0]];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] !== arr[i - 1]) {
//       result.push(arr[i]);
//     }
//   }

//   return result;
// }

// console.log(removeAdjacentDuplicate(array28));


// TODO  Array29. n ta elementdan tashkil topgan arr nomli massiv berilgan. Massiv elementlari orasidan faqat 1 marta ishtirok etganlaridan iborat yangi massiv qaytaruvchi getElementsOneTime(arr) nomli funksiya tuzing.
// Input: [1, 5, 6, 1, 5, 7, 2]
// Output: [6, 7, 2]

// let arr = [1, 5, 6, 1, 5, 7, 2];

// //? 1-usul 
// function getElementsOneTime(arr) {
//   let result = [];

//   for (let num of arr) {
//     if (arr.indexOf(num) === arr.lastIndexOf(num)) {
//       result.push(num);
//     }
//   }
//   return result;
// }

// console.log(getElementsOneTime(arr))


// TODO Array30. arr nomli massivda k qiymatli bir nech element mavjude. Shu elementlar indekslari massividan iborat qiymat qaytaruvchid searchAllElements(arr) nomli funksiya hosil qiling !

let k = 5;
let arr = [23, 5, 34, 56, 5, 5, 23, 56, 5, 55, 5];

function searchAllElements(arr, k) {
  let indexes = [];
  
  for(let i = 0; i<arr.length; i++) {
    if(arr[i] === k) {
      indexes.push(i);
    }
  }

  return indexes;
}

console.log(searchAllElements(arr, k));