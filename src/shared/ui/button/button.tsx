import { cn } from "@/styles/classname";
import { LoaderIcon } from "lucide-react";
import { ButtonProps } from "./button.props";

export const Button = (props: ButtonProps) => {
	const { variant = "primary", size = "sm", isLoading = false, disabled, className, children, ...rest } = props;

	return (
		<button
			{...rest}
			disabled={disabled || isLoading}
			className={cn(
				className,
				"relative font-bold rounded-full cursor-pointer hover:opacity-80 transition-all whitespace-nowrap",
				{
					["bg-primary text-light"]: variant === "primary",
					["text-dark bg-secondary-gradient border-primary border"]: variant === "outline",
					["bg-dark text-light"]: variant === "secondary",
					["h-8 px-9 text-sm"]: size === "sm",
					["h-8 px-9 text-sm md:h-16 md:px-24 md:text-2xl"]: size === "lg",
					["h-8 px-9 text-sm sm:h-12 sm:px-16 sm:text-lg lg:h-16 lg:px-24 lg:text-2xl"]: size === "md",
					["opacity-70 pointer-events-none"]: isLoading,
				},
			)}
		>
			{isLoading ? (
				<span className="relative inline-flex items-center justify-center">
					<span className="opacity-0">{children}</span>

					<span className="absolute inset-0 flex items-center justify-center">
						<LoaderIcon className="size-[1.25em] animate-spin" />
					</span>
				</span>
			) : (
				children
			)}
		</button>
	);
};
