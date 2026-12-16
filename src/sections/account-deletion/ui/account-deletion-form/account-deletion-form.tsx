"use client";

import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { MAX_EMAIL_LENGTH } from "@/shared/constants/validation";
import { Button } from "@/shared/ui/button/button";
import { Input } from "@/shared/ui/input/input";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { useAccountDeletionRequest } from "../../model/use-account-deletion-request";

export const AccountDeletionForm = () => {
	const t = useTranslations("sections.accountDeletion.web.form");

	const inputId = useId();
	const messageId = useId();

	const { email, submittedEmail, status, onEmailChange, onSubmit } = useAccountDeletionRequest();

	const isSending = status === "sending";
	const isError = status === "invalidEmail" || status === "failed";

	const supportLink = (chunks: React.ReactNode) => (
		<a className="font-semibold text-primary underline" href={`mailto:${SUPPORT_EMAIL}`}>
			{chunks}
		</a>
	);

	return (
		<form
			className="space-y-3"
			noValidate
			onSubmit={(event) => {
				event.preventDefault();

				onSubmit();
			}}
		>
			<label className="block font-semibold text-dark" htmlFor={inputId}>
				{t("label")}
			</label>

			<div className={cn("flex flex-col gap-3", "sm:flex-row")}>
				<Input
					id={inputId}
					name="email"
					type="email"
					inputMode="email"
					autoComplete="email"
					autoCapitalize="none"
					spellCheck={false}
					required
					maxLength={MAX_EMAIL_LENGTH}
					placeholder={t("placeholder")}
					value={email}
					disabled={isSending}
					isError={status === "invalidEmail"}
					aria-describedby={status === "idle" || isSending ? undefined : messageId}
					onChange={(event) => onEmailChange(event.target.value)}
				/>

				<Button className={cn("h-10 shrink-0", "sm:h-12")} type="submit" isLoading={isSending}>
					{t("submit")}
				</Button>
			</div>

			<div aria-live="polite" id={messageId}>
				{status === "success" && (
					<p className="text-sm font-semibold text-success" role="status">
						{t.rich("success", {
							email: submittedEmail,
							strong: (chunks) => <strong className="break-all">{chunks}</strong>,
						})}
					</p>
				)}

				{isError && (
					<p className="text-sm text-destructive" role="alert">
						{status === "invalidEmail" && t("errors.invalidEmail")}
						{status === "failed" &&
							(SUPPORT_EMAIL
								? t.rich("errors.generic", { email: SUPPORT_EMAIL, link: supportLink })
								: t("errors.genericWithoutContact"))}
					</p>
				)}
			</div>
		</form>
	);
};
