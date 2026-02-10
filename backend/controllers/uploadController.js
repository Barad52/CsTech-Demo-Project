const csv = require("csv-parser");
const fs = require("fs");
const Agent = require("../models/Agent");
const Task = require("../models/Task");
const xlsx = require("xlsx");

exports.uploadCSV = async (req, res) => {
  const agents = await Agent.find();
  if (agents.length < 5) {
    return res.status(400).json({ message: "Minimum 5 agents required" });
  }

  let rows = [];

  if (req.file.originalname.endsWith(".csv")) {
    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => rows.push(data))
      .on("end", async () => {
        await distribute(rows, agents);
        res.json({ message: "Data distributed successfully" });
      });
  } else {
    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    rows = xlsx.utils.sheet_to_json(sheet);
    await distribute(rows, agents);
    res.json({ message: "Data distributed successfully" });
  }
};

async function distribute(rows, agents) {
  let index = 0;
  for (let row of rows) {
    await Task.create({
      firstName: row.FirstName,
      phone: row.Phone,
      notes: row.Notes,
      agent: agents[index]._id
    });
    index = (index + 1) % agents.length;
  }
}
