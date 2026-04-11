"use client";

import { USER } from "@/shared/constants/user";
import { Logo } from "@/shared/ui/logo/logo";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";

export const FeatureContentWrapper = ({ children }: React.PropsWithChildren) => {
	const t = useTranslations();

	return (
		<div
			className={cn(
				"p-4 w-full bg-light space-y-8 [zoom:0.33]",
				"xs:[zoom:0.5]",
				"sm:[zoom:0.625]",
				"lg:[zoom:0.75]",
				"xl:[zoom:1]",
			)}
		>
			<div className="flex items-center justify-between">
				<Logo className="size-12" />

				<div className="flex items-center justify-center gap-1">
					<div className="size-10 bg-dark rounded-full flex items-center justify-center">
						<p className="text-xl">{USER.icon}</p>
					</div>

					<div>
						<p className="text-sm/4 text-dark">{t("user.welcome")}</p>
						<p className="text-sm/4 text-dark">
							{t(USER.firstName)} {t(USER.lastName)} ✋
						</p>
					</div>
				</div>

				<div className="size-12 rounded-full bg-secondary-gradient flex items-center flex-col gap-1 justify-center">
					<span className="h-0.5 bg-primary w-5" />
					<span className="h-0.5 bg-primary w-5" />
					<span className="h-0.5 bg-primary w-5" />
				</div>
			</div>

			{children}
		</div>
	);
};
