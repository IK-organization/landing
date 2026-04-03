import { cn } from "@/styles/classname";

export const MainSectionHeart = () => {
	return (
		<svg
			className={cn(
				"absolute -z-1 w-80 h-66 top-0",
				"xs:w-96 xs:h-80",
				"sm:w-126 sm:h-102",
				"lg:w-150 lg:h-124 lg:top-4",
				"xl:top-8 xl:w-180 xl:h-150",
			)}
			width="709"
			height="603"
			viewBox="0 0 709 603"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M1.7041 195.887C1.70482 156.713 13.6042 118.462 35.8307 86.1837C58.0572 53.9059 89.565 29.1203 126.193 15.1006C162.821 1.08086 202.846 -1.51342 240.981 7.66034C279.116 16.8341 313.568 37.3444 339.786 66.4822C341.632 68.454 343.865 70.026 346.345 71.1007C348.825 72.1755 351.5 72.73 354.203 72.73C356.906 72.73 359.581 72.1755 362.061 71.1007C364.541 70.026 366.774 68.454 368.62 66.4822C394.756 37.155 429.216 16.4724 467.413 7.18713C505.61 -2.09809 545.733 0.454478 582.442 14.5051C619.15 28.5557 650.703 53.438 672.901 85.8401C695.099 118.242 706.889 156.627 706.702 195.887C706.702 276.5 653.827 336.696 600.952 389.5L407.36 576.531C400.792 584.065 392.693 590.116 383.603 594.284C374.513 598.451 364.638 600.64 354.636 600.703C344.634 600.766 334.733 598.703 325.59 594.651C316.448 590.599 308.273 584.65 301.61 577.2L107.454 389.5C54.5789 336.696 1.7041 276.852 1.7041 195.887Z"
				stroke="url(#paint0_linear_12_7949)"
				strokeWidth="3.40832"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
			<defs>
				<linearGradient
					id="paint0_linear_12_7949"
					x1="333.469"
					y1="-19.8285"
					x2="335.964"
					y2="608.538"
					gradientUnits="userSpaceOnUse"
				>
					<stop stopColor="white" stopOpacity="0" />
					<stop offset="0.410433" stopColor="white" />
					<stop offset="0.553679" stopColor="white" stopOpacity="0.822697" />
					<stop offset="1" stopColor="white" stopOpacity="0" />
				</linearGradient>
			</defs>
		</svg>
	);
};
