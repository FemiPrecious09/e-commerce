const {Users,Posts} = require("../db/database")

const admindeletePost = (req,res)=>{
 const id = req.params.id
 const user = req.user
 const realUser = Users.find(u => u.id === user.id)
 if (!realUser) {
  return res.status(401).send("Unauthorized")
 }
 const realPost = Posts.find(p=> p.id === id)
 if(!realPost){
  return res.status(401).send("This Posts does not exist")
 }
 const idIndex = Posts.findIndex(p=> p.id === id)
 Posts.splice(idIndex,1)
 res.json({
  message:"Post deleted Successfully"
 })
 console.log(`${Posts}`)
}

const viewStats = (req,res)=>{
 const userLength = Users.length
 const postLength = Posts.length
/*  let total = 0
 Posts.forEach(post=> total +=post.comments.length) */
 const commentLength = Posts.reduce((total,post)=>{
  return total + post.comments.length
 },0)
 return res.send({
  "Total-User": userLength,
  "Total-Posts": postLength,
  "Total-Comments": commentLength
 })
}

module.exports = {admindeletePost,viewStats}