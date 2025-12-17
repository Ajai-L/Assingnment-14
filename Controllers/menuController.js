const restaurantMenus = require('../Models/menuModel');

exports.getAllMenu = async (req, res) => {
    try {
        const menus = await restaurantMenus.find();
        res.status(200).json({
            status: "success",
            data: menus
        });
    } catch(err) {
        res.status(500).json({
            status: "fail",
            message: err.message
        });
    }
};

exports.createMenu = async(req, res) => {
    try {
        const newMenuItem = await restaurantMenus.create(req.body);
        res.status(201).json({
            status: "success",
            data:newMenuItem
        });
    } catch(err) {
        res.status(400).json({
            status: "fail",
            message: err.message
        });
    }
};