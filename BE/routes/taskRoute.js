const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();
const { createTask, getMyTask, updateTask,deleteTask, getMyTasks} = require("../controllers/usercontroller");

 router.post("/create", authMiddleware,createTask);
 router.get("/mytask", authMiddleware,getMyTask);
 router.put("/taskupdate/:id",authMiddleware, updateTask);
  router.delete("/taskdelete/:id",authMiddleware, deleteTask);
 router.get("/mytasks", authMiddleware,getMyTasks);


 module.exports=router