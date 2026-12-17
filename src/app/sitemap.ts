import { DELETE_ACCOUNT_PATH, SITE_URL, SUPPORT_PATH } from "@/shared/constants/links";

const sitemap = () => {
	return [
		{
			url: SITE_URL,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}${SUPPORT_PATH}`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}${DELETE_ACCOUNT_PATH}`,
			lastModified: new Date(),
		},
	];
};

export default sitemap;
