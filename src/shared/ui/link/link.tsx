"use client";

import { cn } from "@/styles/classname";
import NextLink, { LinkProps } from "next/link";

export const Link = ({ className, ...props }: LinkProps & React.ComponentProps<"a">) => {
	return (
		<div className="relative group">
			<NextLink {...props} className={cn("text-sm text-dark ", className)} />

			<div className="absolute bottom-0 left-0 w-0 bg-primary h-px group-hover:w-full transition-all ease-in-out" />
		</div>
	);
};
