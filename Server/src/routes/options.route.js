const express = require("express");
const {
    setOption,
    getMyOptions,
    setShopStatus,
    getShopOptions
} = require("../controllers/options.controller");
const authMiddleware = require("../config/authMiddleware");

const router = express.Router();

router.put("/", authMiddleware, setOption);
router.get("/", authMiddleware, getMyOptions);
router.get("/shop/:shopId", getShopOptions);
router.patch("/shopstatus", authMiddleware, setShopStatus);

module.exports = router;
