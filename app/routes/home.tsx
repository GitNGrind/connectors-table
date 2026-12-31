import type { Route } from "./+types/home";
import { Link } from "react-router";
import { articles } from "../data/articles";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "The Connector's Table — Artists. Venues. Community." },
		{
			name: "description",
			content:
				"The Connector's Table is a marketing and placement platform for artists and DJs. You send the product, we push it where it needs to be.",
		},
	];
}

export default function Home() {
	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
				<p className="font-bold tracking-tight">
					The Connector&apos;s <span className="text-amber-400">Table</span>
				</p>
				<nav className="flex gap-6 text-sm font-semibold text-neutral-300">
					<Link to="/blog" className="hover:text-amber-400">
						Blog
					</Link>
					<Link to="/spotlight" className="hover:text-amber-400">
						Spotlights
					</Link>
					<Link to="/services" className="hover:text-amber-400">
						Services
					</Link>
					<Link to="/about" className="hover:text-amber-400">
						Our Story
					</Link>
					<Link
						to="/intake"
						className="rounded-full bg-amber-400 px-4 py-2 text-neutral-950 transition hover:bg-amber-300"
					>
						Get started
					</Link>
				</nav>
			</header>

			<section className="mx-auto max-w-4xl px-6 pt-16 pb-16 text-center">
				<p className="text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					Artists · Venues · Community
				</p>
				<h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-6xl">
					Everybody eats at this table.
				</h1>
				<p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-neutral-300">
					Artists hate marketing themselves. Venues hate empty rooms.
					We&apos;re the machine in the middle: you send the product, we
					push it where it needs to be.
				</p>
				<div className="mt-10 flex flex-wrap justify-center gap-4">
					<Link
						to="/blog"
						className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-300"
					>
						Read the blog
					</Link>
					<Link
						to="/spotlight"
						className="rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
					>
						Artist spotlights
					</Link>
					<Link
						to="/services"
						className="rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
					>
						See services & pricing
					</Link>
				</div>
			</section>

			<section className="mx-auto max-w-6xl px-6 pb-24">
				<h2 className="text-2xl font-bold">Latest at the table</h2>
				<div className="mt-8 grid gap-6 md:grid-cols-3">
					{articles.map((article) => (
						<article
							key={article.slug}
							className="flex flex-col rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
						>
							<p className="text-xs font-semibold tracking-widest text-amber-400 uppercase">
								{article.category}
							</p>
							<h3 className="mt-3 text-xl font-semibold">{article.title}</h3>
							<p className="mt-3 flex-1 leading-7 text-neutral-400">
								{article.excerpt}
							</p>
							<Link
								to={`/blog/${article.slug}`}
								className="mt-6 font-semibold text-amber-400 hover:text-amber-300"
							>
								Read more →
							</Link>
						</article>
					))}
				</div>
			</section>

			<footer className="border-t border-neutral-900 py-10 text-center text-sm text-neutral-500">
				The Connector&apos;s Table — potential is just the starting point, so
				we build.
			</footer>
		</main>
	);
}
