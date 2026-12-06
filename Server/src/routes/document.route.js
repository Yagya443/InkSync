const express = require("express");
const authMiddleware = require("../config/authMiddleware");
const multer = require("multer");
const { uploadDocument } = require("../controllers/document.controller");


const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 10 * 1024 * 1024,
    },
});

const router = express.Router();

router.post("/upload", upload.array("files", 10), uploadDocument);

module.exports = router;