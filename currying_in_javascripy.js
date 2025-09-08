/*
Currying is technique in javscript where a function with multiple arguments
is converted into sequence of functions which is taking single arguments at a time

why use currying ?
It improves modularity,makes function re-usable,enchance readability


Example-1
function sum(a){
	return function(b){
		return function(c){
			return a+b+c
		}

	}
}
// const x=sum(2)
// console.log(x(3)(4))
// or
console.log(sum(2)(3)(4))

Example-2
function f(a){
	return function func(b){
		 console.log(`${a} and ${b}`)
	}
}

f(2)(3)//2 and 3


function f(a){
	return function func(b){
		// console.log(a,b)
		 console.log(`${a} and ${b}`)
	}
}
console.log(f(2))//[Function: func]
console.log(f(2)(3))//2 and 3
                    //undefined
f(2)(3)//2 and 3


Question-1 Design a function which gives the sum of all of this sum(2)(6)(1)


 function sum(a){
 	return function(b){
 		return function(c){
 			return a+b+c
 		}
 	}
 }
 console.log(sum(2)(6)(1))

Question-2 Design a function which gives the following opeartions
evaluate(("sum")(4)(2)")=6
evaluate(("subtract") (4)(2)")=2
evaluate(("Multiply") (4)(2)")=8
evaluate(("Divide") (4)(2)")=2



function evaluate(operation){
	return function(a){
		return  function(b){
			if(operation==="sum"){
			 return a+b	
			}
			else if(operation==="subtract"){
				return a-b
			}
			else if(operation==="multiply"){
				return a*b
			}
			else if(operation==="divide"){
                return a/b
			}
			else{
				return "Invalid Operator"
			}
		
		}
	}
} 

console.log(evaluate("multiply")(2)(3))
//Another way
const res=evaluate("multiply")
console.log(res(2)(3))


Question-3 Infinite Currying
Design a function which can solve infinite currying


function sums(a){
	total=a
 return function innersum(b){
  	if(b){
  		total=total+b
  		return innersum
  	}
  	else{ //means this () is recived,and we have to return the total sum 
  		return total
  	}
  }
}
console.log(sums(0)(2)(3)(4)(4)())


Question-4 Currying vs Partial functions

Currying defination from at top:

Example-:
function sum(a){
	return function(b){
		return function(c){
			return a+b+c
		}

	}
}
// const x=sum(2)
// console.log(x(3)(4))
// console.log(x(4)(5))

// or
console.log(sum(2)(3)(4))
console.log(sum(2)(4)(5))


Partial Application:

Partial application is technique in javscript where a first function take some arguments
and second funnctions takes rest of arguments


//yaha pe hume kerna to hai 3(a,b,c) ka sum lekin ye (partial Application) hai to fisrt wala function sum(a) ko le raha hai 
or second function rest of the argumnets lega return function(b,c,d,,, jitne bhi argumnt bache hai)
agar yhi chiz curry se solve kerni hoti to 3 function bante first sum(a),second function(b),third function(c)  
function sum(a){
	return function(b,c){
		return a+b+c
	}

}
const x=sum(2)
console.log(x(3,4))
console.log(x(4,5))

Differnce
each function take only single argumnet | here the second function takes one or more arguments
Produces a chain of functions,each taking single argument | produces a new function in which one or more arguments can be passed
used in step by step argumnet applicatins | use in function by pre-setting some values

// Question-5 Real word example of currying
//see currying.html file
// which is manipulating DOM


function updateElementText(id){
	return function(content){
		document.querySelector(`#${id}`).
		textContent=content
	}
}
const UpdateHeader=updateElementText('heading')
UpdateHeader("hello road side coder,How are you")

*/
function curry(fn){
	return function curried(...args){
		if(args.length>=fn.length)
			return fn(...args)//jab 4 arguments aa zaega tab fn ke ander jo sum() aaytha vo call hoga yaha se or charo ka sum recieveho zaega
	   else{
	   	 return function(...nextargs){ 
	   	 	   	 return curried(...args,...nextargs);
	    }
	   }
	}
}
/* const sum=(a,b,c,d)=>{
 	return (a+b+c+d)
 }
const totalsum=curry(sum)
//Different ways to call it
console.log(totalsum(1)(6)(5)(6))
console.log(totalsum(1,6)(5)(6))
console.log(totalsum(1,6,5)(6))
console.log(totalsum(1,6,5,6))

*/
const multiply=(a,b,c,d)=>{
	return (a*b*c*d)
}

const totalmul=curry(multiply)
//Different ways to call it
console.log(totalmul(1)(2)(3)(4));
console.log(totalmul(1,2)(3,4));
console.log(totalmul(1,2,3)(4));
console.log(totalmul(1,2,3,4));

/*
Initial Curry Setup:

curry(sum) returns the curried function.

-First Call totalsum(1):

args is [1]

fn.length is 4 (sum takes 4 parameters)

1 < 4 so it returns a new function that will accept more arguments

-Second Call (6):

Now args is [1, 6] (combined from previous and current)

2 < 4 so returns another function

-Third Call (5):

args is now [1, 6, 5]

3 < 4 so returns yet another function

-Fourth Call (6):

args is now [1, 6, 5, 6]

4 >= 4 so now it calls the original sum(1, 6, 5, 6)

This returns 1 + 6 + 5 + 6 = 18

*/

