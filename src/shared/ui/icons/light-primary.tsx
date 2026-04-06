import { SvgPathColorProps } from "@/shared/types/svg";

export const LightPrimary = ({ id, ...props }: SvgPathColorProps) => {
	return (
		<defs {...props}>
			<linearGradient id={id} x1="408.538" y1="0" x2="408.538" y2="698.042" gradientUnits="userSpaceOnUse">
				<stop stop-color="#702DFF" />
				<stop offset="1" stop-color="#A77EFF" />
			</linearGradient>
		</defs>
	);
};
