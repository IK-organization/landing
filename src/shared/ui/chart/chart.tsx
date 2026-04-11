import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

export const Chart = (props: HighchartsReact.Props) => {
	return <HighchartsReact highcharts={Highcharts} {...props} />;
};
