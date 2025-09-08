// Topics Covered
// Scoping 
// variable Shadowing


/*{
	var a=5; 
}
console.log(a); */

/*{
	const a=5; 
}
console.log(a); 
*/

/*
{ 
	let a=5; 
}
console.log(a);
*/

// Note 
// let,const can't be able to acces outside the scope,only accessable inside the scope 
// but  var can be accesible inside or outside the scope both 


// varivale shadowing +
/*
function test(){
	let a="hello"
	if(true){
		let a="hi"
		console.log(a)
	}
	console.log(a)
}
test()

hi
hello

inside the if block the a is printed to 'hi'
and outside the scop of if the a is rointed to'hello' becasuse they follow  their scoping rules

-------------------------
function test(){
	const a="hello"
	if(true){
		const a="hi"
		console.log(a)
	}
	console.log(a)
}
test()


hi
hello

inside the if block the a is printed to 'hi'
and outside the scop of if the a is rointed to'hello' becasuse they follow  their scoping rules
--------------------------------------
function test(){
	var a="hello"
	if(true){
		var a="hi"
		console.log(a)
	}
	console.log(a)
}
test()

hi
hi
because var can be accesible outside the scop also so when if block run it shadows the varibele from hello to hi
and var can be accesbile outide the scope that's why the value of a outisde the scope is also 'hi'

----------------------------

function test(){
	const a="hello"
	let b="hello"
	
	if(true){
		var a="hi"
		var b="hi"
		
		
		console.log(a)
		console.log(b)
	   	

	}
	console.log(a)
	console.log(b)
	

}
test()
*Shadowing not  allowed
const to var
let to  var 
error->Identifier 'a' has already been declared

error->Identifier 'b' has already been declared

-------------------------------

function test(){
	
	let c="hello"
	const d="hello"
	if(true){
		
		const c="hi"
	    let d="hi"
		
		
	   	console.log(c)
		console.log(d)

	}
	
	console.log(c)
	console.log(d)


}
test()

hi
hi
hello
hello

*Shadowing allowed
const to let
let to const 
*/

/*
--------------------------------------

Re-declaretion of the variable 
 var a=10;
 var a=20;
 
 let b=10;
 let b=20;
 const c=10;
 const c=20;

 we can only re-declare var in the same scope but not let and const in the same scope

 const d=30;
{
	 const d=20;
	 console.log(d)
}
console.log(d)
20
30
This is again variable shadowing this is ok
because they both are in diferrent scope
here all rules applied of variable shadowing


------------------------------
Re-Assignment to variables

var a=10
a=20
console.log(a)=>20


let  a=10
a=20
console.log(a)=>20

const a=10
a=20
console.log(a)=>Error:assignment to constant variable

const a=10
{
 a=20
 console.log(a)=>Error:assignment to constant variable

}
let and var allowed re-assignment but const not allowed it
----------------------------
Delaration without assignment

var a
let b
const c =>SyntaxError: Missing initializer in const declaration
var and let aloowed decaltion without assignment but not const

----------------------------------------------------------

Hoisting
when only declartions of variables(var x) and functions are moved to their 
top of the scope(global or function)

.var:variables decalred using var  is hoisted and initilizaed as 'undefined'
it can be used before initization but gives value 'undefined'
 
.let and const: are hoisted but not initilzed  and accessing them 
before initilization can give a Refernece Error due to temporal dead zone(TDZ)

Functions:are fully hoisted their function name and body are fully hoisted
but the functions expressions are behave  based on the variable 
decalrtion of (var,let,const)


1 Hoisting with var

console.log(x)=>undefined
var x=5
console.log(x)=>5

.the 'var x' is declartion is hoisted on the top of the scope with undefined
.firt console.log(x) gives undefined because at the time x is not initilized and containe undefined
.'x=5' now x is initizaled and contain 5 now 
.Second  console.log(x) gives 5 because now at this time x is  initilized and contain 5


2.Hoisting with let (Temporal Dead Zone)

console.log(y)=>ReferenceError: Cannot access 'y' before initialization
let y=10
console.log(y)=>10


.let y is hoisted on the top of the scope but it is not initilized it is now Temporal Dead Zone(TDZ)
.Trying to access y before initilization give Refernce Error ReferenceError
After 'y=10' now y is initilized and and output 10 

-Note without  initilization if you only write 'let y' then it outputs
'undefined because let without initilization contains undefined (basic varibale declartion rule



3.Hoisting with const

console.log(y)=>ReferenceError: Cannot access 'y' before initialization
const  y=10
console.log(y)=>10

.const y is hoisted on the top of the scope but it is not initilized it is now Temporal Dead Zone(TDZ)
.Trying to access y before initilization give Refernce Error ReferenceError
After 'y=10' now y is initilized and and output 10 

-Note without  initilization if you only write 'const y' then it gives
syntax error because 'const'  without initilization cause syntax error (basic varibale declartion rule


4.Function declartio hoisting
sayhello()
function sayhello(){
	console.log("sayhello")output=>sayhello
}

Function declartion are fully hoisted means both the functins name and it;s body are
hoisted on the top of the scope
we can call sayhello() before the decaltion of the function

5.Fucntions expressins wth var

console.log(sayhello)
sayhello()=>TypeError: sayhello is not a function
var sayhello=function(){
	console.log("sayhello")
}
sayhello()


. 'var sayhello' is hoisted with undefined  on the top of the scope 
.console.log(sayhello) gives undefined
.trying to call sayhello() before the function body available gives error
.After the functions body is assigned to sayhello
so calling sayhello()  gives the output 


6 Functions expressions with let


console.log(sayhello)//Refernece Error cannot acces sayhello before initilization
sayhello()//Refernece Error cannot acces sayhello before initilization
let  sayhello=function(){
	console.log("sayhello")
}
sayhello()

Rules same like let hoisitng
.'let sayhello' is declartion is hoisted on the top of the scope but not initilzaed it is in temporal dead zzone
.console.log(sayhello) gives Refernece Error
.sayhello() gives refence error
.After the functions body is assigned to sayhello
so calling sayhello()  gives the output 

7. Hoisting on Function scope 

function testScope(){
	 
	 console.log(a);//undefined
	 console.log(b);//refernce error
     console.log(c);//SyntaxError: Missing initializer in const declaration
     console.log(d)//Refernce eror 
       or 
    console.log(a,b,d) or you can write like this ,this looks complex 
    var a=1;
    let b=10;
    const c;
    const d=10;
}

testScope()


'var a' is hoited on the top of the function scope and contain 'undefined'
'let a '  is hoisted on the top of the scope  and in temporal dead zone
'const d ' is hoisted on the top of the scope and in temporal dead zone

    console.log(a);//undefined
	console.log(b);//Refernece Error cannot acces variable 'b' before initilization
    console.log(d)//Refernece Error cannot acces variable 'd' before initilization 

