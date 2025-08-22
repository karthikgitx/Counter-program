const increase=document.getElementById("increase");
const reset=document.getElementById("reset");
const decrease=document.getElementById("decrease");
const zero=document.getElementById("zero");
let count=0;
increase.onclick=function(){
    count++;
    zero.textContent=count;
}
decrease.onclick=function(){
    count--;
    zero.textContent=count;
}
reset.onclick=function(){
    count=0;
    zero.textContent=count;
}