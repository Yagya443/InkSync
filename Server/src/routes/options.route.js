const express = require("express");
const {
    setOption,
    getMyOptions,
    setShopStatus,
    updateOptionStatus,
    deleteOptions
} = require("../controllers/options.controller");
const authMiddleware = require("../config/authMiddleware");

const router = express.Router();

router.put("/", authMiddleware, setOption);
router.get("/", authMiddleware, getMyOptions);
router.delete("/:name", authMiddleware, deleteOptions);
router.patch("/shopstatus", authMiddleware, setShopStatus);
router.patch("/:name/status", authMiddleware, updateOptionStatus);

module.exports = router;