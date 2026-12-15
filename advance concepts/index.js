// Memoization in js?
// Memoization is a JavaScript optimization technique that speeds up code by
//  caching the results of expensive function calls
//  and returning the stored result whenever the same inputs occur again


// 1. Our "notebook" to store answers
const cache = {};

function addTen(num) {
  // 2. Check if we already solved this number
  if (num in cache) {
    console.log("Found in notebook! No math needed.");
    return cache[num];
  }

  // 3. If not, do the math and save it in the notebook
  console.log("Doing the math for the first time...");
  const result = num + 10;
  cache[num] = result; 

  return result;
}

// Let's test it!
console.log(addTen(5)); // Output: "Doing the math for the first time..." -> 15
console.log(addTen(5)); // Output: "Found in notebook! No math needed." -> 15
console.log(addTen(8)); // Output: "Doing the math for the first time..." -> 18
console.log(addTen(5)); // Output: "Found in notebook! No math needed." -> 15



