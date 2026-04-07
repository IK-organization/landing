export const formatMonth = (date: Date) => {
	return new Intl.DateTimeFormat("en-GB", {
		month: "short",
	}).format(date);
};

export const formatDate = (date: Date) => {
	return date.toLocaleDateString("en-GB", {
		year: "numeric",
		day: "numeric",
		month: "short",
	});
};

export const subMonths = (date: Date, months: number) => {
	const result = new Date(date);

	result.setMonth(result.getMonth() - months);

	return result;
};
