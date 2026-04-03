import { ContentWrapper } from "@/shared/ui/content-wrapper/content-wrapper";
import { FAQ_LIST } from "../faq.config";
import { FaqItem } from "../faq-item/faq-item";
import { FaqBackground } from "../faq-background/faq-background";

export const FaqSection = () => {
	return (
		<ContentWrapper className="flex flex-col gap-8 items-center justify-center relative">
			<p className="text-4xl font-bold">FAQ</p>

			<div className="space-y-4 w-3xl">
				{FAQ_LIST.map((item, index) => (
					<FaqItem {...item} key={index} />
				))}
			</div>

			<FaqBackground />
		</ContentWrapper>
	);
};
