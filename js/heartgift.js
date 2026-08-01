let scene;
let camera;
let renderer;

let heart;

let opened=false;



function createHeartShape(){


let shape=new THREE.Shape();


shape.moveTo(0,0);



shape.bezierCurveTo(

0,
1.2,
-2,
1.5,
-2,
-0.2

);



shape.bezierCurveTo(

-2,
-1.5,
0,
-2.5,
0,
-3

);



shape.bezierCurveTo(

0,
-2.5,
2,
-1.5,
2,
-0.2

);



shape.bezierCurveTo(

2,
1.5,
0,
1.2,
0,
0

);



return shape;


}




function init(){


scene=new THREE.Scene();



camera=new THREE.PerspectiveCamera(

45,

1,

0.1,

100

);



camera.position.set(

0,
0,
7

);




renderer=new THREE.WebGLRenderer({

canvas:
document.getElementById("giftCanvas"),

alpha:true,

antialias:true

});



renderer.setSize(

400,
400

);





// Lights

let light=new THREE.PointLight(

0xffffff,

3

);


light.position.set(

3,
5,
5

);


scene.add(light);



let ambient=new THREE.AmbientLight(

0xffffff,

1

);


scene.add(ambient);





// Heart Box Geometry

let geometry=new THREE.ExtrudeGeometry(

createHeartShape(),

{

depth:1,

bevelEnabled:true,

bevelThickness:.15,

bevelSize:.12,

bevelSegments:5

}

);





let material=new THREE.MeshPhongMaterial({

color:0xff1744,

shininess:120

});





heart=new THREE.Mesh(

geometry,

material

);



heart.rotation.x=Math.PI;


heart.rotation.y=-0.15;



scene.add(heart);




animate();


}




function animate(){


requestAnimationFrame(animate);



renderer.render(

scene,

camera

);


}





// Open Box

document
.getElementById("heartGift")
.onclick=function(){



if(opened)
return;


opened=true;



// small opening effect

heart.position.y=0.3;



document
.querySelector(".inside-icons")
.style.display="block";



};





function go(page){

window.location.href=page;

}



init();