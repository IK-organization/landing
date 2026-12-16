"use client";

import { useState } from "react";
import { Button } from "../button/button";
import { LanguageSelectModalProps, LanguageSelectProps, LanguagesListProps } from "./language-select.props";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { cn } from "@/styles/classname";
import { LANGUAGES } from "@/shared/constants/localization";
import { saveLocaleCookie } from "@/shared/utils/localization.utils";
import { LanguagesSelectItem } from "../language-select-item/language-select-item";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { XIcon } from "lucide-react";

export const LanguageSelect = (props: LanguageSelectProps) => {
	const [isOpen, setIsOpen] = useState(false);

	const locale = useLocale();

	const language = LANGUAGES.find((language) => language.code === locale) ?? LANGUAGES[0];

	return (
		<>
			<Button {...props} variant="outline" onClick={() => setIsOpen(true)}>
				<p className="whitespace-nowrap">{`${language.icon} ${language.title}`}</p>
			</Button>

			{isOpen && <LanguageSelectModal close={() => setIsOpen(false)} />}
		</>
	);
};

const LanguageSelectModal = ({ close }: LanguageSelectModalProps) => {
	const t = useTranslations("layout.header");

	return createPortal(
		<motion.div
			className="fixed top-0 left-0 z-100000 flex h-screen w-screen items-center justify-center bg-black/50"
			initial="hidden"
			animate="visible"
			exit="hidden"
			variants={{
				hidden: {
					opacity: 0,
				},
				visible: {
					opacity: 1,
				},
			}}
			transition={{
				duration: 0.2,
			}}
			onClick={close}
		>
			<div
				className={cn(
					"bg-light relative flex max-h-[80vh] w-2xs flex-col gap-6 rounded-3xl px-3 py-6",
					"sm:w-md sm:px-6",
					"md:w-2xl",
				)}
				onMouseDown={(event) => event.stopPropagation()}
			>
				<button
					className={cn(
						"bg-secondary-gradient flex cursor-pointer items-center justify-center rounded-full transition-all hover:opacity-70 absolute top-3 right-3 size-5",
						"rtl:right-auto rtl:left-3",
					)}
					onClick={close}
				>
					<XIcon className="size-4" />
				</button>

				<p className="text-dark text-center text-2xl font-bold">{t("actions.languages")}</p>

				<LanguagesList close={close} />
			</div>
		</motion.div>,
		document.body,
	);
};

const LanguagesList = ({ close }: LanguagesListProps) => {
	const router = useRouter();
	const locale = useLocale();

	const changeLanguage = (locale: string) => {
		saveLocaleCookie(locale);

		router.refresh();

		close();
	};

	return (
		<div
			className={cn(
				"grid max-h-full min-h-0 grid-cols-1 gap-x-3 gap-y-6 overflow-y-auto",
				"sm:grid-cols-2",
				"md:grid-cols-3",
			)}
		>
			{LANGUAGES.map((language) => (
				<LanguagesSelectItem
					{...language}
					isSelected={language.code === locale}
					onClick={() => changeLanguage(language.code)}
					key={language.code}
				/>
			))}
		</div>
	);
};
