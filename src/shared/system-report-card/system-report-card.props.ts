import { Label } from "@/types/label";

export interface SystemReportCardProps {
	title: string;
	progress: number;
	label: Label;
	progressValues: number[];
}
