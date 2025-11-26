const express=require("express");
const path=require("path")
const app=express();
const bcrypt=require("bcrypt");

const collection=require("./config");
const { Collection } = require("mongoose");

app.use(express.static(path.join(__dirname,"..","public")));

app.use(express.json())
app.use(express.urlencoded({extended:false}));

// serve the view folder from project root
app.use(express.static(path.join(__dirname, "..", "view")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "login.html"));
});

app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "view", "signup.html"));
});

app.post("/signup", async (req, res) => {
    const data={
        name:req.body.name,
        password:req.body.password

    }
    const isexist=await collection.findOne({name:data.name});
    if(isexist) res.send("User already Exist.");
    else {
        const hashed = await bcrypt.hash(req.body.password, 10);
        data.password=hashed;

        const user = await collection.insertMany(data);
        console.log(user);
        return res.sendFile(path.join(__dirname,"..","view","login.html"));
    }
});

app.post("/login",async(req,res)=>{
    try{
  const check=await collection.findOne({name:req.body.name});
  if(!check){
    res.send("user not exist");
  }
      const passcheck=await bcrypt.compare(req.body.password,check.password);
      if(passcheck){
        res.sendFile(path.join(__dirname,"..","view","home.html"));
        console.log(`${check.name} Login.`)
      }else{
        res.send("Wrong pass");
      }

    }catch{
        res.send("Wrong details");

    }
})

app.listen(3000,()=>{
    console.log(`Server is live`);
})