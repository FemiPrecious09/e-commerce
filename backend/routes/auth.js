const express = require("express")
const router = express.Router()

const {login,logOut,register} = require("../controllers/auth_controller")
router.post("/login",login)
router.post("/logout",logOut)
router.post("/register",register)

module.exports = router