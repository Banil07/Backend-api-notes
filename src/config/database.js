const mongoose = require("mongoose")

function conntectToDb (){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Connected To DB")
    })
}

module.exports = conntectToDb