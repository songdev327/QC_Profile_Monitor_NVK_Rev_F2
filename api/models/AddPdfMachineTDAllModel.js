const conn = require("../connect");
const { DataTypes } = require("sequelize");
const AddPdfMachineTDAllModel = conn.define("machine_td_all_pdf", {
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

AddPdfMachineTDAllModel.sync({ alter: true });


module.exports = AddPdfMachineTDAllModel;