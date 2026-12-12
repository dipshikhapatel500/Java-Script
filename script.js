
// function showWelcome(name) {
//     alert("Welcome," + name);
// }
// function user_input(msg) {
//     const name = prompt(msg);
//     if (name === null || name.trim() === "") {
//         showWelcome("pls enter your valid name");

//     }
//     showWelcome(name);

// }

// excercise-2
// function showChoice(choice){
//     if (user_choice === true) {
//         alert("You chose to continue.");
//     } else {
//         alert("You cancelled.");
//     }
// }
//     function user_input(msg) {
//     const choice = confirm(msg);
//     showChoice(choice);
// }

// excercise-3
// function shopping_cart(){
//     let quantity =1;
//     quantity++;
//     console.log(quantity);
// }

// excercise-4
// function fixed_tax_rate(price){
//     const taxRate=0.05;
//     const tax=price*taxRate;
//     console.log(tax);
// }
// exercise-6

// function getStringLength(text){
//     return text.length;
// }
// const result=getStringLength("Dipshikha");
// console.log(result);

// exercise-7
// function cleanName(name){
//     return name.trim()
// }
// const customer_name=("     dip   seak      ");
// const result = cleanName(customer_name);
// console.log(result);

// exercise-8
// function isValidEmailText(email){
//     return email.includes("@") && email.endsWith(".com");
// }

// excercise-9
// function getProductPrefix(code){
//     return code.slice(0,3);
// }
// const Product_code= 'MOB-2048';
// const result= getProductPrefix(Product_code);
// console.log(result);

// excercise -10
// function containsKeyword(productName, keyword){
//     return productName.toLowerCase().includes(keyword.toLowerCase());

// }
// const result=containsKeyword("Wireless Mouse","mouse");
// console.log(result);

// EX-11
// function replaceWord(message, oldWord, newWord){
//     return message.replace(oldWord,newWord);
// }
// const result=replaceWord("i like tea","tea","coffee");
// console.log(result);

// EX-12 FUNCTIONS

// EX-15
// function calculateTotal(price, quantity){
//     return price*quantity;
// }
// const result = calculateTotal(250,3);
// console.log(result);

// EX-16 Arithmetic
// Simple calculator
// function add(a,b){
//     return a+b;
// }
// function subtract(a, b){
//     return a-b;
// }
// function multiply(a, b){
//     return a*b;
// }
// function divide(a,b){
//     if(b==0){
//         return "cant divide";
//     }
//     return a/b;
// }
// const n1=Number(prompt("enter ur 1st no"));
// const n2=Number(prompt("enter ur 2nd no"));
// console.log(add(n1,n2));
// console.log(subtract(n1,n2));
// console.log(multiply(n1,n2));
// console.log(divide(n1,n2));


// ex-17
// function isNumber(value){
//     if(value==null || value.trim()==""){
//         return false;
//     }
//     const number=Number(value);
//     return !Number.isNaN(number);
// }
// const input=prompt("enter a no");
// if (isNumber(input)){
//     console.log(`${Number(input)} is a valid number`);
// } else{
//     console.log("pls enter a valid no")
// }

// EX-18 (Check even or odd)
// function isEven(number) {
//     return number %2===0;   
// }
// console.log(isEven(8));
// console.log(isEven(7));

// // EX-18 (Check even or odd)
// function isEven(number) {
//     return number %2==0;   
// }
// console.log(isEven(8));
// console.log(isEven(7));

// EX_19 Check positive, negative or zero
// function checkNumberSign(number){
//     if(number>0){
//         return 'positive';
//     } else if (number<0){
//         return "negative";
//     } else{
//         return "ZERO";
//     }
// }
// console.log(checkNumberSign(-5)); //for testing value
// console.log(checkNumberSign(0));

// EX-20 Find the remainder
// function getRemainder(a, b){
//     if(b===0){
//         return "cannot divide by zero";
//     }
//     return a%b;
// }
// console.log(getRemainder(10, 3)); // for testing value
// console.log(getRemainder(3,2 ));

// EX-21 Square and cube
function getSquare(number){
    return number**2;
}
function getCube(number){
    return number**3;
}
// Exercise 22 – Swap two values
function swapValues(p, a){
    const s=p;
    p=a;
    a=s;
    return [p,a];
}
