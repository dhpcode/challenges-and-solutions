// TODO Write a function that reverses a string

//? 1-usul
function reverseString(str) {
  // return str.split('').reverse().join('');

  let reversed = '';

  let i = str.length - 1;
  if (i < 0) return reversed;

  do {
    reversed += str[i];
    i--;
  } while (i >= 0)

  return reversed;
}


//? 2-usul
// function reverseString(str) {
//   // return str.split('').reverse().join('');

//   let reversed = '';
//   let i = str.length - 1;

//   while (i >= 0) {
//     reversed += str[i];
//     i--;
//   }
//   return reversed;
// }


//? 3-usul
// function reverseString(str) {
//   // return str.split('').reverse().join('');

//   let reversed = '';

//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += `${str[i]}`
//   }

//   return reversed;
// }


//? 4 usul reduce() bilan;

// function reverseString(str) {
//   return str.split('').reduce((reversed, character) => character + reversed, '');
// }

// console.log(reverseString('world'))

//!  🧠 Interview Tip (IMPORTANT)

// If asked:

// “Why didn’t you use reverse()?”

// You say:

// “I wanted to show I understand string indexing and loops. Also, strings are immutable in JavaScript.”

// 🔥 That’s a strong answer.


// TODO Palindrome Check

//? 1-usul

// function isPalindrome(str) {
//   if (str.length === 0) return false;

//   let reversed = '';
//   let lowercased = str.toLowerCase();

//   for (let i = lowercased.length - 1; i >= 0; i--) {
//     reversed += lowercased[i];
//   }

//   return reversed === lowercased;
// }

// console.log(isPalindrome("level"))  // true
// console.log(isPalindrome("hello"))  // false
// console.log(isPalindrome("Kiyik"))  // false
// console.log(isPalindrome("koppak"))  // false


//? 2-usul

// function isPalindrome(str) {

//   if (!str) throw new Error('Empty string')

//   let lowercased = str.toLowerCase();
//   let reversed = '';

//   for (let i = lowercased.length - 1; i >= 0; i--) {
//     reversed += lowercased[i];
//   }

//   return reversed === lowercased;
// }

// console.log(isPalindrome("level"))  // true
// console.log(isPalindrome("hello"))  // false
// console.log(isPalindrome("Kiyik"))  // false
// console.log(isPalindrome("koppak"))  // false

//? 3-usul

// function isPalindrome(str) {
//   let s = str.toLowerCase();
//   let left = 0;
//   let right = s.length - 1;

//   while (left < right) {
//     if (s[left] !== s[right]) return false;
//     left++;
//     right--;
//   }

//   return true;
// }

// console.log(isPalindrome("level"))  // true
// console.log(isPalindrome("hello"))  // false
// console.log(isPalindrome("Kiyik"))  // false
// console.log(isPalindrome("koppak"))  // false


// TODO Count Vowels

//? 1-usul

// function countVowels(str) {
//   let vowels = ["a", "e", "i", "o", "u"];
//   let count = 0;
//   let lower = str.toLowerCase();

//   for (let i = 0; i < lower.length; i++) {
//     if (vowels.includes(lower[i])) {
//       count++;
//     }
//   }

//   return count;
// }


// console.log(countvowels('JavaScript'));


//? 2-usul

// function countVowels(str) {
//   let vowels = new Set(['a', 'e', 'i', 'o', 'u']);
//   let count = 0;

//   let lower = str.toLowerCase();

//   for(let char of lower) {
//     if(vowels.has(char)) count++
//   }

//   return count;
// }

// console.log(countVowels('JavaScript'));


// TODO Challenge 4 — Capitalize Each Word

//? 1-usul
// function capitalizeWords(sentence) {
//   let words = sentence.split(' ');
//   let capitalized = [];
//   for(let word of words) {
//     capitalized.push(word.charAt().toUpperCase() + word.slice(1));
//   }

//   return capitalized.join(' ');
// }


// console.log(capitalizeWords("hello world from js"));// "Hello World From Js"



//? 2-usul

// function capitalizeWords(sentence) {
//   return sentence
//     .trim()
//     .split(/\s+/)
//     .map(word => word[0].toUpperCase() + word.slice(1))
//     .join(' ');
// }


// TODO Slug Generator

//? 1-usul

// function slugify(text) {
//   return text
//     .toLowerCase()
//     .trim()
//     .replace(/[^\w\s-]/g, '')   // remove punctuation
//     .split(/\s+/)
//     .join('-');
// }


//? 2-usul

// function slugify(text) {
//   let clean = '';

//   for (let char of text.toLowerCase()) {
//     if ((char >= "a" && char <= "z") || char === " ") {
//       clean += char;
//     }
//   }

//   return clean.trim().split(/\s+/).join('-');

// }

// console.log(slugify("Hello World From JS!"))
// // "hello-world-from-js"


// TODO Challenge: Password Strength Checker

// A password can have 4 conditions:
// Length ≥ 8
// Has lowercase letter
// Has uppercase letter
// Has number



// Strength logic:
// 0–1 conditions → "Weak"
// 2–3 conditions → "Medium"
// 4 conditions → "Strong"


// function checkPassword(password) {

//   let hasLower = false;
//   let hasUpper = false;
//   let hasNumber = false;
//   let hasLength = false;

//   if (password.length >= 8) {
//     hasLength = true;
//   }

//   for (let char of password) {
//     if (char >= 'a' && char <= 'z') {
//       hasLower = true;
//     } else if (char >= "A" && char <= 'Z') {
//       hasUpper = true;
//     } else if (char >= '0' && char <= '9') {
//       hasNumber = true;
//     }
//   }


//   let score = 0;

//   if(hasLength) score++;
//   if (hasLower) score++;
//   if(hasUpper) score++;
//   if(hasNumber) score++;


//   if(score <=1) return 'Weak';
//   if(score <=3) return 'Medium';

//   return 'Strong'
// }


// console.log(checkPassword('admin'));
// console.log(checkPassword('@dminjoN19'));

// TODO Email Validator (Logic-First)

//! Rules

// Must contain exactly one @
// Must have text before @
// Must have text after @
// Domain part must contain at least one .
// . cannot be at the start or end of domain
// No spaces allowed
// ❌ No regex
// ❌ No libraries
// ✅ Pure logic


//! How to think:

//username@domain

//! So:
// find @
// split
// validate each part

//! 🪜 Step-by-Step Plan
// Check spaces
// Check @ count
// Split into username and domain
// Validate username
// Validate domain

function isValidEmail(email) {

  //no spaces allowed
  if (email.includes(' ')) return false;

  //must contain exactly one @. 
  let parts = email.split('@')
  if (parts.length !== 2) return false; //Agar 2 tadan ko'p @ belgisi bo'lsa split('@') metodi ko'proq qismlarga bo'lib tashlaydi.

  //get username and domain
  let username = parts[0];
  let domain = parts[1];
  if (!username || !domain) return false;

  //domain must contain '.' (not at edges)
  if (!domain.includes('.')) return false;
  if (domain.startsWith('.') || domain.endsWith('.')) return false;

  return true;
}

console.log(isValidEmail('davrsirius@gmail.com'))
console.log(isValidEmail('davrsirius@gmail.co.com'))
console.log(isValidEmail('d@vrsirius@gmail.com'))
console.log(isValidEmail('davrsirius@gmail.com.'))
console.log(isValidEmail('davrsirius@gmail.com'))
console.log(isValidEmail('davr sirius@gmail.com'))
console.log(isValidEmail('davrsirius@gmailcom'))