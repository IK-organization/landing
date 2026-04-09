"use client";

import { useState } from "react";
import { FaqItem as FaqItemType } from "../faq.types";
import { ChevronDownIcon } from "lucide-react";
import { cn } from "@/styles/classname";

export const FaqItem = ({ question, answer }: FaqItemType) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<div
			className={cn("px-4 py-3 w-fill bg-primary rounded-2xl cursor-pointer", "xl:px-6")}
			onClick={() => setIsOpen(!isOpen)}
		>
			<div className="flex items-center justify-between">
				<p className={cn("text-light font-bold", "lg:text-lg")}>{question}</p>

				<ChevronDownIcon
					className={cn("size-6 shrink-0 text-light transition-transform ease-in-out duration-300", {
						["rotate-180"]: isOpen,
					})}
				/>
			</div>

			<div
				className={cn("grid transition-[grid-template-rows] grid-rows-[0fr] ease-in-out duration-300", {
					["grid-rows-[1fr]"]: isOpen,
				})}
			>
				<div className="min-h-0 overflow-hidden">
					<p className={cn("text-light pt-2 text-sm", "lg:pt-4 lg:text-base")}>{answer}</p>
				</div>
			</div>
		</div>
	);
};
