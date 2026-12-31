import type { Route } from "./+types/services";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Services — The Connector's Table" },
		{
			name: "description",
			content:
				"Marketing and placement packages for artists and DJs. You send the product, we push it where it needs to be. Starter $150, Growth $350/mo, Takeover $750/mo.",
		},
	];
}

const packages = [
	{
		name: "Starter",
		price: "$150",
		cadence: "one-time",
		tagline: "Get featured. Get proof.",
		features: [
			"Feature article on The Connector's Table",
			"Artist spotlight page",
			"Social push across our platforms",
			"Playlist & blog pitch campaign (30 curators)",
			"Placement report — what went out, what it did",
		],
	},
	{
		name: "Growth",
		price: "$350",
		cadence: "per month",
		tagline: "Consistent presence, every week.",
		features: [
			"Everything in Starter, monthly",
			"Content package: clips, captions, flyers",
			"Outward pitches to blogs & playlists",
			"Release/event campaign support",
			"Weekly report with real numbers",
		],
	},
	{
		name: "Takeover",
		price: "$750",
		cadence: "per month",
		tagline: "Full campaign. Full table.",
		features: [
			"Everything in Growth",
			"Targeted promo campaigns by audience",
			"Article placements beyond our platform",
			"Event promo pushes",
			"Strategy call + priority placement",
		],
	},
];

export default function Services() {
	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<section className="mx-auto max-w-6xl px-6 pt-20 pb-24">
				<p className="text-center text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					Services
				</p>
				<h1 className="mt-6 text-center text-4xl font-bold tracking-tight sm:text-5xl">
					You send the product.
					<br />
					We push it where it needs to be.
				</h1>
				<p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-neutral-300">
					Strictly marketing and placements — no booking games, no fake
					streams, no guaranteed-placement scams. Real pitches, real
					features, real reports.
				</p>

				<div className="mt-14 grid gap-6 md:grid-cols-3">
					{packages.map((pkg) => (
						<article
							key={pkg.name}
							className="flex flex-col rounded-3xl border border-neutral-800 bg-neutral-900 p-6"
						>
							<h2 className="text-xl font-semibold">{pkg.name}</h2>
							<p className="mt-1 text-neutral-400">{pkg.tagline}</p>
							<p className="mt-6">
								<span className="text-4xl font-bold text-amber-400">
									{pkg.price}
								</span>{" "}
								<span className="text-neutral-400">{pkg.cadence}</span>
							</p>
							<ul className="mt-6 flex-1 space-y-3 leading-6 text-neutral-300">
								{pkg.features.map((feature) => (
									<li key={feature} className="flex gap-2">
										<span className="text-amber-400">✓</span>
										<span>{feature}</span>
									</li>
								))}
							</ul>
							<button
								type="button"
								className="mt-8 w-full rounded-full bg-amber-400 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-300"
							>
								Get started
							</button>
						</article>
					))}
				</div>

				<div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-neutral-800 bg-neutral-900 p-6 leading-7 text-neutral-300">
					<h2 className="text-lg font-semibold text-neutral-100">
						How it works
					</h2>
					<ol className="mt-4 list-decimal space-y-2 pl-5">
						<li>Pick a package and check out securely.</li>
						<li>Send us the product: tracks, clips, photos, dates.</li>
						<li>We build the feature, pitch outward, and push to target audiences.</li>
						<li>You get a report: what went out, where, and what it did.</li>
					</ol>
					<p className="mt-4 text-sm text-neutral-400">
						We guarantee the work — features published, pitches sent, reports
						delivered. We never sell fake streams or guaranteed third-party
						placement. That's how artists get banned; we build signals that
						last.
					</p>
				</div>

				<div className="mt-12 text-center">
					<Link
						to="/"
						className="inline-block rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
					>
						← Back home
					</Link>
				</div>
			</section>
		</main>
	);
}
