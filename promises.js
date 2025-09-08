//What is Promise

/*
A Promise in javascript isa an object that respresnts
the eventaual completion or failure of an asynchronous operation
and its resulting value

Example:
1.) We place the order like(starting the promise async operation)
2.) The book is processed and shiped (promise is pending)
3.) You Either recive the book or not rescive the book (promise is resolve or reject)

Synchronous vs Asynchronous Code
Synchronous code excutes line  by line on task at a time
and  blocks excution until easch task is not completed

console.log("start");
console.log("Middle");
console.log("End");
//start
//middle
//end



Aynchronous code excutes concurrently and allows multiple task
to excute at a same time  without blocking.
 which improve performance 


console.log("Start");
setTimeout(() => console.log("Middle"), 1000);
// setTimeout(() => console.log("Middle"), 0);//chahe 0 secod bhi likh lo tabh bhi pehle sync code phir async code excute honge
console.log("End");


//chahe tum yaha pe kitine bhi sec lagao javascript ek single threaded language hai isliye pehle synchrnous code
//excute honge or phir asynchronous code or setTimeout ek asynchronous code hai
Start
End
Middle



Call back need

console.log("Start");

function ImportantAction(username) {
  setTimeout(() => {
    console.log("hello")//afetr 1 sec
    return `Subscribe to ${username}`;
  }, 1000);
}
const message = ImportantAction("Roadside Coder");
console.log(message);
console.log("stop");

//⚡Interview-style answer:
//Nothing shows after 2 seconds because the return inside setTimeout only returns to the timer callback, not to the outer function. The outer function finishes immediately and returns undefined. To see the result later, you need to log it 
//inside the callback, or use a callback function, a Promise, or async/await.



//Soloution use Call-back

console.log("Start");

function ImportantAction(username,callback) {
  setTimeout(() => {
    // console.log("hello")//afetr 1 sec
    // return `Subscribe to ${username}`;
    callback(`Subscribe to ${username}`)

  }, 1000);
}
const message1 = ImportantAction("Roadside Coder",function(message){
    console.log(message)
});
// console.log(message);
console.log("stop");


----------------------------
Callback hell problem

console.log("Start");

function ImportantAction(username, callback) {
  setTimeout(() => {
    // console.log("hello")//afetr 1 sec
    // return `Subscribe to ${username}`;
    callback(`Subscribe to ${username}`);
  }, 1000);
}

function likeTheVideo(Video, callback) {
  setTimeout(() => {
    // return `Like the ${Video} video`
    callback(`Like the ${Video} video`);
  }, 2000);
}

function shareTheVideo(Video, callback) {
  setTimeout(() => {
    // return `Like the ${Video} video`
    callback(`Share this ${Video} video`);
  }, 3000);
}

ImportantAction("Roadside Coder", function (message) {
  console.log(message);
  likeTheVideo("Javascript Interview questions", function (message) {
    console.log(message);
    shareTheVideo("Javascript Interview questions", function (message) {
      console.log(message);
    });
  });
});

console.log("stop");


agar mai asa likhta to pehle 
jaise abhi dono function ko alaga alag jagah se call ker rah hu to flow ye rehga
pehle sara sync code chal jaega phir async code chalgea jiska kam timiing ho
 
ImportantAction("Roadside Coder",function(message){
    console.log(message)
    likeTheVideo("Javascript Interview questions",function(message){
    console.log(message)
})
});


console.log("start");
const sub = new Promise((resolve, reject) => {
  setTimeout(() => {
    const result = true;
    if (result) {
      resolve("Subscribed to road side coder");
    } else {
      reject(new Error("why not suscribed"));
    }
  }, 1000);
});
console.log(sub);
sub
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    throw new Error(err); //ye error throw ker ra hai jo console me dikh ri hai
  });
console.log("stop");



console.log("Start");

function ImportantAction(username) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // console.log("hello")//afetr 1 sec
      // return `Subscribe to ${username}`;
      resolve(`Subscribe to ${username}`);
    }, 1000);
  });
}

function likeTheVideo(Video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // return `Like the ${Video} video`
      reject(`Like the ${Video} video`);
    }, 1000);
  });
}

function shareTheVideo(Video) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // return `Like the ${Video} video`
      resolve(`Share this ${Video} video`);
    }, 1000);
  });
}
console.log("stop");

//1st soloution of callnack hell.This is also a soloution of callback hell but this also looks messy

ImportantAction("Roadside Coder").then((res) => {
  console.log(res);
  likeTheVideo("Javascript Interview questions").then((res) => {
    console.log(res);
    shareTheVideo("Javascript Interview questions").then((res) => {
      console.log(res);
    });
  });
});

console.log("stop");

//Above method is a solotion also for callbackhell problem but somewhere
//in above method looks like messy also so for a clean code use the below 
//primise chainiing method
//2nd soloution of callback hell 
// promise chaining 
ImportantAction("Roadside Coder")
  .then((res) => {
    console.log(res);
    return likeTheVideo("Javascript Interview questions"); //ye likevideo() jo return kerga vo niches res me dikhega
  })
  .then((res) => {
    console.log(res);
    return shareTheVideo("Javscript interview questions"); //ye sharevideo() jo return kerga vo niches res me dikhega
  })
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err);
  });
  */

//3rd soloution of callback hell
//promise combinator
/*prommise combinator are static methods in javascript that helps
to work with multiple promises at once
//means using promise combinator we can fetch data from multiple apis at once
//it makes code cleaner 
// types-1.)Promise.all()
//2.)promise.allSettled()
//3.)Promise.race()
//4.)Promise.any()


//Promise.all()
it takes an array of promises and resolve if all primises get resolve
and fails if any single of them fails

Promise.all([
  ImportantAction("Roadside Coder"),
  likeTheVideo("Javscript interview questions"),
  shareTheVideo("Javscript interview questions"),
])
  .then((res) => {
    console.log("Response of all = ", res);
  })
  .catch((err) => {
    console.log("Promise failed ",err);
    throw new Error("Promise failed ",err);
  });

//Promise.race()
it takes an array of promises and resolves and reject with the result
of first fastest promise and ignores all the slower promises
it ignores the remaining after the first promise resolve

usecase->use for timeouts or fatest response scenarios

when you want the first fastes response either resolve or reject then use promise.race
and when you want the first fulfilled promise then use promise.any

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("done");
      reject("Timeout");
  }, 500);
});
const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // reject("Timeout");
     resolve("done");
  }, 600);
});
const  promise3= new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("Timeout");
  }, 700);
});

Promise.race([promise1, promise2,promise3])
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    throw new Error(err); 
  });
//It returns the result of the first promise that settles (either resolve OR reject).
//Since promise1 rejects at 500ms, it wins the race.
  
Promise.allSettled()

It takes an array of promise and wait for all settled(resolve or reject)
it return an array which shows which promisees is rejected or which primises is resolved

usecase->when you want to know the result of all promises even if some fails


const promise1=new Promise((resolve,reject)=>{
    resolve("success")
})
const promise2=new Promise((resolve,reject)=>{
    reject("fail")
})
const promise3=new Promise((resolve,reject)=>{
    resolve("success")
})
Promise.allSettled([promise1,promise2,promise3])
.then((result)=>{
    console.log(result)
})

//output
//(3) [{…}, {…}, {…}]
//0:{status: 'fulfilled', value: 'success'}
//1:{status: 'rejected', reason: 'fail'}
//2:{status: 'fulfilled', value: 'success'}
length:3
//[[Prototype]]:Array(0)

//Promises.any
it same as as promise.race but the differnce is that
Promise.race return the first fastest promise and reject all the slower promises
and promise.any returns the first fullfilled promise only and give
error if all rejected  if two primises fullfilled then it return one which fullfilled first

it doesm't care with the time while promise.race return the first fastest fullfilled
promise
usecase->whn you need atleast one success

when you want the first fastes response either resolve or reject then use promise.race
and when you want the first fulfilled promise then use promise.any

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("success1");
  }, 500);
});
const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("fails");
  }, 500);
});
const promise3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("success");
  }, 400);
});
const promise4 = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("fails");
  }, 500);
});
Promise.any([promise1, promise2, promise3, promise4])
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    throw new Error(error);//only if all rejected
  });


//async and await
async and await is the modern way to write Promise-based code
that looks like regular synchronous code

*async:put before a function to make it return a Promise
*await:Pause the function until a promise resolves
*uses try-catch  for error handling

Need of async and await
Chainig:Promises can lead to complex,hard-to-read like chaining
.then().then().then()
Readability:Nested promises can harder to understand


//Example to understand
function promise1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("success promise1");
    }, 1000);
  });
}
function promise2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("success promise2");
    }, 2000);
  });
}
function promise3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("success promise3");
    //   reject("fail promise3");
    }, 3000);
  });
}
const result = async () => {
  try {
    const message1 = await promise1();
    console.log(message1)
    const message2 = await promise2();
    const message3 = await promise3();
    console.log(message1, message2, message3);

    //If you want to start all 3 at same time then 
    //use Promise.all 
    //sarre promises ek sath start ho zaenge to 3 second bad print ho zaega
    // const [message1, message2, message3] = await Promise.all([
    //   promise1(),
    //   promise2(),
    //   promise3(),
    // ]);
    // console.log(message1, message2, message3);
  } catch (error) {
    throw new Error(error);
  }
};
result();




Output based questions
Q-1 What's the output ?

console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  resolve(2);
});

promise1.then((res) => {
  console.log(res);
});
console.log("end");
// start
//  1
// end
//  2
//Explanation:First all async code is run then Promise is created
//and run the console.log(1) then console.log(end) printed
//afetr that async code runs so resolve(2) runs and console.log(res)
//printed

Q-2 What's the output ?

console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  resolve(2);
  console.log(3);
});

promise1.then((res) => {
  console.log(res);
});
console.log("end");


// start
// 1
// 3
// end
// 2

Q-3 What's the output ?


console.log("start");

const promise1 = new Promise((resolve, reject) => {
  console.log(1);
  console.log(3);
});

promise1.then((res) => {
  console.log(res);
});
console.log("end");
// Explanation:
// we never call the resolve() or reject() so promise1 is always
// stays in pending see this console.log(promise1)
// start
// 1
// 3
// end

Q-4 What's the output ?

console.log("start");

const fn = () => {
  return new Promise((resolve, reject) => {
    console.log(1);
    resolve(2);
    console.log(3);
  });
};
console.log("middle")
fn().then((res) => {
  console.log(res);
});
console.log("end");
//Explanation
//function(fn) is a sync code so it runs 
start printed then middle then fn().then fn() calls from here then 
console.log(1) and console.log(3) then consol.log("end")
now async code starts
.then excuted and promise returns resolve(2) so console.log(res) printed

Q-5 What's the output ?


function job() {
  return new Promise(function (resolve, reject) {
    // resolve(); 
    // success1
    // success2
    // success3
    // success4
    reject();
    //Error 1
    //success 4
  });
}
let promise = job();

promise
  .then(function () {
    console.log("success 1");
  })
  .then(function () {
    console.log("success 2");
  })
  .then(function () {
    console.log("success 3");
  })
  .catch(function (err) {
    console.log("Error 1");
//   throw new Error("error is",err)  
})
  .then(function () {
    console.log("Success 4");
  })
//Explantion Promise already return =s rejected so .catch runs
//but we have bot used  thrrow new Error(err) we implented console.log(err)
//so chaiing continus after .catch


Q-6 What's the output ?

function job(state) {
  return new Promise(function (resolve, reject) {
    if (state) {
      resolve("success");
    } else {
      reject("error");
    }
  });
}
let promise = job(true); //ye .then me resolve("success") send kerga

promise
  .then(function (data) {
    console.log(data); //"succes" print
    return job(false); //ye .catch me reject("error") send kerga
  })
  .catch(function (err) {
    console.log("error is", err); //"error is error" print
    return "error caught"; //ye .then me "error caught" send kerga
  })
  .then(function (data) {
    console.log(data); // "error caught" print
    return job(true); //ye .then me resolve("success") send kerga
  })
  .then(function (data) {
    console.log(data); //"succes" print
  });
//Output
//  success
//  error is error
//  error caught
//  success

Q-7 What's the output ?


function job(state) {
  return new Promise(function (resolve, reject) {
    if (state) {
      resolve("success");
    } else {
      reject("error");
    }
  });
}
let promise = job(true);//resolve("success");

promise
  .then(function (data) {
    console.log(data);//"success"
    return job(true);//resolve("success");
  })
  .then(function (data) {
    if (data !== "victory") {
      throw "Defeat";//direct goes into .catch from here and carry "Defeat"
    }
    return job(true);
  })
  .then(function (data) {
    console.log(data);
  })
  .catch(function (err) {
    console.log(err);//"defeat"
    return job(false);// reject("error");
  })
  .then(function (data) {
    console.log(data);
    return job(true);
  })
  .catch(function (err) {
    console.log(err);//"error"
    return "Error Caught";//to confuse this is not reject so it go to .then with  "Error Caught" 
  })
  .then(function (data) {
    console.log(data);//"Error Caught"
    return new Error("test"); //to confuse.. this is not reject just a error message ,it directly goes to .then with  "test" 
  })
  .then(function (data) {
    console.log("success:", data.message);//success:test
  })
  .catch(function (data) {
    console.log("Error:", data.message);
  });

 // success
 // Defeat
 // error
 // Error Caught
 // success: test


 Q-8 What's the output ?
 Create a promise called first promise which will resolve the text 
 "first" then create another promise called second promise which will resolve our
 first promise which we have created earlier then we have to resolve our second
 promise and output to which we have to pass our first promise then print
 the first promise
 
const firstPromise=new Promise(function(resolve,reject){
    resolve("first")
})
const secondPromise=new Promise(function(resolve,reject){
    resolve(firstPromise)
  
})
secondPromise.then((res,rej)=>{
    return res
})
.then((result)=>{
    console.log(result)
})


 Q-8 re-write this .then().cathc() version into async and await with proper
 error handling ?
function loadJson(url) {
  return fetch(url).then((response) => {
    if (response.status == 200) {
      return response.json();
    } else {
      throw new Error(response.status);
    }
  });
}
loadJson("https://plus.unsplash.com/premium_photo-1697730409550-71858318f4c8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFyaWR3YXJ8ZW58MHx8MHx8fDA%3D")
.catch((err)=>{
    console.log(err)

})

//CONVERTED into async and await
async function loadJson(url) {
  const response = await fetch(url);
  if (response.status === 200) {
    return response.json;
  } else {
    throw new Error(response.status);
  }
}

(async()=>{
try {
   const data=await loadJson(
   "https://plus.unsplash.com/premium_photo-1697730409550-71858318f4c8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGFyaWR3YXJ8ZW58MHx8MHx8fDA%3D"
  );
  console.log(data)
} catch (error) {
  console.log(error);
}

})()

Q-9 promise recursion
Write a function that retris api call  upto 3 times
until it succeeds or fail completely

*/
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.5) resolve("success");
      else reject("fail");
    }, 1000);
  });
}
function retryFetch(attemptleft) {
  return fetchData()
    .then((res) => {
      return "Promise resolved";
    })
    .catch((err) => {
      if (attemptleft === 0) {
        return Promise.reject("No attempts left");
      }
      console.log(`Attempt Failed ${attemptleft - 1}`);
      return retryFetch(attemptleft - 1);
    });
}
retryFetch(3)
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log("error is ",error);
  });
