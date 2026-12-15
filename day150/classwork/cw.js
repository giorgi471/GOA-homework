// 1)let user = {
//     firstName: "Goga",
//     lastName: "Chalauri",
//     age: 20,
//     city: "Tbilisi",
//     email: "goga@gmail.com",
//     balance: 1500,
//     isVerified: false,

//     "my name": "Goga Chalauri",
//     "favorite game": "Minecraft",
//     "home address": "Tbilisi, Georgia",
//     "phone number": "555123456"
// }


// დავალების პირობები:
// 1. გამოიტანეთ firstName და lastName dot notation-ის გამოყენებით.
// 2. გამოიტანეთ "my name" და "favorite game" bracket notation-ის გამოყენებით.
// 3. შეცვალეთ city მნიშვნელობა "Batumi"-თი.
// 4. შეცვალეთ "home address" მნიშვნელობა "Batumi, Georgia"-თი.
// 5. შეცვალეთ balance მნიშვნელობა 2500-ით.
// 6. შეცვალეთ "phone number" მნიშვნელობა "599987654"-ით.
// 7. დაამატეთ ახალი property country, მნიშვნელობით "Georgia".
// 8. დაამატეთ რთული key "favorite movie", მნიშვნელობით "Interstellar".
// 9. დაამატეთ რთული key "account type", მნიშვნელობით "Premium".
// 10. შეცვალეთ isVerified მნიშვნელობა true-ით.
// 11. წაშალეთ age property.
// 12. წაშალეთ "favorite game" property.
// 13. წაშალეთ "phone number" property.
// 14. შეცვალეთ "my name" მნიშვნელობა "Goga C."-ით.
// 15. საბოლოოდ გამოიტანეთ მთლიანად განახლებული user ობიექტი.



let user = {
    firstName: "Goga",
    lastName: "Chalauri",
    age: 20,
    city: "Tbilisi",
    email: "goga@gmail.com",
    balance: 1500,
    isVerified: false,

    "my name": "Goga Chalauri",
    "favorite game": "Minecraft",
    "home address": "Tbilisi, Georgia",
    "phone number": "555123456"
};


console.log(user.firstName)
console.log(user.lastName)


console.log(user["my name"])
console.log(user["favorite game"])


user.city = "Batumi"

// 4 home address-ის შეცვლა
user["home address"] = "Batumi, Georgia"

// 5 balance-ის შეცვლა
user.balance = 2500;

// 6 phone number-ის შეცვლა
user["phone number"] = "599987654"

// 7 ახალი property-ის დამატება
user.country = "Georgia"

// 8 რთული key-ის დამატება
user["favorite movie"] = "Interstellar"

// 9 რთული key-ის დამატება
user["account type"] = "Premium"

// 10 isVerified-ის შეცვლა
user.isVerified = true

// 11 age-ის წაშლა
delete user.age

// 12 favorite game-ის წაშლა
delete user["favorite game"]

// 13 phone number-ის წაშლა
delete user["phone number"]

// 14 my name-ის შეცვლა
user["my name"] = "Goga C."

// 15 მთლიანად განახლებული ობიექტის გამოტანა
console.log(user)





// 2)შექმენით ობიექტი student, რომელსაც ექნება შემდეგი Properties:
// - name — მოსწავლის სახელი
// - age — მოსწავლის ასაკი
// - grade — მოსწავლის კლასი
// - points — მოსწავლის ქულები
// ობიექტში შექმენით შემდეგი 3 მეთოდი:

// 1. introduce() — გამოიტანოს კონსოლში მოსწავლის სახელი და ასაკი.

// 2. showGrade() — გამოიტანოს კონსოლში მოსწავლის კლასი.

// გამოიძახეთ ორივე მეთოდი და ნახეთ შედეგი






let student = {
    name: "გიორგი",
    age: 16,
    grade: 11,
    points: 95,

    introduce: function() {
        console.log(student.name)
        console.log(student.age)
    },

    showGrade: function() {
        console.log(student.grade)
    }
}

student.introduce()
student.showGrade()





























