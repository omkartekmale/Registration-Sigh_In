const mongoose=require("mongoose");
const connect=mongoose.connect("mongodb://localhost:27017/SignIn");

connect.then(()=>{
    console.log("Connected Sucessfull");

}).catch(()=>{
    console.log("Error In connection");
})

const loginInfor=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
});


const collection = mongoose.model("Users", loginInfor);

module.exports = collection;
