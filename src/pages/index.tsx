import { Header } from "@/layout/header/header";
import { cn } from "@/styles/classname";

const Home = () => {
	return (
		<div className={cn("px-4 py-5", "xs:px-6 xs:py-6", "sm:px-9", "md:px-12", "lg:px-16", "xl:px-24")}>
			<Header />
		</div>
	);
};

export default Home;
