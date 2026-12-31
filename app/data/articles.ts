export type Article = {
	slug: string;
	title: string;
	category: string;
	excerpt: string;
	date: string;
	readTime: string;
	body: string[];
};

export const articles: Article[] = [
	{
		slug: "welcome-to-the-connectors-table",
		title: "Welcome to The Connector's Table",
		category: "The Platform",
		excerpt:
			"Artists should be making music, not chasing algorithms. We built the table where the marketing gets handled.",
		date: "December 30, 2026",
		readTime: "3 min read",
		body: [
			"Every artist knows the feeling. You can move a crowd, but promoting yourself feels like begging. Every venue owner knows the other side: slow nights, cut hours, and a room that should be full sitting empty.",
			"The Connector's Table exists to close that gap. We are a marketing and placement platform for artists and DJs: you send us the product — tracks, clips, dates — and we push it to the audiences that actually show up.",
			"Start here, grow everywhere. Artists featured on this platform get articles, spotlights, and campaigns built to travel: from this page to scene publications, playlists, and venue calendars. As the platform grows, everyone at the table grows with it.",
			"Potential is just the starting point. What matters is what we build with it. Pull up a chair.",
		],
	},
	{
		slug: "takeover-thursdays-system",
		title: "Takeover Thursdays: The Night With a System",
		category: "Scene Report",
		excerpt:
			"Thursday hip-hop at Jake's on Fourth has the name and the history. What it's never had is predictability — until now.",
		date: "December 30, 2026",
		readTime: "4 min read",
		body: [
			"Ask anyone in Olympia where hip-hop lives on a Thursday and they'll point you to Fourth Avenue. Takeover Thursdays at Jake's on Fourth is an institution — but institutions can drift. Promoters rotate, DJs switch, and slow nights mean cut hours for staff.",
			"The fix isn't a new night. It's a system under the night that already exists: real RSVPs known by Wednesday, a bar forecast before the doors open, and a report after that proves what happened.",
			"For artists, that system means something rare: proof. A headcount, a forecast beaten, a room that moved — numbers that book the next gig before you ever send a DM.",
			"That's the table we set. Artists bring the product. Venues bring the room. We bring the people together — and we show our work, every week.",
		],
	},
	{
		slug: "artist-spotlight-shyeir-rashaad",
		title: "Artist Spotlight: Shyeir Rashaad",
		category: "Artist Spotlight",
		excerpt:
			"Connector, creator, and recording artist — Shyeir Rashaad is building the platform he always needed.",
		date: "December 30, 2026",
		readTime: "3 min read",
		body: [
			"Some artists wait to be discovered. Shyeir Rashaad builds the room, fills it, and then performs in it.",
			"With tracks like \"8PM,\" \"C250 Solo,\" and \"Third Eye Vibrations\" picking up listeners from Kansas City to Orlando, Rashaad's music travels — but his real instrument is connection. He partners with creators across the community to host events that bring the right people into the same room.",
			"Now he's turning that gift into infrastructure: The Connector's Table, a marketing and placement platform for artists who would rather make music than market themselves.",
			"\"Artists should focus on the music,\" he says. \"So I built a machine that handles the marketing. You send the product, we push it where it needs to be.\"",
		],
	},
];

export function getArticle(slug: string) {
	return articles.find((article) => article.slug === slug);
}
