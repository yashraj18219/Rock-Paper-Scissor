let userScore = 0;
let compScore =0;
let choices = document.querySelectorAll(".choice");
let msg = document.querySelector("#msg");
let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");
const genCompChoice=()=>{
    const options = ["rock","paper","scissors"];
    const compIdx = Math.floor(Math.random()*3);
    return options[compIdx];
}
const drawGame =()=>{
    msg.innerText = "Game was draw";
    msg.style.backgroundColor = "#0b0e3a";
}
const showWinner =(userWin)=>{
    if(userWin)
    {
        userScore++;
        msg.innerText = "Hurray, You Win!";

        msg.style.backgroundColor = "green";
        userScorePara.innerText = userScore;
    }
    else
    {   compScore++;
        msg.innerText = "You lose";
        msg.style.backgroundColor ="red";
        compScorePara.innerText = compScore;
    }
}
const playGame = (userId)=>{
        const compChoice = genCompChoice();
        if(userId ===compChoice)
        {
            drawGame();
        }

        else{
            let userWin = true;
            if(userId ==="rock")
            {
                userWin = compChoice==="paper"?false:true;
            }
            else if(userId ==="paper")
            {
               userWin = compChoice==="scissors"?false:true;
            }
            else
            {
                userWin = compChoice==="rock"?false:true;
            }
            showWinner(userWin);
        }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userId = choice.getAttribute("id");
        playGame(userId);
    })
})