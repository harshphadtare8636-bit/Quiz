let checkName = (event)=>
{
    event.preventDefault();

    let namebox = document.getElementById("name");
    let name =namebox.value;
    if(name ==="")
    {
        alert("Name cannot be empty");
        return;
    }
localStorage.setItem("naam",name);
setTimeout(
    ()=>
    {
        window.location.href = "./quiz.html";
    }, 2000
    
);
}
