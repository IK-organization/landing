"use client";

import { Button } from "@/shared/ui/button/button";
import { Input } from "@/shared/ui/input/input";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { useSubmitContact } from "../../model/useSubmitContact";

export const ContactForm = () => {
	const t = useTranslations();

	const {
		fields: { firstName, lastName, email },

		isLoading,
		isSubmitted,

		onFirstNameChange,
		onLastNameChange,
		onEmailChange,

		onSubmit,
	} = useSubmitContact();

	return (
		<div className={cn("flex flex-col gap-6 items-center w-full max-w-2xl", "lg:gap-9")}>
			<p className={cn("font-bold text-center text-light text-2xl", "xs:text-4xl", "sm:text-5xl", "lg:text-6xl")}>
				{t("sections.contactForm.title")}
			</p>

			<div className={cn("flex flex-col gap-3 w-full", "sm:gap-4")}>
				<div className={cn("flex flex-col gap-3 w-full", "sm:flex-row sm:gap-4")}>
					<Input
						placeholder={t("sections.contactForm.fields.firstName")}
						value={firstName.value}
						isError={firstName.isError}
						onChange={(event) => onFirstNameChange(event.target.value)}
					/>

					<Input
						placeholder={t("sections.contactForm.fields.lastName")}
						hint={t("sections.contactForm.fields.optional")}
						value={lastName.value}
						isError={lastName.isError}
						onChange={(event) => onLastNameChange(event.target.value)}
					/>
				</div>

				<Input
					type="email"
					placeholder={t("sections.contactForm.fields.email")}
					value={email.value}
					isError={email.isError}
					onChange={(event) => onEmailChange(event.target.value)}
				/>
			</div>

			<Button type="button" size="md" isLoading={isLoading} onClick={onSubmit}>
				{isSubmitted ? t("sections.contactForm.actions.submitted") : t("sections.contactForm.actions.submit")}
			</Button>
		</div>
	);
};
