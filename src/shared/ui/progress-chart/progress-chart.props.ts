export interface ProgressChartProps extends React.ComponentProps<"div"> {
	progress: number;
	label?(): React.ReactNode;
}
