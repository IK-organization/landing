import { FeatureInfoCardProps } from "./feature-info-card.props";

export const FeatureInfoCard = ({ title, text, icon: Icon }: FeatureInfoCardProps) => {
	return (
		<div className="p-3 bg-secondary-gradient rounded-2xl space-y-4">
			<div className="size-8 flex items-center justify-center rounded-full bg-primary">
				<Icon className="size-4 text-light" />
			</div>

			<div className="space-y-5">
				<p className="font-bold">{title}</p>

				<p className="font-sm font-medium">{text}</p>
			</div>
		</div>
	);
};
