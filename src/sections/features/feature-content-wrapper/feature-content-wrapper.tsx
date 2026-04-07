import { USER } from "@/shared/constants/user";
import { Logo } from "@/shared/ui/logo/logo";

export const FeatureContentWrapper = ({ children }: React.PropsWithChildren) => {
	return (
		<div className="w-full p-4 bg-light space-y-8">
			<div className="flex items-center justify-between">
				<Logo className="size-12" />

				<div className="flex items-center justify-center gap-1">
					<div className="size-10 bg-dark rounded-full flex items-center justify-center">
						<p className="text-xl">{USER.icon}</p>
					</div>

					<div>
						<p className="text-sm/4 text-dark">Welcome,</p>
						<p className="text-sm/4 text-dark">
							{USER.firstName} {USER.lastName} ✋
						</p>
					</div>
				</div>

				<div className="size-12 rounded-full bg-secondary-gradient flex items-center flex-col gap-0.75 justify-center">
					<span className="h-0.5 bg-primary w-5" />
					<span className="h-0.5 bg-primary w-5" />
					<span className="h-0.5 bg-primary w-5" />
				</div>
			</div>

			{children}
		</div>
	);
};
