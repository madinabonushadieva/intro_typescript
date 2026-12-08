//1-top
let firstName: string = "Madina";
let age: number = 21;
let city: string = "Toshkent";
let isStudent: boolean = true;

console.log("Ism:", firstName);
console.log("Yosh:", age);
console.log("Shahar:", city);
console.log("Talabami:", isStudent);

//2-top
let num1: number = 24;
let num2: number = 6;

console.log("yigindi:", num1 + num2);
console.log("ayirma:", num1 - num2);
console.log("kopaytma:", num1 * num2);
console.log("bolinma:", num1 / num2);
//3-top
let languages: string[] = ["JavaScript", "TypeScript", "Python", "HTML", "CSS"];
console.log("Boshlangich royxat:", languages);
languages.push("C++")
console.log("Qoshilgandan keyin:", languages);
languages.pop()
console.log("OChirilgandan keyin:",languages);

//4-top
let checkAge: number = 19;

if (checkAge >= 18) {
    console.log(checkAge, "Voyaga yetgan");
} else {
    console.log(checkAge, "Voyaga yetmagan");
}

checkAge = 15;
if (checkAge >= 18) {
    console.log(checkAge, "Voyaga yetgan");
} else {
    console.log(checkAge, "Voyaga yetmagan");
}
//5-top
function add(a:number, b:number): number{
    return a + b;
}
console.log("Natija 1:", add(5, 10));
console.log("Natija 2:", add(20, 35));
console.log("Natija 3:", add(100, 250));
//6-top
let phone: { title: string; price: number; available: boolean } = {
    title: "iPhone 15",
    price: 11000000,
    available: true,
};
console.log("Telefon:", phone);
//7-top
//1: userAge ga number turi berilgan, lekin string ("18") yozilgan edi.
//2: userName string sifatida e'lon qilingan, keyin number (25) berilgan edi.
let userAge: number = 18;
let userName: string = "Sam";
userName = "Alex";
console.log("Tuzatilgan qiymatlar:", userName, userAge);
//8-top
let price: number = 15000;

function discount(price: number, percent: number): number {
    return price - (price * percent) / 100;
}
console.log("Chegirmali narx:", discount(price, 10));
//9-top
interface Product {
    name: string;
    price: number;
}

let products: Product[] = [
    { name: "Daftar", price: 8000 },
    { name: "Ruchka", price: 5000 },
    { name: "Kitob", price: 45000 },
];

let totalPrice: number = 0;
let mostExpensive: Product = products[0];

for (let i = 0; i < products.length; i++) {
    totalPrice += products[i].price;

    if (products[i].price > mostExpensive.price) {
        mostExpensive = products[i];
    }
}
console.log("Umumiy narx:", totalPrice, "so'm");
console.log("Eng qimmat mahsulot:", mostExpensive.name, "-", mostExpensive.price, "so'm");
