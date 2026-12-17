"use client";

import { SUPPORT_EMAIL } from "@/shared/constants/env";
import { MAX_SUPPORT_MESSAGE_LENGTH, SUPPORT_TOPICS } from "@/shared/constants/support";
import { MAX_EMAIL_LENGTH } from "@/shared/constants/validation";
import { Button } from "@/shared/ui/button/button";
import { Input } from "@/shared/ui/input/input";
import { Select } from "@/shared/ui/select/select";
import { Textarea } from "@/shared/ui/textarea/textarea";
import { cn } from "@/styles/classname";
import { useTranslations } from "next-intl";
import { useId } from "react";
import { useSupportRequest } from "../../model/use-support-request";

export const SupportForm = () => {
	const t = useTranslations("sections.support.contact.form");

	const emailId = useId();
	const emailErrorId = useId();
	const topicId = useId();
	const messageId = useId();
	const messageErrorId = useId();
	const statusId = useId();

	const {
		email,
		topic,
		message,
		submittedEmail,
		status,
		errors,
		onEmailChange,
		onTopicChange,
		onMessageChange,
		onSubmit,
	} = useSupportRequest();

	const isSending = status === "sending";

	const supportLink = (chunks: React.ReactNode) => (
		<a className="font-semibold text-primary underline" href={`mailto:${SUPPORT_EMAIL}`}>
			{chunks}
		</a>
	);

	return (
		<form
			className="space-y-4"
			noValidate
			onSubmit={(event) => {
				event.preventDefault();

				onSubmit();
			}}
		>
			<div className="space-y-2">
				<label className="block font-semibold text-dark" htmlFor={emailId}>
					{t("email.label")}
				</label>

				<Input
					id={emailId}
					name="email"
					type="email"
					inputMode="email"
					autoComplete="email"
					autoCapitalize="none"
					spellCheck={false}
					required
					maxLength={MAX_EMAIL_LENGTH}
					placeholder={t("email.placeholder")}
					value={email}
					disabled={isSending}
					isError={Boolean(errors.email)}
					aria-describedby={errors.email ? emailErrorId : undefined}
					onChange={(event) => onEmailChange(event.target.value)}
				/>

				{errors.email && (
					<p className="text-sm text-destructive" id={emailErrorId}>
						{t(`errors.${errors.email}`)}
					</p>
				)}
			</div>

			<div className="space-y-2">
				<label className="block font-semibold text-dark" htmlFor={topicId}>
					{t("topic.label")}
				</label>

				<Select
					id={topicId}
					name="topic"
					value={topic}
					disabled={isSending}
					onChange={(event) => onTopicChange(event.target.value)}
				>
					{SUPPORT_TOPICS.map((item) => (
						<option key={item} value={item}>
							{t(`topic.options.${item}`)}
						</option>
					))}
				</Select>
			</div>

			<div className="space-y-2">
				<label className="block font-semibold text-dark" htmlFor={messageId}>
					{t("message.label")}
				</label>

				<Textarea
					id={messageId}
					name="message"
					required
					rows={6}
					maxLength={MAX_SUPPORT_MESSAGE_LENGTH}
					placeholder={t("message.placeholder")}
					value={message}
					disabled={isSending}
					isError={Boolean(errors.message)}
					aria-describedby={errors.message ? messageErrorId : undefined}
					onChange={(event) => onMessageChange(event.target.value)}
				/>

				{errors.message && (
					<p className="text-sm text-destructive" id={messageErrorId}>
						{t(`errors.${errors.message}`)}
					</p>
				)}
			</div>

			<Button className={cn("h-10 w-full", "sm:h-12 sm:w-auto")} type="submit" isLoading={isSending}>
				{t("submit")}
			</Button>

			<div aria-live="polite" id={statusId}>
				{status === "success" && (
					<p className="text-sm font-semibold text-success" role="status">
						{t.rich("success", {
							email: submittedEmail,
							strong: (chunks) => <strong className="break-all">{chunks}</strong>,
						})}
					</p>
				)}

				{status === "failed" && (
					<p className="text-sm text-destructive" role="alert">
						{SUPPORT_EMAIL
							? t.rich("errors.generic", { email: SUPPORT_EMAIL, link: supportLink })
							: t("errors.genericWithoutContact")}
					</p>
				)}
			</div>
		</form>
	);
};
