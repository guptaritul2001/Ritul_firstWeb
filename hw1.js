let a = 1;
let b = 2;

let c = a+b;

// Addition of two number
console.log("Addition of two number : " + c);

// Find which one is greater using comparison operator
if(a>b){
    console.log("Greater Number is : " + a);
}
else{
    console.log("Greater Number is : " + b);
}

//  Check if a number is even or odd using the % operator
if(a%2==0){
    console.log(a + " is Even");
}
else{
    console.log(a + " is odd");
}

//Take a number and increment it by 1 using the increment operator

b++;
console.log(b);

// Swap number

a = a+b;
b = a-b;
a = a-b;

console.log("After Swap a = "+a+" b = "+b);

// == or ===

let d = 2;
let e = "2";

console.log(d==e);
console.log(d===e);

// Check number is between 10 and 50 using logical operator

let num = 18;

if(num>=10 && num<=50){
    console.log("Number is between 10 to 50")
}
else{
    console.log("Number is not in between 10 to 50")
}

// Take three numbers and find the largest using comparison operator

if(a>=b && a>=c){
    console.log(a+" is the largest number");
}
else if(b>=a && b>=c){
    console.log(b+" is the largest number");
}
else{
    console.log(c+" is the largest number");
}

// Check if a number is positive

if(num>0){
    console.log(num + " is a Positive Number");
}
else{
    console.log(num + " is not a Positive Number");
}

// Check if a person is eligible to vote (age ≥ 18)

let age = 19;

if(age >= 18){
    console.log("Able to vote");
}
else{
    console.log("Not able to vote");
}

// Check if a number is divisible by 5

if(num%5==0){
    console.log(num+" is divisible by 5");
}
else{
    console.log(num+" not is divisible by 5");
}

// Check if a number is negative

if(num<0){
    console.log(num + " is a Negative Number");
}
else{
    console.log(num + " is not a Negative Number");
}

// Check if a number is even or odd

if(num%2==0){
    console.log(num + " is even");
}
else{
    console.log(num + " is odd");
}

// Check whether a student passed or failed (passing marks = 40)

let marks=50;

if(marks>=40){
    console.log("Pass");
}
else{
    console.log("Fail");
}

// Take temperature input and print “Hot” if above 30, otherwise “Normal”

let temp = 20;

if(temp>30){
    console.log("Hot");
}
else{
    console.log("Normal");
}

//

let mark = 30;

if(mark>=90){
    console.log("A")
}
else if(mark>=75 && mark<90){
    console.log("B")
}
else if(mark>=50 && mark<75){
    console.log("C")
}
else{
    console.log("Fail");
}

// Login system

let username = "Ritul";
let password = 123;
