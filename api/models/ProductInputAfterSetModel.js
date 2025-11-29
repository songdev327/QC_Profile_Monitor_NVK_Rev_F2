const conn = require("../connect");
const { DataTypes } = require("sequelize");
const ProductInputAfterSetModel = conn.define("product_input_after_set", {
  id: {
    type: DataTypes.BIGINT,
    autoIncrement: true,
    primaryKey: true,
  },
  productId: {
    type: DataTypes.BIGINT,
  },
 
  shift: {
    type: DataTypes.STRING,
  },
  model: {
    type: DataTypes.STRING,
  },
  process: {
    type: DataTypes.STRING,
  },
  machine: {
    type: DataTypes.STRING,
  },
  tool_no: {
    type: DataTypes.STRING,
  },
  reject_count: {
    type: DataTypes.STRING,
  },

  name_setter: {
    type: DataTypes.STRING,
  },

  nameafterset: {
    type: DataTypes.STRING,
  },
  nameafterset2: {
    type: DataTypes.STRING,
  },
  nameafterset3: {
    type: DataTypes.STRING,
  },
  nameafterset4: {
    type: DataTypes.STRING,
  },
  nameafterset5: {
    type: DataTypes.STRING,
  },
  nameafterset6: {
    type: DataTypes.STRING,
  },
  nameafterset7: {
    type: DataTypes.STRING,
  },

  afterset: {
    type: DataTypes.STRING,
  },
  afterset2: {
    type: DataTypes.STRING,
  },
  afterset3: {
    type: DataTypes.STRING,
  },
  afterset4: {
    type: DataTypes.STRING,
  },
  afterset5: {
    type: DataTypes.STRING,
  },
  afterset6: {
    type: DataTypes.STRING,
  },
  afterset7: {
    type: DataTypes.STRING,
  },

  reject_spec: {
    type: DataTypes.STRING,
  },
  reject_spec2: {
    type: DataTypes.STRING,
  },
  reject_spec3: {
    type: DataTypes.STRING,
  },
  reject_spec4: {
    type: DataTypes.STRING,
  },
  reject_spec5: {
    type: DataTypes.STRING,
  },
  reject_spec6: {
    type: DataTypes.STRING,
  },
  reject_spec7: {
    type: DataTypes.STRING,
  },


});

ProductInputAfterSetModel.sync({ alter: true });

module.exports = ProductInputAfterSetModel;