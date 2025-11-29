const conn = require("../connect");
const { DataTypes } = require("sequelize");
const MasterToolNumberTCLModel = conn.define("master_tool_number_tcl", {
  id: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true,
  },
  Machine_Number: {
    type: DataTypes.STRING(255),
  },
  Partname_Model: {
    type: DataTypes.STRING(255),
  },
  tool_no: {
    type: DataTypes.STRING(255),
  },
  process: {
    type: DataTypes.STRING(255),
  },
});

MasterToolNumberTCLModel.sync({ alter: true });

module.exports = MasterToolNumberTCLModel;