import { cn } from "@/styles/classname";
import { InputProps } from "./input.props";

export const Input = (props: InputProps) => {
	const { hint, isError, className, ...rest } = props;

	return (
		<label
			className={cn(
				"flex items-center justify-between gap-2 h-10 w-full px-4 rounded-full border border-primary bg-secondary-gradient",
				"sm:h-12",
				{
					["border-[#fb2c36]"]: isError,
				},
				className,
			)}
		>
			<input
				{...rest}
				className={cn("flex-1 min-w-0 bg-transparent text-dark text-sm outline-none", "sm:text-base")}
			/>

			{hint && <span className="text-gray text-xs">{hint}</span>}
		</label>
	);
};
