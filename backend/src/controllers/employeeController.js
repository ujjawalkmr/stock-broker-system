import Employee from '../models/Employee.js';

export const getAllEmployees = async (req, res) => {
  try {
    const records = await Employee.find({});
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};