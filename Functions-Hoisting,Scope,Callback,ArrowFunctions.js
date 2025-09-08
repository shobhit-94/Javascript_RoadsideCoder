
//Functions in Javascript 

/* Q-1 What is function declartion

A Function declartion is a way to define a functin name
using the function keyword,and a parameters which is optional.
this simple function is fully  hoisted means the code block  move on the top of the scope during the compilation
 so you can call it before it's defintions in the code

 console.log(add(2,3))//output-5

 function add(a.b){
	return a+b
 }

 NOTE->Function declartions are fully hoisted means we can call it 
 before it's functin defination ,but Functions expressions are not fully hoisted ,It is partially hoisted
 because the function is assigned to a variable and only the variable is hoisted 
 on the top of the global scope so calling them before it's function defination will give error
 same for the case of arrow functions(e.g. const add=(a+b)=>a+b),it is also partially hoisted

var vs let/const in arrow functions and functions expressions

console.log(add)//undefined
var add=(a,b)=>((a+b));

console.log(add)//ReferenceError Temporal dead zone: Cannot access 'add' before initialization
let  add=(a,b)=>((a+b));

console.log(add)//ReferenceError Temporal dead zone: Cannot access 'add' before initialization
const  add=(a,b)=>((a+b));


console.log(add)//undefined
var add=function(a,b){
	return a+b
}

console.log(add)//ReferenceError Temporal dead zone: Cannot access 'add' before initialization
let  add=function(a,b){
	return a+b
}


console.log(add)//ReferenceError Temporal dead zone: Cannot access 'add' before initialization
const  add=function(a,b){
	return a+b
}


--------------------------
//ye sabke liye hoga arrow or functions expresions dono ke liye mai ek ka bata raha hu
//because in case of functions expression only variable decalartion are moved on the top of the scope(hoisted)
//not the functions body so accessing add(2,3) before functions definations are cause error

console.log(add(2,3))// Cannot access 'add' before initialization
const  add=function(a,b){
	return a+b
}


 Q-2 What is function definition 
A functions definition ia a reusable block of code created using the functions keyword ,
which is a name,optional parameters in parenthesis and code block in curely braces

function name(a,b){
	return value=a+b
}
 Q-3 What is function expression
 
A function expression is a functions assigned to a variable using the keyword (var,let/const)
it is not fully hoisted only the variable names is move to the top of the scope,not the function body that's why 
accesssing them before function defintion will cause error
 
 Q-4 What is First class function 
A first class function is a function that can be treated like  variables
means we can
Assign it to a variable
Pass it as an argument to another function
return it from a function

function square(num){
return num*num	
}

function displaySquare(fn){
	console.log("Square is "+fn(5))
	return fn;//return it from a function
}

function getFunc(){
	return function(){
		return "hi"
	}
}
const temp=displaySquare(square)//Pass it as an argument to another function
console.log(temp(10)) 


console.log(getFunc()()) 

 Q-5 What is IIFE

 An IIFE is a function expression that is defined and excuted immediately after it's
 creation


 why we use IIFE or differnce between IIFE and regular function 

 1. A regular function is defined and need to be call explictly to run it
 but IIFE executes immedeately after creation

2. A regular Function has a name and call/resuse multiples times
nut in IIFE has no name and and no way to use it again after it's execution

3. A regular function a variable decalred using var in global scope with some value and agin if we decalred the same variables using var with some other value
then it can pollute/overwrite/change the global variable
but in IIFE the variables can't be accessable outside it whch prevent the risk of pollute/overwrite/change global values



 Q-6 Output based Question on IIFE

 (function(x){
 	return (function(y){
 	 	console.log(x)
 	 	})(2)
  })(1)

 Output is 1
 Explanation ->it fund x inside the inner function then 
 it goes to it's parent function to find Explanation


Q-7 Output based Questions on IIFE


var num1=20,
num2=30
name="RoadSide Coder"

function multiply(){
	return num1*num2//takes num1,num2 from global scope ,because it is not ound inside the function
} 
console.log(multiply())
function getScore(){
	var num1=2,
	num2=3
  
 function add(){
 	// return name+" scored "+(num1+num2)
 	return `${name} scored ${num1+num2}`
 	//take name from global and num11,num2 from function scope

 }
 return add()
}
console.log(getScore())



for(let i=0;i<5;i++){
	setTimeout(function(){
		console.log(i)

	},i*1000)
}

let has a block scope so every time a loop run it creates a 
new block scope for every i ,and setTimeout() is asynchronous so after loop ends
it runs so output is 0,1,2,3,4
  
for(var i=0;i<5;i++){
	setTimeout(function(){
		console.log(i)

	},i*1000)
}
var  has a function or global scope not block scope (var i) is hoisted on top of the global scope so every time a loop run it refers to 
same block scope for every i ,and setTimeout() is asynchronous so after loop ends
it prints the value of i so output is 5,5,5,5,5



//Functions in javscript 
Q-8 Functions hoisting

Functins is completely hoisted n the global scope means we can call it before it's 
declaration and the var varable is hoisted(var x=5) on the global scope so we can print it before 
it is assigned and it contain 'undefined'  

functionName();//functions(not arrow function or function expression) are fully hoisted 

function functionName(){
	console.log("RoadSide Coder");
}

console.log(x); //undefined(at that that time only var x is hoisted on the global scope and not contain any value)

var x=5;
console.log(x);//5 at this time in global scope x is assigned with value 5

Q-9 Functions hoisting

//x is hoisted on the gobal scope
var x=21

var fun=function(){
	//x is hoisted in the local scope 
	console.log(x)//undefined
	var x=20
	console.log(x)//20

};

fun()

//Hoisting is doe in 2 process fisrt it hoist all the global variables and second all the local varables
 -fisrt var is hoisted gloabally then inside the function again x is defined so it hoisted locally
-we console.log(x) so it first searches inside the function scope if x is not there then 
it searches it globally 
-x was hoisted locally so i print 'undefined' here and after that x() is assigned with val
- after that x is assigned with value 20 so 20 is printed 

//Params vs arguments

function multiply(num1,num2)//This is called parameters(on reciving)
{
	console.log(num1*num2)
}

multiply(5,6)//THis is called arguments


--------------------------------
Spread operator


function multiply(num1,num2)
{
	console.log(num1*num2)
}
var arr=[5,6];
multiply(...arr)//spread operator


function multiply(...nums)//rest operator in paramters
{
	console.log(...nums)//[5,6]
	console.log(nums[0]*nums[1])
}
var arr=[5,6]
multiply(...arr)//spread operator 


Q-10 rest operator output base questions
const fn=(a,x,...numbers,y)=>{
	console.log(x,y,numbers)
}
fn(5,6,3,7)//SyntaxError: Rest parameter must be last formal parameter
---------------
soloution 

const fn=(a,x,y,...numbers)=>{
	console.log(x,y,numbers)//6 4 [ 8, 3, 7 ]
}
fn(5,6,4,8,3,7)

Q-11 Call-Back functions
A call-back function is a function passed as an arguments to another function 
which is then executed inside that function,used after some opration is completed in function

example 1
function greet(name,callback){
	console.log(`Hello, ${name}`)
     callback()
}

function saybye(){
	console.log("Bye")
}
greet("Alice",saybye)

Example 2 callback with timeout

function delayedGreeting(){
	console.log("hello after 2 seconds")
}
setTimeout(delayedGreeting,2000)


callback with eventlister

//Pehele html me button  bana lo phir uski id 'MyButton' rakhna phir 
document.getElementById('MyButton').addEventListener("click",function(){
	console.log("Button clicked")
})


Q-12 Arrow functions

An arrow function is a simple way to write a function with (=>) Syntax
Arrow function own this from it's parent scope it doesn't own 'this'
it is often use for shoter one line functin implemntaion


-const add=(a,b)=>console.log(a+b)
add(2,3)

-const add=(a,b)=>(a+b)//without curely braces,no need to write return here
console.log(add(2,3))

-const add=(a,b)=>{//write return here 
	return (a+b)
}
console.log(add(2,3))

Q-13 Difference between tradtional function and arrow function


1-Syntax
	traditional function

	function square(num){
		return num*num
	}
	Arrow function
	const square=()=>{
		return num*num
	}

2. Implict 'return' keyword

	traditional function

	const square(num){//must use return keyword
		return num*num
	}

	Arrow function

	const square=()=>(num*num)(no need to use return keyword without curely braces)

 3. arguments
    
     Traditional function
      
     function fn(){
	 console.log(arguments)//access argumnts without reciving in parameters
     }
     fn(1,2,3)//[Arguments] { '0': 1, '1': 2, '2': 3 }

     Arrow functions

	 const fn=()=>{
		console.log(arguments)
	 }
	 fn(1,2,3)

4. this keyword

   Tradtional function
   arrow function 'this' is inherited from parent scope if have otherwise global scope

  */ 

    const  user={

    	username:'Roadiside coder',
    
       rc1:()=>{//Arrow function gives (subscibe to undefined)(seeing in parnet which is here global scope but usernma eis not deined in global scope)
       	console.log("subscibe to "+this.username)
       },

       rc2(){//tadtional function gives (subscibe to Roadiside coder because nomrla function see in local scope and here usernmae='Roadside coder') defnied
       	console.log('subscibe to '+this.username)
       }
    }
    user.rc1()
    user.rc2()

