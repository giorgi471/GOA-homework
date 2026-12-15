// 1

let phone = {
    brand: "Samsung",
    model: "S24",
    battery: 80,
    volume: 50,

    showInfo: function() {
        console.log(phone.brand)
        console.log(phone.model)
    },

    charge: function(amount) {
        phone.battery = phone.battery + amount
    },

    useBattery: function(amount) {
        phone.battery = phone.battery - amount
    },

    changeVolume: function(amount) {
        phone.volume = amount
    }
}

phone.showInfo()
phone.charge(10)
phone.useBattery(20)
phone.changeVolume(70)
console.log(phone)


// 2

let account = {
    owner: "Goga",
    balance: 1000,
    bankName: "TBC",

    showBalance: function() {
        console.log(account.balance)
    },

    deposit: function(amount) {
        account.balance = account.balance + amount
    },

    withdraw: function(amount) {
        account.balance = account.balance - amount
    },

    showOwner: function() {
        console.log(account.owner)
    }
}

account.showOwner()
account.showBalance()
account.deposit(500)
account.showBalance()
account.withdraw(200)
account.showBalance()


// 3

let character = {
    name: "Alex",
    health: 100,
    level: 5,
    experience: 200,

    introduce: function() {
        console.log(character.name)
        console.log(character.level)
    },

    takeDamage: function(amount) {
        character.health = character.health - amount
    },

    heal: function(amount) {
        character.health = character.health + amount
    },

    gainExperience: function(amount) {
        character.experience = character.experience + amount
    },

    showStats: function() {
        console.log(character.name)
        console.log(character.health)
        console.log(character.level)
        console.log(character.experience)
    }
}

character.introduce()
character.takeDamage(20)
character.heal(10)
character.gainExperience(50)
character.showStats()



// 4

let product = {
    name: "Laptop",
    price: 1500,
    quantity: 10,
    category: "Electronics",

    showProduct: function() {
        console.log(product.name)
        console.log(product.price)
        console.log(product.quantity)
        console.log(product.category)
    },

    increasePrice: function(amount) {
        product.price = product.price + amount
    },

    decreasePrice: function(amount) {
        product.price = product.price - amount
    },

    addStock: function(amount) {
        product.quantity = product.quantity + amount
    },

    sell: function(amount) {
        product.quantity = product.quantity - amount
    }
}

product.showProduct()
product.increasePrice(200)
product.decreasePrice(100)
product.addStock(5)
product.sell(3)
product.showProduct()


// 5

let car = {
    brand: "BMW",
    model: "M5",
    color: "Black",
    fuel: 50,
    kilometers: 10000,

    showInfo: function() {
        console.log(car.brand)
        console.log(car.model)
        console.log(car.color)
        console.log(car.fuel)
        console.log(car.kilometers)
    },

    drive: function(distance) {
        car.kilometers = car.kilometers + distance
    },

    refuel: function(amount) {
        car.fuel = car.fuel + amount
    },

    showFuel: function() {
        console.log(car.fuel)
    },

    paint: function(newColor) {
        car.color = newColor
    }
}

car.showInfo()
car.drive(100)
car.refuel(30)
car.showFuel()
car.paint("Red")
car.showInfo()


// 6



let student = {
    name: "Goga",
    age: 16,
    address: {
        city: "Tbilisi",
        street: "Rustaveli",
        number: 15
    },
    grades: {
        math: 95,
        english: 88,
        history: 76
    }
}

console.log(student.address.city)
console.log(student.grades.math)

student.address.city = "Batumi"
student.grades.english = 100
student.grades.physics = 90

delete student.address.street

student.address.country = "Georgia"

console.log(student)


// 7


let computer = {
    brand: "Asus",
    model: "ROG",
    specifications: {
        processor: "Intel i7",
        ram: 16,
        storage: 512
    },
    accessories: {
        keyboard: "RGB",
        mouse: "Logitech",
        headphones: "Sony"
    }
}

console.log(computer.specifications.processor)
console.log(computer.accessories.mouse)

computer.specifications.processor = "Intel i9"
computer.specifications.ram = 32
computer.specifications.gpu = "RTX 4070"

delete computer.accessories.headphones

computer.accessories.monitor = "Samsung"

console.log(computer)


// 8

let store = {
    name: "Tech Store",
    location: {
        city: "Batumi",
        country: "Georgia"
    },
    product: {
        name: "Laptop",
        price: 1500,
        details: {
            color: "Black",
            weight: 2,
            warranty: 2
        }
    }
}

console.log(store.location.city)
console.log(store.product.price)
console.log(store.product.details.color)

store.product.name = "Computer"
store.product.details.warranty = 3
store.product.details.brand = "Asus"

delete store.location.country

store.location.street = "Rustaveli"

console.log(store)


// 9

let car2 = {
    brand: "BMW",
    model: "M5",
    engine: {
        type: "V8",
        horsepower: 600,
        volume: 4.4
    },
    owner: {
        name: "Nika",
        age: 25,
        address: {
            city: "Tbilisi",
            street: "Chavchavadze"
        }
    }
}

console.log(car2.engine.type)
console.log(car2.owner.name)
console.log(car2.owner.address.city)

car2.engine.horsepower = 700
car2.owner.age = 30
car2.engine.fuelType = "Petrol"

delete car2.owner.address.street

car2.owner.address.country = "Georgia"

console.log(car2)


// 10)

let game = {
    title: "Adventure Game",
    player: {
        name: "Alex",
        stats: {
            health: 100,
            level: 5,
            experience: 250
        },
        inventory: {
            weapon: "Sword",
            armor: "Shield",
            coins: 500
        }
    },
    settings: {
        sound: true,
        difficulty: "Hard"
    }
}

console.log(game.player.name)
console.log(game.player.stats.health)
console.log(game.player.inventory.weapon)
console.log(game.settings.difficulty)

game.player.name = "Goga"
game.player.stats.experience = 500
game.player.inventory.weapon = "Bow"
game.player.inventory.potion = 5

delete game.settings.sound

game.player.stats.energy = 100
game.settings.language = "Georgian"
game.player.inventory.coins = 1000

console.log(game)








