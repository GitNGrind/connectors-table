import type { Route } from "./+types/intake";
import { Link } from "react-router";
import { useState } from "react";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "Artist Intake — The Connector's Table" },
		{
			name: "description",
			content:
				"Send us the product. Artist intake for The Connector's Table marketing and placement packages.",
		},
	];
}

const inputClass =
	"w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-neutral-100 placeholder:text-neutral-500 focus:border-amber-400 focus:outline-none";

export default function Intake() {
	const [submitted, setSubmitted] = useState(false);

	if (submitted) {
		return (
			<main className="min-h-screen bg-neutral-950 text-neutral-100">
				<section className="mx-auto max-w-2xl px-6 pt-24 pb-24 text-center">
					<h1 className="text-4xl font-bold tracking-tight">
						You're at the table.
					</h1>
					<p className="mt-6 text-lg leading-8 text-neutral-300">
						We got your intake. Expect a confirmation and next steps within
						one business day. Everybody eats.
					</p>
					<Link
						to="/"
						className="mt-10 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-neutral-950 transition hover:bg-amber-300"
					>
						Back home
					</Link>
				</section>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-neutral-950 text-neutral-100">
			<section className="mx-auto max-w-2xl px-6 pt-20 pb-24">
				<p className="text-sm font-semibold tracking-[0.3em] text-amber-400 uppercase">
					Artist Intake
				</p>
				<h1 className="mt-6 text-4xl font-bold tracking-tight">
					Send us the product.
				</h1>
				<p className="mt-4 leading-7 text-neutral-300">
					Tell us who you are, what you're pushing, and where you want it to
					land. We handle the rest.
				</p>

				<form
					className="mt-10 space-y-5"
					onSubmit={(e) => {
						e.preventDefault();
						setSubmitted(true);
					}}
				>
					<div className="grid gap-5 sm:grid-cols-2">
						<input required placeholder="Artist / DJ name *" className={inputClass} />
						<input required placeholder="Your name *" className={inputClass} />
					</div>
					<div className="grid gap-5 sm:grid-cols-2">
						<input
							required
							type="email"
							placeholder="Email *"
							className={inputClass}
						/>
						<input placeholder="Phone (optional)" className={inputClass} />
					</div>
					<select required defaultValue="" className={inputClass}>
						<option value="" disabled>
							Package *
						</option>
						<option>Starter — $150 one-time</option>
						<option>Growth — $350/month</option>
						<option>Takeover — $750/month</option>
						<option>Not sure yet</option>
					</select>
					<input
						placeholder="Genre / sound (e.g. hip-hop, R&B, EDM DJ)"
						className={inputClass}
					/>
					<input
						placeholder="Music links (Spotify, SoundCloud, YouTube)"
						className={inputClass}
					/>
					<input
						placeholder="Social links (Instagram, TikTok, Facebook)"
						className={inputClass}
					/>
					<textarea
						rows={4}
						placeholder="What are you pushing? New single, EP, event, brand — tell us the story."
						className={inputClass}
					/>
					<textarea
						rows={3}
						placeholder="Goals: playlists, blogs, shows, followers — what does winning look like?"
						className={inputClass}
					/>
					<input
						placeholder="Upcoming dates (releases, shows)"
						className={inputClass}
					/>
					<button
						type="submit"
						className="w-full rounded-full bg-amber-400 px-6 py-4 font-semibold text-neutral-950 transition hover:bg-amber-300"
					>
						Submit intake
					</button>
					<p className="text-sm leading-6 text-neutral-400">
						We guarantee the work: features published, pitches sent, reports
						delivered. No fake streams, no guaranteed third-party placement.
					</p>
				</form>
			</section>
		</main>
  );
}
