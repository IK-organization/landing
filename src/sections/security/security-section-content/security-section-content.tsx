import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { PrimaryGradient } from "@/shared/ui/icons/primary-gradient";

export const SecuritySectionContent = () => {
	return (
		<div className="w-xl relative flex justify-center">
			<HeartIcon
				className="w-full h-auto"
				pathId="security-heart"
				pathColor={<PrimaryGradient id="security-heart" />}
			/>

			<div className="space-y-6 max-w-md text-center absolute top-28 p-2">
				<p className="text-4xl font-bold text-dark">Your health data is private by default</p>
				<p className="text-xl font-semibold text-dark">
					Only you can access your personal health information. We don’t share, sell, or expose your data —
					ever.
				</p>
			</div>
		</div>
	);
};
