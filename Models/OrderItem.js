const db = require("../config/Database");
const {DataTypes} =require("sequelize");

const order = db.define("order",{

    quantity:{
        type:DataTypes.INTEGER,

        allowNull:false
    }
,
price:{
    type:DataTypes.FLOAT,
    allowNull:false
}

})

module.exports = order;