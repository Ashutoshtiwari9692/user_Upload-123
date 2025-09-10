const mongoose = require("mongoose")



const DB = "mongodb+srv://youtube:my_youtube@cluster0.mpki1fp.mongodb.net/image?retryWrites=true&w=majority&appName=Cluster0"

mongoose.connect(DB,{
    useUnifieldTopology:true,
    useNewurlParser:true
}).then(()=>console.log('DATABASE cONNECTED')).catch((err)=>{
    console.log('error'+err.message)
})