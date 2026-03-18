// Print from 1 to 20

/*for (let i=1; i<=20; i++){
    console.log(i);
}*/

// Print from 50 to 100

/*for (let i=50; i<=100; i++){
    console.log(i);
}*/

// Print from 1 - N 

/*let n = Number(prompt("Enter a number"));

for (let i=1; i<=n; i++){
    console.log(i);
}*/

// Square of numbers from 1-10

/*for (let i=1; i<=10; i++){
    console.log(i*i);
}*/

// Cube of numbers from 1-10

/*for (let i=1; i<=10; i++){
    console.log(i*i*i);
}*/

// Multiples of 5 from 1-100

/*for (let i=1; i<=100; i++){
    if(i%5==0){
        console.log(i);
    }
}*/

// Divisible by both 3 and 5 from 1-100

/*for (let i=1; i<=100; i++){
    if(i%3==0 && i%5==0){
        console.log(i);
    }
}*/

//Count numbers from 1-100

/*for (let i=1; i<=100; i++){
    if(i==100){
        console.log(i);
    }
}*/

// Prime Number

/*let n = Number(prompt("Enter a number : "));
let count = 1;

for(let i=1; i<=n/2; i++){
    if(n%i==0){
        count++;
    }
}
if(count==2){
    console.log("Prime Number");
}
else{
   console.log("Not a Prime Number"); 
}*/

// Print prime number from 1-100

let count = 1;

for(i=1; i<=100; i++){
    for(j=1; j<=i/2;i++){
        if(i%j==0){
            count++;
        }
    }
}
if(count==2){
    console.log("Prime Number");
}
else{
   console.log("Not a Prime Number"); 
}

// Fibonacci Series

/*let n = Number(prompt("Enter a number"));
let a = 0;
let b = 1;
let c;

for(let i=1; i<=n; i++){
    console.log(a);
    c=a+b;
    a=b;
    b=c;
}*/

// Largest number in digit

/*let n = 58391;
let max = 0;

while(n>0){
    rem = n%10;
    if(rem>max){
        max=rem;
    }
    n=n/10;
}
console.log(max);*/