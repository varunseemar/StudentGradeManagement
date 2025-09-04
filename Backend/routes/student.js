const express = require("express");
const Student = require("../schemas/student.schema");
const router = express.Router();

router.post("/", async(req, res) =>{
  try{
    const{ name, email, age } = req.body;

    if(!name || !email){
      return res.status(400).json({ message: "Name and Email are required" });
    }

    const student = new Student({ name, email, age });
    await student.save();

    res.status(201).json({ message: "Student created successfully", student });
  } 
  catch(error){
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async(req, res) =>{
  try{
    const students = await Student.find();
    res.status(200).json(students);
  } 
  catch(error){
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async(req, res) =>{
  try{
    const student = await Student.findById(req.params.id);
    if(!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json(student);
  } 
  catch(error){
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", async(req, res) =>{
  try{
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
    { new: true }
    );
    if(!updatedStudent)
      return res.status(404).json({ message: "Student not found" });

    res.status(200).json({ message: "Student updated", updatedStudent });
  } 
  catch(error){
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async(req, res) =>{
  try{
    const student = await Student.findByIdAndDelete(req.params.id);
    if(!student) return res.status(404).json({ message: "Student not found" });
    res.status(200).json({ message: "Student deleted" });
  } 
  catch(error){
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
