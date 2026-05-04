require('dotenv').config()
const express = require('express')
const cookieParser = require('cookie-parser')
const crypt = require("bcryptjs")
const {Users} = require("./db/database")


Users.forEach(user =>{ 
 user.password = crypt.hashSync(user.password,10) 
})


const app = express()
app.use(express.json())
app.use(cookieParser())


app.get("/",(req,res)=>{
 res.send("Welcome to my First API")
})


const authRoutes = require("./routes/auth")
const connectRoutes = require("./routes/connect")
const postRoutes = require("./routes/posts")
const adminRoutes = require("./routes/admin")
const feedRoute = require("./routes/feed")


app.use("/auth",authRoutes)
app.use("/users", connectRoutes)
app.use("/posts",postRoutes)
app.use("/admin", adminRoutes)
app.use("/feed",feedRoute)


app.use((err,req,res,next)=>{
 console.error(err.stack)
 res.status(500).send("Something Broke in the Server")
})
app.use((req,res)=>{
 res.status(404).send("Route not Found")
})

const PORT = process.env.PORT

app.listen(PORT,()=>{
 console.log(`Server is running on http://localhost:${PORT}`)
})