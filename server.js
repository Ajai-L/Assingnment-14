const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
dotenv.config({ path: "./config.env" });

const app = require("./index.js");
app.use(cors());


mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("Db connected successfully");
});




app.listen(process.env.PORT, () => {
    console.log(process.env.PORT);
});
