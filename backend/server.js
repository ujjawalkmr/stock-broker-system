import dotenv from "dotenv";
dotenv.config();
import http from 'http';
import app from './src/app.js';
import {connectDatabase} from './src/config/database.js';
import { createWebSocketServer } from'./src/config/socket.js';
import { initializeAutomatedCronOrchestrator } from './src/cron/syncCron.js';

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

// Connect real-time WebSocket channel layers
createWebSocketServer(server);

// Bootstrapping Database and Core App Engine
connectDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`💻 Server Core Engine ready at http://localhost:${PORT}`);
    initializeAutomatedCronOrchestrator();
  });
});