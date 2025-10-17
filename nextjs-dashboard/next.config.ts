/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		// ❌ REMOVE cacheComponents (it only exists in Next 16 canary)
		// ✅ If you had other experimental flags, you can keep them here
	},
	// Optionally, turn Turbopack back off if you want to avoid instability:
	// turbo: false,
};

export default nextConfig;
