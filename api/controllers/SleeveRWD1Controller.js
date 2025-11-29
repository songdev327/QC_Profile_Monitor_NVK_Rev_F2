const express = require("express");
const Service = require("./Service");
const app = express();
const SleeveRWD1ImageModel = require("../models/SleeveRWD1Model");

const AddPdfMachineTCLAllModel = require("../models/AddPdfMachineTCLAllModel");
const AddPdfMachineTDAllModel = require("../models/AddPdfMachineTDAllModel");
const AddPdfMachineTCFAllModel = require("../models/AddPdfMachineTCFAllModel");
const AddPdfMachineSBAllModel = require("../models/AddPdfMachineSBAllModel");

const MasterTypeMachineModel = require("../models/MasterTypeMachineModel");
const MasterSpecQcLineModel = require("../models/MasterSpecQcLineModel");


const fileUpload = require("express-fileupload");
const fs = require("fs");



module.exports = app;