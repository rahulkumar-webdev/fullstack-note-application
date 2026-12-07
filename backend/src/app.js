const express = require("express");
const app = express();
app.use(express.json());

const cookieParser = require("cookie-parser");
app.use(cookieParser());

//cores 
const cors = require("cors");

app.use(cors({
  origin: "http://localhost:5173", // Must match your exact Vite/React URL (no trailing slash!)
  credentials: true
}));

//authentitaction routes
const authroute = require("./routes/auth.routes");
app.use("/api/auth", authroute)


//curds routes
const curdroutes = require("./routes/curd.routes");
app.use("/api/curd", curdroutes)



module.exports = app;
