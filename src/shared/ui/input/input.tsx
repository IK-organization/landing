import { cn } from "@/styles/classname";
import { InputProps } from "./input.props";

export const Input = (props: InputProps) => {
	const { isError = false, className, ...rest } = props;

	return (
		<input
			{...rest}
			aria-invalid={isError || undefined}
			className={cn(
				"h-10 w-full min-w-0 px-4 rounded-full border border-primary bg-secondary-gradient text-dark text-sm outline-none transition-all",
				"focus-visible:ring-2 focus-visible:ring-primary/40",
				"disabled:opacity-70",
				"sm:h-12 sm:text-base",
				{
					["border-destructive"]: isError,
				},
				className,
			)}
		/>
	);
};
