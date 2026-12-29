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
      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <h1 className="text-[clamp(32px,3.8vw,50px)] font-extrabold text-heading leading-tight">
          {LOGIN_DATA.title}
        </h1>
        <p className="text-[clamp(16px,1.9vw,25px)] text-muted mt-1.5 mb-[clamp(22px,3.8vh,36px)]">
          {LOGIN_DATA.subtitle}
        </p>

        {/* Email Address */}
        <div className="mb-[clamp(16px,2.5vh,24px)]">
          <label className="block text-[clamp(15px,1.68vw,22px)] font-semibold text-heading mb-2">
            {LOGIN_DATA.emailLabel}
          </label>
          <Controller
            name="email"
            control={control}
            rules={formValidators.email}
            render={({ field }) => (
              <div
                className={`flex items-center h-[clamp(48px,7vh,58px)] rounded-[10px] border-[1.5px] bg-surface px-5 gap-4 transition-colors focus-within:border-primary ${errors.email ? "border-danger" : "border-[#cbd5e1]"
                  }`}
              >
                <Mail size={24} className="text-muted shrink-0" />
                <input
                  type="email"
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={LOGIN_DATA.emailPlaceholder}
                  className="w-full bg-transparent text-[clamp(15px,1.5vw,20px)] text-heading placeholder:text-muted/70 outline-none"
                />
              </div>
            )}
          />
          {errors.email ? (
            <p className="text-[12.5px] text-danger mt-1">{errors.email.message}</p>
          ) : null}
        </div>

        {/* Password */}
        <div className="mb-[clamp(16px,2.5vh,24px)]">
          <label className="block text-[clamp(15px,1.68vw,22px)] font-semibold text-heading mb-2">
            {LOGIN_DATA.passwordLabel}
          </label>
          <Controller
            name="password"
            control={control}
            rules={formValidators.password}
            render={({ field }) => (
              <div
                className={`flex items-center h-[clamp(48px,7vh,58px)] rounded-[10px] border-[1.5px] bg-surface px-5 gap-4 transition-colors focus-within:border-primary ${errors.password ? "border-danger" : "border-[#cbd5e1]"
                  }`}
              >
                <Lock size={24} className="text-muted shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder={LOGIN_DATA.passwordPlaceholder}
                  className="w-full bg-transparent text-[clamp(15px,1.5vw,20px)] text-heading placeholder:text-muted/70 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="text-muted hover:text-heading cursor-pointer shrink-0"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
            )}
          />
          {errors.password ? (
            <p className="text-[12.5px] text-danger mt-1">{errors.password.message}</p>
          ) : null}
        </div>

        {/* Remember me & Forgot Password */}
        <div className="flex items-center justify-between mb-[clamp(20px,3.2vh,32px)]">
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
            className="text-[clamp(14px,1.5vw,20px)] font-bold text-primary hover:underline"
          >
            {LOGIN_DATA.forgotLink}
          </Link>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full h-[clamp(48px,7.2vh,59px)] rounded-[10px] bg-primary hover:bg-primary/90 disabled:opacity-70 disabled:cursor-not-allowed text-white text-[clamp(17px,1.75vw,23px)] font-bold transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-2.5"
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
