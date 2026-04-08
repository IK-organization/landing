import { Chart } from "../chart/chart";
import { getHistoryChartOptions } from "./history-chart.options";
import { HistoryChartProps } from "./history-chart.props";

export const HistoryChart = ({ iterations, valuesOnly }: HistoryChartProps) => {
	return <Chart options={getHistoryChartOptions(iterations, valuesOnly)} />;
};
