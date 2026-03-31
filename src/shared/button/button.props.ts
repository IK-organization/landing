export interface ButtonProps extends React.ComponentProps<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export type ButtonVariant = "primary" | "outline";

export type ButtonSize = "sm" | "lg";
