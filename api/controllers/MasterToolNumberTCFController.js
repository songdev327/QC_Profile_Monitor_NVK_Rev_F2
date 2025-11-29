const express = require("express");
const app = express();

const MasterToolNumberTCFModel = require("../models/MasterToolNumberTCFModel");
const MasterToolNumberSpecTCFModel = require("../models/MasterToolNumberSpecTCFModel");

app.post("/masterToolNumber/masterToolNumberInsertTCF", async (req, res) => {
  // console.log("Request received:", req.body); // ตรวจสอบข้อมูลที่ได้รับ
  try {
    const { Machine_Number, Partname_Model, process, tool_no } = req.body;

    let result = await MasterToolNumberTCFModel.create({
      Machine_Number: Machine_Number,
      Partname_Model: Partname_Model,
      process: process,
      tool_no: tool_no,
    });
    res.send({ message: "success", result: result });
  } catch (e) {
    console.error(e); // แสดงข้อผิดพลาดใน console
    res.send({ message: e.message });
  }
});

app.get("/masterToolNumber/masterToolNumberListTCF", async (req, res) => {
  try {
    const results = await MasterToolNumberTCFModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});


app.post("/api/toolNumBerListTCF", async (req, res) => {
  const { machineNumber, partNameModel } = req.body;

  // console.log("API Request:", machineNumber, partNameModel);

  try {
    const toolNumbers = await MasterToolNumberTCFModel.findAll({
      where: {
        Machine_Number: machineNumber.trim(),
        Partname_Model: partNameModel.trim(),
      },
      attributes: ["tool_no"],
    });
    
    // console.log("Fetched Tool Numbers:", toolNumbers); // บันทึกค่าที่ได้จากฐานข้อมูล
    
    if (!toolNumbers.length) {
      return res.status(404).json({ message: "ไม่พบหมายเลขเครื่องมือ" });
    }

    res.json(toolNumbers); // ส่ง tool numbers ไปยัง frontend
  } catch (error) {
    console.error("Error fetching tool numbers:", error);
    res.status(500).json({ message: "ข้อผิดพลาดภายในเซิร์ฟเวอร์" });
  }
});

app.post("/api/toolNumBerListNewSpecTCF", async (req, res) => {
  const { machineNumber, partNameModel, processName } = req.body;

  // console.log("Received request with:", { machineNumber, partNameModel }); // ตรวจสอบค่าที่ได้รับ

  try {
    const toolNumbers = await MasterToolNumberTCFModel.findAll({
      where: {
        Machine_Number: machineNumber.trim(),
        Partname_Model: partNameModel.trim(),
        process: processName.trim(),
      },
      attributes: ["tool_no"],
    });

    // console.log("Fetched Tool Numbers:", toolNumbers); // ตรวจสอบค่าที่ได้จากฐานข้อมูล

    if (!toolNumbers.length) {
      return res.status(404).json({ message: "ไม่พบหมายเลขเครื่องมือ" });
    }

  const toolNumbersWithSpecs = await Promise.all(toolNumbers.map(async (tool) => {
  const specs = await MasterToolNumberSpecTCFModel.findAll({
    where: {
      Machine_Number: machineNumber.trim(),
      Partname_Model: partNameModel.trim(),
      process: processName.trim(),
      tool_no: tool.tool_no,
    },
    attributes: ["tool_no", "section_check", "spec_tool_no", "pass", "reject" ,"rev_control","part_no", "mesering_type","sequence_number_spec", "spec_center"],
    order: [['sequence_number_spec', 'ASC']], // ลำดับจาก id
  });

  return {
    ...tool.dataValues,
    specs: specs.map(spec => ({
      ...spec.dataValues,
      pass: spec.dataValues.pass || "", // ตรวจสอบค่าที่ได้จากฐานข้อมูล
      reject: spec.dataValues.reject || "", 
    })),
  };
}));
res.json(toolNumbersWithSpecs);
  } catch (error) {
    console.error("Error fetching tool numbers:", error); // บันทึกข้อผิดพลาด
    res.status(500).json({ message: "ข้อผิดพลาดภายในเซิร์ฟเวอร์" });
  }
});

app.put("/masterToolNumber/updateTCF/:id", async (req, res) => {
  try {
    const { Machine_Number, Partname_Model, process, tool_no } = req.body;
    
    const result = await MasterToolNumberTCFModel.update(
      {
        Machine_Number: Machine_Number.trim(),
        Partname_Model: Partname_Model.trim(),
        process: process.trim(),
        tool_no: tool_no,
      },
      {
        where: {
          id: req.params.id,
        },
      }
    );

    if (result[0] > 0) {
      res.send({ message: "success" });
    } else {
      res.status(404).send({ message: "Machine not found or no changes made" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.delete("/machinesToolNumber/deleteTCF/:id",  async (req, res) => {
  try {
    await MasterToolNumberTCFModel.destroy({
      where: {
        id: req.params.id,
      },
    });
    res.send({ message: "success" });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/machinesToolNumber/listSearchToolTCF", async (req, res) => {
  try {
    const results = await MasterToolNumberTCFModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", result: results }); // ควรใช้ result แทน results
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});



module.exports = app;