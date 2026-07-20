import Client from '../models/Client.js';

export const getAllClients = async (req, res) => {
  try {
    const records = await Client.find({});
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};