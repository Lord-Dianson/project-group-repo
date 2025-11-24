//fibonacci using a for loop
/*
let num1 = 0;
let num2 = 1;
console.log(num1);
console.log(num2);

for(let i=0;i<=18;i++){
let newNum = num1 + num2;
console.log(newNum);
num1 = num2;
num2 = newNum;
}

*/


//fibonacci using recursion
console.log(0);
console.log(1);
let iterator = 0;
const fibonacci = (num1, num2) => {

    if (iterator > 18) return;
    let newNum = num1 + num2;
    console.log(newNum);
    iterator++;
    fibonacci(num2, newNum);
}

fibonacci(0, 1);