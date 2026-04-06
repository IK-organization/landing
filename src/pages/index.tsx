import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { FaqSection } from "@/sections/faq";
import { FeaturesSection } from "@/sections/features";
import { GetStartedSection } from "@/sections/get-started";
import { HealthIndexSection } from "@/sections/health-index";
import { MainSection } from "@/sections/main";
import { ProblemsSection } from "@/sections/problems";
import { SecuritySection } from "@/sections/security";

const Home = () => {
	return (
		<div className="overflow-x-hidden max-w-screen">
			<Header />

			<MainSection />
			<ProblemsSection />
			<FeaturesSection />
			<HealthIndexSection />
			<FaqSection />
			<SecuritySection />
			<GetStartedSection />

			<Footer />
		</div>
	);
};

export default Home;
