// Password input built on top of Input with Eye / EyeOff visibility toggle
// Props: label, required, icon, value, onChange, placeholder, error, className
import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import Input from "../input";

export default function PasswordInput({
  label,
  required = false,
  icon = <Lock size={16} />,
  value = "",
  onChange,
  placeholder = "Enter password",
  error = "",
  className = "",
}) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      label={label}
      required={required}
      icon={icon}
      type={visible ? "text" : "password"}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      error={error}
      className={className}
      rightElement={
        <button
          type="button"
          onClick={() => setVisible((prev) => !prev)}
          className="text-muted hover:text-heading cursor-pointer flex items-center"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      }
    />
  );
}
