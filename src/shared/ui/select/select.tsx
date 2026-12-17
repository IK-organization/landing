import { cn } from "@/styles/classname";
import { ChevronDownIcon } from "lucide-react";
import { SelectProps } from "./select.props";

export const Select = (props: SelectProps) => {
	const { isError = false, className, ...rest } = props;

	return (
		<div className={cn("relative", className)}>
			<select
				{...rest}
				aria-invalid={isError || undefined}
				className={cn(
					"h-10 w-full min-w-0 appearance-none ps-4 pe-10 rounded-full border border-primary bg-secondary-gradient text-dark text-sm outline-none transition-all cursor-pointer",
					"focus-visible:ring-2 focus-visible:ring-primary/40",
					"disabled:opacity-70",
					"sm:h-12 sm:text-base",
					{
						["border-destructive"]: isError,
					},
				)}
			/>

			<ChevronDownIcon
				aria-hidden
				className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-dark"
			/>
		</div>
	);
};
