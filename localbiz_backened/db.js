const mongoose=require('mongoose')

mongoURL='mongodb://localhost:27017/CodeCelix'

mongoose.connect(mongoURL)
db=mongoose.connection;

db.on('connected',()=>{
    console.log("DB Connected");
})

db.on('disconnected',()=>{
    console.log("DB Dis-Connected");
})

db.on('error',()=>{
    console.log("DB Show Error");
})


module.exports=mongoose;