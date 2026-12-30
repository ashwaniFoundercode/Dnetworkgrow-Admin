// Reset Password screen using react-hook-form and formValidators
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, ShieldCheck } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import PasswordInput from "../../component/reusableComponent/passwordInput";
import Button from "../../component/reusableComponent/button";
import { formValidators } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";
import { RESET_PASSWORD_DATA } from "../../data/resetPassword/resetPasswordData";
import { resetPassword } from "../../Queries/auth/resetPassword";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { newPassword: "", confirmPassword: "" },
  });

  const newPasswordValue = watch("newPassword");

  async function onSubmit(data) {
    const resetToken = localStorage.getItem("resetToken");
    if (!resetToken) {
      showErrorToast("Reset session expired. Please verify OTP again.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await resetPassword({
        resetToken,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      localStorage.removeItem("resetToken");
      showSuccessToast(res?.message || "Password reset successfully");
      navigate(ROUTES.LOGIN, { replace: true });
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to reset password"
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="h-12 w-12 rounded-xl bg-primary-light/70 text-primary flex items-center justify-center">
          <ShieldCheck size={24} />
        </div>

        <div>
          <h1 className="text-[32px] font-bold text-heading leading-tight">
            {RESET_PASSWORD_DATA.title}
          </h1>
          <p className="text-[15px] text-muted mt-1.5">
            {RESET_PASSWORD_DATA.subtitle}
          </p>
        </div>

        <Controller
          name="newPassword"
          control={control}
          rules={formValidators.password}
          render={({ field }) => (
            <PasswordInput
              label={RESET_PASSWORD_DATA.newPasswordLabel}
              value={field.value}
              onChange={field.onChange}
              placeholder={RESET_PASSWORD_DATA.newPasswordPlaceholder}
              error={errors.newPassword?.message}
              className="[&_div]:h-13 [&_input]:text-[16px]"
            />
          )}
        />

        <Controller
          name="confirmPassword"
          control={control}
          rules={{
            required: "Confirm password is required.",
            validate: (val) =>
              val === newPasswordValue || RESET_PASSWORD_DATA.mismatchError,
          }}
          render={({ field }) => (
            <PasswordInput
              label={RESET_PASSWORD_DATA.confirmPasswordLabel}
              value={field.value}
              onChange={field.onChange}
              placeholder={RESET_PASSWORD_DATA.confirmPasswordPlaceholder}
              error={errors.confirmPassword?.message}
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
              Resetting...
            </span>
          ) : (
            RESET_PASSWORD_DATA.submitText
          )}
        </Button>

        <div className="text-center pt-1">
          <Link
            to={ROUTES.LOGIN}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={16} />
            {RESET_PASSWORD_DATA.backText}
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
