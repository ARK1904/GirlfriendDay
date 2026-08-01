// CHANGE THIS TO YOUR SPECIAL DATE
const PASSWORD = "02/05/2025";

const input = document.getElementById("password");

input.addEventListener("keypress", function(e){

if(e.key==="Enter"){

checkPassword();

}

});

function checkPassword(){

const card=document.getElementById("card");

if(input.value===PASSWORD){

window.location="gift.html";

}else{

card.classList.add("shake");

setTimeout(()=>{

card.classList.remove("shake");

window.location="wrong.html";

},500);

}

}

// Floating Hearts

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

document.querySelector(".hearts").appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,300);
