import createNextIntlPlugin from "next-intl/plugin";

const nextConfig = {
	reactStrictMode: false,
};

const withNextIntlPlugin = createNextIntlPlugin();

export default withNextIntlPlugin(nextConfig);
