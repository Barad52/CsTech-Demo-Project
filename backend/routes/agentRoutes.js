const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { addAgent, getAgents } = require("../controllers/agentController");

router.post("/", auth, addAgent);
router.get("/", auth, getAgents);

module.exports = router;
