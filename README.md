# Portal Enterprise Backend Core Hub

The core operational datastore synchronization backend for the enterprise stock brokerage platform. This service handles high-frequency exchange sync execution pipelines, real-time WebSocket state streaming, relational calculations for account executives, and automated background data mutations utilizing an atomic MongoDB bulk-write driver engine.

---

## 🏗 System Architecture & File Registry

This workspace comprises exactly 20 internal component layout blocks organized within the following directory tree:

```text
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # MongoDB/Mongoose connection layer
│   │   └── socket.js            # Global WebSocket distribution stream
│   ├── controllers/
│   │   ├── clientController.js   # Client datastore read handlers
│   │   ├── employeeController.js # Account executive registry data
│   │   ├── incentiveController.js# Commission ledger aggregation gateway
│   │   └── tradeController.js    # Filtered transaction records feed
│   ├── cron/
│   │   └── syncCron.js          # Out-of-band interval coordinator
│   ├── models/
│   │   ├── Client.js            # Client profile Mongoose Schema
│   │   ├── Employee.js          # Corporate employee identity schema
│   │   ├── Mapping.js           # Relationship mapping tracking entity
│   │   └── Trade.js             # Financial transaction asset schema
│   ├── routes/
│   │   ├── clientRoutes.js      # Client routing engine endpoints
│   │   ├── employeeRoutes.js    # Employee mapping endpoint array
│   │   ├── incentiveRoutes.js   # Analytics dashboards gateway access
│   │   └── tradeRoutes.js       # Transaction queries binding layout
│   ├── services/
│   │   ├── bseSyncService.js    # Resilient atomic data upsert pipeline
│   │   ├── incentiveService.js  # Computational commission evaluation matrix
│   │   └── retryService.js      # Exponential network backoff engine
│   ├── app.js                   # Application route mapping configurations
│   └── server.js                # Lifecycle environment cluster bootstrapping
├── .env                         # Service boundary environmental properties
└── package.json                 # Dependency version configurations


--> install all require dependencies and run 
npm run dev for both apis and front end

add .env file in backend service with these key
PORT=3000
BSE_API_URL=http://localhost:10000
MONGO_URI=mongodb url/stock_broker_system




mock-bse-api

PORT=7000
BSE_DELAY_MS=8000


frontend
VITE_API_URL=http://localhost:5000
VITE_WS_URL=ws://localhost:5000