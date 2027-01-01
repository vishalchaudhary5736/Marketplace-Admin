import { socket } from "../services/socket";

export async function getAgoraToken() {
  if (!socket.connected) {
    throw new Error("Socket is not connected");
  }

  const response = await socket.emitWithAck("agora:token", {});

  if (!response?.success) {
    throw new Error(response?.message || "Unable to generate Agora token");
  }

  return response.data;
}
