let num=13
let i=1

while (i<=10){
    console.log(num * i)
    i=i+1
}

console.log("End of while loop")

num2=2
while (num2 <=100){
    console.log(num2)
    num2=num2+2
}

let num3 = 42043
sum=0
while( num3>0){
    let rem= num3%10
    sum = sum+rem
    num3 = Math.floor(num3/10)
    
}
console.log("Sum of digits " +sum)