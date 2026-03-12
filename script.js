let button= document.querySelectorAll(".box");
let reset=document.querySelector(".Reset");
let message=document.querySelector("#msg");
let show=document.querySelector(".winner");
let newgame= document.querySelector(".newgame");

let turn= "O";
//All possible winning patterns
let winPaterns=[
    [0,1,2],
    [0,3,5],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,5],
    [6,7,8],
    [2,4,6]
];

button.forEach((box)=>{
    box.addEventListener("click",()=>{
        
        if(turn=="O"){
            box.innerText="O";//Player O
            turn="X";
        
        }  
        else{
            box.innerText="X";//player X
            turn="O";
        }
        box.disabled=true;
        checkWinner();
    })
    
})
//reset button function
let btnreset=()=>{
    turn="O";
    btnenable();
    show.classList.add("hide");   
}
let newbtn=()=>{
    turn="O";
    btnenable();
    show.classList.add("hide");
}
//button disable function
let btnDisable=()=>{
    for(box of button){
        box.disabled=true;
    }}

//button enable function
let btnenable=()=>{
    for(box of button){
        box.disabled=false;
        box.innerText="";
    }
}
//to show winner msg function
let showwinner=(winner)=>{
    message.innerText=`Congratulations!,Winner is ${winner}`;
    show.classList.remove("hide");
    btnDisable();

}
//checking winning patterns
let checkWinner=()=>{
    for(let patterns of winPaterns){
        let boxval1 = button[patterns[0]].innerText;
        let boxval2 = button[patterns[1]].innerText;
        let boxval3 = button[patterns[2]].innerText;

        if(boxval1 !="" && boxval2 !=""&& boxval3 !=""){
            if(boxval1==boxval2 && boxval2==boxval3){
                console.log("winner",boxval1);
                showwinner(boxval1);
            }
        }
    }

}
newgame.addEventListener("click",newbtn)

reset.addEventListener("click",btnreset)
