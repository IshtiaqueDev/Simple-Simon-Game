let gameSeq=[];
let userSeq=[];
let colors=['red','yellow','green','purple'];
let gameStart=false;
let level=0;
let score=0

let p=document.querySelector("p");
let box=document.querySelectorAll(".box");
let body=document.querySelector("body");
let h2=document.querySelector("h2");
let h1=document.querySelector("h1");
body.addEventListener("keypress",function(){
    if(gameStart==false){
        levelup();
        gameStart=true;
    }
});



h1.addEventListener("click",function(){
    if(gameStart==false){
        levelup();
        gameStart=true;
    }
}) ;




function levelup(){
    level++;
    h2.innerText=`Level ${level}`;
    NumSel();
    p.innerText=`Score:${score}`
}

function NumSel(){
    let idx=Math.floor(Math.random()*4);
    let color=colors[idx];
    gameSeq.push(color);
    console.log(color);
    let colorBox=document.querySelector(`.${color}`);
    console.log(colorBox);
    blink(colorBox);
    userSeq=[];
}

function blink(btn){
         btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },1000);
};

for(btn of box){
    btn.addEventListener("click",userClick);
}

function userClick(){
    if(level==0){
        alert('Plz Start the Game By Clicking the Heading or Pressing any Key ! ');
        return;
    }
    let user=this;
    console.log(this);
    blink(user);
    let userCl=user.getAttribute("id");
    console.log(userCl);

    userSeq.push(userCl);
    checkAns(userSeq.length-1);
};

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        console.log("Same Value");
        if(userSeq.length==gameSeq.length){
            setTimeout(()=>{
                levelup();
            },1000);
            score+=2;
        }
    }else{
        console.log("Loose");
        h2.innerText="Game Over! Click any key to start again";    
        score=0;    
        p.innerText=`Score:${score}`
        gameStart=false;
             userSeq=[];
            gameSeq=[];
            level=0;
    }
}