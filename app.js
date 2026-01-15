// TODO 1.  Bahosi 5, 4, 3 bo’lgan o’quvchilarni ismlaridan iborat massiv qaytaruvchi getNamesByGrade(students, grade) funksiya tuzing. (map, filter)


// 5 baho - (85 - 100)
// 4 baho - (70 - 85)
// 3 baho – (60 - 70)

// Input: getNamesByGrade(students, 5)
// Output: ['Quincy', 'Alexis', 'Katie']

// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
//   { name: "John", percent: 86 },
//   { name: "Samuel", percent: 69 },
//   { name: "Liza", percent: 86 },
// ];


// function getNamesByGrade(students, grade) {
//   return students.map(student => {
//     if (student.percent > 85) {
//       return { ...student, grade: 5 };
//     } else if (student.percent > 70 && student.percent <= 85) {
//       return { ...student, grade: 4 }
//     } else {
//       return { ...student, grade: 3 }
//     }
//   })
//     .filter(student => student.grade === grade)
//     .map(student => student.name);
// }
// console.log(getNamesByGrade(students, 4))


// TODO 2.  Massivdagi bir xil so’zlar sonini hosil qiluvchi obyekt yarating. (reduce)

// Input: const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit'];

// Output: {
//     dog: 2,
//     chicken: 3,
//     cat: 1,
//     rabbit: 1
//  }


// TODO 3.  Massiv elementlari kvadratlaridan hosil bo’lgan massiv hosil qiling. (map)


// Input: [1, 2, 3, 4, 5]
// Output: [1, 4, 9, 16, 25]


// let array2 = [1, 2, 3, 4, 5];

// function squaredArr(arr) {
//   // return arr.map(num => num * num);

//   return arr.map(num => Math.pow(num, 2));
// }

// console.log(squaredArr(array2))


// TODO 4.  Massivdagi musbat sonlar yig’indisini hisoblang. (filter va reduce)


// let numbers = [1, -4, 12, 0, -3, 29, -150]
// Output: 42

// const sumOfPositives = numbers.filter(num => num > 0).reduce((acc, curVal) => acc + curVal, 0);
// console.log(sumOfPositives);



// TODO 5.  Satrdagi so’zlarning bosh harflarini oling. (split, map, join)


// Input: 'George Raymond Richard Martin'
// Output: 'GRRM'


// let text = 'George Raymond Richard Martin';

// function getCapitals(str) {
//   return str.split(' ')
//     .map(word => word.charAt())
//     .join('');
// }

// console.log(getCapitals(text))


// TODO 6.  Massivdagi eng yosh va eng qarilarni topib, ularni yoshlarini farqini toping. (sort).


// Input: [
// {name: 'John', age: 13},
// {name: 'Mark', age: 56},
// {name: 'Rachel', age: 45},
// {name: 'Nate', age: 67},
// {name: 'Jeniffer', age: 65}
// ];
// Output: 54

// let persons = [
//   { name: 'John', age: 13 },
//   { name: 'Mark', age: 56 },
//   { name: 'Rachel', age: 45 },
//   { name: 'Nate', age: 67 },
//   { name: 'Jeniffer', age: 65 }
// ];


// function getSubtractionFromOldestYoungest(arr) {
//   return persons.sort((a, b) => b.age - a.age)[0].age - persons.sort((a, b) => a.age - b.age)[0].age;
// }

// console.log(getSubtractionFromOldestYoungest(persons))


// TODO 7.  N ta elementdan iborat massiv berilgan. Massiv elementlari orasidan juftlarini va toqlarini o'z ichiga oladigan massivlar hosil qilinsin. (filter)

// let array7 = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13];

// const splitEvenOdd = function (arr) {
//   let evens = arr.filter(num => num % 2 === 0);
//   let odds = arr.filter(num => num % 2 === 1);
//   return [evens, odds];
// }

// let evensArr = splitEvenOdd(array7)[0];
// let oddsArr = splitEvenOdd(array7)[1];

// console.log("Evens: ", evensArr);
// console.log("Odds: ", oddsArr);


// TODO 8.  N ta elementdan iborat massiv berilgan. Massiv elementlari orasidan bir xil qiymatga ega bo’lganlarini o’chiruvchi dastur tuzilsin. Faqat birinchi uchragani qoldirilsin. (reduce)

// const numbers8 = [1, 1, 2, 3, 3, 4, 5, 12, 6, 7, 8, 10, 11, 12, 6, 13, 8, 10, 11];

// const uniques = numbers8.reduce((acc, curVal) => {
//   if (!acc.includes(curVal)) {
//     acc.push(curVal);
//   }

//   return acc;
// }, []).sort((a, b) => a - b)

// console.log(uniques);


// TODO 9. Products massivini id, name, price, rating va discount bo'yicha sortlash; (sort)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];


// function sortByField(arr, field) {
//   return [...arr].sort((a, b) => a[field] - b[field]);
// }

// console.log(sortByField(products, "name"));


// TODO 10. Rating bo'yicha eng kuchli product topilsin. (sort)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];

// function findBestByRating(arr, rating) {
//   return [...arr].sort((a, b) => b[rating] - a[rating])[0].name;
// }

// console.log(findBestByRating(products, "rating"))


// //? 2-usul
// const bestProductByRating = products.reduce((max, item) =>
//   item.rating > max.rating ? item : max
// );

// console.log(bestProductByRating);


// TODO 11. Narxi eng past bo'lgan product topilsin. (sort)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];

// function findBestByRating(arr, rating) {
//   return [...arr].sort((a, b) => a[rating] - b[rating])[0];
// }

// console.log(findBestByRating(products, "rating"))

// TODO 12. Barcha products narxlari yig'indisi topilsin. (reduce)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];

// //? 1-usul for... bilan

// // let sumOfPrices = 0;

// // for(let product of products) {
// //   sumOfPrices+= product.price;
// // }

// // console.log(sumOfPrices);

// //? 2-usul

// let sumOfPrices = products.reduce((total, product) => {
//   return total + product.price
// }, 0)

// console.log(sumOfPrices)

// TODO 13. Faqatgina products nomlaridangina iborat bo'lgan massiv qaytaring. (map)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];

// function getProductNames(arr) {
//   return arr.map(item => item.name);
// }

// console.log(getProductNames(products))


//TODO Id si 5 bo'lgan elementni nomini qaytaruvchi dastur yozing. (find)

// const products = [
//   { id: 3, name: "Tablet", price: 300, rating: 4.7, discount: 15 },
//   { id: 4, name: "Monitor", price: 200, rating: 4.0, discount: 20 },
//   { id: 1, name: "Laptop", price: 1000, rating: 4.5, discount: 10 },
//   { id: 5, name: "Keyboard", price: 50, rating: 3.8, discount: 0 },
//   { id: 2, name: "Phone", price: 500, rating: 4.2, discount: 5 }
// ];


// function findId5(arr, id) {
//   const product = arr.find(item => item.id === id);
//   return product ? product.name : "Product topilmadi!"
// }

// console.log(findId5(products, 1));


// TODO 15. Id si 4 bo'lgan productni o'chiruvchi dastur yozing. (filter)

// let products = [
//   { id: 3, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20, },
//   { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10, },
//   { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40, },
//   { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30, },
//   { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30, }
// ];

// const removeProductWithId = (arr, id) => {
//   return arr.filter(product => product.id !== id);
// }

// console.log(removeProductWithId(products, 5));


// TODO 16. Berilgan satrni faqatgina harflardan iborat ekanligiga tekshiring (split, every)

// let text = 'JavaScript is awesome I love JS';

//? 1-usul

// function checkToString(str) {
//   return str.toLowerCase().split('').every(char => (char.charCodeAt() >= 97 && char.charCodeAt() <= 122 || char.charCodeAt() === 32));
// }

//? 2-usul

// function checkToString(str) {
//   return str
//     .split('')
//     .every(char =>
//       (char >= "a" && char <= 'z') ||
//       (char >= 'A' && char <= 'Z')
//     );
// }
// console.log(checkToString(text));

// TODO 17. Massiv truthy va falsy elementlardan tuzilgan. O’sha massivdagi truthy va falsy elementlarni alohida massivlarga ajratib object qilib qaytaruvchi getTruthyFalsy funksiya tuzing. (filter)

// let array17 = [1, undefined, 'JavaScript', 12, 0, NaN, '', {}, null, 'Java'];

// function getTruthyFalsy(arr) {
//   let truthies = arr.filter(el => Boolean(el));
//   let falsies = arr.filter(el => !Boolean(el));

//   return { truthies: truthies, falsies: falsies };
// }

// console.log(getTruthyFalsy(array17));


// TODO 18. Satr berilgan.
//? Satrdagi so'zlar uzunligidan iborat bo'lgan massiv qaytaring. (split, map)
//? Input: "Men Abdulaziz Programmerman"
//? Outpu: [3, 9, 13]

// let text = "Men Abdulaziz Programmerman";

// function getLengthOfWords(str) {
//   return str.split(' ').map(word => word.length);
// }

// console.log(getLengthOfWords(text));

// TODO 19. Satrni bo'sh joy bor yoki yo'qligini tekshiring. (split, some)
// Input: "Men Abdulaziz Programmerman"
// Output: true

// let text = "Men Abdulaziz Programmerman";

// function checkSpaceAvailability(str) {
//   return str.split('')
//   .some(char => char === ' ')
//     // .some(char => char.charCodeAt() === 32)
// }

// console.log(checkSpaceAvailability(text));

// TODO 20. Objectning kalit va qiymatlarining string ko'rinishidagi yig'indisidan iborat massiv qaytaring. (Object.entries, map, join)
// Input: {a: 2, b: 5, c: 7}
// Output: ['a2', 'b5', 'c7']

// let obj = {a: 2, b: 5, c: 7};

// let entries = Object.entries(obj);               // [ [ 'a', 2 ], [ 'b', 5 ], [ 'c', 7 ] ]

// let mapped = entries.map(el=>el[0] + el[1]);    //[ 'a2', 'b5', 'c7' ]

// let joined = mapped.join();   //a2,b5,c7
// console.log(joined)           //a2,b5,c7


// TODO 21. Sonning raqamlari yig'indisini hisoblab beradigan digitSum() funksiya yozing. (rekursiv funksiya)


// TODO 22. Quyidagi pupils massividagi barcha o'quvchilarni protcentlarining o'rtacha qiymatini toping. (reduce)

const pupils = [
  {
    name: "Elbek",
    protcent: 95,
  },
  {
    name: "Zafar",
    protcent: 78,
  },
  {
    name: "Aziz",
    protcent: 83,
  },
  {
    name: "Jasur",
    protcent: 88,
  },
  {
    name: "Bobur",
    protcent: 66,
  },
  {
    name: "Kamron",
    protcent: 75,
  },
];

// const average = pupils.reduce((acc, curVal) => acc + curVal.protcent, 0) / pupils.length
// console.log(average);




// TODO  Pupils massividagi ojectlarga quyidagi propertylarni qo'shib yangi massiv qaytaring. (map)

// 23. grade propertyga protcent 90-100 o'rtasida bo'lsa 5, 80-90 o'rtasida bo'lsa 4, 70-80 o'rtasida bo'lsa 3 bahoni, qolgan holatlarda 2 bahoni o'zlashtiring.(map)

// const pupils = [
//   {
//     name: "Elbek",
//     protcent: 95,
//   },
//   {
//     name: "Zafar",
//     protcent: 78,
//   },
//   {
//     name: "Aziz",
//     protcent: 83,
//   },
//   {
//     name: "Jasur",
//     protcent: 88,
//   },
//   {
//     name: "Bobur",
//     protcent: 66,
//   },
//   {
//     name: "Kamron",
//     protcent: 75,
//   },
// ];

// function addGradeProp(arr) {
//   return arr.map(pupil => {
//     if (pupil.protcent >= 90) {
//       return { ...pupil, grade: 5 }
//     } else if (pupil.protcent >= 80 && pupil.protcent < 90) {
//       return { ...pupil, grade: 4 };
//     } else if (pupil.protcent >= 70 && pupil.protcent < 80) {
//       return { ...pupil, grade: 3 };
//     } else {
//       return { ...pupil, grade: 2 }
//     }
//   })
// }

// const gradeAdded = addGradeProp(pupils);
// console.log(addGradeProp(pupils));

// TODO 24. isPassed propertyga protcent 70 dan o'tsa true, aks holda false qiymat o'zlashtirilsin. (map)

// function addIsPassed(arr) {
//   return arr.map(pupil => {
//     if (pupil.protcent >= 70) {
//       return { ...pupil, isPassed: true }
//     } else {
//       return { ...pupil, isPassed: false }
//     }
//   })
// }

// console.log(addIsPassed(gradeAdded));


// TODO 25. Necha kishi imtihondan o'tdi va necha kishi imtihonda o'ta olmadi shuni ham hisoblang. (reduce)

// const pupilsInfo = [
//   { name: 'Elbek', protcent: 95, grade: 5, isPassed: true },
//   { name: 'Zafar', protcent: 78, grade: 3, isPassed: true },
//   { name: 'Aziz', protcent: 83, grade: 4, isPassed: true },
//   { name: 'Jasur', protcent: 88, grade: 4, isPassed: true },
//   { name: 'Bobur', protcent: 66, grade: 2, isPassed: false },
//   { name: 'Kamron', protcent: 75, grade: 3, isPassed: true }
// ];


// const passedNotPassed = pupilsInfo.reduce((acc, pupil) => {
//   if (pupil.isPassed === true) {
//     acc.passed++
//   } else acc.failed++;

//   return acc;
// }, { passed: 0, failed: 0 })


// console.log(passedNotPassed);


// TODO 26 Umumiy narxni hisoblang
// const cart = [
//   { name: "Phone", price: 500, qty: 2 },
//   { name: "Laptop", price: 1200, qty: 1 },
//   { name: "KeyBoard", price: 150, qty: 3 }
// ];
// // natija: 2200

// const sumOfAll = cart.reduce((acc, curVal) => {

//   return acc + curVal.price;

// }, 0)

// console.log(sumOfAll)

// TODO 27 1️⃣2️⃣ Category bo‘yicha group qiling

// const products = [
//   { name: "iPhone", category: "phone" },
//   { name: "Samsung", category: "phone" },
//   { name: "HP", category: "laptop" }
// ];



// const byCategory = products.reduce((acc, product) => {
//   if (product.category === 'phone') {
//     acc.phone.push(product);
//   } else {
//     acc.laptop.push(product);
//   }
//   return acc;
// }, {
//   phone: [],
//   laptop: []
// })

// console.log(byCategory)


// TODO 28 Eng yuqori ratingli productni toping

const products = [
  { name: "Phone", rating: 4.5 },
  { name: "Laptop", rating: 4.9 }
];

const bestRated = products.reduce((max, curVal) => {
  return curVal.rating > max.rating ? curVal : max;
})


console.log(bestRated)