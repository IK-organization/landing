import { cn } from "@/styles/classname";
import { Label } from "@/shared/types/label";

export const ProgressLabel = ({ text, direction }: Label) => {
	return (
		<div
			className={cn("flex items-center gap-1 px-2 py-0.5 rounded-full", "xl:px-3", {
				["bg-success"]: direction === "up",
				["bg-destructive"]: direction === "down",
			})}
		>
			<p className={cn("text-xs text-light", "xl:text-sm")}>{text}</p>

			<ProgressLabelArrow
				className={cn({
					["rotate-90"]: direction === "down",
				})}
			/>
		</div>
	);
};

const ProgressLabelArrow = (props: React.ComponentProps<"svg">) => {
	return (
		<svg {...props} width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path
				d="M6.84186 0.5C6.84186 0.223858 6.618 0 6.34186 0H1.84186C1.56571 0 1.34186 0.223858 1.34186 0.5C1.34186 0.776142 1.56571 1 1.84186 1H5.84186V5C5.84186 5.27614 6.06571 5.5 6.34186 5.5C6.618 5.5 6.84186 5.27614 6.84186 5V0.5ZM0.353516 6.48834L0.707069 6.84189L6.69541 0.853553L6.34186 0.5L5.9883 0.146447L-3.77595e-05 6.13479L0.353516 6.48834Z"
				fill="white"
			/>
		</svg>
	);
};
