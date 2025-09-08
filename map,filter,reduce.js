// map,filter,reduce
// what is map
 

 /*const nums=[1,2,3,4];

 const doubled=nums.map((num,i,arr)=>{
 	return num*2
 })
           OR
 const doubled=nums.map((num,i,arr)=>num*2);
 console.log(doubled);

Callback:A function runs on each element
num:The current element whcih is beging processed
i:The index of the current element
arr:The orignal array

When to use 
.Trnasforming data like converting an array to from lowercase to uppercase


---------------------------------------------------

What is filter

const nums=[1,2,3,4,5,6,7,8,9,10];

const even=nums.filter((num,i,arr)=>{
  return  num%2==0
   })
  or
const even=nums.filter((num,i,arr)=>num%2==0)
console.log(even)


Callback,i,arr:same as map

when to  use:
.when when we need to keep only some elements based on the condtion
like filtering even numbers from an array,or users who are online 


---------------------------------------------------------------

What is reduce 

const nums=[1,2,3,4]

const sum=nums.reduce((acc,num,i,arr)=>acc+num,0)

console.log(sum)

// Callback:same as above
// acc(acuumulator):the accumulated/calculated result so far
// num:the current elements
// i:the inde of the current elements
// arr:The orignal Array
// Intialvalue :from where the result calulation is stat if not provided then
//  accumulator take the first elemet of the array


When to use :
when we need only single result like summing up the numbers ,count occourences of any specific number,


Example Count the occourencse of each elements

const fruits=['apple','banana','apple','orange']
const occourences=fruits.reduce((acc,fruit)=>{
	acc[fruit]=(acc[fruit]||0)+1

	return acc
},{})
console.log(occourences)

---------------------------------------------
map vs array


keypoints
Map
-Map returns a new arrray
-It is used when we have to trnasform the the data like converting strings to uppercase ,doubling numbers
-In map chaining is possible  because it return array so we can apply chainning by using filter and reduce

forEach
-ForEach doesn't returns a new array
-it is used to perform actions without transforming the values and doesn't want a new array
-In map we can't apply chainng becasue it doesn't returns a new array

exapmle to compare

Map

const numbers=[1,2,3];
const squared=numbers.map((num)=>num*num)
console.log(squared)

forEach 
const numbers=[1,2,3];
const result=[]
numbers.forEach((num)=>result.push(num*num))
console.log(result)


With map you get the new array automatically but with for-each
you have to manually create a new array
map returns a new array 
forEach return undefined for result we have to manually create a new array and push values in it


---------------------------------
Chaning and output based questions for interview
*/
let students=[
{name:'piyush',rollnumber:31,marks:80},
{name:'jenny',rollnumber:15,marks:69},
{name:'kaushal',rollnumber:16,marks:35},
{name:'Dilpreet',rollnumber:7,marks:55},
];
/*
Question 1-Convert to uppercase only names of the students

By Map
const name=students.map((student)=>{
	return student.name.toUpperCase();
})
 console.log(name)
  OR
  BY for-loop
let names=[]
for (let i=0;i<students.length;i++){
	names.push(students[i].name.toUpperCase())
}
console.log(names)

Question 2-Return only those records who scored more than 60 marks



const records=students.filter((student)=>student.marks>60)
const records=students.filter((student)=>{
	return student.marks>60
})

Question 3- Return only those records who scored more than 60 marks
 and rollnumber greater then 15
const records=students.filter((student)=>student.marks>60 && student.rollnumber>15)
console.log(records)

Question 4- Sum of marks of all students
const sum_marks=students.reduce((acc,student)=>{
	return acc=acc+student.marks
},0)
const sum_marks=students.reduce((acc,student)=>(acc=acc+student.marks),0)
console.log(sum_marks)

Question 5- Sum of marks of all students

const names=students.filter((student)=>{
     if(student.marks>60)
	return student
}).map((student)=>student.name)
 
OR 
const names=students.filter((student)=>student.marks>60)
.map((student)=>student.name)
console.log(names)


Question 6 - Return total marks of students with marks
greater then 60 after that 20 marks have been added to those who scored less than 60

First calulate what we have to do
-find student who have less than 60 and add 20 marks in it
-now find from total who scored greater than 60 and this is after adding 20 marks 
-now sum the marks who have greater then 60 marks


const total=students.map((student)=>{
	if(student.marks<60){// find sudnets who have less than 60 and increase them +20
		student.marks= student.marks+20
	}

   return student
})
.filter((student)=>student.marks>60)//now from total find the student who have greater then 60
.reduce((acc,student)=>(acc=acc+student.marks),0)//now sum the marks who have graeter then 60

console.log(total)
*/