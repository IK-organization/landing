"use client";

import { useRef } from "react";
import { cn } from "@/styles/classname";
import { motion, useInView } from "framer-motion";

export const GetStartedSectionBackgroundLine = () => {
	const svgRef = useRef<SVGSVGElement>(null);
	const isInView = useInView(svgRef, { once: true });

	return (
		<svg
			ref={svgRef}
			className={cn("absolute left-0 -bottom-32 -z-1 hidden", "lg:block")}
			viewBox="0 0 1440 407"
			fill="none"
		>
			<motion.path
				d="M-1414.15 393.647C-1676.26 356.818 -1916.4 -70.0033 -2365.23 -6.3538L-2320.79 683.86L2779.8 355.444L2730.17 -415.357C2449.27 -441.499 2084.37 -234.246 1937.03 -127.351C1937.03 -127.351 1829.44 -33.5464 1580.39 132.55C1371.76 270.77 1037.77 479.029 121.746 43.5999C-425.743 -214.951 -965.208 457.936 -1414.15 393.647Z"
				fill="url(#get-started-background)"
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
					id="get-started-background"
					x1="184.684"
					y1="-176.03"
					x2="229.478"
					y2="519.654"
					gradientUnits="userSpaceOnUse"
				>
					<stop stopColor="white" />
					<stop offset="1" stopColor="white" stopOpacity="0" />
				</linearGradient>
			</defs>
		</svg>
	);
};
