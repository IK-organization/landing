"use client";

import { cn } from "@/styles/classname";
import NextLink, { LinkProps } from "next/link";

export const Link = ({ className, ...props }: LinkProps & React.ComponentProps<"a">) => {
	return <NextLink {...props} className={cn("text-sm text-dark", className)} />;
};
