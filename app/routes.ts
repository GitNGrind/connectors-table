import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("blog", "routes/blog.tsx"),
	route("blog/:slug", "routes/article.tsx"),
	route("spotlight", "routes/spotlight.tsx"),
	route("services", "routes/services.tsx"),
	route("intake", "routes/intake.tsx"),
	route("about", "routes/about.tsx"),
] satisfies RouteConfig;
