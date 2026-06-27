import { z } from "zod";

const USER_ACTIVITY_SCHEMA = z.object({
	id: z.string(),
	type: z.string(),
	actor: z.object({
		id: z.number(),
		login: z.string(),
		display_login: z.string(),
		gravatar_id: z.string(),
		url: z.url(),
		avatar_url: z.url(),
	}),
	repo: z.object({
		id: z.number(),
		name: z.string(),
		url: z.url(),
	}),
	payload: z.object({
		action: z.string().optional(),
	}),
	public: z.boolean(),
	created_at: z.iso.datetime(),
});

const USER_ACTIVITY_RESPONSE_SCHEMA = z.array(USER_ACTIVITY_SCHEMA);

const NODE_AND_SCRIPT_ARG_COUNT = 2;

function getPositionalArgs(args: string[]) {
	return args.slice(NODE_AND_SCRIPT_ARG_COUNT);
}

async function getGithubUserActivity(githubUsername: string) {
	const response = await fetch(
		`https://api.github.com/users/${githubUsername}/events`,
	);
	if (!response.ok) {
		throw new Error(
			`Failed to fetch GitHub user activity: ${response.statusText}`,
		);
	}
	const data = await response.json();
	return USER_ACTIVITY_RESPONSE_SCHEMA.parse(data);
}

async function main() {
	const [githubUsername, ...rest] = getPositionalArgs(process.argv);

	if (rest.length > 0) {
		console.error(`Unexpected arguments: ${rest.join(" ")}`);
		console.error("Usage: github-activity <github-username>");
		process.exit(1);
	}

	if (!githubUsername) {
		console.error("GitHub username is required");
		console.error("Usage: github-activity <github-username>");
		process.exit(1);
	}

	try {
		const githubActivity = await getGithubUserActivity(githubUsername);
		console.log(
			githubActivity
				.map(
					(activity) =>
						`${activity.type}, ${new Date(activity.created_at).toDateString()}, ${activity.repo.name}`,
				)
				.join("\n"),
		);
		process.exit(0);
	} catch (error) {
		console.error(error);
		process.exit(1);
	}
}

main();
