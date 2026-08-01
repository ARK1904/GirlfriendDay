let message = `

My Love ❤️


Thank you for being the most beautiful part of my life.

You bring happiness, peace and endless smiles into my world.

Every memory with you is precious.

I hope we create thousands of more beautiful moments together.

Happy Girlfriend Day ❤️


Forever Yours 💕

`;



let index=0;



function typeText(){


if(index < message.length){


document
.getElementById("finalText")
.innerHTML += message.charAt(index);


index++;


setTimeout(typeText,50);


}

}


typeText();




// Voice message

function playFinalVoice(){

document
.getElementById("finalVoice")
.play();

}



// Restart

function restart(){

window.location="index.html";

}




// Fireworks

function fireworks(){


for(let i=0;i<10;i++){


let fire=document.createElement("div");


fire.className="firework";


fire.innerHTML="✨";


fire.style.left=

Math.random()*100+"vw";


fire.style.top=

Math.random()*80+"vh";



fire.style.setProperty(

"--x",

(Math.random()*400-200)+"px"

);



fire.style.setProperty(

"--y",

(Math.random()*400-200)+"px"

);



document.body.appendChild(fire);



setTimeout(()=>{

fire.remove();

},2000);


}



}



setInterval(fireworks,800);





// Hearts + roses

function createLove(){


let item=document.createElement("div");


let things=[

"❤️",

"🌹",

"✨",

"💖"

];


item.innerHTML=

things[Math.floor(Math.random()*things.length)];



item.style.position="fixed";

item.style.left=Math.random()*100+"vw";

item.style.top="-30px";

item.style.fontSize=

20+Math.random()*30+"px";


item.style.animation=

"fall 5s linear";



document.body.appendChild(item);



setTimeout(()=>{

item.remove();

},5000);


}



setInterval(createLove,300);