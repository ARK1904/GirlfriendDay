let text = `

My Love ❤️


I promise to always be there for you.

I promise to make you smile even on difficult days.

I promise to respect you, support you and keep choosing you.

Thank you for becoming such a beautiful part of my life.

No matter what happens, you will always have a special place in my heart.

Forever yours ❤️

`;



let index=0;



function typePromise(){


if(index < text.length){


document
.getElementById("promiseText")
.innerHTML += text.charAt(index);


index++;


setTimeout(typePromise,50);


}


}



typePromise();





function back(){

window.location="gift.html";

}




// Rose petals

function createRose(){


let rose=document.createElement("div");


rose.innerHTML="🌹";


rose.style.position="fixed";


rose.style.left=Math.random()*100+"vw";


rose.style.top="-30px";


rose.style.fontSize=

20+Math.random()*25+"px";


rose.style.animation=

"fall 5s linear";



document.body.appendChild(rose);



setTimeout(()=>{

rose.remove();

},5000);



}



setInterval(createRose,700);