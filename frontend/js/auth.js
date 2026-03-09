
async function login(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

let res=await fetch("http://localhost:3000/login",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({email,password})
})

let data=await res.json()

localStorage.setItem("token",data.token)

alert("Login success")

window.location="dashboard.html"

}

async function register(){

let name=document.getElementById("name").value
let email=document.getElementById("regEmail").value
let password=document.getElementById("regPassword").value
let role=document.getElementById("role").value

await fetch("http://localhost:3000/register",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({name,email,password,role})
})

alert("Registered")

}
