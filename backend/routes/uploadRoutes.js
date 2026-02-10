const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const { uploadCSV } = require("../controllers/uploadController");

const upload = multer({
  dest: "uploads/",
  fileFilter: (req, file, cb) => {
    const allowed = ["text/csv", "application/vnd.ms-excel"];
    allowed.includes(file.mimetype) ? cb(null, true) : cb("Invalid file");
  }
});

router.post("/", auth, upload.single("file"), uploadCSV);
module.exports = router;
