const {DataTypes} =require("sequelize");
const db = require("../config/Database");

const user = db.define("User",{
name:{
type:DataTypes.STRING,
allowNull:false,
//required
},

email:{

type:DataTypes.STRING,
allowNull:false,
unique
},

password:{

type:DataTypes.STRING,
allowNull:false,

}

})

module.exports = user;