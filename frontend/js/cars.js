
async function loadCars(){

let res=await fetch("http://localhost:3000/cars")
let cars=await res.json()

let html=""

cars.forEach(c=>{

html+=`
<div class="card p-3 mb-2">
<h4>${c.title}</h4>
<p>${c.brand}</p>
<p>KES ${c.price}</p>
<p>${c.description}</p>
</div>
`

})

document.getElementById("cars").innerHTML=html

}

async function searchCars(){

let term=document.getElementById("search").value
let price=document.getElementById("maxPrice").value

let res=await fetch("http://localhost:3000/search?term="+term+"&price="+price)

let cars=await res.json()

let html=""

cars.forEach(c=>{

html+=`
<div class="card p-3 mb-2">
<h4>${c.title}</h4>
<p>${c.brand}</p>
<p>KES ${c.price}</p>
</div>
`

})

document.getElementById("cars").innerHTML=html

}

async function submitReview(){

let car=document.getElementById("carId").value
let review=document.getElementById("review").value
let rating=document.getElementById("rating").value

let token=localStorage.getItem("token")

await fetch("http://localhost:3000/review",{
method:"POST",
headers:{
"Content-Type":"application/json",
"Authorization":"Bearer "+token
},
body:JSON.stringify({car,review,rating})
})

alert("Review submitted")

}

loadCars()
