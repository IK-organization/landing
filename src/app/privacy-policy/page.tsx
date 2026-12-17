import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { CookieBanner } from "@/sections/cookie-banner";
import { getLegalDocumentMetadata, LegalDocumentSection } from "@/sections/legal-document";
import { cn } from "@/styles/classname";

export const generateMetadata = () => getLegalDocumentMetadata("privacyPolicy");

const PrivacyPolicy = () => {
	return (
		<div className={cn("flex min-h-screen flex-col gap-5", "sm:gap-6")}>
			<Header />

			<main className="flex-1">
				<LegalDocumentSection documentKey="privacyPolicy" />
			</main>

			<Footer />

			<CookieBanner />
		</div>
	);
};

export default PrivacyPolicy;
