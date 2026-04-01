import { Header } from "@/layout/header/header";
import { MainSection } from "@/sections/main/main-section";
import { ProblemsSection } from "@/sections/problems/problems-section";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen">
			<Header />

			<MainSection />
			<ProblemsSection />
		</div>
	);
};

export default Home;
