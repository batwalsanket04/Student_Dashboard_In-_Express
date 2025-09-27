const express=require('express')
const app=express()

app.use(express.static('public'))

app.set("view engine", "ejs");

app.get('/',(req,res)=>{

    res.render("pages/home",{title:"home"})
})

app.get('/student',(req,res)=>{

    const students = [
  { name: "Aarav Mehta", rollNo: "101", course: "ExpressJS", batch: "10-12 AM" },
  { name: "Riya Sharma", rollNo: "102", course: "MongoDB", batch: "12-3 PM" },
  { name: "Rohit Patil", rollNo: "103", course: "NodeJS", batch: "2:30-4:30 PM" },
  { name: "Neha Kulkarni", rollNo: "104", course: "EJS", batch: "5-6 PM" }
];

    res.render("pages/student",{title:"student page",students} )
})

app.get('/contact',(req,res)=>{

    res.render("pages/contact",{title:"Contact  page"})

})

app.listen(3000,()=>{
    console.log(`server is up:http://localhost:3000`);
})