// for 
// for in 
// for of
// while
// do while

// let user = {name: "Esterbek", age: 17}

// for( let key in user) {
//     console.log(user[key]);

// }
// let result = [1,3,2,6,4,8,9,12,16,18]
// for(let value of result){
//     if(value == 8) break;
//     console.log(value);
    
// }
// let i = 5 
// while (i < 3){
//     console.log("hello", i);
//     i++
// }

// let y = 5;
// do {
//     console.log("Kalyi",y);
//     y++;
// } while (y < 3)
                                        
// let count = 0
// do {
//     count++ ;
//     console.log("hello",count);
// }while (count < 4)
       
let a =prompt("birinchi sandy jas")
let b = prompt("ekinchi sandy jas")
let box = document.querySelector(".box")
for(let i = 1; i <= a; i++){
    for(let j = 1; j <= b; j++){
        console.log(`${i} * ${j} = ${i*j}`);
        box.innerHTML += `${i}*${j}=${i*j} <br>`
    }
    box.innerHTML += "<hr>"
}