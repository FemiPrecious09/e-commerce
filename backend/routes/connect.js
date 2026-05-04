const express = require("express")
const router = express.Router()

const {authorize, validateUser} = require("../middlewares/auth")
const {followUser,unfollowUser,getUser,getPost} = require("../controllers/connect_controller")

router.post("/:id/follow",authorize,validateUser,followUser)
router.post("/:id/unfollow",validateUser,authorize,unfollowUser)
router.get("/:id",getUser)
router.get("/:id/posts",getPost)

module.exports = router