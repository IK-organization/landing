import { cn } from "@/styles/classname";
import { AccountDeletionBlockProps } from "./account-deletion-block.props";

export const AccountDeletionBlock = ({ title, className, children, ...props }: AccountDeletionBlockProps) => {
	return (
		<section
			{...props}
			className={cn("space-y-3 rounded-2xl bg-secondary-gradient px-4 py-4", "sm:px-6 sm:py-5", className)}
		>
			<h2 className={cn("text-lg font-bold text-dark", "lg:text-xl")}>{title}</h2>

			<div className={cn("space-y-3 text-sm text-dark", "lg:text-base")}>{children}</div>
		</section>
	);
};
