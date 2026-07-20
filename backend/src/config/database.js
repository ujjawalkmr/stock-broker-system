import mongoose from 'mongoose';

export const connectDatabase = async () => {
  try {
    const dbUri = process.env.MONGO_URI || 'mongodb://localhost:27017/stock_broker_system';
    await mongoose.connect(dbUri);
    console.log('📦 MongoDB Connected.');
  } catch (error) {
    console.error('❌ MongoDB Connection Failure:', error.message);
    process.exit(1);
  }
};

