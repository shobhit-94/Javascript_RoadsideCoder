//What is debouncing in javscript
//Debouncing are the traffic controllers for functins in javscript
//in real-life example in e-commerce website we type in search box
//if we implemented seaching for every key we type then it will do
// to much unneccessary calls so to prevent this
// we use debouncing ,In debouncing if there is a delay in typing for some milliseconds
// only then it do seach calls

//What is throttling in javscript
//throttling in javascript is a traffic controllers in javascipt
//it limits the time for calling the function
//if the function is call in that time-interval then the function is call
//if function is call in b/w the time-interval defined than function is not call
//throttling only runs function on evry 200ms no matter how many times the
//event is fire
//It keeps the event smooth and prevent overload and amily used
//in web page scrolling
//Used in events:
//window resize events
//scroll events
//Button clicks events(to prevent multiple submissions)
//In API calls(to limit api calls)

//differnece b/w debouncing and throttling
// debouncing waits  before running the functions good for using after  typing stops in search-box
//continously runs for a fixed interval of time good for scrolling the web page

//debouncing example
/*
function debounce(func, delay) {
  let timer; //stores the timeout ID
  return function (...args) {
    clearTimeout(timer); //clear any previous timer
    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
function search(query) {
  console.log("searching for: " + query);
}
const debouncedSearch = debounce(search, 500);
document.getElementById("searchInput").addEventListener("input", (e) => {
  debouncedSearch(e.target.value);
});
--------------------
// throttling example
//ise run kerne ke liye dimesions change kero chrome me jake
//dekho yaha per event (resize liya hai) tum scrolling-page ko bhi le sakte hai
function throttle(func, limit) {
  let inthrottle = false; // flag to check if we are in cooldown or not
  return function () {
    if (!inthrottle) {
      func();
      inthrottle = true; //start cooldown
      setTimeout(() => {
        console.log("2");
        inthrottle = false; //end cooldown ,ready to run functions
      }, limit);
    }
  };
}
console.log("3");
function handleResize() {
  console.log("Window resized");
}
const throttledResize = throttle(handleResize, 5000);
window.addEventListener("resize", throttledResize);
console.log("1");
*/
// output
//When we re-size the window then
//1 and 3 prints all async code
//after handleResize() runs and console.log("Window resized")
//settimout() runs and cooldown starts for 2 sec no call is made if event is trigered (resize the window) in b/ this time
//after 5 sec (2 prints) colldown end and evennt(resize window) is ready to triggered

// let btnpressed = 0;
// let triggered = 0;
// document.getElementById("clickhere").addEventListener("click", (e) => {
//   btnpressed = btnpressed + 1;
//   document.getElementById("btn").children[0].textContent = btnpressed;
//   console.log(btnpressed);
//   console.log("hello");
// });
// console.log(btnpressed);

// Question:1 debounce()
const btn = document.querySelector(".increment_btn");
const btnpress = document.querySelector(".increment_Pressed");
const triggered = document.querySelector(".increment_count");
let button_press = 0;
let triggered_btn = 0;
let timer = 0;
let inthrottle = false;

// debounce  me ek har world ke typing ke baad tak agar ek particular delay
// tak  agar koi event typing nhi hui to trigger_btn(ya jo bhi kaam hum kerna chahhte hai) vo hoga
// agar delay ke bich me hi khuch type ker diya tab nhi hoga
function debounce() {
  clearTimeout(timer);
  timer = setTimeout(() => {
    triggered_btn = triggered_btn + 1;
    triggered.textContent = triggered_btn;
  }, 600);
}

//Throttle me  ek fix time tak button disabled rahega uske baad enabled hoga
//scrolling me kam aata hai 
// Question:2 throttle()
function throttle() {
  //   clearTimeout(timer);
  if (!inthrottle) {
    triggered_btn = triggered + 1;
    triggered.textContent = triggered_btn;
    inthrottle = true; //ab click ko off(disabled)  ker diya koi click kaam ni kerga ,jab tak 600ms complete pure na ho zae
    setTimeout(() => {
      inthrottle = false; //600ms baad vapis click ko  start ker diya
    }, 600);
  }
}
btn.addEventListener("click", (e) => {
  button_press = button_press + 1;
  btnpress.textContent = button_press;
  debounce();
});


