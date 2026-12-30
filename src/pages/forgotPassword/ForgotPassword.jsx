// Forgot Password screen using react-hook-form and formValidators
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, LockKeyhole, Phone } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import Input from "../../component/reusableComponent/input";
import Button from "../../component/reusableComponent/button";
import { formValidators } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { FORGOT_PASSWORD_DATA } from "../../data/forgotPassword/forgotPasswordData";
import { sendForgotPasswordOtp } from "../../Queries/auth/sendOTP";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { mobile: "" },
  });

  async function onSubmit(data) {
    setIsLoading(true);
    try {
      const res = await sendForgotPasswordOtp({ mobile: data.mobile.trim() });
      showSuccessToast(res?.message || "OTP sent to your mobile number");
      navigate(ROUTES.VERIFY_OTP, { state: { mobile: data.mobile.trim() } });
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to send OTP"
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="h-18 w-18 rounded-xl bg-primary-light/70 text-primary flex items-center justify-center">
          <LockKeyhole size={24} />
        </div>

        <div>
          <h1 className="text-[32px] font-bold text-heading leading-tight">
            {FORGOT_PASSWORD_DATA.title}
          </h1>
          <p className="text-[15px] text-muted mt-1.5">
            {FORGOT_PASSWORD_DATA.subtitle}
          </p>
        </div>

        <Controller
          name="mobile"
          control={control}
          rules={formValidators.mobile}
          render={({ field }) => (
            <Input
              label={FORGOT_PASSWORD_DATA.mobileLabel}
              type="tel"
              icon={<Phone size={17} />}
              prefix={FORGOT_PASSWORD_DATA.mobilePrefix}
              value={field.value}
              onChange={field.onChange}
              placeholder={FORGOT_PASSWORD_DATA.mobilePlaceholder}
              error={errors.mobile?.message}
              className="[&_div]:h-13 [&_input]:text-[16px]"
            />
          )}
        />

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
              Sending OTP...
            </span>
          ) : (
            FORGOT_PASSWORD_DATA.submitText
          )}
        </Button>

        <div className="text-center pt-1">
          <Link
            to={ROUTES.LOGIN}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={16} />
            {FORGOT_PASSWORD_DATA.backText}
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
