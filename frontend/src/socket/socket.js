export const createSocketSubscriptionStream = (onEventReceivedCallback) => {
  const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:5000';
  const socketChannelInstance = new WebSocket(wsUrl);

  socketChannelInstance.onmessage = (messageEvent) => {
    try {
      const parsedStreamPacket = JSON.parse(messageEvent.data);
      onEventReceivedCallback(parsedStreamPacket.event, parsedStreamPacket.data);
    } catch (e) {
      console.error("Failed to parse websocket message channel frame event packet", e);
    }
  };

  socketChannelInstance.onclose = () => {
    console.warn("⚠️ WebSocket disconnect detected. Reconnecting channel pool in 5 seconds...");
    setTimeout(() => createSocketSubscriptionStream(onEventReceivedCallback), 5000);
  };

  return socketChannelInstance;
};