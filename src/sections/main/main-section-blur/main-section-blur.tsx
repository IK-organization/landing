import { cn } from "@/styles/classname";

export const MainSectionBlur = () => {
	return (
		<div
			className={cn(
				"absolute -z-3 flex justify-between w-72 top-4",
				"xs:w-104",
				"sm:w-124",
				"md:w-xl",
				"lg:w-2xl",
				"xl:w-176",
			)}
		>
			<MainSectionBlurItem className={cn("-left-4", "xs:left-0", "sm:-left-6", "md:-left-18", "xl:-left-24")} />

			<MainSectionBlurItem
				className={cn("-right-4", "xs:right-0", "sm:-right-6", "md:-right-18", "xl:-right-24")}
			/>
		</div>
	);
};

const MainSectionBlurItem = ({ className, ...props }: React.ComponentProps<"div">) => {
	return (
		<div
			{...props}
			className={cn(
				"bg-primary size-36 rounded-full absolute blur-[70px]",
				"xs:size-48 xs:blur-[84px]",
				"sm:size-64 sm:blur-[112px]",
				"md:size-96 md:blur-[140px]",
				"lg:size-112 lg:blur-[156px]",
				"xl:size-124 xl:blur-[168px]",
				className,
			)}
		/>
	);
};
