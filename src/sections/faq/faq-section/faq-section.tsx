import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { FAQ_LIST } from "../faq.config";
import { FaqItem } from "../faq-item/faq-item";
import { FaqBackground } from "../faq-background/faq-background";
import { cn } from "@/styles/classname";

export const FaqSection = () => {
	return (
		<ContentWrapper className={cn("flex flex-col gap-6 items-center justify-center relative", "sm:gap-8")} id="faq">
			<p className={cn("text-2xl font-bold", "xl:text-4xl")}>FAQ</p>

			<div className={cn("space-y-3 w-full", "xs:max-w-sm", "sm:max-w-xl", "lg:max-w-3xl lg:space-y-4")}>
				{FAQ_LIST.map((item, index) => (
					<FaqItem {...item} key={index} />
				))}
			</div>

			<FaqBackground />
		</ContentWrapper>
	);
};
