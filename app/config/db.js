const mongoose=require("mongoose");
const db=async()=>{
    try{
        const dbConn=await mongoose.connect(process.env.MONGO_URI)
        if(dbConn){
            console.log("database create successfully",dbConn.connection.host)
        }
    }catch(error){
        console.log(error.message)
    }
}

module.exports=db