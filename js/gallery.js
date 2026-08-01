const photos=[

{
img:"images/photo1.jpg",
msg:"The moment I fall in love with you AGAIN ❤️"
},

{
img:"images/photo2.jpg",
msg:"These faces you make is just too much 😍"
},

{
img:"images/photo3.jpg",
msg:"Every moment with you becomes a beautiful memory 💕"
},

{
img:"images/photo4.jpg",
msg:"I will always try to keep you this or more happy my Sweetheart 💕"
},

{
img:"images/photo5.jpg",
msg:"Your smile is my favourite thing in the world 😊"
},

{
img:"images/photo6.jpg",
msg:"Thank you for making my life happier 🌸"
},

{
img:"images/photo7.jpg",
msg:"My favourite person, my happiness, my forever ❤️"
}

];



function openPhoto(index){


document
.getElementById("popup")
.classList.add("active");


document
.getElementById("bigImage")
.src=photos[index].img;


document
.getElementById("message")
.innerHTML=photos[index].msg;



heartRain();

}




function closePhoto(){

document
.getElementById("popup")
.classList.remove("active");

}



function back(){

window.location="gift.html";

}




function heartRain(){


for(let i=0;i<40;i++){


let heart=document.createElement("div");


heart.innerHTML="❤️";


heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-20px";

heart.style.fontSize=
(20+Math.random()*30)+"px";


heart.style.animation=
"fall 3s linear";


document.body.appendChild(heart);



setTimeout(()=>{

heart.remove();

},3000);


}


}