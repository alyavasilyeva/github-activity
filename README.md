# github-activity

A small CLI that fetches a GitHub user's recent public activity and prints it to the terminal.

Project for https://roadmap.sh/projects/github-user-activity

## Usage

```bash
pnpm install
pnpm build
pnpm add -g .
github-activity octocat
```

Example:

```bash
node dist/index.js octocat
```

Output is one line per event:

```
PushEvent, Mon Jan 01 2024, octocat/Hello-World
WatchEvent, Sun Dec 31 2023, octocat/Spoon-Knife
```

Each line includes the event type, date, and repository name.

## Requirements

- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/) 11+

## Development

```bash
pnpm install
pnpm build
```

Format and lint with [Biome](https://biomejs.dev/):

```bash
pnpm exec biome check --write .
```

The project uses TypeScript with ESM (`"type": "module"`). Source lives in `src/` and compiles to `dist/`.

## GitHub API

Activity is loaded from the public [GitHub Events API](https://docs.github.com/en/rest/activity/events):

```
GET https://api.github.com/users/{username}/events
```

Responses are validated with [Zod](https://zod.dev/) before being printed. Unauthenticated requests are subject to GitHub's rate limits (currently 60 requests per hour per IP).

## License

ISC
