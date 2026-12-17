// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;



const bill = Number(billText);
const leftover = bill % friends;

// friend's shares

const share = (bill - leftover) / friends;
console.log(share);
console.log(leftover);

const isEvenFriends = friends % 2 === 0;
console.log(isEvenFriends);

const canPay = wallet >= share && bill > 0;
console.log(canPay);

// NaN - ს აჩვენებს, რადგან "ten" არის სიტყვა (string) და რიცხვად ვერ გადაკეთდება.

// Number("ten")

console.log(Number("ten"));