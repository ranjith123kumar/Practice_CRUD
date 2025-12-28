const express = require('express');
const router = express.Router();
const Student = require('../model.js/student');

//Create
router.post("/",async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.status(201).send({message:"Added",student});
});

//Read
router.get("/",async (req, res) => {
    const students = await Student.find();
    res.status(200).send(students);
});

//Update
router.put("/:id", async (req, res) => {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).send({message:"Updated"});
});

//Delete
router.delete("/:id",async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.status(200).send({message:"Deleted"})
});

module.exports = router;