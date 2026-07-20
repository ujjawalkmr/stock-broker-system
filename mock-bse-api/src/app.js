import express from 'express';
import cors from 'cors';
import exchangeRoutes from "./routes/exchangeRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', exchangeRoutes);

export default app;