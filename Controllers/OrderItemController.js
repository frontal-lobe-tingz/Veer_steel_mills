const Orderitem = require("../Models/Order");

exports.createItem = async (req,res) =>{

    try {
    
    const {quantity,price} = req.body;

    const orderitem = await Orderitem.create({

        quantity,price
        
    })

    res.status(201).json({orderitem});
} catch (error) {
    res.status(500).json({error:error.message})
}
    

}