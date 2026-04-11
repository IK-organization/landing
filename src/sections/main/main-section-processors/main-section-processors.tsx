import { LightPrimary } from "@/shared/ui/icons/light-primary";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";
import { cn } from "@/styles/classname";

export const MainSectionProcessors = () => {
	return (
		<>
			<ProcessorIcon
				className={cn(
					"absolute hidden",
					"md:block md:w-84 md:-left-60 md:top-48",
					"lg:w-md lg:-left-72 lg:top-40",
					"xl:w-xl xl:-left-96 xl:top-24",
				)}
				pathId="main-first-processor"
				pathColor={<LightPrimary id="main-first-processor" />}
			/>

			<ProcessorIcon
				className={cn(
					"absolute rotate-180 hidden",
					"md:block md:w-84 md:-right-60 md:top-48",
					"lg:w-md lg:-right-72 lg:top-40",
					"xl:w-xl xl:-right-96 xl:top-18",
				)}
				pathId="main-second-processor"
				pathColor={<LightPrimary id="main-second-processor" />}
			/>
		</>
	);
};
