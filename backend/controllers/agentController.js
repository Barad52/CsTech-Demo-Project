const Agent = require("../models/Agent");
const bcrypt = require("bcryptjs");

exports.addAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);
  const agent = await Agent.create({
    name,
    email,
    mobile,
    password: hashed
  });

  res.json(agent);
};

exports.getAgents = async (req, res) => {
  const agents = await Agent.find();
  res.json(agents);
};
