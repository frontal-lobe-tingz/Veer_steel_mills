const orderitemControler = require("../Controllers/OrderItemController");
const express = require("express");

const router = express.Router();

router.post("/",orderitemControler.createItem);


module.exports = router;

