import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import { Logo } from "@/shared/ui/logo/logo";
import { ProgressChart } from "@/shared/ui/progress-chart/progress-chart";
import { ProgressLabel } from "@/shared/ui/progress-label/progress-label";
import Link from "next/link";
import { FeatureContentWrapper } from "../feature-content-wrapper/feature-content-wrapper";
import { HEALTH_INDEX, HEALTH_INDEX_LABEL } from "@/shared/constants/user";

export const FeatureDashboardContent = () => {
	return (
		<FeatureContentWrapper>
			<div className="bg-main-gradient flex flex-col items-center py-6 rounded-3xl space-y-10">
				<div className="flex flex-col gap-4 items-center">
					<p className="font-bold text-light text-xl">Your health index</p>

					<ProgressLabel {...HEALTH_INDEX_LABEL} />
				</div>

				<ProgressChart
					progress={HEALTH_INDEX}
					label={() => <p className="text-6xl font-bold text-light absolute">{HEALTH_INDEX}</p>}
				/>

				<Link href={`${PLATFORM_DOMAIN}/register`}>
					<Button size="md" variant="secondary">
						Reports
					</Button>
				</Link>
			</div>
		</FeatureContentWrapper>
	);
};
