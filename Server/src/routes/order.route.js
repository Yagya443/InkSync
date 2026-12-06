const express = require("express");
const authMiddleware = require("../config/authMiddleware");
const {
    createOrder,
    completeOrder,
    getMyOrders,
    markOrderReady
} = require("../controllers/order.controller");

const router = express.Router();

router.post("/shop/:ownerId"    , createOrder);
router.patch("/:orderId/complete", authMiddleware, completeOrder);
router.patch("/:orderId/ready", authMiddleware, markOrderReady);
router.get("/", authMiddleware, getMyOrders);

module.exports = router;
