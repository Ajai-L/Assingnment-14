const mongoose = require("mongoose");
const userSchema=mongoose.Schema({
    name: {
        type: String,
        required: [true, "Name is Required"],
        trim: true,
        minlength: [2, "Invalid Human name"]
    },
    age: {
        type: Number,
        required: true
    },
    email: {
        type: String,
        required: [true, "Email is Must!"],
        unique: true
    },
    password: {
        type:String,
        required: true,
        
    },
    college: {
        type: String,
        default : "Sri Eshwar College of Engineering"
    }
});

const User = mongoose.model("User", userSchema);
module.exports= User;