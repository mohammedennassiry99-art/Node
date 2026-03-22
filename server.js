const express = require('express');
const app = express();
const  DataTypes  = require('sequelize');
const sequelize = require('../config/db.js');


sequelize.sync()
      .then(()=>{
        console.log("done");
        app.listen(3000,()=>console.log("server is runing"))
      })
      .catch(err=>console.error('erreur'));

// const User = sequelize.define('User', {
//   username: {
//     type: DataTypes.STRING,
//     allowNull: false
//   },
//   birthday: DataTypes.DATE
// });
// // --- الجزء المضاف لإظهار الرسالة ---
// async function startDatabase() {
//   try {
   
    
//     await sequelize.sync(); 
//     console.log('------------------------------------------');
//     console.log('Done');
   
//     console.log('------------------------------------------');
//   } catch (error) {
//     console.error('erreur error');
//   }
// }

// startDatabase();
// // ------------------------------------------

// module.exports = { sequelize, User };