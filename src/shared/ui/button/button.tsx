import { cn } from "@/styles/classname";
import { ButtonProps } from "./button.props";

export const Button = (props: ButtonProps) => {
	const { variant = "primary", size = "sm", className, ...rest } = props;

	return (
		<button
			{...rest}
			className={cn(
				className,
				"font-bold rounded-full cursor-pointer hover:opacity-80 transition-all whitespace-nowrap",
				{
					["bg-primary text-light"]: variant === "primary",
					["text-dark bg-secondary-gradient border-primary border"]: variant === "outline",
					["bg-dark text-light"]: variant === "secondary",
					["h-8 px-9 text-sm"]: size === "sm",
					["h-8 px-9 text-sm lg:h-16 lg:px-24 lg:text-2xl"]: size === "lg",
					["h-12 px-18 text-base"]: size === "md",
				},
			)}
		/>
	);
};
