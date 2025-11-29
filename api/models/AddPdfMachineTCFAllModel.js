const conn = require("../connect");
const { DataTypes } = require("sequelize");
const AddPdfMachineTCFAllModel = conn.define("machine_tcf_all_pdf", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  },
  imageName: {
    type: DataTypes.STRING,
  },
  process: {
    type: DataTypes.STRING,
  },
  model: {
    type: DataTypes.STRING,
  },
  toolnumber: {
    type: DataTypes.STRING,
  },
  machine_type: {
    type: DataTypes.STRING,
  },

});

AddPdfMachineTCFAllModel.sync({ alter: true });


module.exports = AddPdfMachineTCFAllModel;