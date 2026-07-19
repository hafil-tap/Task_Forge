const mongoose=require('mongoose')

function  connectMongoDB(MongoURI){
mongoose.connect(MongoURI)
.then(()=>{console.log("mongodb server is connected successfuly")})
.catch((err)=>{console.error(err)})
}

module.exports=connectMongoDB;