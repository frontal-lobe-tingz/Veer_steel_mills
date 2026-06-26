const express= require("express");

const upload = require("../config/multer");

const productcontroller = require("../Controllers/ProductController");
const router =express.Router();

router.post("/",upload.single("image"),productcontroller.addProduct);

module.export = router; 