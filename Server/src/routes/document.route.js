const express = require("express");
const authMiddleware = require("../config/authMiddleware");
const multer = require("multer");
const path = require("path");
const crypto = require("crypto");
const fs = require("fs");
const { uploadDocument } = require("../controllers/document.controller");

const UPLOAD_DIR = path.join(__dirname, "..", "..", "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) =>
        cb(
            null,
            crypto.randomUUID() + path.extname(file.originalname).toLowerCase(),
        ),
});

const upload = multer({ storage });

const router = express.Router();

router.post("/upload", upload.array("files", 10), uploadDocument);

module.exports = router;