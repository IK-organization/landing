import { LINKS } from "@/constants/layout";
import { Header } from "@/layout/header/header";
import { Button } from "@/shared/button/button";
import { Link } from "@/shared/link/link";

const Home = () => {
	return (
		<div className="px-24 py-6 flex items-center justify-between">
			<div className="w-3/10">
				<Header />
			</div>

			<div className="flex items-center gap-6">
				{LINKS.map((link) => (
					<Link href={link.href} key={link.href}>
						{link.label}
					</Link>
				))}
			</div>

			<div className="w-3/10 flex items-center justify-end">
				<div className="flex items-center gap-2">
					<Button>Sign in</Button>
					<Button variant="outline">Try for free</Button>
				</div>
			</div>
		</div>
	);
};

export default Home;
