let gameSequence = [];
let userSequence = [];
let btns=["yellow","red","purple","green"];
let stareted = false;
let level = 0;
let h2=document.querySelector("h2");

document.addEventListener("keypress",function()
{
    if(stareted==false)
    {
        stareted = true;
        console.log("Game Started");
        levelUp();
    }
});

function gameFlash(btn)
{
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn)
{
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}


function levelUp()
{
    userSequence=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randomNum = Math.floor(Math.random() * 4);
    let randomBtn = btns[randomNum];
    let randomBtnElement = document.querySelector(`.${randomBtn}`);
    gameSequence.push(randomBtn);
    console.log(gameSequence);
    gameFlash(randomBtnElement);
}

function checkAnswer(ibx)
{
    if(userSequence[ibx]===gameSequence[ibx])
    {
        if(userSequence.length==gameSequence.length)
        {
            setTimeout(levelUp,1000);
        }
    } 
    else
    {
        h2.innerHTML=`Game Over! Your Score was:<b> ${level} </b> <br> Press any key to restart.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function()
        {       
            document.querySelector("body").style.backgroundColor="white";
        
        },150);
    reset();
    }
}



function btnPressed()
{

    let btn=this;
    gameFlash(btn);
    userFlash(btn);
    userColor=btn.getAttribute("id");
   // console.log(userColor);
    userSequence.push(userColor);
    checkAnswer(userSequence.length-1);
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns)
{
    btn.addEventListener("click", btnPressed);
}

function reset()
{
    stareted=false;
    gameSequence=[];
    userSequence=[];
    level=0;
}
