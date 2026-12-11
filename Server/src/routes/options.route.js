const express = require("express");
const {
    setOption,
    getMyOptions,
    setShopStatus,
    deleteOption
} = require("../controllers/options.controller");
const authMiddleware = require("../config/authMiddleware");

const router = express.Router();

router.put("/", authMiddleware, setOption);
router.get("/", authMiddleware, getMyOptions);
router.delete("/:name", authMiddleware, deleteOption);
router.patch("/shopstatus", authMiddleware, setShopStatus);

module.exports = router;
