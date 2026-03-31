import { cn } from "@/styles/classname";
import { ButtonProps } from "./button.props";

export const Button = (props: ButtonProps) => {
  const { variant = "primary", size = "sm", className, ...rest } = props;

  return (
    <button
      {...rest}
      className={cn(
        className,
        "font-bold rounded-full cursor-pointer hover:opacity-80 transition-all",
        {
          ["bg-primary text-light"]: variant === "primary",
          ["text-dark bg-secondary-gradient border-primary border"]:
            variant === "outline",
          ["h-8 px-9 text-sm"]: size === "sm",
          ["h-16 px-24 text-2xl"]: size === "lg",
        },
      )}
    />
  );
};
