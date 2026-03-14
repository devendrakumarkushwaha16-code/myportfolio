const roles = [
"Full Stack Developer",
"Web Developer",
"AI Developer"
];

let i = 0;
let j = 0;
let currentRole = "";
let isDeleting = false;
let speed = 100;

function type(){

currentRole = roles[i];

if(!isDeleting){
document.querySelector(".typing").textContent =
currentRole.substring(0,j++);
}else{
document.querySelector(".typing").textContent =
currentRole.substring(0,j--);
}

if(j == currentRole.length){
isDeleting = true;
speed = 1500;
}
else if(j === 0){
isDeleting = false;
i++;
if(i === roles.length){
i = 0;
}
speed = 100;
}

setTimeout(type,speed);
}

type();