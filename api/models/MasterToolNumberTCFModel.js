const conn = require("../connect");
const { DataTypes } = require("sequelize");
const MasterToolNumberTCFModel = conn.define("master_tool_number_tcf", {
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

MasterToolNumberTCFModel.sync({ alter: true });

module.exports = MasterToolNumberTCFModel;