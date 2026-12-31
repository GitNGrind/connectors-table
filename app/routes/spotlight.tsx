import type { Route } from "./+types/spotlight";
import { Link } from "react-router";
import { articles } from "../data/articles";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Artist Spotlights — The Connector's Table" },
		{
			name: "description",
			content:
				"Featured artists and DJs at The Connector's Table. Start with our platform, grow everywhere.",
		},
	];
}

export default function Spotlight() {
	const spotlights = articles.filter(
		(article) => article.category === "Artist Spotlight",
	);

	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<section className="mx-auto max-w-4xl px-6 pt-20 pb-24">
				<p className="text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					Artist Spotlights
				</p>
				<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
					Pull up a chair.
				</h1>
				<p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">
					Every artist at the table gets featured here first — then pushed
					outward to bigger platforms. Start with us, grow everywhere, and
					remember you were here first.
				</p>
				<div className="mt-12 grid gap-6 sm:grid-cols-2">
					{spotlights.map((article) => (
						<article
							key={article.slug}
							className="rounded-3xl border border-amber-400/30 bg-neutral-900 p-6"
						>
							<p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
								{article.category}
							</p>
							<h2 className="mt-3 text-2xl font-semibold">{article.title}</h2>
							<p className="mt-3 leading-7 text-neutral-400">
								{article.excerpt}
							</p>
							<Link
								to={`/blog/${article.slug}`}
								className="mt-4 inline-block font-semibold text-amber-400 hover:text-amber-300"
							>
								Read the spotlight →
							</Link>
						</article>
					))}
					<article className="flex flex-col justify-center rounded-3xl border border-dashed border-neutral-700 p-6 text-center">
						<h2 className="text-2xl font-semibold">Your seat is open.</h2>
						<p className="mt-3 leading-7 text-neutral-400">
							Artists and DJs: send the product, we push it where it needs
							to be. Marketing and placements, handled.
						</p>
					</article>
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
