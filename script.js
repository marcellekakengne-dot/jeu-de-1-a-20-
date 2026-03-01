let a = Math.floor(Math.random ()* 21)
let essaie= 0

function devinette(){

let nombresecret= Number(document.querySelector(".guess").value)
console.log("devinette");
console.log("clic");
console.log("message");
essaie++
if (nombresecret < a){
    document.querySelector(".message").textContent=" Ce nombre est plus petit que le nombre secret 😥 "
}
else if (nombresecret > a) {
    document.querySelector(".message").textContent="Ce nombre est plus grand que le nombre secret 😒"
}
else {const change= document.querySelector(".change");
  const message=document.querySelector(".message");
   message.textContent = " Bravo !!! vous avez trouve le nombre secret !😝  "

    document.body.style.backgroundColor = "green"; 
    change.textContent= "VICTORY !!!🎉🎉❤️"
    message.classList.add("bounce");
    change.classList.add("bounce");
    
}
document.querySelector(".essaie").textContent = essaie
}
function again() {
let message = document.querySelector(".message");
message.classList.remove("bounce");
 document.querySelector(".change").textContent="Guess My number 🎮🕹️!";
 document.querySelector(".message").textContent= "Start guessing...";
 document.body.style.backgroundColor = "" ;
 document.querySelector(".guess").value = "" ;
document.querySelector(".essaie").textContent="...";
 nombreSecret = Math.floor(Math.random() * 21) ;
}
