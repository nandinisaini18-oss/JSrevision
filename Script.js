// wap to check if a number is even or odd
// let a = prompt("enter a number")
// console.log(a);
// if(a%2 == 0){
//     console.log("even number")
// }
// else{
//     console.log("odd number")
// }


//swap two variables without using a third variable
// let x = 2;
// let y = 5;
// [x,y] = [y,x]
// console.log(x,y);


//find the largest anong three numbers using if else
// let a = 10;
// let b = 12;
// let c = 8;
// if(a>=b && a>=c){
//     console.log("a");
// }
// else if(b>=a && b>=c){
//     console.log("b");
// }
// else{
//    console.log("c");
// }


//reverse a string
// let str = "nandini"
// let reversed = "";
// for(i=str.length-1; i>=0; i--){
//     reversed += str[i];
// }
// console.log(reversed);


//count the number of vovels in a string
// function countvowels(str){
//  let vowels = "aeiouAEIOU";
//  count = 0;
// for(let i=0; i<str.length; i++){
//     if(vowels.includes(str[i])){
//         count++;
//       }    
//    }
//    return count;
// }
// console.log(countvowels("nandinisaini"));



//waf to check if a given year is leap year or not
// function checkleap(year){
//     if((year%4 === 0 && year%100 !== 0 || year%400 !== 0)){
//         return "leap year"
//     }
//     else{
//         return "not a leap year"
//     }
// }
// console.log(checkleap(2804))



//multiplication table
// let n = 5;
// for(let i=1; i<=10; i++){
//     console.log(`5*${i}= ${5*i}`)
// }


//factorial
// function factorial(num){
//   let result = 1;
//     for(let i=1; i<=num; i++){
//         result*=i
//     }
//  return result;
// }
// console.log(factorial(0));

//wap to find the sum of all numbers from 1 - 100
    // let sum = 0;
    // for(let i=1; i<=100; i++){
    //     sum+=i;
    // }
    // console.log(sum);

    //class Solution {
//     reverseArray(arr) {
//         reversed = 0
//         for(let i=len(arr)-1; i>=0; i--)
//             reversed = arr[i];
//         console.log(reversed)
        
//     }
//     reverseArray([1, 2, 3, 4, 5])
// }


// let a = 10;
// let b = 3;
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);
// console.log(a % b);

// let x = 5;
// console.log(x += 3);
// console.log(x -= 3);
// console.log(x *= 3);
// console.log(x /= 3);

// let count = 5;
// console.log(count++)
// console.log(count++)


let age1 = promt("enter your age");
console.log(age)
if(age1>18){
    console.log("adult")
}
else{
    console.log("not adult")
}