// 1
let sum = 0

for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        sum += i
    }

    if (sum > 100) {
        break
    }
}

console.log(sum)


// 2
let numbers = [5, 12, 18, 7, 25, 30, 9, 40]

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 30) {
        break
    }

    if (numbers[i] > 10) {
        console.log(numbers[i])
    }
}


// 3
let scores = [45, 67, 82, 91, 38, 75, 100, 55]

for (let i = 0; i < scores.length; i++) {
    if (scores[i] === 100) {
        break
    }

    if (scores[i] < 50) {
        console.log("Failed!")
    }

    if (scores[i] >= 90) {
        console.log("Excellent!")
    }
}


// 4
let correctCode = 2026

for (let i = 1; i <= 4; i++) {
    let code = Number(prompt("Enter code:"))

    if (code === correctCode) {
        console.log("Access Granted!")
        break
    }

    if (i === 4) {
        console.log("Access Denied!")
    }
}


// 5
let numbers2 = [12, 25, 8, 34, 17, 50, 9, 60]

let found = false

for (let i = 0; i < numbers2.length; i++) {
    if (numbers2[i] > 20 && numbers2[i] % 3 === 0) {
        console.log(numbers2[i])
        found = true
        break
    }
}

if (!found) {
    console.log("Not Found!")
}


// 6
let prices = [15, 25, 10, 40, 30, 50, 20]

let total = 0

for (let i = 0; i < prices.length; i++) {
    total += prices[i]

    if (total > 100) {
        break
    }
}

console.log(total)


// 7
let numbers3 = [8, 14, 21, 6, 35, 42, 11, 50]

let count = 0

for (let i = 0; i < numbers3.length; i++) {
    if (numbers3[i] % 2 === 0) {
        count++
    }

    if (numbers3[i] > 30 && numbers3[i] % 5 === 0) {
        break
    }
}

console.log(count)


// 8
for (let i = 1; i <= 5; i++) {
    let age = Number(prompt("Enter your age:"))

    if (age >= 18 && age <= 60) {
        console.log("Valid Age!")
        break
    } else {
        console.log("Invalid Age!")
    }

    if (i === 5) {
        console.log("Attempts Finished!")
    }
}













