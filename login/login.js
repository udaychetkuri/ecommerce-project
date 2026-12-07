document.getElementById("formContainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let user=JSON.parse(localStorage.getItem("userData"));

    if(user.userEmail==email && user.userPassword==password){
        window.location.href="../home/index.html"
    }else{
        alert("invalid credentials!!! ")
        window.location.href="./login.html"
    }
})