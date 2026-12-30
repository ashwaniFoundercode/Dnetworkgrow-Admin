// OTP Verification screen with 6-digit auto-focus, backspace, and paste support
import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Loader2, MessageSquareText } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import Button from "../../component/reusableComponent/button";
import { ROUTES } from "../../data/shared/appData";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { OTP_DATA } from "../../data/otpVerification/otpVerificationData";
import { verifyOTP } from "../../Queries/auth/verifyOTP";

export default function OtpVerification() {
  const navigate = useNavigate();
  const location = useLocation();
  const mobile = location.state?.mobile || "";
  const [digits, setDigits] = useState(Array(OTP_DATA.otpLength).fill(""));
  const [isLoading, setIsLoading] = useState(false);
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

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="h-12 w-12 rounded-xl bg-primary-light/70 text-primary flex items-center justify-center">
          <MessageSquareText size={24} />
        </div>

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
          <div className="grid grid-cols-6 gap-2.5">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="h-13 w-full rounded-lg border-2 border-line focus:border-primary text-center text-[20px] font-bold text-heading outline-none transition-colors"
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
            className="font-semibold text-primary hover:underline cursor-pointer"
          >
            {OTP_DATA.resendAction}
          </button>
        </p>
      </form>
    </AuthLayout>
  );
}
