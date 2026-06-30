const express = require("express");
const router = express.Router();
const User = require("../models/Users");

// GET all users
router.get("/users", async (req, res) => {

    try{

        const users = await User.find();

        res.json(users);

    }catch(err){

        res.status(500).json(err);

    }

});

// GET user by id

router.get("/users/user/:id", async (req,res)=>{

    try{

        const user = await User.findOne({id:req.params.id});

        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }

        res.json(user);

    }catch(err){

        res.status(500).json(err);

    }

});

// POST new user

router.post("/users/newuser", async(req,res)=>{

    try{

        const newUser = new User(req.body);

        const savedUser = await newUser.save();

        res.status(201).json(savedUser);

    }catch(err){

        res.status(500).json(err);

    }

});

// PUT username

router.put("/users/modify/:id", async(req,res)=>{

    try{

        const updated = await User.findOneAndUpdate(

            {id:req.params.id},

            {username:req.body.username},

            {new:true}

        );

        if(!updated){

            return res.status(404).json({

                message:"User not found"

            });

        }

        res.json(updated);

    }catch(err){

        res.status(500).json(err);

    }

});

// DELETE

router.delete("/user/delete/:id", async(req,res)=>{

    try{

        const deleted = await User.findOneAndDelete({

            id:req.params.id

        });

        if(!deleted){

            return res.status(404).json({

                message:"User not found"

            });

        }

        res.json({

            message:"Deleted successfully"

        });

    }catch(err){

        res.status(500).json(err);

    }

});

// OPTIONAL Random User

router.get("/getrandomuser", async(req,res)=>{

    try{

        const random = await User.aggregate([{$sample:{size:1}}]);

        res.json(random[0]);

    }catch(err){

        res.status(500).json(err);

    }

});

module.exports = router;