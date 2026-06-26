const product = require("./Product");
const orderitem = require("./OrderItem");
const order =require("./Order");
const user =require("./User");


//order belongs to user

user.hasMany(order);
order.belongsTo(user);


order.belongsToMany(product,{through:orderitem});
product.belongsTomany(order,{through:orderitem});

module.exports ={product,orderitem,order,user};