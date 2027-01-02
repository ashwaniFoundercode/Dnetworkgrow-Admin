// All application routes are defined here
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import useScrollTop from "./hook/scroolToTop";
import { ROUTES } from "./constant/router";
import Login from "./pages/Login/Login";
import ForgotPassword from "./pages/forgotPassword/ForgotPassword";
import OtpVerification from "./pages/otpVerification/OtpVerification";
import ResetPassword from "./pages/resetPassword/ResetPassword";
import AdminLayout from "./component/layout/AdminLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import UserManagement from "./pages/userManagement/UserManagement";
import UserDetails from "./pages/userDetails/UserDetails";
import SubscriptionPlans from "./pages/subscriptionPlans/SubscriptionPlans";
import AddPlan from "./pages/addPlan/AddPlan";
import SubscriptionManagement from "./pages/subscriptionManagement/SubscriptionManagement";
import PaymentTransactions from "./pages/paymentTransactions/PaymentTransactions";
import BannerManagement from "./pages/bannerManagement/BannerManagement";
import ReferralManagement from "./pages/referralManagement/ReferralManagement";
import ReferralCommission from "./pages/referralCommission/ReferralCommission";
import WalletManagement from "./pages/walletManagement/WalletManagement";
import WalletLedger from "./pages/walletLedger/WalletLedger";
import WithdrawalManagement from "./pages/withdrawalManagement/WithdrawalManagement";
import Notifications from "./pages/notifications/Notifications";
import Reports from "./pages/reports/Reports";
import GeneralSettings from "./pages/generalSettings/GeneralSettings";
import PageManagement from "./pages/pageManagement/PageManagement";
import NotFound from "./pages/NotFound";
import DocumentManagement from "./pages/documentManagement/documentManagement";
import HomeMessages from "./pages/homeMessageManagement/homeMessageManagement";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("authToken");
  if (!token) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }
  return children;
}

function ScrollToTop() {
  useScrollTop();
  return null;
}

export default function AppRouter() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path={ROUTES.ROOT} element={<Navigate to={ROUTES.LOGIN} replace />} />
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.FORGOT_PASSWORD} element={<ForgotPassword />} />
          <Route path={ROUTES.VERIFY_OTP} element={<OtpVerification />} />
          <Route path={ROUTES.RESET_PASSWORD} element={<ResetPassword />} />

          <Route
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
            <Route path={ROUTES.USERS} element={<UserManagement />} />
            <Route path={ROUTES.USER_DETAILS} element={<UserDetails />} />
            <Route path={ROUTES.PLANS} element={<SubscriptionPlans />} />
            <Route path={ROUTES.ADD_PLAN} element={<AddPlan />} />
            <Route path={ROUTES.EDIT_PLAN} element={<AddPlan />} />
            <Route path={ROUTES.SUBSCRIPTIONS} element={<SubscriptionManagement />} />
            <Route path={ROUTES.PAYMENTS} element={<PaymentTransactions />} />
            <Route path={ROUTES.BANNERS} element={<BannerManagement />} />
            <Route path={ROUTES.REFERRALS} element={<ReferralManagement />} />
            <Route path={ROUTES.COMMISSION} element={<ReferralCommission />} />
            <Route path={ROUTES.WALLETS} element={<WalletManagement />} />
            <Route path={ROUTES.WALLET_LEDGER} element={<WalletLedger />} />
            <Route path={ROUTES.WITHDRAWALS} element={<WithdrawalManagement />} />
            <Route path={ROUTES.NOTIFICATIONS} element={<Notifications />} />
            <Route path={ROUTES.REPORTS} element={<Reports />} />
            <Route path={ROUTES.SETTINGS} element={<GeneralSettings />} />
            <Route path={ROUTES.PAGES} element={<PageManagement />} />
            <Route path={ROUTES.DOCUMENTS} element={<DocumentManagement />} />
            <Route path={ROUTES.HOME_MESSAGES} element={<HomeMessages />} />
            <Route path="*" element={<NotFound />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
