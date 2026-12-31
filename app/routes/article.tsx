import type { Route } from "./+types/article";
import { Link } from "react-router";
import { getArticle } from "../data/articles";

export function meta({ params }: Route.MetaArgs) {
	const article = getArticle(params.slug);
	return [
		{ title: article ? `${article.title} — The Connector's Table` : "The Connector's Table" },
		{ name: "description", content: article?.excerpt ?? "" },
	];
}

export default function ArticlePage({ params }: Route.ComponentProps) {
	const article = getArticle(params.slug);

	if (!article) {
		return (
			<main className="min-h-screen bg-neutral-950 px-6 pt-24 text-center text-neutral-100">
				<h1 className="text-4xl font-bold">That seat is empty.</h1>
				<p className="mt-4 text-neutral-400">This article doesn&apos;t exist yet.</p>
				<Link
					to="/blog"
					className="mt-8 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-neutral-950"
				>
					Back to the blog
				</Link>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<article className="mx-auto max-w-3xl px-6 pt-20 pb-24">
				<p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
					{article.category} · {article.date} · {article.readTime}
				</p>
				<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
					{article.title}
				</h1>
				<p className="mt-6 text-xl leading-8 text-neutral-300">
					{article.excerpt}
				</p>
				<div className="mt-10 space-y-6 leading-8 text-neutral-300">
					{article.body.map((paragraph, index) => (
						<p key={index}>{paragraph}</p>
					))}
				</div>
				<Link
					to="/blog"
					className="mt-12 inline-block rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
				>
					← All articles
				</Link>
			</article>
		</main>
	);
}
