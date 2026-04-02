export interface HealthIndexChartProps {
	healthIndex: number;
	healthIndexValues: HealthIndexHistoryValue[];
}

export interface HealthIndexHistoryValue {
	value: number;
	period: string;
}
