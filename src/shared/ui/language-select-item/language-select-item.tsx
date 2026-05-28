import { CheckIcon } from "lucide-react";
import { LanguagesSelectItemProps } from "./language-select-item.props";
import { cn } from "@/styles/classname";

export const LanguagesSelectItem = (props: LanguagesSelectItemProps) => {
	const { title, code, icon, isSelected, className, ...rest } = props;

	return (
		<div
			className={cn(
				"flex h-14 w-full cursor-pointer items-center justify-between rounded-lg p-2 hover:bg-secondary-gradient",
				className,
			)}
			{...rest}
		>
			<div className="flex items-center gap-2">
				<p className="text-3xl">{icon}</p>

				<div>
					<p className="text-dark text-xl font-bold" translate="no">
						{title}
					</p>
					<p className="text-gray text-sm" translate="no">
						{code}
					</p>
				</div>
			</div>

			{isSelected && <CheckIcon className="size-5" />}
		</div>
	);
};
