import { LightPrimary } from "@/shared/ui/icons/light-primary";
import { ProcessorIcon } from "@/shared/ui/icons/processor-icon";

export const MainSectionProcessors = () => {
	return (
		<>
			<ProcessorIcon
				className="absolute w-xl -left-80 top-24"
				pathId="main-first-processor"
				pathColor={<LightPrimary id="main-first-processor" />}
			/>

			<ProcessorIcon
				className="absolute w-xl -right-100 top-18 rotate-180"
				pathId="main-first-processor"
				pathColor={<LightPrimary id="main-first-processor" />}
			/>
		</>
	);
};
