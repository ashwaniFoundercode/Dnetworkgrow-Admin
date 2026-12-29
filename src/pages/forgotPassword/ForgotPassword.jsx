// Forgot Password screen using react-hook-form and formValidators
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, Phone } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import Input from "../../component/reusableComponent/input";
import Button from "../../component/reusableComponent/Button";
import { formValidators } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import { showSuccessToast } from "../../component/reusableComponent/toastMessage/toast";
import { FORGOT_PASSWORD_DATA } from "../../data/forgotPassword/forgotPasswordData";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { mobile: "" },
  });

  function onSubmit() {
    showSuccessToast("OTP sent to your mobile number");
    navigate(ROUTES.VERIFY_OTP);
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="h-12 w-12 rounded-xl bg-primary-light/70 text-primary flex items-center justify-center">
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
            />
          )}
        />

        <Button type="submit" size="lg" fullWidth className="h-[52px] text-[15px]">
          {FORGOT_PASSWORD_DATA.submitText}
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
