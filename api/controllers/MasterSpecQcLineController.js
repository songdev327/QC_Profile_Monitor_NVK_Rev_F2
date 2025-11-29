const express = require("express");
const app = express();
const MasterSpecQcLineModel = require("../models/MasterSpecQcLineModel");
const MasterTypeMachineModel = require("../models/MasterTypeMachineModel");

app.post("/masterSpecQcLine/masterSpecQcLineInsert", async (req, res) => {
    // console.log("Request received:", req.body); // ตรวจสอบข้อมูลที่ได้รับ
    try {
      const {Machine_Number, Partname_Model, tool_no, spec} = req.body;

      let result = await MasterSpecQcLineModel.create({
        Machine_Number: Machine_Number,
        Partname_Model: Partname_Model,
        tool_no: tool_no,
        spec: spec

      });
      res.send({ message: "success", result: result });
    } catch (e) {
      console.error(e); // แสดงข้อผิดพลาดใน console
      res.send({ message: e.message });
    }
  });

  app.get("/masterSpecQcLine/masterSpecQcLineList", async (req, res) => {
    try {
      const results = await MasterSpecQcLineModel.findAll({
        order: [["id", "ASC"]],
      });
      res.send({ message: "success", results: results });
    } catch (e) {
      res.status(500).send({ message: e.message });
    }
  });

  app.put("/masterSpecQcLine/update/:id", async (req, res) => {
    try {
      const { Machine_Number, Partname_Model, tool_no, spec } = req.body;
      
      const result = await MasterSpecQcLineModel.update(
        {
          Machine_Number: Machine_Number,
          Partname_Model: Partname_Model,
          tool_no: tool_no,
          spec: spec,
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

  app.get("/masterSpecQcLine/listSearchSpec", async (req, res) => {
    try {
      const results = await MasterSpecQcLineModel.findAll({
        order: [["id", "ASC"]],
      });
      res.send({ message: "success", result: results }); // ควรใช้ result แทน results
    } catch (e) {
      res.status(500).send({ message: e.message });
    }
  });

  app.get("/masterSpecQcLine/listSearchTypeMC", async (req, res) => {
    try {
      const results = await MasterTypeMachineModel.findAll({
        order: [["id", "ASC"]],
      });
      res.send({ message: "success", result: results }); // ควรใช้ result แทน results
    } catch (e) {
      res.status(500).send({ message: e.message });
    }
  });

  app.get('/api/spec', async (req, res) => {
    const { tNumbers, machineNumber, partNameModel } = req.query; // Expecting tNumbers as a comma-separated string
    
    try {
        const toolNumbers = tNumbers.split(','); // Split the string into an array
        
        // ดึง tool_no จาก ProductModel ที่ตรงกับ machineNumber และ partNameModel
        const products = await ProductModel.findAll({
            where: {
                machine: machineNumber,
                model: partNameModel
            }
        });

        const productToolNumbers = products.map(product => {
            return product.t5; // หรือ field ที่คุณต้องการจาก ProductModel
        });

        const specData = await MasterSpecQcLineModel.findAll({
            where: {
                tool_no: toolNumbers.length > 0 ? toolNumbers : productToolNumbers // ใช้ productToolNumbers หาก tNumbers ไม่มีค่า
            }
        });

        if (specData.length === 0) {
            return res.status(404).json({ message: 'No specs found for these criteria.' });
        }

        res.json(specData);
    } catch (error) {
        console.error("Error fetching specs:", error);
        res.status(500).json({ message: error.message });
    }
});


module.exports = app;