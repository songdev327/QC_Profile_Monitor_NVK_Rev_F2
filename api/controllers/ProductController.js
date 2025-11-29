const express = require('express')
const app = express()
const ProductModel = require('../models/ProductModel');
const Service = require('./Service');
const dayjs = require("dayjs");
const ProductImageModel = require('../models/ProductImageModel');
const ProductInputSpecModel = require('../models/ProductInputSpecModel');

const ProductInputAfterSetModel = require("../models/ProductInputAfterSetModel"); // ← path ตามจริงของคุณ

app.post("/product/insert", Service.isLogin, async (req, res) => {
  try {
    let payload = req.body;
    // payload.userId = Service.getMemberId(req);

    const result = await ProductModel.create(payload);
    res.send({ result: result, message: "success" });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get('/product/list', Service.isLogin, async (req, res) => {
  try {
    const limit = 100; // กำหนดจำนวนรายการต่อหน้า
    const offset = 0; // เริ่มที่บรรทัดแรก

    ProductModel.hasMany(ProductImageModel);
    const results = await ProductModel.findAll({
      include: [{
        model: ProductImageModel,
        // required: false // This indicates it's a left join
      }],
      order: [['id', 'DESC']], // เรียงลำดับจากล่าสุดไปเก่าสุด
      limit, // จำกัดจำนวนรายการที่ดึงออกมา
      offset // เริ่มจากรายการแรก (ล่าสุด)
    });

    res.send({ results, message: 'success' });
    // console.log(results);
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.post("/product/insertNewToolAuto", Service.isLogin, async (req, res) => {
  try {
    let payload = req.body;

    // console.log("Received Payload:", payload); // บันทึก Payload ที่ได้รับ

    const result = await ProductModel.create(payload);
    res.send({ result: result, message: "success" });
  } catch (e) {
    console.error("Error while inserting product:", e); // บันทึกข้อผิดพลาด
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.post("/product/insertProductInputSpec", Service.isLogin, async (req, res) => {
  try {
    const productInputSpecs = req.body; // รับข้อมูลที่ส่งมา

    // console.log("Received Product Input Specs:", productInputSpecs);

    // ตรวจสอบและตั้งค่า pass และ reject เป็นค่าว่างหากไม่มีค่า
    productInputSpecs.forEach((spec) => {
      if (!spec.spec_tool_no || spec.spec_tool_no.trim() === "") {
        spec.spec_tool_no = ""; // ถ้าไม่มีค่าให้เป็นค่าว่าง
      }

      if (!spec.pass) {
        spec.pass = "";  // ถ้า pass ไม่มีค่าให้เป็นค่าว่าง
      }
      if (!spec.reject) {
        spec.reject = "";  // ถ้า reject ไม่มีค่าให้เป็นค่าว่าง
      }

      // ตรวจสอบและเพิ่มค่า tool_change_case ที่ได้รับมา
      if (!spec.tool_change_case) {
        spec.tool_change_case = "";  // ถ้าไม่มีค่าให้เป็นค่าว่าง
      }
    });

    // เพิ่มข้อมูลลงใน ProductInputSpecModel โดยใช้ bulkCreate
    const result = await ProductInputSpecModel.bulkCreate(productInputSpecs); // ใช้ bulkCreate สำหรับเพิ่มข้อมูลหลายแถว

    res.send({ result: result, message: "success" });
  } catch (e) {
    console.error("Error while inserting product input specs:", e);
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get('/product/listNew', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit, // จำกัดข้อมูลที่ดึงเป็น 200 บรรทัด
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCL%' },
            { [Op.like]: 'TD%' },
            { [Op.like]: 'TCF%' },
            { [Op.like]: 'SB%' },
            // { [Op.like]: 'TBS%' },
            // { [Op.like]: 'TBM%' },
            // { [Op.like]: 'TTC%' },
            // { [Op.like]: 'TB-%' }
          ]
        }
      },
      order: [['id', 'DESC']] // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get('/product/listNewProductionTCL', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit, // จำกัดข้อมูลที่ดึงเป็น 200 บรรทัด
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCL%' },
            { [Op.like]: 'TD%' },
            { [Op.like]: 'TCF%' },
            { [Op.like]: 'SB%' }
          ]
        }
      },
      order: [['id', 'DESC']] // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});
app.get('/product/listNewProductionTD', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit, // จำกัดข้อมูลที่ดึงเป็น 200 บรรทัด
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TD%' },
            // { [Op.like]: 'CS%' },
            // { [Op.like]: 'SB%' },
            // { [Op.like]: 'TN%' }
          ]
        }
      },
      order: [['id', 'DESC']] // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});
app.get('/product/listNewProductionTCF', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit, // จำกัดข้อมูลที่ดึงเป็น 200 บรรทัด
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCF%' },
            // { [Op.like]: 'CS%' },
            // { [Op.like]: 'SB%' },
            // { [Op.like]: 'TN%' }
          ]
        }
      },
      order: [['id', 'DESC']] // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});
app.get('/product/listNewProductionSB', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit, // จำกัดข้อมูลที่ดึงเป็น 200 บรรทัด
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'SB%' },
            // { [Op.like]: 'CS%' },
            // { [Op.like]: 'SB%' },
            // { [Op.like]: 'TN%' }
          ]
        }
      },
      order: [['id', 'DESC']] // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get('/product/listNewMachineShaft', async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = 200; // ดึงข้อมูลสูงสุดแค่ 200 บรรทัด

  try {
    const results = await ProductModel.findAll({
      limit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TBS%' },
            { [Op.like]: 'TBM%' },
            { [Op.like]: 'TTC%' },
            { [Op.like]: 'TB-%' }
          ]
        }
      },
      order: [['id', 'DESC']]
    });

    res.send({ results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.get('/product1/list', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit,
      offset
    });
    res.send({ results, totalItems, message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get('/product2/list', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});
app.get('/product2/listMachineQCSleeve', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCL%' },
            { [Op.like]: 'TD%' },
            { [Op.like]: 'TCF%' },
            { [Op.like]: 'SB%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get('/product2/listMachineQCTCL', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCL%' },
            // { [Op.like]: 'TD%' },
            // { [Op.like]: 'TCF%' },
            // { [Op.like]: 'SB%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.get('/product2/listMachineQCTCF', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TCF%' },
            // { [Op.like]: 'TD%' },
            // { [Op.like]: 'TCF%' },
            // { [Op.like]: 'SB%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});
app.get('/product2/listMachineQCTD', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TD%' },
            // { [Op.like]: 'TD%' },
            // { [Op.like]: 'TCF%' },
            // { [Op.like]: 'SB%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});
app.get('/product2/listMachineQCSB', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'SB%' },
            // { [Op.like]: 'TD%' },
            // { [Op.like]: 'TCF%' },
            // { [Op.like]: 'SB%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});


app.get('/product2/listMachineQCShaft', Service.isLogin, async (req, res) => {
  try {
    const page = req.query.page || 1; // ถ้าไม่ระบุหน้าให้เริ่มที่หน้าแรก
    const limit = parseInt(req.query.limit) || 10; // กำหนดจำนวนรายการต่อหน้า ถ้าไม่ได้ระบุให้ใช้ค่าเริ่มต้นเป็น 10 รายการต่อหน้า
    const offset = (page - 1) * limit;

    const maxRows = 200; // กำหนดจำนวนบรรทัดสูงสุดที่จะดึงจากฐานข้อมูล
    const finalLimit = Math.min(limit, maxRows - offset); // จำกัดจำนวนข้อมูลที่สามารถดึงได้ตามจำนวนที่เหลือจาก maxRows

    ProductModel.hasMany(ProductImageModel);
    const { count: totalItems, rows: results } = await ProductModel.findAndCountAll({
      include: [{
        model: ProductImageModel,
      }],
      order: [['id', 'DESC']],
      limit: finalLimit,
      offset,
      where: {
        machine: {
          [Op.or]: [
            { [Op.like]: 'TBS%' },
            { [Op.like]: 'TBM%' },
            { [Op.like]: 'TTC%' },
            { [Op.like]: 'TB-%' }
          ]
        }
      },
    });

    res.send({ results, totalItems: Math.min(totalItems, maxRows), message: 'success' });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.post("/product/update", Service.isLogin, async (req, res) => {
  try {
    let payload = req.body;
    // payload.userId = Service.getMemberId(req);

    await ProductModel.update(payload, {
      where: {
        id: req.body.id,
      },
    });
    res.send({ message: "success" });
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

// app.post("/product/updateDetailNg", Service.isLogin, async (req, res) => {
//   try {
//     let payload = req.body;

//     let updateData = { ...payload };  // คัดลอก payload

//     if (payload.contour !== 'NG(Drawing)' && payload.contour !== 'Over target' && payload.contour !== 'Under target') {
//       // ถ้า contour ไม่ใช่ 'NG' จะไม่อัปเดตฟิลด์ contour_ng_target_spec และ contour_ng_drawing_spec
//       delete updateData.contour_ng_target_spec;
//       delete updateData.contour_ng_drawing_spec;
//       delete updateData.contour_over_target;
//       delete updateData.contour_under_target;
//     }

//     // ✅ รายชื่อ field ที่ต้องต่อค่าเดิม
//     const fields = [
//       "detail_ng_afterset",
//       "detail_ng_afterset2",
//       "detail_ng_afterset3",
//       "detail_ng_afterset4",
//       "detail_ng_afterset5",
//       "detail_ng_afterset6",
//       "detail_ng_afterset7"
//     ];

//     // ✅ ดึงข้อมูล product เดิมจากฐานข้อมูล
//     const existingProduct = await ProductModel.findByPk(payload.id);

//     fields.forEach((field) => {
//       const newValue = payload[field];

//       // ✅ ตรวจสอบเฉพาะ field ที่ถูกส่งมาจาก frontend และมีค่า
//       if (Object.hasOwn(payload, field) && newValue && newValue.trim() !== "") {
//         const existingValue = existingProduct[field];

//         console.log(`🟨 [${field}]`);
//         console.log(`  ➤ existing value: '${existingValue}'`);
//         console.log(`  ➤ new value     : '${newValue}'`);


//         if (existingValue && existingValue.trim() !== "") {
//           updateData[field] = existingValue + ", " + newValue;
//         } else {
//           updateData[field] = newValue;
//         }

//         console.log(`  ✅ update value : '${updateData[field]}'`);

//       } else {
//         // ❗ ถ้าไม่มีใน payload เลย → แปลว่า frontend ไม่ต้องการอัปเดต
//         delete updateData[field];

//         console.log(`❌ [${field}] not included in payload or empty → will NOT be updated`);

//       }
//     });

//     // ทำการอัปเดตข้อมูลในฐานข้อมูลตาม id ที่ได้รับ
//     await ProductModel.update(updateData, {
//       where: {
//         id: payload.id,
//       },
//     });

//     res.send({ message: "success" });
//   } catch (e) {
//     res.status(500).send({ message: e.message });
//     console.error("Error updating product:", e);  // แสดงข้อผิดพลาดที่เกิดขึ้น
//   }
// });


app.put("/product/updateDetailNg/:id", Service.isLogin, async (req, res) => {

  try {
    const id = req.params.id;
    // ดึงเฉพาะ field ที่เกี่ยวกับ Contour
    const {
      contour,
      contour_ng_target_spec,
      contour_ng_drawing_spec,
      contour_over_target,
      contour_under_target,
    } = req.body;

    const updateData = {}; // ✅ ไม่ spread req.body

    const existingProduct = await ProductModel.findByPk(id);
    if (!existingProduct) {
      return res.status(404).send({ message: "Product not found" });
    }

    // --------- จัดการเฉพาะ Contour + NG detail ----------
    if (typeof contour !== "undefined") {
      updateData.contour = contour;

      if (contour === "NG(Drawing)") {
        updateData.contour_ng_target_spec  = contour_ng_target_spec || null;
        updateData.contour_ng_drawing_spec = contour_ng_drawing_spec || null;
    

      } else if (contour === "Over target") {
        updateData.contour_over_target     = contour_over_target || null;


      } else if (contour === "Under target") {
        updateData.contour_under_target    = contour_under_target || null;

      } else {

      }
    }

    // ถ้าไม่มีอะไรต้องอัปเดตเลย
    if (Object.keys(updateData).length === 0) {
      return res.send({ message: "no change" });
    }

    const [affectedRows] = await ProductModel.update(updateData, {
      where: { id },
    });

    console.log("✅ Rows affected:", affectedRows);
    res.send({ message: "success" });
  } catch (e) {
    console.error("Error updating product:", e);
    res.status(500).send({ message: e.message });
  }

});



app.put("/product/updateDetailNgSulfcom/:id", Service.isLogin, async (req, res) => {

 try {
    const id = req.params.id;
    // ดึงเฉพาะ field ที่เกี่ยวกับ Sulfcom
    const {
      sulfcom,
      sulfcom_ng_target_spec,
      sulfcom_ng_drawing_spec,
      sulfcom_over_target,
      sulfcom_under_target,
    } = req.body;

    const updateData = {}; // ✅ ไม่ spread req.body

    const existingProduct = await ProductModel.findByPk(id);
    if (!existingProduct) {
      return res.status(404).send({ message: "Product not found" });
    }

    // --------- จัดการเฉพาะ Sulfcom + NG detail ----------
    if (typeof sulfcom !== "undefined") {
      updateData.sulfcom = sulfcom;

      if (sulfcom === "NG(Drawing)") {
        updateData.sulfcom_ng_target_spec  = sulfcom_ng_target_spec || null;
        updateData.sulfcom_ng_drawing_spec = sulfcom_ng_drawing_spec || null;
    

      } else if (sulfcom === "Over target") {
        updateData.sulfcom_over_target     = sulfcom_over_target || null;


      } else if (sulfcom === "Under target") {
        updateData.sulfcom_under_target    = sulfcom_under_target || null;

      } else {

      }
    }

    // ถ้าไม่มีอะไรต้องอัปเดตเลย
    if (Object.keys(updateData).length === 0) {
      return res.send({ message: "no change" });
    }

    const [affectedRows] = await ProductModel.update(updateData, {
      where: { id },
    });

    console.log("✅ Rows affected:", affectedRows);
    res.send({ message: "success" });
  } catch (e) {
    console.error("Error updating product:", e);
    res.status(500).send({ message: e.message });
  }

});


app.put("/product/updateDetailNgRoncom/:id", Service.isLogin, async (req, res) => {

 try {
    const id = req.params.id;
    // ดึงเฉพาะ field ที่เกี่ยวกับ roncom
    const {
      roncom,
      roncom_ng_target_spec,
      roncom_ng_drawing_spec,
      roncom_over_target,
      roncom_under_target,
    } = req.body;

    const updateData = {}; // ✅ ไม่ spread req.body

    const existingProduct = await ProductModel.findByPk(id);
    if (!existingProduct) {
      return res.status(404).send({ message: "Product not found" });
    }

    // --------- จัดการเฉพาะ roncom + NG detail ----------
    if (typeof roncom !== "undefined") {
      updateData.roncom = roncom;

      if (roncom === "NG(Drawing)") {
        updateData.roncom_ng_target_spec  = roncom_ng_target_spec || null;
        updateData.roncom_ng_drawing_spec = roncom_ng_drawing_spec || null;
    

      } else if (roncom === "Over target") {
        updateData.roncom_over_target     = roncom_over_target || null;


      } else if (roncom === "Under target") {
        updateData.roncom_under_target    = roncom_under_target || null;

      } else {

      }
    }

    // ถ้าไม่มีอะไรต้องอัปเดตเลย
    if (Object.keys(updateData).length === 0) {
      return res.send({ message: "no change" });
    }

    const [affectedRows] = await ProductModel.update(updateData, {
      where: { id },
    });

    console.log("✅ Rows affected:", affectedRows);
    res.send({ message: "success" });
  } catch (e) {
    console.error("Error updating product:", e);
    res.status(500).send({ message: e.message });
  }

});


app.put("/product/updateDetailNgI_series/:id", Service.isLogin, async (req, res) => {

 try {
    const id = req.params.id;
    // ดึงเฉพาะ field ที่เกี่ยวกับ i_series
    const {
      i_series,
      i_series_ng_target_spec,
      i_series_ng_drawing_spec,
      i_series_over_target,
      i_series_under_target,
    } = req.body;

    const updateData = {}; // ✅ ไม่ spread req.body

    const existingProduct = await ProductModel.findByPk(id);
    if (!existingProduct) {
      return res.status(404).send({ message: "Product not found" });
    }

    // --------- จัดการเฉพาะ i_series + NG detail ----------
    if (typeof i_series !== "undefined") {
      updateData.i_series = i_series;

      if (i_series === "NG(Drawing)") {
        updateData.i_series_ng_target_spec  = i_series_ng_target_spec || null;
        updateData.i_series_ng_drawing_spec = i_series_ng_drawing_spec || null;
    

      } else if (i_series === "Over target") {
        updateData.i_series_over_target     = i_series_over_target || null;


      } else if (i_series === "Under target") {
        updateData.i_series_under_target    = i_series_under_target || null;

      } else {

      }
    }

    // ถ้าไม่มีอะไรต้องอัปเดตเลย
    if (Object.keys(updateData).length === 0) {
      return res.send({ message: "no change" });
    }

    const [affectedRows] = await ProductModel.update(updateData, {
      where: { id },
    });

    console.log("✅ Rows affected:", affectedRows);
    res.send({ message: "success" });
  } catch (e) {
    console.error("Error updating product:", e);
    res.status(500).send({ message: e.message });
  }

});


app.post("/product/updateDetailProjector", Service.isLogin, async (req, res) => {
  try {
    let payload = req.body;

    // console.log("Payload for update:", payload);  // ตรวจสอบ payload ที่ส่งมา
    // ตรวจสอบว่ามีการส่งค่า name_qc_projector_check มาหรือไม่

    if (!payload.name_qc_projector_check || payload.name_qc_projector_check.trim() === '') {
      throw new Error("QC By off name.");
    }

    // ตรวจสอบว่าถ้าค่า contour เท่ากับ 'NG' ถึงจะทำการอัปเดต contour_ng_target_spec และ contour_ng_drawing_spec
    let updateData = { ...payload };  // คัดลอก payload

    await ProductModel.update(updateData, {
      where: {
        id: payload.id,
      },
    });

    res.send({ message: "success" });
  } catch (e) {
    res.status(500).send({ message: e.message });
    console.error("Error updating product:", e);  // แสดงข้อผิดพลาดที่เกิดขึ้น
  }
});

app.post('/product/barcode', Service.isLogin, async (req, res) => {
  try {
    const { barcode } = req.body; // ใช้ req.body.barcode แทน req.params.barcode
    const results = await ProductModel.findAll({
      where: {
        barcode: barcode,
      },
    });
    res.send({ results: results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
})

const { Op } = require('sequelize');

app.post("/product/ProductMC", Service.isLogin, async (req, res) => {
  try {
    const { startDate, endDate } = req.body; // ใช้ req.body.barcode แทน req.params.barcode
    const dateS = new Date(dayjs(startDate).locale("th").format("YYYY/MM/DD"));
    const dateE = new Date(dayjs(endDate + 86399).locale("th").format("YYYY/MM/DD"));
    // console.log(startDate, dateS);
    const results = await ProductModel.findAll({
      where: {
        createdAt: {
          [Op.and]: [
            { [Op.gte]: dateS },
            { [Op.lte]: dateE }
          ]
        }
      },
      order: [["barcode", "DESC"]],
    });
    // console.log(results);
    res.send({ results: results, message: "success" });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});

app.post("/product/ProductMCQC", Service.isLogin, async (req, res) => {
  try {
    const { machine, startDate, endDate } = req.body; // ใช้ req.body.barcode แทน req.params.barcode
    const dateS = new Date(dayjs(startDate).locale("th").format("YYYY/MM/DD"));
    const dateE = new Date(dayjs(endDate + 86399).locale("th").format("YYYY/MM/DD"));
    // console.log(startDate, dateS);
    const results = await ProductModel.findAll({
      where: {
        machine: machine,
        createdAt: {
          [Op.and]: [
            { [Op.gte]: dateS },
            { [Op.lte]: dateE }
          ]
        }
      },
      order: [["barcode", "DESC"]],
    });
    // console.log(results);
    res.send({ results: results, message: "success" });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});


app.post("/product/ProductMC_TCL", Service.isLogin, async (req, res) => {
  try {
    const { machine, startDate, endDate } = req.body;

    // ✅ ตรวจสอบว่ามีวันที่ไหม
    if (!startDate || !endDate) {
      return res.status(400).send({ message: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด" });
    }

    const dateS = new Date(`${startDate}T00:00:00`);
    const dateE = new Date(`${endDate}T23:59:59`);

    // ✅ ตรวจสอบ machine
    let whereCondition = {
      createdAt: {
        [Op.gte]: dateS,
        [Op.lte]: dateE,
      },
    };

    // ถ้ามี machine (เช่น TCL-01) → ดึงเฉพาะเครื่องนั้น
    if (machine && machine.trim() !== "") {
      whereCondition.machine = { [Op.eq]: machine };
    } else {
      // ถ้าไม่มี → ดึงทั้งหมดที่ขึ้นต้นด้วย TCL-
      whereCondition.machine = { [Op.like]: "TCL-%" };
    }

    console.log("🔍 whereCondition:", whereCondition);

    const results = await ProductModel.findAll({
      where: whereCondition,
      order: [["id", "ASC"]],
    });

    console.log("✅ results length:", results.length);

    res.send({ results, message: "success" });
  } catch (e) {
    console.error("❌ ProductMC_TCL Error:", e);
    res.status(500).send({ message: e.message });
  }
});

app.post("/product/ProductMC_TCF", Service.isLogin, async (req, res) => {
  try {
    const { machine, startDate, endDate } = req.body;

    // ✅ ตรวจสอบว่ามีวันที่ไหม
    if (!startDate || !endDate) {
      return res.status(400).send({ message: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด" });
    }

    const dateS = new Date(`${startDate}T00:00:00`);
    const dateE = new Date(`${endDate}T23:59:59`);

    // ✅ ตรวจสอบ machine
    let whereCondition = {
      createdAt: {
        [Op.gte]: dateS,
        [Op.lte]: dateE,
      },
    };

   
    if (machine && machine.trim() !== "") {
      whereCondition.machine = { [Op.eq]: machine };
    } else {
      
      whereCondition.machine = { [Op.like]: "TCF-%" };
    }

    console.log("🔍 whereCondition:", whereCondition);

    const results = await ProductModel.findAll({
      where: whereCondition,
      order: [["id", "ASC"]],
    });

    console.log("✅ results length:", results.length);

    res.send({ results, message: "success" });
  } catch (e) {
    console.error("❌ ProductMC_TCL Error:", e);
    res.status(500).send({ message: e.message });
  }
});
app.post("/product/ProductMC_TD", Service.isLogin, async (req, res) => {
  try {
    const { machine, startDate, endDate } = req.body;

    // ✅ ตรวจสอบว่ามีวันที่ไหม
    if (!startDate || !endDate) {
      return res.status(400).send({ message: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด" });
    }

    const dateS = new Date(`${startDate}T00:00:00`);
    const dateE = new Date(`${endDate}T23:59:59`);

    // ✅ ตรวจสอบ machine
    let whereCondition = {
      createdAt: {
        [Op.gte]: dateS,
        [Op.lte]: dateE,
      },
    };

   
    if (machine && machine.trim() !== "") {
      whereCondition.machine = { [Op.eq]: machine };
    } else {
    
      whereCondition.machine = { [Op.like]: "TD-%" };
    }

    console.log("🔍 whereCondition:", whereCondition);

    const results = await ProductModel.findAll({
      where: whereCondition,
      order: [["id", "ASC"]],
    });

    console.log("✅ results length:", results.length);

    res.send({ results, message: "success" });
  } catch (e) {
    console.error("❌ ProductMC_TCL Error:", e);
    res.status(500).send({ message: e.message });
  }
});
app.post("/product/ProductMC_SB", Service.isLogin, async (req, res) => {
  try {
    const { machine, startDate, endDate } = req.body;

    // ✅ ตรวจสอบว่ามีวันที่ไหม
    if (!startDate || !endDate) {
      return res.status(400).send({ message: "กรุณาใส่วันที่เริ่มและวันที่สิ้นสุด" });
    }

    const dateS = new Date(`${startDate}T00:00:00`);
    const dateE = new Date(`${endDate}T23:59:59`);

    // ✅ ตรวจสอบ machine
    let whereCondition = {
      createdAt: {
        [Op.gte]: dateS,
        [Op.lte]: dateE,
      },
    };

    
    if (machine && machine.trim() !== "") {
      whereCondition.machine = { [Op.eq]: machine };
    } else {
      
      whereCondition.machine = { [Op.like]: "SB-%" };
    }

    console.log("🔍 whereCondition:", whereCondition);

    const results = await ProductModel.findAll({
      where: whereCondition,
      order: [["id", "ASC"]],
    });

    console.log("✅ results length:", results.length);

    res.send({ results, message: "success" });
  } catch (e) {
    console.error("❌ ProductMC_TCL Error:", e);
    res.status(500).send({ message: e.message });
  }
});



app.post('/product/searchData', Service.isLogin, async (req, res) => {
  try {
    const { startDate, endDate, machine } = req.body; // ใช้ req.body.startDate, req.body.endDate, req.body.machine
    const results = await ProductModel.findAll({
      where: {
        // แก้เป็นเงื่อนไขการค้นหาด้วย Start Date, End Date, และ Machine
        createdAt: {
          [Op.between]: [startDate, endDate] // ให้ปรับตาม field ที่เก็บข้อมูลวันที่เป็นต้องการ
        },
        machine: machine // ให้ปรับตาม field ที่เก็บข้อมูลเครื่องจักร
      },
    });
    res.send({ results: results, message: 'success' });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
})



ProductModel.hasMany(ProductImageModel, { foreignKey: "productId" });
ProductImageModel.belongsTo(ProductModel, { foreignKey: "productId" });


ProductModel.hasMany(ProductInputSpecModel, { foreignKey: "productId" });
ProductInputSpecModel.belongsTo(ProductModel, { foreignKey: "productId" });

app.post("/product/listRecord", Service.isLogin, async (req, res) => {

  // ตรวจสอบว่ามีการรับค่าจาก req.body หรือไม่
  const { startDate, endDate } = req.body;

  // ตรวจสอบว่ามีค่า startDate และ endDate ถูกต้อง
  if (!startDate || !endDate) {
    return res.status(400).send({ message: "Please provide both startDate and endDate." });
  }

  try {
    const results = await ProductModel.findAll({
      include: [
        {
          model: ProductImageModel,
          required: false, // ถ้า required: true จะทำให้เป็น inner join; ถ้า false จะเป็น left join
        },
      ],

      where: {
        createdAt: {
          [Op.between]: [startDate, endDate] // กำหนดช่วงวันที่จาก startDate และ endDate
        }
      },
      order: [["id", "DESC"]], // เรียงลำดับจากล่าสุดไปเก่าสุด
    });

    res.send({ results, message: "success" });
    // console.log(results);
  } catch (e) {
    res.statusCode = 500;
    res.send({ message: e.message });
  }
});

app.post("/product/listRecordNew", Service.isLogin, async (req, res) => {
  const { startDate, endDate } = req.body;

  // ตั้งค่า startDate เป็นเวลาเริ่มต้นของวัน
  const dateS = new Date(startDate);
  // ตั้งค่า endDate เป็นเวลา 23:59:59 ของวันสิ้นสุด
  const dateE = new Date(new Date(endDate).setHours(23, 59, 59));

  if (!startDate || !endDate) {
    return res.status(400).send({ message: "Please provide both startDate and endDate." });
  }

  try {
    const results = await ProductModel.findAll({
      include: [
        {
          model: ProductImageModel,
          required: false, // ใช้ left join
        },
      ],
      where: {
        createdAt: {
          [Op.and]: [
            { [Op.gte]: dateS }, // เงื่อนไขเวลาสำหรับวันที่เริ่มต้น
            { [Op.lte]: dateE }  // เงื่อนไขเวลาสำหรับวันที่สิ้นสุด
          ]
        }
      },
      order: [["id", "DESC"]],
    });

    res.send({ results, message: "success" });
  } catch (e) {
    res.status(500).send({ message: e.message });
  }
});


app.get('/product/tools/:productId', async (req, res) => {
  try {
    const productId = req.params.productId;
    const product = await ProductModel.findByPk(productId);
    if (product) {
      const toolNumbers = {
        t1: product.t1,
        t2: product.t2,
        t3: product.t3,
        // ทำต่อไปจนถึง t42
      };
      res.send({ message: 'success', results: toolNumbers });
    } else {
      res.status(404).send({ message: 'Product not found' });
    }
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});


// app.get('/api/spec/:tNumber', async (req, res) => {
//   const tNumber = req.params.tNumber;

//   try {
//       // ค้นหาข้อมูลใน MasterSpecQcLineModel โดยใช้ T Number
//       const specData = await MasterSpecQcLineModel.findAll({
//           where: {
//               tool_no: tNumber // ค้นหาโดยใช้ค่า T Number
//           }
//       });

//       if (specData.length === 0) {
//           return res.status(404).json({ message: 'No spec found for this T Number.' });
//       }

//       res.json(specData);
//   } catch (error) {
//       console.error("Error fetching spec:", error);
//       res.status(500).json({ message: error.message });
//   }
// });


app.post('/product/updateProductInputSpec', async (req, res) => {
  try {
    const specs = req.body;

    for (const spec of specs) {
      await ProductInputSpecModel.update(
        {
          spec_tool_no_input: spec.spec_tool_no_input,
          pass: spec.pass,
          reject: spec.reject,
          mesering_type: spec.mesering_type,
        },
        { where: { id: spec.id } }
      );
    }

    res.json({ message: "success" });
  } catch (error) {
    console.error("Error updating ProductInputSpecModel:", error);
    res.status(500).json({ message: "Error updating ProductInputSpecModel" });
  }
});
app.post('/product/updateProductInputSpecSulfcom', async (req, res) => {
  try {
    const specs = req.body;

    for (const spec of specs) {
      await ProductInputSpecModel.update(
        {
          spec_tool_no_input: spec.spec_tool_no_input,
          pass: spec.pass,
          reject: spec.reject,
          mesering_type: spec.mesering_type,
        },
        { where: { id: spec.id } }
      );
    }

    res.json({ message: "success" });
  } catch (error) {
    console.error("Error updating ProductInputSpecModel:", error);
    res.status(500).json({ message: "Error updating ProductInputSpecModel" });
  }
});
app.post('/product/updateProductInputSpecRoncom', async (req, res) => {
  try {
    const specs = req.body;

    for (const spec of specs) {
      await ProductInputSpecModel.update(
        {
          spec_tool_no_input: spec.spec_tool_no_input,
          pass: spec.pass,
          reject: spec.reject,
          mesering_type: spec.mesering_type,
        },
        { where: { id: spec.id } }
      );
    }

    res.json({ message: "success" });
  } catch (error) {
    console.error("Error updating ProductInputSpecModel:", error);
    res.status(500).json({ message: "Error updating ProductInputSpecModel" });
  }
});
app.post('/product/updateProductInputSpecI_series', async (req, res) => {
  try {
    const specs = req.body;

    for (const spec of specs) {
      await ProductInputSpecModel.update(
        {
          spec_tool_no_input: spec.spec_tool_no_input,
          pass: spec.pass,
          reject: spec.reject,
          mesering_type: spec.mesering_type,
        },
        { where: { id: spec.id } }
      );
    }

    res.json({ message: "success" });
  } catch (error) {
    console.error("Error updating ProductInputSpecModel:", error);
    res.status(500).json({ message: "Error updating ProductInputSpecModel" });
  }
});

app.post("/product/listRecordWithSpec", Service.isLogin, async (req, res) => {
  const { startDate, endDate, machineFilter } = req.body;

  if (!startDate || !endDate) {
    return res.status(400).send({ message: "Please provide both startDate and endDate." });
  }
  try {
    // กำหนดช่วงวันที่
    const dateS = new Date(`${startDate}T00:00:00`);
    const dateE = new Date(`${endDate}T23:59:59`);

    const whereConditions = {
      createdAt: {
        [Op.and]: [
          { [Op.gte]: dateS },
          { [Op.lte]: dateE },
        ],
      },
    };

    // ถ้ามีการเลือกเครื่องให้กรองด้วย
    if (machineFilter) {
      whereConditions.machine = machineFilter;
    }

    const results = await ProductModel.findAll({
      include: [
        {
          model: ProductImageModel,
          required: false,
        },
        {
          model: ProductInputSpecModel,
          required: false,
        },
      ],
      where: whereConditions,
      order: [["id", "DESC"]],
    });

    res.send({ results: results.map(result => result.toJSON()), message: "success" });
  } catch (e) {
    console.error(e);
    res.status(500).send({ message: e.message });
  }
});



app.post("/product/insertAftersetDetail", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    // ตรวจสอบและตั้งค่า default values หากไม่มีข้อมูล
    aftersetRows.forEach(row => {
      row.productId = row.productId,
      row.shift = row.shift,
      row.model = row.model,
      row.process = row.process,
      row.machine = row.machine,
      row.tool_no = row.tool_no,
      row.reject_count = row.reject_count,
      row.name_setter = row.name_setter

    });

    // เพิ่มข้อมูลลงตาราง product_input_after_set
    const result = await ProductInputAfterSetModel.bulkCreate(aftersetRows);

    res.send({ result: result, message: "success" });
  } catch (e) {
    console.error("Error while inserting product_input_after_set:", e);
    res.status(500).send({ message: e.message });
  }
});


app.put("/product/updateAftersetDetail", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ตัด space เผื่อมี
      if (!productId || !tool_no) {
        console.warn(`[❗] Missing productId or tool_no at index ${index}, skipping`);
        return;
      }

      const data = {
        shift: row.shift || "",
        model: row.model || "",
        process: row.process || "",
        machine: row.machine || "",
        reject_count: row.reject_count || "",
        name_setter: row.name_setter || "",

        nameafterset: row.nameafterset || "",
        nameafterset2: row.nameafterset2 || "",
        nameafterset3: row.nameafterset3 || "",
        nameafterset4: row.nameafterset4 || "",
        nameafterset5: row.nameafterset5 || "",
        nameafterset6: row.nameafterset6 || "",
        nameafterset7: row.nameafterset7 || "",

        afterset: row.afterset || "",
        afterset2: row.afterset2 || "",
        afterset3: row.afterset3 || "",
        afterset4: row.afterset4 || "",
        afterset5: row.afterset5 || "",
        afterset6: row.afterset6 || "",
        afterset7: row.afterset7 || "",

        reject_spec: row.reject_spec || "",
        reject_spec2: row.reject_spec2 || "",
        reject_spec3: row.reject_spec3 || "",
        reject_spec4: row.reject_spec4 || "",
        reject_spec5: row.reject_spec5 || "",
        reject_spec6: row.reject_spec6 || "",
        reject_spec7: row.reject_spec7 || "",
      };

      // ✅ ใช้ findOrCreate เพื่อสร้างหรืออัปเดต
      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no },
      });

      if (existing) {
        await existing.update(data);
        // console.log(`✅ UPDATED productId=${productId}, tool_no=${tool_no}`);
      } else {
        console.warn(`❌ ไม่พบ productId=${productId}, tool_no=${tool_no} → ไม่ได้อัปเดต`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ Error in updateAftersetDetail:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});


app.put("/product/updateAftersetDetailProduct", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    // console.log("🟢 เริ่มอัปเดต /product/updateAftersetDetailProduct");
    // console.log("📥 จำนวนแถวที่รับมา:", aftersetRows.length);
    // console.log("📄 ข้อมูล aftersetRows:", JSON.stringify(aftersetRows, null, 2));

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      // console.log(`🔍 ตรวจสอบ productId=${productId}, tool_no=${tool_no}`);

      const data = {
        shift: row.shift || "",
        model: row.model || "",
        process: row.process || "",
        machine: row.machine || "",
        name_setter: row.name_setter || "",

        nameafterset: row.nameafterset || "",
        nameafterset2: row.nameafterset2 || "",
        nameafterset3: row.nameafterset3 || "",
        nameafterset4: row.nameafterset4 || "",
        nameafterset5: row.nameafterset5 || "",
        nameafterset6: row.nameafterset6 || "",
        nameafterset7: row.nameafterset7 || "",

        afterset: row.afterset || "",
        afterset2: row.afterset2 || "",
        afterset3: row.afterset3 || "",
        afterset4: row.afterset4 || "",
        afterset5: row.afterset5 || "",
        afterset6: row.afterset6 || "",
        afterset7: row.afterset7 || "",

        reject_spec: row.reject_spec || "",
        reject_spec2: row.reject_spec2 || "",
        reject_spec3: row.reject_spec3 || "",
        reject_spec4: row.reject_spec4 || "",
        reject_spec5: row.reject_spec5 || "",
        reject_spec6: row.reject_spec6 || "",
        reject_spec7: row.reject_spec7 || ""
      };

      console.log("📦 ข้อมูลที่จะอัปเดต:", JSON.stringify(data, null, 2));

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
        console.log(`✅ UPDATED → productId=${productId}, tool_no=${tool_no}`);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product/updateAftersetDetailProduct:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});

app.put("/product1/updateAftersetDetailProduct1", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    // console.log("🟢 เริ่มอัปเดต /product/updateAftersetDetailProduct");
    // console.log("📥 จำนวนแถวที่รับมา:", aftersetRows.length);
    // console.log("📄 ข้อมูล aftersetRows:", JSON.stringify(aftersetRows, null, 2));

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      // console.log(`🔍 ตรวจสอบ productId=${productId}, tool_no=${tool_no}`);

      const data = {
        // shift: row.shift || "",
        // model: row.model || "",
        // process: row.process || "",
        // machine: row.machine || "",
        // name_setter: row.name_setter || "",

      
        nameafterset: row.nameafterset || "",  
        afterset: row.afterset || "",     
        reject_spec: row.reject_spec || "",
       
      };

      // console.log("📦 ข้อมูลที่จะอัปเดต:", JSON.stringify(data, null, 2));

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
        // console.log(`✅ UPDATED → productId=${productId}, tool_no=${tool_no}`);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product1/updateAftersetDetailProduct1:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});

app.put("/product2/updateAftersetDetailProduct2", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }
      const data = {
        nameafterset2: row.nameafterset2 || "",  
        afterset2: row.afterset2 || "",     
        reject_spec2: row.reject_spec2 || "",    
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product2/updateAftersetDetailProduct2:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});
app.put("/product3/updateAftersetDetailProduct3", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      const data = {
        nameafterset3: row.nameafterset3 || "",
        afterset3: row.afterset3 || "",
        reject_spec3: row.reject_spec3 || "",    
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product3/updateAftersetDetailProduct3:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});
app.put("/product4/updateAftersetDetailProduct4", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      const data = {
        nameafterset4: row.nameafterset4 || "",
        afterset4: row.afterset4 || "",
        reject_spec4: row.reject_spec4 || "",       
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product4/updateAftersetDetailProduct4:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});
app.put("/product5/updateAftersetDetailProduct5", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      const data = {
        nameafterset5: row.nameafterset5 || "",
        afterset5: row.afterset5 || "",
        reject_spec5: row.reject_spec5 || "",       
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product5/updateAftersetDetailProduct5:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});
app.put("/product6/updateAftersetDetailProduct6", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      const data = {
        nameafterset6: row.nameafterset6 || "",
        afterset6: row.afterset6 || "",
        reject_spec6: row.reject_spec6 || "",       
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product6/updateAftersetDetailProduct6:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});
app.put("/product7/updateAftersetDetailProduct7", Service.isLogin, async (req, res) => {
  try {
    const aftersetRows = req.body.aftersetRows;

    if (!aftersetRows || !Array.isArray(aftersetRows)) {
      console.warn("❌ aftersetRows ไม่ถูกต้อง");
      return res.status(400).send({ message: "Invalid aftersetRows payload" });
    }

    const updatePromises = aftersetRows.map(async (row, index) => {
      const productId = row.productId;
      const tool_no = row.tool_no?.trim(); // ลบช่องว่างเผื่อไว้

      if (!productId || !tool_no) {
        console.warn(`⚠️ แถวที่ ${index} ไม่มี productId หรือ tool_no → ข้าม`);
        return;
      }

      const data = {
        nameafterset7: row.nameafterset7 || "",
        afterset7: row.afterset7 || "",
        reject_spec7: row.reject_spec7 || "",       
      };

      const existing = await ProductInputAfterSetModel.findOne({
        where: { productId, tool_no }
      });

      if (existing) {
        await existing.update(data);
      } else {
        console.warn(`❌ NOT FOUND → productId=${productId}, tool_no=${tool_no} → ข้าม`);
      }
    });

    await Promise.all(updatePromises);

    res.status(200).send({ message: "Successfully updated Afterset detail(s)" });
  } catch (e) {
    console.error("❌ ERROR ใน /product7/updateAftersetDetailProduct7:", e);
    res.status(500).send({ message: "Server Error: " + e.message });
  }
});


app.post("/productReject/listRecordWithSpec", Service.isLogin, async (req, res) => {
  const { startDate, endDate } = req.body; // ✅ ไม่รับ machineFilter แล้ว

  // 🔒 ตรวจสอบว่ากรอกวันที่ครบ
  if (!startDate || !endDate) {
    return res.status(400).send({ message: "กรุณาใส่วันที่เริ่มต้นและสิ้นสุด" });
  }

  try {
    const dateStart = new Date(`${startDate}T00:00:00`);
    const dateEnd = new Date(`${endDate}T23:59:59`);

    // 🔍 เงื่อนไขค้นหาจาก createdAt เท่านั้น
    const whereConditions = {
      createdAt: {
        [Op.gte]: dateStart,
        [Op.lte]: dateEnd,
      },
    };

    // ✅ ค้นหาข้อมูลจาก ProductInputAfterSetModel
    const results = await ProductInputAfterSetModel.findAll({
      where: whereConditions,
      order: [["createdAt", "ASC"]],
    });

    res.send({
      results: results.map((r) => r.toJSON()),
      message: "success",
    });
  } catch (e) {
    console.error("❌ ERROR listRecordWithSpec:", e);
    res.status(500).send({ message: e.message });
  }
});

module.exports = app;