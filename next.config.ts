
const isProd = process.env.NODE_ENV === "production";

module.exports = {
  distDir: ".next-app",
  output: "export",
  basePath: isProd ? "/myapp" : "",
  assetPrefix: isProd ? "/myapp/" : "",
  images: {
    unoptimized: true, 
  },
};
