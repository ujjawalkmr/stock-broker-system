import mongoose from 'mongoose';

const ClientSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  mappedEmployeeId: { type: String, required: true }
}, { versionKey: false });

export default  mongoose.model('Client', ClientSchema);