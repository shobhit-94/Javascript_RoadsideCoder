/*
Q-1.Explain this keyword in javascript

this keyword  refers to the object which is executing the current function 
it heps us to access the properties and methods of the object that is calling the fuction

Q-2 How this works in differnet context?
a.)When this is used outside any function in global scope then it refers to global object

this.a=5
console.log(this.a)

Note->in Non-strict mode ,this is global object and in strict mode it is undefined
1.console.log(this)//window object
2."use strict"
  console.log(this)//undefined


b.)When function made inside an object ,then (this) refers to that object


const car={
	brand:"Toyota",
	showbrand:function(){
        console.log(this.brand)//Toyota
	}
}
car.showbrand() 

c.) In regualr function or arrow this is refers to it's parent object which is global in most of the time

 a=5//when we don't write datatype then JavaScript implicitly creates a property on the global object:
 b=10//and you can access it using this 
function getparams(){
	console.log(this.a)
}
getparams()

function get(){//here arrow functions can't refer to current functionn instaed it refers to it's immediate parent fucntion and 
	const arrowfunction=()=>{//that parent function is a normal function whcih have access to this
	console.log(this.b)
}
arrowfunction()
}
get()


Important
1. var vs let/const in global scope

var in global scope
In browsers, var declares a property directly on the window object.

var a = 5;
console.log(window.a); // 5 ✅


So when you use this.a inside a function (where this is the global object), it works.

let / const in global scope
These do NOT attach to the window (or globalThis). They are block-scoped and live in a separate “script scope.”

let x = 5;
console.log(window.x); // undefined ❌
console.log(x);        // 5 ✅


That’s why this.x (or this.a) is undefined when using let/const.

2. No keyword at all

If you don’t use var/let/const and just assign like:

a = 5; // no var/let/const


Then JavaScript implicitly creates a property on the global object:

console.log(window.a); // 5


So now this.a works, because it’s actually referring to window.a.

✅ Interview-ready short explanation:

var in global scope → attaches to global object → accessible via this.

let / const in global scope → block scoped → not on global object → this.x is undefined.

no keyword assignment → creates a property directly on global object → this can access it.

Arrow functions → don’t bind this, they inherit from surrounding scope.


let user={
	name:"piyush",
	age:24,
	// getdetails:function(){
	getdetails(){
	
		const nestedArrow=()=>{
			console.log(this.name)
		}
		nestedArrow()
	}
}
user.getdetails()
ExplainHow (this) keyword is perform on contructor


class user{
	constructor(n){
		this.name=n
	}

getName(){
	console.log(this.name)
}
}

const User=new user("piyush") 
User.getName()


Q-3 What is the output?

const user={
	firstname:"piyush",
	getName(){
		const firstname="piyush agarwal"
	    return(this.firstname)//because this inside getName() has access to outer firstname=piyush not this firstName="piyush Agarwal" inside getName()
	}
}

console.log(user.getName())

Q-4 What is the output ?


function makeUser(){
	return {
		name:"john",
		ref:this//(this) always points to parent object so see this function parent which is window so this points to window object 
	}
}

console.log(makeUser())//  name: 'john',
                       ref: <ref *1> Object [global] 
so fix this function so that re points to name
Ans.The soloution is to store the (this) inside a function because concept is
(this) always points to parebt object so from a function (this) points to makeUser function
and name is defined inside a makeusr()



// Soloution is here now this is points to it's parent object
function makeUser(){
	 
	return{
	    name:"john",
  
   	   ref(){//(this) always points to parent object so see this function parent which is window so this points to window object 
	   	return this// name: 'john', ref: [Function: ref]
	   	return this.name//name: 'john' 
	   }
	}
	
}

// console.log(makeUser())
const user=makeUser()
console.log(user.ref())

Q-5 What is the output(Important)


const user={
	name:"piyush Agarwal",
	logmessage(){
		console.log(this.name)
	}
}
setTimeout(user.logmessage(),1000)//output undefined or no output
//setTimeout takes a callback fuynction alwaysso when you write user.logmessage
//then it not taking it user.logmessage instead it passing it just a normal function only logmessage()
//and in normal logmessage() function (this) points to window/global so this is printing to undefined or no output

//so fix it wrap the user.logmessage() inside a annonymus function

const user={
	name:"piyush Agarwal",
	logmessage(){
		console.log(this.name)
	}
}
setTimeout(function(){
user.logmessage()
},1000)//output now setTimeout points to 


// const name="hello"
const user={
	name:"piyush",
	greet(){
		return `HEllo ,${this.name}`//HEllo ,piyush
	},

	 farewall:()=>{
		return `GoodBye , ${this.name}`//GoodBye , undefined(arrow function this points to global/window scope always)
		return `GoodBye , ${user.name}`//foce arrow fucntion to look inisde inner scope
	                                   //output GoodBye , piyush

	}
}
console.log(user.greet())
console.log(user.farewall())

// So how to fix it so arrow function will also points to inner name='piyush'
// for this you have to wrap arrow function inside normal function so that the this of aroow function it points to
// 	it's outer scope and outer scope has fare() and fare() has access to name='piyush'

const user={
	name:"piyush",
	greet(){
		return `HEllo ,${this.name}`
	},
	fare(){
	 farewall=()=>{
		return `GoodBye , ${this.name}`//foce arrow fucntion to look inisde inner scope
	}
	 // return farewall()
	 return farewall()
	}
}
console.log(user.greet())
console.log(user.fare())

Q-6




//Why you can’t declare variables with let/const/var inside an object literal

//When you write an object literal, you’re not writing a block of code — you’re writing a data structure (key–value pairs).


let calculator={
	 //let x,y, object have only key-value pair.solid explanation above
	//package for node js to run prompt(),prompt is default in browser but need a package to run in node js
//	npm install prompt-sync
//it is not running here use vs code
	x:0,
	y:0,
	read:function(){
     
     this.x=parseFloat(prompt("Enter the first number"))
     this.y=parseFloat(prompt("Enter the second number"))
     
    console.log(`Entered value is ${x} and ${y}`)  
	},
	sum:function(){
		console.log(`The sun is ${this.x+this.y}`)
	},
    mul:function(){
    	console.log(`the multiplication is ${this.x*this.y}`)
    }


}
calculator.read()
calculator.sum()
calculator.mul()

Question-6 wht will be the output?
*/
//Note->In Node.js, top-level var/const/let is NOT attached to global (globalThis). It is scoped to the current module.
//Note->In browsers, top-level var/const/let declarations become properties of the global object (window).


 const length=4;
function callback(){
	console.log(this.length)
}
const object={
	 length:5,
	method(fn){
		fn();
		// fn.call(this); // force this = object
	},
}

object.method(callback)
callback()