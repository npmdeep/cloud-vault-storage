const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { uploadFile, listFiles } = require("../controllers/fileController");
router.use(auth);
router.post("/upload", upload.single("file"), uploadFile);
router.get("/list", listFiles);
module.exports = router;
