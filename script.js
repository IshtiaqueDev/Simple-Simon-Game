let gameSeq=[];
let userSeq=[];
let btns=['red','yellow','green','purple'];
let start=false;
let level=0;
let body=document.querySelector("body");
let h2=document.querySelector("h2");
let box=document.querySelectorAll(".btn");
body.addEventListener("keypress",function(){
    if(start==false){
      console.log("Game Started");  
    start=true;

    levelup();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
}

function levelup(){
    level++;
    h2.innerText=`Level ${level}`;
    let randomIndex=Math.floor(Math.random()*3);
    let randomColor=btns[randomIndex];
    let randbtn=document.querySelector(`.${randomColor}`);
     console.log(randomIndex);
    console.log(randomColor);
   console.log(randbtn);
    btnFlash(randbtn);
}

function buttonPress(){
    console.log(this);
    let btn=this;
    btnFlash(btn);
}

for(btn of allBtn){
btn.addEventListener("click",buttonPress);
}