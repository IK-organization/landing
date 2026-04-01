import { PLATFORM_DOMAIN } from "@/constants/links";
import { Button } from "@/shared/button/button";
import Link from "next/link";

export const MainSectionContent = () => {
	return (
		<div className="w-xl flex flex-col items-center">
			<p className="text-6xl font-bold mb-6 text-light text-center">Turn health data into clarity</p>

			<p className="text-xl mb-9 text-light text-center">
				A structured way to see your health as a whole — not as scattered numbers.
			</p>

			<Link href={`${PLATFORM_DOMAIN}/register`}>
				<Button size="lg">Get started</Button>
			</Link>
		</div>
	);
};
