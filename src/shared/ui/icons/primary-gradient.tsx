import { SvgPathColorProps } from "@/shared/types/svg";

export const PrimaryGradient = ({ id, ...props }: SvgPathColorProps) => {
	return (
		<defs {...props}>
			<linearGradient id={id} x1="273.818" y1="-17.7869" x2="279.756" y2="507.656" gradientUnits="userSpaceOnUse">
				<stop stopColor="#702DFF" stopOpacity="0" />
				<stop offset="0.410433" stopColor="#702DFF" />
				<stop offset="0.553679" stopColor="#702DFF" stopOpacity="0.822697" />
				<stop offset="1" stopColor="#702DFF" stopOpacity="0" />
			</linearGradient>
		</defs>
	);
};
