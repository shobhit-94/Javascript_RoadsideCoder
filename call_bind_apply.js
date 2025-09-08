//Call,Bind,Apply
/*
Need of call

var obj={
	name:"piyush"
}

function sayhello(){
	return `hello ${this.name}`//it gives undefined because this always pointe to global object and in global name is not defined,
}                              // and we wants to use that obj name:piyush here so that 
console.log(sayhello())        //comes here the need of call() 



So here the soloution
var obj={
	name:"piyush"
}
function sayhello1(){
	return `hello ${this.name}`
}

function sayhello2( age){
	return `hello ${this.name} and age is ${age}`
}

console.log(sayhello1.call(obj))
console.log(sayhello2.call(obj,24))//we can also pass any number of argument here


!.)Call(arguments passed individually)
The call method invokes a function immediately and allows you to specify the value
of (this) and pass individual arguments
example program for understanding just above

usecase:
it is used when we wants to print the value of another object inisde our current object object
example program for understanding

const person={
 name:'alice',
 introduce:function(age){
 	console.log(`My name is ${this.name} and age is ${age}`)
 }	
}

 const anotherperson={
 	name:"bob"
 }
 person.introduce.call(anotherperson,20)//My name is bob and age is 20

2.apply()(arguments passed in array)
The apply method works same to call but it accepts arguments as an array instead of individual
arguments 


const person={
	name:"alice",
	introduction:function(age,profession){
		 return `Hello my name is ${this.name},my age is ${age} and profession is ${profession}`
	}
}
const anotherperson={
	name:"bob"
}

console.log(person.introduction.apply(anotherperson,[24,'software engineer']))


3.)bind()(for later execution)
The bind  method creates a new function with a fixed value of (this),
and it doesnot invoke the new function like call and bind ,it retuen a function
that can be called later

exapmple for understaning

const person={
	name:"Alice",
	intrduction:function(age, profession){
		return `Hello my name is ${this.name},my age is ${age} and my profession is ${profession}`
	}
}
const anotherperson={
	name:"Bob"
}
const bindfunc=person.intrduction.bind(anotherperson)//Only setting (this) here
console.log(person.intrduction.bind(anotherperson,24,"CS"))//returns [Function: intrduction]
// console.log(bindfunc())//Hello my name is Bob,my age is undefined and my profession is undefined
 console.log(bindfunc(24,"Software Engineer"))//Hello my name is Bob,my age is 24 and my profession is Software Engineer
console.log(bindfunc(24,"Mechincal Engineer"))//Hello my name is Bob,my age is 24 and my profession is Mechincal Engineer
*/

/*
Question:1 output?

const person={
name:"piyush"
}
function sayhi(age){
	return `${this.name} is ${age}`
}
console.log(sayhi.call(person,24))//piyush is 24 
console.log(sayhi.bind(person,24))//function:sayhi


Question:2 output?


const age=10
 var person={
 	name:"piyush",
 	age:20,
 	getAge:function(){
 		return this.age
 	}
 }

 var person2={
 	age:24
 }
 console.log(person.getAge.call(person2))//24
 console.log(person.getAge.apply(person2))//24
 console.log(person.getAge.bind(person2))//[Function:  getAge] bind always returns a new function
 
 
 console.log(person.getAge())//20

 Question:3 output?

	var  status="hello"

	setTimeout(()=>{
		const status="hi"

		const data={
			status:"fine",
			getstatus:function(){
				return this.status
			}
		}
	console.log(data.getstatus())
	console.log(data.getstatus.call(this))//prints hello in browser because this from here points to it's paraent object which is global object

	},0)
	Question:4 design a code which prints the animals and species of array
	the code question is here complete it
	const animals = [
	{ species: "Lion", name: "king" },
	{ species: "Whale", name: "Queen" },
	];
	function printanimals(i){
		this.print=function(){
			console.log(`#  ${i} ${this.species} : ${this.name}`)
		}
		this.print()
	}
	soloution 
	Explantion him printanimals ko call ke sath lopp se call kernge jisme 
	global pritn function ban rakha hai vo print ekr dega  species or names
	ko us object ke jo ith index pe pass hua hai animals[] array se
	
	
	const animals = [//animals array ke ander object hai
	{ species: "Lion", name: "king" },
	{ species: "Whale", name: "Queen" },
	];
	function printanimals(i){
		this.print=function(){//isse humne globally attach ker diya
			console.log(`#  ${i} ${this.species} : ${this.name}`)
		}
		this.print()
	}


	for (let i = 0; i < animals.length; i++) {
		printanimals.call(animals[i],i);//i hum ek argumnet hai jo pass ker re hai
										//animals[i] se object za raha hai jisko gobal me bana print() ke ander this.species or this.name point kernne lagega 
	}

	Question 8 Append an array with elements array

	const array=["a","b"];
	const elements=[0,1,2];

	//1 array.push(elements)//(3) ['a', 'b', Array(3)]
	// console.log(array)//it is pushing whole array which is wrong

	//2. array.push.apply(array,elements);//we know apply() takes an [] array as an argument
	// console.log(array)//Now apply is pointing to array and pushing elements[] array
    //1st argu array like object ,2md argu arguments in the form of array
	//3. array.push(...elements)//using spread operator
	// console.log(array)


Question 9 Append an array with elements array

 const numbers=[5,6,2,3,7]

//console.log(Math.max(numbers))//NaN
console.log(Math.max.apply(null,numbers))//7 
console.log(Math.max(...numbers))//7

Explanation
Interview-ready short answer:
*Math.max(numbers) fails because it expects numbers, not an array → gives NaN.
*Math.max.apply(null, numbers) works because apply spreads the array as individual arguments.
*Today, we use the spread operator: Math.max(...numbers) 



//Ouestion 7 output

function f(){
	console.log(this)//before f function points window but after f.bind(null)
}                    //ther is no change

let user={
	g:f.bind(null),//here bind retuns a new function 
}

user.g();


//Question 8 Output

function f(){
	console.log(this)//before this points to window and after f.bind(s) then 
}                   //f function points to s object
let s={
	person:"hello"
}

let user={
	g:f.bind(s),//here bind retuns a new function 
}

user.g();


//Question 8

function f(){
	console.log(this.name)
}
f=f.bind({name:"john"}).bind({name:"Ann"})//John
f()


//Question 9 fix line so that code work properlly
//Important

function checkpassword(success,failed){
	let password=prompt("password","")
	if(password == "hello"){
		console.log(this)//{name: 'piyush Agarwal', loginsuccessful: ƒ, loginfailed: ƒ}
		// console.log(`${this.name} logged in `)//piyush Agarwal logged in 
		success()//Functions lose their this context if passed around.only print "logged in"
		}
	else
		failed()//Functions lose their this context if passed around.
}

let user={
	name:"piyush Agarwal",
	loginsuccessful:function(){
		console.log(`${this.name} logged in `)
	},
	loginfailed:function(){
		console.log(`${this.name} failed to logged in `)
	}
}
const func=checkpassword.bind(user)
func(user.loginsuccessful,user.loginfailed)
//Now this is availabile through inside the check password function
//but when another function calls from there(loginsuccessful,loginfailed),
// then this will not avaible to them
//that's why it will print only logged in or failed to logged in


// console.log(func.this)//wrong this syntax
// console.log(checkpassword.bind(user))

//2.
//Now we also bind these functions to user objet so now this is available to 
//loginsuccessful or loginfailed callback both
func(user.loginsuccessful.bind(user), user.loginfailed.bind(user))

//3.
checkpassword(user.loginsuccessful.bind(user),user.loginfailed.bind(user))
//yah pe ye wala hi istemal kero kyuki checkpasswod me this ki requirement nhi hai
//wha ab this window ko hi point kerega


//Question 10 fix line so that code work properlly
partial application for login function here we have only one 
login function which print loginsuccessful when result is true
else login failed so how you call checkpassword() function so that this 
follow as mention above


function checkpasswod(ok,fail){
	let password=prompt("password?","")
	if(password==="hello")
		ok();
	else
		fail();
}
let user={
	name:"piyush Agarwal",

	login(result){
		console.log(this.name+(result ? " Login successful" : " login failed"))
	}
}
// checkpasswod(user.login(true),user.login(true))//this will not pass the callbacks to 
//checkpassword() this will only call the login() inside user object 
checkpasswod(user.login.bind(user,true),user.login.bind(user,false))


//Question 10 Explict binding with arrow function
In arrow function this doesnot have their own this they always points to it's
parent scope and here inside getageArrow() function points to global scope which is window
*/
const age = 10;
var person = {
  name: "piyush",
  getageArrow: () => {
    console.log(this.age);//undefined 
  },

  //Soloution for this in arrow wrap it inisde a normal function because normal function has points to age=24 becasue it is called like person.func.call() 
                                  
  // func(){
  // 	getageArrow=()=>{
  // console.log(this.age)
  // }
  //     getageArrow();
  //   },
  getAge: function () {
    console.log(this.age);
  },
};

var person2 = {
  age: 24,
};
person.getAge.call(person2);
person.getAge.call(person2);
person.getageArrow.call(person2);
























//Explanation:There is no thing like bind chaining
//once the function is binded with a particular object then
//it will not be point any other object

/* 
difference between call,bind and apply
call invokes  a fucntion immediatley and let them to pass this and 
arguments individually

apply is like call ,but arguments are passed as an array

bind does not invokes the function immediately ,it returns a  new
function that can be call later

*/
