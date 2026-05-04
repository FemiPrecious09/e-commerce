const jwt = require("jsonwebtoken")
const crypt = require("bcryptjs")
const crypto = require("crypto")

const {Users} = require("../db/database")

const MYSECRETKEY = process.env.MY_SECRET_KEY

const login = (req,res)=>{
 const {username, password} = req.body
 const user = Users.find(u=> u.username === username)
 if(!user){
  return res.status(401).send("Authentication Failed")
 }
 const isMatch = crypt.compareSync(password,user.password)
 if(!isMatch){
  return res.status(401).send("Authentication Failed")
 }
 const {password:storedPassword, ...userData} = user
 const token = jwt.sign(userData,MYSECRETKEY,{expiresIn: "1h"})
 res.cookie("token",token,{
  httpOnly: true,
  secure: false,
  sameSite : "strict",
  maxAge: 60 * 60 * 1000
 }).json({
  message: "Logged in Successfully"
 })
}

const logOut = (req,res)=>{
 res.clearCookie("token",{
  httpOnly: true,
  secure: false,
  sameSite : "strict"
 })
 res.send("LogOut Successfully")
}

const register = (req,res) =>{
 const {username,password} = req.body
 // OLD-WAY const newId = Users.length + 1
 const newId = crypto.randomUUID()
 const hashedPassword = crypt.hashSync(password, 10)
 Users.push({
  id: newId,
  username: username,
  password: hashedPassword,
  following: [],
  followers:[]
 })
}

module.exports = {login,logOut,register}