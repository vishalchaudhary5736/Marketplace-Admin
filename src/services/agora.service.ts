import AgoraRTC, { type IMicrophoneAudioTrack } from "agora-rtc-sdk-ng";
import { socket } from "./socket";
import type { User } from "../types/auth";
import type { IAgoraRTCRemoteUser } from "agora-rtc-sdk-ng/esm";
import type { CallDetail } from "../types/dashboard";

interface AgoraCredentials {
  appId: string;
  channelName: string;
  token: string;
  uid: string;
  callId: string;
  expiresIn: number;
}

class AgoraService {
  private client = AgoraRTC.createClient({
    mode: "rtc",
    codec: "vp8",
  });

  private microphoneTrack: IMicrophoneAudioTrack | null = null;

  private currentCallId: string | null = null;
  private readonly callDetail: CallDetail = {
    remoteUser: 0,
    totalUser: 0,
    users: [],
    isConnected: false,
  };

  constructor() {
    this.registerEvents();
  }

  // Subscribe to remote participant's audio
  private handleUserPublished = async (
    user: IAgoraRTCRemoteUser,
    mediaType: "audio" | "video",
  ) => {
    if (mediaType !== "audio") return;

    try {
      await this.client.subscribe(user.uid, mediaType);

      user.audioTrack?.play();

      if (this.currentCallId) {
        socket.emit("call:media-ready", {
          callId: this.currentCallId,
        });
      }

      console.log("Remote audio playing:", user.uid);
    } catch (error) {
      console.error("Remote audio subscription failed:", error);
    }
  };

  // Register Agora event listeners
  private registerEvents() {
    this.client.on("user-published", this.handleUserPublished);

    this.client.on("user-unpublished", (user, mediaType) => {
      if (mediaType !== "audio") return;
      console.log("User muted:", user.uid);
    });

    this.client.on("user-joined", (user) => {
      console.log("user-joined", user);
      this.callDetail.remoteUser = this.client.remoteUsers.length;
      this.callDetail.totalUser = this.callDetail.remoteUser + 1;
      this.callDetail.users.push(user);
      if (this.callDetail.totalUser === 2) {
        console.log("Both admin and customer are connected");
      }
    });

    this.client.on("user-left", (user, reason) => {
      this.callDetail.remoteUser = this.client.remoteUsers.length;
      this.callDetail.totalUser = this.callDetail.remoteUser + 1;
      this.callDetail.users = this.callDetail.users.filter(
        (item: any) => item.uid !== user.uid,
      );

      if (this.callDetail.totalUser === 1) {
        console.log("Remote user leave the call");
      }
      socket.emit("call:user:left", {
        callId: this.currentCallId,
        userId: user.uid,
        reason: reason,
      });
    });

    this.client.on(
      "connection-state-change",
      (currentState, previousState, reason) => {
        console.log("Agora connection state:", {
          currentState,
          previousState,
          reason,
        });
      },
    );

    this.client.on("token-privilege-will-expire", () => {
      console.warn("Agora token will expire soon");
    });

    this.client.on("token-privilege-did-expire", () => {
      console.warn("Agora token expired");
    });
  }

  async joinCall(
    credentials: AgoraCredentials,
    adminDetail: User,
    customerId?: string,
  ) {
    const { appId, channelName, token, uid, expiresIn, callId } = credentials;

    try {
      await this.client.join(appId, channelName, token, uid);

      this.microphoneTrack = await AgoraRTC.createMicrophoneAudioTrack();

      await this.client.publish([this.microphoneTrack]);

      socket.emit("call:initiate", {
        callId: callId,
        receiverId: customerId,
        callerId: adminDetail.id,
        channelName: channelName,
        callerName: "Marketplace customercare",
        expiresAt: expiresIn,
      });
    } catch (error) {
      await this.leaveCall();
      throw error;
    }
  }

  async muteMicrophone(muted: boolean) {
    await this.microphoneTrack?.setMuted(muted);
  }

  async leaveCall() {
    try {
      this.microphoneTrack?.close();
      this.microphoneTrack = null;
    } finally {
      await this.client.leave();
    }
  }

  async renewToken(token: string) {
    await this.client.renewToken(token);
  }
}

export const agoraService = new AgoraService();
