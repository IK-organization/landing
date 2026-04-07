import { LINKS } from "@/shared/constants/layout";
import { Button } from "@/shared/ui/button/button";
import { Link } from "@/shared/ui/link/link";
import { Logo } from "@/shared/ui/logo/logo";
import { cn } from "@/styles/classname";
import { BurgerMenu } from "@/shared/ui/burger-menu/burger-menu";
import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import NextLink from "next/link";
import { PLATFORM_DOMAIN } from "@/shared/constants/links";

export const Header = () => {
	return (
		<ContentWrapper
			className={cn(
				"items-center justify-between flex py-5",
				"xs:py-6",
				"sm:grid sm:grid-cols-[1fr_auto_auto] sm:gap-6",
				"xl:grid-cols-[1fr_auto_1fr]",
			)}
		>
			<Logo className="w-16" />

			<div className={cn("items-center gap-6 hidden", "xl:flex")}>
				{LINKS.map((link) => (
					<Link href={link.href} key={link.href}>
						{link.label}
					</Link>
				))}
			</div>

			<div className={cn(" justify-end hidden", "xs:flex")}>
				<div className="flex items-center gap-2">
					<NextLink href={`${PLATFORM_DOMAIN}/login`}>
						<Button>Sign in</Button>
					</NextLink>

					<NextLink href={`${PLATFORM_DOMAIN}/register`}>
						<Button variant="outline">Try for free</Button>
					</NextLink>
				</div>
			</div>

			<BurgerMenu />
		</ContentWrapper>
	);
};
