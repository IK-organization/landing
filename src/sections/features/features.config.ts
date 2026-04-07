import { FeatureDashboardContent } from "./feature-dashboard-content/feature-dashboard-content";
import { FeatureInfoContent } from "./feature-info-content/feature-info-content";
import { FeatureReportContent } from "./feature-report-content/feature-report-content";

export const FEATURES_LIST = [
	{
		title: "A structured system for understanding health",
		text: [
			"We built a platform that brings health signals together into one connected system — instead of treating them as isolated metrics.",
			"By analyzing data in context, the system reveals patterns, trends, and relationships that individual numbers can’t show on their own.",
			"This creates a clear foundation for understanding what’s changing and what truly matters over time.",
		],
		content: FeatureDashboardContent,
	},
	{
		title: "One system. One clear picture",
		text: [
			"Health data is collected, organized, and analyzed as a whole — not as separate inputs.",
			"Context turns raw metrics into insight, helping you move from uncertainty to clarity without information overload.",
		],
		content: FeatureReportContent,
	},
	{
		title: "Structure before insight",
		text: [
			"Instead of adding more data, we focused on structure.",
			"Our system connects health signals into a single, coherent view — making it easier to understand changes, track progress, and build clarity over time.",
			"This structure is what everything else is built on.",
		],
		content: FeatureInfoContent,
	},
];
