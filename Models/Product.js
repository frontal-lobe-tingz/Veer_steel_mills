const db = require("../config/Database");
const { Datatypes } = require("sequelize");
//const { all } = require("../Routes/UserRoutes");

const product = db.define("product", {
  pname: {
    type: Datatypes.STRING,
    allowNull: false,
  },

  pdescription: {
    type: Datatypes.STRING,
    allowNull: false,
  }
  ,
  price:{
    type:Datatypes.FLOAT
,allowNull:false
    }

  }

);

module.exports = product;
