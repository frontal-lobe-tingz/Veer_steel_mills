const express = require("express");

const userController = require("../Controllers/UserController");

const router = express.Router();


router.post("/register",userController.registerUser);

module.exports =router;