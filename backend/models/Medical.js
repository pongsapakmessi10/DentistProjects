// models/Medical.js
import mongoose from "mongoose";

const medicalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  medicalHistory: {
    type: String,
    required: true,
  },
  dateOfEntry: {
    type: Date,
    required: true,
  },
}, { timestamps: true });

const Medical = mongoose.model("Medical", medicalSchema);

export default Medical;
