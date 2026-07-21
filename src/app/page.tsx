import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { ContactFormSection } from "@/sections/contact-form";
import { CookieBanner } from "@/sections/cookie-banner";
import { FaqSection } from "@/sections/faq";
import { FeaturesSection } from "@/sections/features";
import { HealthIndexSection } from "@/sections/health-index";
import { MainSection } from "@/sections/main";
import { ProblemsSection } from "@/sections/problems";
import { SecuritySection } from "@/sections/security";
import { cn } from "@/styles/classname";

const Home = () => {
	return (
		<div className={cn("space-y-5", "sm:space-y-6")}>
			<Header />

			<div className={cn("space-y-10", "sm:space-y-14", "lg:space-y-24")}>
				<MainSection />
				<ProblemsSection />
				<FeaturesSection />
				<HealthIndexSection />
				<FaqSection />
				<SecuritySection />

				<ContactFormSection />

				{/* <GetStartedSection /> */}
			</div>

			<Footer />

			<CookieBanner />
		</div>
	);
};

export default Home;

//
