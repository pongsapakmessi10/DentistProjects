import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import Medical from "./models/Medical.js";

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/Dentist", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));

// 2. POST - Save patient data
app.post("/api/patients", async (req, res) => {
  try {
    const { name, medicalHistory, date } = req.body;

    const newRecord = new Medical({
      name,
      medicalHistory,
      dateOfEntry: date,
    });

    await newRecord.save(); // ⬅️ this actually inserts into MongoDB
    res.status(201).json({ message: "Patient record saved successfully", data: newRecord });

  } catch (error) {
    console.error("Error saving record:", error);
    res.status(500).json({ error: "Failed to save patient record" });
  }
});

// 3. GET - Retrieve all records
app.get("/api/medical", async (req, res) => {
  try {
    const records = await Medical.find().sort({ createdAt: -1 }); // latest first
    res.json(records);
  } catch (error) {
    console.error("Error fetching records:", error);
    res.status(500).json({ error: "Failed to fetch records" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});
