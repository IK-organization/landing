import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import { HeartIcon } from "@/shared/ui/icons/heart-icon";
import { WhiteGradient } from "@/shared/ui/icons/white-gradient";
import { cn } from "@/styles/classname";
import Link from "next/link";

export const MainSectionContent = () => {
	return (
		<div className="w-176 relative flex justify-center">
			<HeartIcon className="w-full" pathId="main-heart" pathColor={<WhiteGradient id="main-heart" />} />

			<div className="absolute flex flex-col gap-9 items-center px-8 top-28">
				<div className="space-y-6 text-center">
					<p
						className={cn(
							"text-2xl/6 font-bold  text-light ",
							"xs:text-4xl",
							"sm:text-5xl ",
							"xl:text-6xl",
						)}
					>
						Turn health data into clarity
					</p>

					<p className={cn("text-sm/4 text-light", " xs:text-base", "sm:text-xl")}>
						A structured way to see your health as a whole — not as scattered numbers.
					</p>
				</div>

				<Link href={`${PLATFORM_DOMAIN}/register`}>
					<Button size="lg">Get started</Button>
				</Link>
			</div>
		</div>
	);

	// return (
	// 	<div className={cn("w-60 flex flex-col items-center", "xs:w-72", "sm:w-96", "xl:w-140", "xl:w-xl")}>
	// 		<p
	// 			className={cn(
	// 				"text-2xl/6 font-bold mb-3 text-light text-center",
	// 				"xs:text-4xl",
	// 				"sm:text-5xl sm:mb-6",
	// 				"xl:text-6xl",
	// 			)}
	// 		>
	// 			Turn health data into clarity
	// 		</p>

	// 		<p className={cn("text-sm/4 mb-3 text-light text-center", "xs:mb-4 xs:text-base", "sm:text-xl sm:mb-9")}>
	// 			A structured way to see your health as a whole — not as scattered numbers.
	// 		</p>

	// 		<Link href={`${PLATFORM_DOMAIN}/register`}>
	// 			<Button size="lg">Get started</Button>
	// 		</Link>
	// 	</div>
	// );
};
