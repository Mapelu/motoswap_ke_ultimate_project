
const express=require("express")
const mysql=require("mysql2")
const cors=require("cors")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const app=express()

app.use(cors())
app.use(express.json())

const SECRET="motoswapsecret"

const db=mysql.createConnection({
host:"localhost",
user:"root",
password:"",
database:"motoswap"
})

function auth(req,res,next){

let token=req.headers.authorization?.split(" ")[1]

if(!token) return res.sendStatus(401)

try{
req.user=jwt.verify(token,SECRET)
next()
}catch{
res.sendStatus(403)
}

}

app.post("/register",(req,res)=>{

let {name,email,password,role}=req.body

let hash=bcrypt.hashSync(password,10)

db.query("INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
[name,email,hash,role],
()=>res.json({message:"registered"}))

})

app.post("/login",(req,res)=>{

let {email,password}=req.body

db.query("SELECT * FROM users WHERE email=?",[email],(e,r)=>{

if(r.length==0) return res.json({error:"user not found"})

let user=r[0]

if(!bcrypt.compareSync(password,user.password))
return res.json({error:"wrong password"})

let token=jwt.sign({id:user.id,role:user.role},SECRET)

res.json({token})

})

})

app.get("/cars",(req,res)=>{

db.query("SELECT * FROM cars WHERE status='approved'",(e,r)=>{
res.json(r)
})

})

app.get("/search",(req,res)=>{

let term="%"+req.query.term+"%"
let price=req.query.price || 999999999

db.query(
"SELECT * FROM cars WHERE (brand LIKE ? OR title LIKE ?) AND price <= ?",
[term,term,price],
(e,r)=>res.json(r))

})

app.post("/review",auth,(req,res)=>{

let {car,review,rating}=req.body

db.query(
"INSERT INTO reviews(user_id,car_id,review,rating) VALUES(?,?,?,?)",
[req.user.id,car,review,rating],
()=>res.json({message:"review added"}))

})

app.listen(3000,()=>console.log("MotoSwap Ultimate running"))
