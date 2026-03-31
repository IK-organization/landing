import { Button } from "@/shared/button/button";
import { Link } from "@/shared/link/link";
import { Logo } from "@/shared/logo/logo";

const Home = () => {
	return (
		<div>
			<Button size="sm" variant="outline">
				Test
			</Button>

			<Link href="https://google.com">Google</Link>

			<Logo />
		</div>
	);
};

export default Home;
