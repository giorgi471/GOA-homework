// 1
let numbers = [12, 45, 8, 23, 67, 90, 34, 15, 52, 100]

let filtered = numbers.filter(num => num > 30)
console.log(filtered)

let mapped = numbers.map(num => num * 3)
console.log(mapped)

numbers.forEach(num => console.log(num, num % 2 === 0 ? "Even" : "Odd"))

console.log(numbers.findIndex(num => num === 67))





// 2
let prices = [120, 450, 80, 900, 250, 1500, 60, 700]

let filteredPrices = prices.filter(price => price > 200)
console.log(filteredPrices)

let mappedPrices = prices.map(price => price + 50)
console.log(mappedPrices)

prices.forEach(price => console.log(price, price > 500 ? "Expensive" : "Cheap"))

console.log(prices.findIndex(price => price === 900))










// 3
let scores = [45, 90, 67, 32, 100, 78, 55, 88, 20]

let filteredScores = scores.filter(score => score > 60)
console.log(filteredScores)

let mappedScores = scores.map(score => score + 10)
console.log(mappedScores)

scores.forEach(score => console.log(score, score >= 50 ? "Passed" : "Failed"))

console.log(scores.findIndex(score => score === 100))





// 4
let numbers4 = [3, 7, 12, 18, 21, 25, 30, 35, 40, 50]

let filtered4 = numbers4.filter(num => num % 5 === 0)
console.log(filtered4)

let mapped4 = filtered4.map(num => num ** 2)
console.log(mapped4)

numbers4.forEach(num => console.log(num * 3))

console.log(numbers4.findIndex(num => num > 20))









// 5
let names = ["Giorgi", "Ana", "Nika", "Alexander", "Mariam", "Luka", "Gabrieli"]

let filteredNames = names.filter(name => name.length > 5)
console.log(filteredNames)

let mappedNames = names.map(name => name.toUpperCase())
console.log(mappedNames)

names.forEach(name => console.log(name, name.length))

console.log(names.findIndex(name => name === "Mariam"))










// 6
let numbers6 = [14, 25, 36, 47, 58, 69, 72, 83, 94, 105]

let filtered6 = numbers6.filter(num => num % 2 === 0)

let mapped6 = filtered6.map(num => num * 2)

let final6 = mapped6.filter(num => num > 100)

final6.forEach(num => console.log(num))

console.log(numbers6.findIndex(num => num > 70))









// 7
let numbers7 = [15, 28, 33, 42, 56, 67, 72, 85, 94, 105, 120, 135]

let filtered7 = numbers7.filter(num => num % 3 === 0 || num % 5 === 0)

let mapped7 = filtered7.map(num => num * 4)

let final7 = mapped7.filter(num => num > 100)

final7.forEach(num => console.log(num))

console.log(numbers7.findIndex(num => num > 100))




// 8
let names8 = ["Giorgi", "Ana", "Alexander", "Nika", "Mariam", "Luka", "Gabrieli", "Dato", "Sandro", "Elene"]

let filtered8 = names8.filter(name => name.length > 5)

let mapped8 = filtered8.map(name => name.toUpperCase())

let final8 = mapped8.filter(name => name.startsWith("A"))

final8.forEach(name => console.log(name, name.length))

console.log(names8.findIndex(name => name.length < 4))


 

// 9
let firstGroup = [12, 45, 67, 80, 23]
let secondGroup = [90, 34, 56, 100, 15]

let combined = firstGroup.concat(secondGroup)

let filtered9 = combined.filter(num => num > 40)

let mapped9 = filtered9.map(num => num * 3)

let final9 = mapped9.filter(num => num < 150)

final9.forEach(num => console.log(num))

console.log(combined.findIndex(num => num > 50))





// 10
let numbers10 = [17, 24, 35, 42, 51, 68, 73, 84, 95, 102, 115, 126, 139, 150]

let filtered10 = numbers10.filter(num => num % 2 === 0 || num % 3 === 0)

let mapped10 = filtered10.map(num => num ** 2)

let filteredAgain10 = mapped10.filter(num => num > 1000)

let mappedAgain10 = filteredAgain10.map(num => num - 500)

let final10 = mappedAgain10.filter(num => num % 2 === 0)

final10.forEach(num => console.log(num))

console.log(numbers10.findIndex(num => num > 100))










// 11
let numbers11 = [12, 25, 8, 40, 15, 30]

let sum11 = numbers11.reduce((acc, num) => acc + num, 0)

console.log(sum11)


// 12
let numbers12 = [12, 7, 25, 40, 33, 18, 9, 50]

let sum12 = numbers12.reduce((acc, num) => {
    return num % 2 === 0 ? acc + num : acc
}, 0)

console.log(sum12)







// 13
let names13 = ["Giorgi", "Ana", "Nika", "Mariam", "Luka"]

let sum13 = names13.reduce((acc, name) => acc + name.length, 0)

console.log(sum13)


// 14
let numbers14 = [15, -8, 23, -12, 40, -5, 30, -20]

let positiveSum = numbers14.reduce((acc, num) => {
    return num > 0 ? acc + num : acc
}, 0)

let negativeSum = numbers14.reduce((acc, num) => {
    return num < 0 ? acc + num : acc
}, 0)

console.log(positiveSum)
console.log(negativeSum)








// 15
let numbers15 = [12, 45, 8, 67, 90, 23, 56, 100, 34, 75]

let sum15 = numbers15.reduce((acc, num) => acc + num, 0)
console.log(sum15)

let evenSum = numbers15.reduce((acc, num) => {
    return num % 2 === 0 ? acc + num : acc
}, 0)
console.log(evenSum)

let oddSum = numbers15.reduce((acc, num) => {
    return num % 2 !== 0 ? acc + num : acc
}, 0)
console.log(oddSum)

let greaterSum = numbers15.reduce((acc, num) => {
    return num > 50 ? acc + num : acc
}, 0)
console.log(greaterSum)

let average = sum15 / numbers15.length
console.log(average)





























