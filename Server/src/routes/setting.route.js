const express = require("express");
const authMiddleware = require("../config/authMiddleware");
const { getShopProfile, updateprofile } = require("../controllers/setting.controller");

const router=express.Router()

router.get("/profile",authMiddleware,getShopProfile)
router.patch("/profile",authMiddleware,updateprofile)

module.exports = router;