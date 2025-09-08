/*
1.)tell what is an object ?

An object is a collection of properties ,where each properties are stored in a form of key-value pair
keys are always strings or numbers and the value can be any data type or another object 

example

let person={
	name:"alice",
	age:25
}
console.log(person)

2.)How do You create An object>

a.)using object literal:


let animal={type:"dog",legs:4};
console.log(animal)//{ type: 'dog', legs: 4 }
console.log(animal.legs)//4
console.log(animal.type)//dog

b.) using new object()

let car=new Object();
car.model="tesla"
car.year=2025
console.log(car)//{ model: 'tesla', year: 2025 }
console.log(car.model)//tesla
console.log(car.year)//2025

//C.) using Object constructor function:
function Person(name,age){
	this.name=name;
	this.age=age
}
let bob_details=new Person("Bob",2025)
console.log("Name = ",bob_details.name)
console.log("Age = ",bob_details.age)


// using object.create()
let prototype={
	greet:function(){
     console.log(`Hello ,my name is ${this.name}`)
	}
}
const john=Object.create(prototype)
john.name='John';
john.greet();

3.How do you access  keys in object
a. dot notation
let person={
	name:"alice",
	age:25
}
console.log(person.age)
console.log(person.name)
b. Bracket Notation(good for dynamic keys)

let person={
	name:"alice",
	age:25
}
console.log(person["name"])
console.log(person["age"])


4.How do you Add,Update,and Remove Properties

console.log(person)//undefined

var person={
	name:"john",
	age:"25"
}
person.age=28

//Update property
console.log(person.age)//28
console.log(person)//{ name: 'john', age: 28 }

//Add property
person.email="jogn123@gmail.com"
console.log(person)//{ name: 'john', age: 28, email: 'jogn123@gmail.com' }

//Delete property
//Note->delete only works when you want to delete a property from an object
delete person.age;
console.log(person)//{ name: 'john', email: 'jogn123@gmail.com' }

// 5.How do you iterarte Over object  Properties
for (let key in person){
	console.log(key,person[key])
//name john
//email jogn123@gmail.com
}

// Option 1: Using Object.keys()
Object.keys(person).forEach(key=>{
	console.log(key,person[key])
})
// Option 2: Using Object.entries()
Object.entries(person) returns an array of [key, value] pairs (each entry is an array with 2 elements).

Object.entries(person).forEach(([key,value])=>{
	console.log(key,value)
})

// Q-7 HOw to clone or merge Objects
var person={
	name:"john",
	age:"25"
}
// Cloning
let cloned={...person}
console.log(cloned)//{ name: 'john', age: '25' }
//merging
let obj1={a:1};
let obj2={b:2};
let merged={...obj1,...obj2}
console.log(merged)//{ a: 1, b: 2 }

Q=8 How  do you use Methods in Objects?

let calculator={
	add:function(a,b){
		return a+b
	}

}

console.log(`calculate = ${calculator.add(2,3)}`)

Q=9 What is this Keyword in objet
this refers to currently executing object



let user={
	name:"sam",
	greet:function(){
		return `Hello ${this.name}`
	}
}
console.log(user.greet())
--------------------

console.log(func)//undefined
var func=(function(a){
	delete a;
	return a
})(5)
//Note->delete only works when you want to delete a property from an object
//Not from a local variable
console.log(func)


// Add dynamically values firstName="piyush Agarwal"
const property="firstName";
const name="piyush Agarwal"


const user={
	[property]:name
}

console.log(user)

Question-2 Create a function multiplyByTwo(obj) that mutiplies 
all numeric property values of num by 2


let nums={
	a:200,
	b:100,
	title:"My nums",
}
function multiplyNumeric(obj){
	Object.keys(obj).forEach(key=>{
		if(typeof obj[key] ==='number')
			obj[key]=obj[key]*2
	})
}
multiplyNumeric(nums)
console.log(nums)


Question-3 What's the output of the following Code?


const a={};
const b={key:"b"};
const c={key:"c"};

a[b]=123
a[c]=456

console.log(a)

//In JavaScript, when you use an object as a key then javscript convert that key 
//into string using toString() method and this methdos return "[object Object]"
//b is { key: "b" }
//c is { key: "c" }

//so a["[object Object]"] = 123;
//a["[object Object]"] = 456;

Question-4 What is the output
const obj={
	a:"one",
	b:"two",
	a:"three"
}
console.log(obj)//{ a: 'three', b: 'two' }

Q-4 What is JSON.stringfy and JSON.parse?

//See curry.html for this 
//Json.stringify() is used to store the object inside localstorage and json.parse() is
used to convert back the string into object because we can;t dirsectlt store the object 
inside te localStorage
const user = {
    name: "piyush",
    age: 24
}
// console.log(user)
const strobj = JSON.stringify(user)
console.log(strobj)
console.log(strobj.name); //Now the object is converted into string so there is no key-value pair 
//so we can't access it by key,for this we need to convert back it to object
localStorage.setItem("test", strobj);
console.log(JSON.parse(strobj))

Q-5 what is the ouput for this 
console.log([..."youtube"]);//spread operator inside the array

console.log([..."youtube"]);

//It spread all the characters of the string seperatly
Output:
[
  'y', 'o', 'u',
  't', 'u', 'b',
  'e'
]
Q-6 what is the output

const user={name:"youtube",age:21}
const admin={admin:true,...user}
//it spread all the property of the user object inisde the amdin object 
console.log(admin) 
//output:


const setting={
	usernmae:"piyush",
	level:19,
	health:90
}
console.log(JSON.stringify(setting,["level","health"]))
//output->{"level":19,"health":90}
//It only convert to string the parameter passed inside the array

Q-7 WHat's the output

const radius=3.14
const shape={
	radius:10,
	diameter:function(){
		return this.radius*2
	},
	// perimeter:()=>{
	// 	return 2*Math.PI*this.radius
	// }Output->NaN
	//->arrow function (this) refers to global scope not obk=ject scope
    
    perimeter:()=>{
		return 2*Math.PI*radius//This will work
		//19.729201864543903
	}
}
console.log(shape.diameter())
console.log(shape.perimeter())
Question-9 what is destructuring in objects?

let user={
	name:"piyush",
	age:24
};
const name="Roadside coder"
// const {name}=user//SyntaxError: Identifier 'name' has already been declared
const {name:myname}=user
//name ab myname ko de diya 
//destructure me left to right samzho 
console.log(myname)//piyush

Question-10 destructure the first name of inner object

let user={
	name:"Youtube",
	age:24,

	fullname:{
		firstname:"piyush",
		lastname:"Agarwal"
	}
}
const {name,age}=user
const {fullname:{firstname,lastname}}=user
//complex destructure ko left to righ samzho 

console.log(firstname,lastname,name)//piyush Agarwal Youtube

Q-11 what is the output

// function getitems(fruitList,...args,favoriteFruit){//SyntaxError: Rest parameter must be last formal parameter
function getitems(fruitList,favoriteFruit,...args){//SyntaxError: Rest parameter must be last formal parameter

	return [...fruitList,...args,favoriteFruit]//spread operator can be in any place 
}
console.log(getitems(["banana","apple"],"pear",["orange","mango"]))
//Output->
//[ 'banana', 'apple', [ 'orange', 'mango' ], 'pear' ]

Q-11 What's the output of this object refrence



let c={greeting:'hey !'};
let d;

d=c;
c.greeting="hello"
console.log(d)//{ greeting: 'hello' }
//Explanation :because in object reference we not just copy the values but give the refernce 
//here d is refering to c f any change in c then it will affect d also
//and vice-versa also.
d.greeting="ok"
console.log(c)//{ greeting: 'ok' }

Q-12 what is the output

console.log({a:1}=={a:1})//(output:false) not strictly comparing
console.log({a:1}==={a:1})////(output:false) strictly comparing

//all object are store in differnet memory locations so it will give false


Q-13 What is the output
*/
let person={
	name:"piyush"
}
const member1={person}
const member2=[person]

person.name=null
//Explanation
/*
Since member1.person and member2[0] both point to that same object, they see the update too.


console.log(member1)//{ person: { name: null } }
console.log(member2)//[ { name: null } ]

Q-14 What is the output

const value={
	number:10
}

//jo value parameter me aaegi use hume spread ker liya hai or x me store ker liya hai
const multiply=(x={...value})=>{
console.log(x.number=x.number*2)
}

multiply()//20 yaha hum ko value paas ni ker re to multiply() khud se default value le lag or uski copy store kerga x me  spread kerne ke baad
multiply()//20
multiply(value)//20//ye (value) uper se aai hai value object se iske baad ye modifi ho gi
multiply(value)//40//ye(value=20) zaega ye value modify ho chukha hai iske baad ye 40 ho zaega


Q-15
What is the output

function changeAgeAndReference(person){
	// is function me hum jo object aaya hai 
	//uski value komodify ker re hai or new object create kerke use return ker re hai 
	person.age=25

	person={
		name:"John",
		age:50
	}
	return person
}

const personObj1={
	name:"Alex",
	age:30
}
const personObj2=changeAgeAndReference(personObj1)
console.log(personObj1)//{ name: 'Alex', age: 25 }
console.log(personObj2)//{ name: 'John', age: 50 }(uper se return hua hai)

Q-16
How to  deepcopy/clone an object
*/
let user={
	name:"roadside coder",
	age:24
}
// 1.const objclone=Object.assign({},user)
//console.log(objclone)

//2.const objclone=JSON.parse(JSON.stringify(user))
//objclone.name="piyush"//
//console.log(user,objclone)//{ name: 'roadside coder', age: 24 } { name: 'piyush', age: 24 }

//3 de-structuting
const objclone={...user}
objclone.name="YOutube"
console.log(user,objclone)//{ name: 'roadside coder', age: 24 } { name: 'roadside coder', age: 24 }