const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Books = sequelize.define('Books',{
    title:{
        type: DataTypes.STRING,
        allowNull:false
    },
    author:{
        type:DataTypes.STRING,
        allowNull: false,
        
    },
    category:{
        type:DataTypes.STRING,
        allowNull: false

    },
    description:{
        type:DataTypes.TEXT,
        allowNull: false

    },
    url:{
        type:DataTypes.STRING,
        allowNull: false
    }
},
    {
        tableName:'Books',
        timestamps:false

    });

    module.exports = Books;