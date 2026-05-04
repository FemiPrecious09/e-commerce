const {Users,Posts} = require("../db/database")

const followUser = (req,res)=>{
 const id = Number(req.params.id)
 const realUser = Users.find(u=> u.id === req.user.id)
 const UserFollowed =  Users.find(u=> u.id === id)
 const following = realUser.following
 if(id === realUser.id){
  return res.status(401).send("You can't follow urself")
 }
 const isMatch = following.find(fl=> fl === id)
 if(isMatch){
  return res.status(401).send("You are already following this person")
 }
 realUser.following.push(id)
 UserFollowed.followers.push(realUser.id)
 res.json({
  message:"Followed Successfully"
 })
 console.log(`Following: ${realUser.following}\n Followers: ${UserFollowed.followers}`)
}

const unfollowUser = (req,res)=>{
 const id = Number(req.params.id)
 const realUser = Users.find(u=> u.id === req.user.id)
 const UserFollowed =  Users.find(u=> u.id === id)
 const following = realUser.following
 const isMatch = following.find(fl=> fl === id)
 if(!isMatch){
  return res.status(401).send("You can't unfollow who u've not followed")
 }
 const followerIndex = UserFollowed.followers.indexOf(realUser.id)
 const idIndex = following.indexOf(id)
 realUser.following.splice(idIndex,1)
 UserFollowed.followers.splice(followerIndex,1)
 res.json({
  message:"Unfollowed Successfully"
 })
 console.log(`Following: ${realUser.following}\n Followers: ${UserFollowed.followers}`)
}

const getUser = (req,res)=>{
 const id = Number(req.params.id)
 const user = Users.find(u=> u.id === id)
 if (!user) {
  return res.status(404).json({ message: "User not found" })
 }
 const {password,...userData} = user
 res.json(userData)
}


 const getPost = (req,res)=>{
 const id = Number(req.params.id)
 const userposts = Posts.filter(post=> post.authorId === id)
 if (userposts.length === 0) {
  return res.status(404).json({ message: "No post found for this User" })
 }
 const cleanPosts = userposts.map(({ id, authorId, ...rest }) => rest)
res.json(cleanPosts)
}


module.exports = {followUser,unfollowUser,getUser,getPost}