import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { Phone, PhoneOff, Mic, MicOff, UserRound } from "lucide-react";
import { agoraService } from "../services/agora.service";
import { getAgoraToken } from "../sockets/call.socket";
import type { User } from "../types/auth";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { socket } from "../services/socket";
import { CallStatus } from "../types/dashboard";
import { formatCallDuration } from "../utils/commonFunction";

export interface TestCallRef {
  disconnect: () => Promise<void>;
  updateStatus: () => Promise<void>;
}

interface TestCallProps {
  user: User;
}

interface CallDataType {
  appId: string;
  channelName: string;
  token: string;
  uid: string;
  callId: string;
  expiresIn: number;
}

export const TestCall = forwardRef<TestCallRef, TestCallProps>(
  ({ user }, ref) => {
    const adminDetail = useSelector((state: RootState) => state.auth.user);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [credentials, setCredentials] = useState<CallDataType | null>(null);
    const [callStatus, setCallStatus] = useState<CallStatus | null>(null);
    const [callDuration, setCallDuration] = useState<number>(0);
    const [callStartedAt, setCallStartedAt] = useState<number | null>(null);

    useEffect(() => {
      const handleRejected = async () => {
        await handleLeave(false);

        setCallStatus(CallStatus.REJECTED);
        console.log("Rejected=>");
      };
      socket.on("call:rejected", handleRejected);
    }, []);

    useEffect(() => {
      const handleCallEnd = async () => {
        setCallStatus(CallStatus.ENDED);
        await handleLeave(false);
      };
      socket.on("call:ended", handleCallEnd);
    }, []);

    useEffect(() => {
      const handleCallAccepted = async (data: {
        callId: string;
        channelName: string;
        acceptedAt: number;
      }) => {
        setCallStatus(CallStatus.ACCEPTED);
        setCallStartedAt(Date.now());
        setCallStartedAt(data.acceptedAt);
        setCallDuration(0);
        console.log("Call accepted:", data);
      };
      socket.on("call:accepted", handleCallAccepted);
    }, []);

    const handleJoin = async () => {
      try {
        setIsLoading(true);
        setError("");

        const agoraDetail = await getAgoraToken();
        console.log("agora data", agoraDetail);
        const cred = {
          appId: agoraDetail.appId,
          channelName: agoraDetail.channelName,
          token: agoraDetail.token,
          uid: agoraDetail.uid,
          callId: agoraDetail.callId,
          expiresIn: agoraDetail.expiresIn,
        };
        setCredentials(cred);
        if (adminDetail) {
          await agoraService.joinCall(cred, adminDetail, user?.id);
        }

        setCallStatus(CallStatus.RINGING);
        setIsMuted(false);
      } catch (error) {
        console.error("Join call error:", error);
        setError("Unable to join the call.");
      } finally {
        setIsLoading(false);
      }
    };

    useEffect(() => {
      if (
        !callStartedAt ||
        (callStatus !== CallStatus.ACCEPTED &&
          callStatus !== CallStatus.CONNECTED)
      ) {
        return;
      }
      const updateDuration = () => {
        const duration = Math.floor((Date.now() - callStartedAt) / 1000);
        setCallDuration(duration);
      };
      updateDuration();
      const interval = setInterval(updateDuration, 1000);

      return () => {
        clearInterval(interval);
      };
    }, [callStatus, callStartedAt]);

    const handleMute = async () => {
      try {
        const nextMuted = !isMuted;

        await agoraService.muteMicrophone(nextMuted);

        setIsMuted(nextMuted);
      } catch (error) {
        console.error("Mute error:", error);
        setError("Unable to change microphone status.");
      }
    };

    const handleLeave = async (isAdmin: boolean = false) => {
      try {
        setIsLoading(true);

        await agoraService.leaveCall();
        setCallStatus(CallStatus.ENDED);

        if (isAdmin) {
          socket.emit("call:end", {
            callId: credentials?.callId,
            receiverId: user.id,
          });
        }
        setIsMuted(false);
        setError("");
      } catch (error) {
        console.error("Leave call error:", error);
        setError("Unable to leave the call.");
      } finally {
        setIsLoading(false);
      }
    };

    const handleCancel = async () => {
      try {
        setIsLoading(true);

        await agoraService.leaveCall();
        setCallStatus(CallStatus.CANCELLED);

        socket.emit("call:cancel", {
          callId: credentials?.callId,
          receiverId: user.id,
        });
        setIsMuted(false);
        setError("");
      } catch (error) {
        console.error("cancel call error:", error);
        setError("Unable to cancel the call.");
      } finally {
        setIsLoading(false);
      }
    };

    const updateStatus = async () => {
      setCallStatus(null);
    };

    useImperativeHandle(ref, () => ({
      disconnect: handleLeave,
      updateStatus: updateStatus,
    }));

    if (!user || Object.keys(user).length == 0) {
      return <p>Customer not exist</p>;
    }
    return (
      <div className=" flex max-w-md flex-col gap-6 rounded-xl min-w-3xl m-auto">
        <div className="flex flex-col items-center gap-3 py-6">
          <div className="grid h-20 w-20 place-items-center rounded-full bg-blue-500/10 text-blue-400">
            <UserRound size={36} />
          </div>

          <h3 className="font-semibold">
            {user.lastName
              ? `${user.firstName} ${user.lastName}`
              : `${user.firstName}`}
          </h3>
          <p className="text-sm">{user.email}</p>

          {(callStatus === CallStatus.ACCEPTED ||
            callStatus === CallStatus.CONNECTED) && (
            <span className="text-sm text-gray-500 tabular-nums">
              {formatCallDuration(callDuration)}
            </span>
          )}

          {error && <p className="text-sm text-red-400">{error}</p>}
        </div>

        <div className="flex items-center justify-center gap-5">
          {!callStatus && (
            <button
              type="button"
              disabled={isLoading}
              onClick={handleJoin}
              className="flex items-center  cursor-pointer rounded-full bg-green-500 hover:bg-green-600 p-6 text-sm text-white disabled:opacity-50"
            >
              <Phone size={20} />
            </button>
          )}

          {callStatus === CallStatus.REJECTED && <p>Call Rejected</p>}

          {callStatus === CallStatus.RINGING && (
            <>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => {
                  handleCancel();
                }}
                aria-label="Leave call"
                className="grid h-12 w-12 place-items-center cursor-pointer rounded-full bg-red-600 text-white disabled:opacity-50"
              >
                <PhoneOff size={20} />
              </button>
            </>
          )}
          {callStatus === CallStatus.ENDED && (
            <>
              <p>Call Ended</p>
            </>
          )}

          {callStatus === CallStatus.ACCEPTED && (
            <>
              <button
                type="button"
                onClick={handleMute}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className={`grid h-12 w-12 place-items-center rounded-full cursor-pointer ${
                  isMuted ? "bg-red-500/15 text-red-400" : "bg-white/10"
                }`}
              >
                {isMuted ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <button
                type="button"
                disabled={isLoading}
                onClick={() => {
                  handleLeave(true);
                }}
                aria-label="Leave call"
                className="grid h-12 w-12 place-items-center cursor-pointer rounded-full bg-red-600 text-white disabled:opacity-50"
              >
                <PhoneOff size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    );
  },
);
