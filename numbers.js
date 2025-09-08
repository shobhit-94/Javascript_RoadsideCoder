const score=400
const balanace=new Number(100)
// console.log(balanace)
// console.log(score)
// console.log(balanace.toFixed(2));

// const otherNuber=123.8966//124
// const otherNuber=23.8966//23.9


// console.log(otherNuber.toPrecision(3))
// // ----------------------
// // Indian standerd
// let str=100000
// console.log(str.toLocaleString('en-IN'))

// console.log(Math.min(2,3,4,5,6,1))//1
// console.log(Math.max(5,4,3,5,6,8))//8
// console.log(parseInt(Math.random()*6)+1)


// // -------------------------------------------
// let arr=[0,1,2,3,4,5]
// console.log(arr.includes(4))//true
// console.log(arr.includes(9))//false

// let new_arr=arr.join()
// console.log(arr)//[ 0, 1, 2, 3, 4, 5 ]
// console.log(new_arr)//0,1,2,3,4,5
// console.log(typeof new_arr)//string


//----------------------------------------------------------------
// splice me origanal array se value nikal hati hai or last range include hoti hai 
// slice me origanal array se value nahi nikaltii or last range include nahi hoti hai

let arr=[0,1,2,3,4,5]
let new_arr=arr.join()

console.log("A",arr) 

let my_arr1=arr.slice(1,3)
console.log(my_arr1)
console.log("B",arr)

let my_arr2=arr.splice(1,3)
console.log("C",arr)
console.log(my_arr2)


