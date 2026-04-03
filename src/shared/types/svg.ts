export interface SvgPathProps extends React.ComponentProps<"svg"> {
	pathId: string;
	pathColor: React.ReactNode;
}

export interface SvgPathColorProps extends React.ComponentProps<"defs"> {
	id: string;
}
