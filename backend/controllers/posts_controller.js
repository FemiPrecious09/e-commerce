const {Posts,Users} = require("../db/database")
const crypto = require("crypto")

const createPost = (req,res)=>{
 const user = req.user
 /* const realUser = Users.find(u=> u === user) ----This doesn't work because we can't compare objects even though they have the same value. They are not primitives(e.g string,number,boolean,int,bigint) non-primitives are (objects,arrays and functions)*/
 const realUser = Users.find(u=> u.id === user.id)
 if(!realUser){
  return res.status(401).send("You need to be Signed in")
 }
 //OLD-WAY: const newId = Posts.length + 1 
 const newId = crypto.randomUUID()
 const {title,content} = req.body
 const newPost ={
  id: newId, 
  authorId: realUser.id,
  title: title,
  content: content, 
  likes: [],
  comments: [], 
  createdAt: new Date().toISOString()
 }
 Posts.push(newPost)
 console.log(Posts)
 return res.status(201).json(newPost)
}

const getAllPosts = (req,res)=>{
 const postLength = Posts.length
 if(!postLength){
 return res.status(401).json("No Posts created yet")
 }
 return res.json(Posts)
}


const deletePost = (req,res)=>{
 // OLD-WAY without crypto const id = Number(req.params.id)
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
 const isMatch = realUser.id === realPost.authorId
 if(!isMatch){
  return res.status(404).send("You Cannot delete a post u did not create")
 }
 const idIndex = Posts.findIndex(p=> p.id === id)
 Posts.splice(idIndex,1)
 res.json({
  message:"Post deleted Successfully"
 })
 console.log(`${Posts}`)
}

const likePost = (req,res)=>{
 const id =req.params.id
 const user = req.user
 const realUser = Users.find(u => u.id === user.id)
 if(!realUser){
  return res.status(404).send("This User can't be found in our database")
 }
 const realPost = Posts.find(u=> u.id === id)
 if(!realPost){
  return res.status(404).send("The Post can't be found in our database")
 }
 const ismatch = realPost.likes.some(p => p === realUser.id)
 if(ismatch){
  return res.status(404).send("You can't like a post twice")
 }
 realPost.likes.push(realUser.id)
 res.json({
  message:"You liked this Post"
 })
 console.log(`Post: ${realPost}`)
}

const unlikePost = (req,res)=>{
 const id =req.params.id
 const user = req.user
 const realUser = Users.find(u => u.id === user.id)
 if(!realUser){
  return res.status(404).send("This User can't be found in our database")
 }
 const realPost = Posts.find(u=> u.id === id)
 if(!realPost){
  return res.status(404).send("The Post can't be found in our database")
 } 
 const ismatch = realPost.likes.some(p => p === realUser.id)
 if(!ismatch){
  return res.status(404).send("You can't unlike this post because u never liked it")
 }
 const IdIndex = realPost.likes.indexOf(realUser.id)
 realPost.likes.splice(IdIndex,1)
 res.json({
  message:"You unliked this Post"
 })
 console.log(`Post: ${realPost}`)
}

const getSomePosts = (req,res)=>{
 const page = Number(req.query.page)
 const limit = Number(req.query.limit) || 1;
 const sort = req.query.sort
 const allowed = ["likes","newest"]
 let newPosts = []
 if(!allowed.includes(sort)){
  return res.status(400).json("Invalid Sort")
 }else if(sort === "likes"){
  newPosts = Posts.sort((a,b)=> b.likes - a.likes)
 }else{
  newPosts = Posts.sort((a,b)=> b.createdAt - a.createdAt)
 }

 let startIndex = (page - 1) * limit
 let endIndex = page * limit
 const Post = newPosts.slice(startIndex,endIndex)
 if (Post.length === 0) {
  return res.status(404).json({ message: "No post found for this User" })
 }
res.json(Post)
}

const commentPost = (req,res)=>{
 const id =req.params.id
 const user = req.user
 const realUser = Users.find(u => u.id === user.id)
 if(!realUser){
  return res.status(404).send("This User can't be found in our database")
 }
 const realPost = Posts.find(u=> u.id === id)
 if(!realPost){
  return res.status(404).send("The Post can't be found in our database")
 }
 const {comment} = req.body
 realPost.comments.push({
  id: crypto.randomUUID(), 
  userId: realUser.id, 
  text: comment, 
  createdAt: new Date().toISOString()
 })
 res.json({
  message:"You Commented on this Post"
 })
 console.log(`Post: ${realPost}`)
}

module.exports = {createPost,getAllPosts,deletePost,likePost,unlikePost,commentPost,getSomePosts}
