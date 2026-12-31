import type { Route } from "./+types/about";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Our Story — The Connector's Table" },
		{
			name: "description",
			content:
				"The Connector's Table is a marketing and placement platform for artists and DJs, founded by Shyeir Davis in Olympia, Washington.",
		},
	];
}

export default function About() {
	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<section className="mx-auto max-w-3xl px-6 pt-20 pb-24">
				<p className="text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					Our Story
				</p>
				<h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
					Built by a connector.
					<br />
					Run like a platform.
				</h1>

				<div className="mt-10 space-y-6 text-lg leading-8 text-neutral-300">
					<p>
						The Connector&apos;s Table was founded by{" "}
						<span className="font-semibold text-neutral-100">
							Shyeir Davis
						</span>{" "}
						in Olympia, Washington — a content creator and artist who spent
						years bringing people together in his community: creators,
						venues, audiences. Not a promoter. A connector.
					</p>
					<p>
						The pattern was always the same. Talented artists with real
						music, invisible to the people who would love it. Not because
						the product was weak — because nobody was pushing it where it
						needed to be.
					</p>
					<p>
						So he built the machine: a platform where artists send the
						product and a system handles the rest — features, pitches,
						placements, reports. Real signals, honestly earned. No fake
						streams, no guaranteed-placement scams, no shortcuts that get
						artists banned.
					</p>
					<p>
						Everybody eats at this table. Artists get heard. Audiences find
						their next favorite. The scene grows. Potential is just the
						starting point — what matters is what we build with it.
					</p>
				</div>

				<div className="mt-12 flex flex-wrap gap-4">
					<Link
						to="/services"
						className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-300"
					>
						See services
					</Link>
					<Link
						to="/intake"
						className="rounded-full border border-neutral-700 px-6 py-3 font-semibold transition hover:border-neutral-500"
					>
						Get started
					</Link>
				</div>
			</section>
		</main>
	);
}
