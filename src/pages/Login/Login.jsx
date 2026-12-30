// Admin Login screen using react-hook-form and formValidators
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import AuthLayout from "../../component/layout/AuthLayout";
import Checkbox from "../../component/reusableComponent/checkbox";
import { formValidators } from "../../Validator/formValidator";
import { ROUTES } from "../../data/shared/appData";
import { LOGIN_DATA } from "../../data/login/loginData";
import { adminLogin } from "../../Queries/auth/adminLogin";
import {
  showErrorToast,
  showSuccessToast,
} from "../../component/reusableComponent/toastMessage/toast";




export default function Login() {


  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const rememberedEmail = localStorage.getItem("rememberedEmail") || "";

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: rememberedEmail,
      password: "",
      remember: Boolean(rememberedEmail),
    },
  });

  async function onSubmit(data) {
    setIsLoading(true);
    try {
      const response = await adminLogin({
        email: data.email.trim(),
        password: data.password,
      });
      if (data.remember) {
        localStorage.setItem("rememberedEmail", data.email.trim());
      } else {
        localStorage.removeItem("rememberedEmail");
      }
      localStorage.setItem("authToken", response.token);
      showSuccessToast(response.message || "Admin login successful");
      navigate(ROUTES.DASHBOARD);
    } catch (error) {
      showErrorToast(
        error.response?.data?.message ||
        error.message ||
        "Unable to log in. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-5">
        <div>
          <h1 className="text-[32px] font-bold text-heading leading-tight">
            {LOGIN_DATA.title}
          </h1>
          <p className="text-[15px] text-muted mt-1.5">
            {LOGIN_DATA.subtitle}
          </p>
        </div>

        {/* Email Address */}
        <div>
          <label className="block text-[13px] font-semibold text-heading mb-1.5">
            {LOGIN_DATA.emailLabel}
          </label>
          <Controller
            name="email"
            control={control}
            rules={formValidators.email}
            render={({ field }) => (
              <div
                className={`flex items-center h-11 rounded-[10px] border bg-surface px-3.5 gap-3 transition-colors focus-within:border-primary ${errors.email ? "border-danger" : "border-line"
                  }`}
              >
                <Mail size={17} className="text-muted shrink-0" />
                <input
                  type="email"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={LOGIN_DATA.emailPlaceholder}
                  className="w-full bg-transparent text-[14px] text-heading placeholder:text-muted/70 outline-none"
                />
              </div>
            )}
          />
          {errors.email ? (
            <p className="text-[12.5px] text-danger mt-1">{errors.email.message}</p>
          ) : null}
        </div>

        {/* Password */}
        <div>
          <label className="block text-[13px] font-semibold text-heading mb-1.5">
            {LOGIN_DATA.passwordLabel}
          </label>
          <Controller
            name="password"
            control={control}
            rules={formValidators.password}
            render={({ field }) => (
              <div
                className={`flex items-center h-11 rounded-[10px] border bg-surface px-3.5 gap-3 transition-colors focus-within:border-primary ${errors.password ? "border-danger" : "border-line"
                  }`}
              >
                <Lock size={17} className="text-muted shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={LOGIN_DATA.passwordPlaceholder}
                  className="w-full bg-transparent text-[14px] text-heading placeholder:text-muted/70 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-muted hover:text-heading cursor-pointer shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            )}
          />
          {errors.password ? (
            <p className="text-[12.5px] text-danger mt-1">{errors.password.message}</p>
          ) : null}
        </div>

        {/* Remember me & Forgot Password */}
        <div className="flex items-center justify-between">
          <Controller
            name="remember"
            control={control}
            render={({ field }) => (
              <Checkbox
                checked={field.value}
                onChange={field.onChange}
                label={LOGIN_DATA.rememberLabel}
              />
            )}
          />
          <Link
            to={ROUTES.FORGOT_PASSWORD}
            className="text-[14px] font-semibold text-primary hover:underline"
          >
            {LOGIN_DATA.forgotLink}
          </Link>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-[52px] rounded-[10px] bg-primary hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed text-white text-[15px] font-bold transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2.5"
        >
          {isLoading ? (
            <>
              <Loader2 size={22} className="animate-spin" />
              <span>Signing in...</span>
            </>
          ) : (
            LOGIN_DATA.submitText
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
