const order = require("../Controllers/OrderController");

exports.createOrder = async (req,res)=>{
  
    try {
        
         const {orderid} =req.params;
    const {userid,totalPrice} = req.body;

    const norder = await order.createOrder({
        userid,
        totalPrice

    })
    res.status(201).json({norder});
    } catch (error) {
        res.status(500).json({error:error.message})
    }
   


}