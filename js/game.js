let score = 0;

let time = 30;

let gameOver = false;



const area =
document.getElementById("game-area");


const scoreText =
document.getElementById("score");


const timeText =
document.getElementById("time");




// Create hearts

function createHeart(){


if(gameOver)
return;



let heart=document.createElement("div");


heart.className="heart-game";


heart.innerHTML="❤️";



heart.style.left=

Math.random()*450+"px";



heart.style.top=

Math.random()*300+"px";



heart.onclick=function(){


score++;


scoreText.innerHTML=score;


heartExplosion(
heart.offsetLeft,
heart.offsetTop
);


heart.remove();



if(score>=20){

winGame();

}


};



area.appendChild(heart);



setTimeout(()=>{


if(heart)

heart.remove();


},2000);



}




let game=setInterval(()=>{


createHeart();


},700);




// Timer

let timer=setInterval(()=>{


time--;


timeText.innerHTML=time;



if(time<=0){

endGame();

}


},1000);




// Win

function winGame(){


gameOver=true;


clearInterval(game);

clearInterval(timer);



document
.getElementById("result")
.innerHTML=

"🎉 You Caught My Love ❤️<br> I Love You Forever 💕";



heartRain();



}




function endGame(){


if(gameOver)
return;


gameOver=true;


clearInterval(game);



document
.getElementById("result")
.innerHTML=

"Time Over 😢<br>Try Again ❤️";


}





function heartExplosion(x,y){


for(let i=0;i<10;i++){


let h=document.createElement("div");


h.innerHTML="💖";


h.style.position="absolute";


h.style.left=x+"px";


h.style.top=y+"px";


h.style.fontSize="25px";


area.appendChild(h);



setTimeout(()=>{

h.remove();

},700);



}

}





function heartRain(){


for(let i=0;i<50;i++){


let h=document.createElement("div");


h.innerHTML="❤️";


h.style.position="fixed";


h.style.left=Math.random()*100+"vw";


h.style.top="-20px";


h.style.fontSize="30px";


h.style.animation="fall 3s linear";


document.body.appendChild(h);



setTimeout(()=>{

h.remove();

},3000);


}


}




function back(){

window.location="gift.html";

}