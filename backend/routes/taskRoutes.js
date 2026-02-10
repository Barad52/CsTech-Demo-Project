const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { getAllTasks } = require("../controllers/taskController");

router.get("/", auth, getAllTasks);

module.exports = router;