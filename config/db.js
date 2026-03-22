const Sequelize = require('sequelize');
const sequelize = new Sequelize('node', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306,
  logging: false // 
});
sequelize.authenticate()
 .then(()=>{
    console.log("connected to database ");
 })
 .catch((err)=>{
    console.error("database refused to connect",err);
 })
module.exports = sequelize;