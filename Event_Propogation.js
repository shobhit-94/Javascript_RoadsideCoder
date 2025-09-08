// Q-1 What is event propogation
/*
Event Propogation is how event travels through the DOM
when something happens (like click)

It has three phases:
a)capturing(trickling)->Event goes from top to  down towards the target element
b)Target->Event reaches the exact click
c)Bubbling->Event goes back up from the target element  to top
*/
const div = document.querySelector("div");
const form = document.querySelector("form");
const button = document.querySelector(".btn1");
/*
// console.log ki jagah alert hi lagao alert se sahi lag ra hai
div.addEventListener("click", () => {
//   console.log("div");
  alert("div")
});
form.addEventListener("click", () => {
//   console.log("form");
    alert("form")
});
button.addEventListener("click", () => {
//   console.log("button");
  alert("button")
});
*/
//Q-2 What is event.target vs this.target vs event.currentTarget
//event.target=from where the bubbling starts
//this.target=whcih listner is running if div then "div" if form then "form" if button then "button"
//event.currentTarget =same as this.target
// div.addEventListener("click",func);
// form.addEventListener("click", func);
// button.addEventListener("click",func);

// function func(event){
//     alert(
//       `event.target=${event.target.tagName}
//        this.target=${this.tagName}
//        event.target=${event.currentTarget.tagName}
//         `
//     )
// }

//Q-3 What is event capturing/Trickling
//Defination uper hai
// capturing->top to bottom towards target Element
/*
div.addEventListener("click", () => {
  alert("div");
},{capture:true});

form.addEventListener("click",()=>{
    alert("form")
},{capture:true})

button.addEventListener("click",()=>{
    alert("button")
},{capture:true})
*/

//Q-4 How to stop event bubbling and capturing
// a) e.stopPropagation() prevent the event to bubbles up
// b) e.stopImmediatePropagation() prevnt the event to bubble to parent and also if other listner attach to that same elemnt
//just like here in fom then it diabled means other listner not work

// Note agar samene element pe 2 listners lagae hai topehle vo vchalge jo pehle(uper likha hai)
//here button->form->form hai->div->div hai
/*
div.addEventListener("click", () => {
  alert("div");
});
div.addEventListener("click", () => {
  alert("div hai");

});
form.addEventListener("click", (e) => {
  alert("form");
  e.stopPropagation()//ye sirf parent tak nahi zane dega or dono listners run honge
// e.stopImmediatePropagation()//ye parent tak nahi jane dega or dusra listner ko bhi disabled ker dega
});
form.addEventListener("click", (e) => {
  alert("form hai ");
//   e.stopPropagation()
});

button.addEventListener("click", (e) => {
  alert("button");
//   e.stopPropagation()
});
*/

// Q-5 What is event deligation and wher it is used

//if i have let say 10 child of a prent element and i have to attach the listner
// on all of these then one by one doing makes code messy
//so use event delgation concept and ttacj the listner on one
//and in JAvascript theought  e.target and other prperties of (e)

//interview.html me html or css likhi hai
document.querySelector(".products").addEventListener("click", (e) => {
  //console.log(e) kp pado usme dab dikhega
  console.log(e); //PointerEvent {isTrusted: true, pointerId: 3, width: 1, height: 1, pressure: 0, …}
  console.log(e.target); //<span class="mobile">…</span>flex
  console.log(e.target.tagName); //tagName:"SPAN"
  console.log(e.target.children[0]); //<b>mobile</b>
});

//Q-6 first form runs then button then div
//Soloution->bas jaha se start kerna hai waha pe capture:true lagado
//to pehle waha se capture hoga from target element to top->down then bubbling start hoga from target element to up
//Note yaha bhi agar same elemnt pe do listner hai to pehle jo uper likha hao vo vhalga then niche wala

div.addEventListener("click", () => {
  alert("div");
});
// div.addEventListener("click", () => {
//   alert("div hai");

// });
form.addEventListener("click", (e) => {
  alert("form");
});
form.addEventListener(
  "click",
  (e) => {
    alert("form hai ");
  },
  { capture: true }
);

button.addEventListener("click", (e) => {
  alert("button");
});




//Q-7 Create a modal which closes by clicking on neagitive spaces
//neagitive spaces means outside the model-container 

document.querySelector(".model-btn").addEventListener("click", (e) => {
  console.log(e);
  // console.log(e.target.style)
  // e.target.style.display='block'
  //hum slibling ko bhi access ker sakte hai
  console.log(e.target.nextElementSibling);
  console.log(e.target.nextElementSibling.className);
  e.stopPropagation()
  toggle(e, true);
});
toggle = (e, value) => {
  if (value) e.target.nextElementSibling.style.display = "block";
  else e.target.children[1].style.display = "none";
};
document.querySelector(".model").addEventListener("click", (e) => {
  console.log(e);
  // console.log(e.target.style)
  // e.target.style.display='block'
  //hum slibling ko bhi access ker sakte hai
//   console.log(e.target.nextElementSibling);
//   console.log(e.target.nextElementSibling.className);
// console.log(e.target.children[1])  
toggle(e, false);
});




//ye asa hi bana diys maine  ki body pe bhi kahi ho to close ho zaega
document.querySelector("body").addEventListener("click", (e) => {
  console.log("hello");
 document.querySelector('.model-container')
.style.display='none'

});
