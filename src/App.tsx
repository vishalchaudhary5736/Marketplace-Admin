import "./App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { LoginPage } from "./pages/LoginPage";
import { TwoFaVerification } from "./pages/TwoFaVerification";
import { TwoFaBackup } from "./pages/TwoFaBackupAuth";
import { TwoFaSetup } from "./pages/TwoFaSetup";
import { TwoFaPrivateRoute } from "./routes/tempPrivateRoute";
import { PublicRoute } from "./routes/PublicRoute";
import { PrivateRoute } from "./routes/PrivateRoute";
import { RecoveryCode } from "./pages/RecoveryCode";
import { AdminLayout } from "./layouts/AdminLayout";
import { ComingSoon } from "./pages/ComingSoon";
import { Overview } from "./pages/Overview";
import { CustomerPage } from "./pages/Customer";
import { SettingLayout } from "./layouts/SettingLayout";
import { GeneralSettingPage } from "./pages/Settings/GeneralSettings";
import { SecuritySettingPage } from "./pages/Settings/SecuritySetting";
import { CustomerDetailPage } from "./pages/CustomerDetail";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route element={<TwoFaPrivateRoute />}>
          <Route index path="/2fa-setup" element={<TwoFaSetup />} />
          <Route path="/2fa-verification" element={<TwoFaVerification />} />
          <Route path="/2fa-backup" element={<TwoFaBackup />} />
        </Route>
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path="/recovery-code" element={<RecoveryCode />} />
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Overview />} />
            <Route path="/orders" element={<ComingSoon title="Orders" />} />
            <Route path="/vendors" element={<ComingSoon title="Vendors" />} />
            <Route path="/customers">
              <Route index element={<CustomerPage />} />
              <Route path=":id" element={<CustomerDetailPage />} />
            </Route>
            <Route path="/settings" element={<SettingLayout />}>
              <Route index element={<Navigate to="general" replace />} />
              <Route path="general" element={<GeneralSettingPage />} />
              <Route path="security" element={<SecuritySettingPage />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
