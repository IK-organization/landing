import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { cn } from "@/styles/classname";
import { ContactForm } from "../contact-form/contact-form";
import { ContactFormBackground } from "../contact-form-background/contact-form-background";

export const ContactFormSection = () => {
	return (
		<ContentWrapper className={cn("relative flex items-center justify-center py-12", "xl:py-28")} id="contact">
			<ContactForm />

			<ContactFormBackground />
		</ContentWrapper>
	);
};
