import mongoose from 'mongoose';

const MappingSchema = new mongoose.Schema({
  clientId: { type: String, required: true },
  employeeId: { type: String, required: true }
}, { versionKey: false });

export default  mongoose.model('Mapping', MappingSchema);