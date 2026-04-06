import { LightPrimary } from "@/shared/ui/icons/light-primary";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";

export const SecuritySectionProcessors = () => {
	return (
		<>
			<ProcessorIcon
				className="absolute w-xl -left-80"
				pathId="security-processors-1"
				pathColor={<LightPrimary id="security-processors-1" />}
			/>

			<ProcessorIcon
				className="absolute w-xl -right-80 top-32"
				pathId="security-processors-2"
				pathColor={<LightPrimary id="security-processors-2" />}
			/>
		</>
	);
};
