import { ProblemItem as ProblemItemType } from "./problems.types";

export const ProblemItem = ({ title, subtitle, content }: ProblemItemType) => {
	return (
		<div className="bg-main-gradient p-8 text-center rounded-3xl">
			<p className="text-light font-bold text-3xl mb-6">{title}</p>
			<p className="text-light font-semibold text-xl mb-3">{subtitle}</p>
			<p className="text-light  text-xl ">{content}</p>
		</div>
	);
};
