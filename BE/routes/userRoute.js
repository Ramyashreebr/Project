const express = require("express");
const { registerUser, loginUser, getProfile,getAllUser,getsingleUser,updateUser,deleteUser } = require("../controllers/usercontroller");

const authMiddleware = require("../middlewares/authMiddleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const router = express.Router();

router.post("/register",registerUser );
router.post("/login", loginUser);
router.get("/profile" ,authMiddleware,getProfile );
router.get("/all",authMiddleware, getAllUser);
router.get("/single/:email",authMiddleware,getsingleUser);
router.put("/update/:id", authMiddleware,updateUser );
router.delete("/delete/:name", authMiddleware,deleteUser );

module.exports = router;