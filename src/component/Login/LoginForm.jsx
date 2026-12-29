// LoginForm: Email + password form built with react-hook-form.
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import useAuth from "../../store/useAuth";
import { formValidators } from "../../Validator/formValidator";
import FormField from "../reusableComponent/FormField";
import Button from "../reusableComponent/Button/index";
import { FadeUp } from "../reusableComponent/MotionWrapper";
import { showErrorToast, showSuccessToast } from "../reusableComponent/toastMessage/toast";
import { loginAdmin } from "../../Queries/auth/login";
import ROUTER from "../../constants/router";

const LoginForm = () => {
  const login = useAuth((state) => state.login);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useMutation({
    mutationFn: loginAdmin,
    onSuccess: (response) => {
      login(response.token);
      showSuccessToast(response.message || "Login successful. Welcome back!");
      navigate(ROUTER.DASHBOARD);
    },
    onError: (error) => {
      showErrorToast(error.response?.data?.message || error.message || "Unable to log in. Please try again.");
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ mode: "onTouched", reValidateMode: "onChange" });

  const onSubmit = (credentials) =>
    loginMutation.mutate({ ...credentials, email: credentials.email.trim() });

  return (
    <FadeUp className="w-full">
      <div className="login-heading mb-5 sm:mb-7">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Admin workspace
        </p>
        <h2 className="text-2xl font-bold text-secondary sm:text-3xl">Welcome back</h2>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          Sign in to manage the REDUTECH website.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="login-form space-y-4 sm:space-y-5" noValidate>
        <FormField
          label="Email Address"
          name="email"
          type="email"
          icon="Mail"
          placeholder="admin@redutech.org"
          registration={register("email", formValidators.email)}
          error={errors.email?.message}
          required
        />

        <div className="relative">
          <FormField
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            icon="Lock"
            placeholder="Enter your password"
            inputClassName="pr-12"
            registration={register("password", formValidators.password)}
            error={errors.password?.message}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute right-3 top-[34px] flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-primary-light hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>

        <Button
          type="submit"
          label={loginMutation.isPending ? "Signing in..." : "Sign in securely"}
          icon={loginMutation.isPending ? "LoaderCircle" : "LogIn"}
          fullWidth
          disabled={loginMutation.isPending}
          className="mt-2 min-h-12 shadow-lg shadow-primary/20"
        />
      </form>

      <p className="login-security-note mt-4 text-center text-xs text-text-muted sm:mt-6">
        Protected access for authorized administrators only.
      </p>
    </FadeUp>
  );
};

export default LoginForm;
