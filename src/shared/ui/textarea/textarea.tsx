import { cn } from "@/styles/classname";
import { TextareaProps } from "./textarea.props";

export const Textarea = (props: TextareaProps) => {
	const { isError = false, className, ...rest } = props;

	return (
		<textarea
			{...rest}
			aria-invalid={isError || undefined}
			className={cn(
				"block min-h-36 w-full min-w-0 resize-y px-4 py-3 rounded-2xl border border-primary bg-secondary-gradient text-dark text-sm outline-none transition-all",
				"focus-visible:ring-2 focus-visible:ring-primary/40",
				"disabled:opacity-70",
				"sm:text-base",
				{
					["border-destructive"]: isError,
				},
				className,
			)}
		/>
	);
};
