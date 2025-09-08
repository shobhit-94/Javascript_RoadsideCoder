/*
What is Closures?
A Closures in Javascript is a function that remembers its lexical environment even when it is executed outside that lexical
environment.
Means Closures can acces variables from its outer function's scope,even after the outer function has completed execution

Another function->the ability of a functions to access the variables and functions which are lexically out of it's
scope is called closures 
Closures is created whenever new function is created
// Closure Example
function makeFunc(){
	const name="Mozilla";
function displayName(){
	console.log(name);
}
return displayName
}
const myFunc=makeFunc();

myFunc();

#Working
1.MakeFunc() do three things: 
	-create name="Mozilla" variable
	-create displaName() function
	-return displayName() function
2.myFunc() recieve displayName() function
3.myFunc() call means displayName() function call and name prints

-------------------------------------
Why Closure useful?

1.Closures hide variables from the global scope so that it can't be accessable globally 
and leads to (Data privacy)

2.Closures maintain data in between function calls without saving it 
to any global varibales and leads to (state persistance)


//Data Privacy example
Working:
1.createCounter() function is called:
  -it defines a private variables count
  -nobody can access it directly outside the function and it remberes it value between the 
   function calls which is Data privacy 
  -return  a object with 2 functions i.e increment(),getCount()
2.console.log(myCounter.increment());it updates count to 1  
3.console.log(myCounter.getCount()); it return the count 
  here count updated in increment() and remembers it's value and return in
  getcount() which is State Persistance 


function createCounter(){
	let count=0;//Private Variable 

	return {
		increment:function(){
			return ++count;
		},

		getCount:function(){
			return count;
		}

	}
}
const myCounter=createCounter();
console.log(myCounter.increment());
console.log(myCounter.getCount());

console.log(myCounter.count)//undefined because count is private variable and accessable only within the scope



//Practice examples
//Ques 1: What will be logged to console?

let count=0;
(function (){
	if(count==0){
		let count=1;
		console.log(count)
	}
	console.log(count)
})()

//concept of shadowing here let is only accessbile in which it is declared

------------------
//Ques 2: Write a function that would allow to do this?
    const addSix=createBase(6)
	addSix(10)//should return 16
	addSix(21)//should return 27


function createBase(a){
	 function addSix(val){
       return a+val;
	}
	return addSix
	//OR 
     return function addSix(val){
       return a+val;
	}
	 

}
const addSix=createBase(6)
console.log(addSix(10))
console.log(addSix(21))

Question-4  Time optimization

Without closures every time find a specific index,it runs a loop millions of times
and takes very long time
function find(index){
	let a=[]
	for(let i=0;i<1000000;i++){
		a[i]=i*i
	}
	console.log(a[index])
}
console.time('6')
find(6)
console.timeEnd('6')

console.time('12')
find(12)
console.timeEnd('12')


With Closer we can calulate the specfic postions in very less time
function find(){
	let a=[]
	for(let i=0;i<1000000;i++){
		a[i]=i*i
	}
    return function(index){
   		console.log(a[index])
    }
}

const clouser=find();
console.time('6')
clouser(6)
console.timeEnd('6')

console.time('12')
clouser(12)
console.timeEnd('12')
--------------------------------
Question-5  What is the output for it

function a(){
	for (var i=0;i<3;i++){
		setTimeout(function log(){
			console.log(i) 
		},i*1000)
	}
}
// 3
// 3
// 3

a()
-var has a functin scope when you so i is hoisted on the 
top of the function means only one copy of i is used throught the functions
-setTimeout is asynchronous so loop runs insatntly but setTimeout() schedules it to run after 
loop finsihes 
-at the end of loop(i<3) i has 3 so console.log(i) runs print 3 every one second

so the soloution for this is to use let becasue let has a block scope instead of 
function a(){
	for (let i=0;i<3;i++){
		setTimeout(function log(){
			console.log(i) 
		},i*1000)
	}
}
// 0
// 1
// 2
-var has a block scope  you so i is hoisted  on the 
top of the for loop in every iteration, means  every iteration has it's own copy of  i is used throught the functions
-(javascript is single threaded and excute code line by line in synchronous manner it uses a single call stack for code execution, the event loop pushes it into callback ques and check if call stack is empty then it push back the setTimeout()to call stack for execution)
setTimeout is asynchronous so loop runs insatntly but setTimeout() schedules it to run after 
loop finsihes 
-at the end of loop(i<3) because i is block scope so every copy of i has their own vales in memory which is i=0,i=1,i=2 so setTimeout(i) printed them one bu one after 1 seconds
a()

How would you use a Closure to create a private counter?


function counter(){
	var _counter=0;//we created a private variable _counter 

    function add(increment){
    	_counter=_counter+increment
    }
    function  get(){
    	return  "Counter = "+_counter
    }

    return{
    	add,
    	get
    }

}
const c=counter()
c.add(5)
c.add(10)
console.log(c.get())//15
// console.log(_counter)//var has a function scope ,can't be accesible outside the function scope
-var has a 
-we created a private variable _counter 
-and created two functions add() for adding in the _counter value and get() for getting the _counter value and return them both
-first we added 5 and 10 so _counter contain now 15 and then we get the value of _counter so 15 is printed

---------------------------------------------------
Question 6 Once function and it's polyfill
In Javascript 'once' function is a higher-order function that takes another functions as an argument
and returns a new function .This returned function will execute only one time no matter how many times we call it

purpose
-Initializations
-Event handlers that need to be trigeered only once for returning a specific reponse


we are going to implement it by using a closure to maintain a state variable that tracks 
the orignal function is already run one time or not

function once(fn){
	let called=false;

	return function(){
		if(!called){
			called=true
			fn.apply(this,arguments)//It calls the function which is passed previously on the first time(once(()=>console.log("hello world"))) which is in memory,It also Ensure the correct function is called
			//apply()
			//call()
			//bind() is available in every function in javascript
			//purpose apply() allows you to call a function with a specified 'this' value and pass arguments to the function as an array
		}
    }
}

const sayhello=once(()=>console.log("hello world"))
sayhello()
sayhello()
------------------------
Ouestion 7 Implement a cache/memoize function which will store result if it previously
calculated and if not then first it calulate and then store

function memoize(fn){
	
	const cache={};

	return function(...args){
		const key=JSON.stringify(args)
		if(cache[key]){
         console.log(`Returning cached result for ${key} is ${cache[key]}`);
		 return cache[key];
			
		}
		
		 result=fn.apply(this,args)//it calls the add function which is passed in the first time now that add is used to calulate result and then store it because the reuslt is not stored yet
			 cache[key]=result
			 return result
	}
}

const add=(a,b)=>{//add function is avavilable inside the memory and accessible to memoizeadd() scope because this is passing in argument of memoize(add)
console.log(`Calculating ${a} + ${b} and storing it `);
return a+b
}
 visulaize like this how cache stores 
cache=
{
    '2,3':5,
	'5,5':10,
	'5,9':14,
}


const memoizeadd=memoize(add)
memoizeadd(2,3)//Calculating 2 + 3 and storing it 
memoizeadd(2,3)//Returning cached result for [2,3] is 5
memoizeadd(5,5)//Calculating 5 + 5 and storing it 
memoizeadd(5,5)//Returning cached result for [5,5] is 10

Question-8 
Write a function createrCounter() that returns a function,which returns a running count
every time it is called
Counter Factory

function createCounter(){
	let count=0
	return function(){
     return count=count+1
	}
}

const count=createCounter()
console.log(count())//1
console.log(count())//2

Quetion -9
Show how closures can be used for data privacy
//Closures keep variables private and inaccessiable from outside scope ,only the returned function can access it ,
//here the balance variable is private and on;y accessible throughout the deposit,withdraw,checkbalance function

*/function Account(balance){
	
	return {
	
	 deposit:function(amount){
	 return balance=balance+amount
	},

 withdraw:function(amount){
	 return balance=balance-amount
	},
	 checkbalance:function(){
		return balance
	}


	}
}

	const myAccount=Account(100)
	console.log(myAccount.deposit(50))
	console.log(myAccount.deposit(50))
  console.log(myAccount.withdraw(50))
  console.log(myAccount.checkbalance())
  //balance can't be accesssed from outside
		
