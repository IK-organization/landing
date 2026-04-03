import { cn } from "@/styles/classname";

export const MainSectionBlur = () => {
	return (
		<>
			<MainSectionBlurItem
				className={cn(
					"top-0 left-0",
					"xs:left-12",
					"sm:left-1/2 sm:translate-x-[calc(-50%-50px)]",
					"lg:translate-x-[calc(-50%-120px)] lg:top-12",
					"xl:translate-x-[calc(-50%-200px)]",
				)}
			/>

			<MainSectionBlurItem
				className={cn(
					"top-2 right-0",
					"xs:right-12",
					"sm:left-1/2 sm:right-none sm:translate-x-[calc(-50%+50px)]",
					"lg:translate-x-[calc(-50%+120px)] lg:top-16",
					"xl:translate-x-[calc(-50%+200px)]",
				)}
			/>
		</>
	);
};

const MainSectionBlurItem = ({ className, ...props }: React.ComponentProps<"div">) => {
	return (
		<div
			{...props}
			className={cn(
				"absolute size-60 bg-primary blur-[80px] rounded-full -z-3",
				"xs:size-72 xs:blur-[100px]",
				"sm:size-96 sm:blur-[180px]",
				"lg:size-120 lg:blur-[240px]",
				"xl:size-144 xl:blur-[280px]",
				className,
			)}
		/>
	);
};
