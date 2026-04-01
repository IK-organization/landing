import { Header } from "@/layout/header/header";
import { MainSection } from "@/sections/main/main-section";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen">
			<Header />

			<MainSection />
		</div>
	);
};

export default Home;
