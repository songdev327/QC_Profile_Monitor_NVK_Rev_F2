const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("QC_Profile_Monitor_NVK", "postgres", "m1nebea", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
  port: 5433,
});

module.exports = sequelize;


// const { Sequelize } = require('sequelize');

// const sequelize = new Sequelize("tool_inspection", "sa", "sa_passw0rd", {
//   host: "192.168.96.9",
//   dialect: "postgres",
//   logging: false,
//   port: 5433,
// });

// module.exports = sequelize;