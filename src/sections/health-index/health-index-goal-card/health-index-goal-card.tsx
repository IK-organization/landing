import { USER_GOAL } from "@/shared/constants/user";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";
import { PencilIcon, Trash2Icon } from "lucide-react";

export const HealthIndexGoalCard = () => {
	return (
		<div className="relative rounded-3xl bg-main-gradient p-4 flex flex-col justify-between gap-2">
			<div className="flex items-center justify-between">
				<p className="text-light text-3xl">{USER_GOAL.title}</p>

				<div className="flex items-center gap-2 cursor-pointer">
					<Trash2Icon className="text-light size-6" />
					<PencilIcon className="text-light size-6" />
				</div>
			</div>

			<ProgressChart progress={USER_GOAL.progress} />

			<div className="flex items-center gap-1">
				<div className="px-5 py-1 rounded-full bg-success">
					<p className="text-light">{new Date().getFullYear()}</p>
				</div>

				<div className="px-5 py-1 rounded-full bg-success">
					<p className="text-light">Important</p>
				</div>
			</div>
		</div>
	);
};
