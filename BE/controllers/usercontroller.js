//register api
const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
const User = require("../models/user");
const Task = require("../models/task")

const registerUser = async(req, res) =>{
    try{
{
    console.log(req.body);
    const{name, email,password,role}= req.body;

    //existing user
    const existingUser = await User.findOne({email});
    if(existingUser)
    {
        return res.status(400).json({
            message:"user exist"
        })
    }
     
    //hashed password
    const hashedPassword = await bcrypt.hash(password,10);

    const user = new User({
        name,
        email,
        password:hashedPassword,
        role

    })
    console.log(user);
await user.save();

res.json({
    message:"user registered successfully",
    data:User
})
}}
catch(error)
{
   console.log(error);
   res.status(500).json({
    message:"server error"
   })
}

}

//login user
 const loginUser = async(req,res) =>{
    try
 
 {
    console.log(req.body);
    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user)
    {
        return res.status(401).json({
            message:"user not found"
        })
    }

   const isMatch = await bcrypt.compare(password, user.password);
       if(!isMatch)
       {
         return res.status(401).json({
            message:"invalid password"
         });
       }
     const token = jwt.sign({
        id:user._id,
        role:user.role
     },
     process.env.JWT_SECRET,
     {
        expiresIn:"1h"
     }
    
    );
    res.json({
        message:"login successful",
        token
    })
}
 catch(error)
 {
res.status(500).json({
message:"server error"
   })
 }}

 //getProfile
 const getProfile = async(req,res) =>
 {
    try{
        res.json({
            message:"profile fetched successfully",
            user:req.user
        });
    }
    catch(error)
    {
        console.log(error);
        res.status(500).json({
            message:"server error"
        });
    }
 }

 //getAllUsers
 const getAllUser = async(req,res)=>{
 try{
    const users = await User.find();
 res.json(users);
//  res.json({
//     message:"users fetches successfully",
//     data:users
//  })
 }
catch(error)
{
    res.status(500).json({
        message:"server error"
    })
}}

const getsingleUser = async(req,res) =>{
    try
{
    console.log(req.params.email);
    const user = await User.findOne({email:req.params.email});
    console.log(user);
    if(!user)
    {
        return res.status(404).json({
            message:"User not found"
        });
    }

    res.json({
        message:"User fetched successfully",
        data:user
    })
}
catch(error){
    console.log(error);
    res.status(500).json({
        message:"server error"
    })
}
}

const updateUser = async(req,res) =>{
    try{
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {new:true});
    if(!updateUser)
    {
        return res.status(404).json({
            message:"user not found"
        });
    }
    res.json({
        message:"user fetched successfully",
        data :updatedUser
    })
    }
    catch(error){
        console.log(error)
        {
            res.status(404).json(
                {
                    message:"server error"
                }
            )
        }
    }
   
}

const deleteUser = async(req,res) =>
{
    try{
        const deletedUser = await User.findOneAndDelete({name:req.params.name});
        if(!deletedUser)
        {
            return res.status(404).json({
                message:"user not found",
                data:deletedUser
            })
        }
        res.json({
            message:"user deleted successfully"
        });
    }
    catch(error)
    {
        console.log(error);
        res.status(404).json({
            message:"server error"
     } );
    }
}

const createTask = async(req,res) =>{
    try{
        console.log(req.body);
           const{title,description} = req.body;   
        const task = new Task({title,description,user: req.user.id});
        await task.save();
        res.status(201).json({
            message:"task created successfully",
            data:task
        })
        
        }
    catch(error)
    {
        console.log(error);
        res.status(500).json({
            message:"server error"
        });
    }
    }

    const getMyTask = async(req,res) =>
    {
        try{
            console.log(req.user);
            const tasks = await Task.find({user:req.user.id }).populate("user","name email password role");
            res.json({
                message:"task fetched successfully",
                data:tasks
            });
        }
        catch(error)
        {
            console.log(error);
            res.status(500).json({
                message:"server error"
            });
        }
    }
    const getMyTasks = async(req,res) =>
    { try{

        console.log(req.query);
        //query values
        const status = req.query.status;
        const search = req.query.search;
        const page = parseInt(req.query.page)||1;
        const limit = parseInt(req.query.limit)||5;
        //filter object
        let filter = {user: req.user.id};
        //filtering
        if(status)
        {
            filter.status= status;
        }
        //searching
        if(search)
        {
            filter.title = {
                $regex:search,
                $options :"i"
            };
        }
        //pagination
        const skip = (page-1)* limit;
        const tasks = await Task.find(filter).populate("user", "name role email").skip(skip).limit(limit);
        res.json({
            message:"task created successfully",
            currentPage :page,
            totalTasks: tasks.length,
            data:tasks
        });
    }
    catch(error)
    {
        console.log(error);
        res.status(500).json({
            message:"server error"
        });
    }
    };

    const updateTask = async(req,res)=>{
        try{
            const updatedtask = await Task.findByIdAndUpdate(req.params.id, req.body ,{new:true });
            if(!updatedtask)
            {
                return res.status(404).json({
                      message:"updated task not found"
                })
            }
            res.json({
                message:"task updated successfully"
            })
        }
        catch(error)
        {
            console.log(error);
            res.status(500).json({
                message:"server error"
            })
        }
    }
        
const deleteTask = async(req,res) =>
{
    try{

        const task = await Task.findById(req.params.id);
        //task exists or not
        if(!task)
        {
            return res.status(404).json({
                message:"task not found"
            })
        }
        //only owner or admin can delete
        if(task.user.toString() !==req.user.id && req.user.role !=="admin"){
            return res.status(403).json({
                message:"access denied"
            })
        }
        
        // const deletedTask = await Task.findOneAndDelete(req.params.id);//delete first taskof particular user
                const deletedTask = await Task.findByIdAndDelete(req.params.id);//delete particular task of particular id

        if(!deletedTask)
        {
            return res.status(404).json({
                message:"task not found"
            })
        }
        res.json({
            message:"task deleted successfully"
        })
    }
    catch(error)
    {
        console.log(error);
        res.status(500).json({
            message: "server error"
        })
    }
}
 module.exports = {registerUser, loginUser,getProfile,getAllUser,getsingleUser, updateUser, deleteUser, createTask,getMyTask, updateTask,deleteTask, getMyTasks};