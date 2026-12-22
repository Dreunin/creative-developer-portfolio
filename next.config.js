module.exports = {
  reactStrictMode: false,
  images: {
    domains: ["avatars.githubusercontent.com"],
  },
  output: "standalone",
  // Next doesn't serve index.html for folders in public/.
  async redirects() {
    return [
      {
        source: "/pakkeleg",
        destination: "/pakkeleg/index.html",
        permanent: false,
      },
    ];
  },
};
