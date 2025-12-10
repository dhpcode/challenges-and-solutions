// TODO Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni musbat".
// let a = 5;
// console.log(a > 0);


// TODO Boolean2. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni toq son".
// let a = +prompt('Iltimos raqam kiriting: ');

// if (a % 2 === 1) {
//   alert(`a soni toq son`)
// } else {
//   alert(`a soni toq son emas`)
// }


// TODO Boolean3. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A>2 va B <=3".

// let a = 2.5;
// let b = 3;

// if (a > 2 && b <= 3) {
//   console.log(true)
// } else {
//   console.log(false)
// }

//TODO Boolean4. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A <= B <= C"

// let a = 5;
// let b = 7;
// let c = 9;

// if (a <= b && b <= c) {
//   console.log(true);
// } else {
//   console.log(false)
// }

// TODO Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarining har ikkalasi ham yoki toq son yoki juft son".

// let a = +prompt('Son 1 ni kiriting: ');
// let b = +prompt('Son 2 ni kiriting: ');

// if ((a % 2 === 1 && b % 2 === 1) || (a % 2 === 0 && b % 2 === 0)) {
//   alert(true)
// } else {
//   alert(false)
// }


//TODO Boolean6. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning hech bo'lmaganda bittasi musbat".

// let a = -6; b = -5; c = 1;

// if (a > 0 || b > 0 || c > 0) {
//   console.log(`Berilgan sonlardan aqalli bittasi musbat`)
// } else {
//   console.log(false)
// }


//TODO Boolean7. Uch xonali son berilgan. Jumlani rostlikka tekshiring: “Ushbu sonning barcha raqamlari har xil".

// let a =789;

// let birlik = a % 10;
// let onlik = (a % 100 - birlik) / 10;
// let yuzlik = (a - a % 100) / 100;

// if (birlik !== onlik && onlik !== yuzlik && birlik !== yuzlik) {
//   console.log('Berilgan sonning hamma raqamlari har xil')
// } else {
//   console.log('Berilgan sonning kamida 2 ta raqami bir xil')
// }


//TODO Boolean8. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga teng".
// let a = 33;
// let b = 44;
// let c = 33;

// if (a === b || b === c || a == c) {
//   console.log("Berilgan uchta butun sonlarning hech bo'lmaganda 2 tasi bir biriga teng")
// } else {
//   console.log(false)
// }



// ? UYGA VAZIFA

// TODO Boolean1. A butun soni berilgan. Jumlani rostlikka tekshiring: "A soni juft son”.

// let a = 5;
// if (a > 0) {
//   console.log('Musbat')
// } else { console.log('Manfiy') }


// TODO Boolean2. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A >= 0 yoki B <-2"
// let a = 5;
// let b = -3;

// if (a >= 0 && b < -2) {
//   console.log(true)
// } else {
//   console.log(false)
// }


//TODO Boolean3. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "B soni A va C sonlari orasida yotadi".

// let a = 5;
// let b = 9;
// let c = 13;
// if (b > a && b < c) {
//   console.log(true)
// }

// TODO Boolean4. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlari toq sonlar".

// let a = 25;
// let b = 35;
// if (a % 2 === 1 && b % 2 === 1) {
//   console.log(true);
// } else {
//   console.log(false)
// }

//TODO Boolean5. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning hech bo'lmaganda bittasi toq son".
// let a = 5;
// let b = 12;

// if (a % 2 === 1 || b % 2 === 1) {
//   console.log(true)
// } else {
//   console.log(false)
// }


// TODO Boolean6. Ikkita butun A va B sonlari berilgan. Jumlani rostlikka tekshiring: "A va B sonlarning faqat bittasi toq son".
// let a = 14;
// let b = 13;

// if ((a % 2 === 1 && b % 2 === 0) || (a % 2 === 0 && b % 2 === 1)) {
//   console.log(`A va B sonlarning faqat bittasi toq son`)
// } else {
//   console.log(false)
// }

// TODO Boolean7. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlarning har biri musbat".

// let a = 4;
// let b = 5;
// let c = 6;

// if (a > 0 && b > 0 && c > 0) {
//   console.log(true)
// } else {
//   console.log(false)
// }


//TODO Boolean8. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlaridan faqat bittasi musbat son".
// let a = -8;
// let b = 9;
// let c = -6;

// if ((a < 0 && b < 0 && c > 0) || (a < 0 && b > 0 && c < 0) || (a > 0 && b < 0 && c < 0)) {
//   console.log(true)
// } else {
//   console.log(false)
// }


// TODO Boolean9. Uchta A, B, C butun sonlar berilgan. Jumlani rostlikka tekshiring: "A, B, C sonlardan faqat ikkitasi musbat son".

// let a = -5;
// let b = -12;
// let c = 13;

// if ((a > 0 && b > 0 && c < 0) || (a > 0 && c > 0 && b < 0) || (a < 0 && b > 0 && c > 0)) {
//   console.log(true)
// } else {
//   console.log(false)
// }


// TODO Boolean10. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son ikki xonali juft son".

// let a = 21;
// if ((a >= 10 && a <= 99) && a % 2 === 0) {
//   console.log(`Berilgan son 2 xonali juft son`)
// } else {
//   console.log(false)
// }


// TODO Boolean11. Musbat butun son berilgan. Jumlani rostlikka tekshiring: "Berilgan son uch xonali toq".
// let number = 999.1;
// if ((number > 99 && number < 1000) && number % 2 === 1) {
//   console.log(`Berilgan son uch xonali toq son`)
// } else {
//   console.log(false)
// }

// TODO Boolean12. Jumlani rostlikka tekshiring: "Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi".

// let a = 9;
// let b = 10;
// let c = -10;

// if ((a + b === 0) || (a + c === 0) || (b + c === 0)) {
//   console.log("Berilgan uchta butun sonlarning hech bo'lmaganda bir jufti o'zaro qarama-qarshi")
// } else {
//   console.log(false)
// }

//TODO Boolean13. Uch xonali son berilgan. Jumlani rostlikka tekshiring: “Ushbu sonning raqamlari ketma-ket o'suvchi bo'lib joylashgan".

// let number = 456;

// const birlik = number % 10;
// const onlik = (number % 100 - birlik) / 10;
// const yuzlik = (number - number % 100) / 100;

// if ((yuzlik < onlik) && (onlik < birlik)) {
//   console.log("Ushbu sonning raqamlari ketma-ket o'suvchi bo'lib joylashgan");
// } else {
//   console.log(false)
// }

// TODO Boolean14. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega".

// let number = 654;

// const birlik = number % 10;
// const onlik = (number % 100 - birlik) / 10;
// const yuzlik = (number - number % 100) / 100;

// if (((yuzlik < onlik) && (onlik < birlik)) || ((birlik < onlik) && (onlik < yuzlik))) {
//   console.log("Ushbu sonning raqamlari ketama- ket o'suvchi bo'lib joylashgan yoki kamayuvchi ketma-ketlikka ega");
// } else {
//   console.log(false)
// }


// TODO Boolean15. Uch xonali son berilgan. Jumlani rostlikka tekshiring: "Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil".
// let raqam = 656;
// const birlik = raqam % 10;
// const onlik = (raqam % 100 - birlik) / 10;
// const yuzlik = (raqam - raqam % 100) / 100;

// let yangiRaqam = `${birlik}${onlik}${yuzlik}`;

// if (raqam === +yangiRaqam) {
//   console.log("Ushbu sonni chapdan o'qiganda ham, o'ngdan o'qiganda ham bir xil");
// } else {
//   console.log(false)
// }



// ? TOPSHIRIQ BMI = w /(h**2);

// BMI category
//Underweight ---> below 18.5
//Healthy     ---> 18.5 - 24.9
//Overweight  ---> 25.0 - 29.9
//Obesity     ---> 30.0 

// const height = +prompt(`Iltimos bo'yingizni kiriting: `);
// const weight = +prompt(`Iltimos vazningizni kiriting: `);

// const bmi = weight / ((height / 100) ** 2);

// if (bmi < 18.5) {
//   alert(`Siz juda ozg'insiz`)
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   alert(`Siz sog'lomsiz`)
// } else if (bmi >= 25 && bmi <= 29.9) {
//   alert(`Vazningiz ortiq bormoqda. Sog'lom turmush tarziga amal qiling`)
// } else if (bmi >= 30) {
//   alert('Sizda semizlik kasalligi bor. Shifokorga uchrashing!!!')
// }


// ? Topshiriq (50-95)
// ? Topshiriq (12 - 78)
// ? Topshiriq (1 - 36)


//TODO Topshiriq [50-95]
// let randomNumber = Math.floor(Math.random() * 46) + 50;
// console.log(randomNumber);


//******************************** */
//Math.floor(Math.random() * 46) Bu ifoda 0 va 45 orasidagi sonlarni qaytaradi. Ya'ni, masalan:  Math.random() 0.00011111 dan 
// 0.9999999999 ni qaytarsa bu raqamlarni 46 ga ko'paytirsak taxminan 0.00511106 va 45.9999999954 kabi sonlar chiqadi. 
// Math.floor esa ularni eng kichik butun qismiga yani 0 va 45 gacha yaxlitlaydi. 
// let randomNumber = Math.floor(Math.random() * 46) + 50; ifoda esa shundan so'ng 50 va 95 gacha bo'lgan sonlarni qaytaradi. 
//50 va 95 ni ham o'z ichiga oladi. 
//******************************** */

// TODO Topshiriq [12 - 78]
// let randomNumber = Math.floor(Math.random() * 67) + 12;
// console.log(randomNumber);

// Math.floor(Math.random() * 67) bu ifodadan 66 dan katta raqam chiqmaydi albatta

//************************************** */

// TODO  Topshiriq (1 - 36)

let randomNumber = Math.floor(Math.random() * 36) + 1
console.log(randomNumber);
