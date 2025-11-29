const express = require('express')
var cors = require('cors')
const app = express()
const port = 3002
const bodyParser = require('body-parser');

app.use(cors());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/uploads", express.static("uploads"));
app.use("/uploadproduction", express.static("uploadproduction"));
app.use("/uploadsinspection", express.static("uploadsinspection"));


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


app.listen(port, () => {
    console.log(`Example app listening on port `, port);
})
