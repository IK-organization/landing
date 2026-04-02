import { Header } from "@/layout/header/header";
import { FeaturesSection } from "@/sections/features/features-section";
import { MainSection } from "@/sections/main/main-section";
import { ProblemsSection } from "@/sections/problems/problems-section";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen">
			<Header />

			<MainSection />
			<ProblemsSection />
			<FeaturesSection />
		</div>
	);
};

export default Home;
