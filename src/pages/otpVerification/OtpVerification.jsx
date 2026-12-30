// OTP Verification screen with 6-digit auto-focus, backspace, and paste support
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Loader2, MessageSquareText } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import Button from "../../component/reusableComponent/Button";
import { ROUTES } from "../../data/shared/appData";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { OTP_DATA } from "../../data/otpVerification/otpVerificationData";
import { verifyOTP } from "../../Queries/auth/verifyOTP";
import { sendForgotPasswordOtp } from "../../Queries/auth/sendOTP";

export default function OtpVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const mobile = location.state?.mobile || "";
  const [digits, setDigits] = useState(Array(OTP_DATA.otpLength).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef([]);

  function handleChange(index, value) {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);

    if (clean && index < OTP_DATA.otpLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, event) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(event) {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_DATA.otpLength);
    if (!pasted) return;
    const next = Array(OTP_DATA.otpLength).fill("");
    pasted.split("").forEach((char, i) => {
      next[i] = char;
    });
    setDigits(next);
    const focusIndex = Math.min(pasted.length, OTP_DATA.otpLength - 1);
    inputRefs.current[focusIndex]?.focus();
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (digits.some((digit) => !digit)) {
      showErrorToast("Please enter the complete OTP");
      return;
    }
    setIsLoading(true);
    try {
      const res = await verifyOTP({
        mobile,
        otp: digits.join(""),
      });
      if (!res?.resetToken) {
        showErrorToast("Verification failed: missing reset token");
        return;
      }
      localStorage.setItem("resetToken", res.resetToken);
      showSuccessToast(res?.message || "OTP verified successfully");
      navigate(ROUTES.RESET_PASSWORD);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Invalid OTP. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResendOtp() {
    if (!mobile) {
      showErrorToast("Mobile number not found. Please enter your mobile number again.");
      return;
    }
    setResending(true);
    try {
      const res = await sendForgotPasswordOtp({ mobile });
      showSuccessToast(res?.message || "OTP resent successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to resend OTP"
      );
    } finally {
      setResending(false);
    }
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="h-12 w-12 rounded-xl bg-primary-light/70 text-primary flex items-center justify-center shadow-sm"
        >
          <MessageSquareText size={24} />
        </motion.div>

        <div>
          <h1 className="text-[32px] font-bold text-heading leading-tight">
            {OTP_DATA.title}
          </h1>
          <p className="text-[15px] text-muted mt-1.5">{OTP_DATA.subtitle}</p>
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="inline-block text-[13px] font-semibold text-primary hover:underline mt-1"
          >
            {OTP_DATA.changeNumber}
          </Link>
        </div>

        <div>
          <label className="block text-[13px] font-semibold text-heading mb-2">
            {OTP_DATA.otpLabel}
          </label>
          <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5">
            {digits.map((digit, index) => (
              <motion.input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: index * 0.04 }}
                whileFocus={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`aspect-square w-full max-w-[56px] mx-auto rounded-xl border-2 text-center text-[18px] sm:text-[20px] font-bold text-heading outline-none transition-all ${
                  digit
                    ? "border-primary bg-primary-light/25 shadow-[0_0_0_3px_rgba(0,71,225,0.1)]"
                    : "border-line bg-surface focus:border-primary focus:shadow-[0_0_0_3px_rgba(0,71,225,0.1)]"
                }`}
              />
            ))}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          fullWidth
          disabled={isLoading}
          className="h-[52px] text-[15px]"
        >
          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 size={18} className="animate-spin" />
              Verifying...
            </span>
          ) : (
            OTP_DATA.submitText
          )}
        </Button>

        <p className="text-center text-[13px] text-muted">
          {OTP_DATA.resendPrompt}{" "}
          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resending}
            className="font-semibold text-primary hover:underline disabled:opacity-60 cursor-pointer"
          >
            {resending ? "Sending..." : OTP_DATA.resendAction}
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}
