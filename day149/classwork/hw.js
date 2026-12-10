
// 1)შექმენით ობიექტი რომელშიცც შეინახავთ ჯამში 6 property თქვენი სურვილით მოიფიქრეთ,
//  ამ 6 property დან 3 უნდა იყო რთული key ით შექმნილი property , დანარჩენი 3 კი მარტივი 
//  , შეეცადეთ რომ key ებში შეინახოთ განსხვავებული ტიპის მოანცემები --> string boolean list number




let object = {
    name : "gio",
    age : 12,
    surname : "manjgaladze",
    "name#" :  "gio",
    "age#" : 12,
    "surname#" : "manjgaladze"
}







// 2)შექმენი ობიექტი სადაც შეინახავ ორ რთულ და ორ მარტივ ქის ,
//  შენი დავალებაა რომ მარტივი ქიები გამოიტანო dot notation ით რთული კი bracket notation ით
//   , ბოლოს გამოიტანეთ მთლიანი ობიექტიც„


let student = {
    name: "Giorgi",
    age: 16,
    "city": "Tbilisi",
  " street": "Rustaveli"
    
}


console.log(student.name)
console.log(student.age)


console.log(student["city"])
console.log(student["street"])

console.log(student)













