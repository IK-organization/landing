export const formatMonth = (date: Date) => {
	return new Intl.DateTimeFormat("en-GB", {
		month: "short",
	}).format(date);
};

export const subMonths = (date: Date, months: number) => {
	const result = new Date(date);

	result.setMonth(result.getMonth() - months);

	return result;
};
