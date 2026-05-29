"use client";

import { useRef } from "react";
import { cn } from "@/styles/classname";
import { motion, useInView } from "framer-motion";

export const FaqBackground = () => {
	const svgRef = useRef<SVGSVGElement>(null);
	const isInView = useInView(svgRef, { once: true });

	return (
		<svg
			ref={svgRef}
			className={cn("absolute top-8 left-0 w-full -z-1 opacity-50 hidden h-auto", "xs:block")}
			width="1440"
			height="454"
			viewBox="0 0 1440 454"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<motion.path
				d="M-1021.11 322.863C-1223.43 294.435 -1408.79 -35.0211 -1755.23 14.1089L-1720.92 546.873L2216.13 293.374L2177.83 -301.594C1961 -321.772 1679.34 -161.797 1565.61 -79.2871C1565.61 -79.2871 1482.56 -6.8806 1290.33 121.326C1129.29 228.016 871.486 388.768 164.425 52.6673C-258.173 -146.904 -674.577 372.486 -1021.11 322.863Z"
				fill="url(#faq-background)"
				fillOpacity="0.4"
				initial={{
					fillOpacity: 0,
				}}
				animate={isInView ? { fillOpacity: 0.4 } : { fillOpacity: 0 }}
				transition={{
					duration: 2,
					repeatType: "reverse",
					ease: "easeInOut",
				}}
			/>

			<defs>
				<linearGradient
					id="faq-background"
					x1="213.005"
					y1="-116.861"
					x2="247.581"
					y2="420.125"
					gradientUnits="userSpaceOnUse"
				>
					<stop stopColor="#702DFF" />
					<stop offset="1" stopColor="#702DFF" stopOpacity="0" />
				</linearGradient>
			</defs>
		</svg>
	);
};
