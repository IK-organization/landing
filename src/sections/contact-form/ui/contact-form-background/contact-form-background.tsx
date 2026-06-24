import { cn } from "@/styles/classname";

export const ContactFormBackground = () => {
	return (
		<div
			className={cn(
				"absolute left-1/2 top-1/2 -z-1 h-32 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary blur-[64px]",
				"xs:h-40 xs:w-96 xs:blur-[90px]",
				"sm:h-48 sm:w-124 sm:blur-[120px]",
				"lg:h-64 lg:w-2xl lg:blur-[160px]",
				"xl:h-72 xl:w-212 xl:blur-[200px]",
			)}
		/>
	);
};
