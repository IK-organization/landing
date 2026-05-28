"use client";

import { useRef } from "react";
import { SvgPathProps } from "@/shared/types/svg";
import { motion, useInView } from "framer-motion";

export const ProcessorIcon = ({ pathId, pathColor, ...props }: SvgPathProps) => {
	const svgRef = useRef<SVGSVGElement>(null);
	const isInView = useInView(svgRef, { once: true });

	const sharedProps = {
		stroke: `url(#${pathId})`,
		strokeWidth: 18,
		initial: {
			pathLength: 0,
		},
		animate: isInView ? { pathLength: 1 } : { pathLength: 0 },
		transition: {
			duration: 0.2,
			repeatType: "reverse",
			ease: "easeInOut",
		},
	} as const;

	const coreProcessorsProps = {
		...sharedProps,
		strokeLinecap: "round",
		strokeLinejoin: "round",
	} as const;

	const connectionsProps = {
		...sharedProps,
		transition: {
			...sharedProps.transition,
			duration: 0.5,
			delay: 0.2,
		},
	} as const;

	const circlesProps = {
		...sharedProps,
		transition: {
			...sharedProps.transition,
			duration: 0.5,
			delay: 0.7,
		},
	} as const;

	return (
		<svg ref={svgRef} {...props} opacity="0.075" viewBox="0 0 818 699" fill="none">
			{/* core processor */}

			<motion.path
				{...coreProcessorsProps}
				d="M330.404 199.502L479.137 199.502C492.828 199.502 503.926 210.601 503.926 224.291L503.926 373.024C503.926 386.715 492.828 397.813 479.137 397.813L330.404 397.813C316.713 397.813 305.615 386.715 305.615 373.024L305.615 224.291C305.615 210.601 316.713 199.502 330.404 199.502Z"
			/>

			<motion.path
				{...coreProcessorsProps}
				d="M367.586 249.08L441.953 249.08C448.798 249.08 454.347 254.629 454.347 261.475L454.347 335.841C454.347 342.687 448.798 348.236 441.953 348.236L367.586 348.236C360.741 348.236 355.192 342.686 355.192 335.841L355.192 261.475C355.192 254.629 360.741 249.08 367.586 249.08Z"
			/>

			{/* core processor end */}

			{/* connections */}

			<motion.path {...connectionsProps} d="M405.916 397.787L405.916 649.754" />

			<motion.path {...connectionsProps} d="M404.769 199.501L404.769 63.1624" />

			<motion.path {...connectionsProps} d="M510.999 299L678.275 298.738L730.093 298.656" />

			<motion.path
				{...connectionsProps}
				d="M298.177 360.63L254.84 360.63C246.542 360.63 239.043 365.575 235.774 373.202L224.24 400.115C220.972 407.742 213.472 412.687 205.175 412.687L160.598 412.687"
			/>

			<motion.path
				{...connectionsProps}
				d="M511.363 360.63L554.7 360.63C562.997 360.63 570.497 365.575 573.765 373.202L585.299 400.115C588.568 407.742 596.067 412.687 604.365 412.687L648.941 412.687"
			/>

			<motion.path
				{...connectionsProps}
				d="M298.18 236.685L250.926 236.685C244.744 236.685 238.884 233.928 234.943 229.164L201.654 188.923C197.714 184.159 191.854 181.402 185.672 181.402L55.6218 181.402"
			/>

			<motion.path
				{...connectionsProps}
				d="M513.938 236.685L561.191 236.685C567.373 236.685 573.233 233.928 577.174 229.164L610.463 188.923C614.404 184.159 620.264 181.402 626.446 181.402L756.496 181.402"
			/>

			<motion.path {...connectionsProps} d="M298.367 299.459L167.777 299.459L92.4961 299.459" />

			<motion.path
				{...connectionsProps}
				d="M342.797 195.127L342.797 153.076C342.797 146.062 339.251 139.522 333.373 135.694L298.925 113.263C293.046 109.435 289.501 102.895 289.501 95.8804L289.501 53.83"
			/>

			<motion.path
				{...connectionsProps}
				d="M466.74 192.648L466.74 150.598C466.74 143.583 470.285 137.044 476.164 133.216L510.612 110.784C516.491 106.956 520.036 100.417 520.036 93.402L520.036 51.3517"
			/>

			<motion.path
				{...connectionsProps}
				d="M467.91 406.562L467.91 448.613C467.91 455.628 471.456 462.167 477.334 465.995L511.783 488.426C517.661 492.254 521.206 498.794 521.206 505.809L521.206 547.859"
			/>

			<motion.path
				{...connectionsProps}
				d="M343.963 404.084L343.963 446.134C343.963 453.149 340.418 459.688 334.539 463.516L300.091 485.948C294.213 489.776 290.667 496.315 290.667 503.33L290.667 545.38"
			/>

			{/* connections end */}

			{/* circles */}

			<motion.circle
				{...circlesProps}
				cx="19.8311"
				cy="19.8311"
				r="19.8311"
				transform="matrix(-1 -9.73507e-08 -8.74228e-08 1 308.092 11.1055) rotate(90 19.8311 19.8311)"
			/>

			<motion.circle
				{...circlesProps}
				cx="19.8311"
				cy="19.8311"
				r="19.8311"
				transform="matrix(-1 -9.73507e-08 -8.74228e-08 1 424.601 21.7513) rotate(90 19.8311 19.8311)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="521.277"
				cy="28.4582"
				rx="19.8311"
				ry="19.8311"
				transform="rotate(90 521.277 28.4582)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="19.8347"
				cy="19.8347"
				rx="19.8347"
				ry="19.8347"
				transform="matrix(1 9.73507e-08 8.74228e-08 -1 764.779 200.853) rotate(180 19.8347 19.8347)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="757.891"
				cy="297.78"
				rx="19.8311"
				ry="19.8311"
				transform="rotate(180 757.891 297.78)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="670.887"
				cy="415.164"
				rx="19.8311"
				ry="19.8311"
				transform="rotate(180 670.887 415.164)"
			/>

			<motion.circle
				{...circlesProps}
				cx="19.8311"
				cy="19.8311"
				r="19.8311"
				transform="matrix(1 9.73507e-08 8.74228e-08 -1 502.615 590.583) rotate(90 19.8311 19.8311)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="404.772"
				cy="669.585"
				rx="19.8311"
				ry="19.8311"
				transform="rotate(270 404.772 669.585)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="289.429"
				cy="568.274"
				rx="19.8311"
				ry="19.8311"
				transform="rotate(270 289.429 568.274)"
			/>

			<motion.circle
				{...circlesProps}
				cx="19.8311"
				cy="19.8311"
				r="19.8311"
				transform="matrix(-1 -9.73507e-08 -8.74228e-08 1 158.486 395.334) rotate(180 19.8311 19.8311)"
			/>

			<motion.ellipse
				{...circlesProps}
				cx="19.8307"
				cy="19.8315"
				rx="19.8307"
				ry="19.8315"
				transform="matrix(-1 -9.73507e-08 -8.74228e-08 1 86.3519 277.949) rotate(180 19.8307 19.8315)"
			/>

			<motion.circle
				{...circlesProps}
				cx="28.4617"
				cy="179.832"
				r="19.8347"
				transform="rotate(-180 28.4617 179.832) rotate(180 28.4617 179.832)"
			/>

			{/* circles end */}

			{pathColor}
		</svg>
	);
};
