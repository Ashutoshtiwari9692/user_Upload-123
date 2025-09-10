const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    fname:{
        type:String,
        require:true
    },
    imgpath:{
         type:String,
        require:true
    },
    date:{
        type:Date
    }
});

//create model

const users = new mongoose.model("users",userSchema)

module.exports = users;