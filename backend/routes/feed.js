const express = require("express")
const getFeed = require("../controllers/feed_controller")
const { authorize } = require("../middlewares/auth")
const router = express.Router()

router.get("/", authorize,getFeed)

module.exports = router