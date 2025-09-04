const express = require("express");
const Upload = require("../schemas/uploadHistory.schema");
const uploadMiddleware = require("../middlewares/uploadMiddleware");
const Student = require("../schemas/student.schema");
const XLSX = require("xlsx");

const router = express.Router();

router.post("/", uploadMiddleware.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // ✅ Read Excel/CSV
    const workbook = XLSX.readFile(req.file.path);
    const sheetName = workbook.SheetNames[0];
    const sheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName], {
      defval: null, // ensures missing cells = null instead of undefined
    });

    // ✅ Normalize headers (lowercase, no spaces/underscores)
    const normalizeKey = (key) =>
      key.toString().trim().toLowerCase().replace(/\s+/g, "_");

    const studentDocs = [];

    sheet.forEach((row, index) => {
      const normalizedRow = {};
      Object.keys(row).forEach((key) => {
        normalizedRow[normalizeKey(key)] = row[key];
      });

      // Extract values safely
      const name =
        normalizedRow.name ||
        normalizedRow.student_name ||
        normalizedRow.full_name ||
        null;

      const totalMarks =
        normalizedRow.total_marks ||
        normalizedRow.totalmarks ||
        normalizedRow.marks_total ||
        100;

      const marksObtained =
        normalizedRow.marks_obtained ||
        normalizedRow.obtained ||
        normalizedRow.marks ||
        0;

      const percentage =
        normalizedRow.percentage ||
        ((marksObtained / totalMarks) * 100).toFixed(2);

      // Skip invalid rows (prevents schema validation error)
      if (!name || !totalMarks || !marksObtained) {
        console.warn(`⚠️ Skipping invalid row at index ${index + 1}`);
        return;
      }

      studentDocs.push({
        student_id: normalizedRow.student_id || `${Date.now()}_${index}`,
        student_name: name,
        total_marks: totalMarks,
        marks_obtained: marksObtained,
        percentage: percentage,
      });
    });

    if (studentDocs.length === 0) {
      return res
        .status(400)
        .json({ message: "No valid student records found in file" });
    }

    // ✅ Insert into DB
    await Student.insertMany(studentDocs);

    // ✅ Save upload history
    const newFile = new Upload({
      filename: req.file.filename,
      students_count: studentDocs.length,
      upload_date: new Date(),
    });
    await newFile.save();

    res.status(201).json({
      message: "File uploaded and students saved successfully",
      students_added: studentDocs.length,
      newFile,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const files = await Upload.find();
    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const file = await Upload.findById(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });
    res.status(200).json(file);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const file = await Upload.findByIdAndDelete(req.params.id);
    if (!file) return res.status(404).json({ message: "File not found" });
    res.status(200).json({ message: "File deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
