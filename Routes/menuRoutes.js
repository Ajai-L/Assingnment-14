const express = require("express");
const {getAllMenu,createMenu} = require("../Controllers/menuController");

const router = express.Router();
router.route("/")
    .get(getAllMenu)
    .post(createMenu);

module.exports = router;