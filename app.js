let userscore=0;
let compscore=0;
const choices =document.querySelectorAll('.choice');

const msg = document.getElementById('msg');
const cmpscr=document.getElementById('comp-score');
const usrscr=document.getElementById('user-score');


const showWinner=(userwin,userchoice,compchoice)=>
{
    if (userwin)
    {
        
        userscore++;
        console.log(`you Won! ${userchoice} beats ${compchoice}`);
        msg.innerText=`you Won! ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="Green";
        usrscr.innerText=userscore;

    }
    else{
        compscore++;
        msg.innerText=`Hard luck  you lose!${compchoice} beats your ${userchoice}`;
        
        msg.style.backgroundColor="red";
        
        cmpscr.innerText=compscore;
    }
}
 const gencompchoice=()=>
{
    let options =['rock','paper','scissor'];
    let index=Math.floor(Math.random()*3);
    return options[index]; 
}
const draw=()=>
{
    console.log(" game was drawn");
    msg.innerText="Game was drawn";
    
        msg.style.backgroundColor="Blue";
}

choices.forEach((choice)=>
{
    choice.addEventListener("click",()=>{
              
        const userchoice=choice.getAttribute('id');
        const compchoice= gencompchoice();
        console.log(userchoice+' = '+ compchoice);        

        if(userchoice == compchoice)
        {
            draw();
        }
        else 
        {
            let userwin=true;
            if(userchoice === 'rock')
                userwin=compchoice === 'paper'?false:true;
            
            else if(userchoice === 'paper')
                userwin=compchoice === 'scissor'?false:true;
            else
                userwin=compchoice === 'rock'?false:true;

                
        showWinner(userwin,userchoice,compchoice);
        }

    }
    )
}
)