import { LightPrimary } from "@/shared/ui/icons/light-primary";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";
import { cn } from "@/styles/classname";

export const SecuritySectionProcessors = () => {
	return (
		<>
			<ProcessorIcon
				className={cn(
					"absolute hidden",
					"md:block md:w-96 md:-left-64",
					"lg:w-md lg:-left-72",
					"xl:w-xl xl:-left-80",
				)}
				pathId="security-processors-1"
				pathColor={<LightPrimary id="security-processors-1" />}
			/>

			<ProcessorIcon
				className={cn(
					"absolute top-32 hidden",
					"md:block md:w-96 md:-right-64",
					"lg:w-md lg:-right-72",
					"xl:w-xl xl:-right-80",
				)}
				pathId="security-processors-2"
				pathColor={<LightPrimary id="security-processors-2" />}
			/>
		</>
	);
};
