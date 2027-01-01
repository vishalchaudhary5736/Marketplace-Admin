import { io } from "socket.io-client";

export const socket = io(import.meta.env.VITE_WEBSOCKET_URL, {
  reconnection: true,
  autoConnect: true,
  reconnectionAttempts: 3,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});

export const handleConnection = (accessToken: string) => {
  if (!accessToken) return;

  socket.auth = {
    token: accessToken,
  };
  socket.connect();
};

export const handleDisconnect = () => {
  socket.disconnect();
  socket.auth = {};
};
