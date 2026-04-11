import { SvgPathColorProps } from "@/shared/types/svg";

export const WhiteGradient = ({ id, ...props }: SvgPathColorProps) => {
	return (
		<defs {...props}>
			<linearGradient id={id} x1="333.469" y1="-19.8285" x2="335.964" y2="608.538" gradientUnits="userSpaceOnUse">
				<stop stopColor="white" stopOpacity="0" />
				<stop offset="0.410433" stopColor="white" />
				<stop offset="0.553679" stopColor="white" stopOpacity="0.822697" />
				<stop offset="1" stopColor="white" stopOpacity="0" />
			</linearGradient>
		</defs>
	);
};
