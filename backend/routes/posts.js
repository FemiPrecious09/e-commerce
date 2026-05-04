const express = require("express")
const router = express.Router()

const {authorize, validatePost} = require("../middlewares/auth")
const {createPost,getAllPosts, deletePost, likePost, unlikePost, commentPost,getSomePosts} = require("../controllers/posts_controller")

router.post("/",authorize,validatePost,createPost)
router.delete("/:id", authorize,deletePost)
router.post("/:id/like", authorize,likePost)
router.post("/:id/unlike", authorize,unlikePost)
router.post("/:id/comment", authorize,commentPost)
router.get("/",getSomePosts)
router.get("/",getAllPosts)
module.exports = router