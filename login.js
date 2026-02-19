let users = JSON.parse(localStorage.getItem("users")) || []
let user={
    username:"",
    idNumber:"",
    score:0,
    winlevel:1
}
function login()

{
    let username=document.getElementById("username").value
    let id=document.getElementById("idNumber").value
    if(username==""||id=="")
    {
        alert("אנא מלא את כל השדות")
        return
    }
    for(let i=0;i<users.length;i++)
    {
        if(users[i].idNumber==id){
             user=users[i]
        localStorage.setItem("currentUser",JSON.stringify(user))
        window.location.replace("play.html");
        }
    }
    if(user.idNumber=="")
    {
     user.username=username
    user.idNumber=id
    users.push(user)
    localStorage.setItem("users",JSON.stringify(users))
 alert("נרשמת בהצלחה")
   localStorage.setItem("currentUser",JSON.stringify(user))
 window.location.replace("play.html");
}
}

