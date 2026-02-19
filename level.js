   let level=[]
let level1={
    numrow:2,
    numcol:2,
    sword:[{row:1,col:-1,color:"red"},
    {row:2,col:-1,color:"blue"}],
    solution:[["red","red"],
              ["blue","blue"]],
   status:true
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
    function checklevel(e,num){    /*בדיקה אם השלב פתוח*/
        let numlevel=e
        if(currentUser.winlevel<num)  /*בדיקה  אם המספר שלב ששלחתי לו פחות אחד(השלב הקודם) הסטטוס שלו פולס*/ 
        {
            alert("עליך לפתור את השלבים הקודמים כדי לפתוח שלב זה")
            return false
        }
 
       if(currentUser.winlevel>=num) /*בדיקה אם השלב פתוח כבר*/
        {
            window.location.href = "start.html?name=" + encodeURIComponent(num);
      
        
        }
        
    } 
     let buttons = document.querySelectorAll(".level");/*זה הפונקציה שהעתקתי מהדף סטרט והוספתי גם שהיא שולחת את מספר השלב לפונקציה צאקלבל*/
       for (let i = 0; i < buttons.length; i++)
         {
          buttons[i].addEventListener("click", function() {
        checklevel(level[buttons[i].name - 1],buttons[i].name);});
         }
 