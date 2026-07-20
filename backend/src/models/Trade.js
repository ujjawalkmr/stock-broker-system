import  mongoose from 'mongoose';

const TradeSchema = new mongoose.Schema({
  tradeId: { type: String, required: true, unique: true },
  clientId: { type: String, required: true },
  amount: { type: Number, required: true },
  brokerage: { type: Number, required: true },
  date: { type: Date, required: true }
}, { versionKey: false });

export default  mongoose.model('Trade', TradeSchema);