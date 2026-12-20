
let customerName = prompt("Enter customer name");

let purchaseAmount = Number(prompt("Enter purchase amount"));

let isPremiumMember = confirm("Are you a premium member?");

let discountAmount = 0;

let finalPayableAmount = 0;


let name = "Shopping Store";     
let price = 2500;                  
let membership = true;             
let emptyValue = null;              
let undefinedValue;                

let customer = {
    name: customerName,
    amount: purchaseAmount
};                                  

let items = ["Shirt", "Shoes", "Bag"];


console.log(typeof name);
console.log(typeof price);
console.log(typeof membership);
console.log(emptyValue);
console.log(undefinedValue);
console.log(customer);
console.log(items);


let eligible = purchaseAmount >= 2000;


let premiumEligible = isPremiumMember && eligible;


let discountRate = purchaseAmount >= 2000
    ? (isPremiumMember ? 0.20 : 0.10)
    : 0;


discountAmount = purchaseAmount * discountRate;


finalPayableAmount = purchaseAmount;

finalPayableAmount -= discountAmount;


let membershipStatus = isPremiumMember
    ? "Premium Member"
    : "Regular Member";

alert(
    "SHOPPING BILL SUMMARY\n\n" +
    "Customer Name: " + customerName + "\n" +
    "Purchase Amount: Rs. " + purchaseAmount + "\n" +
    "Membership: " + membershipStatus + "\n" +
    "Discount Received: Rs. " + discountAmount + "\n" +
    "Final Payable Amount: Rs. " + finalPayableAmount
);