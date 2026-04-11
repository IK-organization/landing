import { Inter, Noto_Sans_Arabic } from "next/font/google";

export const inter = Inter({
	subsets: ["latin", "cyrillic"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
});

export const arabic = Noto_Sans_Arabic({
	subsets: ["arabic"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-arabic",
});
