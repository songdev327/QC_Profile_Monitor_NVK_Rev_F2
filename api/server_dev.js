// const express = require('express')
// var cors = require('cors')
// const app = express()
// const port = 5001
// const bodyParser = require('body-parser');

// const path = require("path");

// app.use(cors());

// const corsOptions = {
//     origin: [
//       'http://localhost:3000',           // local dev
//       'http://10.126.1.37:5001',       // IP ที่คุณต้องการอนุญาต
//       'http://192.168.96.202:5001'       // ปัจจุบันที่คุณใช้
//     ],
//     credentials: true
//   };
//   app.use(cors(corsOptions));

const express = require("express");
const app = express();
const cors = require("cors");
const bodyParser = require('body-parser');
const http = require("http").createServer(app);
const { Server } = require("socket.io");


const io = new Server(http, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("🟢 Client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("🔌 Client disconnected:", socket.id);
  });
});

app.set("socketio", io); // 💡 สำคัญมาก


const corsOptions = {
  origin: "http://localhost:3000",  // ✅ ให้ frontend เรียกได้
  credentials: true
};
app.use(cors(corsOptions));


app.use(require("./controllers/MasterToolNumberSpecTCLExcelController"));
app.use(require("./controllers/MasterToolNumberSpecTCFExcelController"));
app.use(require("./controllers/MasterToolNumberSpecTDExcelController"));
app.use(require("./controllers/MasterToolNumberSpecSBExcelController"));


app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
app.use("/uploadproduction", express.static("uploadproduction"));
app.use("/uploadsinspection", express.static("uploadsinspection"));


// app.use(express.static(path.join(__dirname, "../web/app/build")));


//const PackageController = require('./controllers/PackageController');
app.use(require('./controllers/PackageController'));
app.use(require('./controllers/MemberController'));
app.use(require('./controllers/ProductController'));
app.use(require('./controllers/MachineController'));
app.use(require('./controllers/PartnameController'));
app.use(require('./controllers/ProductImageController'));
app.use(require('./controllers/ProcessController'));
app.use(require('./controllers/MasterSpecQcLineController'));


app.use(require('./controllers/MasterToolNumberTCLController'));
app.use(require('./controllers/MasterToolNumberSpecTCLController'));
app.use(require('./controllers/MasterToolNumberTDController'));
app.use(require('./controllers/MasterToolNumberSpecTDController'));
app.use(require('./controllers/MasterToolNumberTCFController'));
app.use(require('./controllers/MasterToolNumberSpecTCFController'));
app.use(require('./controllers/MasterToolNumberSBController'));
app.use(require('./controllers/MasterToolNumberSpecSBController'));

app.use(require('./controllers/TestPatelietController'));

app.use(require('./controllers/ProductInputSpecController'));


app.use(require('./controllers/AdminController'));
app.use(require("./controllers/SleeveRWD1Controller"));






http.listen(5001, () => {
  console.log("✅ Server is running on port 5001");
});
