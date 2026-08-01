const iconContainer=document.getElementById("iconContainer");
const giftBox = document.getElementById("giftBox");

let opened = false;

giftBox.addEventListener("click", () => {

    if(opened) return;

    opened = true;
    setTimeout(()=>{

iconContainer.classList.add("show");

},900);

    giftBox.classList.add("open");

    createSparkles();

});


function createSparkles(){

    for(let i=0;i<30;i++){

        const sparkle=document.createElement("div");

        sparkle.className="sparkle";

        sparkle.innerHTML=Math.random()>0.5?"✨":"⭐";

        sparkle.style.left=(130+Math.random()*40)+"px";

        sparkle.style.bottom="90px";

        sparkle.style.animationDelay=(Math.random()*0.5)+"s";

        document.querySelector(".gift-box").appendChild(sparkle);

        setTimeout(()=>{

            sparkle.remove();

        },2200);

    }

}
const icons=document.querySelectorAll(".gift-icon");

icons.forEach(icon=>{

icon.addEventListener("click",function(e){

e.preventDefault();

const destination=this.href;

this.classList.add("clicked");

heartBurst(this);

setTimeout(()=>{

document.body.style.opacity="0";

},250);

setTimeout(()=>{

window.location=destination;

},700);

});

});
function heartBurst(icon){

const rect=icon.getBoundingClientRect();

for(let i=0;i<15;i++){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=(rect.left+rect.width/2)+"px";

heart.style.top=(rect.top+rect.height/2)+"px";

heart.style.pointerEvents="none";

heart.style.fontSize="20px";

heart.style.transition="1s ease";

document.body.appendChild(heart);

const x=(Math.random()-0.5)*250;

const y=(Math.random()-0.5)*250;

requestAnimationFrame(()=>{

heart.style.transform=
`translate(${x}px,${y}px) scale(0.5)`;

heart.style.opacity="0";

});

setTimeout(()=>{

heart.remove();

},1000);

}

}