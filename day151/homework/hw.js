//N1
let student = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    city: "Tbilisi",
    grade: 10,
    average: 9.5,
    isActive: true,
    school: "Public School"
}

// 1
for (let key in student) {
    console.log(key, student[key])
}

// 2
for (let key in student) {
    if (typeof student[key] == "string") {
        console.log(student[key])
    }
}

// 3
for (let key in student) {
    if (typeof student[key] == "number") {
        console.log(student[key])
    }
}

// 4
let count = 0

for (let key in student) {
    if (typeof student[key] == "string") {
        count++
    }
}

console.log(count)

// 5
let max = 0

for (let key in student) {
    if (typeof student[key] == "number") {
        if (student[key] > max) {
            max = student[key]
        }
    }
}

console.log(max)

// 6
student.age = 18

// 7
student.hobby = "Programming"

// 8
delete student.school

console.log(student)


//N2
let player = {
    username: "Shadow",
    level: 15,
    health: 100,
    coins: 750,
    weapon: "Sword",
    isAlive: true,
    speed: 20,
    experience: 450
}

// 1
for (let key in player) {
    console.log(key, player[key])
}

// 2
for (let key in player) {
    if (typeof player[key] == "number") {
        console.log(player[key])
    }
}

// 3
let sum = 0

for (let key in player) {
    if (typeof player[key] == "number") {
        sum = sum + player[key]
    }
}

console.log(sum)

// 4
let min = Infinity

for (let key in player) {
    if (typeof player[key] == "number") {
        if (player[key] < min) {
            min = player[key]
        }
    }
}

console.log(min)

// 5
count = 0

for (let key in player) {
    if (typeof player[key] == "number") {
        count++
    }
}

console.log(count)

// 6
player.armor = "Diamond"

// 7
player.health = 80

// 8
delete player.weapon

console.log(player)



//N3
let restaurant = {
    name: "Food House",
    city: "Tbilisi",
    tables: 15,
    workers: 8,
    isOpen: true,
    rating: 4.8,
    phone: "555123456",
    dailyIncome: 2500,
    delivery: false
}

// 1
for (let key in restaurant) {
    console.log(key, restaurant[key])
}

// 2
for (let key in restaurant) {
    if (typeof restaurant[key] == "boolean") {
        console.log(restaurant[key])
    }
}

// 3
for (let key in restaurant) {
    if (typeof restaurant[key] == "number") {
        console.log(restaurant[key])
    }
}

// 4
sum = 0

for (let key in restaurant) {
    if (typeof restaurant[key] == "number") {
        sum = sum + restaurant[key]
    }
}

console.log(sum)

// 5
for (let key in restaurant) {
    if (typeof restaurant[key] == "number" && restaurant[key] > 10) {
        console.log(restaurant[key])
    }
}

// 6
count = 0

for (let key in restaurant) {
    if (typeof restaurant[key] == "boolean") {
        count++
    }
}

console.log(count)

// 7
restaurant.country = "Georgia"

// 8
restaurant.dailyIncome = 3500

// 9
delete restaurant.phone

console.log(restaurant)


//N4
let data = {
    name: "Goga",
    age: 17,
    city: "Tbilisi",
    score1: 85,
    score2: 95,
    score3: 70,
    isStudent: true,
    isWorking: false,
    hobby: "Programming",
    experience: 2
}

// 1
for (let key in data) {
    console.log(key, data[key])
}

// 2
let stringCount = 0
let numberCount = 0
let booleanCount = 0

for (let key in data) {
    if (typeof data[key] == "string") {
        stringCount++
    }

    if (typeof data[key] == "number") {
        numberCount++
    }

    if (typeof data[key] == "boolean") {
        booleanCount++
    }
}

console.log(stringCount)
console.log(numberCount)
console.log(booleanCount)

// 3
sum = 0

for (let key in data) {
    if (typeof data[key] == "number") {
        sum = sum + data[key]
    }
}

console.log(sum)

// 4
max = -Infinity

for (let key in data) {
    if (typeof data[key] == "number") {
        if (data[key] > max) {
            max = data[key]
        }
    }
}

console.log(max)

// 5
min = Infinity

for (let key in data) {
    if (typeof data[key] == "number") {
        if (data[key] < min) {
            min = data[key]
        }
    }
}

console.log(min)

// 6
for (let key in data) {
    if (data[key] > 80) {
        console.log(key, data[key])
    }
}

// 7
data.country = "Georgia"

// 8
data.score2 = 100

// 9
delete data.isWorking

// 10
console.log(data)


//N5
let school = {
    name: "Future School",
    city: "Tbilisi",
    studentCount: 850,
    teacherCount: 45,
    room1: 25,
    room2: 30,
    room3: 28,
    isOpen: true,
    director: "Giorgi",
    schoolAge: 15
}

// 1
for (let key in school) {
    console.log(key, school[key])
}

// 2
for (let key in school) {
    if (key.endsWith("Count")) {
        console.log(key, school[key])
    }
}

// 3
for (let key in school) {
    if (key.includes("room")) {
        console.log(key, school[key])
    }
}

// 4
for (let key in school) {
    if (typeof school[key] == "number") {
        console.log(key, school[key])
    }
}

// 5
for (let key in school) {
    if (key.includes("o")) {
        console.log(key, school[key])
    }
}

// 6
count = 0

for (let key in school) {
    if (key.startsWith("s")) {
        count++
    }
}

console.log(count)

// 7
sum = 0

for (let key in school) {
    if (key.startsWith("room")) {
        sum = sum + school[key]
    }
}

console.log(sum)



//N6
let shop = {
    name: "Tech World",
    city: "Batumi",
    phone: "555123456",
    laptopPrice: 2500,
    phonePrice: 1800,
    mousePrice: 100,
    keyboardPrice: 200,
    isOpen: true,
    owner: "Nika",
    workers: 12
}

// 1
for (let key in shop) {
    console.log(key, shop[key])
}

// 2
for (let key in shop) {
    if (key.includes("Price")) {
        console.log(key, shop[key])
    }
}

// 3
for (let key in shop) {
    if (key.endsWith("Price") && shop[key] > 500) {
        console.log(key, shop[key])
    }
}

// 4
for (let key in shop) {
    if (key.includes("o")) {
        console.log(key, shop[key])
    }
}

// 5
count = 0

for (let key in shop) {
    if (typeof shop[key] == "string") {
        count++
    }
}

console.log(count)

// 6
sum = 0

for (let key in shop) {
    if (key.endsWith("Price")) {
        sum = sum + shop[key]
    }
}

console.log(sum)

// 7
shop.monitorPrice = 900

// 8
shop.mousePrice = 150

console.log(shop)




//N7


player = {
    username: "Shadow",
    level: 25,
    health: 100,
    maxHealth: 150,
    coins: 500,
    weapon: "Sword",
    weaponLevel: 5,
    isAlive: true,
    armor: "Diamond",
    armorLevel: 8,
    speed: 20
}

// 1
for (let key in player) {
    console.log(key, player[key])
}

// 2
for (let key in player) {
    if (key.includes("Level")) {
        console.log(key, player[key])
    }
}

// 3
for (let key in player) {
    if (key.startsWith("w")) {
        console.log(key, player[key])
    }
}

// 4
for (let key in player) {
    if (key.includes("Health") && typeof player[key] == "number") {
        console.log(player[key])
    }
}

// 5
count = 0

for (let key in player) {
    if (key.endsWith("Level")) {
        count++
    }
}

console.log(count)

// 6
sum = 0

for (let key in player) {
    if (key.includes("Level") && typeof player[key] == "number") {
        sum = sum + player[key]
    }
}

console.log(sum)

// 7
for (let key in player) {
    if (typeof player[key] == "boolean") {
        console.log(key, player[key])
    }
}

// 8
player.damage = 75

// 9
delete player.armor

console.log(player)

//N8
data = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 17,
    score1: 85,
    score2: 95,
    score3: 65,
    exam1: 90,
    exam2: 75,
    isStudent: true,
    isWorking: false,
    city: "Tbilisi",
    courseName: "JavaScript",
    coursePrice: 500,
    courseDuration: 6
}

// 1
for (let key in data) {
    console.log(key, data[key])
}

// 2
for (let key in data) {
    if (key.includes("score")) {
        console.log(key, data[key])
    }
}

// 3
for (let key in data) {
    if (key.includes("exam")) {
        console.log(key, data[key])
    }
}

// 4
let scoreSum = 0

for (let key in data) {
    if (key.startsWith("score")) {
        scoreSum = scoreSum + data[key]
    }
}

console.log(scoreSum)

// 5
let examSum = 0

for (let key in data) {
    if (key.startsWith("exam")) {
        examSum = examSum + data[key]
    }
}

console.log(examSum)

// 6
for (let key in data) {
    if (key.endsWith("Name")) {
        console.log(key, data[key])
    }
}

// 7
for (let key in data) {
    if (typeof data[key] == "string" && key.includes("c")) {
        console.log(key, data[key])
    }
}

// 8
count = 0

for (let key in data) {
    if (typeof data[key] == "number") {
        count++
    }
}

console.log(count)

// 9
let sCount = 0

for (let key in data) {
    if (key.includes("s")) {
        sCount++
    }
}

console.log(sCount)

// 10
data.country = "Georgia"

// 11
data.coursePrice = 700

// 12
delete data.isWorking

console.log(data)































