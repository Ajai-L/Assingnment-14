const User = require("./../Models/userModel");

// const fs = require("fs");

// const jsonData = JSON.parse(fs.readFileSync("./data.json", "utf-8"));

// exports.getAllData = (req, res) => {
//     res.status(200).json({
//         status: "success",
//         data: jsonData
//     });
// };

// exports.getOneData = (req, res) => {
//     let id=req.params.id;
//     let data = jsonData.find((el)=>el.id==id);
//     if(!data){
//         return res.status(404).json({
//             status: "fail",
//             message: "data not found in that id ",
//         });
//     }
//     res.status(200).json({
//         status: "Successful",
//         data,

//     });
// }

// exports.postData = (req, res) => {
//     const newData = req.body;

//     jsonData.push(newData);

//     fs.writeFileSync("./data.json",JSON.stringify(jsonData, null, 2));

//     res.status(201).json({
//         status: "success",
//         data: newData
//     });
// };

exports.getAllUsers = async(req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({
            status: "Successful",
            length : users.length,

            data: {
                users,
            }
        });
    } catch (err) {
        res.status(404).json({
            status: "Fail",
            msg:err,
        });
    }
};

exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).json({
            status: "Success",
            data: user,
        });
    } catch (err) {
        res.status(404).json({
            status: "Fail",
            msg: err,
        });
    }
};

exports.createUser = async(req, res) => {
    try{
        const newUser = await User.create(req.body);
        res.status(201).json({
            status: "Success",
            data: newUser,
        });
    } catch(err) {
        res.status(400).json({
            status: "fail",
            message: err
        });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({
            status: "Success",
            data: updatedUser,
        });
    } catch (err) {
        res.status(400).json({
            status: "Fail",
            message: err,
        });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(204).json({
            status: "Success",
            data: null
        });
    } catch(err) {
        res.status(400).json({
            status: "Fail",
            message: err
        });
    }
};