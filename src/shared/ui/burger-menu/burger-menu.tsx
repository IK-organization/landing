"use client";

import { useEffect, useRef, useState } from "react";
import { BurgerMenuContentProps, BurgerMenuTriggerProps } from "./burger-menu.props";
import { cn } from "@/styles/classname";
import { NAV_LINKS } from "@/shared/constants/layout";
import { Link } from "../link/link";
import { Button } from "../button/button";
import NextLink from "next/link";
import { PLATFORM_DOMAIN } from "@/shared/constants/links";
import { useTranslations } from "next-intl";
import { LanguageSelect } from "../language-select/language-select";

export const BurgerMenu = () => {
	const [isOpen, setIsOpen] = useState(false);

	const menuRef = useRef<HTMLDivElement>(null);

	const handleMouseDown = (event: globalThis.MouseEvent) => {
		if (menuRef.current?.contains(event.target as Node)) {
			return;
		}

		toggleOpen(false);
	};

	const toggleOpen = (isOpen: boolean) => {
		setIsOpen(isOpen);

		document.body.style.overflow = isOpen ? "hidden" : "";
	};

	useEffect(() => {
		document.addEventListener("mousedown", handleMouseDown);

		return () => {
			document.removeEventListener("mousedown", handleMouseDown);
		};
	}, []);

	return (
		<>
			<div className={cn("relative", "xl:hidden")} ref={menuRef}>
				<BurgerMenuTrigger isOpen={isOpen} onClick={() => toggleOpen(!isOpen)} />

				<BurgerMenuContent
					className={cn("absolute right-0", "rtl:left-0 rtl:right-auto")}
					isOpen={isOpen}
					close={() => toggleOpen(false)}
				/>
			</div>

			{isOpen && <BurgerMenuBlur />}
		</>
	);
};

const BurgerMenuTrigger = ({ isOpen, className, ...props }: BurgerMenuTriggerProps) => {
	return (
		<div
			{...props}
			className={cn("size-9 bg-secondary-gradient relative rounded-full flex justify-center", className)}
		>
			<div
				className={cn("absolute bg-primary w-3.5 h-px top-3.5 transition-all", {
					["rotate-45 top-4.5"]: isOpen,
				})}
			/>

			<div
				className={cn("absolute bg-primary w-3.5 h-px top-4.5 transition-all", {
					["opacity-0"]: isOpen,
				})}
			/>

			<div
				className={cn("absolute bg-primary w-3.5 h-px top-5.5 transition-all", {
					["-rotate-45 top-4.5"]: isOpen,
				})}
			/>
		</div>
	);
};

const BurgerMenuContent = ({ isOpen, className, close, ...props }: BurgerMenuContentProps) => {
	const contentRef = useRef<HTMLDivElement>(null);

	const t = useTranslations("layout.header");

	return (
		<div
			{...props}
			className={cn(
				"px-1 py-2 bg-light rounded-xl shadow-sm space-y-0.5 min-w-40 top-10 opacity-0 pointer-events-none transition-all z-3",
				className,
				{
					["opacity-100 pointer-events-auto"]: isOpen,
				},
			)}
			ref={contentRef}
		>
			<div className={cn("space-y-1", "xs:hidden")} onClick={close}>
				<LanguageSelect className="w-full" />

				<NextLink className="block" href={`${PLATFORM_DOMAIN}/register`}>
					<Button className="w-full" variant="outline">
						<p className="whitespace-nowrap">{t("actions.tryFree")}</p>
					</Button>
				</NextLink>
			</div>

			{NAV_LINKS.map((link) => (
				<div className="px-2" key={link.href}>
					<Link className="text-sm" href={link.href} onClick={close}>
						{t(`nav.${link.labelKey}`)}
					</Link>
				</div>
			))}
		</div>
	);
};

const BurgerMenuBlur = () => {
	return <div className="fixed w-full h-full top-0 left-0 bg-[rgba(0,0,0,0.3)] z-2" />;
};
