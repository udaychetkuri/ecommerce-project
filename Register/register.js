document.getElementById("formContainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value
    let mobile=document.getElementById("mobile").value
    console.log(name,email,password,mobile);

    let userData={
        userName:name,
        userEmail:email,
        userPassword:password,
        userMobile:mobile
       
    }

    localStorage.setItem("userData",JSON.stringify(userData))
    window.location.href="../login/login.html"
  
    
})