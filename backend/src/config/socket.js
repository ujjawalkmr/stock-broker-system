import { WebSocketServer, WebSocket } from "ws";

let wssHubInstance = null;

export const createWebSocketServer = (httpServerInstance) => {
  wssHubInstance = new WebSocketServer({
    server: httpServerInstance,
  });

  wssHubInstance.on("connection", (wsChannel) => {
    console.log("Client connected");

    wsChannel.send(
      JSON.stringify({
        event: "handshake",
        data: { status: "Connected" },
      })
    );
  });
};

export const sendGlobalBroadcast = (eventTypeString, dataPayloadObject) => {
  if (!wssHubInstance) return;

  wssHubInstance.clients.forEach((clientChannel) => {
    if (clientChannel.readyState === WebSocket.OPEN) {
      clientChannel.send(
        JSON.stringify({
          event: eventTypeString,
          data: dataPayloadObject,
        })
      );
    }
  });
};




// import WebSocket from 'ws';

// let wssHubInstance = null;

// export const createWebSocketServer = (httpServerInstance) => {
//   wssHubInstance = new WebSocket.Server({ server: httpServerInstance });

//   wssHubInstance.on('connection', (wsChannel) => {
//     console.log('📡 UI Operations Client connected to global event stream.');
//     wsChannel.send(JSON.stringify({ event: 'handshake', data: { status: 'Connected' } }));
//   });
// };

// export const sendGlobalBroadcast = (eventTypeString, dataPayloadObject) => {
//   if (!wssHubInstance) return;
//   wssHubInstance.clients.forEach((clientChannel) => {
//     if (clientChannel.readyState === WebSocket.OPEN) {
//       clientChannel.send(JSON.stringify({ event: eventTypeString, data: dataPayloadObject }));
//     }
//   });
// };
