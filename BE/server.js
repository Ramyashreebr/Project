require("dotenv").config();
const express = require("express");

const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());
//db connection
const connectDB = require("./config/db.js");
connectDB();
//routes
const userRoutes = require("./routes/userRoute");
const taskRoutes = require("./routes/taskRoute");

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.listen(process.env.PORT,()=>
{
   console.log("server is running on port 4000");
})