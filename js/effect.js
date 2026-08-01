function createHeart(){


const heart=document.createElement("div");


heart.className="heart";


let hearts=[

"💔",
"💗",
"💖",
"🥀"

];


heart.innerHTML=
hearts[Math.floor(Math.random()*hearts.length)];


heart.style.left=
Math.random()*100+"vw";


heart.style.fontSize=
(20+Math.random()*35)+"px";


heart.style.animationDuration=
(5+Math.random()*5)+"s";



document.querySelector(".hearts")
.appendChild(heart);



setTimeout(()=>{

heart.remove();

},10000);


}



setInterval(createHeart,400);