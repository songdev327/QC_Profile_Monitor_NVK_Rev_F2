// const { Sequelize } = require('sequelize');

// const sequelize = new Sequelize("QC_Profile_Monitor_NVK", "postgres", "m1nebea", {
//   host: "localhost",
//   dialect: "postgres",
//   logging: false,
//   port: 5432,
// });

// module.exports = sequelize;


const { Sequelize } = require('sequelize');

const sequelize = new Sequelize("QC_Profile_Monitor_NVK", "postgres", "m1nebea", {
  host: "localhost",
  dialect: "postgres",
  logging: false,
  port: 5433,
});

module.exports = sequelize;