import { inter, arabic } from "@/styles/fonts";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import "@/styles/globals.css";
import { cn } from "@/styles/classname";
import { MetaPixel } from "@/shared/ui/meta-pixel/meta-pixel";

export const generateMetadata = async (): Promise<Metadata> => {
	const t = await getTranslations("metadata");

	return {
		metadataBase: new URL("https://theik.org"),
		title: {
			default: t("title"),
			template: "%s | IK",
		},
		description: t("description"),
		alternates: {
			canonical: "/",
		},
		openGraph: {
			title: t("title"),
			description: t("openGraph.description"),
			url: "https://theik.org",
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
			description: t("openGraph.description"),
			images: ["/og.png"],
		},
		robots: {
			index: true,
			follow: true,
		},
	};
};

const RootLayout = async ({ children }: React.PropsWithChildren) => {
	const locale = await getLocale();

	return (
		<html className={cn(inter.variable, arabic.variable)} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
			<body>
				<NextIntlClientProvider>{children}</NextIntlClientProvider>

				<MetaPixel />

				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "SoftwareApplication",
							name: "IK",
							url: "https://theik.org",
							applicationCategory: "HealthApplication",
							operatingSystem: "Web",
							description: "AI-powered platform for tracking health and generating insights",
							offers: {
								"@type": "Offer",
								price: "15",
								priceCurrency: "USD",
							},
						}),
					}}
				/>
			</body>
		</html>
	);
};

export default RootLayout;
