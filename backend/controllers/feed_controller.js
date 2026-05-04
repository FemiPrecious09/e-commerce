const { Users, Posts } = require("../db/database")

const getFeed = (req,res)=>{
 const realUser = Users.find(u=> u.id === req.user.id)
 
 const followingIds = realUser.following
 const userposts = Posts.filter(post=> followingIds.includes(post.authorId))

 if (userposts.length === 0) {
  return res.status(404).json({ message: "No post found for this User" })
 }
 const cleanPosts = userposts.map(({ id, authorId, ...rest }) => rest)
 res.json(cleanPosts)
}

module.exports = getFeed