const express = require("express")
const { viewStats, admindeletePost } = require("../controllers/admin_controller")
const { isAdmin, authorize } = require("../middlewares/auth")
const router = express.Router()

router.delete("/posts/:id",authorize,isAdmin,admindeletePost)
router.get("/stats",authorize,isAdmin,viewStats)

module.exports = router