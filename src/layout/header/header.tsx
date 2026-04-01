import { LINKS } from "@/constants/layout";
import { Button } from "@/shared/button/button";
import { Link } from "@/shared/link/link";
import { Logo } from "@/shared/logo/logo";
import { cn } from "@/styles/classname";
import { BurgerMenu } from "@/shared/burger-menu/burger-menu";
import { ContentWrapper } from "@/shared/content-wrapper/content-wrapper";

export const Header = () => {
	return (
		<ContentWrapper
			className={cn(
				"items-center justify-between flex",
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
					<Button>Sign in</Button>
					<Button variant="outline">Try for free</Button>
				</div>
			</div>

			<BurgerMenu />
		</ContentWrapper>
	);
};
