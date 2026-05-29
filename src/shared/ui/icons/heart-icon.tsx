"use client";

import { useRef } from "react";
import { SvgPathProps } from "@/shared/types/svg";
import { motion, useInView } from "framer-motion";

export const HeartIcon = ({ pathId, pathColor, animationDuration = 3, ...props }: SvgPathProps) => {
	const svgRef = useRef<SVGSVGElement>(null);
	const isInView = useInView(svgRef, { once: true });

	const pathProps = {
		stroke: `url(#${pathId})`,
		strokeWidth: "3",
		strokeLinejoin: "round",
		initial: {
			pathLength: 0,
		},
		animate: isInView ? { pathLength: 1 } : { pathLength: 0 },
		transition: {
			duration: animationDuration,
			repeatType: "reverse",
			ease: "easeInOut",
		},
	} as const;

	return (
		<svg ref={svgRef} {...props} viewBox="-2 -2 586 499" fill="none">
			<motion.path
				{...pathProps}
				d="M290.8 58.4 C288 58 286.5 57.7 285.033 57.1154 C283.288 56.3591 281.707 55.2748 280.374 53.923 L280.111 53.6495 C258.39 29.5171 229.851 12.5299 198.262 4.9308 C166.664 -2.67038 133.5 -0.520605 103.15 11.0958 C72.8013 22.7123 46.6941 43.2491 28.2773 69.9943 C9.86058 96.7396 0.000675354 128.435 0 160.895 C0 228.036 43.861 277.563 87.2695 320.913 C87.2749 320.919 87.2807 320.925 87.2861 320.93 L246.729 475.07 C252.327 481.317 259.189 486.306 266.862 489.707 C274.553 493.116 282.882 494.851 291.296 494.798"
			/>

			<motion.path
				{...pathProps}
				d="M290.5 58.15 C292.96 58.338 294.968 57.922 296.829 57.1154 C298.686 56.3105 300.357 55.1333 301.741 53.6583 C323.396 29.366 351.945 12.2351 383.588 4.5431 C415.238 -3.15042 448.483 -1.03557 478.899 10.6066 C509.316 22.2488 535.461 42.8663 553.854 69.715 C572.248 96.5637 582.017 128.37 581.862 160.902 C581.859 227.749 538.001 277.563 494.593 320.913 L335.601 474.516 C330.083 480.829 323.289 485.902 315.663 489.399 C308.016 492.904 299.71 494.745 291.296 494.798"
			/>

			<motion.path
				d="M291.296 492.05 L291.744 493.9 L293.394 494.35 L291.744 494.75 L291.296 496.55 L290.848 494.75 L289.198 494.35 L290.848 493.9 Z"
				fill="white"
				initial={{
					scale: 0,
					opacity: 0,
				}}
				animate={
					isInView
						? { scale: [0, 1.2, 1], opacity: [0, 1, 1, 0] }
						: { scale: 0, opacity: 0 }
				}
				transition={{
					duration: 0.6,
					times: [0, 0.2, 0.6, 1],
					ease: "easeOut",
					delay: animationDuration,
				}}
			/>

			{pathColor}
		</svg>
	);
};
