import type { Route } from "./+types/blog";
import { Link } from "react-router";
import { articles } from "../data/articles";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Blog — The Connector's Table" },
		{
			name: "description",
			content:
				"Scene reports, artist spotlights, and platform news from The Connector's Table.",
		},
	];
}

export default function Blog() {
	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<section className="mx-auto max-w-4xl px-6 pt-20 pb-24">
				<p className="text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					The Blog
				</p>
				<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
					Stories from the scene.
				</h1>
				<div className="mt-12 space-y-6">
					{articles.map((article) => (
						<article
							key={article.slug}
							className="rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
						>
							<p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
								{article.category} · {article.date} · {article.readTime}
							</p>
							<h2 className="mt-3 text-2xl font-semibold">{article.title}</h2>
							<p className="mt-3 leading-7 text-neutral-400">
								{article.excerpt}
							</p>
							<Link
								to={`/blog/${article.slug}`}
								className="mt-4 inline-block font-semibold text-amber-400 hover:text-amber-300"
							>
								Read more →
							</Link>
						</article>
					))}
				</div>
				<Link
					to="/"
					className="mt-12 inline-block rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
				>
					← Back home
				</Link>
			</section>
		</main>
	);
}
