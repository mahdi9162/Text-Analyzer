/**
 * =================================================================
 * JS Core Concepts Practice Problems
 * =================================================================
 */

/**
 * Problem 1: Truthy or Falsy? (Easy)
 * Suggested Function Name: checkTruthyFalsy()
 *
 * Problem: Write a function that takes any value as input and returns the string "truthy" if the value is truthy, and "falsy" if it's falsy.
 *
 * Sample Input -> Sample Output
 * "hello"      -> "truthy"
 * 0            -> "falsy"
 * []           -> "truthy"
 * null         -> "falsy"
 */

// const checkTruthyFalsy = (str) => {
//   if (str) {
//     return 'truthy';
//   } else {
//     return 'falsy';
//   }
// };

// const word = checkTruthyFalsy(0);
// console.log(word);

// const checkTruthyFalsy = (str) => {
//   return str ? 'truthy' : 'falsy';
// };
// const word = checkTruthyFalsy(0);
// console.log(word);
/**
 * Problem 2: Strict vs Loose Equality (Easy)
 * Suggested Function Name: compareEquality()
 *
 * Problem: Write a function that takes two values, 'a' and 'b'. The function should return true if 'a' and 'b' are strictly equal (===), and false otherwise.
 *
 * Sample Input -> Sample Output
 * (5, '5')   -> false
 * (5, 5)     -> true
 */

// const compareEquality = (a, b) => a === b;

// const num1 = compareEquality(5, "5");
// console.log(num1);

/**
 * Problem 3: Basic Scope Test (Easy)
 * Suggested Function Name: testScope()
 *
 * Problem: Create a function where you declare a variable with 'let' inside a block (e.g., an if statement) and try to access it outside the block. Observe the error and then fix it by declaring the variable outside the block. (This is more of a concept test).
 */

// const testScope = (num) => {
//   let myVar = '';
//   if (true) {
//     myVar = 'I am inside';
//   }
//   console.log(myVar);
// };
// testScope();

/**
 * Problem 4: Simple Callback (Medium)
 * Suggested Function Name: processName()
 *
 * Problem: Write a function that takes a name (string) and a callback function. It should print "Hello, [name]!" to the console and then execute the callback function.
 *
 * Sample Input -> Sample Output (in console)
 * ("Alice", () => console.log("Done!")) -> Hello, Alice!
 * -> Done!
 */

// const done = () => {
//   console.log('Done!');
// };

// const processName = (name, callback) => {
//   console.log(`Hello, ${name}`);
//   callback();
// };
// processName('Mahdi', done);

/**
 =======================================================
 * Callback Function - Extra Practice
 =======================================================
*/

/**
 * Problem 4.1: Calculator with Callback (Medium)
 * Suggested Function Name: performCalculation()
 *
 * Problem: এমন একটি ফাংশন তৈরি করো যা দুটো সংখ্যা এবং একটি কলব্যাক ফাংশন ইনপুট হিসেবে নেয়।
 * তোমার মূল ফাংশনটি ওই দুটো সংখ্যাকে যোগ করবে।
 * তারপর, সেই যোগফলটাকে কলব্যাক ফাংশনের আর্গুমেন্ট হিসেবে পাস করে কলব্যাক ফাংশনটিকে কল করবে।
 *
 * Sample Input -> Sample Output (in console)
 * performCalculation(10, 5, (result) => {
 * console.log(`The final result is: ${result}`);
 * })
 * -> The final result is: 15
 */

// const performCalculation = (num1, num2, callback) => result(num1 + num2);
// const result = (result) => console.log(`The final result is: ${result}`);
// performCalculation(10, 5, result);

/**
 * Problem 4.2: Array Processor (Medium)
 * Suggested Function Name: processArray()
 *
 * Problem: এমন একটি ফাংশন তৈরি করো যা একটি অ্যারে এবং একটি কলব্যাক ফাংশন ইনপুট হিসেবে নেয়।
 * তোমার মূল ফাংশনটি অ্যারের প্রতিটি আইটেমের উপর দিয়ে লুপ চালাবে।
 * লুপের প্রত্যেকবার, সে অ্যারের ওই আইটেমটাকে কলব্যাক ফাংশনের আর্গুমেন্ট হিসেবে পাস করে কলব্যাক ফাংশনটিকে কল করবে।
 *
 * Sample Input -> Sample Output (in console)
 * const numbers = [10, 20, 30];
 * processArray(numbers, (item) => {
 * console.log(item * 2);
 * })
 * -> 20
 * -> 40
 * -> 60
 */

// const mult = (item) => console.log(item * 2);

// const processArray = (arr, callback) => {
//   arr.forEach((item) => {
//     callback(item);
//   });
// };

// processArray([2, 5, 10], mult);

//---------------------------------------------------------------------------------------------------

/**
 * Problem 5: Pass by Value vs Reference (Medium)
 * Suggested Function Name: testPassBy()
 *
 * Problem: Create two functions.
 * 1. `incrementValue(num)` takes a number, increments it by 5 inside the function.
 * 2. `changeObjectName(obj)` takes an object `{name: 'Bob'}`, and changes the name to 'Alice' inside the function.
 * Call these functions with a variable and an object, and then log the original variable and object to see which one actually changed.
 */

// const incrementValue = (num) => num + 5;
// const changeObjectName = (name) => (name.name = 'Alice');

// let myNumber = 10;
// let myObject = { name: 'Bob' };
// console.log(incrementValue(myNumber));
// console.log(changeObjectName(myObject));
// console.log('--------------------------------');
// console.log(myNumber);
// console.log(myObject);

/**
 * Problem 6: Find All Falsy Values (Medium)
 * Suggested Function Name: findFalsy()
 *
 * Problem: Write a function that takes an array of mixed data types and returns a new array containing only the falsy values from the original array.
 *
 * Sample Input -> Sample Output
 * [0, "hello", "", null, 9, undefined, NaN] -> [0, "", null, undefined, NaN]
 */

// const findFalsy = (arr) => {
//   const falsyValue = arr.filter((item) => !item);
//   return falsyValue;
// };

// const array1 = [0, 'hello', '', null, 9, undefined, NaN];
// console.log(findFalsy(array1));

/**
 * Problem 7: Sum of All Arguments (Medium)
 * Suggested Function Name: sumAll()
 *
 * Problem: Write a function that can take any number of arguments and returns their sum.
 * (Hint: Use the rest parameter `...`).
 *
 * Sample Input -> Sample Output
 * (1, 2, 3)          -> 6
 * (10, 20, 30, 40)   -> 100
 */

// const sumAll = (...number) => {
//   let sumTotal = 0;
//   number.forEach((item) => {
//     sumTotal = item + sumTotal;
//   });
//   return sumTotal;
// };
// console.log(sumAll(10, 20, 30, 40));

/**
 * Problem 8: Find the Largest Number in a Nested Array (Challenging)
 * Suggested Function Name: findLargestInNested()
 *
 * Problem: Write a function that takes a nested array of numbers and returns the single largest number from any of the sub-arrays.
 *
 * Sample Input -> Sample Output
 * [[1, 2, 3], [4, 5, 6], [7, 8, 9]] -> 9
 * [[10, 20], [5, 15, 25], [30]]     -> 30
 */

// const findLargestInNested = (array) => {
//   let largestNumber = array[0][0];
//   array.forEach((arr) => {
//     arr.forEach((item) => {
//       if (item > largestNumber) {
//         largestNumber = item;
//       }
//     });
//   });
//   return largestNumber;
// };

const findLargestInNested = (array) => {
  let largestNumber = -Infinity; //ব্যবহার: কোনো অ্যারে থেকে সবচেয়ে বড় সংখ্যা খুঁজতে -Infinity দিয়ে শুরু করা হয়, এবং সবচেয়ে ছোট সংখ্যা খুঁজতে Infinity দিয়ে শুরু করা হয়।
  array.forEach((arr) => {
    arr.forEach((item) => {
      if (item > largestNumber) {
        largestNumber = item;
      }
    });
  });
  return largestNumber;
};

// const array2 = [[10, 20], [5, 15, 25], [30]];
// console.log(findLargestInNested(array2));

/**
 * Problem 9: Palindrome Checker (Challenging)
 * Suggested Function Name: isPalindrome()
 *
 * Problem: Write a function that takes a string and checks if it is a palindrome. A palindrome is a word that reads the same forwards and backward (e.g., "madam", "racecar"). The function should be case-insensitive.
 *
 * Sample Input -> Sample Output
 * "Racecar" -> true
 * "hello"   -> false
 */

const isPalindrome = (str) => {
  const wordToLowerCase = str.toLowerCase();
  const mirrorWord = wordToLowerCase.split('').reverse().join('');

  return wordToLowerCase == mirrorWord;
};

// const word1 = isPalindrome('hello');
// console.log(word1);

/**
 =======================================================
 * Core Object Mini-Problems
 =======================================================
*/

/**
 * Mini-Problem 1: খালি অবজেক্টে প্রপার্টি যোগ করা
 *
 * Problem: একটি খালি অবজেক্ট তৈরি করো যার নাম `myInfo`।
 * এরপর, ওই অবজেক্টে দুটি নতুন প্রপার্টি যোগ করো:
 * 1. একটি `name` key, যার মান হবে `'Your Name'`।
 * 2. একটি `city` key, যার মান হবে `'Narsingdi'`।
 * শেষে `myInfo` অবজেক্টটি `console.log` করে দেখো।
 */

// let myInfo = {};
// myInfo.name = 'Mahdi';
// myInfo.city = 'Narsingdi';
// console.log(myInfo);

/**
 * Mini-Problem 2: পুরোনো মান দেখা এবং পরিবর্তন করা
 *
 * Problem: একটি অবজেক্ট তৈরি করো: `let myScore = { math: 80 };`
 * এখন, দুটি কাজ করো:
 * 1. প্রথমে, `myScore` অবজেক্ট থেকে `math`-এর মানটি `console.log` করে দেখাও।
 * 2. এরপর, `math`-এর মান পরিবর্তন করে `90` করে দাও এবং আবার পুরো `myScore` অবজেক্টটি `console.log` করে দেখো।
 */
// let myScore = { math: 80 };
// console.log(myScore.math);
// myScore.math = 90;
// console.log(myScore);

/**
 * Mini-Problem 3: পুরোনো মানের সাথে যোগ করা (সবচেয়ে গুরুত্বপূর্ণ)
 *
 * Problem: একটি অবজেক্ট তৈরি করো: `let productInCart = { mango: 3 };`
 * এখন, এমন এক লাইন কোড লেখো যা `productInCart` অবজেক্টের `mango` প্রপার্টির
 * পুরোনো মানের (3) সাথে 1 যোগ করে সেই নতুন মানটিকে (4) আবার `mango` প্রপার্টিতেই সেট করবে।
 * শেষে পুরো `productInCart` অবজেক্টটি `console.log` করে দেখো।
 */

// let productInCart = { mango: 3 };
// productInCart.mango = productInCart.mango + 1;
// console.log(productInCart);

//----------------------------------------------------------------------------------------------
/**
 * Problem 10: Object Property Counter (Challenging)
 * Suggested Function Name: countOccurrences()
 *
 * Problem: Write a function that takes an array of strings. The function should return an object where the keys are the unique strings from the array and the values are the number of times each string appeared.
 *
 * Sample Input -> Sample Output
 * ["apple", "banana", "apple", "orange", "banana", "apple"] -> { apple: 3, banana: 2, orange: 1 }
 */

// const countOccurrences = (obj) => {
//   let fruitCounts = {};
//   obj.forEach((item) => {
//     const itemLowerCase = item.toLowerCase();
//     if (fruitCounts[itemLowerCase]) {
//       fruitCounts[itemLowerCase] = fruitCounts[itemLowerCase] + 1;
//     } else {
//       fruitCounts[itemLowerCase] = 1;
//     }
//   });
//   return fruitCounts;
// };

// const obj = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
// console.log(countOccurrences(obj));

const frequentWords = (word) => {
  const wordLowerCase = word.toLowerCase();
  const arrWord = wordLowerCase.split(/[,.?! ]/);
  const onlyWords = arrWord.filter((item) => item);
  let similarWord = {};
  onlyWords.forEach((item) => {
    if (similarWord[item]) {
      similarWord[item] = similarWord[item] + 1;
    } else {
      similarWord[item] = 1;
    }
  });

  return similarWord;
};

const mostFrequentWord = (text) => {
  const similarWord = frequentWords(text);
  let highestCount = 0;
  let mostFrequentWord = '';
  for (const item in similarWord) {
    if (similarWord[item] > highestCount) {
      highestCount = similarWord[item];
      mostFrequentWord = item;
    }
  }

  return `${mostFrequentWord}: (${highestCount} times)`;
};

const findMostUsesWord = (text, word) => {
  const lowerWord = word.toLowerCase();
  const mostUses = frequentWords(text);
  const result = mostUses[lowerWord];
  return result;
};
const sen = findMostUsesWord('mahdi , Mahdi, Hasan, hasan. Rifat', 'Mahdi');
console.log(sen);
