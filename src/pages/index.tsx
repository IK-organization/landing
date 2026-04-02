import { Header } from "@/layout/header/header";
import { FeaturesSection } from "@/sections/features/features-section";
import { HealthIndexSection } from "@/sections/health-index/health-index.section";
import { MainSection } from "@/sections/main/main-section";
import { ProblemsSection } from "@/sections/problems/problems-section";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen space-y-12">
			<Header />

			<MainSection />
			<ProblemsSection />
			<FeaturesSection />
			<HealthIndexSection />
		</div>
	);
};

export default Home;
