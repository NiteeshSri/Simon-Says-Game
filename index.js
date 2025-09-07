let gameseq=[];
let userseq=[];
 
let started=false;
let level=0;
let h2=document.querySelector("h2");
let btns=["yellow", "red" , "purple" ,"green"];

document.addEventListener("keypress", function () {
  if(started==false){
    console.log("game is started");
        started=true;
      levelup();     
  }
});
 
function gameflash(button){
    button.classList.add("flash");
    setTimeout(function() {
    button.classList.remove("flash");
    }, 250);
}

function userflash(button){
  button.classList.add("userflash");
  setTimeout(function() {
  button.classList.remove("userflash");
  }, 250);
}
function levelup(){
  userseq = [];
  level++;
  h2.innerText=`Level ${level}`;
  let randIdx=Math.floor(Math.random()*3);
  let randColor= btns[randIdx];
  let randBtn=document.querySelector(`.${randColor}`);
  gameseq.push(randColor);
  console.log(gameseq);
  gameflash(randBtn);
}

function checkans(idx){
  // console.log("currenet level:",level);
  if(userseq[idx]===gameseq[idx]){
    if(userseq.length==gameseq.length){
      setTimeout(levelup , 1000);
      
    } 
  }else{
    h2.innerHTML=`game over!Your score was <b>${level} </b> <br>Press any key to start again.`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function() {
    document.querySelector("body").style.backgroundColor="white";
    },250)
    reset();
  }
}
 
function btnpress(){
   let button=this;
   userflash(button);

   userColor= button.getAttribute("id");
   userseq.push(userColor);

   checkans(userseq.length-1);

}
let allbtns= document.querySelectorAll(".button");
for(button of allbtns){
  button.addEventListener("click", btnpress);
}

function reset(){
  started=false;
  gameseq=[];
  userseq=[];
  level=0;
}