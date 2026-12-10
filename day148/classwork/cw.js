// 1)let products = [
//   "Laptop",
//   "Phone",
//   "Tablet",
//   "Headphones",
//   "Keyboard",
//   "Mouse",
//   "Monitor",
//   "Camera"
// ];


// შესასრულებელი დავალებები:
// 1. find()-ის გამოყენებით იპოვე პირველი პროდუქტი, რომლის სახელიც 6 სიმბოლოზე მეტია.
// 2. some()-ის გამოყენებით შეამოწმე, არსებობს თუ არა ისეთი პროდუქტი, რომელიც იეყწბა ასო H ზე.
// 3. every()-ის გამოყენებით შეამოწმე, ყველა პროდუქტის სახელი შეიცავს თუ არა მინიმუმ 5 ზე სიმბოლოს



// 1
let result1 = products.find(product => product.length > 6)
console.log(result1)



// 2
let result2 = products.some(product => product.startsWith("H"))
console.log(result2)



// 3
let result3 = products.every(product => product.length >= 5)
console.log(result3)



// 2)let scores = [
//   45, 82, 67, 95, 38,
//   100, 73, 55, 88, 29,
//   91, 64, 77
// ];


// შესასრულებელი დავალებები:
// 1. forEach() — გამოიტანე ყველა ქულა ცალ-ცალკე.
// 2. map() — შექმენი ახალი სია, სადაც ყველა ქულას დაემატება 5 ქულა.
// 3. filter() — შექმენი ახალი სია, სადაც მხოლოდ 70-ზე მაღალი ქულები იქნება.
// 4. findIndex() — იპოვე პირველი ქულის ინდექსი, რომელიც 50-ზე ნაკლებია.
// 5. find() — იპოვე პირველი ქულა, რომელიც 90-ზე მეტია.
// 6. some() — შეამოწმე, არსებობს თუ არა 100-იანი ქულა.
// 7. every() — შეამოწმე, ყველა ქულა არის თუ არა 20-ზე მეტი.



let scores = [45, 82, 67, 95, 38,100, 73, 55, 88, 29,91, 64, 77]

// 1
scores.forEach(score => { console.log(score)})


// 2
let newScores = scores.map(score => score + 5)
console.log(newScores)




// 3
let filteredScores = scores.filter(score => score > 70)
console.log(filteredScores)




// 4
let index = scores.findIndex(score => score < 50)
console.log(index)




// 5
let foundScore = scores.find(score => score > 90)
console.log(foundScore)




// 6
let has100 = scores.some(score => score === 100)
console.log(has100)



// 7
let allAbove20 = scores.every(score => score > 20)
console.log(allAbove20)
