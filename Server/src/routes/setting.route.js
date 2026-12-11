import { Router } from "express";
const express = require("express");
const authMiddleware = require("../config/authMiddleware");
const { getShopProfile, updateprofile } = require("../controllers/setting.controller");

const router=Router()

router.get("/profile",authMiddleware,getShopProfile)
router.put("/profile",authMiddleware,updateprofile)

module.exports = router;