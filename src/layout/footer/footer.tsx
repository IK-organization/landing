import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { Logo } from "@/shared/ui/logo/logo";
import { cn } from "@/styles/classname";

export const Footer = () => {
	return (
		<ContentWrapper
			className={cn("flex items-center flex-col-reverse gap-6 pb-5", "xs:pb-6", "sm:flex-row sm:justify-between")}
		>
			<p className="text-sm text-dark">©{new Date().getFullYear()} IK. All rights reserved.</p>

			<Logo />
		</ContentWrapper>
	);
};
