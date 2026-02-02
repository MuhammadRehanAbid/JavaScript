let a="Crazy";
let b="Amazing";
let c="Fire";

let i="Engine";
let j="Foods";
let k="Garments";

let x="Bros";
let y="limited";
let z="Hub";


const ran1=Math.floor(Math.random()*3) + 1;
const ran2 = Math.floor(Math.random() * 3) + 4;
const ran3=Math.floor(Math.random()*3)+7

if(ran1==1){
    var p=a;
}
else if(ran1==2){
    var p=b;
}
else if(ran1==3){
    var p=c;
}


if(ran2==4){
    var q=i;
}
else if(ran2==5){
    var q=j;
}
else if(ran2==6){
    var q=k;
}


if(ran3==7){
    var r=x;
}
else if(ran3==8){
    var r=y;
}
else if(ran3==9){
    var r=z;
}

console.log("Your Random Bussiness Name is : "+ p +" "+q+" "+r);
