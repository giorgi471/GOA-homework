// 1
let numbers1 = [5, 10, 15, 20, 25]

numbers1.forEach(num => {
    console.log(num)
})


// 2
let numbers2 = [2, 4, 6, 8, 10]

numbers2.forEach(num => {
    console.log(num * 2)
})









// 3
let names1 = ["nika", "ana", "giorgi", "mariam"]

names1.forEach(name => {
    console.log(name.toUpperCase())
})








// 4
let prices1 = [100, 250, 400, 150, 300]

prices1.forEach(price => {
    console.log(price + 50)
})








// 5
let numbers3 = [12, 7, 24, 9, 16, 31, 40]

numbers3.forEach(num => {
    if (num % 2 === 0) {
        console.log(num)
    }
})




// 6
let scores1 = [95, 45, 78, 32, 88, 60]

scores1.forEach(score => {
    if (score >= 90) {
        console.log("Excellent")
    } else if (score >= 70) {
        console.log("Good")
    } else {
        console.log("Needs Improvement")
    }
})





// 7
let prices2 = [120, 450, 80, 600, 250]

prices2.forEach(price => {
    if (price > 300) {
        console.log("Expensive")
    } else {
        console.log("Cheap")
    }
})

// 8




let numbers4 = [2, 4, 6, 8, 10]

let newNumbers1 = numbers4.map(num => num * 2)

console.log(newNumbers1)





// 9
let numbers5 = [3, 5, 7, 9, 11]

let newNumbers2 = numbers5.map(num => num ** 2)

console.log(newNumbers2)






// 10
let names2 = ["nika", "ana", "giorgi", "luka"]

let newNames = names2.map(name => name.toUpperCase())

console.log(newNames)





// 11
let prices3 = [100, 200, 300, 400]

let newPrices1 = prices3.map(price => price + 100)

console.log(newPrices1)






// 12
let ages = [12, 15, 18, 20, 25]

let newAges = ages.map(age => age + 5)

console.log(newAges)




// 13
let scores2 = [95, 45, 78, 32, 88, 60]

let newScores1 = scores2.map(score => {
    if (score >= 90) {
        return "Excellent"
    } else if (score >= 70) {
        return "Good"
    } else {
        return "Bad"
    }
})

console.log(newScores1)




// 14
let numbers6 = ["10", "20", "30", "40", "50"]

let newNumbers3 = numbers6.map(num => Number(num))

console.log(newNumbers3)






// 15
let numbers7 = [12, 5, 24, 7, 18, 31, 40, 9]

let newNumbers4 = numbers7.map(num => num * 3)

let sum1 = 0

newNumbers4.forEach(num => {
    if (num % 2 === 0) {
        console.log("Even: " + num)
    } else {
        console.log("Odd: " + num)
    }

    sum1 += num
})

console.log("Sum: " + sum1)










// 16
let scores3 = [45, 90, 67, 32, 100, 78, 55, 88]

let newScores2 = scores3.map(score => score + 10)

let passed = 0
let failed = 0

newScores2.forEach(score => {
    if (score > 100) {
        console.log(100)
        passed++
    } else if (score >= 70) {
        console.log("Passed")
        passed++
    } else {
        console.log("Failed")
        failed++
    }
})

console.log("Passed students: " + passed)
console.log("Failed students: " + failed)










// 17
let prices4 = [120, 450, 80, 600, 250, 1000, 75, 350]

let newPrices2 = prices4.map(price => price * 1.2)

let expensive = 0
let medium = 0
let cheap = 0
let sum2 = 0

newPrices2.forEach(price => {
    if (price > 500) {
        console.log("Expensive")
        expensive++
    } else if (price >= 200) {
        console.log("Medium")
        medium++
    } else {
        console.log("Cheap")
        cheap++
    }

    sum2 += price
})

console.log("Expensive: " + expensive)
console.log("Medium: " + medium)
console.log("Cheap: " + cheap)
console.log("Total: " + sum2)






























