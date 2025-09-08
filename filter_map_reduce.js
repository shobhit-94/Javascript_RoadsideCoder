let myNums=[1,2,3,4,5,6,7,8,9,10]

// const newNums=myNums.filter((num)=>num>4)
// console.log(newNums)

//Note same line mai vo apne aap return kerta hai () ki waazah se
//  Note=>agar {} laga diye to expicitly return keyword likhna hoga

 let newNums=myNums.filter((num)=>{
    return num>4;
 })
console.log(newNums)

  newNums=[]
myNums.forEach(num => {
    if(num>5){
    newNums.push(num)     
    }
});
 
//---------filter------------
// console.log(newNums)
// Example filter even number
const arr1=[1,2,3,4,5,6]
const new_Arr1=arr1.filter((num)=>{
    return num%2==0;
})
// console.log(new_Arr1)
// Filter on array of objects 
let obj=[
    {name:"john",age:15},
    {name:"jane",age:30},
    {name:"Bob",age:20}
];
const adult=obj.filter((person)=>{
    return person.age>18;
})
console.log(adult[adult.length-1])
console.log(adult[adult.length-2])

console.log(adult[adult.length-1].name)
console.log(adult[adult.length-2].age)
//for-each bhi laga skte ho keval dekhene ke liye
adult.forEach(element => {
    console.log(element)
});
// simple looop bhi laga ssakte ho
for(let i=0;i<adult.length;i++){
    console.log(adult[i])
}


//---------------Map---------------
const arr_Two=[1,2,3,4,5,6,7,8,9,10]
const new_Arr_Two=arr_Two.map((num)=>{
    return num*10
})
console.log(new_Arr_Two)
//Example 2 convert to uppercase on array of strings
const words=["hello","world","Javascipt"]
const new_World=words.map((single_word)=>{
    return single_word.toUpperCase()
})
console.log(new_World)
// Example 3 array of objects
// extract name which is greater then 34
let obj1=[
    {name:"john",age:15},
    {name:"jane",age:30},
    {name:"rohit",age:35},
    {name:"mohit",age:46},
    {name:"sohan",age:30},
    {name:"rohan",age:36},
    {name:"mohan",age:37},
    {name:"jagmohan",age:37},
];
const names_above_34=obj1.map((person_name)=>{
    return person_name.name
})
for(let i=0;i<names_above_34.length;i++){
    console.log(names_above_34[i])
}
// chaining of filters
let number=[1,2,3,4,5,6,7,8,9,10]

//  number greater then 5
let  num_greater_than_5=number.filter((num)=>{
    return num>5
})
//then find even number greater then 5
evenNum=num_greater_than_5.filter((num)=>{
    return num%2==0
})
console.log(evenNum)

//Chaining of maps

number=[1,2,3,4,5,6,7,8,9,10]
const new_Num=number.filter((num)=>{
    return num>5
})
const added_by_1=new_Num.filter((num)=>{
return num>8
})
console.log(new_Num)
console.log(added_by_1)

// -----------Reduce(used to accumulate array value ino single reslt) -------------
//Reduce do callback() me do callbacks leta hai
const myNums1=[1,2,3]
const sum=myNums1.reduce((acc,curr_val)=>{
   console.log(`accumulator:${acc},curr_val:${curr_val}`)
    return acc+curr_val
},0)
console.log(sum)
// accumulator 0 se start hoga phir 
// acc=acc+curr_val hota rahega
// output=>
// accumulator:0,curr_val:1
// accumulator:1,curr_val:2
// accumulator:3,curr_val:3
// 6

// Exapmple two calulate sum of price in shopping cart



shopping_cart=[
    {
        course:"js_course",
        price:299
    },
    {
        course:"py_course",
        price:399
    },
    {
        course:"c++_course",
        price:499
    },
    {
        course:"c#_course",
        price:599
    }
];
sum_Price=shopping_cart.reduce((acc,curr_val)=>{
    return acc+curr_val.price;
},0)
console.log(sum_Price)