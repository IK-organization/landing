import { USER_GOAL } from "@/shared/constants/user";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";
import { cn } from "@/styles/classname";
import { PencilIcon, Trash2Icon } from "lucide-react";

export const HealthIndexGoalCard = () => {
	return (
		<div className={cn("relative rounded-3xl bg-main-gradient p-3 flex flex-col justify-between gap-2", "sm:p-4")}>
			<div className="flex items-center justify-between">
				<p className={cn("text-light text-xl", "sm:text-3xl")}>{USER_GOAL.title}</p>

				<div className="flex items-center gap-2 cursor-pointer">
					<Trash2Icon className={cn("text-light size-4", "sm:size-6")} />
					<PencilIcon className={cn("text-light size-4", "sm:size-6")} />
				</div>
			</div>

			<ProgressChart
				className={cn("size-28", "sm:size-48")}
				progress={USER_GOAL.progress}
				label={() => (
					<p className={cn("text-4xl font-bold text-light absolute", "sm:text-6xl")}>{USER_GOAL.progress}</p>
				)}
			/>

			<div className="flex items-center gap-1">
				<div className={cn("px-3 py-0.5 rounded-full bg-success", "sm:px-5 sm:py-1")}>
					<p className={cn("text-light text-sm", "xl:text-base")}>{new Date().getFullYear()}</p>
				</div>

				<div className={cn("px-3 py-0.5 rounded-full bg-warning", "sm:px-5 sm:py-1")}>
					<p className={cn("text-light text-sm", "xl:text-base")}>Important</p>
				</div>
			</div>
		</div>
	);
};
