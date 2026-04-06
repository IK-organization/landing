import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { Button } from "@/shared/ui/button/button";
import Link from "next/link";

export const GetStartedSectionContent = () => {
	return (
		<div className="flex flex-col gap-9 items-center">
			<div className="text-center space-y-3">
				<p className="font-bold text-6xl text-light">Ready to get started?</p>
				<p className="text-xl text-light">Create your account and see your health as a whole.</p>
			</div>

			<Link href={`${PLATFORM_DOMAIN}/register`}>
				<Button size="lg">Get started</Button>
			</Link>
		</div>
	);
};
