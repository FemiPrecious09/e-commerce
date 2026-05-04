const jwt = require("jsonwebtoken")
const { Users } = require("../db/database")
const MYSECRETKEY = process.env.MY_SECRET_KEY

const authorize = (req,res,next)=>{
 const token = req.cookies.token
 if(!token){
  return res.status(401).send("Uunauthorized access")
 }
 try{
  const user = jwt.verify(token,MYSECRETKEY)
  req.user = user
  next()
 }catch(err){
  res.status(401).send("Invalid token")
 }
}

const isAdmin = (req,res,next)=>{
 const user= req.user
 const realUser = Users.find(u => u.id === user.id)
 if (!realUser) {
  return res.status(401).send("Unauthorized")
 }
 const isadmin = realUser.role === "admin"
 if (!isadmin) {
  return res.status(401).send("Unauthorized, You are not an Admin")
 }
 next()
}
const validateUser = (req,res,next)=>{
 const id = Number(req.params.id)
 const realUser = Users.find(u=> u.id === req.user.id)
 if(!realUser){
  return res.status(401).send("You need to be Signed in")
 }
 const UserFollowed =  Users.find(u=> u.id === id)
 if(!UserFollowed){
  return res.status(401).send("This user is not in our database")
 }
 next()
}

const validatePost = (req, res, next) =>{
 const {title,content} = req.body
 if (!title || !content) {
  return res.status(400).send("Title and content required")
}
 next()
}

module.exports = {authorize,isAdmin,validatePost,validateUser}