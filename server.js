// Server Start and Database Connect

require("dotenv").config()
const app = require("./src/app")
const conntectToDb = require("./src/config/database")

conntectToDb()

app.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})