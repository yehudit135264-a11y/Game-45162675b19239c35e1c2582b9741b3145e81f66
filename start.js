

let level=[]
let level1={
    numrow:2,
    numcol:2,
    sword:[{row:1,col:-1,color:"red"},
    {row:2,col:-1,color:"blue"}],
    solution:[["red","red"],
              ["blue","blue"]],
   status:false
}
level.push(level1)
let level2={
    numrow:3,
    numcol:3,
    sword:[{row:1,col:-1,color:"red"},
    {row:2,col:-1,color:"blue"},
    {row:3,col:-1,color:"green"},
    {row:-1,col:2,color:"yellow"}],
    solution:[["red","yellow","red"],
              ["blue","yellow","blue"],
              ["green","green","green"]], 
    status:false
}
level.push(level2)
let level3={
    numrow:4,
    numcol:4,
    sword:[{row:1,col:-1,color:"red"},
    {row:2,col:-1,color:"blue"},
    {row:3,col:-1,color:"green"},
     {row:4,col:-1,color:"pink"},
    {row:-1,col:2,color:"purple"},
     {row:-1,col:4,color:"gray"},],
    solution:[["red", "purple", "red", "gray"],
              ["blue", "blue", "blue", "gray"],
              ["green", "purple", "green", "gray"],
              ["pink", "purple", "pink", "gray"]], 
    status:false
}
level.push(level3)
let level4={
    numrow:5,
    numcol:5,
    
    sword:[{row:1,col:-1,color:"red"},
    {row:2,col:-1,color:"blue"},
    {row:3,col:-1,color:"green"},
     {row:4,col:-1,color:"pink"},
    {row:5,col:2,color:"yellow"},
    {row:-1,col:5,color:"orange"},
    {row:-1,col:3,color:"purple"},
     {row:-1,col:2,color:"gray"},],
    solution:[["red", "red", "red", "gray", "red"],
              ["orange", "blue", "purple", "gray", "blue"],
              ["orange", "green", "purple", "gray", "green"],
              ["pink", "pink", "pink", "pink", "pink"],
              ["orange", "yellow", "purple", "gray", "yellow"]], 
    status:false
}
level.push(level4)
let level5={
    numrow:5,
    numcol:5,
    sword:[{row:1,col:-1,color:"Brown"},
    {row:2,col:-1,color:"yellow"},
    {row:3,col:-1,color:"turquoise"},
     {row:4,col:-1,color:"Indigo"},
    {row:5,col:2,color:"Chartreuse"},
    {row:-1,col:5,color:"Melon"},
    {row:-1,col:3,color:"Fuchsia"},
     {row:-1,col:5,color:"Olive"},
     {row:-1,col:2,color:"Silver"},],
    solution:[["rightred","rightgray","rightred","rightred","rightred"],
              ["rightblue","rightgray","rightpurple","rightblue","rightorange"],
              ["rightgreen","rightgray","rightpurple","rightgreen","rightorange"],
              ["rightpink","rightpink","rightpink","rightpink","rightpink"],
                ["rightyellow","rightgray","rightpurple","rightyellow","rightorange"]], 
    status:false
}
level.push(level5)
 let currentUser=JSON.parse(localStorage.getItem("currentUser"))

let params = new URLSearchParams(window.location.search);
let mislevel = Number(params.get("name")) - 1;
let board=document.querySelector(".board")
let mat=[,]

let numlevel = Number(params.get("level"));
users = JSON.parse(localStorage.getItem("users"))

function start(e)
{
    numlevel=e
 /*board.innerHTML="";*/
  board.style.gridTemplateColumns = `repeat(${e.numcol+1}, 1fr)`; /* 5 עמודות שוות */
  board.style.gridTemplateRows = `repeat(${e.numrow+1}, 1fr)`;    /* 4 שורות שוות */
    for(let i=0;i<e.numrow;i++)
    {
    
        mat[i]=[]
        for(let j=0;j<e.numcol;j++)   
       {
            let div=document.createElement("div")
            div.classList.add("cell")
            div.style.gridRow = i + 2;
            div.style.gridColumn = j + 2;
            mat[i][j]=div
           board.append(div)
        }
    }
   for(let i=0;i<e.sword.length;i++)
    {
    let div=document.createElement("div")
    div.classList.add("sword-btn")
    div.style.backgroundColor = e.sword[i].color;
    div.onclick=clicksword
    
    if(e.sword[i].row==-1)
    { 
        div.style.gridColumn = e.sword[i].col+1 ;
        div.style.gridRow = 1;
        
    }
    else{
       
        div.style.gridRow = e.sword[i].row+1 ;
        div.style.gridColumn = 1;
    }
    board.append(div)
 }
 let div=document.createElement("div")
 div.classList.add("score")
 div.innerHTML=currentUser.score
 board.append(div)
 createsolution();
}
let buttons = document.querySelectorAll(".level");

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function() {
        start(level[buttons[i].name - 1]);
    });
}
function clicksword(e)
{
    if(e.target.style.gridRow=="1")
    {
    for(let i=0;i<mat.length;i++)
     {
      mat[i][e.target.style.gridColumn-2].style.backgroundColor=e.target.style.backgroundColor
     }
    }
    else
    {
        for(let i=0;i<mat[0].length;i++)
        {
         mat[e.target.style.gridRow-2][i].style.backgroundColor=e.target.style.backgroundColor
        }
    }
 cheksolution()
}   
   


function cheksolution()
{
    for(let i=0;i<numlevel.solution.length;i++)
    {
        for(let j=0;j<numlevel.solution[0].length;j++)
        {
            if(mat[i][j].style.backgroundColor!=numlevel.solution[i][j])
                return
        }
    }
   
    numlevel.status=true
    
    currentUser.score+=currentUser.winlevel*5
    currentUser.winlevel++
    localStorage.setItem("currentUser",JSON.stringify(users))
    showWinMessage()
     searchUser()
    start(level[++mislevel])

   /* alert("ניצחת")*/

}
function showWinMessage() {
  const msg = document.getElementById("winMessage")

  msg.classList.remove("hidden")

  setTimeout(() => {
    msg.classList.add("show")
  }, 10)
  setTimeout(() => {
  msg.classList.remove("show")
  msg.classList.add("hidden")
}, 3000)
}



let boardsolution=document.querySelector(".boardsolution")
function createsolution()
{
     boardsolution.innerHTML="";
  boardsolution.style.gridTemplateColumns = `repeat(${numlevel.numcol+1}, 1fr)`; /* 5 עמודות שוות */
  boardsolution.style.gridTemplateRows = `repeat(${numlevel.numrow+1}, 1fr)`;    /* 4 שורות שוות */
    for(let i=0;i<numlevel.numrow;i++)
    {
    
       
        for(let j=0;j<numlevel.numcol;j++)   
       {
            let div=document.createElement("div")
            div.classList.add("cell")
            div.style.gridRow = i + 2;
            div.style.gridColumn = j + 2;
           div.style.backgroundColor=numlevel.solution[i][j];
           boardsolution.append(div)
        }
    }
}


start(level[mislevel]);//צריך לשלוח לזה את הכפתור שמלחץ
function searchUser()
{
    for (let i = 0; i < users.length; i++) {
        if(users[i].idNumber==currentUser.idNumber)
        {
users[i].score=currentUser.score
   users[i].winlevel=currentUser.winlevel
    localStorage.setItem("users",JSON.stringify(users))
    return
        }
        
    }
}