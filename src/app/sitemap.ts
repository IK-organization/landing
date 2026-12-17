import {
	DELETE_ACCOUNT_PATH,
	MEDICAL_DISCLAIMER_PATH,
	PRIVACY_POLICY_PATH,
	SITE_URL,
	SUPPORT_PATH,
	TERMS_OF_USE_PATH,
} from "@/shared/constants/links";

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
		{
			url: `${SITE_URL}${PRIVACY_POLICY_PATH}`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}${TERMS_OF_USE_PATH}`,
			lastModified: new Date(),
		},
		{
			url: `${SITE_URL}${MEDICAL_DISCLAIMER_PATH}`,
			lastModified: new Date(),
		},
	];
};

export default sitemap;
