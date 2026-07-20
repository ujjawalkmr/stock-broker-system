import Trade from '../models/Trade.js';

export const getAllTrades = async (req, res) => {
  try {
    const conditions = {};
    if (req.query.clientId) conditions.clientId = req.query.clientId;
    const records = await Trade.find(conditions);
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};