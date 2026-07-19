//taskRouter.js
const express = require("express");
const Task = require("../model/taskSchma");
const User = require("../model/userSchema");

const authMiddleware = require("../middleware/authMiddleware");
const { managerOnly, employeeOnly } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/tasks", authMiddleware, managerOnly, async (req, res) => {
  try {
    const { title,description,employeeEmail } = req.body;

    if (!title || !employeeEmail) {
      return res.status(400).json({message:"Title and employee email required" });
    }

    const employee = await User.findOne({ email: employeeEmail });
    if (!employee) {
      return res.status(404).json({message:"Employee not found" });
    }

    const task = await Task.create({
      title,
      description,
      user: employee._id,
      assignedBy: req.user.id,
    });
    await task.populate("user", "-password");
    
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/usertask", authMiddleware, async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "manager") {
      tasks = await Task.find({assignedBy:req.user.id }).populate("user","-password");
    } else {
      tasks = await Task.find({user: req.user.id});
    }

    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/:id/status", authMiddleware, employeeOnly, async (req, res) => {
  try {
    const { status } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id,user: req.user.id },
      { status },
     { returnDocument: "after" }

    );

    if (!task) {
      return res.status(404).json({message:"Task not found"});
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", authMiddleware, managerOnly, async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      assignedBy: req.user.id,
    });

    if (!task) {
      return res.status(404).json({message:"Task not found"});
    }

    res.json({message:"Task deleted"});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});





module.exports = router;
