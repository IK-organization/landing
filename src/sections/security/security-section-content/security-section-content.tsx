import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { PrimaryGradient } from "@/shared/ui/icons/primary-gradient";
import { cn } from "@/styles/classname";

export const SecuritySectionContent = () => {
	return (
		<div className={cn("w-72 relative flex justify-center", "xs:w-104", "sm:w-124", "md:w-xl")}>
			<HeartIcon
				className="w-full h-auto"
				pathId="security-heart"
				pathColor={<PrimaryGradient id="security-heart" />}
				animationDuration={2}
			/>

			<div
				className={cn(
					"space-y-1 max-w-4/5 text-center absolute top-8 px-6",
					"xs:top-16 xs:space-y-3",
					"sm:top-22 sm:space-y-4",
					"md:top-28 md:space-y-6",
				)}
			>
				<p className={cn("text-xl/6 font-bold text-dark", "xs:text-2xl", "sm:text-3xl", "md:text-4xl md:px-0")}>
					Your health data is private by default
				</p>

				<p
					className={cn(
						"text-sm/5 font-semibold text-dark px-5",
						"xs:text-base",
						"sm:text-lg",
						"md:text-xl md:px-0",
					)}
				>
					Only you can access your personal health information. We don’t share, sell, or expose your data —
					ever.
				</p>
			</div>
		</div>
	);
};
