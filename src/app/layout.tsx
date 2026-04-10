import { inter, arabic } from "@/styles/fonts";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import "@/styles/globals.css";
import { cn } from "@/styles/classname";

export const metadata: Metadata = {
	title: "IK App",
};

const RootLayout = async ({ children }: React.PropsWithChildren) => {
	const locale = await getLocale();

	return (
		<html className={cn(inter.variable, arabic.variable)} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
			<body>
				<NextIntlClientProvider>{children}</NextIntlClientProvider>
			</body>
		</html>
	);
};

export default RootLayout;
