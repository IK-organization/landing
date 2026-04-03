import { Header } from "@/layout/header/header";
import { FaqSection } from "@/sections/faq";
import { FeaturesSection } from "@/sections/features";
import { HealthIndexSection } from "@/sections/health-index";
import { MainSection } from "@/sections/main";
import { ProblemsSection } from "@/sections/problems";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen space-y-12">
			<Header />

			<MainSection />
			<ProblemsSection />
			<FeaturesSection />
			<HealthIndexSection />
			<FaqSection />
		</div>
	);
};

export default Home;
