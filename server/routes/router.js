const express = require("express");
const router = new express.Router();
const multer = require("multer")
const moment = require("moment");
const users = require("../model/userSchema");

const imgconfig = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,"./uploads")
    },
    filename:(req,file,callback)=>{
        callback(null,`image-${Date.now()}. ${file.originalname}`)
    }
})

// img filter
const isImage = (req,file,callback)=>{
    if(file.mimetype.startsWith("image")){
        callback(null,true)
    }else{
        callback("only image is allowd")
    }
}

const upload = multer({
    storage:imgconfig,
    fileFilter:isImage
})

// user register

router.post("/register",upload.single("photo"),async(req,res)=>{
    const {filename} = req.file;

    const {fname} = req.body;

    if(!fname ||!filename){
        res.status(401).json({status:401,message:"fill all the data"})
    }
    try {


        const date = moment(new Date()).format("YYY-MM-DD");


        const userdata = new User({
            fname:fname,
            imgpath:filename,
            date:date
        });


        const finaldata = await userdata.save();

        res.status(201).json({status:201,finaldata});
    } catch (error) {
        res.status(401).json({status:401,error})
    }
})


// use data get 

router.get("/getdata",async(req,res)=>{
    try {
        const getUser = await users.find()

        res.status(201).json({status:201,getUser})
    } catch (error) {
        res.status(401).json({status:401,error})
    }
})


module.exports = router;