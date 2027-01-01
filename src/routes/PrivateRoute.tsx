import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { Navigate, Outlet } from "react-router-dom";
import { NAVIGATION_SCREENS } from "../utils/NavigationScreens";
import { useEffect } from "react";
import { handleConnection, handleDisconnect, socket } from "../services/socket";

export const PrivateRoute = () => {
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  if (!accessToken) {
    return <Navigate to={NAVIGATION_SCREENS.LOGIN_SCREEN} replace />;
  }

  useEffect(() => {
    if (!accessToken) {
      handleDisconnect();
      return;
    }

    const onConnect = () => {
      console.log("Socket connected:", socket.id);
    };

    const onDisconnect = (reason: string) => {
      console.log("Socket disconnected:", reason);
    };

    const onConnectError = (error: Error) => {
      console.error("Socket connection error:", error.message);
    };

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);

    handleConnection(accessToken);
    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);

      handleDisconnect();
    };
  }, [accessToken]);
  return <Outlet />;
};
