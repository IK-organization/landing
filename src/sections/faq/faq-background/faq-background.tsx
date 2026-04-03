import { cn } from "@/styles/classname";

export const FaqBackground = () => {
	return (
		<svg
			className={cn("absolute top-0 left-0 w-full -z-1 opacity-50 hidden h-auto", "xs:block")}
			width="600"
			height="200"
			viewBox="0 300 600 200"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<path
				d="M-1021.11 626.2C-1223.43 597.772 -1408.79 268.316 -1755.23 317.446L-1720.92 850.211L2216.13 596.712L2177.83 1.74331C1961 -18.435 1679.34 141.54 1565.61 224.05C1565.61 224.05 1482.56 296.457 1290.33 424.664C1129.29 531.354 871.486 692.105 164.425 356.005C-258.173 156.434 -674.577 675.824 -1021.11 626.2Z"
				fill="url(#paint0_linear_129_4757)"
				fill-opacity="0.4"
			/>
			<defs>
				<linearGradient
					id="paint0_linear_129_4757"
					x1="213.005"
					y1="186.476"
					x2="247.581"
					y2="723.463"
					gradientUnits="userSpaceOnUse"
				>
					<stop stop-color="#702DFF" />
					<stop offset="1" stop-color="#702DFF" stop-opacity="0" />
				</linearGradient>
			</defs>
		</svg>
	);
};
