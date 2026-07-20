import mongoose from 'mongoose';

const EmployeeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true }
}, { versionKey: false });

export default  mongoose.model('Employee', EmployeeSchema);