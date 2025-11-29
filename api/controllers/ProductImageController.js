const express = require("express");
const app = express();
const ProductImageModel = require("../models/ProductImageModel");
const SleeveRWD1ImageModel = require("../models/SleeveRWD1Model");
const AddPdfMachineTCLAllModel = require("../models/AddPdfMachineTCLAllModel");
const AddPdfMachineTDAllModel = require("../models/AddPdfMachineTDAllModel");
const AddPdfMachineTCFAllModel = require("../models/AddPdfMachineTCFAllModel");
const AddPdfMachineSBAllModel = require("../models/AddPdfMachineSBAllModel");

const Service = require("./Service");
const fileUpload = require("express-fileupload");
const fs = require("fs");

const ProductModel = require("../models/ProductModel");



// ----------------- Start PDF All ------------------------------------------------
app.use(fileUpload());

const path = require("path");   // ⭐ เพิ่มบรรทัดนี้

app.post("/productImage/insert", Service.isLogin, async (req, res) => {

  try {
    // return res.send('ok')// Test ดูค่า
    //  const { status,mesering } = req.body

    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    // const productImage = req.body.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploads/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await ProductImageModel.create({
        isMain: false,
        imageName: fullNewName,
        imageName1: fullNewName,
        productId: req.body.productId,
        status: req.body.status, 
        mesering: req.body.mesering, 
        afterset: req.body.afterset, 
        barcode: req.body.barcode, 
        name: req.body.name, 
        shift: req.body.shift, 
        machine: req.body.machine,
        model: req.body.model, 
        process: req.body.process, 
        nameeqm: req.body.nameeqm, 
        dateeqm: req.body.dateeqm, 
        timeeqm: req.body.timeeqm, 
        afterset: req.body.afterset,
        nameafterset: req.body.nameafterset,
        tool_number_reference: req.body.tool_number_reference,
      });
      // res.send({ productImage: productImage, uploadPath: uploadPath}); // Test ดูค่า
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

// ⭐ บังคับให้ดาวน์โหลดไฟล์จากโฟลเดอร์ uploads
app.get("/download/:filename", (req, res) => {
  const filePath = path.join(__dirname, "uploads", req.params.filename);
  console.log("Looking for file:", filePath);

  res.download(filePath, (err) => {
    if (err) {
      console.error("Download error:", err);
      return res.status(404).send("File not found");
    }
  });
});

app.post("/productImage/insertImageProjector", Service.isLogin, async (req, res) => {
  try {
    // return res.send('ok')// Test ดูค่า
    //  const { status,mesering } = req.body
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    // const productImage = req.body.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploads/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await ProductImageModel.create({
        isMain: false,
        imageName: fullNewName,
        imageName1: fullNewName,
        productId: req.body.productId,
        afterset: req.body.afterset, // ใช้ req.body.mesering แทน mesering
        barcode: req.body.barcode, // ใช้ req.body.mesering แทน mesering
        name: req.body.name, // ใช้ req.body.mesering แทน mesering
        shift: req.body.shift, // ใช้ req.body.mesering แทน mesering
        machine: req.body.machine, // ใช้ req.body.mesering แทน mesering
        model: req.body.model, // ใช้ req.body.mesering แทน mesering
        process: req.body.process, // ใช้ req.body.mesering แทน mesering
        afterset: req.body.afterset,
        projector_type: req.body.projector_type,
        projector_status: req.body.projector_status,

      });
      // res.send({ productImage: productImage, uploadPath: uploadPath}); // Test ดูค่า
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});


// app.use(fileUpload());
app.delete("/productImage/delete/:id", Service.isLogin, async (req, res) => {
  try {
    const row = await ProductImageModel.findByPk(req.params.id);
    const imageName = row.imageName;

    await ProductImageModel.destroy({
      where: {
        id: req.params.id,
      },
    });

    fs.unlinkSync("uploads/" + imageName);

    res.send({ message: "success" });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/list/:productId", Service.isLogin, async (req, res) => {
  try {
    const results = await ProductImageModel.findAll({
      where: {
        productId: req.params.productId,
      },
      order: [["id", "DESC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});
app.get("/productImage/listProjector/:productId", Service.isLogin, async (req, res) => {
  try {
    const results = await ProductImageModel.findAll({
      where: {
        productId: req.params.productId,
      },
      order: [["id", "DESC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get(
  "/productImage/mesering/:productId",
  Service.isLogin,
  async (req, res) => {
    try {
      ProductModel.hasMany(ProductImageModel);

      const results = await ProductImageModel.findAll({
        where: {
          productId: req.params.productId,
        },
        order: [["id", "DESC"]],
      });
      res.send({ message: "success", results: results });
    } catch (e) {
      res.statusCode = 500;
      res.send({ message: e.message });
    }
  }
);

// ----------------- End PDF All ------------------------------------------------

// ----------------- Start PDF RWD1 ------------------------------------------------
app.post("/productImage/insertRWD1", Service.isLogin, async (req, res) => {
  try {
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploads/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await SleeveRWD1ImageModel.create({
        isMain: false,
        imageName: fullNewName,
        toolnumber: req.body.toolnumber,
      });
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/getAllRWD1", async (req, res) => {
  try {
    const results = await SleeveRWD1ImageModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.delete(
  "/productImage/deleteRWD1/:id",
  Service.isLogin,
  async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).send({ message: "Invalid ID" });
      return;
    }

    try {
      const row = await SleeveRWD1ImageModel.findByPk(id);
      if (!row) {
        res.status(404).send({ message: "Image not found" });
        return;
      }

      const imageName = row.imageName;

      await SleeveRWD1ImageModel.destroy({
        where: {
          id: id,
        },
      });

      fs.unlinkSync("uploads/" + imageName);

      res.send({ message: "success" });
    } catch (e) {
      console.error("Error deleting image:", e);
      res.status(500).send({ message: e.message });
    }
  }
);

// ----------------- End PDF RWD1 ------------------------------------------------



// ----------------- Start PDF All Model TCL Machine ------------------------------------------------
app.post("/productImage/insertAllModelTCLMachine", Service.isLogin, async (req, res) => {
  try {
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await AddPdfMachineTCLAllModel.create({
        isMain: false,
        imageName: fullNewName,
        process: req.body.process,
        model: req.body.model,
        toolnumber: req.body.toolnumber,
        machine_type: req.body.machine_type,
      });
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/getAllModelTCLMachine", async (req, res) => {
  try {
    const results = await AddPdfMachineTCLAllModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getUpdateTCLImage/:id", async (req, res) => {
  try {
    const { id } = req.params; // ดึง ID จาก URL พารามิเตอร์
    const result = await AddPdfMachineTCLAllModel.findOne({
      where: { id: id }, // กรองด้วย id ที่ได้รับ
    });

    if (result) {
      res.send({ message: "success", result: result });
    } else {
      res.status(404).send({ message: "PDF not found" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getToolNumberTCL", async (req, res) => {
  let result = await AddPdfMachineTCLAllModel.findAll(
    {
      order: ["toolnumber"],
    }
  );

  return res.json({ result });
});

app.delete(
  "/productImage/deleteAllModelTCLMachine/:id",
  Service.isLogin,
  async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).send({ message: "Invalid ID" });
      return;
    }

    try {
      const row = await AddPdfMachineTCLAllModel.findByPk(id);
      if (!row) {
        res.status(404).send({ message: "Image not found" });
        return;
      }

      const imageName = row.imageName;

      await AddPdfMachineTCLAllModel.destroy({
        where: {
          id: id,
        },
      });

      fs.unlinkSync("uploadproduction/" + imageName);

      res.send({ message: "success" });
    } catch (e) {
      console.error("Error deleting image:", e);
      res.status(500).send({ message: e.message });
    }
  }
);

app.post("/productImage/searchTCL", async (req, res) => {
  const { process, model, machine_type } = req.body;

  try {
    // ดึงข้อมูลที่ตรงกับ process และ model
    const results = await AddPdfMachineTCLAllModel.findAll({
      where: {
        process: process || "",   // ใช้เงื่อนไข process
        model: model || "",       // ใช้เงื่อนไข model
        machine_type: machine_type || "",       // ใช้เงื่อนไข machine_type
      },
      order: [["id", "ASC"]],
    });

    // ส่งผลลัพธ์กลับไปยังฝั่งไคลเอนต์
    if (results.length > 0) {
      res.send({ message: "success", results: results });
    } else {
      res.send({ message: "no results", results: [] });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.put("/productImage/updateAllModelTCLMachine/:id", Service.isLogin, async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบว่ามีไฟล์ productImage หรือไม่
    if (req.files && req.files.productImage) {
      const productImage = req.files.productImage;

      const myDate = new Date();
      const y = myDate.getFullYear();
      const m = myDate.getMonth() + 1;
      const d = myDate.getDate();
      const h = myDate.getHours();
      const mm = myDate.getMinutes();
      const s = myDate.getSeconds();
      const ms = myDate.getMilliseconds();
      const random = Math.random() * 1000;
      const newName = `${y}-${m}-${d}-${h}-${mm}-${s}-${ms}-${random}`;
      const arr = productImage.name.split(".");
      const ext = arr[arr.length - 1];
      const fullNewName = `${newName}.${ext}`;
      const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

      // ย้ายไฟล์ที่ถูกอัปโหลดไปยังโฟลเดอร์ที่ต้องการ
      await productImage.mv(uploadPath, async (err) => {
        if (err) throw new Error(err);

        // อัปเดตข้อมูลพร้อมกับชื่อไฟล์ใหม่
        await AddPdfMachineTCLAllModel.update(
          {
            isMain: false,
            imageName: fullNewName,
            process: req.body.process,
            model: req.body.model,
            toolnumber: req.body.toolnumber,
            machine_type: req.body.machine_type,
          },
          { where: { id: id } }
        );

        res.send({ message: "success" });
      });
    } else {
      // ถ้าไม่มีไฟล์ที่ถูกอัปโหลดใหม่, อัปเดตเฉพาะข้อมูลอื่น ๆ
      await AddPdfMachineTCLAllModel.update(
        {
          process: req.body.process,
          model: req.body.model,
          toolnumber: req.body.toolnumber,
          machine_type: req.body.machine_type,
        },
        { where: { id: id } }
      );

      res.send({ message: "success" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

// ----------------- End PDF All Model TCL Machine ------------------------------------------------

// ----------------- Start PDF All Model TD Machine ------------------------------------------------
app.post("/productImage/insertAllModelTDMachine", Service.isLogin, async (req, res) => {
  try {
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await AddPdfMachineTDAllModel.create({
        isMain: false,
        imageName: fullNewName,
        process: req.body.process,
        model: req.body.model,
        toolnumber: req.body.toolnumber,
        machine_type: req.body.machine_type,
      });
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/getAllModelTDMachine", async (req, res) => {
  try {
    const results = await AddPdfMachineTDAllModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getUpdateTDImage/:id", async (req, res) => {
  try {
    const { id } = req.params; // ดึง ID จาก URL พารามิเตอร์
    const result = await AddPdfMachineTDAllModel.findOne({
      where: { id: id }, // กรองด้วย id ที่ได้รับ
    });

    if (result) {
      res.send({ message: "success", result: result });
    } else {
      res.status(404).send({ message: "PDF not found" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getToolNumberTD", async (req, res) => {
  let result = await AddPdfMachineTDAllModel.findAll(
    {
      order: ["toolnumber"],
    }
  );

  return res.json({ result });
});

app.delete(
  "/productImage/deleteAllModelTDMachine/:id",
  Service.isLogin,
  async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).send({ message: "Invalid ID" });
      return;
    }

    try {
      const row = await AddPdfMachineTDAllModel.findByPk(id);
      if (!row) {
        res.status(404).send({ message: "Image not found" });
        return;
      }

      const imageName = row.imageName;

      await AddPdfMachineTDAllModel.destroy({
        where: {
          id: id,
        },
      });

      fs.unlinkSync("uploadproduction/" + imageName);

      res.send({ message: "success" });
    } catch (e) {
      console.error("Error deleting image:", e);
      res.status(500).send({ message: e.message });
    }
  }
);

app.post("/productImage/searchTD", async (req, res) => {
  const { process, model, machine_type } = req.body;

  try {
    // ดึงข้อมูลที่ตรงกับ process และ model
    const results = await AddPdfMachineTDAllModel.findAll({
      where: {
        process: process || "",   // ใช้เงื่อนไข process
        model: model || "",       // ใช้เงื่อนไข model
        machine_type: machine_type || "",       // ใช้เงื่อนไข machine_type
      },
      order: [["id", "ASC"]],
    });

    // ส่งผลลัพธ์กลับไปยังฝั่งไคลเอนต์
    if (results.length > 0) {
      res.send({ message: "success", results: results });
    } else {
      res.send({ message: "no results", results: [] });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.put("/productImage/updateAllModelTDMachine/:id", Service.isLogin, async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบว่ามีไฟล์ productImage หรือไม่
    if (req.files && req.files.productImage) {
      const productImage = req.files.productImage;

      const myDate = new Date();
      const y = myDate.getFullYear();
      const m = myDate.getMonth() + 1;
      const d = myDate.getDate();
      const h = myDate.getHours();
      const mm = myDate.getMinutes();
      const s = myDate.getSeconds();
      const ms = myDate.getMilliseconds();
      const random = Math.random() * 1000;
      const newName = `${y}-${m}-${d}-${h}-${mm}-${s}-${ms}-${random}`;
      const arr = productImage.name.split(".");
      const ext = arr[arr.length - 1];
      const fullNewName = `${newName}.${ext}`;
      const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

      // ย้ายไฟล์ที่ถูกอัปโหลดไปยังโฟลเดอร์ที่ต้องการ
      await productImage.mv(uploadPath, async (err) => {
        if (err) throw new Error(err);

        // อัปเดตข้อมูลพร้อมกับชื่อไฟล์ใหม่
        await AddPdfMachineTDAllModel.update(
          {
            isMain: false,
            imageName: fullNewName,
            process: req.body.process,
            model: req.body.model,
            toolnumber: req.body.toolnumber,
            machine_type: req.body.machine_type,
          },
          { where: { id: id } }
        );

        res.send({ message: "success" });
      });
    } else {
      // ถ้าไม่มีไฟล์ที่ถูกอัปโหลดใหม่, อัปเดตเฉพาะข้อมูลอื่น ๆ
      await AddPdfMachineTDAllModel.update(
        {
          process: req.body.process,
          model: req.body.model,
          toolnumber: req.body.toolnumber,
          machine_type: req.body.machine_type,
        },
        { where: { id: id } }
      );

      res.send({ message: "success" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

// ----------------- End PDF All Model TD Machine ------------------------------------------------

// ----------------- Start PDF All Model TCF Machine ------------------------------------------------

app.post("/productImage/insertAllModelTCFMachine", Service.isLogin, async (req, res) => {
  try {
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await AddPdfMachineTCFAllModel.create({
        isMain: false,
        imageName: fullNewName,
        process: req.body.process,
        model: req.body.model,
        toolnumber: req.body.toolnumber,
        machine_type: req.body.machine_type,
      });
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/getAllModelTCFMachine", async (req, res) => {
  try {
    const results = await AddPdfMachineTCFAllModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getUpdateTCFImage/:id", async (req, res) => {
  try {
    const { id } = req.params; // ดึง ID จาก URL พารามิเตอร์
    const result = await AddPdfMachineTCFAllModel.findOne({
      where: { id: id }, // กรองด้วย id ที่ได้รับ
    });

    if (result) {
      res.send({ message: "success", result: result });
    } else {
      res.status(404).send({ message: "PDF not found" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getToolNumberTCF", async (req, res) => {
  let result = await AddPdfMachineTCFAllModel.findAll(
    {
      order: ["toolnumber"],
    }
  );

  return res.json({ result });
});

app.delete(
  "/productImage/deleteAllModelTCFMachine/:id",
  Service.isLogin,
  async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).send({ message: "Invalid ID" });
      return;
    }

    try {
      const row = await AddPdfMachineTCFAllModel.findByPk(id);
      if (!row) {
        res.status(404).send({ message: "Image not found" });
        return;
      }

      const imageName = row.imageName;

      await AddPdfMachineTCFAllModel.destroy({
        where: {
          id: id,
        },
      });

      fs.unlinkSync("uploadproduction/" + imageName);

      res.send({ message: "success" });
    } catch (e) {
      console.error("Error deleting image:", e);
      res.status(500).send({ message: e.message });
    }
  }
);

app.post("/productImage/searchTCF", async (req, res) => {
  const { process, model, machine_type } = req.body;

  try {
    // ดึงข้อมูลที่ตรงกับ process และ model
    const results = await AddPdfMachineTCFAllModel.findAll({
      where: {
        process: process || "",   // ใช้เงื่อนไข process
        model: model || "",       // ใช้เงื่อนไข model
        machine_type: machine_type || "",       // ใช้เงื่อนไข machine_type
      },
      order: [["id", "ASC"]],
    });

    // ส่งผลลัพธ์กลับไปยังฝั่งไคลเอนต์
    if (results.length > 0) {
      res.send({ message: "success", results: results });
    } else {
      res.send({ message: "no results", results: [] });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.put("/productImage/updateAllModelTCFMachine/:id", Service.isLogin, async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบว่ามีไฟล์ productImage หรือไม่
    if (req.files && req.files.productImage) {
      const productImage = req.files.productImage;

      const myDate = new Date();
      const y = myDate.getFullYear();
      const m = myDate.getMonth() + 1;
      const d = myDate.getDate();
      const h = myDate.getHours();
      const mm = myDate.getMinutes();
      const s = myDate.getSeconds();
      const ms = myDate.getMilliseconds();
      const random = Math.random() * 1000;
      const newName = `${y}-${m}-${d}-${h}-${mm}-${s}-${ms}-${random}`;
      const arr = productImage.name.split(".");
      const ext = arr[arr.length - 1];
      const fullNewName = `${newName}.${ext}`;
      const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

      // ย้ายไฟล์ที่ถูกอัปโหลดไปยังโฟลเดอร์ที่ต้องการ
      await productImage.mv(uploadPath, async (err) => {
        if (err) throw new Error(err);

        // อัปเดตข้อมูลพร้อมกับชื่อไฟล์ใหม่
        await AddPdfMachineTCFAllModel.update(
          {
            isMain: false,
            imageName: fullNewName,
            process: req.body.process,
            model: req.body.model,
            toolnumber: req.body.toolnumber,
            machine_type: req.body.machine_type,
          },
          { where: { id: id } }
        );

        res.send({ message: "success" });
      });
    } else {
      // ถ้าไม่มีไฟล์ที่ถูกอัปโหลดใหม่, อัปเดตเฉพาะข้อมูลอื่น ๆ
      await AddPdfMachineTCFAllModel.update(
        {
          process: req.body.process,
          model: req.body.model,
          toolnumber: req.body.toolnumber,
          machine_type: req.body.machine_type,
        },
        { where: { id: id } }
      );

      res.send({ message: "success" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

// ----------------- End PDF All Model TCF Machine ------------------------------------------------

// ----------------- Start PDF All Model SB Machine ------------------------------------------------

app.post("/productImage/insertAllModelSBMachine", Service.isLogin, async (req, res) => {
  try {
    const myDate = new Date();
    const y = myDate.getFullYear();
    const m = myDate.getMonth() + 1;
    const d = myDate.getDate();
    const h = myDate.getHours();
    const mm = myDate.getMinutes();
    const s = myDate.getSeconds();
    const ms = myDate.getMilliseconds();
    const productImage = req.files.productImage;
    const random = Math.random() * 1000;
    const newName =
      y +
      "-" +
      m +
      "-" +
      d +
      "-" +
      h +
      "-" +
      mm +
      "-" +
      s +
      "-" +
      ms +
      "-" +
      random;
    const arr = productImage.name.split(".");
    const ext = arr[arr.length - 1];
    const fullNewName = newName + "." + ext;
    const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

    await productImage.mv(uploadPath, async (err) => {
      if (err) throw new Error(err);
      res.send({ message: "success" });

      await AddPdfMachineSBAllModel.create({
        isMain: false,
        imageName: fullNewName,
        process: req.body.process,
        model: req.body.model,
        toolnumber: req.body.toolnumber,
        machine_type: req.body.machine_type,
      });
    });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get("/productImage/getAllModelSBMachine", async (req, res) => {
  try {
    const results = await AddPdfMachineSBAllModel.findAll({
      order: [["id", "ASC"]],
    });
    res.send({ message: "success", results: results });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getUpdateSBImage/:id", async (req, res) => {
  try {
    const { id } = req.params; // ดึง ID จาก URL พารามิเตอร์
    const result = await AddPdfMachineSBAllModel.findOne({
      where: { id: id }, // กรองด้วย id ที่ได้รับ
    });

    if (result) {
      res.send({ message: "success", result: result });
    } else {
      res.status(404).send({ message: "PDF not found" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get("/productImage/getToolNumberSB", async (req, res) => {
  let result = await AddPdfMachineSBAllModel.findAll(
    {
      order: ["toolnumber"],
    }
  );

  return res.json({ result });
});

app.delete(
  "/productImage/deleteAllModelSBMachine/:id",
  Service.isLogin,
  async (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id)) {
      res.status(400).send({ message: "Invalid ID" });
      return;
    }

    try {
      const row = await AddPdfMachineSBAllModel.findByPk(id);
      if (!row) {
        res.status(404).send({ message: "Image not found" });
        return;
      }

      const imageName = row.imageName;

      await AddPdfMachineSBAllModel.destroy({
        where: {
          id: id,
        },
      });

      fs.unlinkSync("uploadproduction/" + imageName);

      res.send({ message: "success" });
    } catch (e) {
      console.error("Error deleting image:", e);
      res.status(500).send({ message: e.message });
    }
  }
);

app.post("/productImage/searchSB", async (req, res) => {
  const { process, model, machine_type } = req.body;

  try {
    // ดึงข้อมูลที่ตรงกับ process และ model
    const results = await AddPdfMachineSBAllModel.findAll({
      where: {
        process: process || "",   // ใช้เงื่อนไข process
        model: model || "",       // ใช้เงื่อนไข model
        machine_type: machine_type || "",       // ใช้เงื่อนไข machine_type
      },
      order: [["id", "ASC"]],
    });

    // ส่งผลลัพธ์กลับไปยังฝั่งไคลเอนต์
    if (results.length > 0) {
      res.send({ message: "success", results: results });
    } else {
      res.send({ message: "no results", results: [] });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.put("/productImage/updateAllModelSBMachine/:id", Service.isLogin, async (req, res) => {
  try {
    const { id } = req.params;

    // ตรวจสอบว่ามีไฟล์ productImage หรือไม่
    if (req.files && req.files.productImage) {
      const productImage = req.files.productImage;

      const myDate = new Date();
      const y = myDate.getFullYear();
      const m = myDate.getMonth() + 1;
      const d = myDate.getDate();
      const h = myDate.getHours();
      const mm = myDate.getMinutes();
      const s = myDate.getSeconds();
      const ms = myDate.getMilliseconds();
      const random = Math.random() * 1000;
      const newName = `${y}-${m}-${d}-${h}-${mm}-${s}-${ms}-${random}`;
      const arr = productImage.name.split(".");
      const ext = arr[arr.length - 1];
      const fullNewName = `${newName}.${ext}`;
      const uploadPath = __dirname + "/../uploadproduction/" + fullNewName;

      // ย้ายไฟล์ที่ถูกอัปโหลดไปยังโฟลเดอร์ที่ต้องการ
      await productImage.mv(uploadPath, async (err) => {
        if (err) throw new Error(err);

        // อัปเดตข้อมูลพร้อมกับชื่อไฟล์ใหม่
        await AddPdfMachineSBAllModel.update(
          {
            isMain: false,
            imageName: fullNewName,
            process: req.body.process,
            model: req.body.model,
            toolnumber: req.body.toolnumber,
            machine_type: req.body.machine_type,
          },
          { where: { id: id } }
        );

        res.send({ message: "success" });
      });
    } else {
      // ถ้าไม่มีไฟล์ที่ถูกอัปโหลดใหม่, อัปเดตเฉพาะข้อมูลอื่น ๆ
      await AddPdfMachineSBAllModel.update(
        {
          process: req.body.process,
          model: req.body.model,
          toolnumber: req.body.toolnumber,
          machine_type: req.body.machine_type,
        },
        { where: { id: id } }
      );

      res.send({ message: "success" });
    }
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

// ----------------- End PDF All Model SB Machine ------------------------------------------------





module.exports = app;
