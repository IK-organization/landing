import { cn } from "@/styles/classname";

export const GetStartedSectionBackground = () => {
	return (
		<div
			className={cn(
				"absolute h-30 w-64 bg-primary blur-[54px] -z-2",
				"xs:h-40 xs:w-96 xs:blur-[84px]",
				"sm:h-56 sm:w-124 sm:blur-[112px]",
				"lg:h-84 lg:w-2xl lg:blur-[156px]",
				"xl:h-92 xl:w-212 xl:blur-[210px]",
			)}
		/>
	);
};
