
import type {
  ReactNode,
  ButtonHTMLAttributes,
} from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyle =
    "rounded-lg px-5 py-3 font-semibold transition duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50";

  const variantStyle = {
    primary:
      "!bg-blue-600 !text-white hover:!bg-blue-700",
    secondary:
      "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  return (
    <button
      className={`${baseStyle} ${variantStyle[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
