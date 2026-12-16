import { Footer } from "@/layout/footer/footer";
import { Header } from "@/layout/header/header";
import { CookieBanner } from "@/sections/cookie-banner";
import { AccountDeletionSection } from "@/sections/account-deletion";
import { DELETE_ACCOUNT_PATH, SITE_URL } from "@/shared/constants/links";
import { cn } from "@/styles/classname";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("metadata.deleteAccount");

	return {
		title: t("title"),
		description: t("description"),
		alternates: {
			canonical: DELETE_ACCOUNT_PATH,
		},
		openGraph: {
			title: t("title"),
			description: t("description"),
			url: `${SITE_URL}${DELETE_ACCOUNT_PATH}`,
			siteName: "IK",
			type: "website",
			images: [
				{
					url: "/og.png",
					width: 1200,
					height: 630,
					alt: t("title"),
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title: t("title"),
			description: t("description"),
			images: ["/og.png"],
		},
	};
};

const DeleteAccount = () => {
	return (
		<div className={cn("flex min-h-screen flex-col gap-5", "sm:gap-6")}>
			<Header />

			<main className="flex-1">
				<AccountDeletionSection />
			</main>

			<Footer />

			<CookieBanner />
		</div>
	);
};

export default DeleteAccount;
