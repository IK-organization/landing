const robots = () => {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
		},
		sitemap: "https://theik.org/sitemap.xml",
	};
};

export default robots;
