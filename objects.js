// "user strict";

//object literals
const car={
make:'Toyota',//properties
model:'Corolla',//properties
year:2020,//properties
color: 'blue',//properties
drive:function (){//method
    console.log('Driving...')
  }
};

// Note agar key "" me likhi hai to keval squaue notation se hi acces ker sakte hai
//--------------------------
//(Dot Notations(most used)):
// console.log(car.make)
// car.drive() ;
//(Bracket notation)
// console.log(car['model'])
//-------------------------
//(Modifyinf object properties:)
// car.color='red'
// console.log(car.color)
//(Adding new properties)
// car.price =20000
// console.log(price)

//(deleting year property)
// delete car.year;
// console.log(car.year); //output:Undefined   

//(Example with Nested Objects)
// const user={
//     name:"john doe",
//     address:{
//         street:"123 Main St",
//         city:"New York",
//         zip:"10001"
//     },
//     call_fun(names){
//         return `hello my name is ${names}`
//     }
// };
// console.log(user.address.street ,user.address.city,user.address.zip)
// console.log("printing name\n",user.call_fun("john"))
// let property_name='age'
// user[property_name] =25
// console.log(user.age)



// object literals
const mysym=Symbol("key1")
const jsuser={
    name:"hitesh",
    age:18,
    "full_name":"hitrsh sharma",
    location:"jaipur",
    email:"hitesh@gmail.com",
    isloogedin:false,
    lastlogindays:['monday',"tuesday",'wednesday'],
    //agar koi kahe ki ek symbol ko declare kero or usse object ke ander key ki raharah use kerne ki print kerwao
    //to hum pehle uper symbol ko declare kernege to yaha usko key ki tarah use kerke usme value store kenge or phir 
    //call kerte time  key se value ko print er denge
    [mysym]:"This is a symbol"//symbol ko [] brakets me hi declare kerte hai
}
// console.log(jsuser.lastlogindays)
console.log(jsuser["lastlogindays"])//
console.log(jsuser[mysym])//symbol ko [] brackets se hi accces kerte hai
jsuser.email="hiteshchatgpt.com"

//ab freeze ker diya maine to koi ab values ko change nhi ker sakta
// Object.freeze(jsuser)
// jsuser.email="hiteshello.com"
// console.log(jsuser)
/*
console.log(jsuser.full_name)
// (function ko add kero)
jsuser.greeting=function(){
    console.log("Hello js user")
}
jsuser.greetingOne=function(){
    console.log(`Hello js user ${this.name}`)

}
jsuser.greeting()
jsuser.greetingOne()
*/

// const tinderUSer=new Object()//single-ton

const tinderUSer={}//non-singleton
console.log(tinderUSer)//singlton output->{}
tinderUSer.id="123abc"
tinderUSer.name="samay"
tinderUSer.isloogedin=false
//console.log(tinderUSer)

const regualarUser={
    fullName:{
        userName:{
            firstName:"hitesh",
            lastname:"choudhary"
        }
    }
}
console.log(regualarUser.fullName.userName.firstName)
console.log(regualarUser.fullName.userName.lastname)

const obj1={
    1:"a",
    2:"b"
}
const obj2={
    3:"c",
    4:"d"
}

const obj3={
    3:"c",
    4:"d"
}

// tino objects ki value ko ek hi me lena hai to 
//pehhle ek empty object lo 
const obj4=Object.assign({},obj1,obj2,obj3)
//console.log(obj4)//{ '1': 'a', '2': 'b', '3': 'c', '4': 'd' }
let keys=Object.keys(obj4)
let values=Object.values(obj4)

// ye sari keys ka array banake  return kerega
console.log(keys)//[ '1', '2', '3', '4' ]
// ye sari values ka array banake  return kerega
console.log(values)//[ 'a', 'b', 'c', 'd' ]

console.log(tinderUSer.hasOwnProperty('isloogedin'))//true



// --------object de-structuring----------

const courses = {
    coursename:"js",
    courseinstrcutor:"hitesh"
}
//courseInstructor ko sirf instructor se bhi use ker sakte hai
const{courseinstrcutor:instructor} = courses
console.log(instructor)//hitesh

//json asa deikta hai
// {
//     "name":"hitesh",
//     "coursename":"js in hindi"
//     "price":"free"
// }

// [
//     {},
//     {},
//     {}
// ]