import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { Logo } from "@/shared/ui/logo/logo";

export const Footer = () => {
	return (
		<ContentWrapper className="flex items-center justify-between">
			<p className="text-sm text-dark">©{new Date().getFullYear()} IK. All rights reserved.</p>

			<Logo />
		</ContentWrapper>
	);
};
