
// 1)შექმენით ობიექტი user, რომელსაც ექნება შემდეგი მონაცემები:
// - სახელი — "Goga"
// - გვარი — "Chalauri"
// - ასაკი — 21
// - ქალაქი — "Tbilisi"
// - მომხმარებლის სახელი — "goga123"
// - ელფოსტა — "goga@gmail.com"
// - არის თუ არა აქტიური — true
// დავალება:
// 1. ყველა მარტივი Key-ის მნიშვნელობა გამოიტანეთ Dot Notation-ით.
// 2. ყველა რთული Key-ის მნიშვნელობა გამოიტანეთ Bracket Notation-ით.
// 3. იგივე ობიექტიდან გამოიტანეთ ასაკი და ქალაქი Bracket Notation-ის გამოყენებით.




// 1)
let user = {
    name: "Goga",
    surname: "Chalauri",
    age: 21,
    city: "Tbilisi",
    "user name": "goga123",
    email: "goga@gmail.com",
    "is active": true
}

console.log(user.name)
console.log(user.surname)
console.log(user.age)
console.log(user.city)
console.log(user.email)
console.log(user["user name"])
console.log(user["is active"])
console.log(user["age"])
console.log(user["city"])

// 2)შექმენით ობიექტი school, რომელსაც ექნება:
// - name
// - address
// - "school name"
// - "school address"
// - students
// - "students count"
// - "is private"
// - "contact number"
// მიანიჭეთ თითოეულ Key-ს შესაბამისი მნიშვნელობა.

// დავალება:
// 1. გამოიტანეთ სკოლის სახელი.
// 2. გამოიტანეთ სკოლის მისამართი.
// 3. გამოიტანეთ მოსწავლეების რაოდენობა.
// 4. გამოიტანეთ არის თუ არა სკოლა კერძო.
// 5. გამოიტანეთ საკონტაქტო ნომერი.
// გამოიყენეთ ორივე ტიპის წვდომა — Dot და Bracket Notation.

// // 2)
let school = {
    name: "თბილისის სკოლა",
    address: "თბილისი",
    "school name": "თბილისის სკოლა",
    "school address": "რუსთაველის ქუჩა",
    students: 500,
    "students count": 500,
    "is private": true,
    "contact number": "555123456"
}

console.log(school.name)
console.log(school.address)
console.log(school["students count"])
console.log(school["is private"])
console.log(school["contact number"])

// 3)შექმენით ობიექტი computer, რომელსაც ექნება შემდეგი Key-ები:
// - brand
// - model
// - "processor name"
// - "RAM capacity"
// - "storage size"
// - price
// - "is gaming"
// - "screen size"
// - color
// დავალება:
// 1. გამოიტანეთ კომპიუტერის ბრენდი და მოდელი.
// 2. გამოიტანეთ პროცესორის სახელი.
// 3. გამოიტანეთ RAM-ის მოცულობა.
// 4. გამოიტანეთ მეხსიერების მოცულობა.
// 5. გამოიტანეთ კომპიუტერის ფასი.
// 6. გამოიტანეთ არის თუ არა Gaming კომპიუტერი.
// 7. ყველა მნიშვნელობა გამოიტანეთ შესაბამისი Notation-ის გამოყენებით.


// 3)
let computer = {
    brand: "Asus",
    model: "TUF Gaming",
    "processor name": "Intel Core i7",
    "RAM capacity": 16,
    "storage size": 512,
    price: 2500,
    "is gaming": true,
    "screen size": 15.6,
    color: "Black"
}

console.log(computer.brand)
console.log(computer.model)
console.log(computer["processor name"])
console.log(computer["RAM capacity"])
console.log(computer["storage size"])
console.log(computer.price)
console.log(computer["is gaming"])
console.log(computer["screen size"])
console.log(computer.color)

// 4)შექმენით ობიექტი profile.

// ობიექტს უნდა ჰქონდეს მინიმუმ 12 Key:
// - 6 მარტივი Key.
// - 6 რთული Key.
// გამოიყენეთ შემდეგი მონაცემები:
// - სახელი და გვარი
// - ასაკი
// - ქალაქი
// - მეგობრების რაოდენობა
// - გამომწერების რაოდენობა
// - "profile name"
// - "profile picture"
// - "account type"
// - "is verified"
// - "last active"
// - "total posts"
// - "email address"
// დავალება:

// გამოიტანეთ ყველა მნიშვნელობა console.log()-ის გამოყენებით.

// მარტივი Key-ებისთვის გამოიყენეთ Dot Notation, რთული Key-ებისთვის კი Bracket Notation.


// 4)
let profile = {
    name: "Goga",
    surname: "Chalauri",
    age: 17,
    city: "Tbilisi",
    friends: 150,
    followers: 500,
    "profile name": "goga123",
    "profile picture": "photo.jpg",
    "account type": "Personal",
    "is verified": false,
    "last active": "Today",
    "total posts": 25,
    "email address": "goga@gmail.com"
}

console.log(profile.name)
console.log(profile.surname)
console.log(profile.age)
console.log(profile.city)
console.log(profile.friends)
console.log(profile.followers)
console.log(profile["profile name"])
console.log(profile["profile picture"])
console.log(profile["account type"])
console.log(profile["is verified"])
console.log(profile["last active"])
console.log(profile["total posts"])
console.log(profile["email address"])

// 5)შექმენით ობიექტი product, რომელსაც ექნება:
// - id
// - name
// - category
// - price
// - color
// - "product name"
// - "product category"
// - "old price"
// - "new price"
// - "discount percent"
// - "in stock"
// - "product code"
// დავალება:
// 1. შექმენით ობიექტი ყველა მოცემული Key-ით.
// 2. გამოიტანეთ ყველა მარტივი Key-ის მნიშვნელობა Dot Notation-ით.
// 3. გამოიტანეთ ყველა რთული Key-ის მნიშვნელობა Bracket Notation-ით.
// 4. ცალკე გამოიტანეთ პროდუქტის ძველი და ახალი ფასი.



// 5)
let product = {
    id: 1,
    name: "Phone",
    category: "Electronics",
    price: 1500,
    color: "Black",
    "product name": "Samsung",
    "product category": "Mobile",
    "old price": 1800,
    "new price": 1500,
    "discount percent": 15,
    "in stock": true,
    "product code": "SAM123"
}

console.log(product.id)
console.log(product.name)
console.log(product.category)
console.log(product.price)
console.log(product.color)
console.log(product["product name"])
console.log(product["product category"])
console.log(product["old price"])
console.log(product["new price"])
console.log(product["discount percent"])
console.log(product["in stock"])
console.log(product["product code"])

// 6)შექმენით ობიექტი car, რომელსაც ექნება მინიმუმ 15 განსხვავებული Key.

// პირობები:
// - გამოიყენეთ მინიმუმ 7 მარტივი Key.
// - გამოიყენეთ მინიმუმ 8 რთული Key.
// - მნიშვნელობებად გამოიყენეთ String, Number და Boolean ტიპები.
// - ყველა Key-ს მიანიჭეთ შესაბამისი მნიშვნელობა.
// დავალება:
// 1. გამოიტანეთ ავტომობილის ბრენდი, მოდელი და გამოშვების წელი.
// 2. გამოიტანეთ ძრავის მოცულობა.
// 3. გამოიტანეთ საწვავის ტიპი.
// 4. გამოიტანეთ ავტომობილის ფასი.
// 5. გამოიტანეთ არის თუ არა ავტომობილი ავტომატური გადაცემათა კოლოფით.
// 6. გამოიტანეთ მანქანის ფერი.
// 7. გამოიტანეთ ყველა დარჩენილი მონაცემიც.



// 6)
let car = {
    brand: "BMW",
    model: "M5",
    year: 2020,
    price: 50000,
    color: "Black",
    speed: 250,
    doors: 4,
    "engine size": 4.4,
    "fuel type": "Petrol",
    "is automatic": true,
    "car color": "Black",
    "car number": "AA123BB",
    "has sunroof": true,
    "number of seats": 5,
    "is electric": false
}


console.log(car.brand)
console.log(car.model)
console.log(car.year)
console.log(car.price)
console.log(car.color)
console.log(car.speed)
console.log(car.doors)
console.log(car["engine size"])
console.log(car["fuel type"])
console.log(car["is automatic"])
console.log(car["car color"])
console.log(car["car number"])
console.log(car["has sunroof"])
console.log(car["number of seats"])
console.log(car["is electric"])





























