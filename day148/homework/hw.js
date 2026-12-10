// 1

let products = ["Laptop", "Phone", "Tablet", "Headphones", "Monitor", "Keyboard", "Mouse", "Smartwatch"]
let prices = [2500, 1200, 800, 150, 900, 100, 50, 300]
let quantities = [5, 12, 3, 20, 0, 15, 30, 8]


products.forEach((product, index) => {
    console.log(product, prices[index], quantities[index])
})


let newPrices = prices.map(price => price + price * 15 / 100)
console.log(newPrices)


let expensive = products.filter((product, index) => prices[index] > 500)
console.log(expensive)




let many = products.filter((product, index) => quantities[index] > 5)
console.log(many)



let found = products.find((product, index) => prices[index] > 1000)
console.log(found)


console.log(quantities.findIndex(quantity => quantity === 0))



console.log(prices.some(price => price > 2000))


console.log(quantities.every(quantity => quantity > 0))



// 2

let students = ["Goga", "Nika", "Saba", "Dachi", "Ana", "Luka", "Mariam", "Giorgi"]
let scores = [95, 67, 42, 88, 100, 55, 73, 35]
let attendance = [90, 75, 60, 95, 100, 80, 85, 50]


students.forEach((student, index) => {
    console.log(student, scores[index], attendance[index])
})


let bonus = scores.map(score => score + 5)
console.log(bonus)



console.log(students.filter((student, index) => scores[index] > 70))



console.log(students.filter((student, index) => attendance[index] > 80))



console.log(students.find((student, index) => scores[index] > 90))



console.log(scores.findIndex(score => score < 50))


console.log(scores.some(score => score === 100))



console.log(scores.every(score => score > 50))


console.log(attendance.every(item => item > 60))


// 3

let movies = ["Interstellar", "Inception", "Avatar", "Titanic", "Joker", "Gladiator", "Coco", "Batman"]
let moviePrices = [25, 20, 30, 15, 18, 22, 12, 28]
let seats = [0, 12, 5, 20, 8, 3, 15, 0]
let ratings = [9.2, 8.8, 7.9, 7.5, 8.4, 8.6, 8.1, 9.0]



movies.forEach((movie, index) => {
    console.log(movie, moviePrices[index], seats[index], ratings[index])
})



let newMoviePrices = moviePrices.map(price => price + price * 20 / 100)
console.log(newMoviePrices)



console.log(movies.filter((movie, index) => ratings[index] > 8.5))


console.log(movies.filter((movie, index) => seats[index] > 5))


console.log(movies.find((movie, index) => moviePrices[index] < 20))



console.log(seats.findIndex(seat => seat === 0))


console.log(ratings.some(rating => rating > 9))


console.log(moviePrices.every(price => price > 10))


console.log(seats.every(seat => seat > 0))


// 4

let teams = ["Real Madrid", "Barcelona", "Manchester City", "Liverpool", "Arsenal", "Bayern", "PSG", "Inter"]
let points = [75, 68, 82, 70, 65, 77, 60, 73]
let goals = [60, 55, 72, 58, 49, 63, 52, 57]
let wins = [24, 21, 26, 22, 20, 23, 18, 22]


teams.forEach((team, index) => {
    console.log(team, points[index], goals[index], wins[index])
})


let bonusPoints = points.map(point => point + 3)
console.log(bonusPoints)




console.log(teams.filter((team, index) => points[index] > 70))


console.log(teams.filter((team, index) => goals[index] > 60))


console.log(teams.find((team, index) => points[index] > 75))


console.log(points.findIndex(point => point === 60))


console.log(wins.some(win => win > 25))


console.log(goals.every(goal => goal > 50))


console.log(wins.every(win => win >= 18))


// 5

let games = ["Minecraft", "GTA VI", "Fortnite", "FIFA", "Valorant", "Roblox", "Cyberpunk", "The Witcher"]
let gamePrices = [30, 40, 0, 50, 0, 0, 60, 45]
let gameRatings = [9.0, 9.5, 8.2, 7.8, 8.7, 7.5, 8.9, 9.3]
let downloads = [1000, 950, 2000, 800, 1500, 3000, 600, 750]


games.forEach((game, index) => {
    console.log(game, gamePrices[index], gameRatings[index], downloads[index])
})


let newRatings = gameRatings.map(rating => rating + 0.5)
console.log(newRatings)



console.log(games.filter((game, index) => gameRatings[index] > 8.5))


console.log(games.filter((game, index) => gamePrices[index] === 0))


console.log(games.filter((game, index) => downloads[index] > 1000))


console.log(games.find((game, index) => gameRatings[index] > 9))



console.log(gamePrices.findIndex(price => price === 0))

console.log(downloads.some(download => download > 2500))

console.log(gameRatings.every(rating => rating > 7))


console.log(downloads.every(download => download > 500))

























