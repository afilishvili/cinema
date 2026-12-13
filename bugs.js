
const discount = 5;
// TypeError: price იცვლება, ამიტომ const-ის ნაცვლად let უნდა იყოს
let price = 25;
price = price - discount;
// SyntaxError: აკლდა დამხურავი ` სიმბოლო
console.log(`Final price: ${price} GEL`);
console.log(`Discount: ${discount} GEL`);console.
seat = 7;
// SyntaxError: უკვე არსებულ let ცვლადს ხელახლა let-ით ვეღარ გამოვაცხადებთ
seat = 8;
// ReferenceError: JavaScript-ში დიდ და პატარა ასოებს მნიშვნელობა აქვს: Seat-ის ნაცვლად seat
console.log(seat);

