const {DataTypes} = require("sequelize");
const db = require("../config/Database");


const order = db.define("order",{

    totalPrice:{
        type:DataTypes.FLOAT,
        allowNull:false
    }
    
})

module.exports =order;