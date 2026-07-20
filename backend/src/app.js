import express from 'express';
import cors from'cors';
import clientRoutes from './routes/clientRoutes.js';
import tradeRoutes from './routes/tradeRoutes.js';
import employeeRoutes from './routes/employeeRoutes.js';
import incentiveRoutes from './routes/incentiveRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/clients', clientRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/incentives', incentiveRoutes);

export default app;