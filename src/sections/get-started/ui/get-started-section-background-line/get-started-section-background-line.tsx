import { cn } from "@/styles/classname";

export const GetStartedSectionBackgroundLine = () => {
	return (
		<svg className={cn("absolute left-0 -bottom-32 -z-1 hidden", "lg:block")} viewBox="0 0 1440 407" fill="none">
			<g opacity="0.4">
				<path
					d="M-1414.15 393.647C-1676.26 356.818 -1916.4 -70.0033 -2365.23 -6.3538L-2320.79 683.86L2779.8 355.444L2730.17 -415.357C2449.27 -441.499 2084.37 -234.246 1937.03 -127.351C1937.03 -127.351 1829.44 -33.5464 1580.39 132.55C1371.76 270.77 1037.77 479.029 121.746 43.5999C-425.743 -214.951 -965.208 457.936 -1414.15 393.647Z"
					fill="url(#paint0_linear_12_10269)"
				/>
				<path d="M-2373.85 -140.321L-2321.29 676.084L2779.3 347.668" stroke="white" strokeWidth="8.83518" />
			</g>
			<defs>
				<linearGradient
					id="paint0_linear_12_10269"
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
