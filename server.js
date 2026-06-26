const cors = require("cors");

const express =require("express");

const userRoutes = require("./Routes/UserRoutes");
const orderRoutes = require("./Routes/OrderRoutes");
const sequelize = require("./config/Database");
const orderitemRoutes = require("./Routes/OrderItemRoutes");

const app= express();

app.use(cors());

app.use(express.json());

app.use("/api/user",userRoutes);
app.use("/api/order",orderRoutes);
app.use("/api/orderitem",orderitemRoutes);

app.use("/uploads", express.static("uploads"));


sequelize.sync().then(()=>{
    console.log("database is connected");
}).catch(err=>console.log(err))

app.listen("5000",() => {
console.log(
"server is on port 5000"

)

})

