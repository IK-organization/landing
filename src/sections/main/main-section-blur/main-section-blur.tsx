import { cn } from "@/styles/classname";

export const MainSectionBlur = () => {
	return (
		<div className="absolute -z-3 flex justify-between w-176 top-4">
			<MainSectionBlurItem className="-left-24" />

			<MainSectionBlurItem className="-right-24" />
		</div>
	);
};

const MainSectionBlurItem = ({ className, ...props }: React.ComponentProps<"div">) => {
	return <div {...props} className={cn("bg-primary size-124 rounded-full absolute blur-[150px]", className)} />;
};
