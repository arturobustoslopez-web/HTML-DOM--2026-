//references
// Core variables
let count = 0;



const text= document.getElementById('text');
text.innerText = "Hej!";

text.style.color = "red";
const button = document.getElementById('button0');
//Events

button.addEventListener('click', () => {
  changeText();
  increaseNumber();
  updateNumber()
});

button.addEventListener('mouseover', () => {
  console.log("mouseover");
})






//Functions

function increaseNumber() {
  count+=1000;

  }

function updateNumber() {
  text.innerText = count.toString();
}

function changeText() {
  button.innerText = "Ouch!";
}


