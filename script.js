console.log("JavaScript is connected!");

const BTN = document.getElementById("BTN");

if (BTN) {
  BTN.addEventListener("click", doSomething);
}

function doSomething() {
  alert("About Camryn coming up!");
}


const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (event) => {

const {width, height} = cursor.getBoundingClientRect()

cursor.style.left = `${event.clientX - width / 2}px`;
cursor.style.top = `${event.clientY - height / 2}px`;});


const HeaderTextElement = document.querySelector('.HeaderText');
HeaderTextElement.animate(
[
{ transform: "translate(0px, 10px) " },
{ transform: "translate(0px, 5px) " },
{ transform: "translate(0px, 10px) " }
], 
{ 
  duration: 2000, 
  iterations: Infinity 
}
);
